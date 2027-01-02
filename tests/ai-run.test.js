// ai-run.js の状態確認が、容量の計算や応答しない保存先を待ち続けないことのテスト
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const never = () => new Promise(() => {});

function setup(ai) {
  const el = { textContent: '' };
  const App = { state: { aiStatus: 'none', aiSetting: 'auto', aiBlocked: false }, $: () => el };
  globalThis.AiPolicy = require('../js/ai-policy.js');
  globalThis.Ai = ai;
  new Function('window', 'navigator', fs.readFileSync(path.join(__dirname, '../js/ai-run.js'), 'utf8'))({ App }, { userAgent: 'x' });
  return { App, el };
}

test('AIの状態: 容量は待たずに返し、分かってから反映する', async () => {
  let done;
  const { App, el } = setup({ status: async () => 'ready', sizeMB: () => new Promise((r) => { done = r; }) });
  await App.refreshAiStatus();
  assert.equal(App.state.aiStatus, 'ready');
  assert.equal(App.state.aiSize, undefined);
  done(66);
  await new Promise(setImmediate);
  assert.equal(App.state.aiSize, 66);
  assert.equal(el.textContent, '(66MB)');
});

test('AIの状態: 保存先が応答しなければ、時間の上限で今の値のまま進む', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { App } = setup({ status: never, sizeMB: never });
  const work = App.refreshAiStatus();
  t.mock.timers.tick(3000);
  await work;
  assert.equal(App.state.aiStatus, 'none');
});
