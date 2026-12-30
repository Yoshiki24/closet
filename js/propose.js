// 天気の取得・手入力・場所の変更と、提案の作り直し
// 先に読み込むもの: recommend.js, db.js, weather.js, state.js, ui.js, log.js
// 後で読み込むもの(動くときに App.名前 で呼ぶ): app.js の render
(function (App) {
  const { state, localDate, toast, wearInfo } = App;

  // ---- 天気 ----
  function weatherForDate() {
    if (state.manual) return state.manual;
    return state.forecast.find((d) => d.date === state.date) || null;
  }

  function placeKey() { return `${state.place.lat},${state.place.lon}`; }

  async function loadWeather(force) {
    const cached = await DB.getMeta('forecast', null);
    const today = localDate();
    if (cached?.place === placeKey() && cached.days?.length) {
      state.forecast = cached.days;
      state.forecastFetched = cached.fetchedAt;
      if (!force && Date.now() - cached.fetchedAt < 3 * 3600 * 1000 && cached.days.some((d) => d.date === today)) return;
    }
    state.weatherLoading = true;
    state.weatherError = null;
    if (state.tab === 'today') App.render();
    try {
      const days = await Weather.forecast(state.place.lat, state.place.lon);
      state.forecast = days;
      state.forecastFetched = Date.now();
      await DB.setMeta('forecast', { place: placeKey(), days, fetchedAt: state.forecastFetched });
    } catch (err) {
      console.warn(err);
      state.weatherError = '天気を取得できませんでした。通信を確認するか、気温を手入力してください。';
      if (!state.forecast.some((d) => d.date === state.date)) state.manualOpen = true;
    } finally {
      state.weatherLoading = false;
      refreshProposal();
    }
  }

  function weatherKind(w) {
    if (w.manualKind) return w.manualKind;
    return Weather.kind(w.code);
  }

  function applyManual(temp, kind) {
    const rain = kind === 'rain' || kind === 'snow';
    state.manual = {
      tMax: temp, tMin: temp - 6, feelMax: temp, feelMin: temp - 6, precipProb: rain ? 90 : 0, precipSum: rain ? 5 : 0,
      windMax: 2, code: kind === 'snow' ? 73 : rain ? 63 : kind === 'cloud' ? 3 : 1, manualKind: kind,
    };
    state.seed = 1;
    refreshProposal();
  }

  async function setPlace(place) {
    await DB.setMeta('place', place);
    state.place = place;
    state.forecast = [];
    state.date = localDate();
    toast(`${place.name}の天気を使います`);
    App.render();
    await loadWeather(true);
    App.render();
  }

  // ---- 提案 ----
  function context() {
    const { last } = wearInfo();
    return {
      weather: weatherForDate(), mood: state.mood, seed: state.seed, date: state.date,
      adjust: state.profiles[state.owner].adjust || 0, lastWorn: last,
    };
  }

  function refreshProposal() {
    const w = weatherForDate();
    state.proposal = w ? Recommend.recommend(state.items, context()) : null;
    if (state.tab === 'today') App.render();
  }

  Object.assign(App, { weatherForDate, loadWeather, context, refreshProposal, weatherKind, applyManual, setPlace });
})(window.App);
