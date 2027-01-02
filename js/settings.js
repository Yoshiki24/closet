// 「設定」の画面
// 先に読み込むもの: ai-policy.js, ai.js, state.js, ui.js, ai-run.js
// 後で読み込むもの(動くときに App.名前 で呼ぶ): pwa.js の storageNoteHTML
(function (App) {
  const { state, esc, progressBar, aiEnv, aiModeName } = App;

  function viewSettings() {
    const o = state.owner, p = state.profiles;
    const samples = state.items.filter((i) => i.sample).length;
    const adj = p[o].adjust || 0;
    return `<div class="settings">
      <section class="card"><h2>この端末を使う人</h2>
        <p class="small muted" style="margin:0 0 10px">スマホを1人で使うときは固定すると、もう1人の側に間違って登録することを防げます。固定はこの端末だけの設定です。</p>
        <div class="chips" role="group" aria-label="この端末を使う人">
          ${[['none', '切り替えて使う'], ['him', `${esc(p.him.name)}専用`], ['her', `${esc(p.her.name)}専用`]].map(([id, label]) => `<button class="chip" data-act="lock" data-id="${id}" aria-pressed="${(state.lockOwner || 'none') === id}">${label}</button>`).join('')}
        </div>
      </section>
      <section class="card"><h2>使う人の名前</h2>
        <div class="form-row"><label for="name-him">男性の方</label><input class="input" id="name-him" maxlength="12" value="${esc(p.him.name)}"></div>
        <div class="form-row"><label for="name-her">女性の方</label><input class="input" id="name-her" maxlength="12" value="${esc(p.her.name)}"></div>
      </section>
      <section class="card"><h2>${esc(p[o].name)}の暑がり・寒がり</h2>
        <div class="range-row"><span class="small muted">暑がり</span><input type="range" id="adjust" min="-4" max="4" step="1" value="${adj}" aria-label="暑がり・寒がりの調整"><span class="small muted">寒がり</span></div>
        <p class="small muted" id="adjust-text" style="margin:6px 0 0">${adjustText(adj)}</p>
      </section>
      <section class="card"><h2>天気を見る場所</h2>
        <p class="small" style="margin:0 0 8px">現在: ${esc(state.place.name)}${state.place.admin ? `(${esc(state.place.admin)})` : ''}</p>
        <form id="place-form" class="btn-row"><input class="input" style="flex:1;min-width:180px" id="place-q" placeholder="例: 宇部市" aria-label="市区町村名"><button class="btn" type="submit">検索</button></form>
        <div id="place-results"></div>
      </section>
      ${aiSettingsHTML()}
      <section class="card"><h2>バックアップ</h2>
        <p class="small muted" style="margin:0 0 10px">写真と記録はこのブラウザの中だけに保存され、外部には送りません。ブラウザのデータを消すと失われるので、ときどき保存してください。別の端末へ移すときにも使えます。</p>
        ${App.storageNoteHTML()}
        <div class="btn-row">
          <button class="btn" data-act="backup" data-id="${o}">${esc(p[o].name)}の分を保存</button>
          ${state.lockOwner ? '' : '<button class="btn" data-act="backup" data-id="all">2人分を保存</button>'}
          <button class="btn" data-act="restore">ファイルから復元</button>
        </div>
      </section>
      <section class="card"><h2>3Dのデータ</h2>
        <p class="small muted" style="margin:0 0 10px">服の写真からの3D化は、Macで開いたときだけできます。スマホで見るには、①スマホのバックアップをMacで復元、②Macで3Dにして「3Dデータを保存」、③そのファイルをスマホで取り込みます。服の情報や写真は変わりません。</p>
        <div class="btn-row"><button class="btn" data-act="export-3d">3Dデータを保存</button><button class="btn" data-act="import-3d">3Dデータを取り込む</button></div>
      </section>
      ${samples ? `<section class="card"><h2>サンプルの服</h2><p class="small muted" style="margin:0 0 10px">${esc(p[o].name)}のクローゼットにサンプルが${samples}点あります。</p><button class="btn danger" data-act="remove-samples">サンプルを削除</button></section>` : `<section class="card"><h2>サンプルの服</h2><p class="small muted" style="margin:0 0 10px">操作を試すための服を、${esc(p[o].name)}のクローゼットに追加できます。あとでまとめて削除できます。</p><button class="btn" data-act="sample">サンプルを追加</button></section>`}
    </div>`;
  }

  function aiSettingsHTML() {
    const st = state.aiStatus;
    const mode = Ai.mode;
    const mb = AiPolicy.downloadMB(mode);
    let body;
    if (state.aiProgress !== null) {
      body = `<p class="small" style="margin:0 0 8px" role="status">AIを準備しています ${Math.round(state.aiProgress * 100)}%</p>${progressBar(state.aiProgress)}`;
    } else if (st === 'blocked') {
      body = `<p class="small" style="margin:0 0 10px">この端末では、AIの処理が続けて止まったため、AIを止めています。写真は簡易の切り抜きで登録します。</p>
        <button class="btn" data-act="ai-unblock">もう一度試す</button>`;
    } else if (st === 'ready') {
      body = `<p class="small" style="margin:0 0 10px">準備済み<span id="ai-size">${state.aiSize ? `(${state.aiSize}MB)` : ''}</span>。写真の向き・背景の切り抜き・種類などの判別を、この端末の中で行います。</p>
        <button class="btn danger" data-act="ai-remove">AIを削除</button>`;
    } else if (st === 'unsupported') {
      body = '<p class="small muted" style="margin:0">このブラウザでは使えません。簡易の切り抜きと手での入力で登録できます。</p>';
    } else {
      body = `<p class="small muted" style="margin:0 0 10px">写真の向きと背景の切り抜きを自動で直し、種類・色・柄などを判別して入力します。写真は外部に送りません。初回だけ約${mb}MBを取得します。</p>
        <button class="btn" data-act="ai-prepare">AIを準備する</button>`;
    }
    const auto = AiPolicy.effectiveMode('auto', aiEnv());
    const modes = [['auto', `自動(${aiModeName(auto)})`], ['light', '軽量'], ['high', '高品質']];
    const mem = navigator.deviceMemory ? `・メモリの目安 ${navigator.deviceMemory}GB以上` : '';
    const last = state.aiLast ? `判別 ${state.aiLast.device.vision === 'webgpu' ? 'WebGPU' : 'WASM'}・切り抜き WASM・${(state.aiLast.ms / 1000).toFixed(1)}秒(${aiModeName(state.aiLast.mode)})` : 'まだありません';
    const stop = state.aiStop ? (() => { const d = new Date(state.aiStop.at); return `${d.getMonth() + 1}/${d.getDate()} ${AiPolicy.stepLabel(state.aiStop.step)}の途中(${aiModeName(state.aiStop.mode)}${state.aiStop.reason === 'closed' ? '・アプリが閉じた' : ''})`; })() : 'なし';
    return `<section class="card" id="ai-settings"><h2>写真のAI</h2>${body}
      <div class="form-row" style="margin:16px 0 8px"><span class="label">切り抜きのモード</span>
        <div class="chips" role="group" aria-label="切り抜きのモード">${modes.map(([id, label]) => `<button class="chip" data-act="ai-mode" data-id="${id}" aria-pressed="${state.aiSetting === id}">${label}</button>`).join('')}</div>
        <p class="small muted" style="margin:4px 0 0">軽量: 約${AiPolicy.downloadMB('light')}MB。スマホ向けで速いが、服と背景の色が近い写真は苦手。高品質: 約${AiPolicy.downloadMB('high')}MB。きれいだが重い</p></div>
      <dl class="ai-diag small">
        <dt>この端末</dt><dd>${aiEnv().mobile ? 'スマホ・タブレット' : 'パソコン'}${mem}</dd>
        <dt>前回の処理</dt><dd>${esc(last)}</dd>
        <dt>止まった記録</dt><dd>${esc(stop)}</dd>
      </dl></section>`;
  }

  function adjustText(v) {
    if (!v) return '標準(予報の体感温度のまま)';
    return v > 0 ? `寒がり: 予報より${v}℃低く感じる前提で提案します` : `暑がり: 予報より${-v}℃高く感じる前提で提案します`;
  }

  Object.assign(App, { viewSettings, adjustText });
})(window.App);
