/*
 * Adapted from simfeo/CppPlaygroundSelfHosted src/js/worker.js
 * at commit 0f052b37a5735a2f250e4bf0598331125bb50b1f
 * (upstream Git blob 6cfdf80f0b05b41d56a3d9c43d499a4ceaf276de).
 * Local changes: Limitless same-origin asset paths, 1 GiB compiler / 256 MiB
 * guest memory ceilings, bounded project inputs and stdout/stderr, structured result messages and explicit
 * program-ready/output-limit events. See LICENSE_INVENTORY.json.
 */
/*
 * Compile / link / run driver.
 *
 * clang and wasm-ld are WASI binaries (built by tools/toolchain/build_wasm_clang.sh);
 * they run on the WASI host in wasi.js over a shared in-memory filesystem, so the
 * object files one produces are the files the next one reads.
 */

self.importScripts('wasi.js', 'tar.js', 'stdin-channel.js', 'debuginfo.js', 'dbgrewrite.js', 'dbgsession.js', 'dwarfinfo.js');

// V8 keeps 10 frames by default, which a C++ call chain blows through easily.
Error.stackTraceLimit = 64;

const VENDOR = './runtime/gen/';
const SOURCE_EXT = /\.(c|cc|cpp|cxx|c\+\+)$/i;
const THREAD_HEADERS = /#\s*include\s*[<"](thread|future|shared_mutex|stop_token|pthread\.h)[>"]|std::(thread|jthread|async)/;
const TARGET = 'wasm32-wasip1';
const TARGET_THREADS = 'wasm32-wasip1-threads';

// Shared memory limits, in 64 KiB pages. Fixed here so the host can create a
// matching WebAssembly.Memory: the module imports it rather than defining it.
const THREAD_INITIAL_PAGES = 512;    // 32 MiB
const THREAD_MAX_PAGES = 4096;       // 256 MiB

// Compiled once per target and kept outside /work, which is wiped between runs.
// The two targets cannot share an object file: one has atomics and shared
// memory in its ABI and the other does not.
const SHIM_URL = './throw_shim.cpp';
const SHIM_SOURCE = '/opt/throw_shim.cpp';
const CWD_SHIM_URL = './cwd_shim.cpp';
const CWD_SHIM_SOURCE = '/opt/limitless-wasi-cwd.cpp';

let fs = null;
let resourceDir = null;      // /lib/clang/<version>, discovered from the sysroot
let lastThrow = null;        // most recent throw reported by the shim, if any
let programInstance = null;  // the running program, for the debugger's memory reads
const modules = new Map();
const shims = new Map();     // target -> exception/debug object path
const cwdShims = new Map();  // target -> process-working-directory object path
let memoryTelemetry = null;
let compilerFsBudget = null;
const objectPathOwners = new Map();

function recordMemory(target, wasi, moduleName = null) {
  if (!memoryTelemetry) return;
  let bytes = 0;
  try {
    const memory = wasi.memory;
    bytes = memory && memory.buffer ? memory.buffer.byteLength : 0;
  } catch {
    return;
  }
  if (!Number.isSafeInteger(bytes) || bytes <= 0) return;
  if (target === 'compiler') {
    const sample = memoryTelemetry.compilerByModule[moduleName] || {
      runs: 0,
      peakBytes: 0,
    };
    sample.runs += 1;
    sample.peakBytes = Math.max(sample.peakBytes, bytes);
    memoryTelemetry.compilerByModule[moduleName] = sample;
    memoryTelemetry.compilerPeakBytes = Math.max(memoryTelemetry.compilerPeakBytes, bytes);
  } else {
    memoryTelemetry.guestPeakBytes = Math.max(memoryTelemetry.guestPeakBytes, bytes);
  }
}

function post(msg) { self.postMessage(msg); }
const MAX_LOG_BYTES = 1024 * 1024;
let logBytes = 0;
let logTruncated = false;
function writeBytes(value) {
  const bytes = value instanceof Uint8Array ? value : new Uint8Array(value);
  if (!bytes.byteLength || logBytes >= MAX_LOG_BYTES) return;
  const remaining = MAX_LOG_BYTES - logBytes;
  const allowed = Math.min(bytes.byteLength, remaining);
  const text = new TextDecoder().decode(bytes.subarray(0, allowed));
  logBytes += allowed;
  if (text) post({ id: 'write', data: text });
  if (allowed < bytes.byteLength && !logTruncated) {
    logTruncated = true;
    post({ id: 'write', data: '\n[compiler log truncated]\n' });
  }
}
function write(s) {
  const text = String(s ?? '');
  if (text) writeBytes(new TextEncoder().encode(text));
}

