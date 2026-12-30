// recommend.js（コーデ提案ロジック）のテスト
// 実行: node --test "tests/*.test.js"
const { test } = require('node:test');
const assert = require('node:assert/strict');
const R = require('../js/recommend.js');

const item = (id, type, color, warmth, extra = {}) => ({ id, type, color, warmth, ...extra });
const winter = { tMin: 0, tMax: 8, code: 0, precipProb: 0, precipSum: 0, windMax: 3 };
const summer = { tMin: 26, tMax: 33, code: 0, precipProb: 0, precipSum: 0, windMax: 3 };

test('targetWarmth: 寒いほど大きく、暑いほど小さい', () => {
  assert.equal(R.targetWarmth(-10), 11);
  assert.equal(R.targetWarmth(0), 10);
  assert.equal(R.targetWarmth(35), 2);
  assert.ok(R.targetWarmth(10) > R.targetWarmth(20));
});

test('conditions: 雨・雪・風・寒暖差の判定', () => {
  const rain = R.conditions({ tMin: 10, tMax: 15, code: 61, precipProb: 80, windMax: 12 });
  assert.equal(rain.rainy, true);
  assert.equal(rain.windy, true);
  assert.equal(rain.swing, false);
  const snow = R.conditions({ tMin: -2, tMax: 3, code: 73, precipProb: 0 });
  assert.equal(snow.snowy, true);
  assert.equal(snow.rainy, true); // 雪も足元注意として rainy 扱い
  const swing = R.conditions({ tMin: 2, tMax: 14, code: 0, precipProb: 0 });
  assert.equal(swing.swing, true);
});

test('conditions: adjust>0（寒がり）は体感を下げる', () => {
  const base = R.conditions(winter, 0);
  const chilly = R.conditions(winter, 3);
  assert.equal(base.feel - chilly.feel, 3);
  assert.ok(chilly.target > base.target);
});

test('isNeutral: 黒・白・ネイビーは中立、赤はアクセント', () => {
  assert.equal(R.isNeutral('#26262a'), true);
  assert.equal(R.isNeutral('#f7f5f0'), true);
  assert.equal(R.isNeutral('#27365a'), true);
  assert.equal(R.isNeutral('#bb3238'), false);
});

test('harmony: アクセントなし／1色／同系色／多色', () => {
  assert.equal(R.harmony(['#26262a', '#f7f5f0']).s, 8);
  assert.equal(R.harmony(['#26262a', '#bb3238']).s, 14);
  assert.ok(R.harmony(['#bb3238', '#e08a3c']).s > 0); // 赤×オレンジは近い色
  assert.ok(R.harmony(['#bb3238', '#3c6fb4', '#3f7a57']).s < 0); // 3色バラバラは減点
});

test('hardNG: 季節外れを弾く', () => {
  const hot = R.conditions(summer);
  const cold = R.conditions(winter);
  assert.equal(R.hardNG(item('a', 'coat', '#26262a', 4), hot), true);
  assert.equal(R.hardNG(item('b', 'tshirt', '#f7f5f0', 1), cold), true);
  assert.equal(R.hardNG(item('c', 'shorts', '#26262a', 1), cold), true);
  assert.equal(R.hardNG(item('d', 'knit', '#26262a', 3), cold), false);
  const snowy = R.conditions({ tMin: -2, tMax: 3, code: 73 });
  assert.equal(R.hardNG(item('e', 'sandals', '#26262a', 0), snowy), true);
  assert.equal(R.hardNG(item('f', 'pumps', '#26262a', 0), snowy), true);
});

test('slotOf: 小物は slot、それ以外はカテゴリ', () => {
  assert.equal(R.slotOf(item('a', 'knit', '#000000', 3)), 'top');
  assert.equal(R.slotOf(item('b', 'scarf', '#000000', 0)), 'scarf');
  assert.equal(R.slotOf(item('c', 'bag', '#000000', 0)), 'bag');
});

test('recommend: 冬はアウター入り、夏はアウターなし', () => {
  const closet = [
    item('t1', 'knit', '#26262a', 3), item('t2', 'tshirt', '#f7f5f0', 1),
    item('b1', 'slacks', '#26262a', 2), item('b2', 'shorts', '#6e6c47', 1),
    item('o1', 'coat', '#4c4d50', 4), item('s1', 'sneakers', '#f7f5f0', 0),
    item('s2', 'sandals', '#6f4a33', 0),
  ];
  const w = R.recommend(closet, { weather: winter, mood: 'clean', seed: 1 });
  assert.ok(w.looks.length >= 1);
  assert.ok(w.looks[0].items.outer, '冬の第一候補にはアウターが入る');
  assert.notEqual(w.looks[0].items.top.id, 't2', '冬に半袖は選ばれない');

  const s = R.recommend(closet, { weather: summer, mood: 'relax', seed: 1 });
  assert.ok(s.looks.length >= 1);
  assert.equal(s.looks[0].items.outer, undefined, '夏にアウターは入らない');
});

test('recommend: 同じ seed では同じ結果（再現性）', () => {
  const closet = [
    item('t1', 'knit', '#26262a', 3), item('t2', 'shirt', '#f7f5f0', 2),
    item('b1', 'slacks', '#26262a', 2), item('b2', 'jeans', '#27365a', 2),
    item('o1', 'coat', '#4c4d50', 4), item('s1', 'sneakers', '#f7f5f0', 0),
  ];
  const ctx = { weather: winter, mood: 'clean', seed: 42 };
  const a = R.recommend(closet, ctx).looks.map((l) => l.items.top.id + l.items.bottom.id);
  const b = R.recommend(closet, ctx).looks.map((l) => l.items.top.id + l.items.bottom.id);
  assert.deepEqual(a, b);
});

test('recommend: resting（お休み中）は選ばれない／不足を報告する', () => {
  const closet = [
    item('t1', 'knit', '#26262a', 3, { resting: true }),
    item('b1', 'slacks', '#26262a', 2),
  ];
  const r = R.recommend(closet, { weather: winter, mood: 'clean', seed: 1 });
  assert.equal(r.looks.length, 0);
  assert.ok(r.missing.includes('トップス'));
});

test('evaluate: 柄もの2点は減点、理由は最大4件', () => {
  const look = {
    top: item('t1', 'shirt', '#f7f5f0', 2, { pattern: 'stripe' }),
    bottom: item('b1', 'slacks', '#26262a', 2, { pattern: 'check' }),
    outer: item('o1', 'coat', '#4c4d50', 4),
    shoes: item('s1', 'loafers', '#26262a', 0),
  };
  const plain = { ...look, top: item('t1', 'shirt', '#f7f5f0', 2), bottom: item('b1', 'slacks', '#26262a', 2) };
  const ctx = { weather: winter, mood: 'clean' };
  assert.ok(R.evaluate(look, ctx).score < R.evaluate(plain, ctx).score);
  assert.ok(R.evaluate(look, ctx).reasons.length <= 4);
});
