#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../../..');
const page = path.join(root, 'tools/math/index.html');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'tools/math/offline-manifest.json'), 'utf8'));
const allowedSharedAssets = new Set(['/shared/rewards.mjs', '/shared/studies/intelligence.mjs']);
assert.ok(manifest.assets.every(asset => asset.startsWith('/tools/math/') || allowedSharedAssets.has(asset)),
  'the offline pack may include only Math Trainer files and explicitly approved shared modules');
const html = fs.readFileSync(page, 'utf8');
const scriptTags = [...html.matchAll(/<script\b([^>]*)>/gi)].map(match => match[1]);
const styleLinks = [...html.matchAll(/<link\b([^>]*rel=["']stylesheet["'][^>]*)>/gi)].map(match => match[1]);

function attribute(source, name) {
  const match = source.match(new RegExp("(?:^|\\s)" + name + "=[\"']([^\"']+)[\"']", "i"));
  return match ? match[1] : null;
}
function localPath(url, baseFile) {
  const clean = url.split(/[?#]/, 1)[0];
  if (clean.startsWith('/')) return path.join(root, clean.slice(1));
  return path.resolve(path.dirname(baseFile), clean);
}
function assertLocal(url, baseFile, owner) {
  assert.ok(!/^https?:\/\//i.test(url), owner + ' must not introduce an untracked remote dependency: ' + url);
  const file = localPath(url, baseFile);
  assert.ok(fs.existsSync(file), owner + ' dependency is missing: ' + url + ' -> ' + path.relative(root, file));
  return file;
}

const localScripts = [];
const externalScripts = [];
for (const attrs of scriptTags) {
  const src = attribute(attrs, 'src');
  if (!src) continue;
  if (/^https?:\/\//i.test(src)) {
    externalScripts.push({ src, attrs });
    continue;
  }
  localScripts.push(assertLocal(src, page, 'Math Trainer script'));
}
assert.deepEqual(externalScripts.map(item => item.src), [
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2',
], 'the Supabase SDK must remain the only external script dependency');
assert.ok(externalScripts.every(item => /\bdefer\b/i.test(item.attrs)),
  'the optional Supabase SDK must not block Math Trainer startup');

for (const attrs of styleLinks) {
  const href = attribute(attrs, 'href');
  assert.ok(href, 'every stylesheet link must declare an href');
  const cssPath = assertLocal(href, page, 'Math Trainer stylesheet');
  const css = fs.readFileSync(cssPath, 'utf8');
  for (const match of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
    const asset = match[1].trim();
    if (!asset || /^(?:data:|https?:|#)/i.test(asset)) continue;
    assertLocal(asset, cssPath, 'CSS asset');
  }
}

const visited = new Set();
const queue = localScripts.filter(file => /\.(?:m?js)$/.test(file));
while (queue.length) {
  const file = queue.shift();
  if (visited.has(file)) continue;
  visited.add(file);
  const source = fs.readFileSync(file, 'utf8');
  const specifiers = [];
  for (const match of source.matchAll(/\bimport\s*\(\s*["']([^"']+)["']\s*\)/g)) specifiers.push(match[1]);
  if (/\.mjs$/i.test(file)) {
    for (const match of source.matchAll(/\bfrom\s*["']([^"']+)["']/g)) specifiers.push(match[1]);
    for (const match of source.matchAll(/\bimport\s*["']([^"']+)["']/g)) specifiers.push(match[1]);
  }
  for (const specifier of specifiers) {
    if (!specifier.startsWith('.')) continue;
    const resolved = path.resolve(path.dirname(file), specifier);
    assert.ok(fs.existsSync(resolved), 'transitive Math Trainer module is missing: ' + specifier + ' from ' + path.relative(root, file));
    const assetPath = '/' + path.relative(root, resolved).split(path.sep).join('/');
    assert.ok(manifest.assets.includes(assetPath),
      'every transitive local module dependency must be cached offline: ' + assetPath + ' imported by ' + path.relative(root, file));
    if (/\.(?:m?js)$/.test(resolved)) queue.push(resolved);
  }
}

const supabaseClient = fs.readFileSync(path.join(root, 'supabase/client.js'), 'utf8');
const cloudSync = fs.readFileSync(path.join(root, 'supabase/cloud-sync.js'), 'utf8');
const auth = fs.readFileSync(path.join(root, 'supabase/auth.js'), 'utf8');
assert.match(supabaseClient, /if\s*\(!config\s*\|\|\s*!window\.supabase\s*\|\|\s*typeof window\.supabase\.createClient/);
assert.match(cloudSync, /if\s*\(!client\s*\|\|\s*!window\.localStorage\)\s*return/);
assert.match(auth, /if\s*\(!client\)\s*return/);

const deferredOrder = [
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2',
  '../../supabase/config.js',
  '../../supabase/client.js',
  '../../supabase/cloud-sync.js',
  '../../supabase/auth.js',
].map(src => scriptTags.findIndex(attrs => attribute(attrs, 'src') === src));
assert.ok(deferredOrder.every(index => index >= 0), 'all optional Supabase scripts must be present');
assert.deepEqual(deferredOrder, [...deferredOrder].sort((a, b) => a - b),
  'Supabase SDK, configuration, client, sync and auth scripts must retain dependency order');
for (const index of deferredOrder) {
  assert.match(scriptTags[index], /\bdefer\b/i, 'every optional Supabase script must be deferred');
}

console.log('PASS: Math Trainer local script, transitive module, stylesheet and image dependency closure is complete; the sole remote Supabase SDK is deferred and its integrations fail closed when unavailable.');