class OutputLimitError extends Error {
  constructor() {
    super('Program output exceeded the hard local output limit.');
    this.name = 'OutputLimitError';
  }
}

function log(message) {
  write(`\x1b[1;93m>\x1b[0m ${message}`);
}

async function timed(message, promise) {
  const start = performance.now();
  log(`${message}...`);
  const result = await promise;
  write(` done \x1b[90m(${((performance.now() - start) / 1000).toFixed(1)}s)\x1b[0m\n`);
  return result;
}

// The upstream compiler binaries declare a 4 GiB memory maximum. Clamp the
// module's declared linear-memory maximum before compilation so memory.grow()
// cannot exceed the prototype's compiler-process budget. The module is pinned;
// fail closed if its expected single-memory layout changes.
const COMPILER_MEMORY_LIMIT_BYTES = 1024 * 1024 * 1024;
const COMPILER_MEMORY_LIMIT_PAGES = COMPILER_MEMORY_LIMIT_BYTES / 65536;

function readUleb(bytes, cursor) {
  let value = 0;
  let shift = 0;
  while (cursor.offset < bytes.length && shift < 35) {
    const byte = bytes[cursor.offset++];
    value += (byte & 0x7f) * (2 ** shift);
    if (!(byte & 0x80)) return value;
    shift += 7;
  }
  throw new Error('Invalid WebAssembly section length or memory limit.');
}

function encodeUleb(value) {
  const out = [];
  let remaining = value;
  do {
    let byte = remaining % 128;
    remaining = Math.floor(remaining / 128);
    if (remaining) byte |= 0x80;
    out.push(byte);
  } while (remaining);
  return out;
}

function clampCompilerMemory(bytes, moduleName) {
  const input = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (input.length < 8 || input[0] !== 0 || input[1] !== 0x61
      || input[2] !== 0x73 || input[3] !== 0x6d) {
    throw new Error(moduleName + ' is not a valid WebAssembly module.');
  }
  const chunks = [input.subarray(0, 8)];
  let outputLength = 8;
  let offset = 8;
  let memories = 0;
  while (offset < input.length) {
    const sectionStart = offset;
    const id = input[offset++];
    const sizeCursor = { offset };
    const payloadSize = readUleb(input, sizeCursor);
    offset = sizeCursor.offset;
    const payloadStart = offset;
    const payloadEnd = payloadStart + payloadSize;
    if (payloadEnd > input.length) throw new Error('Truncated WebAssembly section.');
    if (id !== 5) {
      const unchanged = input.subarray(sectionStart, payloadEnd);
      chunks.push(unchanged);
      outputLength += unchanged.byteLength;
      offset = payloadEnd;
      continue;
    }

    const cursor = { offset: payloadStart };
    const count = readUleb(input, cursor);
    const payload = [...encodeUleb(count)];
    for (let index = 0; index < count; index++) {
      memories++;
      let flags = readUleb(input, cursor);
      if (flags & 0x04) throw new Error('Memory64 compiler modules are not supported by the memory guard.');
      const minimum = readUleb(input, cursor);
      const maximumPresent = Boolean(flags & 0x01);
      const declaredMaximum = maximumPresent ? readUleb(input, cursor) : COMPILER_MEMORY_LIMIT_PAGES;
      if (minimum > COMPILER_MEMORY_LIMIT_PAGES) {
        throw new Error(moduleName + ' requires more than the 1 GiB compiler memory ceiling.');
      }
      const maximum = Math.min(declaredMaximum, COMPILER_MEMORY_LIMIT_PAGES);
      if (!maximumPresent) flags |= 0x01;
      if (maximum < minimum) throw new Error('Invalid compiler WebAssembly memory limits.');
      payload.push(...encodeUleb(flags), ...encodeUleb(minimum), ...encodeUleb(maximum));
    }
    if (cursor.offset !== payloadEnd) throw new Error('Unexpected data in compiler WebAssembly memory section.');
    const rewritten = new Uint8Array([id, ...encodeUleb(payload.length), ...payload]);
    chunks.push(rewritten);
    outputLength += rewritten.byteLength;
    offset = payloadEnd;
  }
  if (memories !== 1) throw new Error(moduleName + ' must declare exactly one bounded linear memory.');
  const output = new Uint8Array(outputLength);
  let writeOffset = 0;
  for (const chunk of chunks) {
    output.set(chunk, writeOffset);
    writeOffset += chunk.byteLength;
  }
  return output;
}

