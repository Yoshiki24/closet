// db.js の版の移行・接続の開き直し・読み直してからの書き込みのテスト
// 使う範囲だけをまねた仮の IndexedDB で動かす(本物のブラウザの動作は確かめられない)
const { test } = require('node:test');
const assert = require('node:assert/strict');
const loadBrowser = require('./helpers/load-browser.js');

// disk = { version, stores: { 名前: Map } }
function setup(disk = { version: 0, stores: {} }) {
  const env = { disk, opens: 0, failOpen: 0, last: null };
  const later = (fn) => setImmediate(fn);
  function connect() {
    const db = {
      closed: false,
      close() { db.closed = true; },
      createObjectStore(name) {
        if (disk.stores[name]) throw new Error(`already exists: ${name}`);
        disk.stores[name] = new Map();
        return { createIndex() {} };
      },
      transaction(names) {
        if (db.closed) throw Object.assign(new Error('closed'), { name: 'InvalidStateError' });
        const work = Object.fromEntries([].concat(names).map((n) => [n, new Map(disk.stores[n])]));
        const tx = { error: null };
        let waiting = 0, dead = false;
        const abort = (err) => { if (!dead) { dead = true; tx.error = err; later(() => tx.onabort?.()); } };
        const settle = () => later(() => { if (!waiting && !dead) { dead = true; Object.assign(disk.stores, work); tx.oncomplete?.(); } });
        const request = (get) => {
          const r = {};
          waiting++;
          later(() => {
            waiting--;
            if (dead) return;
            r.result = get();
            try { r.onsuccess?.({ target: r }); } catch (err) { abort(err); }
            settle();
          });
          return r;
        };
        tx.abort = () => abort(null);
        tx.objectStore = (n) => ({
          get: (id) => request(() => work[n].get(id)),
          getAll: () => request(() => [...work[n].values()]),
          put: (row) => request(() => { work[n].set(row.id ?? row.key, row); }),
          delete: (id) => request(() => { work[n].delete(id); }),
        });
        return tx;
      },
    };
    return db;
  }
  globalThis.indexedDB = {
    open(name, version) {
      const req = {};
      env.opens++;
      later(() => {
        if (env.failOpen) { env.failOpen--; req.error = new Error('open failed'); req.onerror(); return; }
        req.result = env.last = connect();
        if (disk.version < version) { const oldVersion = disk.version; req.onupgradeneeded({ oldVersion }); disk.version = version; }
        req.onsuccess();
      });
      return req;
    },
  };
  return { env, DB: loadBrowser('js/db.js').DB };
}
const existing = () => ({ version: 1, stores: { items: new Map([['a', { id: 'a', name: '青' }]]), looks: new Map(), meta: new Map() } });

test('新しい端末では3つの保存先を作り、既存の端末のデータはそのまま読む', async () => {
  const fresh = setup();
  assert.deepEqual(await fresh.DB.all('items'), []);
  assert.deepEqual(Object.keys(fresh.env.disk.stores), ['items', 'looks', 'meta']);
  const old = setup(existing());
  assert.deepEqual(await old.DB.all('items'), [{ id: 'a', name: '青' }]);
});

test('保存先がある状態で版を上げても、作り直そうとしない', async () => {
  const { DB, env } = setup(existing());
  const { open } = indexedDB;
  indexedDB.open = (name, version) => open(name, version + 1); // 次の版に上げたのと同じ状態
  assert.equal((await DB.all('items')).length, 1);
  assert.equal(env.disk.version, 2);
});

test('接続を閉じた・切れた・開けなかったあとは、開き直して使える', async () => {
  const { DB, env } = setup(existing());
  env.failOpen = 1;
  await assert.rejects(DB.all('items'), (err) => err.dbMode === 'readonly');
  assert.equal((await DB.all('items')).length, 1);
  const first = env.last;
  first.onversionchange();
  assert.equal(first.closed, true);
  await DB.put('items', { id: 'b' });
  assert.notEqual(env.last, first);
  first.onclose(); // 古い接続の知らせで、新しい接続を捨てない
  const { opens } = env;
  await DB.all('items');
  assert.equal(env.opens, opens);
  env.last.closed = true; // 知らせなしに切れたとき
  assert.equal((await DB.all('items')).length, 2);
});

test('update: 最新の行に書き、削除ずみの行は書き戻さない', async () => {
  const { DB } = setup(existing());
  await DB.put('items', { id: 'a', name: '編集後' });
  assert.deepEqual(await DB.update('items', 'a', (row) => ({ ...row, analyzed: 1 })), { id: 'a', name: '編集後', analyzed: 1 });
  assert.equal(await DB.update('items', 'a', () => null), null);
  await DB.remove('items', 'a');
  assert.equal(await DB.update('items', 'a', (row) => ({ ...row, analyzed: 1 })), null);
  assert.deepEqual(await DB.all('items'), []);
});

test('merge: 今の服と設定を渡し、途中で失敗したら何も書かない', async () => {
  const { DB } = setup(existing());
  await DB.setMeta('profiles', { him: { adjust: 1 } });
  await assert.rejects(DB.merge(() => ({ items: [{ id: 'x' }], looks: null })), (err) => err.dbMode === 'readwrite');
  assert.equal((await DB.all('items')).length, 1);
  await DB.merge(({ items, profiles }) => {
    assert.equal(items[0].id, 'a');
    assert.deepEqual(profiles, { him: { adjust: 1 } });
    return { items: [{ id: 'x' }], looks: [{ id: 'l' }], meta: [{ key: 'profiles', value: 'new' }] };
  });
  assert.equal((await DB.all('items')).length, 2);
  assert.equal((await DB.all('looks')).length, 1);
  assert.equal(await DB.getMeta('profiles'), 'new');
});
