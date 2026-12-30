// 表示用のきれいな画像を作る。元の写真・切り抜き・服の情報は読むだけで、書きかえない。
// できた画像は closet-3d の pics に置く(消えても、また作れる)
(function (root) {
  const V = 1; // 作り方を変えたら上げる
  const MAX = 1000;
  const ready = new Map(); // id → { sig, url, blob, cut }
  const waiting = new Map(); // id → item
  let busy = false;

  const lum = (r, g, b) => r * 0.299 + g * 0.587 + b * 0.114;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
  const pause = () => new Promise((r) => setTimeout(r, 0));

  // 縦横に平均をとる(半径 r)
  function box(src, w, h, r) {
    const tmp = new Float32Array(src.length), out = new Float32Array(src.length);
    for (let y = 0; y < h; y++) {
      let s = 0;
      const o = y * w;
      for (let x = -r; x < w; x++) {
        if (x + r < w) s += src[o + x + r];
        if (x - r - 1 >= 0) s -= src[o + x - r - 1];
        if (x >= 0) tmp[o + x] = s / (Math.min(w - 1, x + r) - Math.max(0, x - r) + 1);
      }
    }
    for (let x = 0; x < w; x++) {
      let s = 0;
      for (let y = -r; y < h; y++) {
        if (y + r < h) s += tmp[(y + r) * w + x];
        if (y - r - 1 >= 0) s -= tmp[(y - r - 1) * w + x];
        if (y >= 0) out[y * w + x] = s / (Math.min(h - 1, y + r) - Math.max(0, y - r) + 1);
      }
    }
    return out;
  }

  // 写真の明暗を手がかりに、粗い切り抜きの形を実際のふちに合わせる(ガイド付きフィルタ)
  function refine(gray, alpha, w, h, r, eps) {
    const n = gray.length, gg = new Float32Array(n), ga = new Float32Array(n);
    for (let i = 0; i < n; i++) { gg[i] = gray[i] * gray[i]; ga[i] = gray[i] * alpha[i]; }
    const mg = box(gray, w, h, r), ma = box(alpha, w, h, r), mgg = box(gg, w, h, r), mga = box(ga, w, h, r);
    const a = new Float32Array(n), b = new Float32Array(n);
    for (let i = 0; i < n; i++) { a[i] = (mga[i] - mg[i] * ma[i]) / (mgg[i] - mg[i] * mg[i] + eps); b[i] = ma[i] - a[i] * mg[i]; }
    const A = box(a, w, h, r), B = box(b, w, h, r), out = new Float32Array(n);
    for (let i = 0; i < n; i++) out[i] = A[i] * gray[i] + B[i];
    return out;
  }

  // 背景が白っぽい無地のときだけ、背景を基準に明るさを少しそろえる。色味は変えない
  function gainOf(d, alpha, w, h) {
    const hist = new Uint32Array(256);
    let n = 0, sat = 0;
    for (let y = 0; y < h; y += 3) {
      for (let x = 0; x < w; x += 3) {
        const i = y * w + x;
        if (alpha && alpha[i] > 0.02) continue;
        const o = i * 4;
        hist[lum(d[o], d[o + 1], d[o + 2]) | 0]++;
        sat += Math.max(d[o], d[o + 1], d[o + 2]) - Math.min(d[o], d[o + 1], d[o + 2]);
        n++;
      }
    }
    if (n < 400 || sat / n > 38) return 1;
    let c = 0, m = 0;
    while (m < 255 && c < n / 2) c += hist[m++];
    return m < 140 ? 1 : clamp(232 / m, 0.96, 1.14);
  }

  async function cutPic(item) {
    let w, h, d, alpha;
    if (item.mask && item.photo) {
      const img = await Photo.load(item.photo), m = await Photo.load(item.mask);
      const c = Photo.transformCanvas(img, item.edit, MAX), mc = Photo.transformCanvas(m, item.edit, MAX, img.naturalWidth, img.naturalHeight, '#000');
      w = c.width; h = c.height;
      d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h);
      const md = mc.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
      alpha = new Float32Array(w * h);
      for (let i = 0; i < alpha.length; i++) alpha[i] = md[i * 4] / 255;
    } else { // 形の記録がない服は、保存ずみの切り抜きから作る
      const img = await Photo.load(item.cutout), c = document.createElement('canvas');
      w = c.width = img.naturalWidth + 16; h = c.height = img.naturalHeight + 16;
      const x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(img, 8, 8);
      d = x.getImageData(0, 0, w, h);
      alpha = new Float32Array(w * h);
      for (let i = 0; i < alpha.length; i++) alpha[i] = d.data[i * 4 + 3] / 255;
    }
    await pause();
    const px = d.data, n = w * h, k = Math.max(w, h) / 1000, gray = new Float32Array(n), hasBg = !!(item.mask && item.photo);
    for (let i = 0; i < n; i++) gray[i] = lum(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]) / 255;
    const r = Math.max(2, Math.round(4 * k)), soft = box(alpha, w, h, r);
    const fine = hasBg ? refine(gray, alpha, w, h, Math.max(3, Math.round(7 * k)), 4e-4) : soft;
    await pause();
    const edge = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      // 手がかりを使うのは、もとの形のふちの近くだけ。中が抜けたり、外に広がったりしない
      const near = soft[i] <= 0.02 ? 0 : soft[i] >= 0.98 ? 1 : fine[i] * 0.65 + soft[i] * 0.35;
      edge[i] = smooth(0.34, 0.8, near);
    }
    const a = box(edge, w, h, 1);
    // ふちに残った背景の色を、すぐ内側の服の色に置きかえる
    const inside = new Float32Array(n), ch = [new Float32Array(n), new Float32Array(n), new Float32Array(n)];
    const deep = box(a, w, h, Math.max(2, Math.round(2.5 * k)));
    for (let i = 0; i < n; i++) if (deep[i] > 0.985) { inside[i] = 1; for (let c = 0; c < 3; c++) ch[c][i] = px[i * 4 + c]; }
    const R = Math.max(3, Math.round(6 * k)), wi = box(inside, w, h, R), cc = ch.map((x) => box(x, w, h, R));
    await pause();
    const gain = hasBg ? gainOf(px, soft, w, h) : 1;
    let x0 = w, y0 = h, x1 = 0, y1 = 0;
    for (let i = 0; i < n; i++) {
      const o = i * 4, v = a[i];
      if (v > 0.01 && deep[i] < 0.985 && wi[i] > 0.01) { const t = smooth(0.985, 0.7, deep[i]); for (let c = 0; c < 3; c++) px[o + c] = px[o + c] * (1 - t) + (cc[c][i] / wi[i]) * t; }
      if (gain !== 1) for (let c = 0; c < 3; c++) px[o + c] *= gain;
      px[o + 3] = v * 255;
      if (v > 0.06) { const x = i % w, y = (i / w) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    if (x1 - x0 < 8 || y1 - y0 < 8) return null;
    const c = document.createElement('canvas');
    c.width = x1 - x0 + 3; c.height = y1 - y0 + 3;
    c.getContext('2d').putImageData(d, 1 - x0, 1 - y0);
    return Photo.toBlob(c, 'image/webp', 0.92);
  }

  // 切り抜けない服は、元の写真から大きめに作る
  async function wholePic(item) {
    const c = Photo.transformCanvas(await Photo.load(item.photo), item.edit, 800), x = c.getContext('2d', { willReadFrequently: true }), d = x.getImageData(0, 0, c.width, c.height);
    const gain = gainOf(d.data, null, c.width, c.height);
    if (gain !== 1) { for (let i = 0; i < d.data.length; i += 4) for (let k = 0; k < 3; k++) d.data[i + k] *= gain; x.putImageData(d, 0, 0); }
    return Photo.toBlob(c, 'image/jpeg', 0.88);
  }

  const isCut = (item) => !!(item.cutoutOK && item.cutout);
  const sigOf = (item) => `${V}:${isCut(item) ? 'c' : 'p'}:${Spec3D.sig(item)}`;
  // 保存ずみの画像があれば写真の部品は要らないので、作るときに読み込む
  const make = async (item) => { await Lazy.load('Photo'); return isCut(item) ? cutPic(item) : wholePic(item); };

  function keep(item, sig, blob) {
    const old = ready.get(item.id);
    if (old) setTimeout(() => URL.revokeObjectURL(old.url), 4000);
    const row = { sig, blob, cut: isCut(item), url: URL.createObjectURL(blob) };
    ready.set(item.id, row);
    document.querySelectorAll(`img[data-pic="${CSS.escape(item.id)}"]`).forEach((el) => { el.src = row.url; });
    return row;
  }
  async function ensure(item) {
    const sig = sigOf(item), have = ready.get(item.id);
    if (have?.sig === sig) return have;
    const saved = await Store3D.get('pics', item.id);
    if (saved?.sig === sig && saved.blob) return keep(item, sig, saved.blob);
    const blob = await make(item);
    if (!blob) return null;
    Store3D.putSoft('pics', { id: item.id, sig, blob });
    return keep(item, sig, blob);
  }
  async function work() {
    if (busy) return;
    busy = true;
    while (waiting.size) {
      const [id, item] = waiting.entries().next().value;
      waiting.delete(id);
      try { await ensure(item); } catch (err) { console.warn('表示用の画像を作れませんでした', err); }
      await new Promise((r) => setTimeout(r, 30)); // 画面の操作を先に通す
    }
    busy = false;
  }

  // できていれば URL、まだなら null を返して裏で作る
  function url(item) {
    if (!item.photo && !isCut(item)) return null;
    const have = ready.get(item.id);
    if (have?.sig === sigOf(item)) return have.url;
    waiting.set(item.id, item);
    setTimeout(work, 0);
    return null;
  }

  // 3Dと Claude 用: 切り抜きを正方形の中央に置いた画像(仕様書の座標はこの画像が基準)
  async function square(item, size = 1000, fill = null) {
    const row = await ensure(item);
    if (!row?.cut) throw new Error('切り抜いた画像がありません');
    await Lazy.load('Photo');
    const img = await Photo.load(row.blob), S = Math.max(img.naturalWidth, img.naturalHeight) / 0.92, k = size / S, c = document.createElement('canvas');
    c.width = c.height = size;
    const x = c.getContext('2d', { willReadFrequently: true });
    if (fill) { x.fillStyle = fill; x.fillRect(0, 0, size, size); }
    x.imageSmoothingQuality = 'high';
    x.drawImage(img, (size - img.naturalWidth * k) / 2, (size - img.naturalHeight * k) / 2, img.naturalWidth * k, img.naturalHeight * k);
    return c;
  }

  function forget(id) { const r = ready.get(id); if (r) URL.revokeObjectURL(r.url); ready.delete(id); waiting.delete(id); }
  root.Pic = { url, make, square, forget, clear: () => { for (const id of [...ready.keys()]) forget(id); waiting.clear(); } };
})(window);