// The assembled .gz files exist only in this browser's Cache Storage (the server
// has chunks), so read them there. Some browsers do not route a nested worker's
// requests through the service worker, which ended in HTTP 404.
async function runtimeFile(url) {
  const path = new URL(url, self.location.href).pathname;
  const cached = await (await self.caches?.open('limitless-codeforces-compiler-v1'))?.match(path);
  return cached || fetch(url);
}

async function getModule(name) {
  if (modules.has(name)) return modules.get(name);
  const promise = timed(`loading ${name}`, (async () => {
    const response = await runtimeFile(`${VENDOR}${name}.gz`);
    if (!response.ok) throw new Error(`cannot fetch ${name}.gz: HTTP ${response.status}`);
    const unpacked = await gunzip(await response.arrayBuffer());
    const bounded = name === 'clang.wasm' || name === 'wasm-ld.wasm'
      ? clampCompilerMemory(unpacked, name)
      : unpacked;
    return WebAssembly.compile(bounded);
  })());
  modules.set(name, promise);
  return promise;
}

async function loadSysroot() {
  if (fs) return fs;
  const next = new MemFS();
  await timed('unpacking sysroot', (async () => {
    const response = await runtimeFile(VENDOR + 'sysroot.tar.gz');
    if (!response.ok) throw new Error(`cannot fetch sysroot: HTTP ${response.status}`);
    const tar = await gunzip(await response.arrayBuffer());
    untar(tar, (name, data) => {
      next.mkdirp(name.replace(/\/[^/]*$/, ''));
      next.writeFile('/' + name, data.slice());
    });
  })());

  const clangDir = next.lookup('/lib/clang');
  if (!clangDir || !clangDir.children.size) throw new Error('sysroot has no /lib/clang');
  resourceDir = `/lib/clang/${[...clangDir.children.keys()][0]}`;

  next.mkdirp('/tmp');
  next.mkdirp('/work/obj');
  fs = next;
  return fs;
}

// Runs a WASI program to completion. Throws on a non-zero exit.
async function run(moduleName, argv0, args, options = {}) {
  const module = await getModule(moduleName);
  if (!options.quiet) log(`${[argv0, ...args].join(' ')}\n`);

  const wasi = new WASI({
    fs,
    args: [argv0, ...args],
    env: { PATH: '/bin', HOME: '/work', TMPDIR: '/tmp' },
    stdoutBytes: writeBytes,
    stderrBytes: writeBytes,
    stdin: options.stdin || '',
    restrictGuestFsWrites: true,
    writableRoots: ['/work', '/tmp', '/opt'],
    maxGuestFileSize: 64 * 1024 * 1024,
    maxGuestFileWriteBytes: 128 * 1024 * 1024,
    maxGuestFsEntries: 512,
    fsBudget: compilerFsBudget,
  });

  const instance = await WebAssembly.instantiate(module, wasi.imports);
  let code;
  try {
    code = wasi.start(instance);
  } finally {
    recordMemory('compiler', wasi, moduleName);
  }
  write('\\n');
  if (code !== 0 && !options.allowFailure) {
    throw new Error(`${argv0} exited with code ${code}`);
  }
  return code;
}

function splitFlags(str) {
  return (str || '').trim().split(/\s+/).filter(Boolean);
}

function objName(path) {
  // Flattening source paths with slash replacement collides for inputs such as
  // a/b.cpp and a_b.cpp. Hash the complete UTF-8 path and fail closed on the
  // (extremely unlikely) event of a 64-bit collision.
  let hash = 0xcbf29ce484222325n;
  const prime = 0x100000001b3n;
  for (const byte of new TextEncoder().encode(path)) {
    hash ^= BigInt(byte);
    hash = BigInt.asUintN(64, hash * prime);
  }
  const key = hash.toString(16).padStart(16, '0');
  const previous = objectPathOwners.get(key);
  if (previous && previous !== path) {
    throw new Error('Source object path hash collision between ' + previous + ' and ' + path);
  }
  objectPathOwners.set(key, path);
  return '/work/obj/' + key + '.o';
}

