// 保存ずみのデータを守るための判定: 服の新旧・名前と体感の設定の検証・古い写真の変換結果の反映(画面にも保存先にも触れない)
(function (root) {
  const OWNERS = ['him', 'her'];
  const NAME_MAX = 12, ADJUST_MAX = 4; // 設定画面の入力欄と同じ範囲

  // 服の更新日時。ない・不正なら 0(いちばん古いものとして扱う)。未来の日時は今とみなす
  const stamp = (v, now = Date.now()) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.min(v, now) : 0);

  // 復元で、端末の服(old)をファイルの服(incoming)でどうするか
  // add: 端末にない / replace: 置き換える / keep: 端末の方が新しいか同じなので残す / unknown: どちらも日時がなく比べられない(置き換える)
  function decide(old, incoming) {
    if (!old) return 'add';
    const mine = stamp(old.updatedAt, Infinity), theirs = stamp(incoming.updatedAt);
    if (!mine && !theirs) return 'unknown';
    return mine >= theirs ? 'keep' : 'replace';
  }

  // バックアップの設定のうち、取り込んでよい値だけを返す。1人分のファイルなら、その人の分だけ
  function readProfiles(data) {
    const who = data?.scope === 'all' ? OWNERS : OWNERS.filter((o) => o === data?.scope);
    const out = {};
    for (const o of who) {
      const raw = data.profiles?.[o], ok = {};
      const name = typeof raw?.name === 'string' ? raw.name.trim() : '';
      if (name && name.length <= NAME_MAX) ok.name = name;
      if (Number.isInteger(raw?.adjust) && Math.abs(raw.adjust) <= ADJUST_MAX) ok.adjust = raw.adjust;
      if (Object.keys(ok).length) out[o] = ok;
    }
    return out;
  }

  // 今の設定に、検証ずみの設定を重ねる。ファイルにない人・項目は今のまま
  const mergeProfiles = (now, incoming) => Object.fromEntries(OWNERS.map((o) => [o, { ...now[o], ...incoming[o] }]));

  // 古い写真の変換結果を、今の行(row)に反映する。before は変換を始めたときの服。反映しないときは null
  function applyMigrated(row, before, result) {
    if (!row?.photo || row.analyzed || row.photo.size !== before.photo.size) return null; // 変換中に切り抜き直した・写真が変わった
    if (row.cutoutLevel === 'manual') return { ...row, analyzed: 1 }; // 手で直した画像は残す
    return { ...row, ...result };
  }

  const api = { stamp, decide, readProfiles, mergeProfiles, applyMigrated };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.DataRules = api;
})(typeof window !== 'undefined' ? window : globalThis);
