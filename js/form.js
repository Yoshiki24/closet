// 服の登録・編集の画面: 入力・切り抜きの直し・保存。入力中の服(draft)はここだけで差しかえる
// 先に読み込むもの: catalog.js, recommend.js, figure.js, db.js, pic.js, ai.js, lazy.js, state.js, ui.js, item.js, make-ui.js
// 後で読み込むもの(動くときに App.名前 で呼ぶ): intake.js の nextQueuedOrClose / closet.js の afterItemsChanged
(function (App) {
  const { CATEGORIES, TYPES, STYLES, PATTERNS, COLORS, typeById, nearestColorName } = Catalog;
  const { uid, state, safeColor, NO_EDIT, sheet, esc, $, toast, byId, forgetUrl, itemName, item3dHTML } = App;

  const CHECK_FIELDS = ['type', 'pattern', 'warmth', 'styles'];

  function newDraft(fromPhoto) {
    const defaultType = 'tshirt';
    const t = typeById[defaultType];
    return {
      id: uid(), owner: state.owner, createdAt: Date.now(), type: defaultType, name: '',
      color: fromPhoto?.color ? safeColor(fromPhoto.color) : '#a3a3a0', pattern: 'plain', warmth: t.warmth, styles: [...t.styles],
      rainOK: false, resting: false, photo: fromPhoto?.photo || null, thumb: fromPhoto?.thumb || null, isNew: true,
      cutout: fromPhoto?.cutout || null, cutoutOK: !!fromPhoto?.cutoutOK, cutoutLevel: fromPhoto?.cutoutLevel || 'normal',
      cutW: fromPhoto?.cutW || 0, cutH: fromPhoto?.cutH || 0, texture: fromPhoto?.texture || null,
      analyzed: fromPhoto?.analyzed || 0, useTexture: false,
      edit: fromPhoto?.edit || { ...NO_EDIT }, mask: fromPhoto?.mask || null, ai: fromPhoto?.ai || null, touched: [],
    };
  }

  function mergeTypeDefaults(d, values) {
    const out = AiMap.mergeIntoDraft(d, { ...values, color: d.color }, d.touched || []);
    out.notice = d.notice;
    out.unsure = d.unsure;
    return out;
  }

  function draftFromResult(result) {
    let d = newDraft(result);
    d.notice = result.notice || null;
    d.unsure = [];
    if (result.values) {
      d = mergeTypeDefaults(d, result.values);
      d.unsure = CHECK_FIELDS.filter((f) => !result.values.confident[f]);
    }
    return d;
  }

  let draft = null;
  let draftUrls = [];
  const draftUrl = (blob) => { const u = URL.createObjectURL(blob); draftUrls.push(u); return u; };
  function clearDraftUrls() { draftUrls.forEach((u) => URL.revokeObjectURL(u)); draftUrls = []; }

  function openItemForm(item) {
    clearDraftUrls();
    draft = { ...item, touched: [...(item.touched || [])], unsure: [...(item.unsure || [])], edit: item.edit || { ...NO_EDIT } };
    const groups = CATEGORIES.map((c) => `<optgroup label="${c.label}">${TYPES.filter((t) => t.cat === c.id).map((t) => `<option value="${t.id}" ${draft.type === t.id ? 'selected' : ''}>${t.label}</option>`).join('')}</optgroup>`).join('');
    const remaining = state.queue.length;
    sheet.innerHTML = `<div class="sheet-head"><h2 id="sheet-title">${draft.isNew ? '服を登録' : '服を編集'}${remaining ? `(あと${remaining}枚)` : ''}<span class="muted small" style="font-family:var(--sans);font-weight:400;margin-left:8px">${esc(state.profiles[draft.owner].name)}の分</span></h2><button class="close" data-act="close-sheet" aria-label="閉じる">×</button></div>
      <form class="sheet-body item-form" id="item-form">
        ${draft.notice ? `<p class="ai-note" id="ai-note" role="status">${draft.notice.rotated ? '向きを直しました <button type="button" class="linklike" data-act="undo-rotate">元に戻す</button>。' : ''}${esc(draft.notice.text || '')}</p>` : ''}
        <div class="preview">
          ${draft.photo ? `<div class="preview-box checker" id="cut-preview"></div>
          <div class="chips cut-levels" role="group" aria-label="背景の切り抜き">
            ${[...(state.aiStatus === 'ready' ? [['ai', 'AIで切り抜き直す']] : []), ['normal', '簡易 標準'], ['gentle', '弱め'], ['strong', '強め'], ['off', '写真のまま']].map(([id, label]) => `<button type="button" class="chip" data-level="${id}" aria-pressed="false">${label}</button>`).join('')}
          </div>
          <p class="cut-note" id="cut-note" hidden></p>
          <button type="button" class="btn" data-act="open-editor">画像を修正</button>` : ''}
          <div class="preview-box" id="illust-preview" aria-label="イラストでの見え方"></div>
          <div class="small muted" style="text-align:center">イラスト表示ではこの色と形で描きます</div>
          <label class="check small" id="f-fabric-row" hidden><input type="checkbox" id="f-fabric" ${draft.useTexture === true ? 'checked' : ''}> イラストに実物の柄を使う(細かい柄の服向け)</label>
        </div>
        <div>
          <div class="form-row"><label for="f-type">種類 ${checkBadge('type')}</label><select class="input" id="f-type">${groups}</select>
            ${candidatesHTML()}</div>
          <div class="form-row"><label for="f-name">名前(空欄なら色と種類から自動で付けます)</label><input class="input" id="f-name" maxlength="40" value="${esc(draft.name)}"></div>
          <div class="form-row"><span class="label">色${draft.photo && draft.isNew ? '(写真から判定しました。違えば選び直してください)' : ''}</span>
            <div class="swatches" id="f-colors">
              ${COLORS.map((c) => `<button type="button" class="swatch" data-color="${c.hex}" style="background:${c.hex}" title="${c.name}" aria-label="${c.name}" aria-pressed="false"></button>`).join('')}
              <input type="color" class="color-input" id="f-color" value="${safeColor(draft.color)}" aria-label="色を自由に選ぶ">
            </div>
          </div>
          <div class="form-row"><span class="label">柄 ${checkBadge('pattern')}</span>
            <div class="chips" id="f-patterns">${PATTERNS.map((x) => `<button type="button" class="chip" data-pattern="${x.id}" aria-pressed="${draft.pattern === x.id}">${x.label}</button>`).join('')}</div>
          </div>
          <div class="form-row"><label for="f-warmth">厚さ・暖かさ: <span id="f-warmth-text"></span> ${checkBadge('warmth')}</label>
            <input type="range" id="f-warmth" min="0" max="5" step="1" value="${draft.warmth}" style="accent-color:var(--accent)"></div>
          <div class="form-row"><span class="label">テイスト(気分との相性に使います) ${checkBadge('styles')}</span>
            <div class="chips" id="f-styles">${STYLES.map((x) => `<button type="button" class="chip" data-style="${x.id}" aria-pressed="${draft.styles.includes(x.id)}">${x.label}</button>`).join('')}</div>
          </div>
          ${draft.isNew ? '' : `<div class="form-row item-3d" id="item-3d">${item3dHTML(byId(draft.id))}</div>`}
          <label class="check"><input type="checkbox" id="f-rain" ${draft.rainOK ? 'checked' : ''}> 雨でも使いやすい</label>
          <label class="check"><input type="checkbox" id="f-rest" ${draft.resting ? 'checked' : ''}> お休み中(洗濯・クリーニングなど。提案に出さない)</label>
          <div class="form-actions" style="margin-top:14px">
            ${draft.isNew ? '<span></span>' : '<button type="button" class="btn danger" data-act="delete-item">削除</button>'}
            <div class="btn-row">
              <span class="need-check-note" id="need-check" hidden>確認が必要な項目があります</span>
              ${remaining ? '<button type="button" class="btn" data-act="skip-photo">この写真を飛ばす</button>' : ''}
              <button type="submit" class="btn primary">${remaining ? '保存して次へ' : '保存'}</button>
            </div>
          </div>
        </div>
      </form>`;
    updateCutPreview();
    updateForm();
    refreshChecks();
    if (!sheet.open) sheet.showModal();
  }

  const checkBadge = (f) => `<span class="need-check" data-check="${f}" hidden>確認してください</span>`;

  function candidatesHTML() {
    const top = draft.ai?.typeTop;
    if (!top || top.length < 2 || !draft.isNew) return '';
    return `<div class="cands" role="group" aria-label="ほかの候補"><span class="small muted">ほかの候補:</span>
      ${top.slice(1, 3).map((c) => typeById[c.type] ? `<button type="button" class="chip cand" data-cand="${c.type}" aria-pressed="${draft.type === c.type}">${typeById[c.type].label}</button>` : '').join('')}</div>`;
  }

  function refreshChecks() {
    const unsure = draft?.unsure || [];
    sheet.querySelectorAll('[data-check]').forEach((el) => { el.hidden = !unsure.includes(el.dataset.check); });
    const note = $('#need-check');
    if (note) note.hidden = !unsure.length;
  }

  // 利用者が手で変えた項目を記録し、あとでAIが上書きしないようにする
  function touch(field) {
    if (!draft) return;
    if (!draft.touched.includes(field)) draft.touched.push(field);
    draft.unsure = (draft.unsure || []).filter((f) => f !== field);
    refreshChecks();
  }

  function updateForm() {
    const fabric = draft.useTexture === true && draft.texture ? draftUrl(draft.texture) : null;
    $('#illust-preview').innerHTML = Figure.thumb({ ...draft, textureUrl: fabric }, state.owner, Recommend.slotOf(draft));
    const text = draft.warmth >= 5 ? 'とても厚手' : ['なし(靴・小物)', '薄手', 'やや薄手', '普通', 'やや厚手'][draft.warmth];
    $('#f-warmth-text').textContent = text;
    sheet.querySelectorAll('[data-color]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.color === draft.color)));
    $('#f-color').value = safeColor(draft.color);
  }

  function onTypeChange(type) {
    const prev = typeById[draft.type], t = typeById[type];
    draft.type = type;
    // 初期値のままの項目だけ、新しい種類の初期値に合わせる
    if (draft.warmth === prev.warmth) draft.warmth = t.warmth;
    if (sameList(draft.styles, prev.styles)) draft.styles = [...t.styles];
    if (draft.rainOK === !!prev.rainOK) draft.rainOK = !!t.rainOK;
    if (t.pattern && draft.pattern === 'plain') draft.pattern = t.pattern;
    if (!t.pattern && prev.pattern && draft.pattern === prev.pattern) draft.pattern = 'plain';
    $('#f-warmth').value = draft.warmth;
    $('#f-rain').checked = draft.rainOK;
    sheet.querySelectorAll('[data-style]').forEach((b) => b.setAttribute('aria-pressed', String(draft.styles.includes(b.dataset.style))));
    sheet.querySelectorAll('[data-pattern]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pattern === draft.pattern)));
    updateForm();
  }
  const sameList = (a, b) => a.length === b.length && a.every((x) => b.includes(x));

  function closeSheet() {
    state.procToken++;
    state.prefetch = null;
    clearDraftUrls();
    if (sheet.open) sheet.close();
    draft = null;
    state.queue = [];
  }

  // ---- 切り抜きと画像の修正 ----
  function updateCutPreview() {
    const box = $('#cut-preview');
    if (!box) return;
    const cut = draft.cutoutOK && draft.cutout;
    box.innerHTML = `<img src="${draftUrl(cut ? draft.cutout : draft.thumb || draft.photo)}" alt="コラージュでの見え方">`;
    const shown = draft, src = draft.cutout, el = box.firstElementChild;
    el.classList.toggle('is-cut', !!cut);
    if (draft.photo) Pic.make(draft).then((blob) => { if (blob && draft === shown && draft.cutout === src && el.isConnected) el.src = draftUrl(blob); }).catch((err) => console.warn(err));
    box.dataset.rotate = String(draft.edit?.rotate || 0);
    sheet.querySelectorAll('[data-level]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.level === (draft.cutoutLevel || 'normal'))));
    const note = $('#cut-note');
    const failed = !cut && draft.cutoutLevel !== 'off';
    note.hidden = !failed;
    note.textContent = failed ? 'うまく切り抜けなかったので、写真のまま使います。無地の床や壁の前で服だけを撮ると、きれいに切り抜けます。白っぽい服は濃い色の布の上がおすすめです。' : '';
    const row = $('#f-fabric-row');
    if (row) row.hidden = !draft.texture;
  }

  async function changeCutLevel(level) {
    if (!draft?.photo) return;
    if (level === 'ai') return redoWithAi();
    const id = draft.id;
    await Lazy.load('Photo');
    if (draft?.id !== id) return;
    const result = await Photo.reanalyze(draft.photo, level, draft.edit);
    if (draft?.id !== id) return;
    const { color, ...rest } = result;
    Object.assign(draft, rest);
    if (draft.isNew && !draft.touched.includes('color') && color) draft.color = safeColor(color);
    updateCutPreview();
    updateForm();
  }

  // 編集画面の「AIで切り抜き直す」。登録済みの服は、画像だけを作り直す
  async function redoWithAi() {
    const id = draft.id;
    const note = $('#ai-note') || Object.assign(document.createElement('p'), { id: 'ai-note', className: 'ai-note' });
    if (!note.isConnected) $('#item-form').prepend(note);
    note.textContent = 'AIで処理しています…';
    try {
      await Promise.all([Lazy.load('Photo'), Lazy.load('AiMap'), Ai.load()]);
      if (draft?.id !== id) return;
      const r = await Ai.analyze(draft.photo, (step, label) => { note.textContent = `${step}/3 ${label}`; });
      if (draft?.id !== id) return;
      const untouched = !draft.edit || (draft.edit.rotate === 0 && !draft.edit.flip && !draft.edit.crop);
      const edit = untouched ? { ...NO_EDIT, rotate: r.rotate } : draft.edit;
      const { color, ...composed } = await Photo.compose(draft.photo, { edit, mask: r.mask });
      if (draft?.id !== id) return;
      Object.assign(draft, composed, { mask: r.mask, edit, cutoutLevel: 'ai', analyzed: 1 });
      const values = AiMap.toFormValues(r.ranks);
      draft.ai = { version: 1, method: 'ai', typeTop: values.typeTop, confident: values.confident };
      if (draft.isNew) {
        Object.assign(draft, mergeTypeDefaults(draft, values));
        if (!draft.touched.includes('color')) draft.color = safeColor(color);
        draft.unsure = CHECK_FIELDS.filter((f) => !values.confident[f] && !draft.touched.includes(f));
      }
      draft.notice = { rotated: untouched && r.rotate !== 0, text: 'AIで切り抜きました' };
    } catch (err) {
      console.warn(err);
      if (draft?.id !== id) return;
      draft.notice = { text: 'AIが使えないため、切り抜きは変えていません' };
    }
    openItemForm(draft);
  }

  // 手動の修正画面。保存したら書き出し直し、色と(手で選んでいなければ)種類を判定し直す
  async function editImage() {
    if (!draft?.photo) return;
    const id = draft.id;
    await Lazy.load('Editor');
    if (draft?.id !== id) return;
    const r = await Editor.open({ photo: draft.photo, edit: draft.edit, mask: draft.mask });
    if (!r || draft?.id !== id) return;
    const { color, ...composed } = await Photo.compose(draft.photo, { edit: r.edit, mask: r.mask });
    if (draft?.id !== id) return;
    Object.assign(draft, composed, { edit: r.edit, mask: r.mask, cutoutLevel: 'manual' });
    if (!draft.touched.includes('color')) draft.color = safeColor(color);
    // 登録済みの服は、以前の版で手で変えた記録がないことがあるため、種類などは変えない
    if (state.aiStatus === 'ready' && draft.isNew && !draft.touched.includes('type')) {
      try {
        await Promise.all([Lazy.load('AiMap'), Ai.load()]);
        if (draft?.id !== id) return;
        const img = await Photo.transform(draft.photo, r.edit, 1000);
        const jpeg = await Photo.toBlob(img, 'image/jpeg', 0.9);
        if (draft?.id !== id) return;
        const ranks = await Ai.classify(jpeg);
        if (draft?.id !== id) return;
        const values = AiMap.toFormValues(ranks);
        Object.assign(draft, mergeTypeDefaults(draft, values));
        draft.ai = { ...(draft.ai || {}), version: 1, method: 'ai', typeTop: values.typeTop, confident: values.confident };
        draft.unsure = CHECK_FIELDS.filter((f) => !values.confident[f] && !draft.touched.includes(f));
      } catch (err) {
        console.warn(err);
        if (draft?.id !== id) return;
      }
    }
    draft.notice = { text: '画像を修正しました' };
    openItemForm(draft);
  }

  async function undoRotate() {
    if (!draft?.photo) return;
    const id = draft.id;
    const edit = { ...draft.edit, rotate: 0 };
    const { color, ...composed } = await Photo.compose(draft.photo, { edit, mask: draft.mask });
    if (draft?.id !== id) return;
    Object.assign(draft, composed, { edit });
    if (draft.isNew && !draft.touched.includes('color')) draft.color = safeColor(color);
    draft.notice = { ...draft.notice, rotated: false };
    openItemForm(draft);
  }

  // ---- 保存 ----
  async function saveDraft() {
    if (state.saving || !draft) return; // 二重に押しても1回だけ保存する
    state.saving = true;
    try { await saveDraftOnce(); } finally { state.saving = false; }
  }

  async function saveDraftOnce() {
    const item = { ...draft, name: $('#f-name').value.trim(), colorName: nearestColorName(safeColor(draft.color)) };
    item.color = safeColor(item.color);
    item.rainOK = $('#f-rain').checked;
    item.resting = $('#f-rest').checked;
    const fabric = $('#f-fabric');
    if (fabric) item.useTexture = fabric.checked;
    item.updatedAt = Date.now(); // 復元のとき、新しい方を残すための目印
    const isNew = item.isNew;
    delete item.isNew;
    delete item.colorTouched;
    delete item.unsure;
    delete item.notice;
    delete item.values;
    await DB.put('items', item);
    forgetUrl(item.id);
    const idx = state.items.findIndex((i) => i.id === item.id);
    if (idx >= 0) state.items[idx] = item; else state.items.push(item);
    toast(`${itemName(item)}を${isNew ? '登録' : '更新'}しました`);
    App.afterItemsChanged();
    await App.nextQueuedOrClose();
  }

  Object.assign(App, {
    newDraft, draftFromResult, openItemForm, touch, changeCutLevel, editImage, undoRotate, updateForm, onTypeChange, closeSheet, saveDraft,
  });
  Object.defineProperty(App, 'draft', { get: () => draft }); // 差しかわるので、いつも App.draft で読む
})(window.App);
