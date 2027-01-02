// バックアップの保存と復元(取り込む内容の検証を含む)
// 先に読み込むもの: catalog.js, db.js, data-rules.js, store3d.js, lazy.js, state.js, ui.js, propose.js, make-ui.js, owner.js
// 後で読み込むもの(動くときに App.名前 で呼ぶ): app.js の render
(function (App) {
  const { STYLES, PATTERNS, MOODS, typeById, nearestColorName } = Catalog;
  const {
    state, localDate, safeColor, SLOTS, esc, confirmBox, toast, confirmDialog, tell, storageFailed, refreshProposal, saveFile, putSpecs, loadOwner,
  } = App;

  // 全体を1つの文字列にせず、服1点ずつ Blob にして組み立てる(中身は JSON.stringify(data) と同じ)
  function jsonBlob(head, items, tail) {
    const open = JSON.stringify(head).slice(0, -1), close = JSON.stringify(tail).slice(1);
    return new Blob([`${open},"items":[`, ...items, `],${close}`], { type: 'application/json' });
  }

  async function backup(scope) {
    toast('バックアップを作成しています…');
    try {
      const n = await writeBackup(scope);
      toast(`${n}点のバックアップの書き出しを開始しました`);
    } catch (err) {
      if (err?.code === 'load') throw err; // 部品を読み込めないときの知らせは共通のもの
      console.warn(err);
      await tell('バックアップを作成できませんでした', ['ファイルは保存されていません。', '端末のメモリや空き容量が足りない可能性があります。ほかのアプリを閉じるか、1人分ずつ保存して、もう一度お試しください。']);
    }
  }

  async function writeBackup(scope) {
    await Lazy.load('Photo');
    const items = (await DB.all('items')).filter((i) => scope === 'all' || i.owner === scope);
    const looks = (await DB.all('looks')).filter((l) => scope === 'all' || l.owner === scope);
    const outItems = [];
    for (const it of items) {
      const copy = { ...it };
      copy.photo = it.photo ? await Photo.blobToDataURL(it.photo) : null;
      copy.thumb = it.thumb ? await Photo.blobToDataURL(it.thumb) : null;
      copy.cutout = it.cutout ? await Photo.blobToDataURL(it.cutout) : null;
      copy.texture = it.texture ? await Photo.blobToDataURL(it.texture) : null;
      copy.mask = it.mask ? await Photo.blobToDataURL(it.mask) : null;
      outItems.push(new Blob([outItems.length ? ',' : '', JSON.stringify(copy)]));
    }
    const ids = new Set(items.map((i) => i.id)), specs3d = (await Store3D.all('specs')).filter((r) => ids.has(r.id));
    const file = jsonBlob({ app: 'closet', version: 1, exportedAt: new Date().toISOString(), scope, profiles: state.profiles }, outItems, { looks, specs3d });
    saveFile(file, `closet-${scope === 'all' ? 'all' : scope}-${localDate()}.json`);
    return outItems.length;
  }

  const OWNER_OK = (o) => o === 'him' || o === 'her';
  const TOUCH_FIELDS = ['type', 'color', 'pattern', 'warmth', 'styles', 'rainOK'];
  const CUT_LEVELS = ['ai', 'manual', 'normal', 'gentle', 'strong', 'off'];
  const unit = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1;

  // バックアップの修正内容を検証する。不正なら「修正なし」
  function safeEdit(e) {
    const rotate = [0, 90, 180, 270].includes(e?.rotate) ? e.rotate : 0;
    const flip = e?.flip === true;
    const c = e?.crop;
    const crop = c && unit(c.x) && unit(c.y) && unit(c.w) && unit(c.h) && c.w > 0 && c.h > 0 && c.x + c.w <= 1.0001 && c.y + c.h <= 1.0001 ? { x: c.x, y: c.y, w: c.w, h: c.h } : null;
    return { rotate, flip, crop };
  }

  function safeAi(a) {
    if (!a || typeof a !== 'object') return null;
    const score = (v) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0);
    return {
      version: Number(a.version) || 1,
      method: a.method === 'ai' ? 'ai' : 'fallback',
      typeTop: Array.isArray(a.typeTop) ? a.typeTop.filter((t) => typeById[t?.type]).slice(0, 3).map((t) => ({ type: t.type, score: score(t.score) })) : [],
    };
  }

  const pngOnly = (url) => (/^data:image\/png;base64,/.test(url || '') ? Photo.dataURLToBlob(url) : null);

  const IMAGES = ['photo', 'thumb', 'cutout', 'texture', 'mask'];
  const IMAGE_INFO = [...IMAGES, 'cutoutOK', 'cutoutLevel', 'cutW', 'cutH', 'photoAspect', 'analyzed', 'useTexture', 'edit', 'ai'];

  // バックアップの画像を読む。入っているのに読めない画像が1つでもあれば null
  async function readImages(raw) {
    const out = {};
    for (const f of IMAGES) {
      out[f] = null;
      if (!raw[f]) continue;
      try { out[f] = await (f === 'mask' ? pngOnly(raw[f]) : Photo.dataURLToBlob(raw[f])); } catch (err) { console.warn(err); }
      if (!out[f]?.size) return null;
    }
    return out;
  }

  const itemOK = (raw) => OWNER_OK(raw?.owner) && !!typeById[raw.type] && typeof raw.id === 'string';

  async function restore(file) {
    let data;
    try { data = JSON.parse(await file.text()); } catch { toast('ファイルを読み込めませんでした'); return; }
    if (data?.app !== 'closet' || !Array.isArray(data.items)) { toast('このアプリのバックアップではありません'); return; }
    await Lazy.load('Photo'); // 部品がないまま進むと、写真がすべて壊れていると扱ってしまうため、先に読み込む
    const ok = await confirmDialog(describeBackup(data, await DB.all('items')), '取り込む');
    if (!ok) return;
    const result = { him: { added: 0, updated: 0, looks: 0 }, her: { added: 0, updated: 0, looks: 0 }, skipped: 0, noPhoto: 0, kept: 0, newer: 0, skippedLooks: 0, profiles: [] };
    const read = [], items = [], looks = [];
    for (const raw of data.items) {
      if (!itemOK(raw)) { result.skipped++; continue; }
      try {
        const images = await readImages(raw);
        read.push({ readable: !!images, item: {
          id: raw.id, owner: raw.owner, createdAt: Number(raw.createdAt) || Date.now(), updatedAt: DataRules.stamp(raw.updatedAt), type: raw.type,
          name: String(raw.name || '').slice(0, 40), color: safeColor(raw.color), colorName: nearestColorName(safeColor(raw.color)),
          pattern: PATTERNS.some((p) => p.id === raw.pattern) ? raw.pattern : 'plain',
          warmth: Math.min(5, Math.max(0, Number(raw.warmth) || 0)),
          styles: Array.isArray(raw.styles) ? raw.styles.filter((s) => STYLES.some((x) => x.id === s)) : [],
          rainOK: !!raw.rainOK, resting: !!raw.resting, sample: !!raw.sample,
          ...images,
          cutoutOK: !!raw.cutoutOK, cutoutLevel: CUT_LEVELS.includes(raw.cutoutLevel) ? raw.cutoutLevel : 'normal',
          cutW: Number(raw.cutW) || 0, cutH: Number(raw.cutH) || 0, photoAspect: Number(raw.photoAspect) > 0.1 && Number(raw.photoAspect) < 10 ? Number(raw.photoAspect) : 0, analyzed: raw.analyzed ? 1 : 0, useTexture: raw.useTexture === true,
          edit: safeEdit(raw.edit), ai: safeAi(raw.ai),
          touched: Array.isArray(raw.touched) ? raw.touched.filter((f) => TOUCH_FIELDS.includes(f)) : [],
        } });
      } catch (err) { console.warn(err); result.skipped++; }
    }
    for (const raw of Array.isArray(data.looks) ? data.looks : []) {
      if (!OWNER_OK(raw?.owner) || typeof raw.id !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(raw.date) || typeof raw.items !== 'object' || !raw.items) { result.skippedLooks++; continue; }
      const kind = raw.kind === 'saved' ? 'saved' : 'worn';
      result[raw.owner].looks++;
      looks.push({
        id: raw.id, owner: raw.owner, kind, date: raw.date, createdAt: Number(raw.createdAt) || Date.now(),
        mood: MOODS.some((m) => m.id === raw.mood) ? raw.mood : null,
        items: Object.fromEntries(Object.entries(raw.items).filter(([k, v]) => SLOTS.some((s) => s.key === k) && typeof v === 'string')),
        weather: raw.weather ? { tMax: Number(raw.weather.tMax) || 0, tMin: Number(raw.weather.tMin) || 0, kind: ['sun', 'cloud', 'rain', 'snow'].includes(raw.weather.kind) ? raw.weather.kind : 'none' } : null,
      });
    }
    let profiles = state.profiles;
    try {
      // 新旧の判定・服・記録・設定を1つのトランザクションにまとめる。失敗したら、どれも変わらない
      await DB.merge((now) => {
        const existing = new Map(now.items.map((i) => [i.id, i]));
        for (const { item, readable } of read) {
          const old = existing.get(item.id);
          if (DataRules.decide(old, item) === 'keep') { result.newer++; continue; }
          if (!readable && !old) { result.noPhoto++; continue; }
          if (!readable) { for (const f of IMAGE_INFO) item[f] = old[f]; result.kept++; }
          result[item.owner][old ? 'updated' : 'added']++;
          items.push(item);
        }
        const before = DataRules.mergeProfiles(state.profiles, now.profiles || {});
        profiles = DataRules.mergeProfiles(before, DataRules.readProfiles(data));
        result.profiles = profileChanges(before, profiles);
        return { items, looks, meta: result.profiles.length ? [{ key: 'profiles', value: profiles }] : [] };
      });
    } catch (err) {
      await storageFailed(err, '取り込めませんでした', '服・記録・設定は、取り込む前のまま変わっていません。');
      return;
    }
    state.profiles = profiles;
    await putSpecs(data.specs3d).catch((err) => console.warn(err)); // 3Dの取り込みに失敗しても、服は取り込めている
    try {
      await loadOwner();
      refreshProposal();
      App.render();
    } finally { await showImportResult(result); }
  }

  // 名前と暑がり・寒がりの設定が、どう変わるか
  function profileChanges(before, after) {
    const level = (v) => (v > 0 ? `寒がり${v}` : v < 0 ? `暑がり${-v}` : '標準');
    return ['him', 'her'].flatMap((o) => [
      before[o].name !== after[o].name ? `名前「${before[o].name}」→「${after[o].name}」` : '',
      before[o].adjust !== after[o].adjust ? `${after[o].name}の体感 ${level(before[o].adjust)}→${level(after[o].adjust)}` : '',
    ]).filter(Boolean);
  }

  // 取り込む前の確認: だれの分か、いつ保存したか、何点あるか、今の服(current)の何点が置き換わるか
  function describeBackup(data, current) {
    const who = data.scope === 'him' || data.scope === 'her' ? `${state.profiles[data.scope].name}の分` : data.scope === 'all' ? '2人分' : 'バックアップ';
    const d = new Date(data.exportedAt || '');
    const when = Number.isNaN(d.getTime()) ? '' : `(${d.getMonth() + 1}/${d.getDate()}に保存)`;
    const looks = Array.isArray(data.looks) ? data.looks : [];
    const lines = ['him', 'her'].map((o) => {
      const items = data.items.filter((i) => i?.owner === o).length;
      const ls = looks.filter((l) => l?.owner === o).length;
      return items || ls ? `${state.profiles[o].name}: 服${items}点・記録${ls}件` : '';
    }).filter(Boolean);
    const existing = new Map(current.map((i) => [i.id, i])), n = { add: 0, replace: 0, keep: 0, unknown: 0 };
    for (const raw of data.items) if (itemOK(raw)) n[DataRules.decide(existing.get(raw.id), raw)]++;
    const unknown = n.unknown ? `(うち${n.unknown}点は更新日時がなく、どちらが新しいか分かりません)` : '';
    const same = n.replace + n.unknown + n.keep
      ? `登録済みの服のうち、ファイルの内容に置き換わるのは${n.replace + n.unknown}点${unknown}、今の方が新しいか同じため残すのは${n.keep}点です。` : '';
    const changes = profileChanges(state.profiles, DataRules.mergeProfiles(state.profiles, DataRules.readProfiles(data)));
    return `${who}${when}を取り込みます。${lines.length ? `${lines.join(' / ')}。` : ''}${same}${changes.length ? `設定も変わります: ${changes.join('、')}。` : ''}`;
  }

  function showImportResult(r) {
    return new Promise((resolve) => {
      const line = (o) => {
        const x = r[o];
        if (!x.added && !x.updated && !x.looks) return '';
        const parts = [x.added ? `新しく${x.added}点` : '', x.updated ? `更新${x.updated}点` : '', x.looks ? `記録${x.looks}件` : ''].filter(Boolean);
        return `<li>${esc(state.profiles[o].name)}: ${parts.join('・')}</li>`;
      };
      const lines = ['him', 'her'].map(line).filter(Boolean).join('') || '<li>取り込める服はありませんでした</li>';
      const notes = [[r.newer, '今の方が新しいか同じため、残した服', '点'], [r.skipped, '読み込めなかった服', '点'], [r.noPhoto, '画像が壊れていて、取り込まなかった服', '点'], [r.kept, '画像が壊れていて、今の写真を残した服', '点'], [r.skippedLooks, '読み込めなかった記録', '件']];
      confirmBox.innerHTML = `<p><strong>取り込みました</strong></p><ul class="import-result">${lines}${notes.map(([n, text, unit]) => (n ? `<li class="muted">${text} ${n}${unit}</li>` : '')).join('')}${r.profiles.map((t) => `<li>設定: ${esc(t)}</li>`).join('')}</ul>
        <div class="btn-row"><button class="btn primary" type="button">閉じる</button></div>`;
      confirmBox.querySelector('button').addEventListener('click', () => { confirmBox.close(); resolve(); });
      confirmBox.oncancel = () => resolve();
      confirmBox.showModal();
    });
  }

  Object.assign(App, { backup, restore });
})(window.App);
