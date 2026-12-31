// 「クローゼット」の画面と、サンプルの服の追加・削除
// 先に読み込むもの: catalog.js, db.js, lazy.js, state.js, ui.js, item.js, log.js, propose.js, stage.js, make-ui.js
// 後で読み込むもの(動くときに App.名前 で呼ぶ): app.js の render
(function (App) {
  const { CATEGORIES, typeById, nearestColorName } = Catalog;
  const { state, esc, safeColor, uid, toast, picHTML, itemName, typeLabel, wearInfo, refreshProposal, specOf, makePanelHTML, drop3d } = App;

  function viewCloset() {
    const p = state.profiles[state.owner];
    const filters = [{ id: 'all', label: 'すべて' }, ...CATEGORIES];
    const counts = {};
    for (const it of state.items) { const c = typeById[it.type]?.cat; counts[c] = (counts[c] || 0) + 1; }
    const list = state.items.filter((it) => state.category === 'all' || typeById[it.type]?.cat === state.category)
      .sort((a, b) => b.createdAt - a.createdAt);
    const { count } = wearInfo();
    const grid = list.map((it) => `<button class="item ${it.resting ? 'resting' : ''}" data-act="edit" data-id="${esc(it.id)}">
        <div class="item-pic">${picHTML(it)}${it.resting ? '<span class="badge">お休み中</span>' : it.sample ? '<span class="badge">サンプル</span>' : ''}${specOf(it) ? '<span class="badge badge-3d">3D</span>' : ''}</div>
        <div class="item-text">
          <div class="item-name">${esc(itemName(it))}</div>
          <div class="item-sub"><span class="dot" style="background:${safeColor(it.color)}"></span>${esc(typeLabel(it))} ・ ${count[it.id] || 0}回</div>
        </div></button>`).join('');
    return `<div class="closet-head">
        <div><h1>${esc(p.name)}のクローゼット</h1><div class="muted small">${state.items.length}点を登録中(もう1人の服とは別に管理しています)</div></div>
        <div class="btn-row">
          <button class="btn primary" data-act="pick-camera">カメラで撮影</button>
          <button class="btn" data-act="pick-library">写真から追加</button>
          <button class="btn" data-act="add-blank">写真なしで追加</button>
        </div>
      </div>
      <div id="make-panel">${makePanelHTML()}</div>
      <div class="chips" role="group" aria-label="種類で絞り込む">
        ${filters.map((f) => `<button class="chip" data-act="category" data-id="${f.id}" aria-pressed="${state.category === f.id}">${f.label}${f.id !== 'all' && counts[f.id] ? ` ${counts[f.id]}` : ''}</button>`).join('')}
      </div>
      ${list.length ? `<div class="grid">${grid}</div>` : `<div class="card empty" style="margin-top:16px"><h2>まだ服がありません</h2>
        <p class="muted">無地の床や壁の前に服を広げて、服だけを撮ると、きれいに切り抜けます。</p>
        ${state.items.length ? '' : '<div class="btn-row"><button class="btn" data-act="sample">サンプルの服で試す</button></div>'}</div>`}`;
  }

  function afterItemsChanged() {
    refreshProposal();
    if (state.tab !== 'today') App.render();
  }

  // ---- サンプル ----
  async function addSamples() {
    if (state.addingSamples) return; // 読み込みを待つ間に二重に押しても1回だけ追加する
    state.addingSamples = true;
    const owner = state.owner;
    try {
      await Lazy.load('Samples');
      if (owner === state.owner) await addSamplesOnce();
    } finally { state.addingSamples = false; }
  }

  async function addSamplesOnce() {
    const now = Date.now(), list = [];
    let i = 0;
    for (const [type, name, color, pattern] of Samples[state.owner]) {
      const t = typeById[type];
      const item = {
        id: uid(), owner: state.owner, createdAt: now - i++, updatedAt: now, type, name, color, colorName: nearestColorName(color),
        pattern: pattern || t.pattern || 'plain', warmth: t.warmth, styles: [...t.styles], rainOK: !!t.rainOK, resting: false,
        photo: null, thumb: null, sample: true,
      };
      list.push(item);
    }
    await DB.putAll({ items: list });
    state.items.push(...list);
    toast('サンプルの服を追加しました');
    state.tab = 'today';
    refreshProposal();
  }

  async function removeSamples() {
    const list = state.items.filter((i) => i.sample);
    await DB.removeAll('items', list.map((it) => it.id));
    state.items = state.items.filter((i) => !i.sample);
    for (const it of list) await drop3d(it.id);
    toast('サンプルを削除しました');
    afterItemsChanged();
    App.render();
  }

  Object.assign(App, { viewCloset, afterItemsChanged, addSamples, removeSamples });
})(window.App);
