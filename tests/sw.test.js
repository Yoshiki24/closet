// sw.js の版単位の差し替えと、index.html との一致のテスト。Cache API と通信は仮のもの
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const BASE = 'https://example.test/closet/';
const abs = (u) => new URL(u.url || u, BASE).href;

function load({ old = {}, fail = () => null } = {}) {
  const stores = new Map(Object.entries(old).map(([name, urls]) => [name, new Map(urls.map((u) => [abs(u), `${name}:${u}`]))]));
  const log = [], on = {}, seen = { skipped: false };
  const get = async (req) => {
    log.push([abs(req), req.cache]);
    const bad = fail(abs(req).slice(BASE.length));
    if (bad === 'offline') throw new Error('offline');
    const res = { ok: !bad, status: bad || 200, body: `net:${abs(req).slice(BASE.length)}` };
    res.clone = () => res;
    return res;
  };
  const cacheOf = (map) => ({
    match: async (u) => map.get(abs(u)),
    put: async (u, res) => { map.set(abs(u), res.body); },
    add: async (req) => { map.set(abs(req), (await get(req)).body); },
    addAll: async (list) => { const all = await Promise.all(list.map(get)); if (all.some((r) => !r.ok)) throw new Error('addAll'); list.forEach((req, i) => map.set(abs(req), all[i].body)); },
  });
  const caches = {
    open: async (n) => { if (!stores.has(n)) stores.set(n, new Map()); return cacheOf(stores.get(n)); },
    has: async (n) => stores.has(n),
    keys: async () => [...stores.keys()],
    delete: async (n) => stores.delete(n),
    match: async (u) => [...stores.values()].map((m) => m.get(abs(u))).find(Boolean),
  };
  const self = { location: new URL('sw.js', BASE), clients: { claim: async () => {} }, skipWaiting: () => { seen.skipped = true; }, addEventListener: (type, fn) => { on[type] = fn; } };
  function Request(u, init) { return { url: abs(u), method: 'GET', cache: init?.cache }; }
  const api = new Function('self', 'caches', 'fetch', 'Request', 'location', `${read('sw.js')}\nreturn { CACHE, ASSETS, LATER, HEAVY };`)(self, caches, (req, init) => get({ url: abs(req), cache: init?.cache || req.cache }), Request, self.location);
  const emit = async (type, extra = {}) => {
    const waits = [];
    let answer;
    on[type]({ ...extra, waitUntil: (p) => waits.push(p), respondWith: (p) => { answer = p; } });
    const res = await answer;
    await Promise.all(waits);
    return res;
  };
  return { ...api, stores, log, seen, emit, request: (u, mode) => emit('fetch', { request: { url: abs(u), method: 'GET', mode } }) };
}

test('SW: プリキャッシュは index.html の script と同じ順で、アプリのファイルがすべてある', () => {
  const sw = load();
  const scripts = [...read('index.html').matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(sw.ASSETS.filter((u) => u.endsWith('.js')), scripts);
  for (const u of [...sw.ASSETS, ...sw.LATER]) assert.ok(fs.existsSync(path.join(__dirname, '..', u)), u);
  // 遅延読み込みの部品は、後で保存する分か大きな部品のどちらかに入っている
  for (const [, src] of read('js/lazy.js').matchAll(/src: '([^']+)'/g)) assert.ok([...sw.LATER, ...sw.HEAVY].includes(src), src);
});

test('SW: インストールはHTTPキャッシュを再検証し、使ったことのある大きな部品も取り直す。切り替えは頼まれてから', async () => {
  const sw = load({ old: { 'closet-v10': ['js/closet3d.js', 'js/app.js'] } });
  await sw.emit('install');
  assert.ok(sw.log.length > sw.ASSETS.length);
  assert.ok(sw.log.every(([, mode]) => mode === 'no-cache'));
  const now = sw.stores.get(sw.CACHE);
  assert.equal(now.get(abs('js/closet3d.js')), 'net:js/closet3d.js');
  assert.equal(now.has(abs('js/ai-core.js')), false);
  assert.ok(sw.stores.has('closet-v10'));
  assert.equal(sw.seen.skipped, false);
  await sw.emit('activate');
  assert.deepEqual([...sw.stores.keys()], [sw.CACHE]);
  await sw.emit('message', { data: { type: 'skipWaiting' } });
  assert.equal(sw.seen.skipped, true);
});

test('SW: 途中で取得に失敗したら、新しい版は残さず、古い版をそのままにする', async () => {
  for (const [bad, how] of [['js/app.js', 'offline'], ['js/app.js', 500], ['js/closet3d.js', 'offline'], ['js/closet3d.js', 500]]) {
    const sw = load({ old: { 'closet-v10': ['js/closet3d.js'] }, fail: (u) => (u === bad ? how : null) });
    await assert.rejects(sw.emit('install'));
    assert.deepEqual([...sw.stores.keys()], ['closet-v10']);
  }
});

test('SW: 保存ずみは通信せずに返し、書きかえない。大きな部品だけを初回に保存する', async () => {
  const sw = load();
  await sw.emit('install');
  const now = sw.stores.get(sw.CACHE);
  now.set(abs('js/app.js'), 'この版');
  now.set(abs('./'), 'この版のページ');
  sw.log.length = 0;
  assert.equal(await sw.request('js/app.js'), 'この版');
  assert.equal(await sw.request('./?from=home', 'navigate'), 'この版のページ');
  assert.equal(sw.log.length, 0);
  await sw.request('js/ai-core.js');
  await sw.request('README.md');
  assert.equal(now.get(abs('js/ai-core.js')), 'net:js/ai-core.js');
  assert.equal(now.has(abs('README.md')), false);
});
