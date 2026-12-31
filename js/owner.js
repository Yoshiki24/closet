// 使う人の切り替え・端末の固定と、その人のデータの読み込み
// 先に読み込むもの: db.js, data-rules.js, pic.js, lazy.js, state.js, ui.js, propose.js, form.js
// 後で読み込むもの(動くときに App.名前 で呼ぶ): app.js の render
(function (App) {
  const { state, sheet, toast, storageHint, storageFailed, refreshProposal, closeSheet } = App;

  async function loadOwner() {
    const owner = state.owner, items = await DB.byOwner('items', owner), looks = await DB.byOwner('looks', owner);
    if (owner !== state.owner) return;
    state.items = items;
    state.looks = looks;
    for (const key of [...state.urls.keys()]) { URL.revokeObjectURL(state.urls.get(key)); state.urls.delete(key); }
    Pic.clear();
    migratePhotos(owner).catch((err) => { console.warn(err); toast(err?.code === 'load' ? err.message : `切り抜きを保存できませんでした。${storageHint(err)}`); });
  }

  // 以前の版で登録した写真から、切り抜きと生地を作る(色は変えない)
  async function migratePhotos(owner) {
    const waiting = () => state.items.filter((i) => i.photo && !i.analyzed);
    if (!waiting().length) return;
    await Lazy.load('Photo'); // 読み込めないときは「処理ずみ」にせず、次の起動でやり直す
    if (state.owner !== owner) return;
    const todo = waiting();
    toast('登録済みの写真を切り抜いています…');
    for (const it of todo) {
      let result = { analyzed: 1, cutoutOK: false };
      try {
        const { color, ...rest } = await Photo.reanalyze(it.photo, 'normal');
        result = rest;
      } catch (err) { console.warn(err); }
      // 変換中の編集・削除を打ち消さないよう、今の行に画像の項目だけを足す。削除ずみなら書かない
      const updated = await DB.update('items', it.id, (row) => DataRules.applyMigrated(row, it, result));
      if (state.owner !== owner) return;
      const idx = state.items.findIndex((x) => x.id === it.id);
      if (updated && idx >= 0) state.items[idx] = updated;
    }
    refreshProposal();
    App.render();
  }

  async function switchOwner(owner) {
    if (owner === state.owner || (state.lockOwner && owner !== state.lockOwner)) return;
    const prev = state.owner;
    state.moods[prev] = state.mood;
    // 処理中・入力中の写真は、元の人の分として扱わない
    if (sheet.open) closeSheet(); else { state.procToken++; state.prefetch = null; state.queue = []; }
    state.owner = owner;
    state.mood = state.moods[owner] || 'relax';
    try {
      await DB.setMeta('owner', owner);
      await loadOwner();
    } catch (err) {
      if (state.owner === owner) { state.owner = prev; state.mood = state.moods[prev]; }
      throw err;
    }
    state.seed = 1;
    state.look3d = 0;
    refreshProposal();
    App.render();
  }

  // 固定の変更: 前の固定を外す → 人を切り替える → 新しい固定を保存する。失敗したら前の状態に戻す
  async function changeLock(lock) {
    if (state.locking) return;
    state.locking = true;
    const before = state.lockOwner;
    state.lockOwner = null;
    try {
      if (lock) await switchOwner(lock);
      if (lock && state.owner !== lock) throw new Error('人を切り替えられませんでした');
      await DB.setMeta('lockOwner', lock);
      state.lockOwner = lock;
      toast(lock ? `この端末を${state.profiles[lock].name}専用にしました` : '切り替えて使えるようにしました');
      App.render();
    } catch (err) {
      if (before) await switchOwner(before).catch((e) => console.warn(e));
      state.lockOwner = before === state.owner ? before : null;
      App.render();
      await storageFailed(err);
    } finally { state.locking = false; }
  }

  Object.assign(App, { loadOwner, switchOwner, changeLock });
})(window.App);
