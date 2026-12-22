/*
 * WASI snapshot preview1 host with an in-memory filesystem.
 *
 * Enough of the ABI for clang, wasm-ld and ordinary user programs: files,
 * directories, stdio, and the metadata calls the LLVM VFS makes. No sockets,
 * no threads, no real clock beyond wall time.
 */
(function (global) {
  'use strict';

  const E = {
    SUCCESS: 0, ACCES: 2, BADF: 8, EXIST: 20, INVAL: 28, ISDIR: 31,
    LOOP: 32, NOENT: 44, NOSPC: 51, NOSYS: 52, NOTDIR: 54, NOTEMPTY: 55, PERM: 63, SPIPE: 70,
  };

  const FILETYPE = { UNKNOWN: 0, DIRECTORY: 3, REGULAR_FILE: 4, CHARACTER_DEVICE: 2 };

  const RIGHTS_ALL = 0xFFFFFFFFn | (0xFFFFFFFFn << 32n);

  const OFLAGS = { CREAT: 1, DIRECTORY: 2, EXCL: 4, TRUNC: 8 };
  const FDFLAGS = { APPEND: 1 };

  /* TextDecoder rejects views backed by a SharedArrayBuffer, which is exactly
   * what a threaded program's memory is - so copy out of shared memory first. */
  const DECODER = new TextDecoder('utf-8');

  function decodeBytes(bytes) {
    const shared = typeof SharedArrayBuffer === 'function'
      && bytes.buffer instanceof SharedArrayBuffer;
    return DECODER.decode(shared ? bytes.slice() : bytes);
  }

  class ProcExit extends Error {
    constructor(code) { super(`exited with code ${code}`); this.code = code; }
  }

  /* ---------------- filesystem ---------------- */

  // Clang's FileManager keys files by (device, inode), so every node needs a
  // distinct one or headers get mistaken for each other.
  let nextInode = 1;

  class Node {
    constructor(type, name) {
      this.type = type;
      this.name = name;
      this.ino = nextInode++;
      this.children = type === 'dir' ? new Map() : null;
      this.data = type === 'file' ? new Uint8Array(0) : null;
      this.mtime = Date.now();
    }
    get size() { return this.type === 'file' ? this.data.length : 0; }
  }

  function splitPath(path) {
    return path.split('/').filter(p => p !== '' && p !== '.');
  }

  class MemFS {
    constructor() { this.root = new Node('dir', ''); }

    lookup(path) {
      let node = this.root;
      for (const part of splitPath(path)) {
        if (node.type !== 'dir') return null;
        if (part === '..') continue; // no parent links; clang never needs them
        node = node.children.get(part);
        if (!node) return null;
      }
      return node;
    }

    mkdirp(path) {
      let node = this.root;
      for (const part of splitPath(path)) {
        let next = node.children.get(part);
        if (!next) { next = new Node('dir', part); node.children.set(part, next); }
        else if (next.type !== 'dir') throw new Error(`${path} exists and is not a directory`);
        node = next;
      }
      return node;
    }

    parentOf(path) {
      const parts = splitPath(path);
      const name = parts.pop();
      let node = this.root;
      for (const part of parts) {
        node = node.children && node.children.get(part);
        if (!node || node.type !== 'dir') return [null, name];
      }
      return [node, name];
    }

    writeFile(path, contents) {
      const [parent, name] = this.parentOf(path);
      const dir = parent || this.mkdirp(path.replace(/\/[^/]*$/, ''));
      const node = new Node('file', name);
      node.data = typeof contents === 'string' ? new TextEncoder().encode(contents)
        : contents instanceof ArrayBuffer ? new Uint8Array(contents)
          : new Uint8Array(contents);
      dir.children.set(name, node);
      return node;
    }

    readFile(path) {
      const node = this.lookup(path);
      return node && node.type === 'file' ? node.data : null;
    }

    unlink(path) {
      const [parent, name] = this.parentOf(path);
      if (!parent) return false;
      return parent.children.delete(name);
    }
  }

  /* ---------------- open file descriptors ---------------- */

  class FileDesc {
    constructor(node, path, opts) {
      this.node = node;
      this.path = path;
      this.offset = 0;
      this.append = !!(opts && opts.append);
      this.dirEntries = null;
    }
  }

  class StdioDesc {
    constructor(kind, io, ioBytes) { this.kind = kind; this.io = io; this.ioBytes = ioBytes || null; }
  }

  /* ---------------- the host ---------------- */

  class WASI {
    // options: {fs, args, env, stdout, stderr, stdoutBytes, stderrBytes, stdin, preopenPath, restrictGuestFsWrites}
    constructor(options) {
      this.fs = options.fs || new MemFS();
      this.importedMemory = options.memory || null;
      this.args = options.args || ['program'];
      this.env = options.env || {};
      this.onStdout = options.stdout || (() => { });
      this.onStderr = options.stderr || options.stdout || (() => { });
      this.onStdoutBytes = options.stdoutBytes || null;
      this.onStderrBytes = options.stderrBytes || options.stdoutBytes || null;
      this.restrictGuestFsWrites = Boolean(options.restrictGuestFsWrites);
      this.onPathOpen = typeof options.onPathOpen === 'function' ? options.onPathOpen : null;
      this.maxGuestFileSize = Number.isSafeInteger(options.maxGuestFileSize) ? options.maxGuestFileSize : 8 * 1024 * 1024;
      this.maxGuestFileWriteBytes = Number.isSafeInteger(options.maxGuestFileWriteBytes) ? options.maxGuestFileWriteBytes : 16 * 1024 * 1024;
      this.maxGuestFsEntries = Number.isSafeInteger(options.maxGuestFsEntries) ? options.maxGuestFsEntries : 256;
      this.guestFileBytesWritten = 0;
      this.guestFsEntriesCreated = 0;
      // stdin is either fixed bytes/text, or a function called when the program
      // reads and the buffer is empty. The function blocks until input arrives
      // and returns null at end of input - that is what makes std::cin
      // interactive.
      this.stdinFn = typeof options.stdin === 'function' ? options.stdin : null;
      this.stdinBytes = this.stdinFn ? new Uint8Array(0)
        : options.stdin instanceof Uint8Array ? options.stdin
          : new TextEncoder().encode(options.stdin || '');
      this.stdinPos = 0;
      this.stdinEof = false;

      this.fds = new Map();
      this.fds.set(0, new StdioDesc('stdin', null));
      this.fds.set(1, new StdioDesc('stdout', this.onStdout, this.onStdoutBytes));
      this.fds.set(2, new StdioDesc('stderr', this.onStderr, this.onStderrBytes));
      // The program can use a private /work preopen; absolute sysroot paths
      // remain readable, but mutation is separately restricted below.
      const preopenPath = options.preopenPath || '/';
      // A preopen must exist in MemFS as well as in the descriptor table. If
      // /work is absent, falling back to the root while labeling the descriptor
      // /work makes parentOf('/work/file') fail with ENOENT on the first write.
      const preopenNode = this.fs.lookup(preopenPath) || this.fs.mkdirp(preopenPath);
      this.fds.set(3, new FileDesc(preopenNode, preopenPath));
      this.preopens = new Map([[3, preopenPath]]);
      this.nextFd = 4;

      this.instance = null;
      this.exitCode = null;
      this.imports = this.buildImports();
    }

    /* --- memory helpers --- */

    get memory() {
      // With threads the memory is imported and shared; otherwise the module
      // defines and exports its own.
      return this.importedMemory || this.instance.exports.memory;
    }

    get view() {
      const buffer = this.memory.buffer;
      // Plain memory is replaced on growth, but a SharedArrayBuffer grows in
      // place and keeps its identity - so the length has to be checked too.
      if (this._buffer !== buffer || this._byteLength !== buffer.byteLength) {
        this._buffer = buffer;
        this._byteLength = buffer.byteLength;
        this._view = new DataView(buffer);
        this._u8 = new Uint8Array(buffer);
      }
      return this._view;
    }
    get u8() { this.view; return this._u8; }

    readString(ptr, len) {
      return decodeBytes(this.u8.subarray(ptr, ptr + len));
    }

    /* Tops up the stdin buffer from the live source when it runs dry. */
    fillStdin() {
      if (!this.stdinFn || this.stdinEof) return;
      if (this.stdinPos < this.stdinBytes.length) return;
      const more = this.stdinFn();
      if (!more || more.length === 0) {
        this.stdinEof = true;
        return;
      }
      this.stdinBytes = more;
      this.stdinPos = 0;
    }

    iovs(ptr, count) {
      const out = [];
      for (let i = 0; i < count; i++) {
        const buf = this.view.getUint32(ptr + i * 8, true);
        const len = this.view.getUint32(ptr + i * 8 + 4, true);
        out.push(this.u8.subarray(buf, buf + len));
      }
      return out;
    }

    allocFd(desc) {
      const fd = this.nextFd++;
      this.fds.set(fd, desc);
      return fd;
    }

    isCurrentWorkingDirectoryFd(dirfd) {
      // wasi-libc toolchains expose AT_FDCWD as either -2 or -100 depending
      // on the libc compatibility layer. Both resolve through the private
      // /work preopen; neither grants access to the host/root filesystem.
      return dirfd === -2 || dirfd === -100;
    }

    resolve(dirfd, path) {
      const base = this.fds.get(this.isCurrentWorkingDirectoryFd(dirfd) ? 3 : dirfd);
      if (path.startsWith('/')) return path;
      const prefix = base instanceof FileDesc ? base.path : '/';
      return (prefix === '/' ? '' : prefix) + '/' + path;
    }

    isGuestWritablePath(path) {
      if (!this.restrictGuestFsWrites) return true;
      // Match MemFS semantics: dot and dot-dot components do not traverse.
      const parts = String(path || '').split('/').filter((part) => part && part !== '.' && part !== '..');
      return ('/' + parts.join('/')).startsWith('/work/');
    }

    /* --- filestat/fdstat writers --- */

    writeFilestat(ptr, node) {
      const v = this.view;
      const mtimeNs = BigInt(Math.round(node.mtime)) * 1000000n;
      v.setBigUint64(ptr, 1n, true);                        // dev
      v.setBigUint64(ptr + 8, BigInt(node.ino || 0), true); // ino
      v.setUint8(ptr + 16, node.type === 'dir' ? FILETYPE.DIRECTORY : FILETYPE.REGULAR_FILE);
      v.setBigUint64(ptr + 24, 1n, true);       // nlink
      v.setBigUint64(ptr + 32, BigInt(node.size), true);
      v.setBigUint64(ptr + 40, mtimeNs, true);  // atim
      v.setBigUint64(ptr + 48, mtimeNs, true);  // mtim
      v.setBigUint64(ptr + 56, mtimeNs, true);  // ctim
    }

    /* --- the import object --- */

    buildImports() {
      const self_ = this;
      const ok = E.SUCCESS;

      const api = {
        proc_exit(code) { throw new ProcExit(code); },

        args_sizes_get(countPtr, sizePtr) {
          const enc = new TextEncoder();
          let size = 0;
          for (const a of self_.args) size += enc.encode(a).length + 1;
          self_.view.setUint32(countPtr, self_.args.length, true);
          self_.view.setUint32(sizePtr, size, true);
          return ok;
        },

        args_get(ptrsPtr, bufPtr) {
          const enc = new TextEncoder();
          for (const arg of self_.args) {
            self_.view.setUint32(ptrsPtr, bufPtr, true);
            ptrsPtr += 4;
            const bytes = enc.encode(arg);
            self_.u8.set(bytes, bufPtr);
            self_.u8[bufPtr + bytes.length] = 0;
            bufPtr += bytes.length + 1;
          }
          return ok;
        },

        environ_sizes_get(countPtr, sizePtr) {
          const enc = new TextEncoder();
          const names = Object.keys(self_.env);
          let size = 0;
          for (const n of names) size += enc.encode(`${n}=${self_.env[n]}`).length + 1;
          self_.view.setUint32(countPtr, names.length, true);
          self_.view.setUint32(sizePtr, size, true);
          return ok;
        },

        environ_get(ptrsPtr, bufPtr) {
          const enc = new TextEncoder();
          for (const name of Object.keys(self_.env)) {
            self_.view.setUint32(ptrsPtr, bufPtr, true);
            ptrsPtr += 4;
            const bytes = enc.encode(`${name}=${self_.env[name]}`);
            self_.u8.set(bytes, bufPtr);
            self_.u8[bufPtr + bytes.length] = 0;
            bufPtr += bytes.length + 1;
          }
          return ok;
        },

        clock_res_get(id, ptr) {
          self_.view.setBigUint64(ptr, 1000000n, true);
          return ok;
        },

        clock_time_get(id, precision, ptr) {
          self_.view.setBigUint64(ptr, BigInt(Date.now()) * 1000000n, true);
          return ok;
        },

        random_get(ptr, len) {
          // crypto refuses to write into a view of shared memory, so fill a
          // private buffer and copy it across.
          const bytes = new Uint8Array(len);
          crypto.getRandomValues(bytes);
          self_.u8.set(bytes, ptr);
          return ok;
        },

        sched_yield() { return ok; },

        fd_prestat_get(fd, ptr) {
          const name = self_.preopens.get(fd);
          if (name === undefined) return E.BADF;
          if (self_.onPathOpen) self_.onPathOpen({ syscall: 'fd_prestat_get', fd, name });
          self_.view.setUint8(ptr, 0); // preopentype: dir
          self_.view.setUint32(ptr + 4, new TextEncoder().encode(name).length, true);
          return ok;
        },

        fd_prestat_dir_name(fd, ptr, len) {
          const name = self_.preopens.get(fd);
          if (name === undefined) return E.BADF;
          if (self_.onPathOpen) self_.onPathOpen({ syscall: 'fd_prestat_dir_name', fd, name, len });
          const bytes = new TextEncoder().encode(name);
          self_.u8.set(bytes.subarray(0, len), ptr);
          return ok;
        },

        fd_fdstat_get(fd, ptr) {
          const desc = self_.fds.get(fd);
          if (self_.onPathOpen) self_.onPathOpen({
            syscall: 'fd_fdstat_get', fd, known: Boolean(desc),
            type: desc instanceof StdioDesc ? 'stdio' : desc?.node?.type || null,
            preopen: self_.preopens.has(fd),
          });
          if (!desc) return E.BADF;
          const v = self_.view;
          const type = desc instanceof StdioDesc ? FILETYPE.CHARACTER_DEVICE
            : desc.node.type === 'dir' ? FILETYPE.DIRECTORY : FILETYPE.REGULAR_FILE;
          v.setUint8(ptr, type);
          v.setUint16(ptr + 2, 0, true);
          v.setBigUint64(ptr + 8, RIGHTS_ALL, true);
          v.setBigUint64(ptr + 16, RIGHTS_ALL, true);
          return ok;
        },

        fd_fdstat_set_flags(fd, flags) { return ok; },
        fd_fdstat_set_rights(fd, base, inheriting) { return ok; },

        fd_filestat_get(fd, ptr) {
          const desc = self_.fds.get(fd);
          if (!desc) return E.BADF;
          if (desc instanceof StdioDesc) {
            self_.writeFilestat(ptr, { type: 'file', size: 0, mtime: Date.now() });
            self_.view.setUint8(ptr + 16, FILETYPE.CHARACTER_DEVICE);
            return ok;
          }
          self_.writeFilestat(ptr, desc.node);
          return ok;
        },

        fd_filestat_set_size(fd, size) {
          const desc = self_.fds.get(fd);
          if (!desc || desc instanceof StdioDesc) return E.BADF;
          if (desc.node.type !== 'file') return E.ISDIR;
          const nextSize = Number(size);
          if (!Number.isSafeInteger(nextSize) || nextSize < 0) return E.INVAL;
          if (self_.restrictGuestFsWrites) {
            if (!self_.isGuestWritablePath(desc.path)) return E.ACCES;
            if (nextSize > self_.maxGuestFileSize) return E.NOSPC;
            const growth = Math.max(0, nextSize - desc.node.data.length);
            if (self_.guestFileBytesWritten + growth > self_.maxGuestFileWriteBytes) return E.NOSPC;
            self_.guestFileBytesWritten += growth;
          }
          const next = new Uint8Array(nextSize);
          next.set(desc.node.data.subarray(0, nextSize));
          desc.node.data = next;
          return ok;
        },

        fd_filestat_set_times(fd, atim, mtim, flags) { return ok; },

        fd_read(fd, iovsPtr, iovsLen, nreadPtr) {
          const desc = self_.fds.get(fd);
          if (!desc) return E.BADF;
          let read = 0;
          for (const buf of self_.iovs(iovsPtr, iovsLen)) {
            let chunk;
            if (desc instanceof StdioDesc) {
              if (desc.kind !== 'stdin') return E.BADF;
              self_.fillStdin();
              chunk = self_.stdinBytes.subarray(self_.stdinPos, self_.stdinPos + buf.length);
              self_.stdinPos += chunk.length;
            } else {
              chunk = desc.node.data.subarray(desc.offset, desc.offset + buf.length);
              desc.offset += chunk.length;
            }
            buf.set(chunk);
            read += chunk.length;
            if (chunk.length < buf.length) break;
          }
          self_.view.setUint32(nreadPtr, read, true);
          return ok;
        },

        fd_pread(fd, iovsPtr, iovsLen, offset, nreadPtr) {
          const desc = self_.fds.get(fd);
          if (!desc || desc instanceof StdioDesc) return E.BADF;
          let pos = Number(offset), read = 0;
          for (const buf of self_.iovs(iovsPtr, iovsLen)) {
            const chunk = desc.node.data.subarray(pos, pos + buf.length);
            buf.set(chunk);
            pos += chunk.length;
            read += chunk.length;
            if (chunk.length < buf.length) break;
          }
          self_.view.setUint32(nreadPtr, read, true);
          return ok;
        },

        fd_write(fd, iovsPtr, iovsLen, nwrittenPtr) {
          const desc = self_.fds.get(fd);
          if (self_.onPathOpen && !(desc instanceof StdioDesc)) {
            self_.onPathOpen({ syscall: 'fd_write.enter', fd, path: desc?.path || null, nodeType: desc?.node?.type || null, iovsLen });
          }
          if (!desc) return E.BADF;
          let written = 0;
          for (const buf of self_.iovs(iovsPtr, iovsLen)) {
            if (desc instanceof StdioDesc) {
              if (desc.kind === 'stdin') return E.BADF;
              if (desc.ioBytes) desc.ioBytes(buf);
              else desc.io(decodeBytes(buf));
            } else {
              const node = desc.node;
              if (node.type !== 'file') return E.ISDIR;
              const at = desc.append ? node.data.length : desc.offset;
              const end = at + buf.length;
              if (!Number.isSafeInteger(at) || at < 0 || !Number.isSafeInteger(end)) return E.INVAL;
              if (self_.restrictGuestFsWrites) {
                if (!self_.isGuestWritablePath(desc.path)) return E.ACCES;
                if (end > self_.maxGuestFileSize) return E.NOSPC;
                if (self_.guestFileBytesWritten + buf.length > self_.maxGuestFileWriteBytes) return E.NOSPC;
                self_.guestFileBytesWritten += buf.length;
              }
              if (end > node.data.length) {
                const next = new Uint8Array(end);
                next.set(node.data);
                node.data = next;
              }
              node.data.set(buf, at);
              desc.offset = end;
              node.mtime = Date.now();
            }
            written += buf.length;
          }
          self_.view.setUint32(nwrittenPtr, written, true);
          return ok;
        },

        fd_pwrite(fd, iovsPtr, iovsLen, offset, nwrittenPtr) {
          const desc = self_.fds.get(fd);
          if (!desc || desc instanceof StdioDesc) return E.BADF;
          let pos = Number(offset), written = 0;
          const node = desc.node;
          if (node.type !== 'file') return E.ISDIR;
          if (!Number.isSafeInteger(pos) || pos < 0) return E.INVAL;
          for (const buf of self_.iovs(iovsPtr, iovsLen)) {
            const end = pos + buf.length;
            if (!Number.isSafeInteger(end)) return E.INVAL;
            if (self_.restrictGuestFsWrites) {
              if (!self_.isGuestWritablePath(desc.path)) return E.ACCES;
              if (end > self_.maxGuestFileSize) return E.NOSPC;
              if (self_.guestFileBytesWritten + buf.length > self_.maxGuestFileWriteBytes) return E.NOSPC;
              self_.guestFileBytesWritten += buf.length;
            }
            if (end > node.data.length) {
              const next = new Uint8Array(end);
              next.set(node.data);
              node.data = next;
            }
            node.data.set(buf, pos);
            pos = end;
            written += buf.length;
          }
          self_.view.setUint32(nwrittenPtr, written, true);
          return ok;
        },

        fd_seek(fd, offset, whence, newOffsetPtr) {
          const desc = self_.fds.get(fd);
          if (!desc) return E.BADF;
          if (desc instanceof StdioDesc) return E.SPIPE;
          if (desc.node.type !== 'file') return E.ISDIR;
          const delta = Number(offset);
          const base = whence === 0 ? 0 : whence === 1 ? desc.offset : whence === 2 ? desc.node.data.length : null;
          if (base === null) return E.INVAL;
          const next = base + delta;
          if (!Number.isSafeInteger(next) || next < 0) return E.INVAL;
          desc.offset = next;
          self_.view.setBigUint64(newOffsetPtr, BigInt(desc.offset), true);
          return ok;
        },

        fd_tell(fd, ptr) {
          const desc = self_.fds.get(fd);
          if (!desc || desc instanceof StdioDesc) return E.BADF;
          self_.view.setBigUint64(ptr, BigInt(desc.offset), true);
          return ok;
        },

        fd_close(fd) {
          if (self_.onPathOpen) self_.onPathOpen({
            syscall: 'fd_close', fd, known: self_.fds.has(fd), preopen: self_.preopens.has(fd),
          });
          if (!self_.fds.has(fd)) return E.BADF;
          if (fd > 3) self_.fds.delete(fd);
          return ok;
        },

        fd_renumber(from, to) {
          const desc = self_.fds.get(from);
          if (!desc) return E.BADF;
          self_.fds.set(to, desc);
          self_.fds.delete(from);
          return ok;
        },

        fd_sync() { return ok; },
        fd_datasync() { return ok; },
        fd_advise() { return ok; },
        fd_allocate() { return ok; },

        fd_readdir(fd, bufPtr, bufLen, cookie, usedPtr) {
          const desc = self_.fds.get(fd);
          if (!desc || desc instanceof StdioDesc || desc.node.type !== 'dir') return E.BADF;
          const entries = [...desc.node.children.values()];
          const enc = new TextEncoder();
          let used = 0;
          let index = Number(cookie);
          while (index < entries.length) {
            const node = entries[index];
            const name = enc.encode(node.name);
            if (used + 24 + name.length > bufLen) break;
            const v = self_.view;
            v.setBigUint64(bufPtr + used, BigInt(index + 1), true);   // d_next
            v.setBigUint64(bufPtr + used + 8, BigInt(node.ino), true);
            v.setUint32(bufPtr + used + 16, name.length, true);
            v.setUint8(bufPtr + used + 20,
              node.type === 'dir' ? FILETYPE.DIRECTORY : FILETYPE.REGULAR_FILE);
            self_.u8.set(name, bufPtr + used + 24);
            used += 24 + name.length;
            index++;
          }
          self_.view.setUint32(usedPtr, used, true);
          return ok;
        },

        path_open(dirfd, dirflags, pathPtr, pathLen, oflags, rightsBase, rightsInh,
                  fdflags, fdPtr) {
          if (self_.onPathOpen) self_.onPathOpen({
            syscall: 'path_open.enter', dirfd, pathLen, oflags, fdflags,
            cwdFd: self_.isCurrentWorkingDirectoryFd(dirfd),
            fdKnown: self_.fds.has(self_.isCurrentWorkingDirectoryFd(dirfd) ? 3 : dirfd),
          });
          const rawPath = self_.readString(pathPtr, pathLen);
          const path = self_.resolve(dirfd, rawPath);
          const traceOpen = (code) => {
            if (self_.onPathOpen) {
              const [parent] = self_.fs.parentOf(path);
              self_.onPathOpen({
                syscall: 'path_open', dirfd, rawPath, path, oflags, code,
                parentExists: Boolean(parent),
                preopenPath: self_.preopens.get(3) || null,
              });
            }
          };
          let node = self_.fs.lookup(path);
          if (self_.restrictGuestFsWrites && (oflags & (OFLAGS.CREAT | OFLAGS.TRUNC)) && !self_.isGuestWritablePath(path)) { traceOpen(E.ACCES); return E.ACCES; }

          if (oflags & OFLAGS.DIRECTORY && node && node.type !== 'dir') { traceOpen(E.NOTDIR); return E.NOTDIR; }
          if (node && (oflags & OFLAGS.EXCL) && (oflags & OFLAGS.CREAT)) { traceOpen(E.EXIST); return E.EXIST; }

          if (!node) {
            if (!(oflags & OFLAGS.CREAT)) { traceOpen(E.NOENT); return E.NOENT; }
            const [parent] = self_.fs.parentOf(path);
            if (!parent) { traceOpen(E.NOENT); return E.NOENT; }
            if (self_.restrictGuestFsWrites) {
              if (!self_.isGuestWritablePath(path)) return E.ACCES;
              if (self_.guestFsEntriesCreated >= self_.maxGuestFsEntries) { traceOpen(E.NOSPC); return E.NOSPC; }
              self_.guestFsEntriesCreated++;
            }
            node = self_.fs.writeFile(path, new Uint8Array(0));
          } else if ((oflags & OFLAGS.TRUNC) && node.type === 'file') {
            node.data = new Uint8Array(0);
          }

          const desc = new FileDesc(node, path, { append: !!(fdflags & FDFLAGS.APPEND) });
          self_.view.setUint32(fdPtr, self_.allocFd(desc), true);
          traceOpen(ok);
          return ok;
        },

        path_filestat_get(dirfd, flags, pathPtr, pathLen, ptr) {
          const rawPath = self_.readString(pathPtr, pathLen);
          const path = self_.resolve(dirfd, rawPath);
          const node = self_.fs.lookup(path);
          if (self_.onPathOpen) self_.onPathOpen({
            syscall: 'path_filestat_get', dirfd, rawPath, path, exists: Boolean(node),
          });
          if (!node) return E.NOENT;
          self_.writeFilestat(ptr, node);
          return ok;
        },

        path_filestat_set_times() { return ok; },

        path_create_directory(dirfd, pathPtr, pathLen) {
          const path = self_.resolve(dirfd, self_.readString(pathPtr, pathLen));
          if (self_.fs.lookup(path)) return E.EXIST;
          if (self_.restrictGuestFsWrites) {
            if (!self_.isGuestWritablePath(path)) return E.ACCES;
            const depth = path.split('/').filter((part) => part && part !== '.' && part !== '..').length;
            if (depth > 16 || self_.guestFsEntriesCreated + depth > self_.maxGuestFsEntries) return E.NOSPC;
            self_.guestFsEntriesCreated += depth;
          }
          self_.fs.mkdirp(path);
          return ok;
        },

        path_unlink_file(dirfd, pathPtr, pathLen) {
          const path = self_.resolve(dirfd, self_.readString(pathPtr, pathLen));
          const node = self_.fs.lookup(path);
          if (!node) return E.NOENT;
          if (node.type === 'dir') return E.ISDIR;
          if (self_.restrictGuestFsWrites && !self_.isGuestWritablePath(path)) return E.ACCES;
          self_.fs.unlink(path);
          return ok;
        },

        path_remove_directory(dirfd, pathPtr, pathLen) {
          const path = self_.resolve(dirfd, self_.readString(pathPtr, pathLen));
          const node = self_.fs.lookup(path);
          if (!node) return E.NOENT;
          if (node.type !== 'dir') return E.NOTDIR;
          if (node.children.size) return E.NOTEMPTY;
          if (self_.restrictGuestFsWrites && !self_.isGuestWritablePath(path)) return E.ACCES;
          self_.fs.unlink(path);
          return ok;
        },

        path_rename(oldFd, oldPtr, oldLen, newFd, newPtr, newLen) {
          const from = self_.resolve(oldFd, self_.readString(oldPtr, oldLen));
          const to = self_.resolve(newFd, self_.readString(newPtr, newLen));
          if (self_.restrictGuestFsWrites && (!self_.isGuestWritablePath(from) || !self_.isGuestWritablePath(to))) return E.ACCES;
          const node = self_.fs.lookup(from);
          if (!node) return E.NOENT;
          const [parent, name] = self_.fs.parentOf(to);
          if (!parent) return E.NOENT;
          self_.fs.unlink(from);
          node.name = name;
          parent.children.set(name, node);
          return ok;
        },

        // Symlinks are not modelled; report their absence rather than lying.
        path_symlink() { return E.NOSYS; },
        path_readlink() { return E.INVAL; },
        path_link() { return E.NOSYS; },

        poll_oneoff(inPtr, outPtr, nsubs, neventsPtr) {
          self_.view.setUint32(neventsPtr, 0, true);
          return E.NOSYS;
        },

        proc_raise() { return E.NOSYS; },
        sock_accept() { return E.NOSYS; },
        sock_recv() { return E.NOSYS; },
        sock_send() { return E.NOSYS; },
        sock_shutdown() { return E.NOSYS; },
      };

      return { wasi_snapshot_preview1: api, wasi_unstable: api };
    }

    /* --- running --- */

    /* Binds an instance without running it - used by spawned threads, which
     * enter through wasi_thread_start rather than _start. */
    attach(instance) {
      this.instance = instance;
      this._buffer = null;
      this._byteLength = -1;
    }

    // Returns the process exit code (0 on a clean _start return).
    start(instance) {
      this.instance = instance;
      this._buffer = null;
      this._byteLength = -1;
      try {
        instance.exports._start();
        return 0;
      } catch (e) {
        if (e instanceof ProcExit) return e.code;
        throw e;
      }
    }
  }

  global.WASI = WASI;
  global.MemFS = MemFS;
  global.WASIProcExit = ProcExit;
})(typeof self !== 'undefined' ? self : this);
