

(() => {
  'use strict';
  if (typeof appNames === 'undefined' || typeof extraRoutes === 'undefined') return;
  const ID = 'bank', NAME = '카카오뱅크';
  const won = (n) => Math.abs(n).toLocaleString('ko-KR') + '원';
  const pad = (n) => String(n).padStart(2, '0');
  const me = () => (state.familyName || '') + (state.name || '나');
  const st = () => { const s = (state.s3bank = state.s3bank || {}); s.log = s.log || []; s.sent = s.sent || []; return s; };
  const WD = '일월화수목금토', S3_IMG = (window.S3_BASE || '') + '/assets/story3/';

  /* ── 거래 ─────────────────────────────── */
  const JEND = 1454300, MEND = 612340; // 12월 24일 오후의 잔액
  let seed = 7;
  const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const tx = (y, m, d, t, name, amt, memo = '') => ({ k: y * 1e8 + m * 1e6 + d * 1e4 + Number(t.replace(':', '')), y, m, d, t, name, amt, memo });

  /* 모임통장: 매달 1일 둘이 20만원씩. 쓴 곳은 해가 갈수록 줄어든다 */
  function jointBase() {
    seed = 11;
    const L = [
      tx(2028, 12, 24, '18:29', '오븐 스물넷', -34000), tx(2028, 12, 9, '19:31', '영화관 용산', -30000), tx(2028, 12, 9, '19:36', '영화관 매점', -13500),
      tx(2029, 2, 15, '22:04', '다이닝 온', -168000, '4주년'), tx(2029, 4, 7, '15:20', '윤중로 커피차', -11000), tx(2029, 4, 7, '18:42', '여의도 칼국수', -23000),
      tx(2029, 7, 4, '21:10', '강릉 숙소 예약', -240000), tx(2029, 7, 5, '09:12', '승차권 예매', -110400), tx(2029, 7, 20, '12:30', '초당순두부', -26000), tx(2029, 7, 20, '15:48', '안목 커피', -14500), tx(2029, 7, 21, '18:55', '중앙시장 횟집', -86000), tx(2029, 7, 22, '10:20', '강릉 빵집', -21000),
      tx(2029, 11, 10, '20:16', '한우 다온', -132000, '생일 저녁'), tx(2029, 12, 24, '18:20', '오븐 스물넷', -36000), tx(2029, 12, 24, '18:44', '와인샵 온유', -42000),
      tx(2030, 2, 15, '22:11', '다이닝 온', -176000, '5주년'), tx(2030, 5, 25, '19:40', '연남 파스타', -47000), tx(2030, 7, 13, '20:32', '닭갈비 사거리', -58000), tx(2030, 8, 18, '19:15', '초밥 다원', -64000),
      tx(2030, 9, 15, '20:48', '연탄 고깃집', -72000), tx(2030, 10, 12, '21:06', 'CU 한강공원점', -11800), tx(2030, 11, 7, '22:02', '커피온도', -13500), tx(2030, 12, 21, '16:27', '이마트 용산점', -58400), tx(2030, 12, 15, '12:21', '오븐 스물넷', -39000, '케이크 예약'),
    ];
    const pool = [['스타벅스', 9800], ['메가박스', 30000], ['이마트 용산점', 46300], ['파리바게뜨', 12400], ['올리브영', 23800], ['김밥 하루', 13500], ['곱창 이모네', 54000], ['떡볶이 골목', 17000], ['돈까스 명가', 26000], ['GS25', 7400], ['카카오T 택시', 14200], ['보쌈 한상', 39000], ['국밥 사거리', 20000], ['교보문고', 31500]];
    for (let y = 2028, m = 12; y < 2030 || m <= 12; m++) {
      if (m > 12) { m = 1; y++; if (y > 2030) break; }
      L.push(tx(y, m, 1, '09:00', '{me}', 200000, m + '월 회비'), tx(y, m, 1, '09:00', '신정환', 200000, m + '월 회비'));
      const n = y < 2030 ? 6 : m <= 3 ? 4 : m <= 6 ? 2 : m <= 9 ? 1 : 0;
      for (let i = 0; i < n; i++) { const [nm, a] = pick(pool); L.push(tx(y, m, 3 + Math.floor(rnd() * 25), pad(12 + Math.floor(rnd() * 10)) + ':' + pad(Math.floor(rnd() * 60)), nm, -(a + Math.floor(rnd() * 20) * 100))); }
      if (y === 2030 && m === 12) break;
    }
    // 남은 돈은 세이프박스에 모아 두었다
    const sum = (A) => A.reduce((n, x) => n + x.amt, 0), left = sum(L), box = left - JEND, a = Math.min(box, Math.floor((sum(L.filter((x) => x.y < 2030)) - 150000) / 10000) * 10000);
    L.push(tx(2029, 12, 31, '21:40', '세이프박스', -a, '여행 모으기'), tx(2030, 8, 25, '20:05', '세이프박스', -(box - a), '여행 모으기'));
    L.box = box;
    return L;
  }
  /* 내 통장: 최근 여섯 달 */
  function mineBase() {
    seed = 23;
    const L = [];
    const pool = [['스타벅스 강남역점', 6300], ['CU 효창공원점', 5200], ['GS25 용산점', 8700], ['올리브영', 24900], ['김밥 하루', 8500], ['다이소', 7000], ['파리바게뜨', 9200], ['교촌치킨', 23000], ['카카오T 택시', 11800], ['지에스더프레시', 31200], ['알라딘', 16200], ['약국', 6500]];
    for (let m = 7; m <= 12; m++) {
      if (m < 12) L.push(tx(2030, m, 25, '09:20', '{me}', 480000, '신한은행')); else L.push(tx(2030, 12, 24, '09:20', '{me}', 480000, '신한은행'));
      L.push(tx(2030, m, 1, '09:00', '데이트 통장', -200000, m + '월 회비'));
      L.push(tx(2030, m, 5, '10:00', '유튜브 프리미엄', -14900), tx(2030, m, 15, '08:00', '티머니 충전', -50000));
      const n = m === 12 ? 9 : 11;
      for (let i = 0; i < n; i++) { const [nm, a] = pick(pool); L.push(tx(2030, m, 1 + Math.floor(rnd() * (m === 12 ? 22 : 27)), pad(8 + Math.floor(rnd() * 14)) + ':' + pad(Math.floor(rnd() * 60)), nm, -(a + Math.floor(rnd() * 15) * 100))); }
    }
    for (let i = 0; i < 21; i++) { const d = new Date(2030, 7, 4 + i * 7); L.push(tx(2030, d.getMonth() + 1, d.getDate(), '06:10', '26주적금', -(i + 1) * 1000, i + 1 + '주차')); }
    L.push(tx(2030, 12, 16, '19:50', '쿠팡이츠', -17500), tx(2030, 11, 30, '22:33', '쿠팡이츠', -23000), tx(2030, 9, 28, '18:57', '쿠팡이츠', -31000), tx(2030, 12, 2, '21:14', '이정희', -100000, '김장'), tx(2030, 9, 12, '11:30', '이정희', -200000, '추석'),
      tx(2030, 11, 23, '21:02', '한수빈', 18500, '떡볶이'), tx(2030, 7, 3, '19:12', '케이크 온', -35000), tx(2030, 10, 6, '14:40', '한수빈', -12000, '커피'));
    return L;
  }
  let J0 = null, M0 = null;
  const byNew = (a, b) => b.k - a.k;
   
  const storyTx = () => st().log.map((l) => {
    const m = l.t.match(/^\[모임통장\][^\n]*\n([\d,]+)원 출금\n(.+)/), d = String(l.date || '').match(/(\d+)월 (\d+)일/), h = String(l.at || '').match(/(오전|오후) (\d+):(\d+)/);
    return m && d && h ? tx(2030, +d[1], +d[2], pad((+h[2] % 12) + (h[1] === '오후' ? 12 : 0)) + ':' + h[3], m[2], -Number(m[1].replace(/,/g, ''))) : null;
  }).filter(Boolean);
  // 내 계좌끼리 옮긴 돈은 받는 쪽에도 입금으로 적는다(x.own 이 없는 예전 기록은 받는 사람 이름으로 안다)
  const isOwn = (x) => x.own ?? x.to === (x.acc === 'mine' ? '데이트 통장' : me());
  const sentTx = (acc) => st().sent.flatMap((x) => (x.acc === acc ? [tx(2030, x.m, x.d, x.t, x.to, -x.amt, x.memo || '')] : isOwn(x) ? [tx(2030, x.m, x.d, x.t, x.acc === 'mine' ? me() : '데이트 통장', x.amt, x.memo || '')] : []));
  function book(acc) {
    J0 = J0 || jointBase(); M0 = M0 || mineBase();
    const list = [...(acc === 'joint' ? [...J0, ...storyTx()] : M0), ...sentTx(acc)].sort(byNew);
    const base = acc === 'joint' ? JEND : MEND;
    const added = acc === 'joint' ? [...storyTx(), ...sentTx(acc)] : sentTx(acc);
    let bal = base + added.reduce((n, x) => n + x.amt, 0);
    const now = bal;
    for (const x of list) { x.bal = bal; bal -= x.amt; }
    return { list, bal: now };
  }
  const ACC = {
    mine: { name: () => (state.name || '나') + '의 통장', no: '3333-00-0000003', bg: '#ffe300', ink: '#1a1a1a', kind: '입출금통장' },
    joint: { name: () => '데이트 통장', no: '7979-00-0000004', bg: '#c5d8ff', ink: '#16233f', kind: '모임통장' },
  };

  /* ── 그림 ─────────────────────────────── */
  const I = (d, x = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" ${x}><path d="${d}"/></svg>`;
  const G = {
    back: I('m15 5-7 7 7 7'), bell: I('M6 10a6 6 0 0 1 12 0v4l1.6 3H4.4L6 14zM10 20h4'), home: I('M5.500 9.800 11 5a1.500 1.500 0 0 1 2 0l5.500 4.800a2 2 0 0 1 .7 1.500V18a2 2 0 0 1-2 2H6.800a2 2 0 0 1-2-2v-6.700a2 2 0 0 1 .7-1.500zM12 16v4'), menu: I('M4 6h16M4 12h16M4 18h16'),
    gift: I('M6 8h12a2.500 2.500 0 0 1 2.500 2.500V18a2.500 2.500 0 0 1-2.500 2.500H6A2.500 2.500 0 0 1 3.500 18v-7.500A2.500 2.500 0 0 1 6 8zM12 8v12.500M8.500 4 12 8l3.500-4'), ai: I('M12 2.500c1 3.200 1.500 4.200 3 5.300 1.300 1 3 1.800 6.500 4.200-3.500 2.400-5.200 3.200-6.500 4.200-1.500 1.100-2 2.100-3 5.300-1-3.200-1.500-4.200-3-5.300-1.300-1-3-1.800-6.500-4.200 3.500-2.400 5.200-3.200 6.500-4.200 1.500-1.100 2-2.100 3-5.300zM12 9.800v4.400'),
    plus: I('M12 5v14M5 12h14'), tune: I('M3 8h5M14 8h7M3 16h9M18 16h3M11 5.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM15 13.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z'), coin: I('M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM14.800 9.800a3.500 3.500 0 1 0 0 4.400'), coupon: I('M3 6.500h18v3.800a1.800 1.800 0 0 0 0 3.400v3.800H3v-3.800a1.800 1.800 0 0 0 0-3.400zM9 14.500l6-5M9.300 9.800h.01M14.700 14.200h.01'), mute: I('M4 9.500h3.500L12 6v12l-4.500-3.500H4zM4 3.500l16 17'), up: I('M12 19V5M6 11l6-6 6 6'),
    send: I('M7 17 17 7M9 7h8v8'), down: I('m6 9 6 6 6-6'), copy: I('M8 8V4h12v12h-4M4 8h12v12H4z'), search: I('M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM16.5 16.5 21 21'), gear: I('M5 12h.01M12 12h.01M19 12h.01', 'style="stroke-width:3.2"'),
    check: I('m5 12.5 4.5 4.5L19 7.5'), card: I('M3 6.5h18v11H3zM3 10.5h18'), more: I('M9 5.5 15.5 12 9 18.5'), box: I('M5 9h14v11H5zM8 9V7a4 4 0 0 1 8 0v2'), del: I('M8 6h12v12H8l-5-6zM11.5 9.5l5 5M16.5 9.5l-5 5'), eye: I('M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6zM12 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z'),
  };
  // 로고: 실제 앱 시작 화면에서 잰 비율(128×160, 가운데 막대). 60×60 칸 가운데에 온다
  const MARK = 'M4 0H84A44 44 0 0 1 109.300 80A44 44 0 0 1 84 160H4A4 4 0 0 1 0 156V4A4 4 0 0 1 4 0ZM52 41.500V119H70V41.500Z';
  const LOGO = `<path fill-rule="evenodd" transform="translate(15 11.250) scale(.2344)" d="${MARK}" fill="#1e1e1e"/>`;
  /* 색이 있는 작은 그림 */
  const kp = (h, b = 48) => `<svg class="kp" viewBox="0 0 ${b} ${b}" aria-hidden="true">${h}</svg>`;
  const R = (x, y, w, h, r, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`, C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, D = (d, f) => `<path d="${d}" fill="${f}"/>`, L = (d, c, w = 2.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const P = {
    b: `<svg class="kp" viewBox="6 6 48 48" aria-hidden="true">${LOGO}</svg>`,
    wink: kp(C(24, 24, 21, '#ffd54a') + C(16.5, 20, 2.7, '#5b3a12') + L('M28 20.500q3.500-3 7 0', '#5b3a12', 2.8) + L('M15 29q8 9 18-.5', '#5b3a12', 2.8)),
    duo: kp(D('M7 40c0-9 4-13 9.500-13S26 31 26 40z', '#6db3f2') + D('M22 40c0-9 4-13 9.500-13S41 31 41 40z', '#ef6a4c') + C(16.5, 19, 7, '#ffd9b8') + C(31.5, 19, 7, '#ffd9b8') + D('M9 19c-1-7 3-10.500 7.500-10.500S25 12 24 18c-3 0-5-1.500-6.500-4-2 3-4.500 4.800-8.500 5z', '#5a3b2a') + D('M24 21c-1.500-8 2-12.500 7.500-12.500S40.500 13 39 21c-1-4-3-6-7.500-6.500C27 15 25 17 24 21z', '#d9813f')),
    safe: kp(R(6, 12, 32, 22, 4, '#8b6cf0') + R(6, 17, 32, 4.500, 0, '#6f50d8') + R(10, 26, 10, 3, 1.5, '#c9bbff') + L('M29 28v-3a4.500 4.500 0 0 1 9 0v3', '#e3a72e', 2.6) + R(25.500, 27.500, 16, 12.500, 3, '#ffcb45') + R(32.300, 31.500, 2.500, 5, 1.2, '#6b4a00')),
    week: kp(R(8, 10, 32, 31, 5, '#ffcf3f') + R(14, 6, 4, 9, 2, '#ef9a5b') + R(30, 6, 4, 9, 2, '#ef9a5b') + '<text x="24" y="34" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" stroke="none">26</text>'),
    gauge: kp(L('M9 33a15.500 15.500 0 0 1 30 0', '#dfe3ea', 6) + L('M9 33a15.500 15.500 0 0 1 24-15.500', '#4c8dff', 6) + L('M24 33l7-9', '#3a4252', 3.4) + C(24, 33, 3.4, '#3a4252')),
    auto: kp(R(8, 10, 32, 31, 5, '#cfe2ff') + R(8, 10, 32, 9, 5, '#8db9ff') + R(14, 6, 4, 8, 2, '#8a93a3') + R(30, 6, 4, 8, 2, '#8a93a3') + L('M17 29a7 7 0 0 1 12.500-3.500M31 31a7 7 0 0 1-12.500 3.500M30 21.500v4h-4M18 38.500v-4h4', '#3f7ff0', 2.6)),
    love: kp(D('M7 20l17-9 17 9v18a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z', '#c9dcff') + D('M24 30c-7-5-10-8.500-10-12.500a5.300 5.300 0 0 1 10-2.500 5.300 5.300 0 0 1 10 2.500c0 4-3 7.500-10 12.500z', '#f07ab0') + D('M7 21l17 12 17-12v17a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z', '#a9c8ff')),
    tree: kp(R(21, 36, 6, 7, 1, '#9b6a43') + D('M24 5l9 12h-4l7 9h-4l7 11H9l7-11h-4l7-9h-4z', '#3fae74') + C(22, 18, 1.900, '#ffe27a') + C(28, 26, 1.900, '#ff8d7a') + C(19, 31, 1.900, '#ffe27a') + C(30, 33, 1.900, '#fff') + D('M24 1.500l1.500 3 3.300.500-2.400 2.300.600 3.200-3-1.500-3 1.500.600-3.200L19.200 5l3.300-.500z', '#ffcb45')),
    cash: kp(R(5, 13, 38, 23, 3, '#8fce9c') + R(9, 17, 30, 15, 2, '#c6ebcc') + C(24, 24.500, 5.500, '#69b67a') + R(20, 13, 8, 23, 0, 'rgba(255,255,255,.55)')),
    pouch: kp(C(24, 13, 7.500, '#ffd23c') + R(7, 16, 34, 25, 5, '#c97a45') + R(7, 16, 34, 6, 3, '#a65f32') + R(31, 25, 12, 8, 4, '#e8a86f') + C(36, 29, 1.700, '#8c4c22')),
    cake: kp(L('M16 12v7M24 12v7M32 12v7', '#e9566a', 3) + D('M16 6q3 3 0 5.500-3-2.500 0-5.500zM24 6q3 3 0 5.500-3-2.500 0-5.500zM32 6q3 3 0 5.500-3-2.500 0-5.500z', '#ffb02e') + R(7, 19, 34, 22, 4, '#8a5140') + D('M7 23a4 4 0 0 1 4-4h26a4 4 0 0 1 4 4v5c-2.800 4-5.700 4-8.500 0-2.800 4-5.700 4-8.500 0-2.800 4-5.700 4-8.500 0-2.800 4-5.700 4-8.500 0z', '#f6b7cf')),
    shoe: kp(D('M6 30l8-15c2 3 4.500 3.500 7.500 1.500L33 28c5 1.500 9 3 9 8H10c-3 0-5-3-4-6z', '#ff9a3d') + D('M5 34h37.500c0 4-2 6-5 6H12c-4 0-7-2-7-6z', '#bcd9ff') + L('M22 21l-3 3M26 25l-3 3', '#fff', 2.400)),
    cup: kp(D('M13 15h22l-3 26H16z', '#fff') + D('M14 22h20l-1.600 13H15.600z', '#c98f5c') + R(11, 10, 26, 6, 3, '#4c8067') + C(24, 28.500, 4.200, '#f3e2c9')),
    horn: kp(D('M7 20h8l18-9v26l-18-9H7z', '#8fa6cf') + D('M33 11c7 3 7 23 0 26z', '#c6d3ec') + D('M12 28h7l2 11h-6z', '#6d86b5')),
    won: kp(C(24, 24, 18, '#ffcf3f') + L('M14 18l4.500 13L24 19l5.500 12L34 18M13 24.500h22', '#8a6200', 2.800)),
    house: kp(D('M24 7L5 23h5v18h28V23h5z', '#ffd98a') + D('M24 7L4 24l3 3 17-14 17 14 3-3z', '#ef7d57') + R(19, 28, 10, 13, 2, '#a9663c')),
    chart: kp(R(7, 28, 8, 13, 2, '#bcd9ff') + R(20, 20, 8, 21, 2, '#7fb0ff') + R(33, 11, 8, 30, 2, '#3f7ff0')),
    cardv: (c, e = '') => kp(R(12, 4, 24, 38, 3, c) + R(18, 9, 6, 5, 1, 'rgba(0,0,0,.18)') + e),
  };
  const iconSVG = () => `<svg viewBox="-4 -4 68 68" aria-hidden="true">${LOGO}</svg>`;
  const icon0 = appIcon;
  appIcon = function (id) { return id === ID ? `<span class="app-icon native-image s3-ic" data-app-id="bank" style="background:#ffe300">${iconSVG()}</span>` : icon0.apply(this, arguments); };
  appNames[ID] = NAME;
  try { const f = LAUNCH_FOLDERS.find((x) => x.id === 'daily'); if (f && !f.apps.includes(ID)) f.apps.unshift(ID); } catch { /* 없음 */ }
  try { LIBRARY_GROUPS['금융'] = [ID, 'wallet']; } catch { /* 없음 */ }

  /* 아래에서 올라오는 창 */
  const bs = (html) => { O.hidden = false; O.className = 'overlay'; O.innerHTML = `<div class="kb-bs"><s></s>${html}</div>`; O.onclick = (e) => { if (e.target === O) { O.onclick = null; closeOverlay(); } }; };

  /* ── 화면 틀 ─────────────────────────────── */
  let tab = 'home', filter = 'all', months = 3, cover = false;
  const page = (body, cls = '', style = '') => { current = ID; render(`<div class="app-page kb ${cls}" ${style ? `style="${style}"` : ''}>${body}</div>`, 'white'); };
  const head = (title, back, right = '', cls = '') => `<header class="kb-head ${cls}">${B(back, G.back, 'aria-label="뒤로"')}<h1>${title}</h1><span class="kb-hr">${right}</span></header>`;
  const unread = () => { const s = st(); return s.log.length - (s.seen || 0); };
  const TB = [['home', '홈', G.home], ['gift', '혜택', G.gift], ['ai', 'AI', G.ai], ['all', '전체', G.menu]];
  const tabs = () => `<nav class="kb-tabs">${TB.map(([k, n, g]) => B('kb-tab', `${g}<span>${n}</span>${k === 'gift' && !st().quiz && tab !== k ? '<i></i>' : ''}`, `data-id="${k}" class="${tab === k ? 'on' : ''}" aria-label="${n}"`)).join('')}</nav>`;
  const money = (n) => (cover ? '<b class="kb-cover">잔액 숨김</b>' : `<b>${n.toLocaleString('ko-KR')}원</b>`);
  const WK = 21, weekSum = (WK * (WK + 1) / 2) * 1000;
  const used = (id, m = 12) => book(id).list.filter((x) => x.y === 2030 && x.m === m && x.amt < 0 && !/적금|통장|이정희|세이프/.test(x.name)).reduce((n, x) => n - x.amt, 0);
  const line = (a, ic, top, sub, right = '', at = '') => `<div class="kb-row">${B(a, `<i class="kb-ic">${ic}</i><span>${top}<small>${sub}</small></span>`, at)}${right}</div>`;
  /** 옆으로 넘기는 줄 아래(위)의 점 */
  const dots = (box, wrap) => { const b = S.querySelector(box), d = S.querySelectorAll(wrap + ' u'); if (!b || !d.length) return; b.addEventListener('scroll', () => { const n = Math.round(b.scrollLeft / b.clientWidth); d.forEach((x, i) => x.classList.toggle('on', i === n)); }, { passive: true }); };
  const face = (t, bg) => `<i class="kb-face" style="background:${bg}">${esc(t)}</i>`;

  /* ── 시작 화면 · 홈 ─────────────────────────────── */
  let lastOpen = 0, banTimer = 0;
  function start() {
    const cold = Date.now() - lastOpen > 180000; lastOpen = Date.now();
    if (!cold) return homeTab();
    page(`<div class="kb-splash">${iconSVG()}</div>`, 'kb-sp');
    setTimeout(() => { if (current === ID && S.querySelector('.kb-splash')) homeTab(); }, 850);
  }
  const BAN = [['kb-year', '올해 둘이 가장 많이 간 곳은?', '2030년 돌아보기', P.tree], ['kb-week', '이제 다섯 번만 더!', '26주적금 완주까지', P.week], ['kb-credit', '연말에 한 번 더 확인해요', '내 신용점수', P.gauge]];
  const QUICK = [['kb-credit', '신용점수', P.gauge], ['kb-autos', '자동이체', P.auto], ['kb-joint', '모임통장', P.love], ['kb-year', '돌아보기', P.tree, 1], ['kb-box', '세이프박스', P.safe], ['kb-week', '26주적금', P.week], ['kb-card', '내 카드', P.cardv('#ffd93d')], ['kb-goods', '대출', P.house]];
  function homeTab() {
    tab = 'home'; lastOpen = Date.now(); clearInterval(banTimer);
    const m = book('mine'), j = book('joint');
    page(`<div class="kb-scroll"><header class="kb-me0">${B('kb-tab', P.wink, 'data-id="all" aria-label="내 정보"')}${B('kb-alarm', G.bell + (unread() > 0 ? '<i></i>' : ''), 'aria-label="알림"')}</header>
<div class="kb-ban"><p class="kb-dots">${BAN.map((_, i) => `<u class="${i ? '' : 'on'}"></u>`).join('')}</p><div class="kb-slide">${BAN.map(([a, t, u, g]) => B(a, `<span>${t}<br>${u}<em>자세히 보기</em></span>${g}`)).join('')}</div></div>
<section class="kb-c main">${line('kb-acc', P.b, money(m.bal), esc(ACC.mine.name()), B('kb-send', '이체', 'class="kb-pill" data-id="mine"'), 'data-id="mine"')}</section>
<section class="kb-c">${line('kb-acc', P.duo, money(j.bal), '데이트 통장', B('kb-send', '이체', 'class="kb-pill" data-id="joint"'), 'data-id="joint"')}${line('kb-box', P.safe, money(J0.box), '여행 모으기')}${line('kb-week', P.week, money(weekSum), '26주적금')}
<div class="kb-two">${B('kb-accs', G.menu + '전체 계좌 보기')}${B('kb-goods', G.plus + '상품 추가')}</div></section>
${st().noCard ? '' : `<section class="kb-c">${B('kb-card', '카드' + G.more, 'class="kb-ttl"')}${line('kb-card', P.cardv('#ffe300', '<g transform="translate(15.500 20) scale(.28)">' + LOGO + '</g>'), money(used('mine')), '이번달 쓴 돈')}${line('kb-card', P.cardv('#b9d0ff', '<g transform="translate(15.500 20) scale(.28)">' + LOGO + '</g>'), money(used('joint')), '데이트 통장 카드', B('kb-acc', '내역', 'class="kb-pill" data-id="joint"'))}</section>`}
${B('kb-goods', '전체 상품 보기', 'class="kb-c kb-one"')}
${B('kb-homeset', G.tune + '홈 화면 설정', 'class="kb-hs"')}
<div class="kb-quick"><div class="kb-qs">${[0, 4].map((s) => `<div>${QUICK.slice(s, s + 4).map(([a, n, g, nw]) => B(a, `<i>${g}</i>${nw ? '<em>NEW</em>' : ''}${n}`)).join('')}</div>`).join('')}</div><p class="kb-dots"><u class="on"></u><u></u></p></div>
<section class="kb-c kb-li">${[['kb-box', P.safe, '남은 돈은 세이프박스에 모으기'], ['kb-week', P.week, '다음 저금은 일요일, 22,000원'], ['kb-quiz', P.cash, '매일 퀴즈 풀고 현금 받기'], ['kb-year', P.love, '데이트 통장 한 해 돌아보기']].map(([a, g, t]) => B(a, g + t)).join('')}</section>
${B('kb-ad', `<span><b>크리스마스 케이크 마지막 수령</b><small>12월 24일 밤 10시까지 매장에서</small></span>${P.cake}<i>i</i>`, 'class="kb-ad"')}
</div>${tabs()}`, 'kb-home');
    dots('.kb-slide', '.kb-ban .kb-dots'); dots('.kb-qs', '.kb-quick .kb-dots');
    banTimer = setInterval(() => { const b = S.querySelector('.kb-slide'); if (!b) return clearInterval(banTimer); if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return; const n = (Math.round(b.scrollLeft / b.clientWidth) + 1) % BAN.length; b.scrollTo({ left: n * b.clientWidth, behavior: 'smooth' }); }, 4500);
  }
  function accounts() {
    const m = book('mine'), j = book('joint');
    page(`${head('전체 계좌', 'kb-home')}<div class="kb-scroll kb-pad"><div class="kb-due"><p>모두 더하면</p><strong>${cover ? '숨김' : won(m.bal + j.bal + J0.box + weekSum)}</strong></div>
<h2>입출금</h2><section class="kb-c">${line('kb-acc', P.b, money(m.bal), `${esc(ACC.mine.name())} ${ACC.mine.no}`, '', 'data-id="mine"')}</section>
<h2>모임통장</h2><section class="kb-c">${line('kb-acc', P.duo, money(j.bal), `데이트 통장 ${ACC.joint.no}`, '', 'data-id="joint"')}${line('kb-box', P.safe, money(J0.box), '여행 모으기 · 세이프박스')}</section>
<h2>적금</h2><section class="kb-c">${line('kb-week', P.week, money(weekSum), `26주적금 · ${WK}주째`)}</section></div>`, 'kb-gray');
  }

  /* ── 혜택 ─────────────────────────────── */
  const cash = () => 3420 + (st().quiz ? 10 : 0) + (st().walk ? 20 : 0);
  function giftTab() {
    tab = 'gift'; const s = st();
    const L0 = [['kb-quiz', P.pouch, '매일 퀴즈 풀고', s.quiz ? '오늘은 받았어요' : '현금 받기', s.quiz ? '' : 'r신규'], ['kb-walk', P.shoe, '매일 걷고', s.walk ? '오늘은 받았어요' : '현금 받기', 'b인기'], ['kb-ad', P.cake, '크리스마스 케이크 사고', '체크카드로 10% 돌려받기', ''], ['kb-coupon', P.cup, '쿠폰함에서 고르고', '커피 할인받기', ''], ['kb-week', P.week, '26주적금 끝까지 채우고', '이자 더 받기', '']];
    page(`<div class="kb-scroll"><header class="kb-bt"><h1>혜택</h1>${B('kb-cash', G.coin + won(cash()))}<s></s>${B('kb-coupon', G.coupon + '2개')}</header>
${B('kb-coupon', P.horn + '<span>올해 안에 써야 하는 쿠폰이 있어요</span>' + G.more, 'class="kb-note"')}
<div class="kb-film" data-a="kb-ad" role="button" tabindex="0"><img src="${S3_IMG}u-tree.webp" alt=""><em>AD</em><p>올해 마지막 케이크는 어디서 살까</p><i>${G.mute}</i><b>더 보기 ${G.more}</b><q></q></div>
<h2>바로 받아요</h2><div class="kb-get">${L0.map(([a, g, t, u, k]) => B(a, `<i>${g}</i><span>${t}${k ? `<em class="${k[0]}">${k.slice(1)}</em>` : ''}<small>${u}</small></span>`)).join('')}</div></div>${tabs()}`, 'kb-gift');
  }
  const QUIZ = { q: '26주적금은 매주 저금하는 돈이 어떻게 바뀔까요?', a: ['매주 똑같다', '처음 넣은 만큼씩 늘어난다', '매주 절반으로 줄어든다'], ok: 1 };

  /* ── AI ─────────────────────────────── */
  let talk = [];
  const ASK = ['이번 달에 얼마 썼어?', '데이트 통장 잔액 알려줘', '올해 제일 많이 간 곳은?', '엄마한테 5만원 보내줘'];
  function answer(q) {
    const t = q.replace(/\s+/g, ''), i = TO.findIndex((p) => t.includes(p[0]) || t.includes(p[1])), n = t.match(/(\d[\d,]*)(만|천)?원?/);
    if (/보내|이체|송금/.test(t)) {
      if (i < 0) return '누구에게 보낼지 알려주세요. 최근에 보낸 엄마, 수빈, 정환, 영재는 이름만 적어도 돼요.';
      const v = n ? Number(n[1].replace(/,/g, '')) * (n[2] === '만' ? 10000 : n[2] === '천' ? 1000 : 1) : 0;
      return `<b>${esc(TO[i][1])}</b>님에게 ${v ? `<b>${won(v)}</b>을 ` : ''}보낼까요?<br><small>${esc(TO[i][2])}</small>${B('kb-aisend', '보내러 가기', `class="kb-aigo" data-id="${i}|${Math.min(v, 99999999)}"`)}`;
    }
    const jt = /데이트|모임|둘이|같이|우리/.test(t);
    if (/회비/.test(t)) return '12월 회비는 두 사람 모두 냈어요. 한 사람에 200,000원씩, 12월 1일 오전 9시에 들어왔어요.' + B('kb-dues', '회비 현황 보기', 'class="kb-aigo"');
    if (/적금/.test(t)) return `26주적금은 ${WK}주째예요. 지금까지 <b>${won(weekSum)}</b> 모았고, 다음 저금은 12월 29일 22,000원이에요.`;
    if (/세이프|여행/.test(t)) { book('joint'); return `여행 모으기에 <b>${won(J0.box)}</b> 있어요. 마지막으로 넣은 날은 8월 25일이에요.`; }
    if (/신용/.test(t)) return '이번 달 신용점수는 <b>912점</b>이에요. 지난달보다 6점 올랐어요.' + B('kb-credit', '자세히 보기', 'class="kb-aigo"');
    if (/제일|가장|많이/.test(t)) { const by = {}; for (const x of book('joint').list) if (x.y === 2030 && x.amt < 0 && x.name !== '세이프박스') by[x.name] = (by[x.name] || 0) + 1; const top = Object.entries(by).sort((a, b) => b[1] - a[1])[0]; return `올해 데이트 통장으로 가장 많이 간 곳은 <b>${esc(top[0])}</b>이에요. 모두 ${top[1]}번 갔어요.` + B('kb-year', '2030년 돌아보기', 'class="kb-aigo"'); }
    if (/잔액|남았|남은|있어|있지/.test(t)) return jt ? `데이트 통장에 <b>${won(book('joint').bal)}</b> 있어요.` : `${esc(ACC.mine.name())}에 <b>${won(book('mine').bal)}</b>, 데이트 통장에 <b>${won(book('joint').bal)}</b> 있어요.`;
    if (/마지막|최근|방금/.test(t)) { const x = book(jt ? 'joint' : 'mine').list.find((y) => y.amt < 0); return `${x.m}월 ${x.d}일 ${x.t}에 <b>${esc(x.name === '{me}' ? me() : x.name)}</b>에서 ${won(x.amt)} 나갔어요.`; }
    if (/썼|쓴|지출|소비|얼마/.test(t)) { const mo = /지난달|저번달/.test(t) ? 11 : Number((t.match(/(\d+)월/) || [0, 12])[1]) || 12; const a = used('mine', mo), b = used('joint', mo), nm = mo === 12 ? '이번 달' : mo + '월'; return jt ? `${nm}에 데이트 통장으로 <b>${won(b)}</b> 썼어요.` : `${nm}에 내 카드로 <b>${won(a)}</b>, 데이트 통장으로 <b>${won(b)}</b> 썼어요.`; }
    return '아직 그건 도와드리지 못해요. 잔액, 쓴 돈, 이체는 바로 알려드릴 수 있어요.';
  }
  function aiTab() {
    tab = 'ai';
    page(`<div class="kb-scroll kb-talk"><header class="kb-bt"><h1>AI</h1>${talk.length ? B('kb-aiclear', '새 대화') : ''}</header>
${talk.length ? talk.map((x) => (x.me ? `<p class="me">${esc(x.t)}</p>` : `<div class="ai"><i>${G.ai}</i><p>${x.t}</p></div>`)).join('') : `<div class="kb-hello"><i>${G.ai}</i><b>${esc(state.name || '나')}님,<br>무엇을 도와드릴까요?</b></div>`}
${talk.length && talk.length > 2 ? '' : `<div class="kb-asks">${ASK.filter((q) => !talk.some((x) => x.t === q)).map((q) => B('kb-ask', q)).join('')}</div>`}</div>
<form class="kb-ain" id="kb-ain"><input id="kb-aiq" maxlength="60" autocomplete="off" placeholder="궁금한 것을 물어보세요" aria-label="AI에게 묻기"><button type="submit" aria-label="보내기">${G.up}</button></form>${tabs()}`, 'kb-ai');
    $('#kb-ain').addEventListener('submit', (e) => { e.preventDefault(); ask($('#kb-aiq').value.trim()); });
    const sc = S.querySelector('.kb-talk'); sc.scrollTop = sc.scrollHeight;
  }
  function ask(q) {
    if (!q) return;
    talk.push({ me: true, t: q }, { t: '<span class="kb-think"><u></u><u></u><u></u></span>', wait: 1 }); aiTab();
    setTimeout(() => { const w = talk.find((x) => x.wait); if (!w) return; w.wait = 0; w.t = answer(q); if (current === ID && tab === 'ai' && S.querySelector('.kb-talk')) aiTab(); }, 900);
  }

  /* ── 신용점수 · 자동이체 · 상품 ─────────────── */
  function credit() {
    const v = [889, 893, 897, 901, 906, 912];
    page(`${head('내 신용점수', 'kb-home')}<div class="kb-scroll kb-pad"><div class="kb-due kb-score"><svg viewBox="0 0 220 124" aria-hidden="true"><path d="M20 112a90 90 0 0 1 180 0" stroke="#eceef2" stroke-width="16"/><path d="M20 112a90 90 0 0 1 180 0" stroke="#ffe300" stroke-width="16" pathLength="100" stroke-dasharray="91.200 100"/></svg><strong>912</strong><small>1,000점 만점 · 지난달보다 6점 올랐어요</small></div>
<h2>여섯 달 동안</h2><div class="kb-bars">${v.map((n, i) => `<span><b>${n}</b><i style="height:${(n - 870) * 2.1}px" class="${i === 5 ? 'now' : ''}"></i><small>${i + 7}월</small></span>`).join('')}</div>
<h2>점수에 도움이 된 것</h2><div class="kb-plain"><div><span>연체</span><b>없음</b></div><div><span>체크카드</span><b>꾸준히 사용</b></div><div><span>대출</span><b>없음</b></div></div></div>`, 'kb-gray');
  }
  function autos() {
    const L1 = [[P.duo, '데이트 통장 회비', '매달 1일', 200000, '1월 1일'], [P.week, '26주적금', '매주 일요일', 22000, '12월 29일'], [P.cash, '유튜브 프리미엄', '매달 5일', 14900, '1월 5일']];
    page(`${head('자동이체', 'kb-home')}<div class="kb-scroll kb-pad"><section class="kb-c">${L1.map(([g, n, w, a, d]) => `<div class="kb-row"><div class="kb-rowin"><i class="kb-ic">${g}</i><span><b>${n}</b><small>${w} · 다음 ${d}</small></span></div><strong>${won(a)}</strong></div>`).join('')}</section><p class="kb-foot">${esc(ACC.mine.name())}에서 나가요</p></div>`, 'kb-gray');
  }
  const GOODS = [['모으기', [[P.safe, '세이프박스', '쓰지 않을 돈을 따로 두는 상자', 'kb-box'], [P.week, '26주적금', '매주 조금씩 늘려 모으는 적금', 'kb-week'], [P.won, '저금통', '통장에 남은 동전을 모아 줘요'], [P.chart, '정기예금', '한 번에 맡기고 이자를 받아요']]], ['함께 쓰기', [[P.duo, '모임통장', '함께 넣고 함께 보는 통장', 'kb-joint']]], ['빌리기', [[P.cash, '비상금대출', '급할 때 쓰는 작은 한도 대출'], [P.house, '전월세보증금 대출', '집을 구할 때 필요한 돈']]], ['카드', [[P.cardv('#ffe300'), '체크카드', '통장에 있는 만큼 쓰는 카드', 'kb-card'], [P.cardv('#3a4252'), '신용카드', '여러 카드사의 카드를 비교해요']]]];
  function goods() {
    page(`${head('전체 상품', 'kb-home')}<div class="kb-scroll kb-pad">${GOODS.map(([h, L1], i) => `<h2>${h}</h2><section class="kb-c">${L1.map(([g, n, t, a], k) => line(a || 'kb-good', g, `<b class="sm">${n}</b>`, t, a ? '<em class="kb-use">이용 중</em>' : '', a ? '' : `data-id="${i}|${k}"`)).join('')}</section>`).join('')}</div>`, 'kb-gray');
  }

  /* ── 계좌 상세 ─────────────────────────────── */
  let acc = 'mine';
  function rows(list) {
    let out = '', last = '';
    for (const x of list) {
      const day = `${x.y}.${pad(x.m)}.${pad(x.d)}`;
      const nm = x.name === '{me}' ? me() : x.name;
      const mon = `${x.y}.${pad(x.m)}`;
      if (mon !== last) { out += `<h3>${x.y === 2030 ? '' : x.y + '년 '}${x.m}월</h3>`; last = mon; }
      out += B('kb-tx', `<time>${pad(x.m)}.${pad(x.d)}</time><span>${esc(nm)}<small>${x.t}${x.memo ? ' · ' + esc(x.memo) : ''}</small></span><strong class="${x.amt > 0 ? 'in' : ''}">${x.amt > 0 ? '' : '-'}${won(x.amt)}<small>${x.bal.toLocaleString('ko-KR')}원</small></strong>`, `data-id="${acc}|${x.k}|${esc(nm)}|${x.amt}" aria-label="${day} ${esc(nm)}"`);
    }
    return out || '<p class="kb-none">거래 내역이 없어요</p>';
  }
  function account(id = acc, keep = false) {
    if (!keep) { filter = 'all'; months = 3; }
    acc = id;
    const a = ACC[id], b = book(id);
    if (id === 'joint') st().seen = st().log.length, save();
    const all = b.list.filter((x) => filter === 'all' || (filter === 'in' ? x.amt > 0 : x.amt < 0)), top = 2030 * 12 + 12;
    const list = all.filter((x) => months === 0 || top - (x.y * 12 + x.m) < months);
    page(`${head(esc(a.name()), 'kb-home', B('kb-manage', G.gear, 'aria-label="계좌 관리"'), 'tint')}
<div class="kb-scroll" style="--c:${a.bg};--k:${a.ink}"><div class="kb-hero">${B('kb-copy', a.no + G.copy, `data-id="${a.no}"`)}<strong>${b.bal.toLocaleString('ko-KR')}<small>원</small></strong>
<div>${id === 'joint' ? B('kb-dues', '회비 현황') : B('kb-card', '체크카드')}${B('kb-send', '이체하기', `data-id="${id}"`)}</div></div>
${id === 'joint' ? `<button class="kb-mem" data-a="kb-dues"><span>${face((state.name || '나')[0], '#5b8def')}${face('정', '#20324f')}</span><b>${esc(me())}, 신정환</b><small>12월 회비 모두 냈어요</small><i>${G.more}</i></button>` : ''}
<div class="kb-list"><div class="kb-filter">${B('kb-find', G.search, 'aria-label="검색"')}${B('kb-range', `${months === 0 ? '전체 기간' : months + '개월'} · ${{ all: '전체', in: '입금', out: '출금' }[filter]}${G.down}`)}</div><div id="kb-rows">${rows(list)}</div>${months && all.length > list.length ? B('kb-more', '이전 내역 더 보기', 'class="kb-morebtn"') : ''}</div></div>`, 'kb-detail', `--c:${a.bg};--k:${a.ink}`);
  }

  /* ── 회비 현황 · 세이프박스 · 26주적금 · 돌아보기 ─────── */
  function dues() {
    const ms = []; for (let y = 2030, m = 12; y > 2028 || m === 12; m--) { if (m < 1) { m = 12; y--; } ms.push([y, m]); if (y === 2028) break; }
    let ly = 0;
    page(`${head('회비 현황', 'kb-joint')}<div class="kb-scroll kb-pad"><div class="kb-due"><p>12월 회비</p><strong>400,000원</strong><small>매달 1일 · 한 사람 200,000원</small>
<ul>${[[me(), '#5b8def', state.name || '나'], ['신정환', '#20324f', '정']].map(([n, c, i]) => `<li>${face(i[0], c)}<b>${esc(n)}</b><small>12월 1일 09:00</small><em>${G.check}완료</em></li>`).join('')}</ul></div>
<h2>지난 회비</h2><div class="kb-months">${ms.map(([y, m]) => `${y !== ly ? `<h3>${(ly = y)}년</h3>` : ''}<span><b>${m}월</b>${G.check}</span>`).join('')}</div>
<p class="kb-foot">${ms.length}번 모두 같은 날 들어왔어요</p></div>`, 'kb-gray');
  }
  function box() {
    book('joint');
    const mv = J0.filter((x) => x.name === '세이프박스').sort(byNew);
    page(`${head('여행 모으기', 'kb-home')}<div class="kb-scroll kb-pad"><div class="kb-due kb-boxbig"><i>${G.box}</i><p>모인 돈</p><strong>${won(J0.box)}</strong><small>데이트 통장 세이프박스 · 연 2.0%</small></div>
<h2>넣은 기록</h2><div class="kb-plain">${mv.map((x) => `<div><span>${x.y}.${pad(x.m)}.${pad(x.d)}</span><b>+${won(x.amt)}</b></div>`).join('')}</div><p class="kb-foot">마지막으로 넣은 날 8월 25일</p></div>`, 'kb-gray');
  }
  function week() {
    page(`${head('26주적금', 'kb-home')}<div class="kb-scroll kb-pad"><div class="kb-due"><p>21주째 성공</p><strong>231,000원</strong><small>매주 1,000원씩 늘어나요 · 2031.01.26 끝나요</small></div>
<div class="kb-stamps">${Array.from({ length: 26 }, (_, i) => `<span class="${i < 21 ? 'on' : i === 21 ? 'next' : ''}"><b>${i < 21 ? G.check : i + 1}</b><small>${(i + 1).toLocaleString('ko-KR')},000</small></span>`).join('')}</div><p class="kb-foot">다음 저금은 12월 29일 일요일 22,000원</p></div>`, 'kb-gray');
  }
  function year() {
    const b = book('joint').list.filter((x) => x.amt < 0 && x.name !== '세이프박스');
    const sum = (y) => b.filter((x) => x.y === y).reduce((n, x) => n - x.amt, 0), cnt = (y) => b.filter((x) => x.y === y).length;
    const by = {}; for (const x of b.filter((x) => x.y === 2030)) by[x.name] = (by[x.name] || 0) - x.amt;
    const top = Object.entries(by).sort((p, q) => q[1] - p[1]).slice(0, 5), mx = top[0][1];
    const mon = Array.from({ length: 12 }, (_, i) => b.filter((x) => x.y === 2030 && x.m === i + 1).length), mm = Math.max(...mon);
    page(`${head('2030년 돌아보기', 'kb-home')}<div class="kb-scroll kb-pad"><div class="kb-due"><p>올해 데이트 통장에서 쓴 돈</p><strong>${won(sum(2030))}</strong><small>${cnt(2030)}번 · 작년에는 ${cnt(2029)}번</small></div>
<h2>달마다 쓴 횟수</h2><div class="kb-bars">${mon.map((n, i) => `<span><b>${n || ''}</b><i style="height:${Math.max(3, (n / mm) * 92)}px" class="${i === 11 ? 'now' : ''}"></i><small>${i + 1}월</small></span>`).join('')}</div>
<h2>많이 쓴 곳</h2><div class="kb-tops">${top.map(([n, v], i) => `<div><em>${i + 1}</em><span>${esc(n)}<i style="width:${(v / mx) * 100}%"></i></span><b>${won(v)}</b></div>`).join('')}</div></div>`, 'kb-gray');
  }

  /* ── 카드 ─────────────────────────────── */
  const cardFace = (kind) => `<div class="kb-plastic ${kind}"><svg class="lg" viewBox="14 8 40 44">${LOGO}</svg><i class="chip"></i><b>${kind === 'joint' ? '데이트 통장' : 'check'}</b><small>${esc(me())}</small><u>${kind === 'joint' ? '**** 0024' : '**** 0611'}</u></div>`;
  function cardTab() {
    const on = st().cardPush !== false, off = !!st().cardLock;
    page(`${head('카드', 'kb-home')}<div class="kb-scroll kb-pad"><div class="kb-cards">${['mine', 'joint'].map((k) => `<section>${cardFace(k)}<p>${k === 'joint' ? '모임통장 체크카드' : '체크카드'}</p><strong>12월 ${won(used(k))}</strong>${B('kb-acc', '이용 내역', `data-id="${k}"`)}</section>`).join('')}</div>
<div class="kb-set">${B('kb-cardpush', `<span>결제 알림</span>${toggleUI(on)}`)}${B('kb-cardlock', `<span>카드 잠시 멈추기<small>해외 결제와 온라인 결제가 막혀요</small></span>${toggleUI(off)}`)}${B('app', '<span>지갑 앱에서 보기</span>' + G.more, 'data-id="wallet"')}</div></div>`, 'kb-gray');
  }

  /* ── 알림 ─────────────────────────────── */
  const OLD = [['12월 22일', '오전 6:10', '26주적금', '21주째 저금에 성공했어요.\n21,000원'], ['12월 15일', '오전 6:10', '26주적금', '20주째 저금에 성공했어요.\n20,000원'], ['12월 5일', '오전 10:00', '자동이체', '유튜브 프리미엄 14,900원이 출금됐어요.']];
  function alarm() {
    const s = st(), fresh = s.seen || 0; s.seen = s.log.length; save(); badge();
    const key = (d, a) => { const m = String(d).match(/(\d+)월 (\d+)일/) || [0, 12, 1], h = String(a).match(/(오전|오후) (\d+):(\d+)/) || [0, '오전', 9, 0]; return +m[1] * 1e6 + +m[2] * 1e4 + ((+h[2] % 12) + (h[1] === '오후' ? 12 : 0)) * 100 + +h[3]; };
    const L = [...s.log.map((l, i) => { const m = l.t.match(/^\[([^\]]+)\]\s*([\s\S]*)$/); return { d: l.date || '12월 1일', a: l.at || '', h: m ? m[1] : NAME, t: m ? m[2] : l.t, n: i >= fresh, j: 1 }; }), ...OLD.map(([d, a, h, t]) => ({ d, a, h, t }))].map((x, i) => ({ ...x, k: key(x.d, x.a), i })).sort((p, q) => q.k - p.k || p.i - q.i);
    let last = '';
    page(`${head('알림', 'kb-home')}<div class="kb-scroll kb-pad kb-alarms">${L.map((x) => { const d = String(x.d).match(/\d+월 \d+일/)?.[0] || x.d; const h = d !== last ? `<h3>${(last = d)}</h3>` : ''; return `${h}<${x.j ? 'button data-a="kb-acc" data-id="joint"' : 'div'} class="kb-al ${x.n ? 'new' : ''}"><i>${x.h === '26주적금' ? P.week : x.h === '모임통장' ? P.duo : P.auto}</i><span><b>${esc(x.h)}</b>${esc(x.t).replace(/\n/g, '<br>')}</span><time>${esc(x.a)}</time></${x.j ? 'button' : 'div'}>`; }).join('')}</div>`, 'kb-gray');
  }
  const MENU = [['계좌', [['kb-accs', '', '전체 계좌', P.b], ['kb-acc', 'joint', '데이트 통장', P.duo], ['kb-box', '', '세이프박스', P.safe], ['kb-week', '', '26주적금', P.week]]], ['이체', [['kb-send', 'mine', '이체하기', P.cash], ['kb-autos', '', '자동이체', P.auto]]], ['모임통장', [['kb-dues', '', '회비 현황', P.love], ['kb-year', '', '2030년 돌아보기', P.tree]]], ['카드', [['kb-card', '', '내 카드', P.cardv('#ffe300')], ['app', 'wallet', '지갑 앱에서 보기', P.pouch]]], ['내 금융', [['kb-credit', '', '신용점수', P.gauge], ['kb-goods', '', '전체 상품', P.house]]]];
  const menuList = (q = '') => MENU.map(([h, L1]) => [h, L1.filter((x) => !q || (h + x[2]).includes(q))]).filter((x) => x[1].length).map(([h, L1]) => `<h2>${h}</h2><section class="kb-c kb-li">${L1.map(([a, id, n, g]) => B(a, g + n, id ? `data-id="${id}"` : '')).join('')}</section>`).join('') || '<p class="kb-none">찾는 메뉴가 없어요</p>';
  function allTab() {
    tab = 'all';
    page(`<div class="kb-scroll kb-allp"><header class="kb-bt"><h1>전체</h1></header><div class="kb-me">${P.wink}<b>${esc(me())}</b><small>${esc(typeof playerEmail === 'function' ? playerEmail() : '')}</small></div>
<label class="kb-find">${G.search}<input id="kb-mq" autocomplete="off" placeholder="메뉴 검색" aria-label="메뉴 검색"></label><div id="kb-menu">${menuList()}</div></div>${tabs()}`, 'kb-all');
    $('#kb-mq').addEventListener('input', (e) => { $('#kb-menu').innerHTML = menuList(e.target.value.trim()); });
  }

  /* ── 이체 ─────────────────────────────── */
  const TO = [['엄마', '이정희', '신한은행 110-000-000000', '#f3b562'], ['수빈', '한수빈', '카카오뱅크 3333-00-0000002', '#7ac7a5'], ['정환', '신정환', '카카오뱅크 3333-00-0000001', '#20324f'], ['영재', '최영재', '토스뱅크 1000-0000-0000', '#b99be8']];
  let sendAcc = 'mine', to = null, amt = 0;
  function sendTo(id) {
    sendAcc = id || 'mine'; to = null; amt = 0;
    const own = sendAcc === 'mine' ? ['데이트 통장', '데이트 통장', '모임통장 ' + ACC.joint.no, '#c5d8ff'] : [ACC.mine.name(), me(), '입출금통장 ' + ACC.mine.no, '#ffe300'];
    page(`${head('이체', 'kb-home')}<div class="kb-scroll kb-pad"><p class="kb-q">누구에게 보낼까요?</p><h2>내 계좌</h2><div class="kb-people">${[own].map((p) => B('kb-to', `${face(p[0][0], p[3])}<span>${esc(p[0])}<small>${p[2]}</small></span>`, `data-id="own"`)).join('')}</div><h2>최근</h2><div class="kb-people">${TO.map((p, i) => B('kb-to', `${face(p[0][0], p[3])}<span>${p[1]}<small>${p[2]}</small></span>`, `data-id="${i}"`)).join('')}</div></div>`, 'kb-gray');
    sendTo.own = own;
  }
  const PRESET = [10000, 50000, 100000];
  function sendAmt() {
    const bal = book(sendAcc).bal, over = amt > bal;
    page(`${head('이체', 'kb-send')}<div class="kb-amt"><p><b>${esc(to[1])}</b>님에게</p><small>${esc(to[2])}</small><strong class="${amt ? '' : 'no'} ${over ? 'over' : ''}">${amt ? amt.toLocaleString('ko-KR') + '원' : '보낼 금액'}</strong><em>${over ? '잔액이 부족해요' : `${esc(ACC[sendAcc].name())} 잔액 ${won(bal)}`}</em></div>
<div class="kb-pre">${PRESET.map((n) => B('kb-add', '+' + n / 10000 + '만', `data-id="${n}"`)).join('')}${B('kb-add', '전액', 'data-id="all"')}</div>
<div class="kb-pad10">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', 'del'].map((k) => B('kb-key', k === 'del' ? G.del : k, `data-id="${k}" aria-label="${k === 'del' ? '지우기' : k}"`)).join('')}</div>${B('kb-next', '다음', `class="kb-go" ${amt && !over ? '' : 'disabled'}`)}`, 'kb-sendp');
  }
  /** 게임 속 지금(이야기 시각). 이야기 전이면 12월 24일 */
  function clock() {
    const c = String(window.S3Engine?.debug?.()?.S?.clock || '').match(/(\d+)월 (\d+)일 (오전|오후) (\d+):(\d+)/);
    return c ? { m: +c[1], d: +c[2], t: pad((+c[4] % 12) + (c[3] === '오후' ? 12 : 0)) + ':' + c[5] } : { m: 12, d: 24, t: '17:50' };
  }

  /* ── 동작 ─────────────────────────────── */
  const TABS = { home: homeTab, gift: giftTab, ai: aiTab, all: allTab };
  const A = {
    'kb-home': homeTab, 'kb-tab': (id) => TABS[id](), 'kb-acc': (id) => account(id), 'kb-joint': () => account('joint'), 'kb-dues': dues, 'kb-box': box, 'kb-week': week, 'kb-year': year,
    'kb-card': cardTab, 'kb-alarm': alarm, 'kb-accs': accounts, 'kb-credit': credit, 'kb-autos': autos, 'kb-goods': goods,
    'kb-good': (v) => { const [i, k] = v.split('|'), g = GOODS[i][1][k]; bs(`<div class="kb-good">${g[0]}<h2>${g[1]}</h2><p>${g[2]}</p></div><p class="kb-foot">지금은 가입하지 않은 상품이에요</p>${B('dismiss', '닫기', 'class="cancel"')}`); },
    'kb-homeset': () => bs(`<h2>홈 화면 설정</h2>${B('kb-set1', `<span>잔액 숨기기</span>${toggleUI(cover)}`, 'class="row kb-tg"')}${B('kb-set2', `<span>카드 사용 금액 보기</span>${toggleUI(!st().noCard)}`, 'class="row kb-tg"')}${B('dismiss', '닫기', 'class="cancel"')}`),
    'kb-set1': () => { cover = !cover; reset1(); }, 'kb-set2': () => { st().noCard = !st().noCard; save(); reset1(); },
    'kb-quiz': () => { if (st().quiz) return bs(`<h2>오늘은 받았어요</h2><p>내일 새 문제가 나와요.</p>${B('dismiss', '확인', 'class="cancel"')}`); bs(`<h2>${QUIZ.q}</h2>${QUIZ.a.map((a, i) => B('kb-quiza', a, `class="row" data-id="${i}"`)).join('')}${B('dismiss', '나중에 풀기', 'class="cancel"')}`); },
    'kb-quiza': (i) => { if (+i !== QUIZ.ok) return bs(`<h2>아쉬워요, 다시 골라 볼까요?</h2><p>처음 1,000원을 넣으면 다음 주는 2,000원이에요.</p>${B('kb-quiz', '다시 풀기', 'class="kb-go"')}`); st().quiz = 1; save(); if (tab === 'gift') giftTab(); bs(`<div class="kb-good">${P.won}<h2>정답이에요</h2><p>10원을 받았어요</p></div>${B('dismiss', '확인', 'class="kb-go"')}`); },
    'kb-walk': () => { if (st().walk) return bs(`<h2>오늘은 받았어요</h2><p>내일 또 걸어 볼까요?</p>${B('dismiss', '확인', 'class="cancel"')}`); st().walk = 1; save(); if (tab === 'gift') giftTab(); bs(`<div class="kb-good">${P.shoe}<h2>오늘 6,214걸음 걸었어요</h2><p>20원을 받았어요</p></div>${B('dismiss', '확인', 'class="kb-go"')}`); },
    'kb-cash': () => { const s = st(); bs(`<h2>모은 현금 ${won(cash())}</h2><div class="kb-slip"><dl>${s.walk ? '<dt>오늘 · 매일 걷기</dt><dd>+20원</dd>' : ''}${s.quiz ? '<dt>오늘 · 퀴즈</dt><dd>+10원</dd>' : ''}<dt>12월 18일 · 체크카드</dt><dd>+1,200원</dd><dt>12월 3일 · 퀴즈</dt><dd>+10원</dd><dt>11월까지</dt><dd>+2,210원</dd></dl></div>${B('dismiss', '닫기', 'class="cancel"')}`); },
    'kb-coupon': () => bs(`<h2>쿠폰함</h2><div class="kb-cps"><div>${P.cup}<span><b>커피 1,000원 할인</b><small>12월 31일까지</small></span></div><div>${P.cake}<span><b>케이크 10% 돌려받기</b><small>12월 25일까지</small></span></div></div>${B('dismiss', '닫기', 'class="cancel"')}`),
    'kb-ad': () => bs(`<div class="kb-good">${P.cake}<h2>크리스마스 케이크 마지막 수령</h2><p>12월 24일 밤 10시까지 찾아가세요.<br>체크카드로 사면 10% 돌려드려요.</p></div>${B('dismiss', '닫기', 'class="cancel"')}`),
    'kb-ask': (id, el) => ask(el.textContent), 'kb-aiclear': () => { talk = []; aiTab(); },
    'kb-aisend': (v) => { const [i, n] = v.split('|').map(Number); sendTo('mine'); to = TO[i]; amt = n; sendAmt(); },
    'kb-more': () => { months = months === 3 ? 12 : 0; const y = S.querySelector('.kb-scroll').scrollTop; account(acc, true); S.querySelector('.kb-scroll').scrollTop = y; },
    'kb-range': () => bs(`<h2>조회 조건</h2>${[['3', '3개월'], ['12', '12개월'], ['0', '전체 기간']].map(([v, n]) => B('kb-setm', n + (String(months) === v ? '　✓' : ''), `class="row" data-id="${v}"`)).join('')}${[['all', '전체 거래'], ['in', '입금만'], ['out', '출금만']].map(([v, n]) => B('kb-setf', n + (filter === v ? '　✓' : ''), `class="row" data-id="${v}"`)).join('')}${B('dismiss', '닫기', 'class="cancel"')}`),
    'kb-setm': (v) => { months = +v; closeOverlay(); account(acc, true); }, 'kb-setf': (v) => { filter = v; closeOverlay(); account(acc, true); },
    'kb-find': () => {
      const f = S.querySelector('.kb-filter'); if (!f) return;
      f.innerHTML = `<input id="kb-q" placeholder="보낸 곳, 메모" autocomplete="off" aria-label="거래 검색">${B('kb-findx', '닫기')}`;
      const q = $('#kb-q'); q.focus();
      q.addEventListener('input', () => { const v = q.value.trim(); $('#kb-rows').innerHTML = rows(book(acc).list.filter((x) => !v || ((x.name === '{me}' ? me() : x.name) + x.memo).includes(v)).slice(0, 120)); });
    },
    'kb-findx': () => account(acc, true),
    'kb-copy': async (no, el) => { try { await navigator.clipboard?.writeText(no); } catch { /* 복사 못 해도 표시만 */ } const h = el.innerHTML; el.textContent = '복사했어요'; setTimeout(() => { el.innerHTML = h; }, 1200); },
    'kb-manage': () => bs(`<h2>${esc(ACC[acc].name())}</h2><p>${ACC[acc].kind} · ${ACC[acc].no}</p><p>${acc === 'joint' ? '만든 날 2028.12.01 · 모임장 ' + esc(me()) : '만든 날 2027.03.02'}</p>${acc === 'joint' ? B('kb-duesx', '회비 현황', 'class="row"') : ''}${B('dismiss', '닫기', 'class="cancel"')}`),
    'kb-duesx': () => { closeOverlay(); dues(); },
    'kb-tx': (v) => { const [id, k, nm, a] = v.split('|'), x = book(id).list.find((t) => String(t.k) === k && String(t.amt) === a); if (!x) return; bs(`<div class="kb-slip"><h2>${esc(nm)}</h2><strong class="${x.amt > 0 ? 'in' : ''}">${x.amt > 0 ? '' : '-'}${won(x.amt)}</strong><dl><dt>일시</dt><dd>${x.y}.${pad(x.m)}.${pad(x.d)} (${WD[new Date(x.y, x.m - 1, x.d).getDay()]}) ${x.t}</dd><dt>계좌</dt><dd>${esc(ACC[id].name())}</dd>${x.memo ? `<dt>메모</dt><dd>${esc(x.memo)}</dd>` : ''}<dt>거래 뒤 잔액</dt><dd>${won(x.bal)}</dd></dl></div>${B('dismiss', '확인', 'class="cancel"')}`); },
    'kb-cardpush': () => { st().cardPush = st().cardPush === false; save(); redrawCard(); }, 'kb-cardlock': () => { st().cardLock = !st().cardLock; save(); redrawCard(); },
    'kb-send': (id) => sendTo(id || sendAcc), 'kb-to': (id) => { to = id === 'own' ? sendTo.own : TO[+id]; amt = 0; sendAmt(); },
    'kb-key': (k) => { amt = k === 'del' ? Math.floor(amt / 10) : Math.min(99999999, Number(String(amt) + k)); sendAmt(); },
    'kb-add': (v) => { amt = v === 'all' ? book(sendAcc).bal : Math.min(99999999, amt + Number(v)); sendAmt(); },
    'kb-next': () => bs(`<div class="kb-slip"><h2>${esc(to[1])}님에게</h2><strong>${won(amt)}</strong><p>이체할까요?</p><dl><dt>받는 계좌</dt><dd>${esc(to[2])}</dd><dt>보내는 계좌</dt><dd>${esc(ACC[sendAcc].name())}</dd><dt>수수료</dt><dd>무료</dd></dl></div>${B('kb-do', '이체하기', 'class="kb-go"')}${B('dismiss', '취소', 'class="cancel"')}`),
    'kb-do': () => {
      const c = clock(), s = st();
      s.sent.push({ acc: sendAcc, to: to[1], own: to === sendTo.own, amt, m: c.m, d: c.d, t: c.t }); save(); closeOverlay();
      page(`<div class="kb-done"><i>${G.check}</i><p><b>${esc(to[1])}</b>님에게</p><strong>${won(amt)}</strong><p>보냈어요</p></div>${B('kb-acc', '내역 보기', `class="kb-ghost" data-id="${sendAcc}"`)}${B('kb-home', '확인', 'class="kb-go"')}`, 'kb-sendp');
    },
  };
  const redrawCard = () => cardTab();
  const reset1 = () => { homeTab(); A['kb-homeset'](); };
  Object.assign(extraActions, A);
  extraRoutes[ID] = start; extraActions[ID] = start;

  /* ── 배지 ─────────────────────────────── */
  function badge() {
    const n = Math.max(0, unread());
    const put = (host, cls) => { let b = host.querySelector(':scope>.' + cls + '.kb-badge'); if (!n) return b?.remove(); if (!b) { b = document.createElement('span'); b.className = cls + ' kb-badge'; host.append(b); } b.textContent = n; };
    document.querySelectorAll('[data-a="app"][data-id="bank"]').forEach((el) => put(el, 'flood-badge'));
    document.querySelectorAll('[data-a="launcher-folder"][data-id="daily"]').forEach((el) => put(el, 'flood-badge'));
  }
  try { const f0 = floodBadges; floodBadges = function () { const r = f0.apply(this, arguments); badge(); return r; }; } catch { /* 없음 */ }

  window.S3Bank = {
    MARK,
    /** 이야기가 새로 시작될 때: 이야기 전부터 있던 알림만 남긴다. msgs = [{ t, date, at }] */
    reset(msgs = [], keep = false) { const s = st(); s.log = msgs.map((m) => ({ t: m.t, date: m.date || '12월 1일', at: m.at || '' })); s.seen = s.log.length; if (!keep) s.sent = []; save(); badge(); },
    push(text, clk) {
      const s = st(), at = (String(clk || '').match(/오[전후]\s*\d{1,2}:\d{2}/) || [''])[0];
      s.log.push({ t: text, date: (String(clk || '').match(/\d+월 \d+일/) || ['12월 24일'])[0], at }); save(); badge();
      try { floodBanner(ID, NAME, text.replace(/\n/g, ' ')); } catch { /* 배너가 없으면 배지만 */ }
      if (current === ID && S.querySelector('.kb-alarms')) alarm();
    },
    book, cardFace, me, clock, won,
  };
  if (typeof buildLauncher === 'function' && typeof launcherStage !== 'undefined' && launcherStage) try { buildLauncher(); } catch { /* 다음에 그려진다 */ }
})();
