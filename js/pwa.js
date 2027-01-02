// 保存データの保護、Service Worker の登録、更新の案内
// 先に読み込むもの: lazy.js, state.js
(function (App) {
  const { $, state } = App;

  // ---- 保存データの保護 ----
  const STORAGE_NOTES = {
    protected: 'この端末の保存データは保護されています(空き容量が減っても、ブラウザが自動で消すことはありません)。',
    unprotected: 'この端末の保存データは保護されていません。空き容量が減ると、ブラウザに消されることがあります。バックアップを保存しておくことをおすすめします。',
    unknown: 'このブラウザでは、保存データを保護できるか分かりません。バックアップを保存しておくことをおすすめします。',
  };
  const storageNoteHTML = () => `<p class="small" id="storage-note" style="margin:0 0 10px${state.storageProtection === 'protected' ? '' : ';color:var(--warn)'}">${STORAGE_NOTES[state.storageProtection]}</p>`;

  function showProtection(value) {
    state.storageProtection = value;
    const el = $('#storage-note'); // 全体を描き直すと入力中の内容が消えるので、この行だけを書きかえる
    if (el) el.outerHTML = storageNoteHTML();
  }

  async function protectStorage() {
    const storage = navigator.storage;
    if (!storage?.persist) return;
    try {
      if (await storage.persisted?.()) { showProtection('protected'); return; }
      showProtection('unprotected'); // 許可の確認が出るブラウザでは、答えるまで結果が返らないので、先に今の状態を出す
      showProtection((await storage.persist()) ? 'protected' : 'unprotected');
    } catch (err) { console.warn(err); }
  }

  // ---- Service Worker ----
  let registration = null;
  let applying = false; // この画面で「再読み込み」を押したか

  const hasWorker = () => 'serviceWorker' in navigator && location.protocol.startsWith('http');

  // 圏外でも使う大きな部品のうち、この画面で読み込んだものを保存してもらう
  const keepOffline = () => { if (hasWorker()) navigator.serviceWorker.controller?.postMessage({ type: 'cache', urls: Lazy.offlineFiles() }); };

  // 勝手には再読み込みしない(入力中の内容が消えるため)。押されたときだけ切り替える
  function offerUpdate() {
    const bar = $('#update-bar');
    bar.querySelector('button').onclick = () => {
      const waiting = registration?.waiting;
      if (!waiting) { location.reload(); return; }
      applying = true;
      waiting.postMessage({ type: 'skipWaiting' });
    };
    bar.hidden = false;
  }

  function watch(worker) {
    worker?.addEventListener('statechange', () => {
      if (worker.state === 'installed' && navigator.serviceWorker.controller) offerUpdate();
    });
  }

  function registerWorker() {
    if (!hasWorker()) return;
    const sw = navigator.serviceWorker;
    let controlled = !!sw.controller;
    sw.addEventListener('controllerchange', () => {
      if (applying) { applying = false; location.reload(); return; }
      if (controlled) offerUpdate(); // 別のタブで切り替えた。この画面は古いままなので、再読み込みを案内する
      controlled = true;
      keepOffline();
    });
    sw.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      registration = reg;
      if (reg.waiting && sw.controller) offerUpdate();
      watch(reg.installing);
      reg.addEventListener('updatefound', () => watch(reg.installing));
    }).catch((err) => console.warn(err));
  }

  Object.assign(App, { protectStorage, registerWorker, keepOffline, storageNoteHTML });
})(window.App);
