// form.js のAI切り抜き直し中に、画面を閉じる・別の服を開いたときのテスト。画面とAIは仮のもの
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const cloth = (id) => ({ id, owner: 'him', type: 'tshirt', name: '', color: '#ffffff', pattern: 'plain', warmth: 1, styles: [], photo: 'photo', cutout: `${id}の切り抜き`, cutoutOK: true });

function setup() {
  const el = () => ({ dataset: {}, style: {}, isConnected: true, classList: { toggle() {} }, firstElementChild: { classList: { toggle() {} } }, prepend() {}, setAttribute() {} });
  const sheet = { ...el(), open: false, querySelectorAll: () => [], showModal() { this.open = true; }, close() { this.open = false; } };
  const App = {
    uid: () => 'id', state: { owner: 'him', queue: [], procToken: 0, aiStatus: 'ready', profiles: { him: { name: '男性' } } }, safeColor: (c) => c,
    NO_EDIT: { rotate: 0, flip: false, crop: null }, sheet, esc: String, $: el, toast() {}, byId: () => null, forgetUrl() {}, itemName: () => '', item3dHTML: () => '',
  };
  let finish;
  Object.assign(globalThis, {
    Catalog: require('../js/catalog.js'), AiMap: { toFormValues: () => ({ typeTop: [], confident: {} }) },
    Figure: { thumb: () => '' }, Recommend: { slotOf: () => 'top' }, Pic: { make: async () => null }, Lazy: { load: async () => {} },
    Ai: { load: async () => {}, analyze: async () => ({ rotate: 0, mask: 'm', ranks: {} }) },
    Photo: { compose: () => new Promise((resolve, reject) => { finish = { resolve, reject }; }) },
  });
  URL.createObjectURL = () => 'blob:x';
  URL.revokeObjectURL = () => {};
  new Function('window', fs.readFileSync(path.join(__dirname, '../js/form.js'), 'utf8'))({ App });
  const composing = async () => { while (!finish) await new Promise(setImmediate); return finish; };
  return { App, composing };
}
const made = { cutout: 'aの新しい切り抜き', cutoutOK: true, color: '#000000' };

test('AIで切り抜き直す: 画像の合成中に別の服を開いたら、結果を捨てる', async (t) => {
  t.mock.method(console, 'warn', () => {});
  for (const end of ['resolve', 'reject']) {
    const { App, composing } = setup();
    App.openItemForm(cloth('a'));
    const work = App.changeCutLevel('ai'), finish = await composing();
    App.closeSheet();
    App.openItemForm(cloth('b'));
    finish[end](end === 'resolve' ? made : new Error('合成できない'));
    await work;
    assert.equal(App.draft.id, 'b');
    assert.equal(App.draft.cutout, 'bの切り抜き');
    assert.equal(App.draft.notice, undefined);
  }
});

test('AIで切り抜き直す: 閉じただけなら例外を出さず、開いたままなら反映する', async (t) => {
  const warn = t.mock.method(console, 'warn', () => {});
  const closed = setup();
  closed.App.openItemForm(cloth('a'));
  const work = closed.App.changeCutLevel('ai'), finish = await closed.composing();
  closed.App.closeSheet();
  finish.resolve(made);
  await work;
  assert.equal(closed.App.draft, null);
  assert.equal(warn.mock.callCount(), 0);

  const kept = setup();
  kept.App.openItemForm(cloth('a'));
  const work2 = kept.App.changeCutLevel('ai');
  (await kept.composing()).resolve(made);
  await work2;
  assert.equal(kept.App.draft.cutout, 'aの新しい切り抜き');
});
