// Mac で開いたときだけ: 選んだ服の写真を Claude に見せて、3Dの仕様書を作る
(function (root) {
  const LOCAL = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const M = { available: false, running: false, total: 0, done: 0, made: 0, failed: [], now: new Map(), message: '' };
  let stopper = null, studio = null, lock = Promise.resolve();
  const notify = () => M.onChange?.();

  async function init() {
    if (!LOCAL) return;
    try { M.available = (await (await fetch('api/3d/status', { cache: 'no-store' })).json()).ok === true; } catch { M.available = false; }
  }
  const jpeg = (c) => c.toDataURL('image/jpeg', 0.9);

  async function ask(body, signal) {
    let r;
    try { r = await (await fetch('api/3d', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal })).json(); } catch (e) {
      if (signal.aborted) throw e;
      throw Object.assign(new Error('このMacのアプリに接続できません。起動し直してください'), { stop: true });
    }
    if (!r.ok) throw Object.assign(new Error(r.error || '3Dにできませんでした'), { stop: ['limit', 'login', 'missing', 'model'].includes(r.code) });
    return r.spec;
  }

  // 今の仕様書で組んだ正面と背面。画面とは別の描画で、1着ずつ使う
  function render(item, spec, canvas) {
    const run = async () => {
      studio = studio || new Closet3D.Viewer();
      const slot = Recommend.slotOf(item);
      await studio.show([{ slot, kind: spec.kind, item, spec, picture: async () => canvas, key: `make:${item.id}:${Math.random()}` }], { gender: item.owner, size: 640 });
      const P = item.owner === 'her' ? 0.92 : 1, close = { hat: { y: 168 * P, d: 190 }, shoes: { y: 14, d: 170 } }[slot] || null;
      return studio.snap([0, Math.PI], 440, 620, close);
    };
    lock = lock.then(run, run);
    return lock;
  }

  async function build(item, { note, old }, signal, step) {
    const type = item.type, base = { type, photo: jpeg(await Pic.square(item, 1000, '#ffffff')) }, canvas = await Pic.square(item);
    const good = async (body) => {
      let bad = '';
      for (let n = 0; n < 2; n++) { // 形の合わない返事は、理由を添えて1回だけ聞き直す
        const c = Spec3D.check(await ask({ ...base, ...body, bad }, signal), type);
        if (c.ok) return c.spec;
        bad = c.reason;
      }
      throw new Error(`写真から形を読み取れませんでした(${bad})`);
    };
    const views = async (spec) => ({ spec, sheet: Closet3D.overlay(spec, canvas), render: await render(item, spec, canvas) });
    if (note) { step('直しています'); return good({ mode: 'fix', note, ...(await views(old)) }); }
    step('写真を読み取っています');
    const first = await good({ mode: 'make' });
    if (['shoes', 'scarf'].includes(first.kind)) return first;
    step('写真と見比べて直しています');
    try { return await good({ mode: 'review', ...(await views(first)) }); } catch (e) {
      if (signal.aborted) throw e;
      if (e.stop) M.message = `${e.message}(見直し前の3Dを使います)`; // 1回目の結果はむだにしない
      return first;
    }
  }

  // items を順に(同時に2着まで)3Dにする。save(item, sig, spec) が保存を受け持つ
  async function run(items, { save, note = '', old = null }) {
    if (M.running || !items.length) return;
    stopper = new AbortController();
    const { signal } = stopper, queue = [...items];
    Object.assign(M, { running: true, total: items.length, done: 0, made: 0, failed: [], message: '' });
    M.now.clear();
    notify();
    const worker = async () => {
      while (queue.length && !signal.aborted) {
        const item = queue.shift(), sig = Spec3D.sig(item);
        try {
          const spec = await build(item, { note, old }, signal, (t) => { M.now.set(item.id, t); notify(); });
          if (signal.aborted) return;
          if (await save(item, sig, spec)) M.made++; else M.failed.push({ id: item.id, reason: '途中で写真が変わったため、保存しませんでした' });
        } catch (e) {
          if (signal.aborted) return;
          console.warn(e);
          M.failed.push({ id: item.id, reason: e.message });
          if (e.stop) { M.message = e.message; queue.length = 0; }
        } finally { M.now.delete(item.id); }
        M.done++;
        notify();
      }
    };
    await Promise.all([worker(), worker()]);
    if (signal.aborted) M.message = '中止しました。できた分は残っています';
    M.running = false;
    M.now.clear();
    studio?.dispose();
    studio = null;
    notify();
  }
  Object.assign(M, { init, run, stop: () => stopper?.abort() });
  root.Make3D = M;
})(window);
