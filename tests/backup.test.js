// backup.js の復元(新しい方を残す・設定の取り込み・失敗したら変えない)のテスト。画面と保存先は仮のもの
const { test } = require('node:test');
const assert = require('node:assert/strict');
const loadBrowser = require('./helpers/load-browser.js');

const item = (id, updatedAt, more) => ({ id, owner: 'him', type: 'tshirt', color: '#ffffff', name: `${id}-${updatedAt}`, updatedAt, ...more });
const START = { him: { name: '男性', adjust: 0 }, her: { name: '花子', adjust: 1 } };

async function restore(data, { items = [], fail = false, answer = true } = {}) {
  const seen = { confirm: '', written: null, failed: false, result: '' };
  const state = { profiles: structuredClone(START) };
  const confirmBox = {
    set innerHTML(html) { seen.result = html; },
    querySelector: () => ({ addEventListener: (_, fn) => setImmediate(fn) }),
    showModal() {}, close() {},
  };
  const none = async () => {};
  globalThis.window = { App: {
    state, confirmBox, SLOTS: [{ key: 'top' }], safeColor: (c) => c, esc: String, toast() {}, refreshProposal() {}, render() {}, putSpecs: none, loadOwner: none,
    confirmDialog: async (text) => { seen.confirm = text; return answer; },
    storageFailed: async () => { seen.failed = true; },
  } };
  globalThis.Catalog = require('../js/catalog.js');
  globalThis.DataRules = require('../js/data-rules.js');
  globalThis.Lazy = { load: none };
  globalThis.Photo = { dataURLToBlob: async () => null };
  globalThis.DB = {
    all: async () => items,
    merge: async (plan) => { const rows = plan({ items, profiles: undefined }); if (fail) throw new Error('quota'); seen.written = rows; },
  };
  const src = require('node:fs').readFileSync(require('node:path').join(__dirname, '../js/backup.js'), 'utf8');
  new Function('window', src)(globalThis.window);
  await globalThis.window.App.restore({ text: async () => JSON.stringify({ app: 'closet', version: 1, scope: 'all', looks: [], ...data }) });
  return { ...seen, state };
}

test('復元: 端末の方が新しい服は残し、置き換わる件数を先に知らせる', async () => {
  const r = await restore(
    { items: [item('new', 100), item('same', 100), item('old', 300), item('none', undefined), item('add', 100)] },
    { items: [item('new', 200), item('same', 100), item('old', 200), item('none', undefined)] },
  );
  assert.deepEqual(r.written.items.map((i) => [i.id, i.updatedAt]), [['old', 300], ['none', 0], ['add', 100]]);
  assert.match(r.confirm, /置き換わるのは2点\(うち1点は更新日時がなく.*残すのは2点/);
  assert.match(r.result, /新しく1点・更新2点/);
  assert.match(r.result, /残した服 2点/);
});

test('復元: 画像が壊れた服は、今の画像を残して更新する', async () => {
  const r = await restore({ items: [item('a', 300, { photo: 'broken' }), item('b', 300, { photo: 'broken' })] }, { items: [item('a', 200, { photo: 'mine' })] });
  assert.deepEqual(r.written.items.map((i) => [i.id, i.photo, i.updatedAt]), [['a', 'mine', 300]]);
});

test('復元: 1人分のファイルでは、その人の設定だけを変える', async () => {
  const r = await restore({ scope: 'him', items: [], profiles: { him: { name: '太郎', adjust: 2 }, her: { name: '別人', adjust: -4 } } });
  const want = { him: { name: '太郎', adjust: 2 }, her: START.her };
  assert.deepEqual(r.written.meta, [{ key: 'profiles', value: want }]);
  assert.deepEqual(r.state.profiles, want);
  assert.match(r.confirm, /名前「男性」→「太郎」/);
  assert.doesNotMatch(r.confirm, /別人/);
});

test('復元: やめた・保存に失敗した・設定が不正なときは、設定を変えない', async () => {
  const profiles = { him: { name: '太郎', adjust: 2 } };
  const no = await restore({ items: [], profiles }, { answer: false });
  assert.equal(no.written, null);
  assert.deepEqual(no.state.profiles, START);
  const failed = await restore({ items: [], profiles }, { fail: true });
  assert.equal(failed.failed, true);
  assert.deepEqual(failed.state.profiles, START);
  const bad = await restore({ items: [], profiles: { him: { name: '', adjust: 99 } } });
  assert.deepEqual(bad.written.meta, []);
  assert.deepEqual(bad.state.profiles, START);
});

async function backup({ items, fail = false }) {
  const seen = { toasts: [], told: null, file: null };
  const state = { profiles: structuredClone(START) };
  globalThis.window = { App: {
    state, SLOTS: [], localDate: () => '2027-01-02', toast: (m) => seen.toasts.push(m),
    tell: async (title, lines) => { seen.told = [title, ...lines].join(' '); },
    saveFile: (data, name) => { if (fail) throw new RangeError('Invalid string length'); seen.file = data; seen.name = name; },
  } };
  globalThis.Catalog = require('../js/catalog.js');
  globalThis.Lazy = { load: async () => {} };
  globalThis.Photo = { blobToDataURL: async (b) => `data:${b}` };
  globalThis.DB = { all: async (store) => (store === 'items' ? items : []) };
  globalThis.Store3D = { all: async () => [] };
  new Function('window', require('node:fs').readFileSync(require('node:path').join(__dirname, '../js/backup.js'), 'utf8'))(globalThis.window);
  await globalThis.window.App.backup('all');
  return seen;
}

test('バックアップ: 分けて組み立てても形式は同じで、成功は「開始しました」と知らせる', async (t) => {
  for (const items of [[], [item('a', 1, { photo: 'p' }), item('b', 2)]]) {
    const r = await backup({ items });
    const text = await r.file.text(), data = JSON.parse(text);
    assert.equal(text, JSON.stringify(data));
    assert.deepEqual(Object.keys(data), ['app', 'version', 'exportedAt', 'scope', 'profiles', 'items', 'looks', 'specs3d']);
    assert.deepEqual(data.items.map((i) => [i.id, i.photo]), items.map((i) => [i.id, i.photo ? 'data:p' : null]));
    assert.match(r.toasts.at(-1), new RegExp(`${items.length}点のバックアップの書き出しを開始しました`));
    assert.equal(r.told, null);
  }
});

test('バックアップ: 作成に失敗したら知らせる', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const r = await backup({ items: [item('a', 1)], fail: true });
  assert.match(r.told, /バックアップを作成できませんでした/);
  assert.equal(r.toasts.some((m) => /開始しました/.test(m)), false);
});