function includeDirs(files) {
  const dirs = new Set(['/work']);
  for (const f of files) {
    const slash = f.path.lastIndexOf('/');
    if (slash > 0) dirs.add('/work/' + f.path.slice(0, slash));
  }
  return [...dirs];
}

async function compile(file, opts, incDirs) {
  const obj = objName(file.path);
  const isC = /\.c$/i.test(file.path);
  const target = opts.threads ? TARGET_THREADS : TARGET;
  await run('clang.wasm', '/bin/clang', [
    `--target=${target}`,
    ...(opts.threads ? ['-pthread'] : []),
    '--sysroot=/',
    `-resource-dir=${resourceDir}`,
    '-c',
    // <csignal> (reached through bits/stdc++.h) is a hard #error on WASI without
    // this. The sysroot has no emulation library, so calling signal() still
    // fails at link time, which contest programs never need.
    '-D_WASI_EMULATED_SIGNAL',
    // Our libc++ is built with the standardized exception opcodes, so user code
    // must use them too - browsers reject a module that mixes both.
    ...(isC ? [] : [
      `-std=${opts.std}`,
      // Codeforces defines this; templates use it to skip local freopen calls.
      '-DONLINE_JUDGE',
      '-fwasm-exceptions', '-mllvm', '-wasm-use-legacy-eh=false',
      '-nostdinc++', '-isystem', opts.threads ? '/include/c++/v1-threads' : '/include/c++/v1',
    ]),
    // Debugging needs the variable and type DIEs, and needs them at -O0: an
    // optimised build has locals in wasm locals or gone entirely, and neither
    // can be read back. DWARF 4 keeps strings and addresses inline, where 5
    // would send them through .debug_str_offsets and .debug_addr.
    ...(opts.debug
      ? ['-O0', '-g', '-gdwarf-4']
      : [`-O${opts.opt}`, '-gline-tables-only']),
    '-fcolor-diagnostics',
    ...incDirs.map(d => `-I${d}`),
    ...splitFlags(opts.flags),
    '-o', obj,
    '/work/' + file.path,
  ]);
  return obj;
}

// The shim never changes, so each target's object is built once per worker and
// reused by every later run.
async function ensureShim(opts) {
  const target = opts.threads ? TARGET_THREADS : TARGET;
  if (shims.has(target) && cwdShims.has(target)) return shims.get(target);

  const response = await fetch(SHIM_URL);
  if (!response.ok) throw new Error(`cannot fetch ${SHIM_URL}: HTTP ${response.status}`);
  fs.mkdirp('/opt');
  fs.writeFile(SHIM_SOURCE, await response.text());

  const object = `/opt/throw_shim-${target}.o`;
  // Settle clang's own load message first: timed() writes progress inline, so
  // two of them overlapping produce one interleaved line.
  await getModule('clang.wasm');
  await timed('preparing crash reporting', run('clang.wasm', '/bin/clang', [
    `--target=${target}`,
    ...(opts.threads ? ['-pthread'] : []),
    '--sysroot=/',
    `-resource-dir=${resourceDir}`,
    '-c',
    '-std=c++17',
    '-O1',
    '-fwasm-exceptions', '-mllvm', '-wasm-use-legacy-eh=false',
    '-nostdinc++', '-isystem', opts.threads ? '/include/c++/v1-threads' : '/include/c++/v1',
    '-o', object,
    SHIM_SOURCE,
  ], { quiet: true }));

  shims.set(target, object);

  // wasi-libc does not interpret PWD as chdir(). Without a real cwd change,
  // relative paths resolve from "/" and cannot reach the private /work preopen.
  // Link a constructor that changes cwd before user constructors and main().
  const cwdResponse = await fetch(CWD_SHIM_URL);
  if (!cwdResponse.ok) throw new Error(`cannot fetch ${CWD_SHIM_URL}: HTTP ${cwdResponse.status}`);
  fs.writeFile(CWD_SHIM_SOURCE, await cwdResponse.text());
  const cwdObject = `/opt/limitless-wasi-cwd-${target}.o`;
  await timed('preparing isolated /work working directory', run('clang.wasm', '/bin/clang', [
    `--target=${target}`,
    ...(opts.threads ? ['-pthread'] : []),
    '--sysroot=/',
    `-resource-dir=${resourceDir}`,
    '-c', '-std=c++17', '-O2', '-nostdinc++',
    '-o', cwdObject,
    CWD_SHIM_SOURCE,
  ], { quiet: true }));
  cwdShims.set(target, cwdObject);
  return object;
}

