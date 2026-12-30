// 「今日のコーデ」の画面: 天気・気分・提案のカードと、服の入れ替え
// 先に読み込むもの: catalog.js, recommend.js, figure.js, weather.js, state.js, item.js, log.js, propose.js, stage.js
// 後で読み込むもの(動くときに App.名前 で呼ぶ): form.js の closeSheet / app.js の render
(function (App) {
  const { MOODS } = Catalog;
  const {
    state, esc, localDate, fmtDate, SLOTS, sheet, WEATHER_ICONS, can3d, artMode, lookNames, lookArt, picHTML, itemName, typeLabel, byId, logDate,
    sameItems, weatherForDate, weatherKind, context, stageHTML,
  } = App;

  function viewToday() {
    const p = state.profiles[state.owner];
    if (!state.items.length) {
      return `<div class="card empty">
        <h2>${esc(p.name)}のクローゼットはまだ空です</h2>
        <p class="muted">服の写真を登録すると、天気と気分に合わせたコーデを提案します。</p>
        <div class="btn-row">
          <button class="btn primary" data-act="tab" data-id="closet">写真を登録する</button>
          <button class="btn" data-act="sample">サンプルの服で試す</button>
        </div></div>`;
    }
    return `<section class="today-head">
      ${weatherCard()}
      <div class="card">
        <h2 class="section-title">今日の気分は?</h2>
        <div class="chips" role="group" aria-label="気分">
          ${MOODS.map((m) => `<button class="chip" data-act="mood" data-id="${m.id}" aria-pressed="${state.mood === m.id}">${m.label}</button>`).join('')}
        </div>
        <p class="mood-note">${esc(MOODS.find((m) => m.id === state.mood).note)}</p>
      </div>
    </section>
    ${proposalsHTML()}`;
  }

  function weatherCard() {
    const w = weatherForDate();
    const upcoming = state.forecast.filter((d) => d.date >= localDate());
    const dates = upcoming.slice(0, 7).map((d, i) => {
      const label = d.date === localDate() ? '今日' : i === 1 && upcoming[0].date === localDate() ? '明日' : fmtDate(d.date);
      return `<button class="chip" data-act="date" data-id="${d.date}" aria-pressed="${!state.manual && d.date === state.date}">${label}</button>`;
    }).join('');
    let main = '';
    if (w) {
      const kind = weatherKind(w);
      const facts = [];
      if (!state.manual) facts.push(`降水確率 ${Math.round(w.precipProb)}%`, `最大風速 ${Math.round(w.windMax)}m/s`);
      facts.push(`体感 ${Math.round(w.feelMin)}〜${Math.round(w.feelMax)}℃`);
      main = `<div class="weather-main">
          <svg class="w-icon" viewBox="0 0 48 48" aria-hidden="true">${WEATHER_ICONS[kind]}</svg>
          <div><div class="w-temp">${Math.round(w.tMax)}℃<small>/ ${Math.round(w.tMin)}℃</small></div>
          <div class="muted small">${state.manual ? '手入力の天気' : Weather.label(w.code)}</div></div>
        </div>
        <div class="w-facts">${facts.map((f) => `<span>${f}</span>`).join('')}</div>`;
    } else if (state.weatherLoading) {
      main = '<p class="muted">天気を取得しています…</p>';
    } else {
      main = '<p class="muted">この日の天気がありません。気温を手入力してください。</p>';
    }
    return `<div class="card">
      <div class="place-line">
        <span class="muted">${esc(state.place.name)}${state.place.admin ? `(${esc(state.place.admin)})` : ''}</span>
        <span><button class="linklike" data-act="tab" data-id="settings">場所を変える</button></span>
      </div>
      ${dates ? `<div class="chips dates" role="group" aria-label="日付">${dates}</div>` : ''}
      ${main}
      ${state.weatherError ? `<p class="small" style="color:var(--warn);margin:8px 0 0">${esc(state.weatherError)}</p>` : ''}
      <div class="small" style="margin-top:6px"><button class="linklike" data-act="toggle-manual" aria-expanded="${state.manualOpen}">${state.manualOpen ? '手入力を閉じる' : '気温を手入力する'}</button></div>
      ${state.manualOpen ? manualForm() : ''}
    </div>`;
  }

  function manualForm() {
    const m = state.manual || { tMax: 20, manualKind: 'sun' };
    return `<div class="manual">
      <label><span>日中の気温</span><input type="range" id="manual-temp" min="-5" max="38" value="${Math.round(m.tMax)}"><output id="manual-temp-out">${Math.round(m.tMax)}℃</output></label>
      <div class="chips" role="group" aria-label="手入力の天気">
        ${[['sun', '晴れ'], ['cloud', 'くもり'], ['rain', '雨'], ['snow', '雪']].map(([id, label]) => `<button class="chip" data-act="manual-kind" data-id="${id}" aria-pressed="${m.manualKind === id}">${label}</button>`).join('')}
      </div>
      <div class="btn-row">
        <button class="btn" data-act="manual-apply">この条件で提案</button>
        ${state.manual ? '<button class="btn" data-act="manual-clear">予報に戻す</button>' : ''}
      </div></div>`;
  }

  function proposalsHTML() {
    const pr = state.proposal;
    if (!pr) return '';
    if (!pr.looks.length) {
      const msg = pr.missing.length
        ? `コーデを組むには、${pr.missing.join('と')}の登録が必要です。`
        : '今の条件に合う組み合わせが見つかりませんでした。お休み中の服を戻すか、服を追加してください。';
      return `<div class="card empty"><h2>もう少し服を登録しましょう</h2><p class="muted">${esc(msg)}</p>
        <div class="btn-row"><button class="btn primary" data-act="tab" data-id="closet">クローゼットを開く</button></div></div>`;
    }
    const w = weatherForDate();
    const dateTitle = state.manual ? '手入力の天気' : state.date === localDate() ? '今日' : fmtDate(state.date);
    return `<div class="looks-head">
        <h2 class="section-title" style="margin:0">${esc(dateTitle)}の提案<span class="muted small" style="font-family:var(--sans);font-weight:400;margin-left:8px">体感 約${Math.round(pr.cond.feel)}℃ で計算</span></h2>
        <div class="art-switch">
          <div class="chips" role="group" aria-label="提案の見せ方">
            ${can3d() ? `<button class="chip" data-act="art" data-id="3d" aria-pressed="${artMode() === '3d'}">3D</button>` : ''}
            <button class="chip" data-act="art" data-id="collage" aria-pressed="${artMode() === 'collage'}">写真コラージュ</button>
            <button class="chip" data-act="art" data-id="illust" aria-pressed="${artMode() === 'illust'}">イラスト</button>
          </div>
          <button class="btn" data-act="reshuffle">別の提案を見る</button>
        </div>
      </div>
      ${artMode() === '3d' ? stageHTML(pr.looks, w) : `<div class="looks">${pr.looks.map((l, i) => lookCard(l, i, w)).join('')}</div>`}`;
  }

  function lookCard(look, idx, w) {
    const kind = weatherKind(w);
    const cond = Recommend.conditions(w, state.profiles[state.owner].adjust || 0);
    const names = lookNames(look);
    const art = lookArt(look.items, { weather: kind, umbrella: cond.rainy && !cond.snowy, label: `コーデ${idx + 1}: ${names}` });
    return `<article class="look">
      <div class="look-art" style="background:${Figure.backdropColor(kind)}">${art}<span class="look-no">No.${idx + 1}</span></div>
      ${lookBody(look, idx)}</article>`;
  }

  function lookBody(look, idx) {
    const cond = Recommend.conditions(weatherForDate(), state.profiles[state.owner].adjust || 0);
    const swappable = SLOTS.filter((s) => {
      if (s.key === 'dress') return !!look.items.dress;
      if (s.key === 'top' || s.key === 'bottom') return !look.items.dress;
      return true;
    });
    const rows = swappable.map((s) => {
      const it = look.items[s.key];
      if (!it) {
        return '';
      }
      return `<button class="piece" data-act="swap" data-look="${idx}" data-slot="${s.key}">
        <span class="pic">${picHTML(it)}</span>
        <span class="piece-name">${esc(itemName(it))}<small>${s.label}</small></span>
        <span class="swap">入れ替え</span></button>`;
    }).join('');
    const addable = swappable.filter((s) => !look.items[s.key] && state.items.some((x) => Recommend.slotOf(x) === s.key));
    const adds = addable.map((s) => `<button class="chip" data-act="swap" data-look="${idx}" data-slot="${s.key}">＋ ${s.label}</button>`).join('');
    const worn = state.looks.some((l) => l.kind === 'worn' && l.date === logDate() && sameItems(l.items, look.items));
    return `<div class="look-body">
        ${look.reasons.length ? `<ul class="reasons">${look.reasons.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
        ${look.warnings.length ? `<ul class="warns">${look.warnings.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
        ${cond.rainy ? `<ul class="warns" style="background:#e4ecf0;color:#3d5a6c"><li>${cond.snowy ? '雪の予報です。滑りにくい靴で' : '雨の予報です。傘を忘れずに'}</li></ul>` : ''}
        <div class="pieces">${rows}</div>
        ${adds ? `<div class="add-slots">${adds}</div>` : ''}
        <div class="look-actions">
          <button class="btn ${worn ? 'worn' : 'primary'}" data-act="wear" data-look="${idx}" ${worn ? 'disabled' : ''}>${worn ? '記録しました' : 'これを着る'}</button>
          <button class="btn" data-act="save-look" data-look="${idx}">保存</button>
        </div>
      </div>`;
  }

  // ---- 入れ替え ----
  function openSwap(lookIdx, slotKey) {
    const look = state.proposal.looks[lookIdx];
    const slot = SLOTS.find((s) => s.key === slotKey);
    const list = state.items.filter((it) => Recommend.slotOf(it) === slotKey);
    const ctx = context();
    const cond = Recommend.conditions(ctx.weather, ctx.adjust);
    const scored = list.map((it) => {
      const trial = { ...look.items, [slotKey]: it };
      return { it, s: Recommend.evaluate(trial, ctx).score, ng: Recommend.hardNG(it, cond) };
    }).sort((a, b) => (a.ng - b.ng) || (b.s - a.s));
    const optional = !['top', 'bottom', 'dress'].includes(slotKey);
    sheet.innerHTML = `<div class="sheet-head"><h2 id="sheet-title">${slot.label}を選ぶ</h2><button class="close" data-act="close-sheet" aria-label="閉じる">×</button></div>
      <div class="sheet-body">
        <p class="small muted choice-note">合わせやすい順に並べています。</p>
        <div class="choices">
          ${optional ? `<button class="item" data-act="swap-pick" data-look="${lookIdx}" data-slot="${slotKey}" data-id=""><div class="item-pic choice-none">なし</div><div class="item-text"><div class="item-name">合わせない</div></div></button>` : ''}
          ${scored.map(({ it, ng }) => `<button class="item ${it.resting ? 'resting' : ''}" data-act="swap-pick" data-look="${lookIdx}" data-slot="${slotKey}" data-id="${esc(it.id)}">
            <div class="item-pic">${picHTML(it)}${it.resting ? '<span class="badge">お休み中</span>' : ng ? '<span class="badge">気温に合わない</span>' : ''}</div>
            <div class="item-text"><div class="item-name">${esc(itemName(it))}</div><div class="item-sub">${esc(typeLabel(it))}</div></div></button>`).join('')}
        </div>
      </div>`;
    if (!sheet.open) sheet.showModal();
  }

  function applySwap(lookIdx, slotKey, id) {
    const look = state.proposal.looks[lookIdx];
    const items = { ...look.items };
    if (id) items[slotKey] = byId(id); else delete items[slotKey];
    const ev = Recommend.evaluate(items, context());
    state.proposal.looks[lookIdx] = { items, score: ev.score, reasons: ev.reasons, warnings: ev.warnings };
    App.closeSheet();
    App.render();
  }

  Object.assign(App, { viewToday, lookBody, openSwap, applySwap });
})(window.App);
