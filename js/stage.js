// 3Dの舞台: 1案を大きく見せ、3案を切り替える
// 先に読み込むもの: catalog.js, figure.js, spec3d.js, store3d.js, pic.js, lazy.js, state.js, ui.js, item.js, propose.js, ai-run.js
// 後で読み込むもの(動くときに App.名前 で呼ぶ): today.js の lookBody / app.js の render
(function (App) {
  const { typeById } = Catalog;
  const { state, esc, $, toast, lookNames, lookArt, WEATHER_ICONS, artMode, artMode2d, weatherKind, aiEnv } = App;

  const specOf = (it) => { const row = state.specs.get(it.id); return row && it.cutoutOK && row.sig === Spec3D.sig(it) && row.spec.kind === Spec3D.kindOf(it.type) ? row : null; };
  function stageHTML(looks, w) {
    const idx = Math.min(state.look3d, looks.length - 1), look = looks[idx], kind = weatherKind(w), color = Figure.backdropColor(kind);
    const tabs = looks.map((l, i) => `<button class="look-tab" data-act="look3d" data-look="${i}" aria-pressed="${i === idx}" aria-label="${esc(`No.${i + 1}: ${lookNames(l)}`)}">
        <span class="look-tab-art" style="background:${color}">${lookArt(l.items, { weather: 'none', label: '', mode: 'collage' })}</span><span class="look-tab-no">No.${i + 1}</span></button>`).join('');
    const worn = Object.values(look.items).filter(Boolean), real = worn.filter(specOf).length;
    const note = real ? `${worn.length}点中${real}点は、実物の写真から作った3Dです。ほかは種類・色・柄から作った標準の形です。` : '種類・色・柄から作った標準の形です。';
    return `<div class="stage-view">
      <div class="stage-side">
        <div class="stage" id="stage" style="background:${color}" data-bg="${color}">
          <span class="look-no">No.${idx + 1}</span>
          ${WEATHER_ICONS[kind] ? `<svg class="collage-weather" viewBox="0 0 48 48" aria-hidden="true">${WEATHER_ICONS[kind]}</svg>` : ''}
          <p class="stage-wait" id="stage-wait" role="status">3Dを組み立てています…</p>
          <div class="stage-turn" role="group" aria-label="見る向き">
            ${[['front', '正面'], ['side', '斜め'], ['back', '後ろ']].map(([id, label]) => `<button class="chip" data-act="turn" data-id="${id}">${label}</button>`).join('')}
            <button class="chip" data-act="zoom" data-id="in" aria-label="拡大">＋</button><button class="chip" data-act="zoom" data-id="out" aria-label="縮小">−</button>
          </div>
        </div>
        <p class="small muted stage-note">横になぞると回ります。${note}</p>
      </div>
      <div class="stage-info">
        ${looks.length > 1 ? `<div class="look-tabs" role="group" aria-label="提案を選ぶ">${tabs}</div>` : ''}
        ${App.lookBody(look, idx)}
      </div></div>`;
  }

  let viewer = null;
  const TURN = { front: 0, side: 0.75, back: Math.PI };
  const bakeCache = {
    get: async (key) => (await Store3D.get('bakes', key))?.data,
    put: async (key, data) => {
      const id = key.split('|')[1], old = (await Store3D.keys('bakes')).filter((k) => k !== key), same = old.filter((k) => k.split('|')[1] === id && k.split('|')[0] === key.split('|')[0]);
      for (const k of same.length ? same : old.slice(0, Math.max(0, old.length - 80))) await Store3D.remove('bakes', k);
      await Store3D.putSoft('bakes', { id: key, data });
    },
  };
  function pieces3d(items) {
    return Object.entries(items).filter(([, it]) => it).map(([slot, it]) => {
      const row = specOf(it), cloth = !row && it.texture && it.pattern !== 'plain' && ['top', 'bottom', 'dress', 'outer'].includes(typeById[it.type]?.cat) ? it.texture : null;
      return {
        slot, item: it, kind: Spec3D.kindOf(it.type), spec: row?.spec || null, picture: () => Pic.square(it), texture: cloth,
        key: row ? `|${it.id}|${row.sig}:${row.updatedAt}` : `|std|${it.type}:${it.color}:${it.pattern}:${cloth ? `${it.id}:${Spec3D.sig(it)}` : ''}`,
      };
    });
  }
  function give3dUp(err) { // 3Dが動かない端末では、コラージュに切り替えて使い続ける
    console.warn(err);
    viewer?.dispose();
    viewer = null;
    if (state.no3d) return;
    if (err?.code === 'load') { // 圏外などで部品がないだけなら、「3D」を押して試し直せるようにする
      if (artMode() !== '3d') return;
      state.artMode2 = artMode2d();
      toast('3Dの部品を読み込めないため、写真で表示します');
      App.render();
      return;
    }
    state.no3d = true;
    toast('この端末では3Dを表示できないため、写真で表示します');
    App.render();
  }
  async function mountStage() {
    const el = $('#stage');
    if (!el) { viewer?.cancel(); if (viewer) viewer.wanted = null; return; }
    const look = state.proposal.looks[Math.min(state.look3d, state.proposal.looks.length - 1)], owner = state.owner, pieces = pieces3d(look.items);
    const key = [owner, el.dataset.bg, ...pieces.map((p) => p.slot + p.key)].join('/');
    try {
      await Lazy.load('Closet3D');
      if (!el.isConnected) return;
      const mobile = aiEnv().mobile;
      if (!viewer) { viewer = new Closet3D.Viewer({ mobile }); viewer.onLost = () => give3dUp(new Error('描画が止まりました')); }
      viewer.mount(el);
      viewer.canvas.setAttribute('aria-label', `コーデの3D: ${lookNames(look)}。左右キーで回転、+と-で拡大・縮小`);
      if (viewer.shown === key) { viewer.cancel(); viewer.wanted = null; el.classList.add('ready'); return; }
      if (viewer.wanted === key) return;
      viewer.wanted = key;
      await viewer.show(pieces, { gender: owner, size: mobile ? 512 : 768, cache: bakeCache, background: el.dataset.bg });
      viewer.shown = key;
      viewer.wanted = null;
      $('#stage')?.classList.add('ready');
    } catch (err) {
      if (window.Closet3D && err instanceof Closet3D.Stale) return;
      give3dUp(err);
    }
  }

  Object.assign(App, { specOf, stageHTML, TURN, mountStage });
  Object.defineProperty(App, 'viewer', { get: () => viewer }); // 差しかわるので、いつも App.viewer で読む
})(window.App);
