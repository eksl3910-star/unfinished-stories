

(() => {
  'use strict';
  if (typeof ST !== 'function' || typeof stMinutes !== 'function') return;
  const DAY = 1440, START = 17 * 60 + 50; // 이야기가 시작되기 전: 12월 24일 오후 5:50
  const D0 = new Date(2030, 11, 24);

   
  const parse = (t) => {
    const m = String(t || '').match(/(\d+)월\s*(\d+)일(?:\s*(오전|오후)\s*(\d+):(\d+))?/);
    if (!m) return null;
    const d = Math.round((new Date(2030, m[1] - 1, +m[2]) - D0) / 864e5);
    return d * DAY + (m[3] ? ((+m[4] % 12) + (m[3] === '오후' ? 12 : 0)) * 60 + +m[5] : 0);
  };
  const date = (a) => new Date(2030, 11, 24, 0, Math.floor(a));
  const hm = (a) => { const t = ((Math.floor(a) % DAY) + DAY) % DAY, h = Math.floor(t / 60); return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${String(t % 60).padStart(2, '0')}`; };
  const text = (a) => { const d = date(a); return `${d.getMonth() + 1}월 ${d.getDate()}일 ${hm(a)}`; };

  const kept = Number(ST().s3clock);
  let base = Number.isFinite(kept) && ST().s3clock != null ? kept : START, at = Date.now(), cap = base + 20;
  const now = () => Math.min(cap, base + Math.max(0, Date.now() - at) / 60000);

  function set(clock, next) {
    const a = parse(clock);
    if (a == null) return;
    base = a; at = Date.now(); cap = next != null && next > a ? next - 1 : a + 180;
    ST().s3clock = Math.floor(a);
  }
  /** 새 회차: 처음 시각으로 */
  function reset() { base = START; at = Date.now(); cap = START + 1; ST().s3clock = START; }

  // 시즌2 화면들이 쓰는 시계: 하루 안의 분(stMinutes)과 며칠째인지(ST().day)
  stMinutes = function (t = Date.now()) { return (((now() + Math.min(0, t - Date.now()) / 60000) % DAY) + DAY) % DAY; };
  const pin = () => {
    try {
      const s = ST(), d = Object.getOwnPropertyDescriptor(s, 'day');
      if (!(d && d.get)) Object.defineProperty(s, 'day', { get: () => Math.floor(now() / DAY), set() {}, configurable: true, enumerable: false }); // 저장하지 않는다(시즌1·2 이야기가 날짜를 보고 움직이지 않게)
      const f = Math.floor(now());
      if (s.s3clock !== f) s.s3clock = f;
    } catch { /* state 가 아직 없으면 다음 번에 */ }
  };
  pin();
  setInterval(pin, 300);

  window.S3Clock = { set, reset, parse, now, date: () => date(now()), text: () => text(now()), time: () => hm(now()), day: () => Math.floor(now() / DAY), label: text };
  /** 이야기 속 지금. 진짜 날짜(new Date())를 쓰던 화면들이 이걸 쓴다 */
  window.s3Now = () => date(now());
})();
