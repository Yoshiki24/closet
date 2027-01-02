// ai-policy.js(端末に合わせたAIの動かし方)のテスト
const { test } = require('node:test');
const assert = require('node:assert/strict');
const P = require('../js/ai-policy.js');

test('isMobile: スマホと、パソコン表示の iPad を見分ける', () => {
  const mac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)';
  assert.equal(P.isMobile({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)' }), true);
  assert.equal(P.isMobile({ userAgentData: { mobile: true }, userAgent: '' }), true);
  assert.equal(P.isMobile({ userAgent: mac, maxTouchPoints: 5 }), true);
  assert.equal(P.isMobile({ userAgent: mac, maxTouchPoints: 0 }), false);
  assert.equal(P.isMobile(), false);
});

test('effectiveMode: 設定を優先し、未設定なら端末で決める', () => {
  assert.equal(P.effectiveMode('high', { mobile: true }), 'high');
  assert.equal(P.effectiveMode('light', { mobile: false }), 'light');
  assert.equal(P.effectiveMode(undefined, { mobile: true }), 'light');
  assert.equal(P.effectiveMode(undefined, { mobile: false }), 'high');
});

test('afterFailure: 高品質で止まれば軽量へ、軽量で2回止まればAIを止める', () => {
  assert.deepEqual(P.afterFailure({ mode: 'high' }), { setting: 'light', lightFailures: 0, blocked: false });
  assert.deepEqual(P.afterFailure({ mode: 'light' }), { setting: 'light', lightFailures: 1, blocked: false });
  assert.deepEqual(P.afterFailure({ mode: 'light', lightFailures: 1 }), { setting: 'light', lightFailures: 2, blocked: true });
});

test('parseInflight: 正しい記録だけを読み、壊れた値は null', () => {
  assert.deepEqual(P.parseInflight('{"step":2,"mode":"light"}'), { step: 2, mode: 'light' });
  for (const bad of [null, '', '{壊れた', '{"step":4,"mode":"light"}', '{"step":1,"mode":"auto"}']) {
    assert.equal(P.parseInflight(bad), null, String(bad));
  }
});

test('モデルの版: すべて固定し、以前の main で保存した分も同じ版なら使う', () => {
  const P = require('../js/ai-policy.js');
  for (const [repo, file] of [...P.requiredFiles('light'), ...P.requiredFiles('high')]) {
    assert.match(P.REVISION[repo], /^[0-9a-f]{40}$/);
    const url = (rev) => `https://huggingface.co/${repo}/resolve/${rev}/${file}`;
    assert.equal(P.legacyKey(url(P.REVISION[repo])), url('main'));
    assert.ok(P.isCurrentFile(url(P.REVISION[repo]), repo, file));
    assert.ok(P.isCurrentFile(url('main'), repo, file));
    assert.equal(P.isCurrentFile(url('0'.repeat(40)), repo, file), false);
    assert.equal(P.legacyKey(url('0'.repeat(40))), null);
  }
});
