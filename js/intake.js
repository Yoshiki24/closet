// 写真の取り込み: 1枚ずつ処理して登録画面へ渡す。次の写真の先回りもする
// 先に読み込むもの: db.js, ai-policy.js, ai.js, lazy.js, state.js, ui.js, ai-run.js, form.js
(function (App) {
  const {
    state, NO_EDIT, sheet, esc, progressBar, toast, INFLIGHT, LAST_RUN, aiFailed, refreshAiStatus, askPrepare, prepareAi, closeSheet,
    openItemForm, draftFromResult,
  } = App;

  // 写真1枚を処理する。AIが準備済みならAI、だめなら自作の切り抜き
  async function processPhoto(file, onStep = () => {}) {
    await Lazy.load('Photo');
    const photo = await Photo.normalize(file);
    if (state.aiStatus === 'ready') {
      const mode = Ai.mode;
      let step = 0;
      const mark = () => { try { localStorage.setItem(INFLIGHT, JSON.stringify({ step, mode, at: Date.now() })); } catch {} };
      try {
        await Promise.all([Lazy.load('AiMap'), Ai.load()]);
        mark();
        const t0 = performance.now();
        const r = await Ai.analyze(photo, (s, label) => { step = s; mark(); onStep(s, label); });
        localStorage.removeItem(INFLIGHT);
        state.aiLast = { device: r.device, mode: r.mode, ms: Math.round(performance.now() - t0) };
        try { localStorage.setItem(LAST_RUN, JSON.stringify(state.aiLast)); } catch {}
        if (mode === 'light' && state.aiLightFailures) { state.aiLightFailures = 0; DB.setMeta('aiLightFailures', 0); }
        const edit = { ...NO_EDIT, rotate: r.rotate };
        const composed = await Photo.compose(photo, { edit, mask: r.mask });
        const values = AiMap.toFormValues(r.ranks);
        return {
          photo, ...composed, mask: r.mask, edit, cutoutLevel: 'ai', analyzed: 1, values,
          ai: { version: 1, method: 'ai', typeTop: values.typeTop, patternTop: r.ranks.pattern.slice(0, 3).map((x) => ({ pattern: x.id, score: x.score })), confident: values.confident },
          notice: { rotated: r.rotate !== 0, text: 'AIで切り抜きました' },
        };
      } catch (err) {
        console.warn(err);
        localStorage.removeItem(INFLIGHT);
        // 重すぎた兆候のときだけ軽くする。ほかのエラーは今回の写真だけ簡易の切り抜きにする
        const overload = AiPolicy.isOverload(err);
        if (overload) await aiFailed({ step, mode, reason: String(err?.message || err).slice(0, 120) });
        const fb = await Photo.reanalyze(photo, 'normal');
        const after = !overload ? '' : state.aiBlocked ? 'この端末ではAIを止めました' : mode === 'high' ? '次からは軽量モードで処理します' : '';
        return { photo, ...fb, ai: { version: 1, method: 'fallback' }, notice: { text: `AIが${AiPolicy.stepLabel(step)}の途中で止まったため、簡易の切り抜きで登録します${after ? `(${after})` : ''}` } };
      }
    }
    onStep(2, '背景を切り抜いています');
    const fb = await Photo.reanalyze(photo, 'normal');
    const why = state.aiStatus === 'blocked' ? 'この端末ではAIを止めているため、簡易の切り抜きで登録します' : 'AIを使わず、簡易の切り抜きで登録します(AIは設定から準備できます)';
    return { photo, ...fb, ai: { version: 1, method: 'fallback' }, notice: { text: why } };
  }

  function showProgress(text, ratio = null) {
    sheet.innerHTML = `<div class="sheet-head"><h2 id="sheet-title">写真を読み込んでいます</h2><button class="close" data-act="close-sheet" aria-label="閉じる">×</button></div>
      <div class="sheet-body proc"><p role="status">${esc(text)}</p>${ratio === null ? '<div class="progress busy"><span></span></div>' : progressBar(ratio)}</div>`;
    if (!sheet.open) sheet.showModal();
  }

  async function nextQueuedOrClose() {
    const next = state.queue.shift();
    if (!next) { closeSheet(); return; }
    const pre = state.prefetch && state.prefetch.file === next && state.prefetch.owner === state.owner ? state.prefetch.promise : null;
    state.prefetch = null;
    await openPhoto(next, pre);
  }

  // 表示中の写真を入力している間に、次の写真を裏で処理しておく(Worker で動くときだけ)
  function startPrefetch() {
    if (!state.queue.length || state.prefetch || !Ai.usesWorker()) return;
    const file = state.queue[0];
    const promise = processPhoto(file);
    promise.catch(() => {});
    state.prefetch = { file, owner: state.owner, promise };
  }

  async function openPhoto(file, pre = null) {
    const token = ++state.procToken;
    const owner = state.owner;
    try {
      showProgress(pre ? '次の写真を準備しています' : '写真を読み込んでいます');
      const result = await (pre || processPhoto(file, (step, label) => { if (token === state.procToken) showProgress(step ? `${step}/3 ${label}` : label); }));
      if (token !== state.procToken || owner !== state.owner) return; // 閉じた、または人を切り替えた
      openItemForm(draftFromResult(result));
      startPrefetch();
    } catch (err) {
      console.warn(err);
      if (token !== state.procToken) return;
      if (err?.code === 'load') { closeSheet(); toast(err.message); return; } // 部品がないので、残りの写真も処理できない
      toast('この写真は読み込めませんでした');
      await nextQueuedOrClose();
    }
  }

  async function addPhotos(files) {
    const list = [...files].filter((f) => f.type.startsWith('image/') || !f.type);
    if (!list.length) return;
    const token = ++state.procToken, owner = state.owner;
    const active = () => token === state.procToken && owner === state.owner; // 閉じた、または人を切り替えたら false
    await refreshAiStatus();
    if (!active()) return;
    if (state.aiStatus === 'none' && !state.aiAsked) {
      state.aiAsked = true;
      const answer = await askPrepare();
      if (!active()) return;
      if (answer === 'prepare') {
        try {
          showProgress('AIを準備しています 0%', 0);
          await prepareAi((r) => { if (active()) showProgress(`AIを準備しています ${Math.round(r * 100)}%`, r); });
        } catch (err) {
          console.warn(err);
          if (active()) state.aiStatus = 'failed';
        }
        if (!active()) return;
      }
    }
    state.queue = list.slice(1);
    state.prefetch = null;
    await openPhoto(list[0]);
    if (state.aiStatus === 'failed') await refreshAiStatus();
  }

  Object.assign(App, { nextQueuedOrClose, addPhotos });
})(window.App);
