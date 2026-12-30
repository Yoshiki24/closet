// 初めの画面に要らない部品を、使うときに読み込む。読み込めなかったときは code: 'load' のエラーにし、次に使うときに読み直す
(function (root) {
  const PARTS = {
    Photo: { src: 'js/photo.js', label: '写真の部品' },
    Editor: { src: 'js/editor.js', label: '画像の修正の部品', needs: ['Photo'] },
    Samples: { src: 'js/samples.js', label: 'サンプルの服' },
    AiMap: { src: 'js/ai-map.js', label: 'AIの部品' },
    Make3D: { src: 'js/make3d.js', label: '3Dを作る部品' },
    Closet3D: { src: 'js/closet3d.js', label: '3Dの部品' },
  };
  const SMALL = ['Photo', 'Editor', 'Samples']; // 圏外でも写真の登録やバックアップができるよう、起動後に保存しておくもの
  const loading = new Map();

  function script({ src, label }) {
    return new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = src;
      el.onload = resolve;
      el.onerror = () => { el.remove(); reject(Object.assign(new Error(`${label}を読み込めませんでした。通信を確認して、もう一度お試しください`), { code: 'load' })); };
      document.head.append(el);
    });
  }

  function load(name) {
    if (root[name]) return Promise.resolve(root[name]);
    if (!loading.has(name)) {
      const part = PARTS[name];
      loading.set(name, Promise.all((part.needs || []).map(load)).then(() => script(part)).then(() => root[name]).finally(() => loading.delete(name)));
    }
    return loading.get(name);
  }

  // Service Worker に保存を頼むファイル: 小さい部品と、この画面ですでに読み込んだもの
  const offlineFiles = () => [...new Set([...SMALL.map((n) => new URL(PARTS[n].src, document.baseURI).href), ...[...document.scripts].map((s) => s.src).filter(Boolean)])];

  root.Lazy = { load, offlineFiles };
})(window);
