// collage.js(服の写真の並べ方)のテスト
const { test } = require('node:test');
const assert = require('node:assert/strict');
const K = require('../js/collage.js');

const cut = (type, aspect) => ({ type, kind: 'cut', aspect });
const outfit = {
  top: cut('knit', 1), bottom: cut('slacks', 0.45), outer: cut('coat', 0.6),
  shoes: cut('sneakers', 1.5), bag: cut('bag', 0.9), hat: cut('cap', 1.3), scarf: cut('scarf', 0.4),
};

test('layout: どの組み合わせも枠の中に収まる', () => {
  const { top, bottom, shoes } = outfit;
  for (const items of [outfit, { top }, { bottom, shoes }, { dress: cut('dressLong', 0.5), shoes }]) {
    const pos = K.layout(items);
    assert.deepEqual(Object.keys(pos).sort(), Object.keys(items).sort());
    for (const [slot, p] of Object.entries(pos)) {
      assert.ok(p.l >= 0 && p.t >= 0 && p.l + p.w <= 100 && p.t + p.h <= 100, `${slot}: ${JSON.stringify(p)}`);
    }
  }
});

test('layout: 服の大きさは実寸の比、ボトムスはトップスより下、上着は後ろ', () => {
  const pos = K.layout(outfit);
  assert.ok(Math.abs(pos.bottom.h / pos.top.h - 102 / 66) < 1e-9); // スラックス102cm / ニット66cm
  assert.ok(pos.bottom.t > pos.top.t);
  assert.ok(pos.outer.z < pos.top.z);
});

test('layout: 小さい小物は実寸の比より大きくして見分けやすくする', () => {
  // 袖を広げた写真は横幅をとるので、全体が縮んで小物が小さくなる
  const pos = K.layout({ top: cut('knit', 1.6), bottom: cut('slacks', 0.45), outer: cut('trench', 0.9), hat: cut('beanie', 0.5) });
  // 帽子22cm / ニット66cm。実寸の比のままなら最小の大きさに届かない
  assert.ok((22 / 66) * pos.top.h < K.MIN_SMALL);
  assert.ok(pos.hat.h > K.MIN_SMALL * 0.95, `hat: ${pos.hat.h}`); // 並べ直しは回数に上限があるため、わずかな不足は許す
});

test('render: 空の枠は飛ばし、ラベルの記号を無害化する', () => {
  const piece = () => ({ kind: 'cut', aspect: 1, html: '<img>' });
  const html = K.render({ top: { type: 'knit' }, bottom: null }, { label: '"<b>&', piece });
  assert.equal(html.match(/class="cp cut"/g).length, 1);
  assert.ok(html.includes('aria-label="&quot;&lt;b&gt;&amp;"'));
});
