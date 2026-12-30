// 着た記録と保存したコーデ: 集計・保存・記録の画面
// 先に読み込むもの: catalog.js, figure.js, db.js, state.js, ui.js, item.js
// 後で読み込むもの(動くときに App.名前 で呼ぶ): propose.js の weatherForDate・weatherKind / app.js の render
(function (App) {
  const { MOODS } = Catalog;
  const { state, localDate, uid, fmtDate, SLOTS, esc, toast, byId, itemName, lookArt, artMode2d } = App;

  const wornLooks = () => state.looks.filter((l) => l.kind === 'worn').sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);
  const wearInfo = () => {
    const count = {}, last = {};
    for (const l of wornLooks()) {
      for (const id of Object.values(l.items)) {
        count[id] = (count[id] || 0) + 1;
        if (!last[id] || last[id] < l.date) last[id] = l.date;
      }
    }
    return { count, last };
  };

  const logDate = () => (state.manual ? localDate() : state.date);
  const idMap = (items) => Object.fromEntries(Object.entries(items).filter(([, v]) => v).map(([k, v]) => [k, v.id]));
  function sameItems(saved, items) {
    const a = idMap(items);
    const ka = Object.keys(a), kb = Object.keys(saved);
    return ka.length === kb.length && ka.every((k) => saved[k] === a[k]);
  }

  async function storeLook(idx, kind) {
    const look = state.proposal.looks[idx];
    const w = App.weatherForDate();
    const rec = {
      id: uid(), owner: state.owner, kind, date: logDate(), createdAt: Date.now(), mood: state.mood,
      items: idMap(look.items),
      weather: { tMax: w.tMax, tMin: w.tMin, kind: App.weatherKind(w) },
    };
    await DB.put('looks', rec);
    state.looks.push(rec);
    toast(kind === 'worn' ? `${fmtDate(rec.date)}のコーデとして記録しました` : 'コーデを保存しました');
    App.render();
  }

  function viewLog() {
    const mode = state.logMode;
    const list = mode === 'worn' ? wornLooks() : state.looks.filter((l) => l.kind === 'saved').sort((a, b) => b.createdAt - a.createdAt);
    const cards = list.map((l) => {
      const look = {};
      for (const [slot, id] of Object.entries(l.items)) { const it = byId(id); if (it) look[slot] = it; }
      const names = SLOTS.filter((s) => look[s.key]).map((s) => itemName(look[s.key]));
      const missing = Object.keys(l.items).length - Object.keys(look).length;
      const mood = MOODS.find((m) => m.id === l.mood)?.label;
      const sub = [l.weather ? `${Math.round(l.weather.tMax)}/${Math.round(l.weather.tMin)}℃` : '', mood].filter(Boolean).join(' ・ ');
      return `<article class="log">
        <div class="log-art" style="background:${Figure.backdropColor(l.weather?.kind || 'none')}">${lookArt(look, { weather: l.weather?.kind || 'none', label: names.join('、'), mode: artMode2d() })}</div>
        <div><h3>${esc(fmtDate(l.date))}</h3>
          <div class="muted small">${esc(sub)}</div>
          <ul>${names.map((x) => `<li>${esc(x)}</li>`).join('')}${missing ? `<li>(削除した服 ${missing}点)</li>` : ''}</ul>
          <button class="linklike small" data-act="delete-look" data-id="${esc(l.id)}">削除</button>
        </div></article>`;
    }).join('');
    return `<div class="closet-head"><h1>記録</h1></div>
      <div class="chips" role="group" aria-label="記録の種類">
        <button class="chip" data-act="log-mode" data-id="worn" aria-pressed="${mode === 'worn'}">着た服</button>
        <button class="chip" data-act="log-mode" data-id="saved" aria-pressed="${mode === 'saved'}">保存したコーデ</button>
      </div>
      ${list.length ? `<div class="log-grid">${cards}</div>` : `<div class="card empty" style="margin-top:16px"><p class="muted">${mode === 'worn' ? '提案から「これを着る」を押すと、ここに残ります。最近着た服は、次の提案で控えめになります。' : '提案から「保存」を押すと、ここに残ります。'}</p></div>`}`;
  }

  Object.assign(App, { wearInfo, logDate, sameItems, viewLog, storeLook });
})(window.App);
