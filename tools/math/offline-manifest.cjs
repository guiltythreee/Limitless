#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '../..');
const APP = __dirname;
const MANIFEST_FILE = path.join(APP, 'offline-manifest.json');
const RUNTIME_EXTENSIONS = new Set([
  '.html', '.js', '.mjs', '.css', '.webp', '.svg', '.png', '.jpg', '.jpeg',
  '.woff', '.woff2', '.ttf', '.otf', '.wasm'
]);

function isExcluded(relativePath) {
  const segments = relativePath.split('/');
  const forbidden = new Set([
    'supabase', 'api', 'rest', 'graphql', 'tests', 'node_modules', 'auth',
    'uploads', 'user-uploads', 'user-content', 'attachments', 'private', 'user-data'
  ]);
  return segments.some(segment => forbidden.has(segment)) || /\.(?:pdf|epub)$/i.test(relativePath);
}

function addFile(file, assets) {
  const absolute = path.resolve(file);
  if (!absolute.startsWith(APP + path.sep)) throw new Error('Offline asset escaped the Math Trainer service-worker scope: ' + file);
  if (!fs.existsSync(absolute) || !fs.statSync(absolute).isFile()) {
    throw new Error('Offline asset is missing: ' + path.relative(ROOT, absolute));
  }
  const relative = path.relative(ROOT, absolute).split(path.sep).join('/');
  if (isExcluded(relative)) return;
  assets.add('/' + relative);
}

function resolveLocalUrl(value, baseFile) {
  const clean = decodeURIComponent(value.split(/[?#]/, 1)[0].trim());
  if (!clean || /^(?:data:|https?:|blob:|#|javascript:)/i.test(clean)) return null;
  return clean.startsWith('/')
    ? path.join(ROOT, clean.slice(1))
    : path.resolve(path.dirname(baseFile), clean);
}

function addLocalUrl(value, baseFile, assets) {
  const file = resolveLocalUrl(value, baseFile);
  if (!file) return;
  const relative = path.relative(ROOT, file).split(path.sep).join('/');
  if (isExcluded(relative)) return;
  const appRelative = path.relative(APP, file);
  if (appRelative.startsWith('..') || path.isAbsolute(appRelative)) {
    throw new Error('Offline dependency is outside the Math Trainer service-worker scope: ' + relative);
  }
  addFile(file, assets);
}

function walk(directory, assets) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (entry.name === 'tests' || entry.name === 'node_modules') continue;
      walk(path.join(directory, entry.name), assets);
      continue;
    }
    if (!entry.isFile()) continue;
    const absolute = path.join(directory, entry.name);
    const relative = path.relative(ROOT, absolute).split(path.sep).join('/');
    if (RUNTIME_EXTENSIONS.has(path.extname(entry.name).toLowerCase()) && !isExcluded(relative)) {
      addFile(absolute, assets);
    }
  }
}

function scanHtml(file, assets) {
  const html = fs.readFileSync(file, 'utf8');
  for (const match of html.matchAll(/<script\b([^>]*)>/gi)) {
    const src = match[1].match(/(?:^|\s)src=["']([^"']+)["']/i)?.[1];
    if (src) addLocalUrl(src, file, assets);
  }
  for (const match of html.matchAll(/<link\b([^>]*rel=["']stylesheet["'][^>]*)>/gi)) {
    const href = match[1].match(/(?:^|\s)href=["']([^"']+)["']/i)?.[1];
    if (href) addLocalUrl(href, file, assets);
  }
}

function scanCss(file, assets) {
  const css = fs.readFileSync(file, 'utf8');
  for (const match of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
    addLocalUrl(match[1], file, assets);
  }
  for (const match of css.matchAll(/@import\s+(?:url\()?["']([^"']+)["']\)?/gi)) {
    addLocalUrl(match[1], file, assets);
  }
}

function collectAssets() {
  const assets = new Set();
  assets.add('/tools/math/');
  addFile(path.join(APP, 'index.html'), assets);
  addFile(MANIFEST_FILE, assets);
  walk(APP, assets);
  scanHtml(path.join(APP, 'index.html'), assets);

  const scannedCss = new Set();
  while (true) {
    const next = [...assets].find(asset => asset.endsWith('.css') && !scannedCss.has(asset));
    if (!next) break;
    scannedCss.add(next);
    scanCss(path.join(ROOT, next.slice(1)), assets);
  }
  return [...assets].sort();
}

if (require.main === module) {
  const manifest = { schemaVersion: 1, assets: collectAssets() };
  fs.writeFileSync(MANIFEST_FILE, JSON.stringify(manifest, null, 2) + '\n');
  process.stdout.write('Wrote ' + manifest.assets.length + ' offline assets.\n');
}

module.exports = { collectAssets };
