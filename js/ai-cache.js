// AIのモデルの保存先(IndexedDB)。Cache API は安全な接続(https・localhost)でしか使えず、
// スマホから http://IPアドレス で開くと使えないため、どの開き方でも使える IndexedDB に保存する
(function (root) {
  const DB_NAME = 'closet-ai-models';
  const STORE = 'files';

  function openDb() {
    return new Promise((resolve, reject) => {
      const q = indexedDB.open(DB_NAME, 1);
      q.onupgradeneeded = () => q.result.createObjectStore(STORE);
      q.onsuccess = () => resolve(q.result);
      q.onerror = () => reject(q.error);
    });
  }

  async function run(mode, fn) {
    const db = await openDb();
    try {
      return await new Promise((resolve, reject) => {
        const t = db.transaction(STORE, mode);
        const r = fn(t.objectStore(STORE));
        t.oncomplete = () => resolve(r?.result);
        t.onerror = () => reject(t.error);
        t.onabort = () => reject(t.error);
      });
    } finally {
      db.close();
    }
  }

  // 保存ずみのファイルを4MBずつ読む。new Response(blob) のまま流し読みすると、
  // 大きいファイルで「network error」になることがある(Chrome で25回中24回。4MBずつなら0回)
  const PART = 4e6;
  function inParts(blob) {
    let at = 0;
    return new ReadableStream({
      async pull(c) {
        if (at >= blob.size) { c.close(); return; }
        const part = new Uint8Array(await blob.slice(at, at + PART).arrayBuffer());
        at += part.length;
        c.enqueue(part);
      },
    }, { highWaterMark: 0 });
  }

  // Transformers.js の env.customCache に渡す(Web の Cache と同じ match / put を持つ)
  const cache = {
    async match(key) {
      let v = await run('readonly', (s) => s.get(String(key)));
      const old = !v && root.AiPolicy.legacyKey(String(key));
      if (old) v = await run('readonly', (s) => s.get(old));
      if (!v) return undefined;
      return new Response(inParts(v.blob), { headers: { 'content-type': v.type || 'application/octet-stream', 'content-length': String(v.blob.size) } });
    },
    async put(key, response) {
      const blob = await response.blob();
      await run('readwrite', (s) => s.put({ blob, type: response.headers.get('content-type') || '' }, String(key)));
    },
  };

  async function keys() {
    if (typeof indexedDB === 'undefined') return [];
    return (await run('readonly', (s) => s.getAllKeys())) || [];
  }

  // mode('light' / 'high')のモデルがそろっているか
  async function status(mode = 'high') {
    if (typeof indexedDB === 'undefined' || typeof WebAssembly === 'undefined') return 'unsupported';
    const list = (await keys()).map(String);
    return root.AiPolicy.requiredFiles(mode).every(([repo, file]) => list.some((k) => root.AiPolicy.isCurrentFile(k, repo, file))) ? 'ready' : 'none';
  }

  // 使わないモードの切り抜きモデルを消して、端末の容量を空ける
  async function prune(mode) {
    const keep = root.AiPolicy.SEG[mode][0];
    const others = Object.values(root.AiPolicy.SEG).map(([repo]) => repo).filter((r) => r !== keep);
    const drop = (await keys()).map(String).filter((k) => others.some((r) => k.includes(r)));
    if (drop.length) await run('readwrite', (s) => { drop.forEach((k) => s.delete(k)); return null; });
  }

  async function sizeMB() {
    let total = 0;
    await run('readonly', (s) => {
      const req = s.openCursor();
      req.onsuccess = () => { const c = req.result; if (c) { total += c.value.blob.size; c.continue(); } };
      return null;
    });
    return Math.round(total / 1e6);
  }

  async function clear() {
    await new Promise((resolve) => { const q = indexedDB.deleteDatabase(DB_NAME); q.onsuccess = q.onerror = q.onblocked = () => resolve(); });
    // 以前の版が Cache API に置いたモデルも消す
    if (typeof caches !== 'undefined') await caches.delete('transformers-cache');
  }

  root.AiCache = { cache, status, sizeMB, clear, prune };
})(typeof self !== 'undefined' ? self : window);
