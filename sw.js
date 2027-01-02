// アプリ本体だけをキャッシュする(写真や記録は IndexedDB、天気は常に通信)
// 版(CACHE)ごとにまとめて保存し、保存したファイルは書きかえない。アプリのファイルを変えたら、必ず版を上げる
const CACHE = 'closet-v11';
// インストール時に保存するのは、初めの画面に要るものだけ(index.html の script とそろえる)
const ASSETS = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'icon.svg', 'icon-192.png',
  'js/lazy.js', 'js/catalog.js', 'js/recommend.js', 'js/figure.js', 'js/collage.js', 'js/db.js', 'js/data-rules.js', 'js/spec3d.js', 'js/store3d.js', 'js/pic.js',
  'js/ai-policy.js', 'js/ai-cache.js', 'js/ai.js', 'js/weather.js',
  'js/state.js', 'js/ui.js', 'js/item.js', 'js/log.js', 'js/propose.js', 'js/ai-run.js', 'js/stage.js', 'js/make-ui.js',
  'js/today.js', 'js/form.js', 'js/intake.js', 'js/closet.js', 'js/settings.js', 'js/owner.js', 'js/backup.js', 'js/pwa.js',
  'js/app.js'];
// 画面が出たあとで使う部品。新旧が混ざらないように、同じ版としてインストール時に保存する
const LATER = ['js/photo.js', 'js/editor.js', 'js/samples.js', 'icon-512.png'];
// 3DとAIの大きな部品は、使ったときに保存する。版を上げるときは、保存ずみのものを取り直して新しい版に入れる
const HEAVY = ['js/closet3d.js', 'js/make3d.js', 'js/ai-worker.js', 'js/ai-core.js', 'js/ai-map.js', 'data/labels.js',
  'vendor/transformers/transformers.iife.js', 'vendor/transformers/ort-wasm-simd-threaded.asyncify.mjs', 'vendor/transformers/ort-wasm-simd-threaded.asyncify.wasm'];

// ブラウザのHTTPキャッシュをそのまま使わず、配信元に変更がないか確かめる
const fresh = (u) => new Request(u, { cache: 'no-cache' });
const isHeavy = (href) => HEAVY.some((u) => new URL(u, self.location.href).href === href);

// 1つでも取得できなければインストールをやめ、今の版をそのまま使い続ける
async function install() {
  const carried = [];
  for (const u of HEAVY) {
    if (!(await caches.match(u))) continue; // 使ったことがない部品は、使うときに保存する
    const res = await fetch(fresh(u));
    if (res.ok) carried.push([u, res]);
    else if (res.status !== 404) throw new Error(`${u}: ${res.status}`);
  }
  const existed = await caches.has(CACHE);
  try {
    const cache = await caches.open(CACHE);
    await cache.addAll([...ASSETS, ...LATER].map(fresh));
    for (const [u, res] of carried) await cache.put(u, res);
  } catch (err) {
    if (!existed) await caches.delete(CACHE);
    throw err;
  }
}

// 新しい版がそろってから(インストール後に)、古い版を消す
async function dropOld() {
  for (const k of await caches.keys()) if (k.startsWith('closet-') && k !== CACHE) await caches.delete(k);
}

// skipWaiting はしない。開いている画面が古いまま、新しい版のファイルを読まないように、画面から頼まれるまで待つ
self.addEventListener('install', (e) => {
  e.waitUntil(install());
});
self.addEventListener('activate', (e) => {
  e.waitUntil(dropOld().then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => {
  if (e.data?.type === 'skipWaiting') { self.skipWaiting(); return; }
  if (e.data?.type !== 'cache') return;
  // 保存を始める前に読み込まれた大きな部品(初回の表示など)を保存する
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(e.data.urls.filter(isHeavy).map(async (u) => {
    try { if (!(await c.match(u))) await c.add(fresh(u)); } catch {}
  }))));
});

// この版に保存ずみならそれを返し、通信を待たない。なければ通信する
async function respond(e) {
  const page = e.request.mode === 'navigate';
  const key = page ? e.request.url.split(/[?#]/)[0] : e.request;
  const cache = await caches.open(CACHE).catch(() => null);
  const hit = await cache?.match(key, { ignoreVary: true });
  if (hit) return hit;
  const res = await fetch(e.request, { cache: 'no-cache' });
  if (res.ok && cache && isHeavy(e.request.url)) e.waitUntil(cache.put(e.request, res.clone()).catch(() => {}));
  return res;
}
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/api/')) return;
  e.respondWith(respond(e));
});
