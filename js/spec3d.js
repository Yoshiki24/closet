// 3Dの仕様書の検査。Claude の返事や取り込んだファイルは、ここを通ったものだけを使う
(function (root) {
  const C = typeof require !== 'undefined' ? require('./catalog.js') : root.Catalog;
  const VERSION = 1;
  const SKIRTS = ['miniskirt', 'flareskirt', 'longskirt'];

  // 服の種類 → 仕様書の種類
  function kindOf(type) {
    const t = C.typeById[type];
    if (!t) return null;
    if (['top', 'outer', 'dress'].includes(t.cat)) return 'upper';
    if (t.cat === 'bottom') return SKIRTS.includes(type) ? 'skirt' : 'pants';
    if (t.cat === 'shoes') return 'shoes';
    return t.slot;
  }

  class Bad extends Error {}
  const fail = (m) => { throw new Bad(m); };
  const num = (v, lo, hi, name) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : fail(`${name}が数ではありません`));
  const opt = (v, lo, hi, d) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
  const hex = (v, d) => (/^#[0-9a-f]{6}$/i.test(v || '') ? v.toLowerCase() : d || fail('色が正しくありません'));
  const pick = (v, list, d) => (list.includes(v) ? v : d);
  const pt = (p, name) => (Array.isArray(p) && p.length === 2 ? p.map((v) => num(v, 0, 1000, name)) : fail(`${name}の点が正しくありません`));
  const list = (a, lo, hi, name) => (Array.isArray(a) && a.length >= lo && a.length <= hi ? a : fail(`${name}の数が正しくありません`));
  const line = (a, lo, name) => {
    const p = list(a, lo, 24, name).map((q) => pt(q, name));
    for (let i = 1; i < p.length; i++) if (p[i][1] <= p[i - 1][1]) p[i][1] = p[i - 1][1] + 0.5; // 上から下へ並ぶ前提で組むため
    return p;
  };
  const pairs = (a, lo, name) => list(a, lo, 14, name).map((q) => (Array.isArray(q) && q.length === 2 ? [pt(q[0], name), pt(q[1], name)] : fail(`${name}の組が正しくありません`)));
  const polys = (a, name) => (Array.isArray(a) ? a.slice(0, 6).filter((p) => Array.isArray(p) && p.length >= 3).map((p) => p.slice(0, 40).map((q) => pt(q, name))) : []);
  const box = (b, name) => {
    if (!Array.isArray(b) || b.length !== 4) fail(`${name}が正しくありません`);
    const [x, y] = [num(b[0], 0, 980, name), num(b[1], 0, 980, name)];
    return [x, y, num(b[2], 10, 1000 - x, name), num(b[3], 10, 1000 - y, name)];
  };
  const base = (s) => ({ color: hex(s.color), roughness: opt(s.roughness, 0.1, 1, 0.9) });

  function trunk(s, lo, hi) {
    const left = line(s.left, 2, '左の輪郭'), right = line(s.right, 2, '右の輪郭');
    const top = (left[0][1] + right[0][1]) / 2, hemY = num(s.hemY, 0, 1000, '裾');
    if (hemY - top < 60) fail('丈が短すぎます');
    const mid = (l) => l[l.length >> 1][0];
    if (mid(right) - mid(left) < 40) fail('左右の輪郭が逆か、幅が狭すぎます');
    return { left, right, hemY, lengthCm: num(s.lengthCm, lo, hi, '丈'), patch: box(s.patch, '表地の見本') };
  }

  const KINDS = {
    upper(s) {
      const c = s.collar || {}, b = s.back || {};
      const sleeve = (a, n) => (Array.isArray(a) && a.length ? pairs(a, 2, n) : []);
      return {
        ...trunk(s, 30, 140), sleeveLeft: sleeve(s.sleeveLeft, '左の袖'), sleeveRight: sleeve(s.sleeveRight, '右の袖'),
        openings: polys(s.openings, '開き'), collarArea: polys(s.collarArea, '襟'), lining: hex(s.lining, '#d8d2c6'),
        collar: { type: pick(c.type, ['shirt', 'tailored', 'stand', 'turtle', 'hood', 'none'], 'none'), standCm: opt(c.standCm, 0, 12, 3), fallCm: opt(c.fallCm, 0, 12, 4), pointCm: opt(c.pointCm, 0, 14, 6) },
        back: { hem: pick(b.hem, ['straight', 'tail'], 'straight'), yokeCm: opt(b.yokeCm, 0, 25, 0), centerSeam: b.centerSeam === true, ventCm: opt(b.ventCm, 0, 45, 0) },
      };
    },
    skirt: (s) => ({ ...trunk(s, 25, 110), sleeveLeft: [], sleeveRight: [], openings: [], collarArea: [], lining: hex(s.lining, '#d8d2c6'), collar: { type: 'none' }, back: { hem: 'straight' }, fold: opt(s.fold, 0, 1, 0.4) }),
    pants(s) {
      const legLeft = pairs(s.legLeft, 3, '左の脚'), legRight = pairs(s.legRight, 3, '右の脚'), waistY = num(s.waistY, 0, 1000, '腰'), hemY = num(s.hemY, 0, 1000, '裾'), crotchY = num(s.crotchY, 0, 1000, '股');
      if (!(waistY + 20 < crotchY && crotchY + 10 < hemY)) fail('腰・股・裾の順が正しくありません');
      return { legLeft, legRight, waistY, hemY, crotchY, lengthCm: num(s.lengthCm, 25, 125, '丈'), patch: box(s.patch, '表地の見本'), cuffRib: s.cuffRib === true };
    },
    shoes: (s) => ({ form: pick(s.form, ['sneaker', 'loafer', 'laceup', 'boot', 'sandal', 'pump'], null) || fail('靴の形が正しくありません'), sole: hex(s.sole, '#2a2320'), accent: hex(s.accent, '#ffffff'), soleCm: opt(s.soleCm, 0.5, 6, 2), heelCm: opt(s.heelCm, 0, 11, 0), shaftCm: opt(s.shaftCm, 0, 42, 0), toe: pick(s.toe, ['round', 'pointed', 'square'], 'round') }),
    bag: (s) => ({ body: box(s.body, 'バッグの本体'), widthCm: num(s.widthCm, 8, 65, '幅'), heightCm: num(s.heightCm, 6, 60, '高さ'), depthCm: opt(s.depthCm, 1, 30, 10), handleCm: opt(s.handleCm, 0, 60, 14), handleColor: hex(s.handleColor, s.color), handles: s.handles === 1 ? 1 : 2, patch: box(s.patch, '表地の見本') }),
    hat: (s) => ({ form: pick(s.form, ['cap', 'beanie', 'brim'], null) || fail('帽子の形が正しくありません'), accent: hex(s.accent, s.color), heightCm: opt(s.heightCm, 8, 24, 14), brimCm: opt(s.brimCm, 0, 14, 7), foldCm: opt(s.foldCm, 0, 10, 0), rib: s.rib === true, patch: box(s.patch, '表地の見本') }),
    scarf: (s) => ({ widthCm: num(s.widthCm, 8, 80, '幅'), lengthCm: num(s.lengthCm, 60, 240, '長さ'), fringeCm: opt(s.fringeCm, 0, 15, 0), patch: box(s.patch, '表地の見本') }),
  };

  // 合っていれば { ok:true, spec }、だめなら { ok:false, reason }。知らない項目は捨てる
  function check(raw, type) {
    const kind = kindOf(type);
    try {
      if (!kind) fail('服の種類が分かりません');
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) fail('仕様書の形ではありません');
      return { ok: true, spec: { ...base(raw), ...KINDS[kind](raw), kind } };
    } catch (e) {
      if (e instanceof Bad) return { ok: false, reason: e.message };
      throw e;
    }
  }

  // 写真の目印。写真や切り抜きを変えると変わる。バックアップで別の端末に移しても同じになる
  function sig(item) {
    if (!item?.photo) return null;
    const e = item.edit || {}, c = e.crop;
    const shape = item.mask?.size || `c${item.cutout?.size || 0}`;
    return [item.photo.size, shape, e.rotate || 0, e.flip ? 1 : 0, c ? [c.x, c.y, c.w, c.h].map((v) => v.toFixed(3)).join(',') : '-'].join('_');
  }

  const okSig = (s) => typeof s === 'string' && s.length > 0 && s.length < 120;
  // 取り込むファイルの1件。types は 服のID → 種類
  function readRow(r, types) {
    if (!r || typeof r.id !== 'string' || !types.has(r.id) || !okSig(r.sig)) return null;
    const c = check(r.spec, types.get(r.id));
    return c.ok ? { id: r.id, sig: r.sig, spec: c.spec, updatedAt: Number(r.updatedAt) || 0, v: VERSION } : null;
  }

  const api = { VERSION, kindOf, check, sig, readRow };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Spec3D = api;
})(typeof window !== 'undefined' ? window : globalThis);
