// IndexedDB への保存(写真が大きいため localStorage は使わない)
(function (root) {
  const NAME = 'closet-app';
  let dbPromise;

  function open() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        db.createObjectStore('items', { keyPath: 'id' }).createIndex('owner', 'owner');
        db.createObjectStore('looks', { keyPath: 'id' }).createIndex('owner', 'owner');
        db.createObjectStore('meta', { keyPath: 'key' });
      };
      req.onsuccess = () => { req.result.onclose = () => { dbPromise = null; }; resolve(req.result); };
      req.onerror = () => { dbPromise = null; reject(req.error); };
    });
    return dbPromise;
  }

  function run(store, mode, fn) {
    return open().then((db) => new Promise((resolve, reject) => {
      let tx, result;
      try { tx = db.transaction(store, mode); } catch (err) { dbPromise = null; throw err; } // 接続が切れていたら、次は開き直す
      tx.oncomplete = () => resolve(result);
      tx.onerror = (e) => reject(e.target.error || tx.error);
      tx.onabort = () => reject(tx.error);
      try {
        const r = fn(Array.isArray(store) ? tx : tx.objectStore(store));
        if (r) r.onsuccess = () => { result = r.result; };
      } catch (err) { reject(err); tx.abort(); }
    })).catch((e) => {
      const err = e || new Error('データの読み書きが中断されました');
      err.dbMode = mode; // 画面側で、保存と読み込みのどちらの失敗かを見分ける
      throw err;
    });
  }

  const DB = {
    byOwner: (store, owner) => run(store, 'readonly', (s) => s.index('owner').getAll(owner)),
    all: (store) => run(store, 'readonly', (s) => s.getAll()),
    put: (store, value) => run(store, 'readwrite', (s) => s.put(value)),
    // { 保存先: [行, …] } を1つのトランザクションで書く。途中で失敗したら何も変わらない
    putAll: (rows) => run(Object.keys(rows), 'readwrite', (tx) => {
      for (const [store, list] of Object.entries(rows)) for (const row of list) tx.objectStore(store).put(row);
    }),
    remove: (store, id) => run(store, 'readwrite', (s) => s.delete(id)),
    removeAll: (store, ids) => run(store, 'readwrite', (s) => { for (const id of ids) s.delete(id); }),
    getMeta: async (key, fallback) => {
      const row = await run('meta', 'readonly', (s) => s.get(key));
      return row ? row.value : fallback;
    },
    setMeta: (key, value) => run('meta', 'readwrite', (s) => s.put({ key, value })),
  };
  root.DB = DB;
})(window);
