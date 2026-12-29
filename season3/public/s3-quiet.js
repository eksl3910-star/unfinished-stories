

(() => {
  if (typeof ST !== 'function') return;
  const pin = () => {
    try {
      const s = ST();
      const d = Object.getOwnPropertyDescriptor(s, 'startedAt');
      if (d && d.get) return;
      Object.defineProperty(s, 'startedAt', { get: () => 0, set() {}, configurable: true, enumerable: true });
    } catch { /* state 가 아직 없으면 다음 번에 */ }
  };
  // 시즌1 하루 넘기기(story-days.js)는 startedAt 이 0이면 '20분 지남'으로 보고 밤을 넘겨 버린다 → 하루 넘기기를 끈다
  try { sdOvernight = function () {}; sdNewDay = function () {}; } catch { /* 없으면 그대로 */ }
  try { const s = ST(); if (s.day || s.overnight) { s.day = 0; s.overnight = 0; s.dayDoneAt = 0; s.clock = null; save(); } } catch { /* 처음엔 없음 */ }
  pin();
  // 잠금화면·알림 센터의 카톡 알림과 X·위버스 알림은 '이야기가 시작됐을 때'만 그려지므로, 그리는 순간에만 시작된 것으로 보이게 한다
  const started = (f) => function () {
    const s = ST(), d = Object.getOwnPropertyDescriptor(s, 'startedAt');
    Object.defineProperty(s, 'startedAt', { value: 1, configurable: true, writable: true, enumerable: true });
    try { return f.apply(this, arguments); } finally { if (d) Object.defineProperty(s, 'startedAt', d); }
  };
  try { stLockPaint = started(stLockPaint); } catch { /* 없으면 그대로 */ }
  try { notificationCenter = started(notificationCenter); } catch { /* 없으면 그대로 */ }
  try { const banner = floodBanner, kept = started(banner); floodBanner = function (app) { return (app === 'x' || app === 'weverse' ? kept : banner).apply(this, arguments); }; } catch { /* 없으면 그대로 */ }
  setInterval(pin, 300); // 초기화 등으로 state.story 가 새 객체로 바뀌면 다시 묶는다
  window.S3_QUIET = true;
})();
