import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = new URL('.', import.meta.url);
const data = JSON.parse(await (await import('node:fs/promises')).readFile(new URL('./fixtures.json', root), 'utf8'));
const temp = mkdtempSync(join(tmpdir(), 'limitless-cf-wasm-corpus-'));
function compile(source, name) {
  const src = join(temp, name + '.cpp');
  const bin = join(temp, name);
  writeFileSync(src, source);
  const result = spawnSync('g++', ['-std=gnu++17', '-O2', '-pipe', src, '-o', bin], { encoding: 'utf8', timeout: 15000 });
  return { ...result, bin };
}
function fixtureStdin(item) {
  if (!item.stdinGenerator) return item.stdin || '';
  const generator = item.stdinGenerator;
  assert.equal(generator.type, 'sequence', item.id + ' has an unsupported stdin generator');
  const count = Number(generator.count);
  const start = Number(generator.start ?? 1);
  const step = Number(generator.step ?? 1);
  assert.ok(Number.isSafeInteger(count) && count >= 0 && count <= 200000, item.id + ' generator count is invalid');
  assert.ok(Number.isSafeInteger(start) && Number.isSafeInteger(step), item.id + ' generator range is invalid');
  const values = Array.from({ length: count }, (_, index) => String(start + index * step));
  return count + '\n' + values.join(' ') + '\n';
}
try {
  for (const item of data.portableRequired) {
    const built = compile(item.source, item.id);
    assert.equal(built.status, 0, item.id + ' should compile with the GNU++17 reference compiler: ' + built.stderr);
    const run = spawnSync(built.bin, [], { input: fixtureStdin(item), encoding: 'utf8', timeout: 3000, maxBuffer: 1024 * 1024 });
    assert.equal(run.status, 0, item.id + ' should exit cleanly: ' + run.stderr);
    assert.equal(run.stdout, item.stdout, item.id + ' output mismatch');
    process.stdout.write('PASS portable/' + item.id + '\n');
  }
  for (const item of data.remoteOnly) {
    const built = compile(item.source, item.id);
    assert.equal(built.status, 0, item.id + ' should compile with the GNU++17 reference compiler: ' + built.stderr);
    const run = spawnSync(built.bin, [], { input: item.stdin, encoding: 'utf8', timeout: 3000 });
    assert.equal(run.status, 0);
    assert.equal(run.stdout, item.stdout);
    process.stdout.write('PASS remote-only/' + item.id + ' (GNU++17 reference)\n');
  }
  for (const item of data.harness) {
    const built = compile(item.source, item.id);
    if (item.id === 'compile-error') {
      assert.notEqual(built.status, 0, 'invalid source must fail compilation');
    } else {
      assert.equal(built.status, 0, item.id + ' harness fixture should compile');
      if (item.wasiOnly) {
        process.stdout.write('PASS harness/' + item.id + ' (compile-only WASI-specific boundary)\\n');
        continue;
      }
      if (item.id === 'memory-cap') {
        process.stdout.write('PASS harness/memory-cap (compile-only native reference)\n');
        continue;
      }
      const run = spawnSync(built.bin, [], {
        encoding: 'utf8',
        timeout: item.timeoutMs,
        maxBuffer: item.maxOutputBytes,
      });
      if (item.id === 'timeout') assert.equal(run.error?.code, 'ETIMEDOUT');
      if (item.id === 'output-cap') assert.equal(run.error?.code, 'ENOBUFS');
      if (item.id === 'runtime-trap') assert.notEqual(run.status, 0, 'runtime trap must terminate abnormally');
    }
    process.stdout.write('PASS harness/' + item.id + '\n');
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