async function link(objs, out, opts) {
  const target = opts.threads ? TARGET_THREADS : TARGET;
  const requestedMemory = Number(opts.maxMemoryBytes);
  const maxMemoryBytes = Number.isSafeInteger(requestedMemory)
    ? Math.min(Math.max(requestedMemory, 16 * 1024 * 1024), 256 * 1024 * 1024)
    : 256 * 1024 * 1024;
  const libdir = `/lib/${target}`;
  const builtins = opts.threads
    ? `${resourceDir}/lib/wasm32-unknown-wasip1-threads/libclang_rt.builtins.a`
    : `${resourceDir}/lib/wasm32-unknown-wasip1/libclang_rt.builtins.a`;
  await run('wasm-ld.wasm', 'wasm-ld', [
    `-L${libdir}`,
    `${libdir}/crt1.o`,
    ...objs,
    shims.get(target),
    cwdShims.get(target),
    '--wrap=__cxa_throw',
    // Kept alive and locatable: the debugger's rewriter splices calls to it and
    // finds its index in the export section.
    '--export=__dbg_line',
    '--export=__dbg_local',
    '-lc', '-lc++', '-lc++abi', '-lunwind', '-lm',
    builtins,
    // Codeforces gives programs a very large stack. Put it first so that an
    // overflow traps instead of silently overwriting globals.
    '--stack-first',
    '-z', `stack-size=${opts.threads ? 1048576 : Math.min(64 * 1024 * 1024, maxMemoryBytes / 4)}`,
    // With threads every instance must attach to one shared memory, so the
    // module imports it; --export-memory is only implicit without --import-memory.
    ...(opts.threads
      ? ['--shared-memory', '--import-memory', '--export-memory',
         `--initial-memory=${THREAD_INITIAL_PAGES * 65536}`,
         `--max-memory=${THREAD_MAX_PAGES * 65536}`]
      : [`--max-memory=${maxMemoryBytes}`]),
    '-o', out,
  ]);
}

/* Splits a command line into argv, honouring single and double quotes so that
 * arguments containing spaces survive. */
function splitArgs(line) {
  const args = [];
  const pattern = /"([^"]*)"|'([^']*)'|(\S+)/g;
  let match;
  while ((match = pattern.exec(line || '')) !== null) {
    args.push(match[1] !== undefined ? match[1]
      : match[2] !== undefined ? match[2]
        : match[3]);
  }
  return args;
}

/* Input the program reads: whatever is in the input box first, then, if the
 * page gave us a shared buffer, live typing. Without that buffer there is no
 * way to block for input, so the preloaded text is simply followed by EOF. */
let stdinChannel = null;

function makeStdin(preloaded) {
  const encoder = new TextEncoder();
  let pending = preloaded ? encoder.encode(preloaded) : null;
  const readLive = stdinChannel
    ? StdinChannel.reader(stdinChannel, () => post({ id: 'stdin-request' }))
    : null;

  return function nextChunk() {
    if (pending) {
      const chunk = pending;
      pending = null;
      return chunk;
    }
    return readLive ? readLive() : null;
  };
}

/* wasi-threads: each thread is another worker running the same module against
 * the same memory.
 *
 * The threads are created by the page, not here. As soon as the program calls
 * join it blocks this worker in Atomics.wait, freezing its event loop - so a
 * thread started from here could never deliver its output or its errors. The
 * page is never blocked, so it owns the thread workers.
 *
 * thread-spawn must return a thread id synchronously, so the id is allocated
 * here and the worker starts a moment later; that is exactly what the spec
 * allows. */
let threadTid = 0;

function spawnThread(module, memory) {
  return function threadSpawn(startArg) {
    const tid = ++threadTid;
    post({ id: 'thread-spawn', data: { module, memory, tid, startArg } });
    return tid;
  };
}

function stopThreads() {
  post({ id: 'threads-done' });
}

