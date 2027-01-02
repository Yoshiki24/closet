// 写真のAIの動かし方を決める(画面に依存しない)。重い端末で止まらないようにするための決まり
(function (root) {
  const VISION = ['Marqo/marqo-fashionSigLIP', 'onnx/vision_model_q4.onnx'];
  const SEG = {
    light: ['BritishWerewolf/U-2-Netp', 'onnx/model.onnx'], // 4.6MB・Apache-2.0。軽いが、服と背景の色が近い写真は苦手
    high: ['briaai/RMBG-1.4', 'onnx/model_quantized.onnx'], // 44MB・非商用。きれいだが重い
  };
  // モデルの版(Hugging Face のコミット)を固定する。配信元で更新されても、判別結果が勝手に変わらないようにする
  const REVISION = {
    'Marqo/marqo-fashionSigLIP': 'c56244cc94f92419e8369fa71efdaf403b124ce8',
    'BritishWerewolf/U-2-Netp': '7112208dbac3a3642496c8d54e2f0f9bb3dc1dc8',
    'briaai/RMBG-1.4': 'da1d078376e6691105a5530a374a010627fc60b5',
  };
  // 版を固定する前は main のまま保存していた。下の版は、使うファイルが当時の main と同じことを確認ずみなので、
  // 保存ずみのモデルを取り直さずに使う。REVISION を別の版に変えたモデルには使わない(ここは変えない)
  const SAME_AS_MAIN = {
    'Marqo/marqo-fashionSigLIP': 'c56244cc94f92419e8369fa71efdaf403b124ce8',
    'BritishWerewolf/U-2-Netp': '7112208dbac3a3642496c8d54e2f0f9bb3dc1dc8',
    'briaai/RMBG-1.4': 'da1d078376e6691105a5530a374a010627fc60b5',
  };
  // 固定した版の保存先のキー(URL)に対応する、以前の main のキー。なければ null
  function legacyKey(key) {
    for (const [repo, rev] of Object.entries(SAME_AS_MAIN)) {
      const pinned = `/${repo}/resolve/${rev}/`;
      if (key.includes(pinned)) return key.replace(pinned, `/${repo}/resolve/main/`);
    }
    return null;
  }
  // 保存ずみのキーが、いま使う版の repo の file か
  const isCurrentFile = (key, repo, file) => [`/${repo}/resolve/${REVISION[repo]}/${file}`, legacyKey(`/${repo}/resolve/${REVISION[repo]}/${file}`)]
    .some((tail) => tail && key.endsWith(tail));
  const SKIP_ROTATION = 0.5; // 軽量モードで、0°の自信がこれ以上なら残り3方向を調べない
  const LIGHT_FAILURE_LIMIT = 2; // 軽量モードでこの回数止まった端末ではAIを止める
  const STEPS = ['AIの読み込み', '向きの判定', '背景の切り抜き', '種類の判別'];

  function isMobile(nav = {}) {
    if (nav.userAgentData && typeof nav.userAgentData.mobile === 'boolean' && nav.userAgentData.mobile) return true;
    const ua = String(nav.userAgent || '');
    if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return true;
    return /Macintosh/.test(ua) && (nav.maxTouchPoints || 0) > 1; // パソコン表示の iPad
  }

  const effectiveMode = (setting, env) => (setting === 'light' || setting === 'high' ? setting : env.mobile ? 'light' : 'high');
  const requiredFiles = (mode) => [VISION, SEG[mode] || SEG.high];
  const downloadMB = (mode) => MB[mode] || MB.high;
  // 切り抜きは WebGPU でも速くならず、メモリだけが増える(Mac 実測)ので常に WASM
  const devices = (mode, hasGpu) => ({ vision: mode === 'high' && hasGpu ? 'webgpu' : 'wasm', seg: 'wasm' });

  function afterFailure({ mode, lightFailures = 0 }) {
    if (mode !== 'light') return { setting: 'light', lightFailures, blocked: false };
    const n = lightFailures + 1;
    return { setting: 'light', lightFailures: n, blocked: n >= LIGHT_FAILURE_LIMIT };
  }

  const skipRotation = (score0, mode) => mode === 'light' && score0 >= SKIP_ROTATION;

  function parseInflight(text) {
    try {
      const v = JSON.parse(text);
      if (!v || ![0, 1, 2, 3].includes(v.step) || !['light', 'high'].includes(v.mode)) return null;
      return v;
    } catch { return null; }
  }

  const stepLabel = (step) => STEPS[step] || '処理';

  // 端末に重すぎた兆候か(時間切れ・計算部分の停止・アプリが閉じた)。ほかのエラーでは軽くしない
  const isOverload = (err) => !!err && ['timeout', 'crash', 'closed'].includes(err.code);

  const api = { isOverload, isMobile, effectiveMode, requiredFiles, downloadMB, devices, afterFailure, skipRotation, parseInflight, stepLabel, SEG, VISION, REVISION, legacyKey, isCurrentFile };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.AiPolicy = api;
})(typeof self !== 'undefined' ? self : globalThis);
