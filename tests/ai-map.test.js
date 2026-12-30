// ai-map.js(AIの点数 → 登録画面の入力値)のテスト
const { test } = require('node:test');
const assert = require('node:assert/strict');
const M = require('../js/ai-map.js');

const r = (id, score) => ({ id, score });

test('rank: 近い順に並び、確率の合計は1になる', () => {
  const out = M.rank([1, 0], [{ id: 'far', vec: [0, 1] }, { id: 'near', vec: [1, 0] }, { id: 'mid', vec: [0.99, 0.1] }]);
  assert.deepEqual(out.map((x) => x.id), ['near', 'mid', 'far']);
  assert.ok(Math.abs(out.reduce((s, x) => s + x.score, 0) - 1) < 1e-9);
});

test('toFormValues: 種類の初期値に、素材の厚さとテイストを足す', () => {
  const v = M.toFormValues({
    type: [r('shirt', 0.8), r('blouse', 0.1)],
    pattern: [r('stripe', 0.9), r('plain', 0.05)],
    material: [r('wool', 0.5)],
    style: [r('mode', 0.4), r('soft', 0.2), r('sporty', 0.1)],
  });
  assert.equal(v.type, 'shirt');
  assert.equal(v.pattern, 'stripe');
  assert.equal(v.warmth, 3); // シャツ2 + ウール1
  assert.deepEqual(v.styles, ['clean', 'casual', 'mode']); // 確率の低い soft は足さない
  assert.deepEqual(v.confident, { type: true, pattern: true, warmth: true, styles: true });
});

test('toFormValues: 厚さは0〜5に収まり、確率の低い素材は無視する', () => {
  const warmth = (type, material) => M.toFormValues({ type: [r(type, 0.9)], material: [material] }).warmth;
  assert.equal(warmth('down', r('down', 0.9)), 5);
  assert.equal(warmth('sneakers', r('thin', 0.9)), 0);
  assert.equal(warmth('tshirt', r('wool', 0.29)), 1);
});

test('toFormValues: 1位が低い・2位と僅差のときは自信なし。柄の結果がなければ種類の初期値', () => {
  const confident = (...type) => M.toFormValues({ type }).confident.type;
  assert.equal(confident(r('knit', 0.44), r('sweat', 0.1)), false);
  assert.equal(confident(r('knit', 0.5), r('sweat', 0.4)), false);
  assert.equal(confident(r('knit', 0.6), r('sweat', 0.4)), true);
  assert.equal(M.toFormValues({ type: [r('jeans', 0.9)] }).pattern, 'denim');
  assert.equal(M.toFormValues({ type: [r('knit', 0.9)] }).pattern, 'plain');
});

test('mergeIntoDraft: 手で直した項目は上書きせず、元の下書きも変えない', () => {
  const draft = { type: 'knit', color: '#000000', warmth: 3, styles: ['clean'], rainOK: false, name: 'お気に入り' };
  const values = { type: 'coat', color: '#ffffff', warmth: 4, styles: ['mode'], rainOK: true };
  const before = structuredClone(draft);
  assert.deepEqual(M.mergeIntoDraft(draft, values), { ...values, name: 'お気に入り' });
  assert.equal(M.mergeIntoDraft(draft, values, ['color']).color, '#000000');
  // 種類を手で選んだら、種類から決まる厚さ・テイスト・雨OKも守る
  assert.deepEqual(M.mergeIntoDraft(draft, values, ['type']), { ...draft, color: '#ffffff' });
  assert.deepEqual(draft, before);
});

test('pickRotation: 差が小さければ0°のまま、はっきり上回る向きだけ選ぶ', () => {
  assert.equal(M.pickRotation({ 0: 0.5, 90: 0.55, 180: 0.1, 270: 0.1 }), 0);
  assert.equal(M.pickRotation({ 0: 0.2, 90: 0.4, 180: 0.8, 270: 0.1 }), 180);
});
