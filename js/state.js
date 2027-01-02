// 画面の共通の土台: 定数・小さな変換・アプリの状態。公開先の App もここで作る
(function (root) {
  const $ = (sel, el = document) => el.querySelector(sel);
  const app = $('#app'), sheet = $('#sheet'), confirmBox = $('#confirm'), toastEl = $('#toast');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const safeColor = (c) => (/^#[0-9a-f]{6}$/i.test(c || '') ? c.toLowerCase() : '#a3a3a0');
  const pad2 = (v) => String(v).padStart(2, '0');
  const localDate = (d = new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const WEEK = ['日', '月', '火', '水', '木', '金', '土'];
  const fmtDate = (iso) => { const d = new Date(`${iso}T00:00:00`); return `${d.getMonth() + 1}/${d.getDate()}(${WEEK[d.getDay()]})`; };

  const NO_EDIT = { rotate: 0, flip: false, crop: null };
  const DEFAULT_PLACE = { name: '山口市', admin: '山口県', lat: 34.18333, lon: 131.46667 };
  const DEFAULT_PROFILES = {
    him: { name: '男性', adjust: 0 },
    her: { name: '女性', adjust: 0 },
  };
  const SLOTS = [
    { key: 'outer', label: 'アウター', cat: 'outer' },
    { key: 'top', label: 'トップス', cat: 'top' },
    { key: 'dress', label: 'ワンピース', cat: 'dress' },
    { key: 'bottom', label: 'ボトムス', cat: 'bottom' },
    { key: 'shoes', label: '靴', cat: 'shoes' },
    { key: 'hat', label: '帽子', cat: 'acc' },
    { key: 'scarf', label: 'マフラー', cat: 'acc' },
    { key: 'bag', label: 'バッグ', cat: 'acc' },
  ];

  const state = {
    owner: 'him', tab: 'today', profiles: DEFAULT_PROFILES, place: DEFAULT_PLACE,
    items: [], looks: [], forecast: [], forecastFetched: null, weatherError: null, weatherLoading: false,
    date: localDate(), mood: 'relax', seed: 1, proposal: null, manual: null, manualOpen: false,
    category: 'all', logMode: 'worn', urls: new Map(), queue: [], moods: {}, artMode: null, artMode2: null, look3d: 0, no3d: false, specs: new Map(),
    lockOwner: null, // この端末を使う人を固定するとき 'him' / 'her'
    aiStatus: 'none', aiAsked: false, aiSetting: 'auto', aiBlocked: false, aiLightFailures: 0, aiLast: null, aiStop: null, aiProgress: null, procToken: 0, prefetch: null,
    storageProtection: 'unknown', // 'protected' / 'unprotected' / 'unknown'(ブラウザが対応していない)
  };

  root.App = { $, app, sheet, confirmBox, toastEl, esc, uid, safeColor, localDate, fmtDate, NO_EDIT, DEFAULT_PLACE, DEFAULT_PROFILES, SLOTS, state };
})(window);
