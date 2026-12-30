// 服の名前と絵: 写真・コラージュ・イラストの出し分けと、画像URLの管理
// 先に読み込むもの: catalog.js, recommend.js, figure.js, collage.js, pic.js, state.js
(function (App) {
  const { typeById } = Catalog;
  const { state, SLOTS, esc } = App;

  function blobUrl(item, field) {
    const blob = item[field];
    if (!blob) return null;
    const key = `${item.id}:${field}`;
    if (!state.urls.has(key)) state.urls.set(key, URL.createObjectURL(blob));
    return state.urls.get(key);
  }
  function forgetUrl(id) {
    for (const field of ['thumb', 'photo', 'cutout', 'texture']) {
      const key = `${id}:${field}`;
      const u = state.urls.get(key);
      if (u) { URL.revokeObjectURL(u); state.urls.delete(key); }
    }
  }
  const typeLabel = (it) => typeById[it.type]?.label || '';
  const itemName = (it) => it.name || `${it.colorName || ''}の${typeLabel(it)}`;
  const byId = (id) => state.items.find((i) => i.id === id);

  const lookNames = (look) => SLOTS.filter((s) => look.items[s.key]).map((s) => itemName(look.items[s.key])).join('、');
  function picHTML(item) {
    // きれいにした画像ができるまでは、保存ずみの画像を出しておく(できたら Pic が差しかえる)
    if (item.cutoutOK && item.cutout) return `<img class="is-cut" data-pic="${esc(item.id)}" src="${Pic.url(item) || blobUrl(item, 'cutout')}" alt="" loading="lazy">`;
    const url = item.photo ? Pic.url(item) || blobUrl(item, 'thumb') || blobUrl(item, 'photo') : blobUrl(item, 'thumb');
    if (url) return `<img class="is-photo" data-pic="${esc(item.id)}" src="${url}" alt="" loading="lazy">`;
    return Figure.thumb(item, state.owner, Recommend.slotOf(item));
  }

  // 提案の絵: 写真コラージュ、または実物の生地で塗ったイラスト
  const textured = (it) => {
    const cat = typeById[it.type]?.cat;
    const useFabric = it.useTexture === true && ['top', 'bottom', 'dress', 'outer'].includes(cat);
    return { ...it, textureUrl: useFabric ? blobUrl(it, 'texture') : null };
  };
  // 2D: 記録や、3Dが使えない端末で使う見せ方 / 提案は、初めは3D
  const artMode2d = () => state.artMode || (state.items.some((i) => i.photo) ? 'collage' : 'illust');
  const can3d = () => { if (state.webgl === undefined) { try { state.webgl = !!document.createElement('canvas').getContext('webgl2'); } catch { state.webgl = false; } } return state.webgl && !state.no3d; };
  const artMode = () => { const m = state.artMode2 || '3d'; return m === '3d' ? (can3d() ? '3d' : artMode2d()) : m; };

  // aspect(幅/高さ)は、コラージュで実物の大きさの比にそろえるために使う
  function collagePiece(it) {
    const alt = esc(itemName(it));
    const slot = Recommend.slotOf(it);
    if (it.cutoutOK && it.cutout) return { kind: 'cut', aspect: it.cutW && it.cutH ? it.cutW / it.cutH : 1, html: `<img data-pic="${esc(it.id)}" src="${Pic.url(it) || blobUrl(it, 'cutout')}" alt="${alt}">` };
    if (it.photo) return { kind: 'rect', aspect: it.photoAspect || 0.75, html: `<img data-pic="${esc(it.id)}" src="${Pic.url(it) || blobUrl(it, 'photo')}" alt="${alt}">` };
    return { kind: 'draw', aspect: Figure.thumbAspect(slot, it, state.owner), html: Figure.thumb(it, state.owner, slot, { fit: true }) };
  }

  const WEATHER_ICONS = {
    sun: '<circle cx="24" cy="24" r="10" fill="#e8b84a"/><g stroke="#e8b84a" stroke-width="3" stroke-linecap="round"><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4"/></g>',
    cloud: '<path d="M14 36a9 9 0 0 1-1-18 12 12 0 0 1 23 3 7.5 7.5 0 0 1-1 15Z" fill="#b5b2aa"/>',
    rain: '<path d="M14 28a8 8 0 0 1-1-16 11 11 0 0 1 21 3 6.5 6.5 0 0 1-1 13Z" fill="#94a0a8"/><g stroke="#5a84a0" stroke-width="3" stroke-linecap="round"><path d="M16 33l-2 7M25 33l-2 7M34 33l-2 7"/></g>',
    snow: '<path d="M14 28a8 8 0 0 1-1-16 11 11 0 0 1 21 3 6.5 6.5 0 0 1-1 13Z" fill="#aab3ba"/><g fill="#7fa0b8"><circle cx="16" cy="36" r="2.5"/><circle cx="25" cy="39" r="2.5"/><circle cx="33" cy="35" r="2.5"/></g>',
  };

  function lookArt(items, { weather, umbrella, label, mode = artMode() === '3d' ? 'collage' : artMode() }) {
    if (mode === 'collage') {
      const icon = WEATHER_ICONS[weather] ? `<svg class="collage-weather" viewBox="0 0 48 48" aria-hidden="true">${WEATHER_ICONS[weather]}</svg>` : '';
      return Collage.render(items, { piece: collagePiece, label, extra: icon });
    }
    const look = Object.fromEntries(Object.entries(items).map(([k, v]) => [k, textured(v)]));
    return Figure.render({ gender: state.owner, look, weather, umbrella, label });
  }

  Object.assign(App, { forgetUrl, picHTML, artMode2d, can3d, artMode, lookArt, typeLabel, itemName, byId, WEATHER_ICONS, lookNames });
})(window.App);
