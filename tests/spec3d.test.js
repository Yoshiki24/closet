// spec3d.js(3Dの仕様書の検査)のテスト
const { test } = require('node:test');
const assert = require('node:assert/strict');
const S = require('../js/spec3d.js');
const { TYPES } = require('../js/catalog.js');

const upper = (extra = {}) => ({
  color: '#AABBCC',
  left: [[300, 100], [300, 500], [300, 900]],
  right: [[700, 100], [700, 500], [700, 900]],
  hemY: 900,
  lengthCm: 70,
  patch: [400, 400, 100, 100],
  ...extra,
});
const scarf = { color: '#a3a3a0', widthCm: 30, lengthCm: 180, patch: [0, 0, 100, 100] };

test('kindOf: 服の種類から仕様書の種類を決める。カタログの全種類に対応する', () => {
  const expected = {
    shirt: 'upper', coat: 'upper', dressLong: 'upper', jeans: 'pants', longskirt: 'skirt',
    boots: 'shoes', cap: 'hat', scarf: 'scarf', bag: 'bag',
  };
  for (const [type, kind] of Object.entries(expected)) assert.equal(S.kindOf(type), kind, type);
  for (const t of TYPES) assert.ok(S.kindOf(t.id), t.id);
  assert.equal(S.kindOf('unknown'), null);
});

test('check: 正しい仕様書は通り、範囲外は丸め、知らない項目は捨てる', () => {
  const { ok, spec } = S.check(upper({ lengthCm: 999, roughness: -1, evil: '<script>' }), 'shirt');
  assert.equal(ok, true);
  assert.equal(spec.kind, 'upper');
  assert.equal(spec.color, '#aabbcc');
  assert.equal(spec.lengthCm, 140);
  assert.equal(spec.roughness, 0.1);
  assert.equal(spec.collar.type, 'none');
  assert.equal('evil' in spec, false);
});

test('check: だめな仕様書は例外ではなく理由を返す', () => {
  const reason = (raw, type = 'shirt') => {
    const c = S.check(raw, type);
    assert.equal(c.ok, false);
    return c.reason;
  };
  assert.match(reason(null), /仕様書の形/);
  assert.match(reason([]), /仕様書の形/);
  assert.match(reason(upper(), 'unknown'), /服の種類/);
  assert.match(reason(upper({ color: 'red' })), /色/);
  assert.match(reason(upper({ lengthCm: '70' })), /丈が数では/);
  assert.match(reason(upper({ hemY: 120 })), /丈が短すぎ/);
  assert.match(reason(upper({ left: upper().right, right: upper().left })), /左右の輪郭/);
});

test('sig: 写真・切り抜き・編集内容が変わると目印も変わる', () => {
  const item = { photo: { size: 1000 }, cutout: { size: 200 } };
  const variants = [
    item,
    { ...item, photo: { size: 1001 } },
    { ...item, cutout: { size: 201 } },
    { ...item, mask: { size: 50 } },
    { ...item, edit: { rotate: 90 } },
    { ...item, edit: { flip: true } },
    { ...item, edit: { crop: { x: 0, y: 0, w: 0.5, h: 0.5 } } },
  ];
  assert.equal(S.sig({}), null);
  assert.equal(S.sig(item), S.sig(structuredClone(item)));
  assert.equal(new Set(variants.map(S.sig)).size, variants.length);
});

test('readRow: 手持ちの服の正しい行だけを取り込む', () => {
  const types = new Map([['a', 'scarf']]);
  const row = { id: 'a', sig: 's1', spec: scarf, updatedAt: 'x' };
  const got = S.readRow(row, types);
  assert.equal(got.id, 'a');
  assert.equal(got.spec.kind, 'scarf');
  assert.equal(got.updatedAt, 0);
  assert.equal(got.v, S.VERSION);
  const bads = [null, { ...row, id: 'b' }, { ...row, sig: '' }, { ...row, sig: 'x'.repeat(120) }, { ...row, spec: {} }];
  for (const bad of bads) assert.equal(S.readRow(bad, types), null);
});
