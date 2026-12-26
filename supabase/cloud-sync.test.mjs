import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./cloud-sync.js", import.meta.url), "utf8");
const schema = readFileSync(new URL("./schema.sql", import.meta.url), "utf8");
const migration = readFileSync(new URL("./migrations/20261219000000_user_progress_compare_and_set.sql", import.meta.url), "utf8");
const allowlistMigration = readFileSync(new URL("./migrations/20261223000000_enforce_cloud_sync_storage_allowlist.sql", import.meta.url), "utf8");
const restoreGenerationMigration = readFileSync(new URL("./migrations/20261223201000_cloud_sync_restore_generation.sql", import.meta.url), "utf8");
assert.match(allowlistMigration, /revoke all on function public\\.compare_and_set_user_progress\\(uuid, text, text, boolean, bigint\\) from authenticated/i,
  "the allowlist migration keeps the unfenced legacy CAS RPC unavailable to browser clients");
assert.doesNotMatch(allowlistMigration, /grant execute on function public\\.compare_and_set_user_progress\\(uuid, text, text, boolean, bigint\\) to authenticated/i,
  "the intermediate migration never grants the unfenced legacy CAS RPC");

const storageRegistry = readFileSync(new URL("../docs/CLOUD_SYNC_STORAGE_REGISTRY.md", import.meta.url), "utf8");
const releaseRunbook = readFileSync(new URL("../docs/SUPABASE_CAS_RELEASE_RUNBOOK_2026-12-19.md", import.meta.url), "utf8");
const registryKeys = storageRegistry.split("\n").flatMap((line) => {
  const firstCell = line.split("|")[1] || "";
  return [...firstCell.matchAll(/`([^`]+)`/g)].map((match) => match[1]);
}).filter((key) => !key.includes("<problem-key>"));
const syncKeysBlock = source.match(/const SYNC_KEYS = new Set\(\[([\s\S]*?)\]\);/);
assert.ok(syncKeysBlock, "the browser adapter exposes one canonical exact-key set");
const clientSyncKeys = [...syncKeysBlock[1].matchAll(/"([^"]+)"/g)].map((match) => match[1]);
const sqlAllowlistBlock = allowlistMigration.match(/p_storage_key = any \(array\[([\s\S]*?)\]::text\[\]\)/);
assert.ok(sqlAllowlistBlock, "the CAS RPC exposes its exact-key allowlist");
const sqlSyncKeys = [...sqlAllowlistBlock[1].matchAll(/'([^']+)'/g)].map((match) => match[1]);
assert.deepEqual([...clientSyncKeys].sort(), [...registryKeys].sort(),
  "the browser exact-key registry must match the canonical documentation inventory");
assert.deepEqual([...sqlSyncKeys].sort(), [...registryKeys].sort(),
  "the database exact-key allowlist must match the canonical documentation inventory");
assert.match(storageRegistry, /Every Bookkeys key[\s\S]*?remain device-local/i,
  "the canonical registry explicitly excludes all Bookkeys data from cloud sync");
assert.match(storageRegistry, /all Lectern[\s\S]*?remain device-local/i,
  "the canonical registry explicitly excludes all Lectern data from cloud sync");
assert.match(storageRegistry, /limitless\.competition\.codeforces-note\.v1\.<problem-key>/,
  "the one documented dynamic Codeforces-note prefix remains explicit");
assert.match(source, /key\.startsWith\("limitless\.competition\.codeforces-note\.v1\."\)[\s\S]*?key\.length > "limitless\.competition\.codeforces-note\.v1\."\.length/,
  "the browser adapter accepts only a non-empty suffix for the dynamic Codeforces-note prefix");
assert.match(allowlistMigration, /p_storage_key like 'limitless\.competition\.codeforces-note\.v1\.%'[\s\S]*?char_length\(p_storage_key\) > char_length\('limitless\.competition\.codeforces-note\.v1\.'\)/,
  "the database RPC enforces the same non-empty dynamic Codeforces-note prefix");

for (const [label, sql] of [
  ["restore-generation migration", restoreGenerationMigration],
  ["fresh-install schema", schema]
]) {
  assert.match(
    sql,
    /create or replace function public\.get_cloud_sync_generation\(\)[\s\S]*?set search_path = ''\s+as \$\$[\s\S]*?end;\s+\$\$;/,
    `${label} must define the authenticated generation reader with valid dollar-quoted PL/pgSQL`
  );
}
assert.doesNotMatch(migration, /^\s*drop\s+function\b/im, "the production migration must preserve existing function objects and dependencies");
assert.doesNotMatch(migration, /^\s*(?:delete\s+from|truncate)\b/im, "the production migration must not delete or truncate progress rows");
assert.doesNotMatch(schema, /^\s*drop\s+function\b/im, "the fresh-install schema must not drop existing CAS function objects");
assert.doesNotMatch(schema, /^\s*(?:delete\s+from|truncate)\b/im, "the schema must not delete or truncate progress rows");
assert.match(schema, /create or replace function public\.block_local_only_book_data_progress[\s\S]*?new\.storage_key like 'bookkeys:%'[\s\S]*?new\.storage_key like 'bookkeys-lsr1-%'[\s\S]*?new\.storage_key like 'limitless\.bookTracker\.%'[\s\S]*?new\.storage_key like 'limitless\.lectern\.%'[\s\S]*?return null/i,
  "the database rejects Bookkeys/Lectern writes from outdated clients");
assert.match(schema, /create or replace function public\.block_local_only_book_data_progress\(\)\s+returns trigger[^\n]*as \$\$\s+begin[\s\S]*?end;\s+\$\$;/i,
  "the PostgreSQL trigger function uses a valid dollar-quoted body");
assert.match(schema, /before insert or update on public\.user_progress[\s\S]*?execute function public\.block_local_only_book_data_progress/i,
  "the local-only guard is enforced by a database trigger, not just the current browser client");
assert.ok(
  schema.includes("if tg_op = 'UPDATE'") && schema.includes("old.storage_key like 'bookkeys:%'") &&
  schema.includes("old.storage_key like 'bookkeys-lsr1-%'") &&
  schema.includes("old.storage_key like 'limitless.bookTracker.%'") &&
  schema.includes("old.storage_key like 'limitless.lectern.%'"),
  "an existing local-only row cannot be renamed into an approved sync key"
);
assert.ok(
  restoreGenerationMigration.includes("if tg_op = 'UPDATE'") &&
  restoreGenerationMigration.includes("old.storage_key like 'bookkeys:%'") &&
  restoreGenerationMigration.includes("old.storage_key like 'bookkeys-lsr1-%'") &&
  restoreGenerationMigration.includes("old.storage_key like 'limitless.bookTracker.%'") &&
  restoreGenerationMigration.includes("old.storage_key like 'limitless.lectern.%'"),
  "the upgrade migration protects existing local-only rows from namespace promotion"
);
assert.doesNotMatch(source, /indexedDB|bookkeys-lib/i,
  "the generic cloud-sync adapter must never access Bookkeys or Lectern IndexedDB file stores");
assert.match(releaseRunbook, /backup.{0,80}(?:PITR|point-in-time)|(?:PITR|point-in-time).{0,80}backup/i,
  "the release runbook requires a verified production backup/PITR restore");
assert.match(releaseRunbook, /traffic gate/i,
  "the release runbook requires a closed production traffic gate before migration/restore");
assert.match(releaseRunbook, /generation rotation/i,
  "the release runbook requires post-restore generation rotation before reopening traffic");
assert.match(schema, /enabled boolean not null default false/i,
  "fresh-install sync remains disabled until an explicit operator action");
assert.match(restoreGenerationMigration, /enabled boolean not null default false/i,
  "the upgrade migration does not activate cross-device sync");
assert.match(restoreGenerationMigration, /insert into public\.cloud_sync_control \(singleton, enabled\) values \(true, false\)/i,
  "the first restore-generation control row is inserted disabled");
assert.match(schema, /revision bigint not null default 1/i,
  "existing cloud rows receive a monotonic server revision");
assert.match(schema, /create or replace function public\.compare_and_set_user_progress[\s\S]*?p_expected_revision bigint[\s\S]*?revision = up\.revision \+ 1[\s\S]*?up\.revision = p_expected_revision/i,
  "the server accepts writes only against the exact expected revision");
assert.match(schema, /revoke all on table public.user_progress from public, anon, authenticated/i,
  "browser clients cannot bypass the compare-and-set RPC with direct table writes");
assert.match(restoreGenerationMigration, /p_expected_generation uuid[\s\S]*?p_expected_generation is distinct from v_generation/i,
  "the SQL CAS atomically rejects an outbox from a different restore generation");
assert.match(restoreGenerationMigration, /create or replace function public\.get_cloud_sync_generation/i,
  "clients can read the authenticated current restore generation");
assert.match(restoreGenerationMigration, /for share/i,
  "CAS holds a shared lock so generation rotation cannot race a write");
assert.match(schema, /create or replace function public\.get_cloud_sync_generation/i,
  "fresh installs expose the same restore-generation read RPC");
assert.match(source, /client\.rpc\("compare_and_set_user_progress"/,
  "the browser adapter uses only the server compare-and-set path");
assert.doesNotMatch(source, /\.upsert\(/,
  "the browser adapter has no unconditional upsert fallback");
assert.match(migration, /add column if not exists revision bigint not null default 1/i,
  "the existing production table receives an additive revision migration");
assert.match(allowlistMigration, /alter table public\.user_progress enable row level security/i,
  "the upgrade migration explicitly enables RLS before relying on its SELECT policy");
assert.match(migration, /alter table public\.user_progress enable row level security[\s\S]*?from pg_policies[\s\S]*?execute format\('drop policy %I on public\.user_progress'/i,
  "the first migration enables RLS and removes every legacy policy so the interval before allowlist installation fails closed");
assert.match(allowlistMigration, /storage key is not registered for cloud sync/i,
  "the RPC rejects keys outside the approved cloud-sync registry");
assert.match(schema, /storage key is not registered for cloud sync/i,
  "fresh installs enforce the same server-side cloud-sync registry");
const registeredKeys = [...source.match(/const SYNC_KEYS = new Set\(\[([\s\S]*?)\]\);/)[1].matchAll(/"([^"]+)"/g)].map(match => match[1]).sort();
const serverKeys = [...allowlistMigration.match(/p_storage_key = any \(array\[([\s\S]*?)\]::text\[\]/)[1].matchAll(/'([^']+)'/g)].map(match => match[1]).sort();
assert.deepEqual(serverKeys, registeredKeys,
  "the SQL RPC allowlist exactly matches the browser's explicit sync registry");
const schemaServerKeys = [...schema.match(/p_storage_key = any \(array\[([\s\S]*?)\]::text\[\]/)[1].matchAll(/'([^']+)'/g)]
  .map(match => match[1]).sort();
assert.deepEqual(schemaServerKeys, registeredKeys,
  "the fresh-install CAS RPC allowlist exactly matches the browser's explicit sync registry");
assert.match(schema, /p_storage_key like 'limitless\.competition\.codeforces-note\.v1\.%'/,
  "the fresh-install CAS RPC allows only the documented dynamic Codeforces note-key prefix");
const schemaReadPolicy = schema.split('create policy "Users can read their own progress"')[1]
  ?.split('drop policy if exists "Users can insert their own progress"')[0];
assert.ok(schemaReadPolicy, "fresh-install schema defines a dedicated SELECT RLS policy");
const schemaReadKeys = [...schemaReadPolicy.match(/storage_key = any \(array\[([\s\S]*?)\]::text\[\]/i)[1].matchAll(/'([^']+)'/g)]
  .map(match => match[1]).sort();
assert.deepEqual(schemaReadKeys, registeredKeys,
  "fresh-install SELECT RLS exactly matches the browser's explicit sync registry");
assert.match(schemaReadPolicy, /storage_key like 'limitless\.competition\.codeforces-note\.v1\.%'/i,
  "fresh-install SELECT RLS includes only the documented dynamic Codeforces note prefix");
const migrationReadPolicy = allowlistMigration.split('create policy "Users can read their own progress"')[1]
  ?.split('drop policy if exists "Users can insert their own progress"')[0];
assert.ok(migrationReadPolicy, "upgrade migration replaces the SELECT RLS policy");
assert.match(allowlistMigration,
  /for existing_policy in[\s\S]*?from pg_policies[\s\S]*?execute format\('drop policy %I on public\.user_progress', existing_policy\.policyname\)/i,
  "upgrade migration removes every existing user_progress policy before installing its single allowlist policy");
assert.match(schema,
  /for existing_policy in[\s\S]*?from pg_policies[\s\S]*?execute format\('drop policy %I on public\.user_progress', existing_policy\.policyname\)/i,
  "fresh-install schema removes every existing user_progress policy before installing its single allowlist policy");
const migrationReadKeys = [...migrationReadPolicy.match(/storage_key = any \(array\[([\s\S]*?)\]::text\[\]/i)[1].matchAll(/'([^']+)'/g)]
  .map(match => match[1]).sort();
assert.deepEqual(migrationReadKeys, registeredKeys,
  "upgrade SELECT RLS exactly matches the browser's explicit sync registry");
assert.match(migrationReadPolicy, /storage_key like 'limitless\.competition\.codeforces-note\.v1\.%'/i,
  "upgrade SELECT RLS includes only the documented dynamic Codeforces note prefix");
assert.match(allowlistMigration, /p_storage_key like 'limitless\.competition\.codeforces-note\.v1\.%'/,
  "the SQL RPC allows only the documented dynamic Codeforces note-key prefix");
assert.match(migration, /p_user_id uuid[\s\S]*?auth\.uid\(\)[\s\S]*?p_user_id is distinct from v_user_id/i,
  "each compare-and-set request is bound to the currently authenticated account");
assert.match(source, /p_user_id: userId/,
  "the browser sends the account identity captured for the queued write");
assert.match(migration, /security definer[\s\S]*?auth\.uid\(\)[\s\S]*?revision = up\.revision \+ 1[\s\S]*?up\.revision = p_expected_revision/i,
  "the migration enforces an authenticated atomic revision compare-and-set");
assert.match(migration, /revoke all on table public.user_progress from public, anon, authenticated/i,
  "the migration removes direct browser write privileges");

const USER_ID = "user-1";
const GENERATION = "00000000-0000-4000-8000-000000000001";
const PROGRESS_KEY = "hc3-progress-v3";
const CODEFORCES_ACCOUNT_HISTORY_KEY = "limitless.competition.codeforces-learning-accounts.v1";
const QUANT_CAREER_PROGRESS_KEY = "limitless.quant.career-track.v1";
const OUTBOX_KEY = "__limitless.cloud-sync.pending.user-1";
const GUEST_KEY = "__limitless.cloud-sync.guest.v1";

function makeStorage(seed = {}) {
  class StorageMock {
    constructor(values) { this.values = new Map(Object.entries(values)); this.failGetKeys = new Set(); this.failSetKeys = new Set(); this.failRemoveKeys = new Set(); }
    get length() { return this.values.size; }
    key(index) { return [...this.values.keys()][index] ?? null; }
    getItem(key) {
      if (this.failGetKeys.has(String(key))) throw new Error("simulated localStorage read failure");
      return this.values.has(String(key)) ? this.values.get(String(key)) : null;
    }
    setItem(key, value) {
      if (this.failSetKeys.has(String(key))) throw new Error("simulated localStorage quota failure");
      this.values.set(String(key), String(value));
    }
    removeItem(key) {
      if (this.failRemoveKeys.has(String(key))) throw new Error("simulated localStorage removal failure");
      this.values.delete(String(key));
    }
    clear() { this.values.clear(); }
    dump() { return Object.fromEntries(this.values); }
  }
  return { StorageMock, storage: new StorageMock(seed) };
}

async function boot(seed, remoteRows, options = {}) {
  const { StorageMock, storage } = makeStorage(seed);
  for (const key of options.failGetKeys ?? []) storage.failGetKeys.add(key);
  for (const key of options.failSetKeys ?? []) storage.failSetKeys.add(key);
  for (const key of options.failRemoveKeys ?? []) storage.failRemoveKeys.add(key);
  const events = [];
  const windowListeners = new Map();
  const upserts = [];
  const deletes = [];
  for (const rows of new Set([remoteRows, ...Object.values(options.remoteRowsByUser ?? {})])) {
    for (const row of rows) if (!Number.isInteger(row.revision)) row.revision = 1;
  }
  let failures = options.failures ?? 0;
  let rejectedUpserts = options.rejectedUpserts ?? 0;
  let selectFailures = options.selectFailures ?? 0;
  let authListener = null;
  let currentUserId = options.signedOut ? null : (options.userId ?? USER_ID);
  let resolveUpsertStarted;
  const upsertStarted = new Promise((resolve) => { resolveUpsertStarted = resolve; });
  const client = {
    auth: {
      onAuthStateChange(callback) { authListener = (event, session) => { currentUserId = session?.user?.id ?? null; callback(event, session); }; },
      async getSession() {
        return {
          data: { session: currentUserId ? { user: { id: currentUserId } } : null },
          error: null,
        };
      },
    },
    async rpc(functionName, args) {
      if (functionName === "get_cloud_sync_generation") {
        return { data: [{ generation: options.generation ?? GENERATION, enabled: options.generationEnabled !== false }], error: null };
      }
      assert.equal(functionName, "compare_and_set_user_progress");
      if (options.rpcUnavailable) return { data: null, error: { message: "function compare_and_set_user_progress does not exist", status: 404 } };
      if (args.p_expected_generation !== (options.generation ?? GENERATION)) {
        return { data: [{ outcome: "generation-conflict", revision: null, value_text: null, is_deleted: null, updated_at: null }], error: null };
      }
      const userId = currentUserId ?? options.userId ?? USER_ID;
      if (args.p_user_id !== userId) {
        return { data: null, error: { message: "requested user does not match authenticated user", status: 403 } };
      }
      const row = {
        storage_key: args.p_storage_key,
        value_text: args.p_value_text,
        is_deleted: args.p_is_deleted,
        user_id: userId,
        base_revision: args.p_expected_revision,
      };
      upserts.push(row);
      resolveUpsertStarted([row]);
      if (options.deferFirstUpsert && upserts.length === 1) await options.deferFirstUpsert;
      if (rejectedUpserts > 0) {
        rejectedUpserts--;
        throw Object.assign(new Error("simulated network rejection"), { status: 0 });
      }
      if (failures > 0) {
        failures--;
        return { data: null, error: { message: "simulated offline state", status: 503 } };
      }
      const targetRows = options.remoteRowsByUser?.[userId] ?? remoteRows;
      const index = targetRows.findIndex((existing) => existing.storage_key === args.p_storage_key);
      const current = index >= 0 ? targetRows[index] : null;
      let saved;
      if (!current && args.p_expected_revision === null) {
        saved = {
          storage_key: args.p_storage_key, value_text: args.p_value_text,
          is_deleted: args.p_is_deleted, revision: 1,
        };
        targetRows.push(saved);
      } else if (current && current.revision === args.p_expected_revision) {
        saved = {
          storage_key: args.p_storage_key, value_text: args.p_value_text,
          is_deleted: args.p_is_deleted, revision: current.revision + 1,
        };
        targetRows[index] = saved;
      } else {
        saved = current;
        return {
          data: [{
            outcome: "conflict", revision: current?.revision ?? null,
            value_text: current?.value_text ?? null,
            is_deleted: current?.is_deleted ?? null,
            updated_at: current?.updated_at ?? null,
          }],
          error: null,
        };
      }
      return {
        data: [{
          outcome: "applied", revision: saved.revision,
          value_text: saved.value_text, is_deleted: saved.is_deleted,
          updated_at: saved.updated_at ?? null,
        }],
        error: null,
      };
    },
    from(table) {
      assert.equal(table, "user_progress");
      return {
        select() {
          let afterKey = null;
          let pageSize = 1000;
          const query = {
            order(column, options = {}) {
              assert.equal(column, "storage_key");
              assert.equal(options.ascending, true);
              return query;
            },
            limit(value) { pageSize = value; return query; },
            gt(column, value) {
              assert.equal(column, "storage_key");
              afterKey = value;
              return query;
            },
            async eq(column, value) {
              assert.equal(column, "user_id");
              options.onSelect?.();
              if (selectFailures > 0) {
                selectFailures--;
                return { data: null, error: { message: "simulated offline read", status: options.selectErrorStatus ?? 503 } };
              }
              if (options.deferSelect) await options.deferSelect;
              if (options.deferResolutionRead?.active) {
                options.onResolutionRead?.();
                await options.deferResolutionRead.promise;
              }
              const page = (options.remoteRowsByUser?.[value] ?? remoteRows)
                .filter((row) => afterKey === null || row.storage_key > afterKey)
                .sort((a, b) => a.storage_key.localeCompare(b.storage_key))
                .slice(0, pageSize)
                .map((row) => ({ ...row }));
              return { data: options.transformPage ? options.transformPage(page, afterKey) : page, error: null };
            },
          };
          return query;
        },
        delete() {
          let targetUserId = null;
          const query = {
            eq(column, value) {
              assert.equal(column, "user_id");
              targetUserId = value;
              return query;
            },
            async like(column, pattern) {
              assert.equal(column, "storage_key");
              assert.ok(["bookkeys:%", "bookkeys-lsr1-%", "limitless.bookTracker.%", "limitless.lectern.%"].includes(pattern));
              deletes.push({ userId: targetUserId, type: "like", pattern });
              if (options.failDelete) return { error: { message: "simulated delete failure" } };
              const targetRows = options.remoteRowsByUser?.[targetUserId] ?? remoteRows;
              const prefix = pattern.slice(0, -1);
              for (let i = targetRows.length - 1; i >= 0; i--) {
                if (targetRows[i].storage_key.startsWith(prefix)) targetRows.splice(i, 1);
              }
              return { error: null };
            },
          };
          return query;
        },

      };
    },
  };
  const window = {
    localStorage: storage,
    limitlessSupabase: client,
    confirm: options.disableGuestConfirm ? undefined : function () { return options.confirmGuestImport === true; },
    addEventListener(type, callback) {
      const listeners = windowListeners.get(type) ?? [];
      listeners.push(callback);
      windowListeners.set(type, listeners);
    },
    dispatchEvent(event) { events.push(event.type); return true; },
  };
  const document = { visibilityState: "visible", addEventListener() {} };
  let timerId = 0;
  const scheduledDelays = [];
  const context = {
    window,
    document,
    localStorage: storage,
    Storage: StorageMock,
    CustomEvent: class CustomEvent {
      constructor(type, init = {}) { this.type = type; this.detail = init.detail; }
    },
    setTimeout(_callback, delay) { scheduledDelays.push(delay); return ++timerId; },
    clearTimeout() {},
    console: { warn() {}, error() {} },
    Promise,
    Map,
    JSON,
  };
  vm.runInNewContext(source, context, { filename: "cloud-sync.js" });
  for (let attempt = 0; attempt < 20 && !window.LimitlessCloudSync?.isReady(); attempt++) {
    await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
  }
  assert.ok(window.LimitlessCloudSync, "cloud-sync API is installed");
  if (!options.allowSyncError) assert.equal(window.LimitlessCloudSync.isReady(), true, "account hydration completes");
  return {
    storage, window, remoteRows, upserts, deletes, events, upsertStarted, scheduledDelays,
    authEvent(event, session) { authListener?.(event, session); },
    storageEvent(key, newValue) {
      for (const callback of windowListeners.get("storage") ?? []) {
        callback({ storageArea: storage, key, newValue });
      }
    },
    fireWindowEvent(type) {
      for (const callback of windowListeners.get(type) ?? []) callback({ type });
    },
  };
}

const initialCloudValue = JSON.stringify({ completed: ["old-cloud-progress"] });
const offlineLocalValue = JSON.stringify({ completed: ["new-offline-progress"] });
const remoteRows = [{
  storage_key: PROGRESS_KEY,
  value_text: initialCloudValue,
  is_deleted: false,
}];

// A forced foreground refresh received during initial hydration is coalesced
// and executed once the current hydration read completes.
let releaseInitialHydration;
const initialHydrationGate = new Promise((resolve) => { releaseInitialHydration = resolve; });
let hydrationReadCount = 0;
const refreshDuringHydration = await boot({}, remoteRows.map((row) => ({ ...row })), {
  deferSelect: initialHydrationGate,
  onSelect: () => { hydrationReadCount++; },
  allowSyncError: true,
});
for (let attempt = 0; attempt < 20 && hydrationReadCount === 0; attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(hydrationReadCount, 1, "initial account hydration has started its remote read");
await refreshDuringHydration.window.LimitlessCloudSync.refresh();
releaseInitialHydration();
for (let attempt = 0; attempt < 40 && hydrationReadCount < 2; attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(hydrationReadCount, 2,
  "a forced refresh during hydration triggers one follow-up remote read");
for (let attempt = 0; attempt < 20 && !refreshDuringHydration.window.LimitlessCloudSync.isReady(); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(refreshDuringHydration.window.LimitlessCloudSync.isReady(), true,
  "the coalesced refresh leaves the account ready");

// 
// An initial signed-out session must leave unowned local-first progress
// available after reload. Only an actual account sign-out may clear that surface.
const initialGuestValue = JSON.stringify({ completed: ["guest-progress-before-reload"] });
const initialSignedOut = await boot({
  [PROGRESS_KEY]: initialGuestValue,
}, [], { signedOut: true, allowSyncError: true });
initialSignedOut.authEvent("INITIAL_SESSION", null);
assert.equal(initialSignedOut.window.LimitlessCloudSync.getStatus(), "signed-out");
assert.equal(initialSignedOut.storage.getItem(PROGRESS_KEY), initialGuestValue,
  "initial signed-out hydration preserves local guest progress");
assert.equal(initialSignedOut.storage.getItem("__limitless.cloud-sync.guest.v1"), null,
  "initial signed-out hydration does not unnecessarily move active guest progress out of local storage");

const signedOutEditValue = JSON.stringify({ completed: ["signed-out-guest-edit"] });
initialSignedOut.storage.setItem(PROGRESS_KEY, signedOutEditValue);
assert.equal(initialSignedOut.storage.getItem(PROGRESS_KEY), signedOutEditValue,
  "signed-out local writes remain available as guest progress");
assert.ok(JSON.parse(initialSignedOut.storage.getItem(GUEST_KEY))
  .some(row => row.storage_key === PROGRESS_KEY && row.value_text === signedOutEditValue && !row.is_deleted),
  "signed-out writes are captured in the guest snapshot rather than mistaken for a failed account outbox");
initialSignedOut.storage.removeItem(PROGRESS_KEY);
assert.ok(JSON.parse(initialSignedOut.storage.getItem(GUEST_KEY))
  .some(row => row.storage_key === PROGRESS_KEY && row.is_deleted),
  "signed-out deletions are captured as guest tombstones and are not blocked by a null account id");

// The dynamic note namespace requires a real problem-key suffix; the bare
// prefix remains device-local and must never enter the guest/account outbox.
const emptyDynamicNoteKey = "limitless.competition.codeforces-note.v1.";
const emptyDynamicNote = await boot({ [emptyDynamicNoteKey]: "must-stay-local" }, []);
assert.equal(emptyDynamicNote.storage.getItem(emptyDynamicNoteKey), "must-stay-local",
  "the bare dynamic-note prefix remains available locally");
assert.equal(emptyDynamicNote.remoteRows.length, 0,
  "the bare dynamic-note prefix is not uploaded to cloud storage");
assert.equal(emptyDynamicNote.upserts.length, 0,
  "the bare dynamic-note prefix never enters the CAS outbox");

// Malformed durable outboxes must block hydration without being overwritten.
const malformedOutboxRaw = "{not-valid-json";
const malformedOutbox = await boot({
  [OUTBOX_KEY]: malformedOutboxRaw,
  "limitless.cloud-sync.owner": USER_ID
}, [], { allowSyncError: true });
assert.equal(malformedOutbox.storage.getItem(OUTBOX_KEY), malformedOutboxRaw,
  "malformed outbox bytes remain untouched for recovery");
assert.equal(malformedOutbox.window.LimitlessCloudSync.isReady(), false,
  "account hydration remains blocked when its outbox cannot be parsed");

// Structurally invalid syncable rows receive the same fail-closed treatment.
const invalidOutboxRaw = JSON.stringify([{
  storage_key: PROGRESS_KEY,
  value_text: 42,
  is_deleted: false
}]);
const invalidOutbox = await boot({
  [OUTBOX_KEY]: invalidOutboxRaw,
  "limitless.cloud-sync.owner": USER_ID
}, [], { allowSyncError: true });
assert.equal(invalidOutbox.storage.getItem(OUTBOX_KEY), invalidOutboxRaw,
  "invalid syncable records are preserved rather than silently dropped");
assert.equal(invalidOutbox.window.LimitlessCloudSync.isReady(), false,
  "account hydration remains blocked when a syncable outbox row is invalid");

  
// A valid prefix followed by a malformed row must not be partially serialized
// over the durable outbox when a later online retry re-enters hydration.
const partialOutboxRaw = JSON.stringify([
  {
    storage_key: PROGRESS_KEY,
    value_text: offlineLocalValue,
    is_deleted: false,
    base_revision: null,
    generation: GENERATION
  },
  {
    storage_key: QUANT_CAREER_PROGRESS_KEY,
    value_text: 42,
    is_deleted: false
  }
]);
const partialOutbox = await boot({
  [OUTBOX_KEY]: partialOutboxRaw,
  "limitless.cloud-sync.owner": USER_ID
}, [], { allowSyncError: true });
assert.equal(partialOutbox.storage.getItem(OUTBOX_KEY), partialOutboxRaw,
  "a partially valid outbox remains byte-for-byte intact after failed restoration");
assert.equal(partialOutbox.upserts.length, 0,
  "no CAS writes are attempted from a partially restored outbox");
assert.equal(partialOutbox.window.LimitlessCloudSync.isReady(), false,
  "a partially valid outbox cannot enable account hydration");

// The normal Supabase auth sign-out callback must not serialize a
// partially restored map over the original durable outbox.
const signoutDuringRecovery = await boot({
  [OUTBOX_KEY]: partialOutboxRaw,
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: offlineLocalValue
}, [], { allowSyncError: true });
signoutDuringRecovery.authEvent("SIGNED_OUT", null);
assert.equal(signoutDuringRecovery.storage.getItem(OUTBOX_KEY), partialOutboxRaw,
  "auth sign-out preserves the byte-for-byte unreadable outbox");
assert.equal(signoutDuringRecovery.storage.getItem("__limitless.cloud-sync.recovery." + USER_ID), null,
  "sign-out does not fabricate a recovery journal when no newer local edit occurred");
assert.equal(signoutDuringRecovery.upserts.length, 0,
  "auth sign-out cannot upload a partially restored outbox");
partialOutbox.storage.removeItem(PROGRESS_KEY);
const recoveryJournalKey = "__limitless.cloud-sync.recovery." + USER_ID;
const deletionJournal = JSON.parse(partialOutbox.storage.getItem(recoveryJournalKey));
assert.equal(deletionJournal.find(row => row.storage_key === PROGRESS_KEY)?.is_deleted, true,
  "a local deletion during outbox recovery is durably journaled as a tombstone");
assert.equal(partialOutbox.storage.getItem(PROGRESS_KEY), null,
  "the local deletion takes effect after its tombstone is safely journaled");
const localEditDuringOutboxRecovery = JSON.stringify({ completed: ["edited-while-sync-paused"] });
partialOutbox.storage.setItem(CODEFORCES_ACCOUNT_HISTORY_KEY, localEditDuringOutboxRecovery);
assert.equal(partialOutbox.storage.getItem(OUTBOX_KEY), partialOutboxRaw,
  "local-first edits while recovery is paused cannot overwrite the unreadable durable outbox");
assert.equal(partialOutbox.storage.getItem(CODEFORCES_ACCOUNT_HISTORY_KEY), localEditDuringOutboxRecovery,
  "local-first edits remain available while cloud sync is paused");
assert.equal(partialOutbox.upserts.length, 0,
  "local-first edits cannot trigger CAS writes before outbox recovery");

const recoveryJournalKeyForFailedWrite = "__limitless.cloud-sync.recovery." + USER_ID;
const originalValueBeforeFailedJournal = JSON.stringify({ completed: ["must-survive-journal-failure"] });
const failedRecoveryJournalWrite = await boot({
  [OUTBOX_KEY]: partialOutboxRaw,
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: originalValueBeforeFailedJournal
}, [], { allowSyncError: true, failSetKeys: [recoveryJournalKeyForFailedWrite] });
const rejectedLocalEdit = JSON.stringify({ completed: ["must-not-appear-without-journal"] });
failedRecoveryJournalWrite.storage.setItem(PROGRESS_KEY, rejectedLocalEdit);
assert.equal(failedRecoveryJournalWrite.storage.getItem(PROGRESS_KEY), originalValueBeforeFailedJournal,
  "a paused local write is blocked when its recovery journal cannot be persisted");
assert.equal(failedRecoveryJournalWrite.storage.getItem(recoveryJournalKeyForFailedWrite), null,
  "a failed recovery-journal write does not leave a partial journal");
assert.equal(failedRecoveryJournalWrite.storage.getItem(OUTBOX_KEY), partialOutboxRaw,
  "a failed local edit cannot alter the unreadable durable outbox");
assert.equal(failedRecoveryJournalWrite.upserts.length, 0,
  "a rejected paused local edit cannot trigger a CAS request");

// Once the user repairs the durable record, online recovery must restore every
// row rather than first overwriting it with the earlier partial in-memory map.
const repairedOutboxRaw = JSON.stringify([
  {
    storage_key: PROGRESS_KEY,
    value_text: offlineLocalValue,
    is_deleted: false,
    base_revision: null,
    generation: GENERATION
  },
  {
    storage_key: QUANT_CAREER_PROGRESS_KEY,
    value_text: JSON.stringify({ completed: ["recovered-second-record"] }),
    is_deleted: false,
    base_revision: null,
    generation: GENERATION
  }
]);
partialOutbox.storage.setItem(OUTBOX_KEY, repairedOutboxRaw);
partialOutbox.fireWindowEvent("online");
for (let attempt = 0; attempt < 40 &&
    (!partialOutbox.window.LimitlessCloudSync.isReady() || partialOutbox.remoteRows.length < 1); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(partialOutbox.window.LimitlessCloudSync.isReady(), true,
  "a repaired outbox can recover through the normal online hydration path");
assert.deepEqual(
  partialOutbox.remoteRows.map(row => row.storage_key).sort(),
  [QUANT_CAREER_PROGRESS_KEY].sort(),
  "online recovery replays the repaired row whose baseline remained trustworthy"
);
assert.equal(partialOutbox.window.LimitlessCloudSync.getConflicts()
  .find(row => row.storage_key === PROGRESS_KEY)?.local_is_deleted, true,
  "the recovered deletion is retained as an explicit conflict rather than resurrecting cloud progress");
assert.equal(partialOutbox.window.LimitlessCloudSync.getConflicts()
  .find(row => row.storage_key === CODEFORCES_ACCOUNT_HISTORY_KEY)?.local_value_text,
  localEditDuringOutboxRecovery,
  "a newer local value edit is retained as an explicit conflict until the user resolves it");
assert.equal(partialOutbox.storage.getItem(recoveryJournalKey), null,
  "the recovery journal is removed only after its tombstone is durably transferred to the main outbox");

// clear() must journal every syncable deletion and preserve the unreadable
// account outbox itself while recovery is paused.
const clearDuringRecovery = await boot({
  [OUTBOX_KEY]: partialOutboxRaw,
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: offlineLocalValue
}, [], { allowSyncError: true, failSetKeys: [OUTBOX_KEY] });
clearDuringRecovery.storage.clear();
assert.equal(clearDuringRecovery.storage.getItem(OUTBOX_KEY), partialOutboxRaw,
  "clear() cannot erase the unreadable durable outbox");
assert.equal(JSON.parse(clearDuringRecovery.storage.getItem(recoveryJournalKey))
  .find(row => row.storage_key === PROGRESS_KEY)?.is_deleted, true,
  "clear() durably journals syncable tombstones before clearing local progress");

// If the single journal commit fails, clear() must not leave even a partial
// set of tombstones that could later delete values despite the aborted clear.
const existingJournal = JSON.stringify([{
  storage_key: "limitless.math.v1.prefs",
  value_text: JSON.stringify({ theme: "saved" }),
  is_deleted: false
}]);
const failedClearJournal = await boot({
  [OUTBOX_KEY]: partialOutboxRaw,
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: offlineLocalValue,
  [recoveryJournalKey]: existingJournal
}, [], { allowSyncError: true, failSetKeys: [recoveryJournalKey] });
failedClearJournal.storage.clear();
assert.equal(failedClearJournal.storage.getItem(PROGRESS_KEY), offlineLocalValue,
  "clear() leaves local progress untouched when its journal batch cannot be committed");
assert.equal(failedClearJournal.storage.getItem(recoveryJournalKey), existingJournal,
  "a failed clear() journal commit preserves the prior journal byte-for-byte");

// First session: a local write is persisted immediately, but its cloud upsert fails.
const first = await boot({}, remoteRows, { failures: 1 });
first.storage.setItem(PROGRESS_KEY, offlineLocalValue);
assert.ok(first.storage.getItem(OUTBOX_KEY), "pending local progress is written to a per-account outbox");
await first.window.LimitlessCloudSync.flush();
assert.ok(first.storage.getItem(OUTBOX_KEY), "failed cloud writes remain durable after a failed flush");
assert.equal(remoteRows[0].value_text, initialCloudValue, "the simulated failed upsert does not change cloud data");
 
// A network-restored event immediately retries the durable account outbox.
const reconnectRows = [];
const reconnect = await boot({ "limitless.cloud-sync.owner": USER_ID }, reconnectRows, { failures: 1 });
reconnect.storage.setItem(PROGRESS_KEY, offlineLocalValue);
await reconnect.window.LimitlessCloudSync.flush();
assert.ok(reconnect.storage.getItem(OUTBOX_KEY), "failed uploads remain in the outbox before reconnection");
reconnect.fireWindowEvent("online");
await reconnect.window.LimitlessCloudSync.flush();
assert.equal(reconnectRows[0]?.value_text, offlineLocalValue, "reconnection retries the pending cloud write");
assert.equal(reconnect.storage.getItem(OUTBOX_KEY), null, "the outbox clears only after the retried write succeeds");

// A failed account hydration is retried when connectivity returns.
const hydrationRecovery = await boot({}, [], { selectFailures: 1, allowSyncError: true });
assert.equal(hydrationRecovery.window.LimitlessCloudSync.isReady(), false,
  "failed remote hydration must not mark the account ready");
hydrationRecovery.fireWindowEvent("online");
for (let attempt = 0; attempt < 30 && !hydrationRecovery.window.LimitlessCloudSync.isReady(); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(hydrationRecovery.window.LimitlessCloudSync.isReady(), true,
  "online recovery repeats failed account hydration before enabling cloud sync");
assert.ok(hydrationRecovery.scheduledDelays.includes(1000),
  "transient hydration failures schedule the first bounded retry");

const rejectedAuthHydration = await boot({}, [], {
  selectFailures: 1, selectErrorStatus: 401, allowSyncError: true
});
assert.equal(rejectedAuthHydration.scheduledDelays.includes(1000), false,
  "authentication failures are not retried as transient network failures");

// A rejected fetch promise is also a transient transport failure and must
// retain the durable outbox and schedule the same bounded retry.
const rejectedUpload = await boot({ "limitless.cloud-sync.owner": USER_ID }, [], { rejectedUpserts: 1 });
rejectedUpload.storage.setItem(PROGRESS_KEY, offlineLocalValue);
await rejectedUpload.window.LimitlessCloudSync.flush();
assert.ok(rejectedUpload.storage.getItem(OUTBOX_KEY),
  "a rejected upload promise leaves the durable outbox intact");
assert.ok(rejectedUpload.scheduledDelays.includes(1000),
  "a rejected upload promise schedules the first bounded retry");



// Simulate closing the browser and reopening it. The local outbox survives the reload.
const second = await boot(first.storage.dump(), remoteRows);
await second.window.LimitlessCloudSync.flush();
assert.equal(second.storage.getItem(PROGRESS_KEY), offlineLocalValue, "pending offline progress is replayed over the older cloud snapshot");
assert.equal(remoteRows[0].value_text, offlineLocalValue, "the recovered write reaches Supabase");
assert.equal(second.storage.getItem(OUTBOX_KEY), null, "the outbox is cleared only after a successful upsert");
assert.ok(second.events.includes("limitless:cloud-sync-hydrated"), "modules are notified after account hydration");

// An in-flight upload from one account must never write another account's
// pending queue into the first account's outbox after an account switch.
let releaseFirstUpload;
const firstUploadGate = new Promise((resolve) => { releaseFirstUpload = resolve; });
const userOneRows = [];
const userTwoRows = [];
const switching = await boot({}, userOneRows, {
  deferFirstUpsert: firstUploadGate,
  remoteRowsByUser: { "user-1": userOneRows, "user-2": userTwoRows },
});
switching.storage.setItem(PROGRESS_KEY, JSON.stringify({ owner: "user-one" }));
const inFlightUpload = switching.window.LimitlessCloudSync.flush();
await switching.upsertStarted;
switching.authEvent("SIGNED_OUT", null);
switching.authEvent("SIGNED_IN", { user: { id: "user-2" } });
for (let attempt = 0; attempt < 20 && !switching.window.LimitlessCloudSync.isReady(); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(switching.window.LimitlessCloudSync.isReady(), true, "second account hydrates independently");
const userTwoValue = JSON.stringify({ owner: "user-two" });
switching.storage.setItem("limitless.global-level-notifications.v1", userTwoValue);
releaseFirstUpload();
await inFlightUpload;
const userOneOutbox = JSON.parse(switching.storage.getItem("__limitless.cloud-sync.pending.user-1"));
const userTwoOutbox = JSON.parse(switching.storage.getItem("__limitless.cloud-sync.pending.user-2"));
assert.equal(userOneOutbox[0].storage_key, PROGRESS_KEY, "the first account keeps only its own pending record");
assert.equal(userOneOutbox[0].value_text, JSON.stringify({ owner: "user-one" }), "the first account's pending value is not replaced");
assert.equal(userTwoOutbox[0].storage_key, "limitless.global-level-notifications.v1", "the second account keeps its own pending record");
assert.equal(userTwoOutbox[0].value_text, userTwoValue, "the second account's value is never copied into the first account's outbox");

// Direct account changes must persist the old account's pending queue even
// when Supabase does not emit a separate SIGNED_OUT event first.
const directSwitch = await boot({}, [], { userId: "user-1" });
const oldAccountValue = JSON.stringify({ completed: ["user-one-unsent"] });
directSwitch.storage.setItem(PROGRESS_KEY, oldAccountValue);
directSwitch.authEvent("SIGNED_IN", { user: { id: "user-2" } });
for (let attempt = 0; attempt < 30 && !directSwitch.window.LimitlessCloudSync.isReady(); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
const directSwitchOutbox = JSON.parse(directSwitch.storage.getItem("__limitless.cloud-sync.pending.user-1"));
assert.equal(directSwitchOutbox[0].value_text, oldAccountValue, "direct account switch preserves the first account's unsent progress");

// The registry is an allowlist: unrelated same-origin app keys and visual preferences
// must neither upload nor be deleted during an account switch.
const expectedRegistryKeys = [
  "limitless.profile-equipment.v1",
  "limitless-lsr1-project-registry-v1",
  "limitless.global-level-notifications.v1",
  "limitless.global-activity-goal.v1",
  QUANT_CAREER_PROGRESS_KEY,
  "limitless.competition.regional-qualification.v1",
  "limitless.competition.linked-accounts.v1",
  "limitless.competition.codeforces-learning.v1",
  CODEFORCES_ACCOUNT_HISTORY_KEY,
  "limitless-competitive-programming-lsr1-v1",
  "limitless.competition.codeforces-problemset.v2",
  "limitless.competition.codeforces-mistake-tags.v1",
  "limitless.competition.codeforces-notes.v1",
  "limitless.competition.codeforces-shelf-snapshot.v1",
  "limitless.competition.codeforces-replacement-snapshot.v1",
  "limitless.codeforces.virtual-contests.v1",
  "limitless.math.v1.runs",
  "limitless.math.v1.attempts",
  "limitless.math.v1.prefs",
  "limitless.math.v1.meta",
  "limitless.math.v1.profile",
  "limitless-math-lsr1-v1",
  "hc3-progress-v1",
  "hc3-progress-v2",
  "hc3-progress-v3",
  "limitless.reward.probability-activated-at.v1",
  "mm-mt200-v1",
  "mm-mt200-practice-v1",
  "mm-mt201-v1",
  "mm-mt202-v1",
  "mm-mt203-v1",
  "mm-degree-planner-v1",
  "mm-mt201-drafts-v1",
  "mm-mt202-drafts-v1",
  "mm-mt203-drafts-v1",
  "mm-theme-v1",
  "limitless.study.mistake-classifications.v1",
  "limitless.competition.codeforces-note.v1.123A",
];
const archivedAccountHistory = JSON.stringify({
  version: 1,
  accounts: {
    accounta: {
      version: 1,
      handle: "accounta",
      baselineAt: 1795000000000,
      lastSyncAt: 1796000000000,
      seenSubmissionIds: [500001],
      seenContestIds: [9001],
      attempts: [{ id: "codeforces:9001A", outcome: "incorrect", occurredAt: 1795000001000 }],
      revisionState: [{ problemKey: "codeforces:9001A", failures: 1, successfulRevisions: 0 }],
    },
  },
});
const registrySeed = Object.fromEntries(expectedRegistryKeys.map((key) => [key, "registered"]));
registrySeed[CODEFORCES_ACCOUNT_HISTORY_KEY] = archivedAccountHistory;
Object.assign(registrySeed, {
  "limitless.cloud-sync.owner": USER_ID,
  "unrelated-app.private-state": "must-stay-local",
  "limitless.site.theme": "light",
  "limitless.typing.v1.theme": "dark",
  "bookkeys:size": "22",
  "bookkeys:settings": JSON.stringify({ fontSize: 22 }),
  "bookkeys:game": JSON.stringify({ xp: 40, bookProgress: { "private-book": 3 } }),
  "bookkeys:shelves": JSON.stringify([{ id: "private-shelf", name: "My Books" }]),
  "bookkeys:bgdef1": "1",
  "bookkeys:bgdef2": "1",
  "bookkeys-lsr1-v1": JSON.stringify({ pageFingerprint: "0123456789abcdef" }),
  "bookkeys-lsr1-v2": JSON.stringify({ pageFingerprint: "future-fingerprint" }),
  "bookkeys:chap:private-book": JSON.stringify({ title: "Private chapter" }),
  "bookkeys:chap:lib:private-library": JSON.stringify({ title: "Private library chapter" }),
  "bookkeys:draft:private-book:0": JSON.stringify({ typed: "private text" }),
  "bookkeys:lib:private-library": "0",
  "bookkeys:private-book": JSON.stringify({ position: 4 }),
  "bookkeys:future-key": "future-local-record",
  "limitless.bookTracker.v1": JSON.stringify({ books: ["Private Book"] }),
  "limitless.bookTracker.v2": JSON.stringify({ books: ["Future Private Book"] }),
  "limitless.lectern.fingerprints": JSON.stringify({ deadbeef: "Private Book" }),
  "limitless.lectern.annotations.v2": JSON.stringify({ private: true }),
});
const legacyBookCloudRows = [
  "bookkeys:size", "bookkeys:game", "bookkeys:chap:private-book",
  "bookkeys:draft:private-book:0", "bookkeys:private-book",
  "bookkeys-lsr1-v1", "bookkeys-lsr1-v2",
  "limitless.bookTracker.v1", "limitless.bookTracker.v2",
  "limitless.lectern.fingerprints", "limitless.lectern.annotations.v2",
].map((storage_key) => ({ storage_key, value_text: "legacy-cloud-copy", is_deleted: false }));
const registry = await boot(registrySeed, legacyBookCloudRows);
await registry.window.LimitlessCloudSync.flush();
const registryRows = registry.upserts.flat();
assert.deepEqual(
  registryRows.map((row) => row.storage_key).sort(),
  [...expectedRegistryKeys].sort(),
  "all documented keys and dynamic prefixes are accepted, and no others"
);
assert.equal(registry.storage.getItem("unrelated-app.private-state"), "must-stay-local");
assert.equal(registry.storage.getItem("limitless.site.theme"), "light");
assert.equal(registry.storage.getItem("limitless.typing.v1.theme"), "dark");
assert.equal(registry.remoteRows.some((row) =>
  ["bookkeys:", "bookkeys-lsr1-", "limitless.bookTracker.", "limitless.lectern."]
    .some((prefix) => row.storage_key.startsWith(prefix))
), true, "legacy Bookkeys and Lectern cloud rows are preserved rather than destructively cleaned up");
assert.equal(registry.deletes.length, 0, "sign-in never deletes legacy Bookkeys/Lectern cloud rows");
for (const key of [
  "bookkeys:size", "bookkeys:settings", "bookkeys:game", "bookkeys:shelves",
  "bookkeys:bgdef1", "bookkeys:bgdef2", "bookkeys-lsr1-v1", "bookkeys-lsr1-v2",
  "bookkeys:chap:private-book", "bookkeys:chap:lib:private-library",
  "bookkeys:draft:private-book:0", "bookkeys:lib:private-library",
  "bookkeys:private-book", "bookkeys:future-key",
  "limitless.bookTracker.v1", "limitless.bookTracker.v2",
  "limitless.lectern.fingerprints", "limitless.lectern.annotations.v2",
]) {
  assert.notEqual(registry.storage.getItem(key), null, `local-only book data remains on device: ${key}`);
  assert.equal(registryRows.some((row) => row.storage_key === key), false, `book data is never uploaded: ${key}`);
}

const archivedAccountRow = registryRows.find((row) => row.storage_key === CODEFORCES_ACCOUNT_HISTORY_KEY);
assert.equal(archivedAccountRow?.value_text, archivedAccountHistory,
  "inactive Codeforces account history is uploaded as an account-owned cloud record");

// A second browser/device must hydrate the archived handles from the same account.
const secondDevice = await boot({ "limitless.cloud-sync.owner": USER_ID }, registryRows);
assert.equal(secondDevice.storage.getItem(CODEFORCES_ACCOUNT_HISTORY_KEY), archivedAccountHistory,
  "per-account Codeforces history is restored on another device after sign-in");

// Legacy guest snapshots/outboxes may already contain Bookkeys data from
// older releases. Restore it locally, strip it from cloud queues, and retain
// it in the guest snapshot even when the user declines/imports other progress.
const oldBookProgress = JSON.stringify({ position: 12, book: "private-book" });
const oldGuestBookRows = [
  { storage_key: "bookkeys:private-book", value_text: oldBookProgress, is_deleted: false },
  { storage_key: "bookkeys:chap:private-book", value_text: JSON.stringify({ title: "Private chapter" }), is_deleted: false },
  { storage_key: "limitless.bookTracker.v1", value_text: JSON.stringify({ books: ["Private title"] }), is_deleted: false },
];
const legacyGuestSnapshot = JSON.stringify([
  ...oldGuestBookRows,
  { storage_key: PROGRESS_KEY, value_text: "guest-maths-progress", is_deleted: false },
]);
const legacyOutbox = JSON.stringify([
  { storage_key: "bookkeys:private-book", value_text: oldBookProgress, is_deleted: false },
  { storage_key: PROGRESS_KEY, value_text: "pending-maths-progress", is_deleted: false },
]);
const restoredGuestBooks = await boot({
  [GUEST_KEY]: legacyGuestSnapshot,
  [OUTBOX_KEY]: legacyOutbox,
  "limitless.cloud-sync.owner": USER_ID,
}, [], { confirmGuestImport: false, failures: 1 });
assert.equal(restoredGuestBooks.storage.getItem("bookkeys:private-book"), oldBookProgress,
  "legacy guest Bookkeys progress is recovered to localStorage");
assert.equal(restoredGuestBooks.storage.getItem("bookkeys:chap:private-book"),
  oldGuestBookRows[1].value_text, "legacy chapter metadata is recovered locally");
assert.equal(restoredGuestBooks.storage.getItem("limitless.bookTracker.v1"),
  oldGuestBookRows[2].value_text, "legacy Lectern reading data is recovered locally");
const cleanedOutbox = JSON.parse(restoredGuestBooks.storage.getItem(OUTBOX_KEY));
assert.deepEqual(cleanedOutbox.map((row) => row.storage_key), [PROGRESS_KEY],
  "legacy book records are removed from the cloud outbox without losing other queued progress");
const retainedGuestRows = JSON.parse(restoredGuestBooks.storage.getItem(GUEST_KEY));
for (const row of oldGuestBookRows) {
  assert.ok(retainedGuestRows.some((saved) => saved.storage_key === row.storage_key),
    `local-only guest snapshot retains ${row.storage_key}`);
}
assert.equal(restoredGuestBooks.upserts.flat().some((row) => row.storage_key.startsWith("bookkeys:")), false,
  "restored local-only guest books are never uploaded");

// Device-local Bookkeys/Lectern data survives sign-out and account isolation.
const localBooksAtSignout = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  "bookkeys:private-book": oldBookProgress,
  "limitless.bookTracker.v1": JSON.stringify({ books: ["Private title"] }),
}, []);
localBooksAtSignout.authEvent("SIGNED_OUT", null);
assert.equal(localBooksAtSignout.storage.getItem("bookkeys:private-book"), oldBookProgress,
  "Bookkeys reading state remains on this device after sign-out");
assert.notEqual(localBooksAtSignout.storage.getItem("limitless.bookTracker.v1"), null,
  "Lectern reading state remains on this device after sign-out");

// Existing legacy cloud rows are ignored during hydration, but left intact.
// Current clients never upload Bookkeys/Lectern data and the DB trigger rejects
// stale clients that still attempt to write those namespaces.
const legacyCloudPreserved = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  "hc3-progress-v3": "local-progress",
  "bookkeys:private-book": "local-book-progress",
}, [{ storage_key: "bookkeys:private-book", value_text: "old-cloud", is_deleted: false }]);
assert.equal(legacyCloudPreserved.storage.getItem("bookkeys:private-book"), "local-book-progress",
  "legacy cloud book data is not hydrated over local device data");
assert.equal(legacyCloudPreserved.storage.getItem("hc3-progress-v3"), "local-progress",
  "unrelated local progress is preserved");
assert.equal(legacyCloudPreserved.upserts.flat().some((row) => row.storage_key.startsWith("bookkeys:")), false,
  "legacy book rows are never uploaded again");
assert.equal(legacyCloudPreserved.deletes.length, 0,
  "the sync adapter does not delete old cloud records");

// Unknown keys survive the old-owner cleanup path too.
const isolated = await boot({
  "limitless.cloud-sync.owner": "previous-user",
  "unrelated-app.private-state": "must-survive",
  "hc3-progress-v3": "previous-account-progress",
}, []);
assert.equal(isolated.storage.getItem("unrelated-app.private-state"), "must-survive");
assert.equal(isolated.storage.getItem("hc3-progress-v3"), null);

// First sign-in with pre-existing unowned local data must not upload it
// before the user has answered the guest import prompt.
const firstSignInRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["existing-account"] }),
  is_deleted: false,
}];
const firstSignIn = await boot({
  [PROGRESS_KEY]: JSON.stringify({ completed: ["pre-account-guest"] }),
}, firstSignInRows, { confirmGuestImport: false });
assert.equal(firstSignInRows[0].value_text, JSON.stringify({ completed: ["existing-account"] }), "unowned local data is not uploaded before the user's choice");
assert.equal(firstSignIn.storage.getItem(PROGRESS_KEY), firstSignInRows[0].value_text, "keeping the account restores its cloud value");

// Signing out and back into the same account must follow the same explicit
// choice path as switching to another account.
const sameAccountRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["same-account-cloud"] }),
  is_deleted: false,
}];
const sameAccount = await boot({}, sameAccountRows, {
  userId: "user-1",
  remoteRowsByUser: { "user-1": sameAccountRows },
  confirmGuestImport: false,
});
sameAccount.authEvent("SIGNED_OUT", null);
sameAccount.storage.setItem(PROGRESS_KEY, JSON.stringify({ completed: ["same-account-guest"] }));
sameAccount.authEvent("SIGNED_IN", { user: { id: "user-1" } });
for (let attempt = 0; attempt < 30 && sameAccount.storage.getItem(PROGRESS_KEY) !== sameAccountRows[0].value_text; attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(sameAccountRows[0].value_text, JSON.stringify({ completed: ["same-account-cloud"] }), "same-account sign-in does not auto-import guest changes");
assert.equal(sameAccount.storage.getItem(PROGRESS_KEY), sameAccountRows[0].value_text, "same-account cloud progress remains active after the keep choice");

// A sign-out in another tab must not turn the shared localStorage cleanup
// into cloud tombstones for the account that is being signed out.
const crossTab = await boot({}, []);
crossTab.storage.setItem(PROGRESS_KEY, JSON.stringify({ completed: ["account-tab"] }));
crossTab.storageEvent("__limitless.cloud-sync.signout-start", "signout-1");
crossTab.storage.values.delete(PROGRESS_KEY);
crossTab.storageEvent(PROGRESS_KEY, null);
crossTab.storageEvent("__limitless.cloud-sync.signout-done", "signout-1");
assert.equal(crossTab.storage.getItem("__limitless.cloud-sync.guest.v1"), null, "cross-tab cleanup events are not recorded as guest deletions");
crossTab.storage.setItem(PROGRESS_KEY, JSON.stringify({ completed: ["real-guest-edit"] }));
assert.ok(crossTab.storage.getItem("__limitless.cloud-sync.guest.v1"), "real guest edits after cleanup are captured");

// A guest snapshot written by another open tab must update this tab's
// in-memory import queue, not just the shared localStorage value.
const sharedGuestTab = await boot({}, []);
const sharedGuestValue = JSON.stringify({ completed: ["guest-from-another-tab"] });
sharedGuestTab.storageEvent(
  "__limitless.cloud-sync.guest.v1",
  JSON.stringify([{
    storage_key: PROGRESS_KEY,
    value_text: sharedGuestValue,
    is_deleted: false,
  }])
);
assert.equal(await sharedGuestTab.window.LimitlessCloudSync.resolveGuestProgress(true), true, "a guest snapshot received from another tab can be explicitly imported");
assert.equal(sharedGuestTab.remoteRows[0].value_text, sharedGuestValue, "cross-tab guest snapshot reaches the selected account");

// Signed-out edits are isolated from the previous account and require a
// deliberate choice before they can replace account records.
const keepCloudRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["account-progress"] }),
  is_deleted: false,
}];
const keepChoice = await boot({}, keepCloudRows, {
  userId: "user-1",
  remoteRowsByUser: { "user-1": keepCloudRows, "user-2": keepCloudRows },
  confirmGuestImport: false,
});
keepChoice.authEvent("SIGNED_OUT", null);
assert.equal(keepChoice.storage.getItem(PROGRESS_KEY), null, "signed-out pages do not retain the previous account's progress");
const guestValue = JSON.stringify({ completed: ["guest-progress"] });
keepChoice.storage.setItem(PROGRESS_KEY, guestValue);
assert.ok(keepChoice.storage.getItem("__limitless.cloud-sync.guest.v1"), "guest writes are durably snapshotted while signed out");
keepChoice.authEvent("SIGNED_IN", { user: { id: "user-2" } });
for (let attempt = 0; attempt < 30 && keepChoice.storage.getItem(PROGRESS_KEY) !== keepCloudRows[0].value_text; attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(keepChoice.storage.getItem(PROGRESS_KEY), keepCloudRows[0].value_text, "choosing to keep the account retains cloud progress");
assert.equal(keepChoice.storage.getItem("__limitless.cloud-sync.guest.v1"), null, "the guest snapshot is cleared only after the keep choice completes");

const importCloudRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["account-progress"] }),
  is_deleted: false,
}];
const importChoice = await boot({}, importCloudRows, {
  userId: "user-1",
  remoteRowsByUser: { "user-1": importCloudRows, "user-2": importCloudRows },
  confirmGuestImport: true,
});
importChoice.authEvent("SIGNED_OUT", null);
importChoice.storage.setItem(PROGRESS_KEY, guestValue);
importChoice.authEvent("SIGNED_IN", { user: { id: "user-2" } });
for (let attempt = 0; attempt < 40 && importCloudRows[0].value_text !== guestValue; attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(importCloudRows[0].value_text, guestValue, "explicit import replaces the matching account record with guest progress");
assert.equal(importChoice.storage.getItem("__limitless.cloud-sync.guest.v1"), null, "the guest snapshot is cleared after successful import");

// If the user explicitly chose import but the network fails, preserve both
// the guest snapshot and the account-scoped choice so a later session retries it.
const retryRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["account-before-import"] }),
  is_deleted: false,
}];
const retryFirst = await boot({
  "limitless.cloud-sync.owner": USER_ID,
}, retryRows, { failures: 1, confirmGuestImport: true });
retryFirst.authEvent("SIGNED_OUT", null);
const retryGuestValue = JSON.stringify({ completed: ["guest-import-after-retry"] });
retryFirst.storage.setItem(PROGRESS_KEY, retryGuestValue);
retryFirst.authEvent("SIGNED_IN", { user: { id: USER_ID } });
for (let attempt = 0; attempt < 30 && retryFirst.storage.getItem("__limitless.cloud-sync.guest-import-user") !== USER_ID; attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(retryFirst.storage.getItem("__limitless.cloud-sync.guest-import-user"), USER_ID, "the explicit import choice is persisted for the target account");
assert.ok(retryFirst.storage.getItem("__limitless.cloud-sync.guest.v1"), "failed import retains the guest snapshot");

const retrySecond = await boot(retryFirst.storage.dump(), retryRows);
for (let attempt = 0; attempt < 40 && retrySecond.storage.getItem("__limitless.cloud-sync.guest.v1") !== null; attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(retryRows[0].value_text, retryGuestValue, "the previously selected import is retried after reload");
assert.equal(retrySecond.storage.getItem("__limitless.cloud-sync.guest.v1"), null, "the guest snapshot is cleared after the retry succeeds");
assert.equal(retrySecond.storage.getItem("__limitless.cloud-sync.guest-import-user"), null, "the completed import-choice marker is removed");


/* Forced localStorage quota failures must fail closed without deleting source data. */
const guestBeforeSignIn = JSON.stringify({ completed: ["guest-must-survive-quota-failure"] });
const guestQuotaFailure = await boot({
  [PROGRESS_KEY]: guestBeforeSignIn,
}, [], {
  failSetKeys: ["__limitless.cloud-sync.guest.v1"],
  allowSyncError: true,
});
assert.equal(guestQuotaFailure.storage.getItem(PROGRESS_KEY), guestBeforeSignIn,
  "failed guest snapshot persistence leaves the original guest progress key untouched");
assert.equal(guestQuotaFailure.storage.getItem("__limitless.cloud-sync.guest.v1"), null,
  "failed guest snapshot is not falsely reported as durable");
assert.equal(guestQuotaFailure.storage.getItem("limitless.cloud-sync.owner"), null,
  "account ownership is not advanced after a failed guest snapshot");

/* Sign-out must retain account keys when the per-account outbox cannot be saved. */
const signoutQuotaFailure = await boot({}, []);
const signoutValue = JSON.stringify({ completed: ["account-must-survive-signout-quota-failure"] });
signoutQuotaFailure.storage.setItem(PROGRESS_KEY, signoutValue);
signoutQuotaFailure.storage.failSetKeys.add(OUTBOX_KEY);
signoutQuotaFailure.authEvent("SIGNED_OUT", null);
assert.equal(signoutQuotaFailure.storage.getItem(PROGRESS_KEY), signoutValue,
  "failed outbox persistence prevents sign-out cleanup from deleting account progress");

assert.equal(signoutQuotaFailure.storage.getItem("limitless.cloud-sync.owner"), USER_ID,
  "failed sign-out persistence does not clear the account ownership marker");

/* A localStorage removal failure during sign-out must release the write guard and retain the durable outbox. */
const signoutRemovalFailure = await boot({}, []);
const signoutRemovalValue = JSON.stringify({ completed: ["account-survives-removal-failure"] });
signoutRemovalFailure.storage.setItem(PROGRESS_KEY, signoutRemovalValue);
signoutRemovalFailure.storage.failRemoveKeys.add(PROGRESS_KEY);
signoutRemovalFailure.authEvent("SIGNED_OUT", null);
assert.equal(signoutRemovalFailure.window.LimitlessCloudSync.getStatus(), "error",
  "a failed local cleanup is surfaced after the auth session ends");
assert.equal(signoutRemovalFailure.storage.getItem(PROGRESS_KEY), signoutRemovalValue,
  "a failed localStorage removal does not silently discard the source record");
assert.equal(signoutRemovalFailure.storage.getItem("limitless.cloud-sync.owner"), USER_ID,
  "the account owner marker remains when local isolation is incomplete");
assert.ok(signoutRemovalFailure.storage.getItem(OUTBOX_KEY),
  "pending progress remains durably recoverable after a cleanup failure");
signoutRemovalFailure.storage.failRemoveKeys.delete(PROGRESS_KEY);
signoutRemovalFailure.authEvent("SIGNED_IN", { user: { id: USER_ID } });
for (let attempt = 0; attempt < 30 && !signoutRemovalFailure.window.LimitlessCloudSync.isReady(); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
await signoutRemovalFailure.window.LimitlessCloudSync.flush();
assert.equal(signoutRemovalFailure.remoteRows[0]?.value_text, signoutRemovalValue,
  "the preserved outbox replays after the same account signs in again");

/* A second tab must not clear its in-memory queue when durable outbox persistence fails. */
const crossTabSignoutFailure = await boot({}, []);
const crossTabValue = JSON.stringify({ completed: ["cross-tab-pending-survives"] });
crossTabSignoutFailure.storage.failSetKeys.add(OUTBOX_KEY);
crossTabSignoutFailure.storage.setItem(PROGRESS_KEY, crossTabValue);
assert.equal(crossTabSignoutFailure.storage.getItem(OUTBOX_KEY), null,
  "the first outbox write is deliberately rejected before the cross-tab sign-out event");
crossTabSignoutFailure.storageEvent("__limitless.cloud-sync.signout-start", "other-tab-signout");
assert.equal(crossTabSignoutFailure.window.LimitlessCloudSync.getStatus(), "error",
  "a cross-tab sign-out reports an outbox persistence failure");
crossTabSignoutFailure.storage.values.delete(PROGRESS_KEY);
crossTabSignoutFailure.storageEvent(PROGRESS_KEY, null);
crossTabSignoutFailure.storage.values.delete("limitless.cloud-sync.owner");
crossTabSignoutFailure.storageEvent("limitless.cloud-sync.owner", null);
crossTabSignoutFailure.storageEvent("__limitless.cloud-sync.signout-done", "other-tab-signout");
crossTabSignoutFailure.storage.failSetKeys.delete(OUTBOX_KEY);
crossTabSignoutFailure.authEvent("SIGNED_IN", { user: { id: USER_ID } });
for (let attempt = 0; attempt < 30 && !crossTabSignoutFailure.window.LimitlessCloudSync.isReady(); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
await crossTabSignoutFailure.window.LimitlessCloudSync.flush();
assert.equal(crossTabSignoutFailure.remoteRows[0]?.value_text, crossTabValue,
  "the in-memory pending record is persisted and replayed when the account returns");

/* A successful sign-out clears local account ownership; subsequent signed-out writes are guest data. */
const successfulSignout = await boot({}, []);
const successfulAccountValue = JSON.stringify({ completed: ["account-before-successful-signout"] });
successfulSignout.storage.setItem(PROGRESS_KEY, successfulAccountValue);
successfulSignout.authEvent("SIGNED_OUT", null);
assert.equal(successfulSignout.storage.getItem(PROGRESS_KEY), null,
  "successful sign-out removes the old account's local progress surface");
assert.equal(successfulSignout.storage.getItem("limitless.cloud-sync.owner"), null,
  "successful sign-out clears the previous account-owner marker");
const signedOutReload = await boot(successfulSignout.storage.dump(), [], {
  signedOut: true,
  allowSyncError: true,
});
signedOutReload.authEvent("SIGNED_OUT", null);
assert.equal(signedOutReload.window.LimitlessCloudSync.getStatus(), "signed-out",
  "a clean signed-out reload is not misclassified as stale account data");
const reloadGuestValue = JSON.stringify({ completed: ["guest-after-clean-signout"] });
signedOutReload.storage.setItem(PROGRESS_KEY, reloadGuestValue);
assert.ok(signedOutReload.storage.getItem("__limitless.cloud-sync.guest.v1"),
  "signed-out edits after a reload are captured as guest progress");

/* Failure to remove the guest snapshot must retain the in-memory and durable snapshot. */
const guestCleanupRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["keep-this-guest-snapshot"] }),
  is_deleted: false,
}];
const guestCleanup = await boot({
  "__limitless.cloud-sync.guest.v1": JSON.stringify(guestCleanupRows),
}, [], {
  failRemoveKeys: ["__limitless.cloud-sync.guest.v1"],
});
assert.equal(await guestCleanup.window.LimitlessCloudSync.resolveGuestProgress(false), false,
  "guest cleanup reports failure when the durable snapshot cannot be removed");
assert.equal(guestCleanup.storage.getItem("__limitless.cloud-sync.guest.v1"), JSON.stringify(guestCleanupRows),
  "failed guest cleanup leaves the durable guest snapshot intact");

/* Snapshot reads must fail closed before the guest-import marker is committed. */
const guestImportSnapshotReadFailure = await boot({
  [GUEST_KEY]: JSON.stringify([{
    storage_key: PROGRESS_KEY,
    value_text: JSON.stringify({ completed: ["guest-snapshot"] }),
    is_deleted: false,
  }]),
  [PROGRESS_KEY]: JSON.stringify({ completed: ["account-before-import"] }),
}, [], { disableGuestConfirm: true });
guestImportSnapshotReadFailure.storage.failGetKeys.add(PROGRESS_KEY);
assert.equal(await guestImportSnapshotReadFailure.window.LimitlessCloudSync.resolveGuestProgress(true), false,
  "a failed account snapshot read aborts guest import safely");
assert.equal(guestImportSnapshotReadFailure.storage.getItem("__limitless.cloud-sync.guest-import-user"), null,
  "the import marker is not committed when the account snapshot cannot be read");
assert.ok(guestImportSnapshotReadFailure.storage.getItem(GUEST_KEY),
  "the guest snapshot remains durable after a snapshot-read failure");
guestImportSnapshotReadFailure.storage.failGetKeys.delete(PROGRESS_KEY);

/* A failed outbox write rolls back every local guest mutation.
 * Seed a genuinely owned account and matching cloud rows: an unowned local
 * value is guest data and is intentionally captured/cleared during sign-in.
 */
const PROFILE_KEY = "limitless.profile-equipment.v1";
const DELETED_KEY = "limitless.global-activity-goal.v1";
const accountBeforeImport = JSON.stringify({ completed: ["account-before-import"] });
const accountProfileBeforeImport = JSON.stringify({ profile: "account-profile-before-import" });
const accountDeletedKeyBeforeImport = JSON.stringify({ goal: "account-goal-before-import" });
const guestImportOutboxFailure = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [GUEST_KEY]: JSON.stringify([
    {
      storage_key: PROGRESS_KEY,
      value_text: JSON.stringify({ completed: ["guest-replacement"] }),
      is_deleted: false,
    },
    {
      storage_key: PROFILE_KEY,
      value_text: JSON.stringify({ profile: "guest-addition" }),
      is_deleted: false,
    },
    {
      storage_key: DELETED_KEY,
      value_text: null,
      is_deleted: true,
    },
  ]),
  [PROGRESS_KEY]: accountBeforeImport,
  [DELETED_KEY]: accountDeletedKeyBeforeImport,
}, [
  { storage_key: PROGRESS_KEY, value_text: accountBeforeImport, is_deleted: false },
  { storage_key: DELETED_KEY, value_text: accountDeletedKeyBeforeImport, is_deleted: false },
], { disableGuestConfirm: true });
guestImportOutboxFailure.storage.failSetKeys.add(OUTBOX_KEY);
assert.equal(await guestImportOutboxFailure.window.LimitlessCloudSync.resolveGuestProgress(true), false,
  "a failed outbox write aborts guest import");
assert.equal(guestImportOutboxFailure.storage.getItem(PROGRESS_KEY), accountBeforeImport,
  "the replaced account value is restored after outbox persistence fails");
assert.equal(guestImportOutboxFailure.storage.getItem(PROFILE_KEY), null,
  "a newly added guest key is removed again when its outbox cannot be persisted");
assert.equal(guestImportOutboxFailure.storage.getItem(DELETED_KEY), accountDeletedKeyBeforeImport,
  "a guest tombstone restores the previously existing account value on rollback");
assert.ok(guestImportOutboxFailure.storage.getItem(GUEST_KEY),
  "the guest snapshot remains durable after outbox persistence fails");
assert.equal(guestImportOutboxFailure.storage.getItem(OUTBOX_KEY), null,
  "a failed first outbox write does not leave a partial durable outbox");
guestImportOutboxFailure.storage.failSetKeys.delete(OUTBOX_KEY);

/* A user switch while the guest CAS is in flight must not clear the guest snapshot. */
let releaseGuestImportWrite;
const guestImportWriteGate = new Promise((resolve) => { releaseGuestImportWrite = resolve; });
const switchedGuest = await boot({
  [GUEST_KEY]: JSON.stringify([{
    storage_key: PROGRESS_KEY,
    value_text: JSON.stringify({ completed: ["guest-before-account-switch"] }),
    is_deleted: false,
  }]),
}, [], {
  deferFirstUpsert: guestImportWriteGate,
  remoteRowsByUser: { "user-2": [] },
  disableGuestConfirm: true,
});
const guestImportInFlight = switchedGuest.window.LimitlessCloudSync.resolveGuestProgress(true);
await switchedGuest.upsertStarted;
switchedGuest.authEvent("SIGNED_IN", { user: { id: "user-2" } });
releaseGuestImportWrite();
assert.equal(await guestImportInFlight, false,
  "an interrupted guest import does not report completion for the replacement account");
assert.ok(switchedGuest.storage.getItem(GUEST_KEY),
  "the guest snapshot remains available when the target account changes during upload");

/* Failed local application of a guest deletion must always release the storage-write guard. */
const guestImportApplyFailureRows = [{
  storage_key: PROGRESS_KEY,
  value_text: null,
  is_deleted: true,
}];
const guestImportApplyFailure = await boot({
  [GUEST_KEY]: JSON.stringify(guestImportApplyFailureRows),
}, [], { disableGuestConfirm: true });
guestImportApplyFailure.storage.failRemoveKeys.add(PROGRESS_KEY);
assert.equal(await guestImportApplyFailure.window.LimitlessCloudSync.resolveGuestProgress(true), false,
  "a local storage failure leaves the guest import choice retryable");
assert.ok(guestImportApplyFailure.storage.getItem(GUEST_KEY),
  "the guest snapshot remains durable when applying it locally fails");
guestImportApplyFailure.storage.failRemoveKeys.delete(PROGRESS_KEY);
const writeAfterGuestFailure = JSON.stringify({ completed: ["writes-still-queued-after-guest-error"] });
guestImportApplyFailure.storage.setItem(PROGRESS_KEY, writeAfterGuestFailure);
const afterGuestFailureOutbox = JSON.parse(guestImportApplyFailure.storage.getItem(OUTBOX_KEY));
assert.equal(afterGuestFailureOutbox[0]?.value_text, writeAfterGuestFailure,
  "the storage wrapper resumes queuing writes after the failed guest import");

/* A reload while signed out must not delete records left behind by failed cleanup. */
const reloadAfterFailedSignout = await boot(signoutQuotaFailure.storage.dump(), [], {
  signedOut: true,
  allowSyncError: true,
});
reloadAfterFailedSignout.authEvent("SIGNED_OUT", null);
assert.equal(reloadAfterFailedSignout.storage.getItem(PROGRESS_KEY), signoutValue,
  "a signed-out reload retains account-owned local records when the owner marker remains");
assert.equal(reloadAfterFailedSignout.storage.getItem("limitless.cloud-sync.owner"), USER_ID,
  "the previous owner marker remains available for safe recovery");

/* A direct account switch must not replace the old account's pending queue on failure. */
const switchQuotaFailure = await boot({}, []);
const switchValue = JSON.stringify({ completed: ["account-must-survive-switch-quota-failure"] });
switchQuotaFailure.storage.setItem(PROGRESS_KEY, switchValue);
switchQuotaFailure.storage.failSetKeys.add(OUTBOX_KEY);
switchQuotaFailure.authEvent("SIGNED_IN", { user: { id: "user-2" } });
await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
assert.equal(switchQuotaFailure.storage.getItem(PROGRESS_KEY), switchValue,
  "failed old-account outbox persistence prevents account-switch cleanup");
assert.equal(switchQuotaFailure.storage.getItem("limitless.cloud-sync.owner"), USER_ID,
  "failed account switch leaves the previous account ownership marker intact");


// Account A → B → A must always hydrate each account's own cloud snapshot.
const accountAValue = JSON.stringify({ completed: ["account-a-progress"] });
const accountBValue = JSON.stringify({ completed: ["account-b-progress"] });
const accountARows = [{ storage_key: PROGRESS_KEY, value_text: accountAValue, is_deleted: false }];
const accountBRows = [{ storage_key: PROGRESS_KEY, value_text: accountBValue, is_deleted: false }];
const roundTripAccounts = await boot(
  {},
  accountARows,
  {
    userId: "account-a",
    remoteRowsByUser: { "account-a": accountARows, "account-b": accountBRows },
  }
);
assert.equal(roundTripAccounts.storage.getItem(PROGRESS_KEY), accountAValue,
  "account A starts with its own cloud progress");
roundTripAccounts.authEvent("SIGNED_OUT", null);
roundTripAccounts.authEvent("SIGNED_IN", { user: { id: "account-b" } });
for (let attempt = 0; attempt < 30 && !roundTripAccounts.window.LimitlessCloudSync.isReady(); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(roundTripAccounts.storage.getItem(PROGRESS_KEY), accountBValue,
  "account B receives only its own cloud progress");
roundTripAccounts.authEvent("SIGNED_OUT", null);
roundTripAccounts.authEvent("SIGNED_IN", { user: { id: "account-a" } });
for (let attempt = 0; attempt < 30 && !roundTripAccounts.window.LimitlessCloudSync.isReady(); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(roundTripAccounts.storage.getItem(PROGRESS_KEY), accountAValue,
  "returning to account A restores A's original cloud progress, not B's");
assert.equal(accountARows[0].value_text, accountAValue,
  "account B's transition never mutates account A's remote record");
assert.equal(accountBRows[0].value_text, accountBValue,
  "account A's return never mutates account B's remote record");

// Tombstones must round-trip as deletions, not as empty or stale progress.
const deletedRemoteRows = [{
  storage_key: PROGRESS_KEY,
  value_text: null,
  is_deleted: true,
}];
const tombstoneHydration = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: JSON.stringify({ completed: ["stale-local-copy"] }),
}, deletedRemoteRows);
assert.equal(tombstoneHydration.storage.getItem(PROGRESS_KEY), JSON.stringify({ completed: ["stale-local-copy"] }),
  "a same-account local value without a durable outbox is preserved against a cloud tombstone");
const tombstoneConflict = tombstoneHydration.window.LimitlessCloudSync.getConflicts()
  .find(conflict => conflict.storage_key === PROGRESS_KEY);
assert.equal(tombstoneConflict?.local_is_deleted, false,
  "the local value remains available as one side of the tombstone conflict");
assert.equal(tombstoneConflict?.remote_is_deleted, true,
  "the cloud tombstone is preserved as the other side of the conflict");
assert.equal(tombstoneHydration.upserts.flat().length, 0,
  "hydrating a tombstone conflict does not echo it back as a new local write");

const cleanTombstoneHydration = await boot({
  "limitless.cloud-sync.owner": USER_ID,
}, deletedRemoteRows);
assert.equal(cleanTombstoneHydration.storage.getItem(PROGRESS_KEY), null,
  "a cloud tombstone removes the local key when there is no competing local value");
assert.equal(cleanTombstoneHydration.window.LimitlessCloudSync.getConflicts().length, 0,
  "a tombstone without local divergence does not create a false conflict");

const tombstoneWriteRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["cloud-before-delete"] }),
  is_deleted: false,
}];
const tombstoneWrite = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: tombstoneWriteRows[0].value_text,
}, tombstoneWriteRows);
tombstoneWrite.storage.removeItem(PROGRESS_KEY);
await tombstoneWrite.window.LimitlessCloudSync.flush();
assert.equal(tombstoneWriteRows[0].is_deleted, true,
  "a local deletion is persisted as a cloud tombstone");
assert.equal(tombstoneWriteRows[0].value_text, null,
  "a cloud tombstone does not retain the deleted payload");

// Legacy Probability migration roots remain opaque, recoverable registered records.
const legacyV1 = JSON.stringify({ completed: ["legacy-v1"], migration: "preserve-v1" });
const legacyV2 = JSON.stringify({ completed: ["legacy-v2"], migration: "preserve-v2" });
const legacyRows = [
  { storage_key: "hc3-progress-v1", value_text: legacyV1, is_deleted: false },
  { storage_key: "hc3-progress-v2", value_text: legacyV2, is_deleted: false },
];
const legacyHydration = await boot({
  "limitless.cloud-sync.owner": USER_ID,
}, legacyRows);
assert.equal(legacyHydration.storage.getItem("hc3-progress-v1"), legacyV1,
  "legacy v1 migration data hydrates without adapter-side transformation");
assert.equal(legacyHydration.storage.getItem("hc3-progress-v2"), legacyV2,
  "legacy v2 migration data hydrates without adapter-side transformation");

// A browser may throw while exposing the localStorage property itself
// (for example, in a restricted or sandboxed browsing context). Cloud sync
// must fail closed without preventing the rest of the application from loading.
{
  const events = [];
  const window = {
    limitlessSupabase: {},
    addEventListener(type) { events.push(type); },
    dispatchEvent() { return true; },
  };
  Object.defineProperty(window, "localStorage", {
    get() { throw Object.assign(new Error("storage access denied"), { name: "SecurityError" }); },
  });
  const context = {
    window,
    Storage: class StorageMock {},
    console: { warn() {}, error() {} },
    Promise, Map, JSON, setTimeout, clearTimeout,
  };
  assert.doesNotThrow(() => vm.runInNewContext(source, context, { filename: "cloud-sync-storage-denied.js" }),
    "storage access denial must not crash page initialization");
  assert.equal(window.LimitlessCloudSync, undefined,
    "cloud sync remains disabled when browser storage cannot be accessed");
  assert.deepEqual(events, [],
    "the disabled adapter must not register listeners or partially initialize");
}


/* A local edit made during hydration has no safe revision baseline. */
let releaseHydrationRead;
const hydrationReadGate = new Promise((resolve) => { releaseHydrationRead = resolve; });
const hydrationCloud = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["hydration-cloud-value"] }),
  is_deleted: false,
  revision: 6,
}];
const hydrationRace = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: hydrationCloud[0].value_text,
}, hydrationCloud, { deferSelect: hydrationReadGate, allowSyncError: true });
assert.equal(hydrationRace.window.LimitlessCloudSync.isReady(), false,
  "the first adapter is still hydrating when the local edit occurs");
const hydrationLocalValue = JSON.stringify({ completed: ["hydration-local-edit"] });
hydrationRace.storage.setItem(PROGRESS_KEY, hydrationLocalValue);
const hydrationOutbox = JSON.parse(hydrationRace.storage.getItem(OUTBOX_KEY));
assert.equal(Object.prototype.hasOwnProperty.call(hydrationOutbox[0], "base_revision"), false,
  "the adapter does not persist a guessed revision for an edit made during hydration");
const hydrationReload = await boot(hydrationRace.storage.dump(), hydrationCloud);
assert.equal(hydrationReload.window.LimitlessCloudSync.getStatus(), "conflict",
  "a reload cannot silently rebase a hydration-time edit onto the latest remote revision");
assert.equal(hydrationReload.storage.getItem(PROGRESS_KEY), hydrationLocalValue,
  "the local hydration-time edit remains available for explicit resolution");
assert.equal(hydrationReload.window.LimitlessCloudSync.getConflicts()[0].remote_value_text, hydrationCloud[0].value_text,
  "the corresponding cloud snapshot is preserved in conflict metadata");
releaseHydrationRead();

/* Outbox quota failure pauses upload; a reload recovers a local/cloud mismatch. */
const quotaCloud = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["quota-cloud-before"] }),
  is_deleted: false,
  revision: 1,
}];
const quotaLocalValue = JSON.stringify({ completed: ["quota-local-unsynced"] });
const quotaWrite = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: quotaCloud[0].value_text,
}, quotaCloud, { failSetKeys: [OUTBOX_KEY] });
quotaWrite.storage.setItem(PROGRESS_KEY, quotaLocalValue);
await quotaWrite.window.LimitlessCloudSync.flush();
assert.equal(quotaCloud[0].value_text, JSON.stringify({ completed: ["quota-cloud-before"] }),
  "a write is not uploaded unless its durable outbox can be saved");
assert.equal(quotaWrite.upserts.length, 0,
  "the adapter pauses network writes when outbox persistence fails");
assert.equal(quotaWrite.storage.getItem(PROGRESS_KEY), quotaLocalValue,
  "the local value remains saved while outbox storage is unavailable");
const quotaReload = await boot(quotaWrite.storage.dump(), quotaCloud);
assert.equal(quotaReload.window.LimitlessCloudSync.getStatus(), "conflict",
  "a reload detects a same-account local value that differs from cloud without an outbox");
assert.equal(quotaReload.storage.getItem(PROGRESS_KEY), quotaLocalValue,
  "reload recovery preserves the local value instead of silently hydrating over it");
assert.equal(quotaReload.window.LimitlessCloudSync.getConflicts()[0].remote_value_text, quotaCloud[0].value_text,
  "the recovered conflict retains the remote version");
assert.equal(await quotaReload.window.LimitlessCloudSync.resolveConflict(PROGRESS_KEY, "local"), true,
  "the user can explicitly recover the local version after quota is available");
assert.equal(quotaCloud[0].value_text, quotaLocalValue,
  "explicit recovery commits against the current remote revision");

/* Two-device offline-vs-online race: stale outbox replay must never overwrite B. */
const deviceCloud = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["shared-before-offline"] }),
  is_deleted: false,
  revision: 1,
}];
const deviceAValue = JSON.stringify({ completed: ["device-a-offline"] });
const deviceBValue = JSON.stringify({ completed: ["device-b-online"] });
const deviceA = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: deviceCloud[0].value_text,
}, deviceCloud, { failures: 1 });
deviceA.storage.setItem(PROGRESS_KEY, deviceAValue);
await deviceA.window.LimitlessCloudSync.flush();
assert.ok(deviceA.storage.getItem(OUTBOX_KEY), "device A retains its offline write durably");
const deviceB = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: deviceCloud[0].value_text,
}, deviceCloud);
deviceB.storage.setItem(PROGRESS_KEY, deviceBValue);
await deviceB.window.LimitlessCloudSync.flush();
assert.equal(deviceCloud[0].value_text, deviceBValue, "device B commits against revision 1");
assert.equal(deviceCloud[0].revision, 2, "the successful write advances the server revision");
deviceA.fireWindowEvent("online");
await deviceA.window.LimitlessCloudSync.flush();
assert.equal(deviceCloud[0].value_text, deviceBValue,
  "device A's stale replay cannot overwrite device B's newer cloud value");
assert.equal(deviceA.storage.getItem(PROGRESS_KEY), deviceAValue,
  "device A's local version remains available after a conflict");
assert.equal(deviceA.window.LimitlessCloudSync.getStatus(), "conflict",
  "the adapter surfaces a cross-device conflict instead of reporting success");
assert.equal(deviceA.window.LimitlessCloudSync.getConflicts()[0].remote_value_text, deviceBValue,
  "the conflict retains the remote version alongside the local outbox version");
assert.ok(JSON.parse(deviceA.storage.getItem(OUTBOX_KEY))[0].conflict,
  "the conflict metadata is durable across reloads");
deviceA.storage.failSetKeys.add(PROGRESS_KEY);
await assert.rejects(deviceA.window.LimitlessCloudSync.resolveConflict(PROGRESS_KEY, "cloud"),
  "a local storage failure must not silently discard the unresolved conflict");
assert.equal(deviceA.window.LimitlessCloudSync.getConflicts().length, 1,
  "failed cloud-choice persistence leaves the conflict available");
deviceA.storage.failSetKeys.delete(PROGRESS_KEY);
deviceA.storage.failSetKeys.add(OUTBOX_KEY);
assert.equal(await deviceA.window.LimitlessCloudSync.resolveConflict(PROGRESS_KEY, "local"), false,
  "a failed outbox update must reject the local resolution");
assert.equal(deviceA.window.LimitlessCloudSync.getConflicts().length, 1,
  "failed local-choice persistence restores the in-memory conflict");
deviceA.storage.failSetKeys.delete(OUTBOX_KEY);
assert.equal(await deviceA.window.LimitlessCloudSync.resolveConflict(PROGRESS_KEY, "local"), true,
  "the user can explicitly choose the local version");
assert.equal(deviceCloud[0].value_text, deviceAValue,
  "explicit local resolution retries against the current remote revision");
assert.equal(deviceCloud[0].revision, 3, "explicit conflict resolution advances the revision");
assert.equal(deviceA.storage.getItem(OUTBOX_KEY), null,
  "the outbox clears only after the explicit replacement commits");

/* A newer same-tab write during an accepted CAS inherits the committed revision. */
let releaseAcceptedWrite;
const acceptedWriteGate = new Promise((resolve) => { releaseAcceptedWrite = resolve; });
const inFlightCloud = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["inflight-before"] }),
  is_deleted: false,
  revision: 1,
}];
const inFlightA = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: inFlightCloud[0].value_text,
}, inFlightCloud, { deferFirstUpsert: acceptedWriteGate });
const firstLocalValue = JSON.stringify({ completed: ["first-local-write"] });
const secondLocalValue = JSON.stringify({ completed: ["second-local-write"] });
inFlightA.storage.setItem(PROGRESS_KEY, firstLocalValue);
const firstLocalRequest = inFlightA.window.LimitlessCloudSync.flush();
await inFlightA.upsertStarted;
inFlightA.storage.setItem(PROGRESS_KEY, secondLocalValue);
releaseAcceptedWrite();
await firstLocalRequest;
assert.equal(inFlightCloud[0].value_text, firstLocalValue,
  "the first in-flight write commits its original payload");
assert.equal(JSON.parse(inFlightA.storage.getItem(OUTBOX_KEY))[0].base_revision, 2,
  "the newer queued write advances to the revision committed by its predecessor");
assert.equal(inFlightA.window.LimitlessCloudSync.getStatus(), "syncing",
  "the adapter does not report synced while a newer same-key write remains queued");
await inFlightA.window.LimitlessCloudSync.flush();
assert.equal(inFlightCloud[0].value_text, secondLocalValue,
  "the newer same-tab write commits against the predecessor's new revision");
assert.equal(inFlightCloud[0].revision, 3, "both causally ordered writes advance revisions");
assert.equal(inFlightA.storage.getItem(OUTBOX_KEY), null,
  "the outbox clears after both ordered writes commit");

/* If the in-flight CAS loses, its conflict attaches to the newest local value. */
let releaseLosingWrite;
const losingWriteGate = new Promise((resolve) => { releaseLosingWrite = resolve; });
const losingCloud = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["losing-before"] }),
  is_deleted: false,
  revision: 5,
}];
const losingA = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: losingCloud[0].value_text,
}, losingCloud, { deferFirstUpsert: losingWriteGate });
const losingFirstValue = JSON.stringify({ completed: ["losing-first-local"] });
const losingLatestValue = JSON.stringify({ completed: ["losing-latest-local"] });
losingA.storage.setItem(PROGRESS_KEY, losingFirstValue);
const losingRequest = losingA.window.LimitlessCloudSync.flush();
await losingA.upsertStarted;
losingA.storage.setItem(PROGRESS_KEY, losingLatestValue);
const winningB = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: losingCloud[0].value_text,
}, losingCloud);
const winningValue = JSON.stringify({ completed: ["winning-device-b"] });
winningB.storage.setItem(PROGRESS_KEY, winningValue);
await winningB.window.LimitlessCloudSync.flush();
releaseLosingWrite();
await losingRequest;
assert.equal(losingCloud[0].value_text, winningValue,
  "the newer remote write wins the compare-and-set race");
assert.equal(losingA.window.LimitlessCloudSync.getConflicts()[0].local_value_text, losingLatestValue,
  "the conflict retains the latest local value, not the superseded in-flight payload");
assert.equal(losingA.storage.getItem(PROGRESS_KEY), losingLatestValue,
  "the latest local value remains active for explicit resolution");

/* Simultaneous same-key requests are serialized by the server revision check. */
let releaseConcurrentWrite;
const concurrentGate = new Promise((resolve) => { releaseConcurrentWrite = resolve; });
const concurrentCloud = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["concurrent-before"] }),
  is_deleted: false,
  revision: 10,
}];
const concurrentA = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: concurrentCloud[0].value_text,
}, concurrentCloud, { deferFirstUpsert: concurrentGate });
const concurrentB = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: concurrentCloud[0].value_text,
}, concurrentCloud);
const concurrentAValue = JSON.stringify({ completed: ["concurrent-device-a"] });
const concurrentBValue = JSON.stringify({ completed: ["concurrent-device-b"] });
concurrentA.storage.setItem(PROGRESS_KEY, concurrentAValue);
const concurrentARequest = concurrentA.window.LimitlessCloudSync.flush();
await concurrentA.upsertStarted;
concurrentB.storage.setItem(PROGRESS_KEY, concurrentBValue);
await concurrentB.window.LimitlessCloudSync.flush();
releaseConcurrentWrite();
await concurrentARequest;
assert.equal(concurrentCloud[0].value_text, concurrentBValue,
  "the request that reaches the server with a stale revision cannot replace the winner");
assert.equal(concurrentCloud[0].revision, 11,
  "only one of the two competing updates advances the row revision");
assert.equal(concurrentA.window.LimitlessCloudSync.getStatus(), "conflict",
  "the losing in-flight write is retained as a conflict");

/* A stale cloud-choice click cannot discard a newer same-tab edit. */
let releaseCloudChoiceRead;
let notifyCloudChoiceRead;
const cloudChoiceGate = new Promise((resolve) => { releaseCloudChoiceRead = resolve; });
const cloudChoiceStarted = new Promise((resolve) => { notifyCloudChoiceRead = resolve; });
const cloudChoiceOptions = {
  failures: 1,
  deferResolutionRead: { active: false, promise: cloudChoiceGate },
  onResolutionRead: () => notifyCloudChoiceRead(),
};
const cloudChoiceCloud = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["cloud-choice-before"] }),
  is_deleted: false,
  revision: 2,
}];
const cloudChoiceA = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: cloudChoiceCloud[0].value_text,
}, cloudChoiceCloud, cloudChoiceOptions);
const cloudChoiceLocal = JSON.stringify({ completed: ["cloud-choice-local-conflict"] });
cloudChoiceA.storage.setItem(PROGRESS_KEY, cloudChoiceLocal);
await cloudChoiceA.window.LimitlessCloudSync.flush();
const cloudChoiceB = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: cloudChoiceCloud[0].value_text,
}, cloudChoiceCloud);
const cloudChoiceRemote = JSON.stringify({ completed: ["cloud-choice-newer-remote"] });
cloudChoiceB.storage.setItem(PROGRESS_KEY, cloudChoiceRemote);
await cloudChoiceB.window.LimitlessCloudSync.flush();
cloudChoiceA.fireWindowEvent("online");
await cloudChoiceA.window.LimitlessCloudSync.flush();
assert.equal(cloudChoiceA.window.LimitlessCloudSync.getStatus(), "conflict",
  "the offline device first enters conflict state");
cloudChoiceOptions.deferResolutionRead.active = true;
const staleCloudChoice = cloudChoiceA.window.LimitlessCloudSync.resolveConflict(PROGRESS_KEY, "cloud");
await cloudChoiceStarted;
const latestLocalAfterClick = JSON.stringify({ completed: ["new-local-edit-during-resolution"] });
cloudChoiceA.storage.setItem(PROGRESS_KEY, latestLocalAfterClick);
releaseCloudChoiceRead();
assert.equal(await staleCloudChoice, false,
  "a cloud-choice request is cancelled when the local pending row changes during its read");
assert.equal(cloudChoiceA.storage.getItem(PROGRESS_KEY), latestLocalAfterClick,
  "the newer local edit is not replaced by a stale cloud-choice action");
assert.equal(cloudChoiceA.window.LimitlessCloudSync.getConflicts()[0].local_value_text, latestLocalAfterClick,
  "the updated local value remains attached to the conflict");

/* A stale tombstone cannot delete a newer record created by another device. */
const tombstoneCloud = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["before-delete"] }),
  is_deleted: false,
  revision: 4,
}];
const tombstoneA = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: tombstoneCloud[0].value_text,
}, tombstoneCloud, { failures: 1 });
tombstoneA.storage.removeItem(PROGRESS_KEY);
await tombstoneA.window.LimitlessCloudSync.flush();
const tombstoneB = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: tombstoneCloud[0].value_text,
}, tombstoneCloud);
const tombstoneBValue = JSON.stringify({ completed: ["newer-device-b"] });
tombstoneB.storage.setItem(PROGRESS_KEY, tombstoneBValue);
await tombstoneB.window.LimitlessCloudSync.flush();
tombstoneA.fireWindowEvent("online");
await tombstoneA.window.LimitlessCloudSync.flush();
assert.equal(tombstoneCloud[0].is_deleted, false,
  "a stale offline delete cannot tombstone a newer remote update");
assert.equal(tombstoneCloud[0].value_text, tombstoneBValue,
  "the newer remote payload survives the stale delete");
assert.equal(tombstoneA.window.LimitlessCloudSync.getConflicts()[0].local_is_deleted, true,
  "the user's local delete remains available as an explicit conflict choice");

/* Concurrent first writes to an absent key: only one null-revision insert wins. */
const emptyCloud = [];
const createA = await boot({ "limitless.cloud-sync.owner": USER_ID }, emptyCloud);
const createB = await boot({ "limitless.cloud-sync.owner": USER_ID }, emptyCloud);
const createAValue = JSON.stringify({ owner: "first-device" });
const createBValue = JSON.stringify({ owner: "second-device" });
createA.storage.setItem(PROGRESS_KEY, createAValue);
createB.storage.setItem(PROGRESS_KEY, createBValue);
await createA.window.LimitlessCloudSync.flush();
await createB.window.LimitlessCloudSync.flush();
assert.equal(emptyCloud.length, 1, "concurrent first writes create only one row");
assert.equal(emptyCloud[0].revision, 1, "the winning initial insert starts at revision 1");
assert.equal(createB.window.LimitlessCloudSync.getStatus(), "conflict",
  "the losing concurrent insert becomes an explicit conflict");

/* A sibling tab may win the same CAS for an identical shared localStorage value. */
const duplicateTabCloud = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["before-same-tab-echo"] }),
  is_deleted: false,
  revision: 4,
}];
const duplicateTab = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: duplicateTabCloud[0].value_text,
}, duplicateTabCloud);
const duplicateTabValue = JSON.stringify({ completed: ["shared-tab-value"] });
duplicateTab.storage.setItem(PROGRESS_KEY, duplicateTabValue);
// Model the other same-account tab committing first against revision four.
duplicateTabCloud[0].value_text = duplicateTabValue;
duplicateTabCloud[0].revision = 5;
await duplicateTab.window.LimitlessCloudSync.flush();
assert.equal(duplicateTab.window.LimitlessCloudSync.getStatus(), "synced",
  "an identical value already committed by a sibling tab is treated as idempotent success");
assert.equal(duplicateTab.storage.getItem(OUTBOX_KEY), null,
  "the duplicate same-tab outbox is cleared only after the matching cloud value is confirmed");

/* Pre-CAS outboxes have no trustworthy base revision and must never be replayed. */
const legacyCasOutboxValue = JSON.stringify({ completed: ["legacy-offline-value"] });
const legacyRemoteValue = JSON.stringify({ completed: ["newer-cloud-value"] });
const legacyCasOutbox = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: legacyCasOutboxValue,
  [OUTBOX_KEY]: JSON.stringify([{
    storage_key: PROGRESS_KEY,
    value_text: legacyCasOutboxValue,
    is_deleted: false,
  }]),
}, [{
  storage_key: PROGRESS_KEY,
  value_text: legacyRemoteValue,
  is_deleted: false,
  revision: 7,
}]);
assert.equal(legacyCasOutbox.window.LimitlessCloudSync.getStatus(), "conflict",
  "legacy outboxes fail closed instead of guessing their base revision");
assert.equal(legacyCasOutbox.remoteRows[0].value_text, legacyRemoteValue,
  "a legacy outbox cannot overwrite the remote value");
assert.equal(legacyCasOutbox.storage.getItem(PROGRESS_KEY), legacyCasOutboxValue,
  "the legacy local value is retained for explicit recovery");
assert.equal(legacyCasOutbox.upserts.length, 0,
  "no CAS call is attempted for an outbox with an unknown base revision");
legacyCasOutbox.remoteRows[0].value_text = JSON.stringify({ completed: ["latest-cloud-value"] });
legacyCasOutbox.remoteRows[0].revision = 8;
assert.equal(await legacyCasOutbox.window.LimitlessCloudSync.resolveConflict(PROGRESS_KEY, "cloud"), true,
  "the user can explicitly discard the legacy local version in favor of cloud");
assert.equal(legacyCasOutbox.storage.getItem(PROGRESS_KEY), JSON.stringify({ completed: ["latest-cloud-value"] }),
  "cloud resolution restores the current remote value locally");
assert.equal(legacyCasOutbox.storage.getItem(OUTBOX_KEY), null,
  "cloud resolution clears only the resolved local outbox record");

/* A restored database may reuse an integer revision; its rotated generation must still fence an old outbox. */
const priorGeneration = "00000000-0000-4000-8000-000000000009";
const rotatedGeneration = "00000000-0000-4000-8000-000000000010";
const staleGenerationValue = JSON.stringify({ completed: ["pre-restore-offline-value"] });
const restoredCloudValue = JSON.stringify({ completed: ["restored-database-value"] });
const staleGenerationOutbox = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: staleGenerationValue,
  [OUTBOX_KEY]: JSON.stringify([{
    storage_key: PROGRESS_KEY,
    value_text: staleGenerationValue,
    is_deleted: false,
    base_revision: 7,
    generation: priorGeneration,
  }]),
}, [{
  storage_key: PROGRESS_KEY,
  value_text: restoredCloudValue,
  is_deleted: false,
  revision: 7,
}], { generation: rotatedGeneration });
assert.equal(staleGenerationOutbox.window.LimitlessCloudSync.getStatus(), "conflict",
  "a prior-generation outbox is rejected even when the restored integer revision matches");
assert.equal(staleGenerationOutbox.remoteRows[0].value_text, restoredCloudValue,
  "the prior-generation outbox cannot overwrite restored cloud data");
assert.equal(staleGenerationOutbox.upserts.length, 0,
  "generation mismatch is detected before issuing a CAS write");
assert.equal(
  JSON.parse(staleGenerationOutbox.storage.getItem(OUTBOX_KEY))[0].conflict.remote_revision,
  7,
  "restore-generation conflict captures the restored row's current integer revision"
);
assert.equal(await staleGenerationOutbox.window.LimitlessCloudSync.resolveConflict(PROGRESS_KEY, "local"), true,
  "the user can explicitly choose the old local value after reviewing the restore conflict");
assert.equal(staleGenerationOutbox.remoteRows[0].value_text, staleGenerationValue,
  "an explicit local choice writes against the rotated generation and restored revision");
assert.equal(staleGenerationOutbox.remoteRows[0].revision, 8,
  "the explicit post-restore choice advances from the restored revision");
assert.equal(staleGenerationOutbox.storage.getItem(OUTBOX_KEY), null,
  "the stale outbox is cleared only after the explicit post-restore choice commits");

/* Missing RPC / unapplied migration is fail-closed: no direct upsert fallback. */
const missingMigration = await boot({
  "limitless.cloud-sync.owner": USER_ID,
}, [], { rpcUnavailable: true });
missingMigration.storage.setItem(PROGRESS_KEY, offlineLocalValue);
await missingMigration.window.LimitlessCloudSync.flush();
assert.ok(missingMigration.storage.getItem(OUTBOX_KEY),
  "a missing server migration leaves the local outbox intact");
assert.equal(missingMigration.remoteRows.length, 0,
  "the client does not fall back to an unconditional table write");
assert.equal(missingMigration.window.LimitlessCloudSync.getStatus(), "error",
  "the unavailable compare-and-set RPC is visible as a sync error");

/* Account hydration must page past the PostgREST response cap. */
const manyRemoteNotes = Array.from({ length: 1105 }, (_, index) => ({
  storage_key: `limitless.competition.codeforces-note.v1.problem-${String(index).padStart(4, "0")}`,
  value_text: `note-${index}`,
  is_deleted: false,
  revision: 1,
}));
const pagedHydration = await boot({ "limitless.cloud-sync.owner": USER_ID }, manyRemoteNotes);
assert.equal(
  pagedHydration.storage.getItem("limitless.competition.codeforces-note.v1.problem-1104"),
  "note-1104",
  "hydration reads later pages instead of silently omitting notes beyond the first API response window"
);
assert.equal(pagedHydration.window.LimitlessCloudSync.getStatus(), "synced",
  "a fully paged account snapshot completes normal hydration");

/* A malformed or unordered server page must never be partially hydrated. */
const malformedPage = await boot({ "limitless.cloud-sync.owner": USER_ID }, manyRemoteNotes, {
  allowSyncError: true,
  transformPage(page) {
    page[1] = { ...page[1], storage_key: page[0].storage_key };
    return page;
  },
});
assert.equal(malformedPage.storage.getItem(manyRemoteNotes[0].storage_key), null,
  "an unordered page is rejected before any partial remote snapshot is applied");
assert.equal(malformedPage.window.LimitlessCloudSync.getStatus(), "error",
  "malformed pagination is surfaced as a sync error instead of a false successful hydration");

console.log("Supabase cloud-sync: revision CAS, offline recovery, account isolation, explicit conflict resolution, tombstones, legacy outbox rejection and quota-failure guards passed.");

