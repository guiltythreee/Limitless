#!/usr/bin/env node
"use strict";

const fs = require("node:fs/promises");
const path = require("node:path");

async function exists(target) {
  try {
    await fs.lstat(target);
    return true;
  } catch (error) {
    if (error && error.code === "ENOENT") return false;
    throw error;
  }
}

async function requireDirectory(target, label, optional = false) {
  try {
    const stat = await fs.lstat(target);
    if (stat.isSymbolicLink() || !stat.isDirectory()) {
      throw new Error(`${label} must be a real directory: ${target}`);
    }
    return true;
  } catch (error) {
    if (error && error.code === "ENOENT" && optional) return false;
    throw error;
  }
}

async function listFiles(root) {
  const files = [];
  async function visit(directory, prefix) {
    const entries = await fs.readdir(directory, { withFileTypes: true });
    entries.sort((left, right) => left.name.localeCompare(right.name));
    for (const entry of entries) {
      const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
      const absolute = path.join(directory, entry.name);
      if (entry.isSymbolicLink()) {
        throw new Error(`Refusing symbolic link in static assets: ${relative}`);
      }
      if (entry.isDirectory()) {
        await visit(absolute, relative);
      } else if (entry.isFile()) {
        files.push(relative);
      } else {
        throw new Error(`Unsupported static asset entry: ${relative}`);
      }
    }
  }
  await visit(root, "");
  return files;
}

async function sameBytes(left, right) {
  const [leftBytes, rightBytes] = await Promise.all([fs.readFile(left), fs.readFile(right)]);
  return leftBytes.equals(rightBytes);
}

/**
 * Replace an export with the incoming build while retaining every prior
 * content-hashed Next.js asset under _next/static. HTML, route data, and
 * .source-commit always come from the incoming build.
 *
 * previousDir may equal targetDir (the normal publisher case).
 */
async function mergeStaticExportAssets({ previousDir, incomingDir, targetDir }) {
  if (!incomingDir || !targetDir) {
    throw new Error("incomingDir and targetDir are required");
  }
  const previous = previousDir ? path.resolve(previousDir) : null;
  const incoming = path.resolve(incomingDir);
  const target = path.resolve(targetDir);
  if (incoming === target) {
    throw new Error("incomingDir and targetDir must be different");
  }
  await requireDirectory(incoming, "Incoming export");
  const incomingStatic = path.join(incoming, "_next", "static");
  await requireDirectory(incomingStatic, "Incoming _next/static");
  await listFiles(incomingStatic);

  const parent = path.dirname(target);
  await fs.mkdir(parent, { recursive: true });
  const staging = await fs.mkdtemp(path.join(parent, `.${path.basename(target)}.stage-`));
  let backup = null;
  try {
    await fs.cp(incoming, staging, { recursive: true, force: true });
    const stagedStatic = path.join(staging, "_next", "static");
    await fs.mkdir(stagedStatic, { recursive: true });

    let retainedAssets = 0;
    let identicalAssets = 0;
    let retainedBytes = 0;
    if (previous) {
      const previousStatic = path.join(previous, "_next", "static");
      if (await requireDirectory(previousStatic, "Previous _next/static", true)) {
        for (const relative of await listFiles(previousStatic)) {
          const from = path.join(previousStatic, ...relative.split("/"));
          const to = path.join(stagedStatic, ...relative.split("/"));
          if (await exists(to)) {
            if (!(await sameBytes(from, to))) {
              throw new Error(`Content-hashed static asset collision at ${relative}; refusing to overwrite either version.`);
            }
            identicalAssets += 1;
          } else {
            await fs.mkdir(path.dirname(to), { recursive: true });
            await fs.copyFile(from, to);
            retainedAssets += 1;
            retainedBytes += (await fs.stat(from)).size;
          }
        }
      }
    }

    const totalAssets = (await listFiles(stagedStatic)).length;
    if (await exists(target)) {
      await requireDirectory(target, "Static export target");
      backup = path.join(parent, `.${path.basename(target)}.backup-${process.pid}-${Date.now()}`);
      await fs.rename(target, backup);
    }
    try {
      await fs.rename(staging, target);
    } catch (error) {
      if (backup) {
        await fs.rename(backup, target);
        backup = null;
      }
      throw error;
    }
    if (backup) {
      await fs.rm(backup, { recursive: true, force: true });
      backup = null;
    }
    return { retainedAssets, identicalAssets, totalAssets, retainedBytes };
  } catch (error) {
    await fs.rm(staging, { recursive: true, force: true }).catch(() => {});
    if (backup && !(await exists(target))) {
      await fs.rename(backup, target).catch(() => {});
    }
    throw error;
  }
}

function parseArgs(argv) {
  const values = {};
  for (let index = 0; index < argv.length; index += 2) {
    const key = argv[index];
    const value = argv[index + 1];
    if (!key || !key.startsWith("--") || !value) {
      throw new Error("Usage: merge-static-export-assets.cjs --previous <dir> --incoming <dir> --target <dir>");
    }
    values[key.slice(2)] = value;
  }
  return values;
}

if (require.main === module) {
  const args = parseArgs(process.argv.slice(2));
  mergeStaticExportAssets({
    previousDir: args.previous,
    incomingDir: args.incoming,
    targetDir: args.target,
  }).then((summary) => {
    console.log(`Static export asset compatibility: retained ${summary.retainedAssets} prior assets (${summary.retainedBytes} bytes); ${summary.totalAssets} total _next/static files.`);
  }).catch((error) => {
    console.error(error && error.stack ? error.stack : String(error));
    process.exitCode = 1;
  });
}

module.exports = { mergeStaticExportAssets };