async function validateProjectFiles(files, stdin, args) {
  const limits = { files: 32, sources: 16, fileBytes: 256 * 1024, totalBytes: 1024 * 1024, pathChars: 240, pathDepth: 16, directories: 128 };
  const projectFiles = Array.isArray(files) ? files.filter((file) => file?.virtual !== true) : [];
  if (!Array.isArray(files) || projectFiles.length === 0 || projectFiles.length > limits.files || files.length > limits.files + 1) {
    throw new Error('Project must contain between 1 and 32 files.');
  }
  const encoder = new TextEncoder();
  const seen = new Set();
  const directories = new Set();
  let totalBytes = 0;
  let sourceCount = 0;
  for (const file of files) {
    if (!file || typeof file.path !== 'string' || typeof file.content !== 'string') {
      throw new Error('Project files must have a relative path and text content.');
    }
    const path = file.path;
    if (!path || path.length > limits.pathChars || path.startsWith('/')
        || path.includes('\\') || path.includes('\0')
        || path.split('/').some((part) => !part || part === '.' || part === '..')) {
      throw new Error('Invalid project path: ' + path.slice(0, 80));
    }
    const parts = path.split('/');
    if (parts.length > limits.pathDepth) throw new Error(path + ' exceeds the 16-level path depth limit.');
    if (seen.has(path)) throw new Error('Duplicate project path: ' + path);
    if (directories.has(path)) throw new Error(path + ' conflicts with a directory required by another project file.');
    for (let depth = 1; depth < parts.length; depth++) {
      const parent = parts.slice(0, depth).join('/');
      if (seen.has(parent)) throw new Error(parent + ' is a file and cannot also be a project directory.');
      directories.add(parent);
    }
    seen.add(path);
    if (directories.size > limits.directories) throw new Error('Project exceeds the 128-directory limit.');
    const bytes = encoder.encode(file.content).byteLength;
    if (bytes > limits.fileBytes) throw new Error(path + ' exceeds the 256 KiB per-file source limit.');
    if (file.virtual !== true) totalBytes += bytes;
    if (totalBytes > limits.totalBytes) throw new Error('Project exceeds the 1 MiB total source limit.');
    if (SOURCE_EXT.test(path)) sourceCount++;
  }
  if (sourceCount === 0 || sourceCount > limits.sources) {
    throw new Error('Project must contain between 1 and 16 C/C++ source files.');
  }
  const stdinBytes = typeof stdin === 'string' ? encoder.encode(stdin).byteLength
    : stdin instanceof Uint8Array ? stdin.byteLength : 0;
  if (stdinBytes > 1024 * 1024) throw new Error('Standard input exceeds the 1 MiB input limit.');
  const argsBytes = encoder.encode(String(args || '')).byteLength;
  if (argsBytes > 64 * 1024) throw new Error('Program arguments exceed the 64 KiB input limit.');
}

// Linked programs by exact source and options, so repeated runs (stress tests
// alternate between two programs) compile once.
const programCache = new Map();
const PROGRAM_CACHE_LIMIT = 4;

