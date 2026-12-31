// data-rules.js(服の新旧・設定の検証・古い写真の変換結果の反映)のテスト
const { test } = require('node:test');
const assert = require('node:assert/strict');
const R = require('../js/data-rules.js');

test('stamp: ない・不正な日時は0、未来の日時は今とみなす', () => {
  for (const bad of [undefined, null, 0, -1, NaN, Infinity, '1000', {}]) assert.equal(R.stamp(bad, 5000), 0, String(bad));
  assert.equal(R.stamp(1000, 5000), 1000);
  assert.equal(R.stamp(9000, 5000), 5000);
});

test('decide: 新しい方を残し、日時のない方を古いとみなす', () => {
  const at = (updatedAt) => ({ updatedAt });
  assert.equal(R.decide(undefined, at(100)), 'add');
  assert.equal(R.decide(at(100), at(200)), 'replace');
  assert.equal(R.decide(at(200), at(100)), 'keep');
  assert.equal(R.decide(at(100), at(100)), 'keep'); // 同じ版なら書きかえない
  assert.equal(R.decide(at(100), {}), 'keep');
  assert.equal(R.decide({}, at(100)), 'replace');
  assert.equal(R.decide({}, {}), 'unknown');
  const future = Date.now() + 1e9; // ファイルの未来の日時で、今の編集に勝ち続けない
  assert.equal(R.decide(at(future), at(future * 2)), 'keep');
});

const both = { him: { name: '太郎', adjust: 2 }, her: { name: '花子', adjust: -3 } };

test('readProfiles: 1人分のファイルでは、その人の設定だけを読む', () => {
  assert.deepEqual(R.readProfiles({ scope: 'all', profiles: both }), both);
  assert.deepEqual(R.readProfiles({ scope: 'him', profiles: both }), { him: both.him });
  assert.deepEqual(R.readProfiles({ scope: 'her', profiles: both }), { her: both.her });
  for (const data of [null, {}, { profiles: both }, { scope: 'x', profiles: both }, { scope: 'all' }, { scope: 'all', profiles: 'x' }]) assert.deepEqual(R.readProfiles(data), {});
});

test('readProfiles: 不正な値だけを捨て、余分な項目は取り込まない', () => {
  const read = (him) => R.readProfiles({ scope: 'him', profiles: { him } }).him;
  assert.deepEqual(read({ name: ' 太郎 ', adjust: 9, admin: true }), { name: '太郎' });
  assert.deepEqual(read({ name: 'あ'.repeat(13), adjust: -4 }), { adjust: -4 });
  assert.deepEqual(read({ name: '  ', adjust: 0 }), { adjust: 0 });
  for (const bad of [null, 'x', { name: 5, adjust: '2' }, { adjust: 1.5 }, { adjust: NaN }]) assert.equal(read(bad), undefined);
});

test('mergeProfiles: ファイルにない人・項目は今の設定を残し、元の値も変えない', () => {
  const now = structuredClone(both);
  assert.deepEqual(R.mergeProfiles(now, { him: { adjust: 0 } }), { him: { name: '太郎', adjust: 0 }, her: both.her });
  assert.deepEqual(now, both);
});

test('applyMigrated: 今の編集内容を残し、画像の項目だけを足す', () => {
  const photo = { size: 10 }, before = { id: 'a', photo, name: '古い名前' };
  const row = { id: 'a', photo: { size: 10 }, name: '新しい名前', updatedAt: 5 };
  const result = { cutout: 'new', cutoutOK: true, analyzed: 1 };
  assert.deepEqual(R.applyMigrated(row, before, result), { ...row, ...result }); // 更新日時は変えない
  assert.equal(R.applyMigrated(undefined, before, result), null);
  assert.equal(R.applyMigrated({ ...row, analyzed: 1 }, before, result), null);
  assert.equal(R.applyMigrated({ ...row, photo: { size: 11 } }, before, result), null);
  const manual = { ...row, cutoutLevel: 'manual', cutout: 'mine' };
  assert.deepEqual(R.applyMigrated(manual, before, result), { ...manual, analyzed: 1 });
});
