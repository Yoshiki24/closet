// catalog.js(服の種類・色の定義)と、それを参照するデータの整合性のテスト
const { test } = require('node:test');
const assert = require('node:assert/strict');
const C = require('../js/catalog.js');
const { GROUPS } = require('../js/ai-prompts.js');
const loadBrowser = require('./helpers/load-browser.js');

const ids = (list) => list.map((x) => x.id);

test('nearestColorName: 定義済みの色はその名前、少しずれた色は近い名前になる', () => {
  for (const c of C.COLORS) assert.equal(C.nearestColorName(c.hex), c.name);
  assert.equal(C.nearestColorName('#ffffff'), '白');
  assert.equal(C.nearestColorName('#000000'), '黒');
  assert.equal(C.nearestColorName('#C03035'), '赤');
});

test('TYPES: ID の重複がなく、参照するカテゴリ・テイスト・柄がすべて定義済み', () => {
  assert.equal(new Set(ids(C.TYPES)).size, C.TYPES.length);
  for (const t of C.TYPES) {
    assert.ok(ids(C.CATEGORIES).includes(t.cat), `${t.id}: cat`);
    assert.ok(t.styles.length > 0 && t.styles.every((s) => ids(C.STYLES).includes(s)), `${t.id}: styles`);
    assert.ok(t.warmth >= 0 && t.warmth <= 5, `${t.id}: warmth`);
    assert.ok(t.cm > 0, `${t.id}: cm`);
    if (t.pattern) assert.ok(ids(C.PATTERNS).includes(t.pattern), `${t.id}: pattern`);
    if (t.cat === 'acc') assert.ok(['hat', 'scarf', 'bag'].includes(t.slot), `${t.id}: slot`);
  }
});

test('AIの判別候補: 英語の文と同梱の数値データが、カタログの種類・柄・テイストと一致する', () => {
  const { groups } = loadBrowser('data/labels.js').AI_LABELS;
  for (const [name, list] of [['type', C.TYPES], ['pattern', C.PATTERNS], ['style', C.STYLES]]) {
    assert.deepEqual(ids(GROUPS[name]).sort(), ids(list).sort(), `ai-prompts: ${name}`);
    assert.deepEqual(ids(groups[name]).sort(), ids(list).sort(), `labels: ${name}`);
  }
  assert.deepEqual(ids(groups.material).sort(), ids(GROUPS.material).sort());
});

test('お試し用の服: 種類・色・柄がすべてカタログにある', () => {
  const { Samples } = loadBrowser('js/samples.js');
  for (const [type, name, color, pattern] of [...Samples.him, ...Samples.her]) {
    assert.ok(C.typeById[type], `${name}: type`);
    assert.ok(C.COLORS.some((c) => c.hex === color), `${name}: color`);
    if (pattern) assert.ok(ids(C.PATTERNS).includes(pattern), `${name}: pattern`);
  }
});
