import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(new URL("../tooling/web-quality/package.json", import.meta.url));
const { chromium } = require("playwright");
const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const apiUrl = process.env.SUPABASE_API_URL || process.env.API_URL;
const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.PUBLISHABLE_KEY;
const secretKey = process.env.SUPABASE_SECRET_KEY || process.env.SECRET_KEY || process.env.SERVICE_ROLE_KEY;
for (const [name, value] of Object.entries({ apiUrl, publishableKey, secretKey })) {
  assert.ok(value, "Missing local Supabase environment value: " + name);
}
const origin = "http://127.0.0.1:4173";
const storageKey = "limitless.profile-equipment.v1";
const mime = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8",
  ".js":"text/javascript; charset=utf-8", ".mjs":"text/javascript; charset=utf-8",
  ".svg":"image/svg+xml", ".webp":"image/webp", ".png":"image/png" };
const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url || "/", origin).pathname);
    let file = resolve(root, "." + pathname);
    if (file !== root && !file.startsWith(root + sep)) return response.writeHead(403).end("Forbidden");
    const info = await stat(file);
    if (info.isDirectory()) file = resolve(file, "index.html");
    response.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" });
    response.end(await readFile(file));
  } catch { response.writeHead(404).end("Not found"); }
});
const adminHeaders = { apikey:secretKey, Authorization:"Bearer " + secretKey, "Content-Type":"application/json" };
async function adminRequest(path, options={}) {
  const response = await fetch(apiUrl + path, { ...options, headers:{ ...adminHeaders, ...(options.headers || {}) } });
  const body = await response.text();
  assert.ok(response.ok, "Local Auth admin request failed (" + response.status + "): " + body);
  return body ? JSON.parse(body) : null;
}
async function createUser(email,password) {
  return adminRequest("/auth/v1/admin/users", { method:"POST",
    body:JSON.stringify({ email,password,email_confirm:true }) });
}
async function deleteUser(id) {
  if (!id) return;
  const response = await fetch(apiUrl + "/auth/v1/admin/users/" + encodeURIComponent(id),
    { method:"DELETE", headers:adminHeaders });
  if (!response.ok && response.status !== 404)
    throw new Error("Local test-user cleanup failed (" + response.status + "): " + await response.text());
}
async function remoteRow(userId) {
  const query = new URLSearchParams({ select:"user_id,storage_key,value_text,is_deleted,revision",
    user_id:"eq." + userId, storage_key:"eq." + storageKey });
  const response = await fetch(apiUrl + "/rest/v1/user_progress?" + query,
    { headers:{ apikey:secretKey, Authorization:"Bearer " + secretKey } });
  const body = await response.text();
  assert.ok(response.ok, "Local PostgREST read failed (" + response.status + "): " + body);
  return JSON.parse(body)[0] || null;
}
const delay = ms => new Promise(resolveDelay => setTimeout(resolveDelay,ms));
async function waitForRemote(userId,predicate,description) {
  const deadline = Date.now() + 20000; let row = null;
  while (Date.now() < deadline) {
    row = await remoteRow(userId);
    if (predicate(row)) return row;
    await delay(200);
  }
  assert.fail("Timed out waiting for " + description + "; last row=" + JSON.stringify(row));
}
async function waitForOutbox(page,userId,isTombstone) {
  await page.waitForFunction(({userId,key,isTombstone}) => {
    const rows = JSON.parse(localStorage.getItem("__limitless.cloud-sync.pending." + userId) || "[]");
    return rows.some(row => row.storage_key === key && row.is_deleted === isTombstone);
  }, { userId,key:storageKey,isTombstone }, { timeout:10000 });
  const rows = await page.evaluate(id => JSON.parse(localStorage.getItem("__limitless.cloud-sync.pending." + id) || "[]"),userId);
  return rows.find(row => row.storage_key === storageKey);
}
async function openApp(browser) {
  const context = await browser.newContext({ viewport:{ width:390,height:844 } });
  const page = await context.newPage();
  await page.route("**/supabase/config.js",route => route.fulfill({
    status:200, contentType:"text/javascript; charset=utf-8",
    body:"window.LIMITLESS_SUPABASE_CONFIG = Object.freeze({url:" + JSON.stringify(apiUrl) +
      ",publishableKey:" + JSON.stringify(publishableKey) + "});"
  }));
  await page.goto(origin + "/",{ waitUntil:"domcontentloaded" });
  await page.waitForFunction(() => Boolean(window.LimitlessCloudSync && window.limitlessSupabase));
  return { context,page };
}
async function signIn(page,email,password) {
  const menuOpen = await page.locator(".ll-profile-menu").getAttribute("open");
  if (menuOpen === null) await page.locator(".ll-profile-trigger").click();
  await page.locator('.ll-profile-menu button[role="menuitem"]').filter({hasText:"Sign in"}).click();
  await page.locator('.ll-auth-dialog input[name="email"]').fill(email);
  await page.locator('.ll-auth-dialog input[name="password"]').fill(password);
  await page.locator('.ll-auth-dialog button[data-mode="signin"]').click();
  await page.waitForFunction(() => window.LimitlessCloudSync?.isReady(),null,{timeout:20000});
  const id = await page.evaluate(async () => {
    const result = await window.limitlessSupabase.auth.getSession();
    return result.data.session && result.data.session.user.id;
  });
  assert.ok(id,"Expected an authenticated Supabase user");
  return id;
}
async function signOut(page) {
  await page.locator(".ll-profile-trigger").click();
  await page.locator('.ll-profile-menu button[role="menuitem"]').filter({hasText:"Sign out"}).click();
  await page.waitForFunction(async () => {
    const session = await window.limitlessSupabase.auth.getSession();
    return !session.data.session && window.LimitlessCloudSync?.getStatus() === "signed-out";
  },null,{timeout:15000});
}
async function waitForConflict(page) {
  await page.waitForFunction(() =>
    window.LimitlessCloudSync?.getConflicts?.().some(row => row.storage_key === "limitless.profile-equipment.v1"),
  null,{timeout:20000});
  await page.locator(".ll-sync-conflicts").waitFor({state:"visible",timeout:10000});
}
async function setValue(page,value) {
  await page.evaluate(({key,value}) => localStorage.setItem(key,value),{key:storageKey,value});
}
async function waitForLocal(page,value) {
  await page.waitForFunction(({key,value}) => localStorage.getItem(key) === value,
    {key:storageKey,value},{timeout:10000});
}
async function localValue(page) { return page.evaluate(key => localStorage.getItem(key),storageKey); }

