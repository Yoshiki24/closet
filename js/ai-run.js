// 写真のAIの動かし方(重い端末で止まらないようにする): 準備・状態・止まったときの切り替え
// 先に読み込むもの: db.js, ai-policy.js, ai.js, state.js
(function (App) {
  const { state, confirmBox, esc } = App;

  const INFLIGHT = 'closet-ai-inflight'; // 処理中の段階。アプリごと落ちても残るよう localStorage に書く
  const LAST_STOP = 'closet-ai-last-stop';
  const LAST_RUN = 'closet-ai-last-run'; // 前回の処理の方式と秒数(端末ごとの原因を確かめるため)
  const aiEnv = () => ({ mobile: AiPolicy.isMobile(navigator) });
  const aiModeName = (m) => (m === 'light' ? '軽量' : '高品質');

  async function refreshAiStatus() {
    Ai.mode = AiPolicy.effectiveMode(state.aiSetting, aiEnv());
    state.aiStatus = state.aiBlocked ? 'blocked' : await Ai.status();
    if (state.aiStatus === 'ready') state.aiSize = await Ai.sizeMB().catch(() => 0);
  }

  function readLastStop() {
    try { return JSON.parse(localStorage.getItem(LAST_STOP)); } catch { return null; }
  }

  function readLastRun() {
    try {
      const v = JSON.parse(localStorage.getItem(LAST_RUN));
      return v && v.device && typeof v.ms === 'number' && ['light', 'high'].includes(v.mode) ? v : null;
    } catch { return null; }
  }

  // 止まったとき: 高品質なら軽量へ、軽量で続けて止まったらAIを止める
  async function aiFailed(stop) {
    const next = AiPolicy.afterFailure({ mode: stop.mode, lightFailures: state.aiLightFailures });
    state.aiSetting = next.setting;
    state.aiLightFailures = next.lightFailures;
    state.aiBlocked = next.blocked;
    state.aiStop = { ...stop, at: stop.at || Date.now() };
    try { localStorage.setItem(LAST_STOP, JSON.stringify(state.aiStop)); } catch {}
    await DB.setMeta('aiSetting', state.aiSetting);
    await DB.setMeta('aiLightFailures', state.aiLightFailures);
    await DB.setMeta('aiBlocked', state.aiBlocked);
    state.aiAsked = false;
    await refreshAiStatus();
  }

  // 前回アプリが処理の途中で閉じていたら、その端末は重すぎたとみなして軽くする
  async function checkPreviousCrash() {
    const rec = AiPolicy.parseInflight(localStorage.getItem(INFLIGHT));
    localStorage.removeItem(INFLIGHT);
    if (!rec) return;
    await aiFailed({ ...rec, reason: 'closed' });
    const what = AiPolicy.stepLabel(rec.step);
    const next = state.aiBlocked
      ? 'この端末ではAIを止め、簡易の切り抜きで登録するようにしました。設定の「写真のAI」から、もう一度試せます。'
      : `次からは、軽いAI(軽量モード・約${AiPolicy.downloadMB('light')}MB)で処理します。`;
    await new Promise((resolve) => {
      confirmBox.innerHTML = `<p><strong>前回、写真の${esc(what)}の途中でアプリが止まりました</strong></p><p class="small">${aiModeName(rec.mode)}モードのAIが、この端末には重すぎたようです。${next}</p>
        <div class="btn-row"><button class="btn primary" type="button">閉じる</button></div>`;
      confirmBox.querySelector('button').addEventListener('click', () => { confirmBox.close(); resolve(); });
      confirmBox.oncancel = () => resolve();
      confirmBox.showModal();
    });
  }

  async function prepareAi(onProgress) {
    await Ai.prepare(onProgress);
    state.aiStatus = await Ai.status();
    state.aiSize = await Ai.sizeMB().catch(() => 0);
  }

  function askPrepare() {
    return new Promise((resolve) => {
      confirmBox.innerHTML = `<p><strong>AIを準備します(約${AiPolicy.downloadMB(Ai.mode)}MB・初回だけ)</strong></p>
        <p class="small muted">写真の向きと背景の切り抜きを自動で直し、種類・色・柄などを判別して入力します。写真は外部に送りません。Wi-Fiでの準備をおすすめします。</p>
        <div class="btn-row"><button class="btn" type="button" data-act="ai-later">あとで</button><button class="btn primary" type="button" data-act="ai-prepare">準備する</button></div>`;
      confirmBox.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { confirmBox.close(); resolve(b.dataset.act === 'ai-prepare' ? 'prepare' : 'later'); }));
      confirmBox.oncancel = () => resolve('later');
      confirmBox.showModal();
    });
  }

  Object.assign(App, {
    askPrepare, INFLIGHT, LAST_RUN, aiEnv, aiModeName, refreshAiStatus, readLastStop, readLastRun, aiFailed, checkPreviousCrash, prepareAi,
  });
})(window.App);