async function build(payload) {
  logBytes = 0;
  logTruncated = false;
  memoryTelemetry = {
    compilerPeakBytes: 0,
    compilerByModule: {},
    guestPeakBytes: 0,
  };
  objectPathOwners.clear();
  compilerFsBudget = { fileBytesWritten: 0, entriesCreated: 0 };
  await validateProjectFiles(payload?.files, payload?.stdin, payload?.args);
  const { files, stdin } = payload;
  const opts = payload.options || {};
  const requestedOutput = Number(opts.maxOutputBytes);
  const maxOutputBytes = Number.isSafeInteger(requestedOutput)
    ? Math.min(Math.max(requestedOutput, 256), 200000)
    : 200000;
  const programOutput = { stdout: '', stderr: '' };
  let outputBytes = 0;
  const captureProgramOutput = (stream) => (value) => {
    const bytes = value instanceof Uint8Array ? value : new Uint8Array(value);
    if (!bytes.byteLength) return;
    const remaining = maxOutputBytes - outputBytes;
    const allowed = Math.min(bytes.byteLength, Math.max(0, remaining));
    if (allowed > 0) {
      const text = new TextDecoder().decode(bytes.subarray(0, allowed));
      outputBytes += allowed;
      programOutput[stream] += text;
      post({ id: 'program-output', data: { stream, text } });
    }
    if (allowed < bytes.byteLength) throw new OutputLimitError();
  };

  await loadSysroot();
  await ensureShim(opts);
  lastThrow = null;

  // Fresh project tree each run; the sysroot stays as it was unpacked.
  fs.unlink('/work');
  fs.mkdirp('/work/obj');
  for (const f of files) {
    const slash = f.path.lastIndexOf('/');
    if (slash > 0) fs.mkdirp('/work/' + f.path.slice(0, slash));
    fs.writeFile('/work/' + f.path, f.content);
  }

  const sources = files.filter(f => SOURCE_EXT.test(f.path));
  if (!sources.length) throw new Error('no source files (.c/.cc/.cpp/.cxx) in the project');

  // Threading headers compile fine without -pthread and then fail at run time
  // with an unhelpful exception, so say something before that happens.
  if (!opts.threads && files.some(f => THREAD_HEADERS.test(f.content))) {
    write('\x1b[93mwarning: this code uses threads but the "threads" box is not '
      + 'ticked, so std::thread will throw at run time\x1b[0m\n\n');
  }

  const cacheKey = JSON.stringify([files, opts.std, opts.opt, opts.flags, opts.maxMemoryBytes]);
  let program = opts.debug ? null : programCache.get(cacheKey);
  if (!program) {
    const incDirs = includeDirs(files);
    const objs = [];
    for (const src of sources) objs.push(await compile(src, opts, incDirs));

    const wasm = '/work/a.out.wasm';
    await link(objs, wasm, opts);

    const bytes = fs.readFile(wasm);
    if (!bytes) throw new Error('link produced no output');
    program = { linked: bytes.slice(), module: null };
  }
  const linked = program.linked;

  // In debug mode the linked module is rewritten to call __dbg_line at every
  // user source line; `binary` stays the original so DWARF lookups line up.
  const binary = linked;
  let session = null;
  let rewrite = null;
  let runnable = linked;
  if (opts.debug) {
    if (opts.threads) throw new Error('the debugger does not support threaded builds yet');
    if (typeof SharedArrayBuffer !== 'function') {
      throw new Error('the debugger needs a cross-origin isolated server (COOP/COEP) for SharedArrayBuffer');
    }
    const info = DebugInfo.parse(linked);
    if (!info.hasLines) throw new Error('no line table: cannot debug this build');
    const dwarf = DwarfInfo.parse(info.custom, info.bias);
    if (dwarf) dwarf.snapTo(DbgRewrite.bodies(linked));
    rewrite = DbgRewrite.instrument(linked, info.rows, {
      frameBase: (pc) => (dwarf ? dwarf.frameBaseAt(pc) : null),
      localSlots: (pc) => (dwarf ? dwarf.wasmLocalsAt(pc) : []),
    });
    if (!rewrite.instrumented) throw new Error('no debuggable lines found in your sources');
    runnable = rewrite.binary;
    session = DbgSession.create({
      post,
      points: rewrite.points,
      info,
      dwarf,
      memory: () => (programInstance ? programInstance.exports.memory : null),
    });
    post({ id: 'dbg-session', data: { sab: session.sab, layout: session.layout, points: rewrite.points } });
  }
  const module = program.module || await WebAssembly.compile(runnable);
  if (!opts.debug) {
    program.module = module;
    programCache.delete(cacheKey);
    programCache.set(cacheKey, program);
    if (programCache.size > PROGRAM_CACHE_LIMIT) programCache.delete(programCache.keys().next().value);
  }
  if (payload.compileOnly) {
    return { code: 0, compiledOnly: true, stdout: '', stderr: '', reason: null, memory: memoryTelemetry };
  }

  const argv = ['a.out', ...splitArgs(payload.args)];
  log(`running${argv.length > 1 ? ' ' + argv.slice(1).join(' ') : ''}\n\n`);
  const memory = opts.threads ? new WebAssembly.Memory({
    initial: THREAD_INITIAL_PAGES, maximum: THREAD_MAX_PAGES, shared: true,
  }) : null;

  const wasi = new WASI({
    fs,
    memory,
    args: argv,
    env: { USER: 'you', HOME: '/work', PATH: '/bin' },
    stdoutBytes: captureProgramOutput('stdout'),
    stderrBytes: captureProgramOutput('stderr'),
    stdin: makeStdin(stdin || ''),
    preopenPath: '/work',
    restrictGuestFsWrites: true,
    maxGuestFileSize: 8 * 1024 * 1024,
    maxGuestFileWriteBytes: 16 * 1024 * 1024,
    maxGuestFsEntries: 256,
    env: { USER: 'you', HOME: '/work', PATH: '/bin', PWD: '/work', TMPDIR: '/work' },
  });

  let instance = null;
  programInstance = null;
  const imports = {
    ...wasi.imports,
    playground: {
      on_line(id, framePointer) {
        if (session) session.onLine(id, framePointer);
      },
      on_local(slot, value) {
        if (session) session.onLocal(slot, value);
      },
      on_throw(type, what) {
        // The Error is only here for its stack: the shim calls this from the
        // frame that threw, so it still holds the whole chain below it.
        lastThrow = {
          type: DebugInfo.readCString(memory || (instance && instance.exports.memory), type),
          what: DebugInfo.readCString(memory || (instance && instance.exports.memory), what),
          error: new Error('throw'),
        };
      },
    },
    ...(opts.threads
      ? { env: { memory }, wasi: { 'thread-spawn': spawnThread(module, memory) } }
      : {}),
  };

  instance = await WebAssembly.instantiate(module, imports);
  programInstance = instance;
  let code;
  post({ id: 'program-ready' });
  try {
    code = wasi.start(instance);
  } catch (e) {
    stopThreads();
    if (session) post({ id: 'dbg-ended' });
    recordMemory('guest', wasi);
    if (e instanceof OutputLimitError) {
      return {
        code: 122, stdout: programOutput.stdout, stderr: programOutput.stderr,
        reason: 'output-limit', outputLimitExceeded: true, memory: memoryTelemetry,
      };
    }
    reportCrash(e, binary, opts, rewrite);
    return {
      code: TRAP_EXIT, stdout: programOutput.stdout, stderr: programOutput.stderr,
      reason: 'runtime-trap', memory: memoryTelemetry,
    };
  }
  recordMemory('guest', wasi);
  stopThreads();
  if (session) post({ id: 'dbg-ended' });
  if (code !== 0) write(`\\n\\x1b[91mprogram exited with code ${code}\\x1b[0m\\n`);
  return { code, stdout: programOutput.stdout, stderr: programOutput.stderr, reason: null, memory: memoryTelemetry };
}

