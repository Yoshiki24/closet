// 画面の制御: 全体の描画・操作の受け付け・起動
// 先に読み込むもの: db.js, store3d.js, ai.js, weather.js, lazy.js, state.js, ui.js, item.js, log.js, propose.js, ai-run.js, stage.js, make-ui.js, today.js, form.js, intake.js, closet.js, settings.js, owner.js, backup.js
(function (App) {
  const {
    state, app, esc, sheet, $, DEFAULT_PROFILES, DEFAULT_PLACE, guarded, toast, confirmDialog, byId, itemName, forgetUrl, viewLog, storeLook,
    refreshProposal, applyManual, setPlace, loadWeather, prepareAi, refreshAiStatus, aiModeName, readLastStop, readLastRun, checkPreviousCrash,
    mountStage, TURN, specOf, openMake, countPicks, startMake, refreshItem3d, export3d, drop3d, import3d, loadSpecs, initMake, viewToday,
    openSwap, applySwap, closeSheet, changeCutLevel, touch, updateForm, onTypeChange, openItemForm, newDraft, undoRotate, editImage, saveDraft,
    nextQueuedOrClose, addPhotos, viewCloset, afterItemsChanged, addSamples, removeSamples, viewSettings, adjustText, switchOwner, changeLock,
    loadOwner, backup, restore,
  } = App;

  // ---- 描画: ヘッダー ----
  function render() {
    document.body.dataset.owner = state.owner;
    const p = state.profiles;
    const tabs = [['today', '今日のコーデ'], ['closet', 'クローゼット'], ['log', '記録'], ['settings', '設定']];
    const view = { today: viewToday, closet: viewCloset, log: viewLog, settings: viewSettings }[state.tab]();
    app.innerHTML = `
      <header class="top"><div class="wrap top-inner">
        <div class="brand">Closet</div>
        ${state.lockOwner
          ? `<div class="who"><span class="who-fixed" title="この端末は${esc(p[state.lockOwner].name)}専用です(設定で変更できます)">${esc(p[state.lockOwner].name)}</span></div>`
          : `<div class="who" role="group" aria-label="使う人を選ぶ">
          ${['him', 'her'].map((o) => `<button data-act="owner" data-id="${o}" aria-pressed="${state.owner === o}">${esc(p[o].name)}</button>`).join('')}
        </div>`}
        <nav class="tabs" aria-label="メニュー">
          ${tabs.map(([id, label]) => `<button data-act="tab" data-id="${id}" ${state.tab === id ? 'aria-current="page"' : ''}>${label}</button>`).join('')}
        </nav>
      </div></header>
      <main class="wrap">${view}</main>`;
    mountStage();
  }

  Object.assign(App, { render });

  // ---- イベント ----
  document.addEventListener('click', guarded(async (e) => {
    if (e.target === sheet) { closeSheet(); return; }
    const el = e.target.closest('[data-act], [data-color], [data-pattern], [data-style], [data-level], [data-cand]');
    if (!el) return;
    if (el.dataset.level) { await changeCutLevel(el.dataset.level); return; }
    if (el.dataset.color) { App.draft.color = el.dataset.color; touch('color'); updateForm(); return; }
    if (el.dataset.cand) {
      const t = el.dataset.cand;
      $('#f-type').value = t;
      onTypeChange(t);
      touch('type');
      sheet.querySelectorAll('.cand').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cand === t)));
      return;
    }
    if (el.dataset.pattern) {
      App.draft.pattern = el.dataset.pattern;
      touch('pattern');
      sheet.querySelectorAll('[data-pattern]').forEach((b) => b.setAttribute('aria-pressed', String(b === el)));
      updateForm();
      return;
    }
    if (el.dataset.style) {
      const s = el.dataset.style;
      App.draft.styles = App.draft.styles.includes(s) ? App.draft.styles.filter((x) => x !== s) : [...App.draft.styles, s];
      touch('styles');
      el.setAttribute('aria-pressed', String(App.draft.styles.includes(s)));
      return;
    }
    const { act, id } = el.dataset;
    const look = Number(el.dataset.look);
    switch (act) {
      case 'owner': if (!state.locking) await switchOwner(id); break;
      case 'lock': await changeLock(id === 'him' || id === 'her' ? id : null); break;
      case 'tab':
        state.tab = id;
        render();
        window.scrollTo(0, 0);
        break;
      case 'mood': state.mood = id; state.seed = 1; state.look3d = 0; refreshProposal(); break;
      case 'date': state.date = id; state.manual = null; state.seed = 1; state.look3d = 0; refreshProposal(); break;
      case 'reshuffle': state.seed += 1; state.look3d = 0; refreshProposal(); break;
      case 'art':
        state.artMode2 = id;
        await DB.setMeta('artMode2', id);
        if (id !== '3d') state.artMode = id;
        render();
        break;
      case 'look3d': state.look3d = look; render(); $(`[data-act="look3d"][data-look="${look}"]`)?.focus({ preventScroll: true }); break;
      case 'turn': App.viewer?.turn(TURN[id] ?? 0); break;
      case 'zoom': App.viewer?.zoom(id === 'in' ? 0.82 : 1.22); break;
      case 'make-open': openMake(); break;
      case 'make-pick': el.setAttribute('aria-pressed', String(el.getAttribute('aria-pressed') !== 'true')); countPicks(); break;
      case 'make-all': sheet.querySelectorAll('.make-pick').forEach((b) => b.setAttribute('aria-pressed', 'true')); countPicks(); break;
      case 'make-start': {
        const list = [...sheet.querySelectorAll('.make-pick[aria-pressed="true"]')].map((b) => byId(b.dataset.id)).filter(Boolean);
        closeSheet();
        await startMake(list);
        break;
      }
      case 'make-stop': window.Make3D?.stop(); break;
      case 'make-one': await startMake([byId(App.draft.id)]); break;
      case 'make-fix': {
        const note = $('#fix-note').value.trim(), it = byId(App.draft.id);
        if (!note) { toast('直してほしい所を書いてください'); break; }
        await startMake([it], { note, old: specOf(it).spec });
        break;
      }
      case 'make-drop': {
        const it = byId(App.draft.id);
        if (!(await confirmDialog('この服の3Dを消して、標準の形に戻します。服の写真と情報は残ります。', '戻す'))) break;
        state.specs.delete(it.id);
        await Store3D.remove('specs', it.id);
        refreshItem3d();
        break;
      }
      case 'export-3d': await export3d(); break;
      case 'import-3d': $('#file-3d').click(); break;
      case 'toggle-manual': state.manualOpen = !state.manualOpen; render(); break;
      case 'manual-kind': {
        const temp = Number($('#manual-temp').value);
        state.manualDraftKind = id;
        applyManual(temp, id);
        break;
      }
      case 'manual-apply': applyManual(Number($('#manual-temp').value), state.manual?.manualKind || state.manualDraftKind || 'sun'); break;
      case 'manual-clear': state.manual = null; refreshProposal(); break;
      case 'swap': openSwap(look, el.dataset.slot); break;
      case 'swap-pick': applySwap(look, el.dataset.slot, id); break;
      case 'wear': await storeLook(look, 'worn'); break;
      case 'save-look': await storeLook(look, 'saved'); break;
      case 'category': state.category = id; render(); break;
      case 'log-mode': state.logMode = id; render(); break;
      case 'pick-camera': $('#file-camera').click(); break;
      case 'pick-library': $('#file-library').click(); break;
      case 'add-blank': openItemForm(newDraft()); break;
      case 'edit': openItemForm(byId(id)); break;
      case 'close-sheet': closeSheet(); break;
      case 'undo-rotate': await undoRotate(); break;
      case 'open-editor': await editImage(); break;
      case 'ai-prepare':
        if (el.closest('#confirm')) break; // 登録時の確認ダイアログは askPrepare で扱う
        state.aiProgress = 0;
        render();
        try {
          let shown = -1;
          await prepareAi((r) => { const pct = Math.round(r * 100); if (pct !== shown) { shown = pct; state.aiProgress = r; if (state.tab === 'settings') render(); } });
          toast('AIを準備しました');
        } catch (err) {
          console.warn(err);
          toast('AIを準備できませんでした。通信を確認してください');
        }
        state.aiProgress = null;
        render();
        break;
      case 'ai-mode':
        state.aiSetting = ['auto', 'light', 'high'].includes(id) ? id : 'auto';
        await DB.setMeta('aiSetting', state.aiSetting);
        state.aiAsked = false;
        await refreshAiStatus();
        toast(`切り抜きを${aiModeName(Ai.mode)}モードにしました${state.aiStatus === 'none' ? '(次に写真を登録するときにAIを準備します)' : ''}`);
        render();
        break;
      case 'ai-unblock':
        state.aiBlocked = false;
        state.aiLightFailures = 0;
        await DB.setMeta('aiBlocked', false);
        await DB.setMeta('aiLightFailures', 0);
        state.aiAsked = false;
        await refreshAiStatus();
        render();
        break;
      case 'ai-remove':
        if (!(await confirmDialog('AIのモデルをこの端末から削除します。次に使うときは、もう一度取得が必要です。'))) return;
        await Ai.remove();
        await refreshAiStatus();
        render();
        break;
      case 'skip-photo':
        if (state.saving) break;
        state.saving = true;
        try { await nextQueuedOrClose(); } finally { state.saving = false; }
        break;
      case 'delete-item': {
        const it = App.draft;
        const q = state.queue;
        if (!(await confirmDialog(`「${itemName(it)}」を削除します。記録からも消えます。`))) return;
        state.queue = q;
        await DB.remove('items', it.id);
        forgetUrl(it.id);
        await drop3d(it.id);
        state.items = state.items.filter((x) => x.id !== it.id);
        closeSheet();
        toast('削除しました');
        afterItemsChanged();
        break;
      }
      case 'delete-look':
        if (!(await confirmDialog('この記録を削除します。'))) return;
        await DB.remove('looks', id);
        state.looks = state.looks.filter((l) => l.id !== id);
        render();
        refreshProposal();
        break;
      case 'sample': await addSamples(); break;
      case 'remove-samples':
        if (await confirmDialog('サンプルの服をすべて削除します。')) await removeSamples();
        break;
      case 'backup': await backup(id); break;
      case 'restore': $('#file-backup').click(); break;
      case 'pick-place': await setPlace(JSON.parse(el.dataset.place)); break;
    }
  }));

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'manual-temp') $('#manual-temp-out').textContent = `${t.value}℃`;
    if (t.id === 'f-warmth') { App.draft.warmth = Number(t.value); touch('warmth'); updateForm(); }
    if (t.id === 'f-name' && App.draft) App.draft.name = t.value;
    if (t.id === 'f-color') { App.draft.color = t.value; touch('color'); updateForm(); }
    if (t.id === 'adjust') $('#adjust-text').textContent = adjustText(Number(t.value));
  });

  document.addEventListener('change', guarded(async (e) => {
    const t = e.target;
    if (t.id === 'f-type') { onTypeChange(t.value); touch('type'); sheet.querySelectorAll('.cand').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cand === t.value))); }
    if (t.id === 'f-rain') { App.draft.rainOK = t.checked; touch('rainOK'); }
    if (t.id === 'f-rest' && App.draft) App.draft.resting = t.checked;
    if (t.id === 'f-fabric') { App.draft.useTexture = t.checked; updateForm(); }
    if (t.id === 'file-camera' || t.id === 'file-library') {
      const files = [...t.files];
      t.value = '';
      if (state.tab !== 'closet') { state.tab = 'closet'; render(); }
      await addPhotos(files);
    }
    if (t.id === 'file-3d') {
      const f = t.files[0];
      t.value = '';
      if (f) await import3d(f);
    }
    if (t.id === 'file-backup') {
      const f = t.files[0];
      t.value = '';
      if (f) await restore(f);
    }
    if (t.id === 'adjust') {
      state.profiles = { ...state.profiles, [state.owner]: { ...state.profiles[state.owner], adjust: Number(t.value) } };
      await DB.setMeta('profiles', state.profiles);
      refreshProposal();
    }
    if (t.id === 'name-him' || t.id === 'name-her') {
      const who = t.id.slice(5);
      state.profiles = { ...state.profiles, [who]: { ...state.profiles[who], name: t.value.trim() || DEFAULT_PROFILES[who].name } };
      await DB.setMeta('profiles', state.profiles);
      render();
    }
  }));

  document.addEventListener('submit', guarded(async (e) => {
    e.preventDefault();
    if (e.target.id === 'item-form') {
      await saveDraft();
    } else if (e.target.id === 'place-form') {
      const q = $('#place-q').value.trim();
      const box = $('#place-results');
      if (!q) return;
      box.innerHTML = '<p class="small muted">検索中…</p>';
      try {
        const results = await Weather.searchPlace(q);
        box.innerHTML = results.length
          ? results.map((r) => `<button class="search-result" data-act="pick-place" data-place="${esc(JSON.stringify(r))}">${esc(r.name)}<span class="muted small"> ${esc(r.admin)}</span></button>`).join('')
          : '<p class="small muted">見つかりませんでした。「宇部市」のように市区町村名で試してください。</p>';
      } catch {
        box.innerHTML = '<p class="small" style="color:var(--warn)">検索できませんでした。通信を確認してください。</p>';
      }
    }
  }));

  sheet.addEventListener('cancel', (e) => { e.preventDefault(); closeSheet(); });

  // ---- 起動 ----
  async function start() {
    state.owner = await DB.getMeta('owner', 'him');
    state.lockOwner = await DB.getMeta('lockOwner', null);
    if (state.lockOwner === 'him' || state.lockOwner === 'her') state.owner = state.lockOwner; else state.lockOwner = null;
    state.place = await DB.getMeta('place', DEFAULT_PLACE);
    state.artMode = await DB.getMeta('artMode', null);
    state.artMode2 = await DB.getMeta('artMode2', null);
    await loadSpecs();
    await initMake();
    const saved = await DB.getMeta('profiles', null);
    if (saved) state.profiles = { him: { ...DEFAULT_PROFILES.him, ...saved.him }, her: { ...DEFAULT_PROFILES.her, ...saved.her } };
    await loadOwner();
    state.aiSetting = await DB.getMeta('aiSetting', 'auto');
    state.aiLightFailures = Number(await DB.getMeta('aiLightFailures', 0)) || 0;
    state.aiBlocked = (await DB.getMeta('aiBlocked', false)) === true;
    state.aiStop = readLastStop();
    state.aiLast = readLastRun();
    await refreshAiStatus().catch(() => { state.aiStatus = 'unsupported'; });
    render();
    await checkPreviousCrash();
    render();
    await loadWeather(false);
    refreshProposal();
    if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      // 画面が出たあとで、圏外でも使う部品を保存してもらう。Service Worker が入れ替わったときも頼み直す
      const keepOffline = () => navigator.serviceWorker.controller?.postMessage({ type: 'cache', urls: Lazy.offlineFiles() });
      navigator.serviceWorker.addEventListener('controllerchange', keepOffline);
      keepOffline();
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }
  start().catch((err) => {
    console.error(err);
    app.innerHTML = `<div class="wrap" style="padding:40px 20px"><div class="card"><h2>起動できませんでした</h2><p>このブラウザではデータを保存できないようです。プライベートブラウズを解除するか、別のブラウザで開いてください。</p></div></div>`;
  });
})(window.App);
