// アプリ本体だけをキャッシュする(写真や記録は IndexedDB、天気は常に通信)
const CACHE = 'closet-v10';
// インストール時に保存するのは、初めの画面に要るものだけ(index.html の script とそろえる)
const ASSETS = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'icon.svg', 'icon-192.png',
  'js/lazy.js', 'js/catalog.js', 'js/recommend.js', 'js/figure.js', 'js/collage.js', 'js/db.js', 'js/data-rules.js', 'js/spec3d.js', 'js/store3d.js', 'js/pic.js',
  'js/ai-policy.js', 'js/ai-cache.js', 'js/ai.js', 'js/weather.js',
  'js/state.js', 'js/ui.js', 'js/item.js', 'js/log.js', 'js/propose.js', 'js/ai-run.js', 'js/stage.js', 'js/make-ui.js',
  'js/today.js', 'js/form.js', 'js/intake.js', 'js/closet.js', 'js/settings.js', 'js/owner.js', 'js/backup.js',
  'js/app.js'];
// 3DとAIの大きな部品は、使ったときに下の fetch で保存する。版を上げても、保存ずみのものは引き継ぐ(圏外のときだけ使う)
const HEAVY = ['js/closet3d.js', 'js/ai-worker.js', 'js/ai-core.js', 'js/ai-map.js', 'data/labels.js',
  'vendor/transformers/transformers.iife.js', 'vendor/transformers/ort-wasm-simd-threaded.asyncify.mjs', 'vendor/transformers/ort-wasm-simd-threaded.asyncify.wasm'];

async function takeOver() {
  const old = (await caches.keys()).filter((k) => k.startsWith('closet-') && k !== CACHE);
  const now = await caches.open(CACHE);
  for (const k of old) {
    const from = await caches.open(k);
    for (const u of HEAVY) {
      try {
        const res = (await now.match(u)) ? null : await from.match(u);
        if (res) await now.put(u, res);
      } catch {} // 容量不足などで引き継げなくても、次に使うときに保存する
    }
    await caches.delete(k);
  }
}

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(takeOver().then(() => self.clients.claim()));
});
// 画面が出たあとに app.js から届く、圏外でも使う部品の保存の依頼
self.addEventListener('message', (e) => {
  if (e.data?.type !== 'cache') return;
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(e.data.urls.map(async (u) => {
    try { if (!(await c.match(u))) await c.add(u); } catch {}
  }))));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/api/')) return;
  // 更新がすぐ届くように通信を優先し、圏外のときだけキャッシュを使う
  e.respondWith(fetch(e.request).then((res) => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {})); }
    return res;
  }).catch(() => caches.match(e.request)));
});
