/* 시즌3: 게임 속 서울 지도(그림을 받아 오지 않고 여기서 그린다). 나의 찾기 앱과 이야기 속 '위치 공유' 화면이 같이 쓴다.
   한 칸 = 6m. S3Map.mount(상자, { pins, c:[x,y], w }) → 끌고 두 손가락으로 늘릴 수 있다. */
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  let seed = 5; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const f = (n) => n.toFixed(0);
  /* 작은 길: 동네마다 조금씩 기울기가 다른 바둑판 */
  function streets() {
    let small = '', mid = '';
    const zones = [[-400, 300, 1000, 900, .22], [500, 250, 900, 800, -.12], [1300, 250, 1300, 760, .3], [-500, 1250, 1100, 1300, -.2], [600, 1420, 800, 1000, .1], [1350, 1280, 1300, 1200, .32], [800, 900, 900, 460, -.3], [470, 830, 480, 430, .1], [1330, 860, 700, 330, -.05]];
    for (const [x0, y0, w, h, a] of zones) {
      const cs = Math.cos(a), sn = Math.sin(a), P = (u, v) => `${f(x0 + u * cs - v * sn)} ${f(y0 + u * sn + v * cs)}`;
      const line = (hor, at, big) => {
        const L = hor ? w : h; let s = 0, d = '';
        while (s < L) { const len = 70 + rnd() * 260, e = Math.min(L, s + len); if (rnd() < (big ? .95 : .78)) d += `M${hor ? P(s, at) : P(at, s)}L${hor ? P(e, at + (rnd() - .5) * 8) : P(at + (rnd() - .5) * 8, e)}`; s = e + (big ? 0 : 20 * (rnd() < .3)); }
        if (big) mid += d; else small += d;
      };
      let n = 0; for (let v = 0; v < h; v += 24 + rnd() * 16) line(true, v, n++ % 5 === 0);
      n = 0; for (let u = 0; u < w; u += 26 + rnd() * 20) line(false, u, n++ % 6 === 0);
    }
    return [small, mid];
  }
  const RIVER = 'M-500 700C-200 820-40 900 130 1010C300 1120 360 1290 560 1350C760 1410 880 1420 1010 1370C1130 1320 1190 1240 1330 1170C1460 1110 1570 1170 1700 1190C1860 1215 1960 1150 2050 1040C2130 940 2260 900 2700 860';
  const BIG = ['M-500 1180L120 1240 420 1470 800 1560 1280 1480 1700 1420 2700 1340', 'M-500 560L160 860 420 1130 620 1230 980 1250 1150 1170 1330 1050 1720 1060 2000 900 2700 740', 'M900 200L880 620 830 900 860 1190 900 1420 960 1700 980 2600', 'M1290 200L1330 640 1250 900 1230 1130 1290 1330 1470 1620 1620 2600', 'M-500 1720L300 1660 900 1720 1500 1640 2700 1500', 'M250 200L380 640 620 860 860 960 1120 860 1300 780 1800 700 2700 560', 'M1720 200L1690 700 1640 1010 1700 1330 1840 1700 1960 2600', 'M480 1330L560 900 520 480 560 200', 'M100 1000L60 1330 130 1800 60 2600', 'M1250 1130L1080 1060 980 980 830 940'];
  const [SM, MD] = streets();
  const LAB = [['용산구', 900, 1100, 2], ['한남동', 1230, 1080], ['이태원동', 1080, 1000], ['효창동', 800, 1010], ['남영동', 880, 910], ['옥수동', 1430, 1060], ['금호동', 1450, 940], ['성수동', 1720, 1000], ['중구', 1080, 700, 2], ['장충동', 1290, 830], ['명동', 1010, 780], ['마포구', 380, 960, 2], ['공덕동', 640, 890], ['여의도동', 480, 1400], ['영등포구', 220, 1520, 2], ['목동', -90, 1430], ['양천구', -260, 1560, 2], ['합정동', 170, 900], ['서교동', 270, 780], ['압구정동', 1560, 1330], ['신사동', 1450, 1440], ['청담동', 1760, 1370], ['강남구', 1720, 1620, 2], ['서초구', 1250, 1720, 2], ['반포동', 1160, 1500], ['동작구', 740, 1620, 2], ['흑석동', 860, 1530], ['이촌동', 960, 1290], ['성동구', 1610, 880, 2], ['광진구', 2060, 900, 2], ['종로구', 980, 480, 2], ['서대문구', 520, 560, 2], ['잠원동', 1330, 1400], ['역삼동', 1640, 1740], ['잠실동', 2200, 1240]];
  const WATER = [['한강', 700, 1395], ['한강', 1500, 1140]];
  const PARK = [['남산공원', 1090, 865], ['서울숲', 1600, 1085], ['용산가족공원', 985, 1165], ['효창공원', 760, 955]];
  const svg = () => `<svg xmlns="${NS}" class="fmap" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-1600" y="-900" width="5400" height="4600" class="land"/>
<path d="${SM}" class="r1"/><path d="${MD}" class="r2"/>
<g class="pk"><path d="M1010 820C1050 780 1160 790 1190 850S1140 950 1080 940 980 860 1010 820z"/><path d="M930 1100l110-20 30 90-70 60-90-30z"/><path d="M1550 1060l90-20 30 60-80 40z"/><path d="M730 920l70 0 10 50-70 20z"/><path d="M-120 300C60 200 330 260 300 420S40 560-60 500z"/><path d="M1080 2050C1200 1950 1500 1980 1560 2100S1300 2350 1150 2280z"/><path d="M430 2000c120-80 300-40 330 90s-200 200-300 120z"/><path d="M2100 300c160-60 330 20 330 180s-250 160-330 60z"/></g>
<path d="${RIVER}" class="wt"/><path d="M400 1290C470 1300 580 1370 620 1430 540 1460 430 1420 380 1370z" class="land isl"/>
<g>${BIG.map((d) => `<path d="${d}" class="r4"/>`).join('')}${BIG.map((d) => `<path d="${d}" class="r3"/>`).join('')}</g>
<g class="tx wtx">${WATER.map(([t, x, y]) => `<text x="${x}" y="${y}">${t}</text>`).join('')}</g><g class="tx ptx">${PARK.map(([t, x, y]) => `<text x="${x}" y="${y}">${t}</text>`).join('')}</g>
<g class="tx">${LAB.map(([t, x, y, b]) => `<text x="${x}" y="${y}"${b ? ' class="gu"' : ''}>${t}</text>`).join('')}</g></svg>`;

  /** 곳: [x, y, 구, 이름] */
  const PLACE = { home: [800, 1062, '용산구 효창동', '집'], jh: [1436, 1090, '성동구 옥수동', '정환이네'], cafe: [1262, 1112, '용산구 한남동', '스몰커피 한남점'], show: [-70, 1470, '양천구 목동', '방송국'], hotel: [1300, 880, '중구 장충동', '라온호텔'] };
  const km = (a, b) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]) * 6 / 1000; return d < .06 ? '같은 곳' : d < 1 ? Math.round(d * 100) * 10 + 'm' : d.toFixed(1) + 'km'; };

  function mount(host, o) {
    host.innerHTML = svg() + '<div class="fpins"></div>';
    const g = host.querySelector('svg'), pins = host.querySelector('.fpins');
    let c = [...o.c], w = o.w, raf = 0;
    const size = () => [host.offsetWidth || 390, host.offsetHeight || 700];
    const draw = () => {
      raf = 0; const [W, H] = size(), u = w / W, h = H * u, x = c[0] - w / 2, y = c[1] - h * (o.cy ?? .5);
      g.setAttribute('viewBox', `${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`); g.style.setProperty('--u', u);
      g.classList.toggle('far', u > 2.6); g.classList.toggle('near', u < 1.1);
      for (const el of pins.children) el.style.transform = `translate(${((el._p[0] - x) / u).toFixed(1)}px,${((el._p[1] - y) / u).toFixed(1)}px)`;
    };
    const redraw = () => { raf = raf || requestAnimationFrame(draw); };
    const setPins = (list) => { pins.innerHTML = ''; for (const p of list) { const el = document.createElement(p.tap ? 'button' : 'span'); el.className = 'fpin ' + (p.cls || ''); el.innerHTML = p.html; el._p = p.at; if (p.tap) { el.dataset.a = p.tap; el.dataset.id = p.id || ''; el.setAttribute('aria-label', p.label || ''); } pins.append(el); } draw(); };
    const P = new Map(); let s = null;
    const snap = () => { const a = [...P.values()]; s = { c: [...c], w, x: a.reduce((n, p) => n + p[0], 0) / a.length, y: a.reduce((n, p) => n + p[1], 0) / a.length, d: a.length > 1 ? Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) : 0 }; };
    g.addEventListener('pointerdown', (e) => { P.set(e.pointerId, [e.clientX, e.clientY]); g.setPointerCapture?.(e.pointerId); snap(); });
    g.addEventListener('pointermove', (e) => {
      if (!P.has(e.pointerId) || !s) return; P.set(e.pointerId, [e.clientX, e.clientY]);
      const a = [...P.values()], mx = a.reduce((n, p) => n + p[0], 0) / a.length, my = a.reduce((n, p) => n + p[1], 0) / a.length;
      if (s.d && a.length > 1) w = Math.max(220, Math.min(2600, s.w * s.d / Math.max(20, Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]))));
      const u = w / size()[0]; c = [Math.max(-350, Math.min(2500, s.c[0] - (mx - s.x) * u)), Math.max(150, Math.min(2300, s.c[1] - (my - s.y) * u))]; redraw(); o.onmove?.(c, w);
    });
    const up = (e) => { P.delete(e.pointerId); if (P.size) snap(); else s = null; };
    g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
    g.addEventListener('wheel', (e) => { e.preventDefault(); w = Math.max(220, Math.min(2600, w * (e.deltaY > 0 ? 1.12 : .89))); redraw(); o.onmove?.(c, w); }, { passive: false });
    const go = (to, tw, ms = 420) => { const c0 = [...c], w0 = w, t0 = performance.now(); const k = (t) => { const p = Math.min(1, (t - t0) / ms), q = 1 - (1 - p) ** 3; c = [c0[0] + (to[0] - c0[0]) * q, c0[1] + (to[1] - c0[1]) * q]; w = w0 + (tw - w0) * q; if (!host.isConnected) return; draw(); if (p < 1) requestAnimationFrame(k); else o.onmove?.(c, w); }; requestAnimationFrame(k); };
    setPins(o.pins || []);
    return { go, setPins, draw, get c() { return c; }, get w() { return w; } };
  }
  /** 이야기 시각(12월 24일 0시부터 몇 분) */
  function minutes() {
    const m = String(window.S3Engine?.debug?.()?.S?.clock || '12월 24일 오후 5:52').match(/(\d+)월 (\d+)일 (오전|오후) (\d+):(\d+)/);
    return m ? (+m[2] - 24) * 1440 + ((+m[4] % 12) + (m[3] === '오후' ? 12 : 0)) * 60 + +m[5] : 1072;
  }
  const flag = (k) => !!window.S3Engine?.debug?.()?.S?.flags?.includes(k);
   
  function where() {
    const t = minutes(), D = 1440, mid = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, '이동 중', ''];
    const P = PLACE;
    const me = t < 1105 ? P.home : t < 1270 ? P.jh : t < D + 590 ? P.home : t < D + 690 ? P.cafe : t < D + 1375 ? P.home : t < 2 * D + 65 ? P.hotel : P.home;
    const jh = t < D + 420 ? P.jh : t < D + 1340 ? P.show : t < D + 1400 ? mid(P.show, P.hotel, Math.min(.92, .2 + (t - D - 1340) / 80)) : t < 2 * D + 65 ? P.hotel : null;
    return { me, jh, t };
  }
  /** 두 곳을 큰길을 따라 잇는 길 */
  const ROAD = [[-200, 700], [160, 860], [420, 1130], [620, 1230], [980, 1250], [1150, 1170], [1330, 1050], [1720, 1060]];
  function path(a, b) {
    const [l, r] = a[0] < b[0] ? [a, b] : [b, a], on = (x) => { for (let i = 1; i < ROAD.length; i++) if (x <= ROAD[i][0]) { const [p, q] = [ROAD[i - 1], ROAD[i]], k = (x - p[0]) / (q[0] - p[0]); return [x, p[1] + (q[1] - p[1]) * k]; } return ROAD[ROAD.length - 1]; };
    return [l, on(l[0] + 12), ...ROAD.filter((p) => p[0] > l[0] + 20 && p[0] < r[0] - 20), on(r[0] - 12), r].map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(0) + ' ' + p[1].toFixed(0)).join('');
  }
  window.S3Map = { path, mount, PLACE, km, where, flag };
})();