// Matches the shell's convention for a process killed by a signal, which is
// what a trap is the wasm equivalent of.
const TRAP_EXIT = 134;

function reportCrash(error, binary, opts, rewrite) {
  // With standard wasm EH an uncaught C++ exception is not a trap: it unwinds
  // out of _start and arrives as a WebAssembly.Exception, which carries no JS
  // stack. What the throw shim recorded on the way past is used instead.
  if (typeof WebAssembly.Exception === 'function' && error instanceof WebAssembly.Exception) {
    write('\n\x1b[91mprogram crashed: uncaught exception (std::terminate)\x1b[0m\n');
    // The hint only earns its place when there is no backtrace to point at;
    // with one, the throw site already says whether threads were involved.
    if (!lastThrow) {
      write('\x1b[90m(nothing was recorded at the throw, so there is no backtrace)\x1b[0m\n');
      if (!opts.threads) {
        write('\x1b[90m(if it came from std::thread, tick the "threads" box and run again)\x1b[0m\n');
      }
      return;
    }
    const type = DebugInfo.demangleType(lastThrow.type) || 'unknown type';
    write(`\x1b[91m  ${type}${lastThrow.what ? ': ' + lastThrow.what : ''}\x1b[0m\n`);
    writeBacktrace(lastThrow.error, binary, rewrite);
    return;
  }
  const trap = error instanceof WebAssembly.RuntimeError
    ? error.message
    : (error && error.message) || String(error);
  write(`\n\x1b[91mRuntime trap: ${trap}\x1b[0m\n`);
  writeBacktrace(error, binary, rewrite);
}

// The debug sections are only read here: parsing them costs more than most
// programs take to run, and a run that ends normally never needs them.
function writeBacktrace(error, binary, rewrite) {
  let text = null;
  try {
    text = DebugInfo.backtrace(error, DebugInfo.parse(binary),
      rewrite ? { remap: rewrite.remap } : undefined);
  } catch (e) {
    write(`\x1b[90m(could not read debug info: ${e.message})\x1b[0m\n`);
    return;
  }
  if (text) write(`\n${text}\n`);
  else write('\x1b[90m(no wasm frames in the stack trace)\x1b[0m\n');
}

self.onmessage = async (event) => {
  const { id, data } = event.data;
  if (id === 'stdin-channel') {
    stdinChannel = data;
    return;
  }
  if (id !== 'run') return;
  try {
    const result = await build(data);
    post({ id: 'done', data: {
      ...result,
      ok: result.code === 0,
      message: `exit code ${result.code}`,
    } });
  } catch (e) {
    post({ id: 'done', data: {
      ok: false, compileFailed: true, code: 1,
      message: e && e.message ? e.message : String(e),
      memory: memoryTelemetry,
    } });
  }
};
