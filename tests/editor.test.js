// editor.js のトリミング枠の計算のテスト(画面を開く open は対象外)
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Editor } = require('./helpers/load-browser.js')('js/editor.js');

const crop = { x: 0.1, y: 0.2, w: 0.3, h: 0.4 };
const near = (a, b) => {
  for (const k of ['x', 'y', 'w', 'h']) assert.ok(Math.abs(a[k] - b[k]) < 1e-9, `${k}: ${a[k]} ≠ ${b[k]}`);
};

test('rotateCrop: 回転にあわせて枠が動く', () => {
  near(Editor.rotateCrop(crop, 90), { x: 0.4, y: 0.1, w: 0.4, h: 0.3 });
  near(Editor.rotateCrop(crop, 180), { x: 0.6, y: 0.4, w: 0.3, h: 0.4 });
  near(Editor.rotateCrop(crop, 270), { x: 0.2, y: 0.6, w: 0.4, h: 0.3 });
  assert.equal(Editor.rotateCrop(null, 90), null);
});

test('rotateCrop / flipCrop: 90°を4回、左右反転を2回で元に戻る', () => {
  let c = crop;
  for (let i = 0; i < 4; i++) c = Editor.rotateCrop(c, 90);
  near(c, crop);
  near(Editor.flipCrop(crop), { x: 0.6, y: 0.2, w: 0.3, h: 0.4 });
  near(Editor.flipCrop(Editor.flipCrop(crop)), crop);
  assert.equal(Editor.flipCrop(null), null);
});
