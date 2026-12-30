// weather.js の天気コード判定のテスト(通信する関数は対象外)
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Weather } = require('./helpers/load-browser.js')('js/weather.js');

test('kind: 天気コードを 晴れ・くもり・雨・雪 に分ける', () => {
  const expected = {
    sun: [0, 1],
    cloud: [2, 3, 45, 48],
    rain: [51, 55, 56, 61, 65, 67, 80, 82, 95, 96, 99],
    snow: [71, 73, 75, 77, 85, 86],
  };
  for (const [kind, codes] of Object.entries(expected)) {
    for (const code of codes) assert.equal(Weather.kind(code), kind, `code ${code}`);
  }
});

test('label: 天気コードの日本語名。未知のコードは「—」', () => {
  assert.equal(Weather.label(0), '快晴');
  assert.equal(Weather.label(63), '雨');
  assert.equal(Weather.label(12), '—');
  assert.equal(Weather.label(undefined), '—');
});
