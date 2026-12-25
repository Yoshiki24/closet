// 3Dの仕様書と、作り直せる表示用画像の保存先。服の保存先(closet-app)とは別のデータベースにし、消えても服は残る
(function (root) {
  const NAME = 'closet-3d';
  let opening;
  function open() {
    opening = opening || new Promise((resolve, reject) => {
      const req = indexedDB.open(NAME, 1);
      req.onupgradeneeded = () => {
        req.result.createObjectStore('specs', { keyPath: 'id' });
        req.result.createObjectStore('pics', { keyPath: 'id' });
        req.result.createObjectStore('bakes', { keyPath: 'id' });
      };
      req.onsuccess = () => { req.result.onversionchange = () => { req.result.close(); opening = null; }; resolve(req.result); };
      req.onerror = () => { opening = null; reject(req.error); };
    });
    return opening;
  }
  async function run(store, mode, fn) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, mode);
      const r = fn(tx.objectStore(store));
      tx.oncomplete = () => resolve(r?.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  }
  // 3Dの保存に失敗しても、服の画面は動かし続ける
  const soft = (p, d) => p.catch((e) => { console.warn('closet-3d:', e); return d; });
  root.Store3D = {
    all: (s) => soft(run(s, 'readonly', (o) => o.getAll()), []),
    get: (s, id) => soft(run(s, 'readonly', (o) => o.get(id)), null),
    put: (s, row) => run(s, 'readwrite', (o) => o.put(row)), // 仕様書の保存の失敗は呼び出し側で知らせる
    putSoft: (s, row) => soft(run(s, 'readwrite', (o) => o.put(row)), null),
    keys: (s) => soft(run(s, 'readonly', (o) => o.getAllKeys()), []),
    remove: (s, id) => soft(run(s, 'readwrite', (o) => o.delete(id)), null),
  };
})(window);
