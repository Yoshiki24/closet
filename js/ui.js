// 共通の画面部品: トースト・確認ダイアログ・お知らせ・進み具合・失敗の知らせ方
// 先に読み込むもの: state.js
// 後で読み込むもの(動くときに App.名前 で呼ぶ): form.js の draft
(function (App) {
  const { toastEl, confirmBox, sheet, esc } = App;

  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  const storageHint = (err) => (err?.name === 'QuotaExceededError' || /quota/i.test(err?.message || '')
    ? '端末の空き容量が足りません。不要な写真やアプリを消して空きを作ってから、もう一度お試しください。'
    : 'もう一度お試しください。続くときは、アプリを開き直してください。');
  // シートを開いている間はトーストが後ろに隠れるため、ダイアログで知らせる
  async function storageFailed(err, title = err?.dbMode === 'readonly' ? 'データを読み込めませんでした' : '変更を保存できませんでした', note = '') {
    console.warn(err);
    if (confirmBox.open) { toast(`${title}。${storageHint(err)}`); return; }
    await tell(title, [note, storageHint(err), sheet.open && App.draft ? '入力中の内容は、この画面に残しています。' : ''].filter(Boolean));
  }
  // 使うときに読み込む部品(Lazy)を読み込めなかったとき
  async function loadFailed(err) {
    console.warn(err);
    if (sheet.open && !confirmBox.open) await tell('読み込めませんでした', [err.message]); else toast(err.message);
  }
  const guarded = (fn) => async (e) => {
    try { await fn(e); } catch (err) {
      if (err?.code === 'load') { await loadFailed(err); return; }
      if (!err?.dbMode) throw err;
      await storageFailed(err);
    }
  };

  function confirmDialog(message, okLabel = '削除する') {
    return new Promise((resolve) => {
      confirmBox.innerHTML = `<p>${esc(message)}</p><div class="btn-row"><button class="btn" value="no" type="button">やめる</button><button class="btn primary" value="ok" type="button">${esc(okLabel)}</button></div>`;
      confirmBox.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
        confirmBox.close();
        resolve(b.value === 'ok');
      }));
      confirmBox.oncancel = () => resolve(false);
      confirmBox.showModal();
    });
  }
  function tell(title, lines) {
    return new Promise((resolve) => {
      confirmBox.innerHTML = `<p><strong>${esc(title)}</strong></p><ul class="import-result">${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul><div class="btn-row"><button class="btn primary" type="button">閉じる</button></div>`;
      confirmBox.querySelector('button').addEventListener('click', () => { confirmBox.close(); resolve(); });
      confirmBox.oncancel = () => resolve();
      confirmBox.showModal();
    });
  }

  const progressBar = (r) => `<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(r * 100)}"><span style="width:${Math.round(r * 100)}%"></span></div>`;

  Object.assign(App, { toast, storageHint, storageFailed, guarded, confirmDialog, tell, progressBar });
})(window.App);