let browser, contextA, contextB, userA, userB, serverListening=false;
try {
  await new Promise((resolveListen,rejectListen) => {
    server.once("error",rejectListen); server.listen(4173,"127.0.0.1",resolveListen);
  });
  serverListening=true;
  browser=await chromium.launch({headless:true});
  const suffix=Date.now().toString(36)+"-"+process.pid;
  const password="Sync-E2E-"+suffix+"-Aa9!";
  userA=await createUser("sync-e2e-a-"+suffix+"@example.com",password);
  userB=await createUser("sync-e2e-b-"+suffix+"@example.com",password);

  const first=await openApp(browser); contextA=first.context;
  const pageA=first.page;
  assert.equal(await signIn(pageA,userA.email,password),userA.id);
  const initialValue=JSON.stringify({source:"device-a",phase:"initial"});
  await setValue(pageA,initialValue);
  const initialRemote=await waitForRemote(userA.id,
    row => row?.value_text===initialValue && row.revision>=1,"initial cloud write");

  const second=await openApp(browser); contextB=second.context;
  const pageB=second.page;
  assert.equal(await signIn(pageB,userA.email,password),userA.id);
  await waitForLocal(pageB,initialValue);

  // Device A queues revision R offline while device B commits revision R+1.
  await contextA.setOffline(true);
  const staleLocal=JSON.stringify({source:"device-a",phase:"stale-offline-edit"});
  await setValue(pageA,staleLocal);
  const staleOutbox=await waitForOutbox(pageA,userA.id,false);
  assert.equal(staleOutbox.base_revision,initialRemote.revision);
  const deviceBValue=JSON.stringify({source:"device-b",phase:"newer-cloud-edit"});
  await setValue(pageB,deviceBValue);
  const newerRemote=await waitForRemote(userA.id,
    row => row?.value_text===deviceBValue && row.revision>initialRemote.revision,"device B CAS commit");
  await contextA.setOffline(false);
  await waitForConflict(pageA);
  assert.equal(await localValue(pageA),staleLocal);
  assert.equal((await remoteRow(userA.id)).value_text,deviceBValue);
  const panel=await pageA.locator(".ll-sync-conflicts").boundingBox();
  assert.ok(panel && panel.x>=0 && panel.x+panel.width<=390,"Conflict panel must fit 390px viewport");
  await pageA.getByRole("button",{name:"Use cloud version"}).focus();
  await pageA.keyboard.press("Enter");
  await waitForLocal(pageA,deviceBValue);

  await pageB.reload({waitUntil:"domcontentloaded"});
  await pageB.waitForFunction(() => window.LimitlessCloudSync?.isReady(),null,{timeout:20000});
  const afterCloudChoice=await remoteRow(userA.id);

  // Repeat the race and explicitly keep the local version.
  await contextA.setOffline(true);
  const chosenLocal=JSON.stringify({source:"device-a",phase:"explicit-local-choice"});
  await setValue(pageA,chosenLocal);
  const localOutbox=await waitForOutbox(pageA,userA.id,false);
  assert.equal(localOutbox.base_revision,afterCloudChoice.revision);
  const competingCloud=JSON.stringify({source:"device-b",phase:"competing-cloud-choice"});
  await setValue(pageB,competingCloud);
  const competingRemote=await waitForRemote(userA.id,
    row => row?.value_text===competingCloud && row.revision>afterCloudChoice.revision,"second device B CAS commit");
  await contextA.setOffline(false);
  await waitForConflict(pageA);
  await pageA.getByRole("button",{name:"Keep this device's version"}).focus();
  await pageA.keyboard.press("Enter");
  const localChoiceRemote=await waitForRemote(userA.id,
    row => row?.value_text===chosenLocal && row.revision>competingRemote.revision,"local conflict resolution");
  assert.equal(await localValue(pageA),chosenLocal);

  await pageB.reload({waitUntil:"domcontentloaded"});
  await pageB.waitForFunction(() => window.LimitlessCloudSync?.isReady(),null,{timeout:20000});
  // This device's previous local copy predates A's explicit local choice.
  // Hydration correctly surfaces that mismatch instead of silently replacing it.
  await waitForConflict(pageB);
  await pageB.getByRole("button",{name:"Use cloud version"}).focus();
  await pageB.keyboard.press("Enter");
  await waitForLocal(pageB,localChoiceRemote.value_text);

  // A stale offline tombstone must not delete B's later value.
  await contextA.setOffline(true);
  await pageA.evaluate(key => localStorage.removeItem(key),storageKey);
  const tombstone=await waitForOutbox(pageA,userA.id,true);
  assert.equal(tombstone.base_revision,localChoiceRemote.revision);
  const tombstoneCompetitor=JSON.stringify({source:"device-b",phase:"newer-than-stale-delete"});
  await setValue(pageB,tombstoneCompetitor);
  const tombstoneRemote=await waitForRemote(userA.id,
    row => row?.value_text===tombstoneCompetitor && row.revision>localChoiceRemote.revision,
    "device B write after stale tombstone");
  await contextA.setOffline(false);
  await waitForConflict(pageA);
  assert.equal((await remoteRow(userA.id)).value_text,tombstoneCompetitor);
  await pageA.getByRole("button",{name:"Use cloud version"}).focus();
  await pageA.keyboard.press("Enter");
  await waitForLocal(pageA,tombstoneCompetitor);
  assert.equal((await remoteRow(userA.id)).revision,tombstoneRemote.revision);

  // Switching device A to account B must clear account A's local mirror.
  await signOut(pageA);
  await pageA.waitForFunction(key => localStorage.getItem(key)===null,storageKey);
  assert.equal(await signIn(pageA,userB.email,password),userB.id);
  assert.equal(await localValue(pageA),null,"Account A's local mirror must not leak into account B");
  const accountBValue=JSON.stringify({source:"account-b",phase:"isolated"});
  await setValue(pageA,accountBValue);
  const accountBRemote=await waitForRemote(userB.id,row => row?.value_text===accountBValue,"account B cloud write");
  assert.equal(accountBRemote.user_id,userB.id);

  // Device B remains account A; PostgREST RLS must expose only each account's row.
  assert.equal(await localValue(pageB),tombstoneCompetitor);
  const rowsA=await pageB.evaluate(async key => {
    const result=await window.limitlessSupabase.from("user_progress")
      .select("user_id,storage_key,value_text,revision").eq("storage_key",key);
    return {rows:result.data,error:result.error?.message||null};
  },storageKey);
  const rowsB=await pageA.evaluate(async key => {
    const result=await window.limitlessSupabase.from("user_progress")
      .select("user_id,storage_key,value_text,revision").eq("storage_key",key);
    return {rows:result.data,error:result.error?.message||null};
  },storageKey);
  assert.equal(rowsA.error,null);
  assert.equal(rowsB.error,null);
  assert.ok(rowsA.rows.length===1 && rowsA.rows.every(row=>row.user_id===userA.id),
    "Account A must read only its own progress row");
  assert.ok(rowsB.rows.length===1 && rowsB.rows.every(row=>row.user_id===userB.id),
    "Account B must read only its own progress row");
  assert.equal(rowsA.rows[0].value_text,tombstoneCompetitor);
  assert.equal(rowsB.rows[0].value_text,accountBValue);
  console.log("PASS: real Chromium contexts, local Supabase Auth, PostgREST RLS and CAS RPC.");
  console.log("PASS: hydration, offline conflict, both keyboard choices, stale tombstone, mobile panel and account isolation.");
} finally {
  if(contextA) await contextA.close().catch(()=>{});
  if(contextB) await contextB.close().catch(()=>{});
  if(browser) await browser.close().catch(()=>{});
  if(userA?.id) await deleteUser(userA.id).catch(error=>{console.error(error.message);process.exitCode=1;});
  if(userB?.id) await deleteUser(userB.id).catch(error=>{console.error(error.message);process.exitCode=1;});
  if(serverListening) await new Promise(resolveClose=>server.close(resolveClose));
}
