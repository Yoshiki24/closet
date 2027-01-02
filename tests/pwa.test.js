// pwa.js の保存データの保護と更新の案内のテスト。ブラウザは仮のもの
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const target = () => { const on = {}; return { on, addEventListener: (t, fn) => { on[t] = fn; } }; };

function setup({ storage, controller = null, waiting = null } = {}) {
  const button = {}, bar = { hidden: true, querySelector: () => button };
  const seen = { reloaded: 0, posted: [] };
  const reg = { ...target(), installing: null, waiting: waiting && { postMessage: (m) => seen.posted.push(m) } };
  const serviceWorker = { ...target(), controller: controller && { postMessage() {} }, register: async () => reg };
  const App = { state: { storageProtection: 'unknown' }, $: (sel) => (sel === '#update-bar' ? bar : null) };
  const location = { protocol: 'https:', reload: () => { seen.reloaded++; } };
  new Function('window', 'navigator', 'location', 'Lazy', fs.readFileSync(path.join(__dirname, '../js/pwa.js'), 'utf8'))(
    { App }, { storage, serviceWorker }, location, { offlineFiles: () => [] });
  return { App, reg, serviceWorker, bar, button, seen };
}

test('保存データの保護: 結果を設定画面の文言に出し、保護されなければバックアップを勧める', async () => {
  for (const [persisted, persist, want] of [[true, false, 'protected'], [false, true, 'protected'], [false, false, 'unprotected']]) {
    const { App } = setup({ storage: { persisted: async () => persisted, persist: async () => persist } });
    await App.protectStorage();
    assert.equal(App.state.storageProtection, want);
    assert.equal(/バックアップ/.test(App.storageNoteHTML()), want !== 'protected');
  }
  const none = setup({});
  await none.App.protectStorage();
  assert.equal(none.App.state.storageProtection, 'unknown');
});

test('更新: 待っている版があれば案内し、押されるまで再読み込みしない', async () => {
  const t = setup({ controller: true, waiting: true });
  t.App.registerWorker();
  await new Promise(setImmediate);
  assert.equal(t.bar.hidden, false);
  assert.equal(t.seen.reloaded, 0);
  t.button.onclick();
  assert.deepEqual(t.seen.posted, [{ type: 'skipWaiting' }]);
  t.serviceWorker.on.controllerchange();
  assert.equal(t.seen.reloaded, 1);
});

test('更新: 初回の登録では案内も再読み込みもせず、別のタブの切り替えは案内だけする', async () => {
  const t = setup();
  t.App.registerWorker();
  await new Promise(setImmediate);
  t.serviceWorker.on.controllerchange();
  assert.equal(t.bar.hidden, true);
  t.serviceWorker.on.controllerchange();
  assert.equal(t.bar.hidden, false);
  assert.equal(t.seen.reloaded, 0);
});
