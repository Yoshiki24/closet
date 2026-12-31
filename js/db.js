// IndexedDB への保存(写真が大きいため localStorage は使わない)
(function (root) {
  const NAME = 'closet-app';
  const VERSION = 1; // 保存先の構成を変えるときだけ上げ、下の upgrade に「if (from < 新しい版)」を足す(前の段は変えない)
  let dbPromise;

  // 今の版(from。新しい端末では 0)から順に、足りない分だけを作る。すでにある保存先と中身には触れない
  function upgrade(db, from) {
    if (from < 1) {
      db.createObjectStore('items', { keyPath: 'id' }).createIndex('owner', 'owner');
      db.createObjectStore('looks', { keyPath: 'id' }).createIndex('owner', 'owner');
      db.createObjectStore('meta', { keyPath: 'key' });
    }
  }

  // 次に使うときに開き直す(すでに開き直した新しい接続は捨てない)
  function forget(opening) { if (dbPromise === opening) dbPromise = null; }

  function open() {
    if (dbPromise) return dbPromise;
    const opening = new Promise((resolve, reject) => {
      const req = indexedDB.open(NAME, VERSION);
      req.onupgradeneeded = (e) => upgrade(req.result, e.oldVersion);
      req.onsuccess = () => {
        const db = req.result;
        db.onclose = () => forget(opening);
        db.onversionchange = () => { forget(opening); db.close(); }; // 別のタブの更新を妨げない。書き込み中の分は終わってから閉じる
        resolve(db);
      };
      req.onerror = () => reject(req.error);
    });
    dbPromise = opening;
    opening.catch(() => forget(opening)); // 開けなかった結果は使い回さない
    return opening;
  }

  // トランザクションを始めて、すぐ use に渡す。接続が切れていたら1回だけ開き直す(まだ何も書いていないので、二重に書くことはない)
  async function begin(store, mode, use) {
    for (let retried = false; ; retried = true) {
      const opening = open(), db = await opening;
      let tx;
      try { tx = db.transaction(store, mode); } catch (err) {
        forget(opening);
        if (retried || err?.name !== 'InvalidStateError') throw err;
        continue;
      }
      return use(tx);
    }
  }

  function run(store, mode, fn) {
    return begin(store, mode, (tx) => new Promise((resolve, reject) => {
      let result;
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
    // 今の行を読み、change が返す行を同じトランザクションで書く。行がない(削除ずみ)・null が返ったときは書かず、null を返す
    update: async (store, id, change) => {
      let saved = null;
      await run(store, 'readwrite', (s) => {
        s.get(id).onsuccess = (e) => {
          const next = e.target.result ? change(e.target.result) : null;
          if (next) { s.put(next); saved = next; }
        };
      });
      return saved;
    },
    // 復元用: 今の服と設定を読み、plan が返す { 保存先: [行, …] } を同じトランザクションで書く。途中で失敗したら何も変わらない
    merge: (plan) => run(['items', 'looks', 'meta'], 'readwrite', (tx) => {
      tx.objectStore('items').getAll().onsuccess = (a) => {
        const items = a.target.result;
        tx.objectStore('meta').get('profiles').onsuccess = (b) => {
          const rows = plan({ items, profiles: b.target.result?.value });
          for (const [store, list] of Object.entries(rows)) for (const row of list) tx.objectStore(store).put(row);
        };
      };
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
