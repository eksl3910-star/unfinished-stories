/* 시즌3: 메인폰을 '2030년 12월 24일에 쓰던 폰'으로 보이게 하는 마지막 손질.
   - 배경화면: 눈 오는 밤 (시즌2는 iOS 기본 배경)
   - 날씨: 위치를 묻지 않고 서울의 그날 날씨를 보여 준다. 이야기 시각을 따라간다
   - 시계: 쓰던 알람이 들어 있다 (전부 꺼 둔다 — 진짜 시각에 울리면 안 되므로)
   - 위젯·메시지 목록의 날짜, 네이버 글 사진 */
(() => {
  'use strict';
  const storyClock = () => { try { return String(window.S3Engine.debug().S.clock || ''); } catch { return ''; } };
  /** 이야기 속 지금 {d: 24|25|26…, h} */
  const now = () => {
    const m = storyClock().match(/12월\s*(\d+)일(?:\s*(오전|오후)\s*(\d+):(\d+))?/);
    if (!m) return { d: 24, h: 17 };
    const h = m[3] ? (Number(m[3]) % 12) + (m[2] === '오후' ? 12 : 0) : 12;
    return { d: Number(m[1]), h };
  };

  /* ── 배경화면 ─────────────────────────────── */
  const WALL = 'assets/story3/wall-snow.webp';
  try { if (!MEDIA.wallpaper) { MEDIA.wallpaper = WALL; setWallpaper(); } } catch { /* 없으면 그대로 */ }
  try { extraActions['wallpaper-default'] = () => { storeWallpaper(''); applyWallpaper(WALL); }; } catch { /* 없으면 그대로 */ }

  /* ── 날씨 ─────────────────────────────── */
  // 날짜별 [최저, 최고, 날씨 코드] — 24일 밤에 눈이 시작해 25일 내내 온다
  const DAYS = [[-6, 1, 73], [-5, -1, 75], [-9, -2, 3], [-10, 0, 0], [-7, 2, 1], [-4, 3, 2], [-6, 1, 0], [-8, -1, 3], [-7, 1, 0], [-5, 2, 2]];
  const two = (n) => String(n).padStart(2, '0');
  const iso = (d, h) => { const x = new Date(2030, 11, d, h); return `${x.getFullYear()}-${two(x.getMonth() + 1)}-${two(x.getDate())}T${two(x.getHours())}:00`; };
  const tempAt = (d, h) => { const [lo, hi] = DAYS[Math.min(d - 24, DAYS.length - 1)]; return lo + (hi - lo) * (0.5 + 0.5 * Math.cos((h - 14) / 24 * 2 * Math.PI)); };
  const codeAt = (d, h) => (d === 24 ? (h >= 21 ? 73 : 3) : d === 25 ? (h < 23 ? 75 : 71) : d === 26 ? (h < 4 ? 71 : 3) : DAYS[Math.min(d - 24, DAYS.length - 1)][2]);
  const rainAt = (d, h) => { const c = codeAt(d, h); return c >= 70 ? 80 + (h % 3) * 5 : d === 24 ? 30 + Math.max(0, h - 14) * 6 : 10; };
  const windAt = (d, h) => 7 + ((d * 5 + h * 3) % 9);
  function build() {
    const { d, h } = now(), t = Math.round(tempAt(d, h) * 10) / 10 || 0, w = windAt(d, h);
    const hours = Array.from({ length: 168 }, (_, i) => [d + Math.floor(i / 24), i % 24]);
    const days = Array.from({ length: 7 }, (_, i) => DAYS[Math.min(d - 24 + i, DAYS.length - 1)]);
    return {
      s3: `${d}-${h}`, place: { lat: 37.57, lon: 126.98, label: '서울특별시' },
      current: { time: iso(d, h), temperature_2m: t, apparent_temperature: t - 4, relative_humidity_2m: codeAt(d, h) >= 70 ? 86 : 61, weather_code: codeAt(d, h), wind_speed_10m: w },
      hourly: { time: hours.map(([a, b]) => iso(a, b)), temperature_2m: hours.map(([a, b]) => tempAt(a, b)), weather_code: hours.map(([a, b]) => codeAt(a, b)), precipitation_probability: hours.map(([a, b]) => rainAt(a, b)), wind_speed_10m: hours.map(([a, b]) => windAt(a, b)) },
      daily: { time: days.map((_, i) => iso(d + i, 12)), temperature_2m_min: days.map((x) => x[0]), temperature_2m_max: days.map((x) => x[1]), weather_code: days.map((x) => x[2]) },
    };
  }
  const setCache = () => { try { const n = now(); if (!weatherCache || weatherCache.s3 !== `${n.d}-${n.h}`) weatherCache = build(); } catch { /* 없으면 그대로 */ } };
  setCache();
  try {
    const base = weather;
    weather = function () { setCache(); return base.apply(this, arguments); };
    extraRoutes.weather = weather; extraActions.weather = weather;
    extraActions['weather-locate'] = () => { try { closeOverlay(); } catch { /* 없음 */ } weather(); }; // 진짜 위치는 묻지 않는다
  } catch { /* 없으면 그대로 */ }

  /* ── 시계 알람 ─────────────────────────────── */
  try {
    const KEY = 's3.alarms.v1';
    if (!localStorage.getItem(KEY)) {
      localStorage.setItem(KEY, '1');
      if (!phoneAlarms.length) {
        const a = (hour, minute, label, days = []) => ({ id: `s3-al-${hour}-${minute}`, hour, minute, label, days, snooze: true, enabled: false, snoozeUntil: null, lastFired: null, nextAt: null });
        phoneAlarms = [a(6, 50, '출근', [1, 2, 3, 4, 5]), a(7, 0, '진짜 일어나기', [1, 2, 3, 4, 5]), a(7, 10, '마지막', [1, 2, 3, 4, 5]), a(8, 30, '성당', [0]), a(7, 20, '건강검진'), a(18, 30, '케이크 찾기'), a(22, 0, '영양제', [0, 1, 2, 3, 4, 5, 6])];
        savePhoneAlarms();
      }
    }
  } catch { /* 없으면 그대로 */ }

  /* ── 스크린 타임: 지난 2주와 오늘 쓴 시간을 채운다 (실제로 쓴 시간은 그 위에 더해진다) ─────────────── */
  try {
    const KEY = 's3.usage.v2'; // 날짜를 이야기 속 날짜(2030년 12월)로 적은 판
    if (!localStorage.getItem(KEY)) {
      localStorage.setItem(KEY, '1');
      const has = (id) => Object.hasOwn(appNames, id);
      // 시간대별로 쓰는 앱과 분
      const PLAN = { 0: [['instagram', 11], ['youtube', 9]], 7: [['kakao', 6], ['naver', 4]], 8: [['music', 5], ['instagram', 9], ['kakao', 5]], 9: [['kakao', 4]], 10: [['kakao', 3], ['calendar', 1]], 12: [['instagram', 10], ['kakao', 8], ['naver', 5]], 13: [['x', 4]], 15: [['kakao', 5], ['messages', 1]], 17: [['kakao', 6]], 18: [['music', 4], ['kakao', 9], ['instagram', 6]], 19: [['youtube', 16], ['eats', 4]], 20: [['youtube', 22], ['kakao', 6]], 21: [['instagram', 13], ['x', 7]], 22: [['kakao', 12], ['photos', 3], ['instagram', 9]], 23: [['youtube', 14], ['instagram', 12], ['notes', 2]] };
      const today = window.s3Now ? window.s3Now() : new Date();
      for (let back = 14; back >= 0; back--) {
        const d = new Date(today); d.setDate(d.getDate() - back);
        const key = usageDateKey(d);
        if (prefs.usageHistory[key] && back) continue;
        const day = prefs.usageHistory[key] || { apps: {}, hours: Array.from({ length: 24 }, () => ({})) };
        const wk = [0, 6].includes(d.getDay()) ? 1.35 : 1;
        for (const [h, list] of Object.entries(PLAN)) {
          if (!back && Number(h) >= today.getHours()) continue; // 오늘은 아직 안 온 시각을 비운다
          list.forEach(([id, min], i) => {
            if (!has(id)) return;
            const sec = Math.round(min * 60 * wk * (0.6 + ((back * 7 + Number(h) * 3 + i * 5) % 9) / 10));
            day.apps[id] = (day.apps[id] || 0) + sec; const hr = day.hours[h] = day.hours[h] || {}; hr[id] = (hr[id] || 0) + sec;
          });
        }
        prefs.usageHistory[key] = day;
      }
      prefs.usage = { ...usageDay().apps }; savePrefs();
    }
    const base = screenTimePage;
    screenTimePage = function () { const r = base.apply(this, arguments), fix = () => { if (S.querySelector('.screen-usage-page')) { S.classList.remove('detail-dark'); updateStatus(); } }; fix(); setTimeout(fix, 80); setTimeout(fix, 500); return r; }; // 밝은 화면인데 시각이 흰색으로 남던 것
  } catch { /* 없으면 그대로 */ }

  // 위버스에 뜨던 2026년 앨범 예약 판매 광고창은 2030년에 맞지 않으므로 띄우지 않는다
  try { wvPromotion = function () {}; } catch { /* 없으면 그대로 */ }

  /* ── 메시지 목록: 오늘 온 문자는 시각, 어제 것은 '어제' ─────────────── */
  const TODAY_AT = { 's3-snow': '오후 4:10', 's3-bakery': '오후 4:45' };
  try {
    const base = messages;
    messages = function () {
      const r = base.apply(this, arguments), { d } = now();
      for (const [id, at] of Object.entries(TODAY_AT)) {
        const t = S.querySelector(`.detail-message-row[data-id="${id}"] time`);
        if (t && d <= 25) t.textContent = (d === 24 ? at : '어제') + '　›';
      }
      return r;
    };
    extraRoutes.messages = messages; extraActions.messages = messages;
  } catch { /* 없으면 그대로 */ }

  /* ── 위젯 화면 채우기: 사진 · 썸원 · 카카오뱅크 ─────────────── */
  /* 위젯 사진은 반드시 사진 앱에 있는 사진이어야 한다(누르면 그 사진이 열린다). 아래 한 장을 보관함에 넣어 둔다. */
  const WID = { id: 'S3PH-widget', src: 'assets/story3/p05.webp', time: '오후 11:42' };
   
  const YEARS2 = [
    [1, [2028, 12, 30], '오후 10:48', '놀이터'], [2, [2029, 2, 17], '오후 7:26', '초밥'], [3, [2029, 4, 14], '오후 9:03', '귤나무'],
    [4, [2029, 5, 26], '오후 6:51', '삼겹살'], [5, [2029, 7, 8], '오후 1:37', '숲 비 오는 날'], [6, [2029, 10, 13], '오후 4:15', '와플'],
    [7, [2030, 1, 12], '오후 8:32', '햄버거'], [8, [2030, 3, 22], '오후 11:09', '횡단보도'], [9, [2030, 4, 27], '오후 8:44', '케이크 딸기'],
    [10, [2030, 8, 3], '오후 7:18', '망고'],
  ].map(([n, [y, m, d], time, caption]) => ({ id: 'S3PH-' + String(n).padStart(2, '0'), offset: Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2030, 11, 24)) / 864e5), time, caption }));
  try {
    for (const p of YEARS2) MEDIA.photos[p.id] = `assets/story2/${p.id.toLowerCase()}.webp`;
    const off = -31, b = stBuildPhotos; // 12월 24일에서 31일 전 = 11월 23일
    MEDIA.photos[WID.id] = WID.src;
    stBuildPhotos = function () {
      const r = b.apply(this, arguments);
      if (!photoData.some((x) => x.id === WID.id)) photoData.push({ id: WID.id, offset: off, date: stShort(off), time: WID.time, caption: '' });
      for (const p of YEARS2) if (!photoData.some((x) => x.id === p.id)) photoData.push({ ...p, date: stShort(p.offset) });
      photoData.sort((a, c) => (c.offset ?? -9999) - (a.offset ?? -9999));
      return r;
    };
    stRebuildRecords(true);
  } catch { /* 사진 앱이 없으면 그대로 */ }
  try {
    const base = widgetHome;
    widgetHome = function () {
      const r = base.apply(this, arguments);
      const host = (typeof launcherBuildSlot !== 'undefined' && launcherBuildSlot) || S, box = host.querySelector('.widget-home .widgets');
      if (!box || box.parentElement.querySelector('.s3-wid')) return r;
      const { src } = WID, cap = '2030년 11월';
      let bank = null;
      try { bank = window.S3Bank.book('joint').bal; } catch { /* 은행 없음 */ }
      box.insertAdjacentHTML('afterend', `<div class="s3-wid">
        ${B('photo', `<img src="${src}" alt="" loading="lazy"><small>사진 추천</small><b>${cap}</b>`, `data-id="${WID.id}" class="s3-w-photo" aria-label="사진 위젯"`)}
        ${B('sumone', `<i>♥</i><small>${esc(state.name || '나')} · 정환</small><b>${ST_DAYS_TOGETHER + (now().d - 24)}일</b>`, 'class="s3-w-sum" aria-label="썸원 위젯"')}
        ${bank == null ? '' : B('bank', `<small>데이트 통장</small><b>${Number(bank).toLocaleString('ko-KR')}원</b><em>카카오뱅크</em>`, 'class="s3-w-bank" aria-label="카카오뱅크 위젯"')}
      </div>`);
      return r;
    };
    launcherStamp = ''; // 다음에 홈을 그릴 때 새로 만든다
  } catch { /* 없으면 그대로 */ }

  // 돈을 쓰거나 날짜가 바뀌면 위젯 숫자도 바꾼다
  try {
    const base = updateLauncherRecords;
    updateLauncherRecords = function () {
      setCache();
      const r = base.apply(this, arguments);
      try {
        document.querySelectorAll('.s3-w-bank b').forEach((b) => { b.textContent = Number(window.S3Bank.book('joint').bal).toLocaleString('ko-KR') + '원'; });
        document.querySelectorAll('.s3-w-sum b').forEach((b) => { b.textContent = ST_DAYS_TOGETHER + (now().d - 24) + '일'; });
      } catch { /* 없음 */ }
      return r;
    };
  } catch { /* 없으면 그대로 */ }

  // 세컨폰 홈 위젯이 쓰는 지금 날씨
  window.S3Real = { weather() { const { d, h } = now(), [lo, hi] = DAYS[Math.min(d - 24, DAYS.length - 1)], c = codeAt(d, h); return { t: Math.round(tempAt(d, h)) || 0, lo, hi, snow: c >= 70, label: c >= 70 ? '눈' : c === 0 ? '맑음' : '흐림', d, day: '일월화수목금토'[new Date(2030, 11, d).getDay()] }; } };

  // 위젯은 앱보다 먼저 그려지므로 날씨가 준비된 뒤 한 번 더 채운다
  try { updateLauncherRecords(); } catch { /* 다음에 그려질 때 */ }
})();
