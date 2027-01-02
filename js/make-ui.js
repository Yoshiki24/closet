// 服の3D化の画面(作れるのは Mac で開いたときだけ)と、3Dデータの書き出し・取り込み
// 先に読み込むもの: db.js, spec3d.js, store3d.js, pic.js, lazy.js, state.js, ui.js, item.js, stage.js
// 後で読み込むもの(動くときに App.名前 で呼ぶ): form.js の draft / app.js の render
(function (App) {
  const { $, state, esc, sheet, localDate, progressBar, toast, storageFailed, tell, byId, itemName, picHTML, typeLabel, specOf } = App;

  const MAKE_OFF = { available: false, running: false, total: 0, done: 0, made: 0, failed: [], now: new Map(), message: '' };
  const maker = () => window.Make3D || MAKE_OFF;
  async function initMake() {
    if (!['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) return; // ほかの開き方では作れないので、部品も読み込まない
    try { await Lazy.load('Make3D'); } catch (err) { console.warn(err); return; }
    Make3D.onChange = () => { const el = $('#make-panel'); if (el) el.innerHTML = makePanelHTML(); refreshItem3d(); };
    await Make3D.init();
  }
  const canMake = (it) => !!(it.photo && it.cutoutOK && it.cutout && Spec3D.kindOf(it.type));
  const staleSpec = (it) => state.specs.has(it.id) && !specOf(it);
  function makePanelHTML() {
    const Make3D = maker();
    if (!Make3D.available) return '';
    const targets = state.items.filter((it) => canMake(it) && !specOf(it)), made = state.items.filter(specOf).length, noCut = state.items.filter((it) => it.photo && !canMake(it)).length;
    if (Make3D.running) {
      const now = [...Make3D.now].map(([id, step]) => `<li>${esc(byId(id) ? itemName(byId(id)) : '服')}: ${esc(step)}</li>`).join('');
      return `<div class="make-panel"><div class="make-line"><strong role="status">服を3Dにしています(${Make3D.done}/${Make3D.total}点)</strong><button class="btn" data-act="make-stop">中止</button></div>
        ${progressBar(Make3D.done / Make3D.total)}<ul class="small muted">${now}</ul></div>`;
    }
    const failed = Make3D.failed.map((f) => `<li>${esc(byId(f.id) ? itemName(byId(f.id)) : '服')}: ${esc(f.reason)}</li>`).join('');
    const last = Make3D.total ? `<p class="small" role="status" style="margin:6px 0 0">${Make3D.made}点を3Dにしました。${esc(Make3D.message)}</p>${failed ? `<ul class="small make-failed">${failed}</ul>` : ''}` : '';
    if (!targets.length && !made && !last && !noCut) return '';
    return `<div class="make-panel"><div class="make-line"><div><strong>写真から3Dを作る</strong><div class="small muted">実物の写真の3D ${made}点 / まだの服 ${targets.length}点${noCut ? ` / 切り抜きが必要な服 ${noCut}点` : ''}</div></div>
      ${targets.length ? '<button class="btn" data-act="make-open">服を選んで3Dにする</button>' : ''}</div>${last}</div>`;
  }

  function openMake() {
    const list = state.items.filter((it) => canMake(it) && !specOf(it)).sort((a, b) => b.createdAt - a.createdAt);
    sheet.innerHTML = `<div class="sheet-head"><h2 id="sheet-title">3Dにする服を選ぶ</h2><button class="close" data-act="close-sheet" aria-label="閉じる">×</button></div>
      <div class="sheet-body"><p class="small" style="margin:0 0 6px">選んだ服の切り抜き写真を、Claude(Anthropic)に送って3Dの形を作ります。ほかの服の写真は送りません。</p>
        <p class="small muted" style="margin:0 0 12px">1着に30秒〜1分ほどかかり、Claudeの利用枠を使います。元の写真と服の情報は変わりません。</p>
        <div class="btn-row" style="margin-bottom:14px"><button class="btn" data-act="make-all">すべて選ぶ</button><button class="btn primary" data-act="make-start" id="make-start" disabled>服を選んでください</button></div>
        <div class="choices">${list.map((it) => `<button class="item make-pick" data-act="make-pick" data-id="${esc(it.id)}" aria-pressed="false"><div class="item-pic">${picHTML(it)}${staleSpec(it) ? '<span class="badge">写真が変わりました</span>' : ''}</div><div class="item-text"><div class="item-name">${esc(itemName(it))}</div><div class="item-sub">${esc(typeLabel(it))}</div></div></button>`).join('')}</div></div>`;
    if (!sheet.open) sheet.showModal();
  }
  function countPicks() {
    const n = sheet.querySelectorAll('.make-pick[aria-pressed="true"]').length, b = $('#make-start');
    b.disabled = !n;
    b.textContent = n ? `${n}点を3Dにする` : '服を選んでください';
  }
  async function saveSpec(item, sig, spec) {
    const now = (await DB.all('items')).find((x) => x.id === item.id); // 作っている間に消した・写真を変えた服には付けない
    if (!now || Spec3D.sig(now) !== sig || Spec3D.kindOf(now.type) !== spec.kind) return false;
    const row = { id: item.id, sig, spec, updatedAt: Date.now(), v: Spec3D.VERSION };
    await Store3D.put('specs', row);
    state.specs.set(item.id, row);
    return true;
  }
  async function startMake(items, opts = {}) {
    try { await Lazy.load('Closet3D'); } catch (err) { toast(err.message); return; }
    await Make3D.run(items, { ...opts, save: saveSpec });
    toast(Make3D.made ? `${Make3D.made}点を3Dにしました` : Make3D.message || '3Dにできませんでした');
    if (!sheet.open) App.render(); else refreshItem3d();
  }
  async function drop3d(id) {
    state.specs.delete(id);
    Pic.forget(id);
    await Store3D.remove('specs', id);
    await Store3D.remove('pics', id);
    for (const k of await Store3D.keys('bakes')) if (k.split('|')[1] === id || k.includes(`:${id}:`)) await Store3D.remove('bakes', k);
  }
  async function loadSpecs() { state.specs = new Map((await Store3D.all('specs')).map((r) => [r.id, r])); }

  // 編集画面の「3D」欄。登録ずみの服だけに出す
  function item3dHTML(it) {
    if (!it?.photo || !Spec3D.kindOf(it.type)) return '';
    const Make3D = maker(), row = specOf(it), step = Make3D.now.get(it.id), fail = !Make3D.running && Make3D.failed.find((f) => f.id === it.id);
    const text = step ? `${step}…(30秒〜1分)` : row ? '実物の写真から作った3Dで表示します。' : staleSpec(it) ? '写真が変わったため、作り直すまでは標準の形で表示します。' : '標準の形(種類・色・柄)で表示します。';
    const act = !Make3D.available ? '' : !canMake(it) ? '<p class="small muted" style="margin:0">3Dにするには、先に背景を切り抜いて保存してください。</p>'
      : `<div class="btn-row"><button type="button" class="btn" data-act="make-one" ${Make3D.running ? 'disabled' : ''}>${row || staleSpec(it) ? '写真から作り直す' : 'この服を3Dにする'}</button>${row ? '<button type="button" class="btn" data-act="make-drop">標準の形に戻す</button>' : ''}</div>
        ${row ? `<div class="btn-row fix-row"><input class="input" id="fix-note" maxlength="200" placeholder="例: 袖をもう少し太く" aria-label="3Dの直してほしい所"><button type="button" class="btn" data-act="make-fix" ${Make3D.running ? 'disabled' : ''}>直す</button></div>` : ''}
        <p class="small muted" style="margin:0">押すと、保存ずみの切り抜き写真をClaude(Anthropic)に送ります。</p>`;
    return `<span class="label">3D</span><p class="small" style="margin:0" role="status">${esc(text)}${fail ? ` <span class="make-failed">${esc(fail.reason)}</span>` : ''}</p>${act}`;
  }
  function refreshItem3d() {
    const el = $('#item-3d');
    if (el && App.draft) { const note = $('#fix-note')?.value; el.innerHTML = item3dHTML(byId(App.draft.id)); if (note && $('#fix-note')) $('#fix-note').value = note; }
  }

  function saveFile(data, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([JSON.stringify(data)], { type: 'application/json' }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }

  // 3Dのデータだけの書き出しと取り込み(Mac で作って、スマホで見るため)
  async function export3d() {
    const mine = new Set((await DB.all('items')).map((i) => i.id)), specs = (await Store3D.all('specs')).filter((r) => mine.has(r.id));
    if (!specs.length) { toast('まだ3Dにした服がありません'); return; }
    saveFile({ app: 'closet-3d', version: 1, exportedAt: new Date().toISOString(), specs }, `closet-3d-${localDate()}.json`);
    toast(`${specs.length}点の3Dデータを保存しました`);
  }
  async function putSpecs(list) {
    const items = new Map((await DB.all('items')).map((i) => [i.id, i])), types = new Map([...items].map(([id, i]) => [id, i.type])), have = new Map((await Store3D.all('specs')).map((r) => [r.id, r]));
    const n = { added: 0, older: 0, other: 0, skipped: 0 };
    for (const raw of Array.isArray(list) ? list.slice(0, 5000) : []) {
      const row = Spec3D.readRow(raw, types);
      if (!row) { n.skipped++; continue; }
      if (row.sig !== Spec3D.sig(items.get(row.id))) { n.other++; continue; }
      const old = have.get(row.id);
      if (old?.sig === row.sig && old.updatedAt >= row.updatedAt) { n.older++; continue; }
      await Store3D.put('specs', row);
      n.added++;
    }
    await loadSpecs();
    return n;
  }
  async function import3d(file) {
    let data;
    try { data = JSON.parse(await file.text()); } catch { toast('ファイルを読み込めませんでした'); return; }
    if (data?.app !== 'closet-3d' || !Array.isArray(data.specs)) { toast('3Dデータのファイルではありません'); return; }
    let n;
    try { n = await putSpecs(data.specs); } catch (err) { await loadSpecs(); await storageFailed(err); return; }
    App.render();
    const rest = [n.older && `すでに入っている服 ${n.older}点`, n.other && `写真が違う服 ${n.other}点`, n.skipped && `この端末にない服など ${n.skipped}点`].filter(Boolean);
    await tell('3Dデータを取り込みました', [`3Dにした服 ${n.added}点`, ...rest]);
  }

  Object.assign(App, {
    initMake, makePanelHTML, openMake, countPicks, startMake, drop3d, item3dHTML, refreshItem3d, export3d, putSpecs, import3d, loadSpecs,
    saveFile,
  });
})(window.App);
