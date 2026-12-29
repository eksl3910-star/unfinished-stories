

(() => {
  'use strict';
  const FONT = "-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const uri = (w, h, body) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${FONT}">${body}</svg>`);

  function parse(t) {
    const m = String(t).match(/^\[(사진|위치|메모)(?::([^|\]]*))?(?:\|([^\]]*))?\]\s*(.*)$/);
    if (!m || (m[1] !== '위치' && m[4])) return null;  
    return { kind: { 사진: 'photo', 위치: 'place', 메모: 'memo' }[m[1]], id: m[2] || '', label: m[3] || m[4] || '' };
  }

  /** 아직 그림이 없는 사진 */
  const placeholder = (label) => uri(360, 480, `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c9c5be"/><stop offset="1" stop-color="#8f8a86"/></linearGradient></defs><rect width="360" height="480" fill="url(#g)"/>
<g fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" opacity=".85"><rect x="125" y="170" width="110" height="86" rx="12"/><path d="m129 246 30-32 22 22 16-15 34 30"/></g><circle cx="205" cy="196" r="8" fill="#fff" opacity=".85"/>
<text x="180" y="304" text-anchor="middle" font-size="24" fill="#fff">${esc(label || '')}</text>`);

  // 글자 너비를 어림해서 줄을 나눈다(그림 속 글은 저절로 줄이 안 바뀐다)
  const wide = (s) => [...s].reduce((n, c) => n + (/[ㄱ-힣]/.test(c) ? 19 : c === ' ' ? 6 : 11), 0);
  function wrap(t, max) {
    const out = [''];
    for (const w of String(t).split(' ')) { const last = out[out.length - 1], next = last ? last + ' ' + w : w; if (last && wide(next) > max) out.push(w); else out[out.length - 1] = next; }
    return out;
  }
  /** 대화 캡처 그림. c = { name, lines:[{ me, t, at?, un? }], at, dark, date } — dark 는 계산기 속 메신저, 아니면 카카오톡 모양 */
  function capture(c) {
    const s = window.TUS_CAST?.swap; // 바꾼 등장인물 이름으로
    if (s) c = { ...c, name: c.dark ? s(c.name) : c.name, lines: c.lines.map((l) => (typeof l.t === 'string' ? { ...l, t: s(l.t) } : l)) };
    return c.dark ? captureDark(c) : captureTalk(c);
  }
  const SIG = (x, col) => `<g transform="translate(${x} 0)" fill="${col}"><rect x="0" y="25" width="3.4" height="5" rx="1"/><rect x="5" y="22.5" width="3.4" height="7.5" rx="1"/><rect x="10" y="20" width="3.4" height="10" rx="1"/><rect x="15" y="17.5" width="3.4" height="12.5" rx="1"/><path d="M33 19.2a11 11 0 0 1 7.8 3.2l1.7-1.8a13.5 13.5 0 0 0-19 0l1.7 1.8A11 11 0 0 1 33 19.2zm0 4a7 7 0 0 1 5 2l1.7-1.8a9.5 9.5 0 0 0-13.4 0l1.7 1.8a7 7 0 0 1 5-2zm0 3.9a3 3 0 0 0-2.2.9l2.2 2.3 2.2-2.3a3 3 0 0 0-2.2-.9z"/><rect x="48" y="18" width="23" height="12" rx="3.6" fill="none" stroke="${col}" opacity=".45"/><rect x="50" y="20" width="16" height="8" rx="2"/><path d="M72.5 22v4c.9-.3 1.5-1.1 1.5-2s-.6-1.7-1.5-2z" opacity=".5"/></g>`;
  /** 카카오톡 대화방 캡처(390 × 화면 높이) */
  function captureTalk(c) {
    const W = 390, L = c.lines, t = (o) => o.at || c.at || '';
    let y = 112, body = '', day = c.date === undefined ? '2030년 12월 25일 수요일' : c.date;
    if (day) { const w = wide(day) * .66 + 30; body += `<rect x="${(W - w) / 2}" y="${y}" width="${w}" height="25" rx="12.5" fill="#1d3143" opacity=".16"/><text x="${W / 2}" y="${y + 17}" font-size="12" fill="#fff" text-anchor="middle">${esc(day)}</text>`; y += 42; }
    const f = (window.S3Faces || {})[c.face === undefined ? c.name : c.face], who = c.face === undefined && window.S3Nick ? window.S3Nick(c.name) : c.name; // 카톡에서 바꾼 별명·사진으로
    L.forEach((l, i) => {
      if (l.day) { const w = wide(l.day) * .66 + 30; y += 8; body += `<rect x="${(W - w) / 2}" y="${y}" width="${w}" height="25" rx="12.5" fill="#1d3143" opacity=".16"/><text x="${W / 2}" y="${y + 17}" font-size="12" fill="#fff" text-anchor="middle">${esc(l.day)}</text>`; y += 38; return; }
      const p = L[i - 1], n = L[i + 1], first = !p || p.day || !!p.me !== !!l.me || t(p) !== t(l), last = !n || n.day || !!n.me !== !!l.me || t(n) !== t(l);
      const rows = wrap(l.t, 206), w = Math.max(...rows.map(wide)) * .87 + 24, h = rows.length * 21 + 16;
      if (first && i) y += 9;
      let x = W - 14 - w;
      if (!l.me) {
        x = 63;
        if (first) {
          body += f ? `<clipPath id="k${i}"><rect x="12" y="${y}" width="40" height="40" rx="15.5"/></clipPath><image href="${f}" x="12" y="${y}" width="40" height="40" preserveAspectRatio="xMidYMid slice" clip-path="url(#k${i})"/>` : `<rect x="12" y="${y}" width="40" height="40" rx="15.5" fill="#a5d8d1"/><circle cx="32" cy="${y + 16}" r="6.6" fill="#fff"/><path d="M19.5 ${y + 34}c1.5-7 6.5-9.5 12.5-9.5s11 2.5 12.5 9.5z" fill="#fff"/>`;
          body += `<text x="63" y="${y + 13}" font-size="12.5" fill="#3d4a55">${esc(who)}</text>`; y += 21;
        }
      }
      const col = l.me ? '#fee500' : '#fff';
      if (first) body += l.me ? `<path d="M${x + w - 9} ${y + 1}c5 1.5 10 .5 13.5-1-2 5.5-5.5 9-10 11z" fill="${col}"/>` : `<path d="M${x + 9} ${y + 1}c-5 1.5-10 .5-13.5-1 2 5.5 5.5 9 10 11z" fill="${col}"/>`;
      body += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="13" fill="${col}"/>` + rows.map((r, k) => `<text x="${x + 12}" y="${y + 23 + k * 21}" font-size="15.5" fill="#1a1a1a">${esc(r)}</text>`).join('');
      const tx = l.me ? x - 5 : x + w + 5, an = l.me ? 'end' : 'start';
      if (l.un) body += `<text x="${tx}" y="${y + h - (last && t(l) ? 15 : 3)}" font-size="10.5" font-weight="700" text-anchor="${an}" fill="#ffec42">1</text>`;
      if (last && t(l)) body += `<text x="${tx}" y="${y + h - 2}" font-size="10.5" text-anchor="${an}" fill="#53626e">${esc(t(l))}</text>`;
      y += h + 5;
    });
    const H = Math.max(c.tall || 700, y + 110), clk = String(c.clock || t(L[L.length - 1] || {}) || '').replace(/^오[전후] /, '') || '11:05', ic = '#1e2a33';
    return uri(W, H, `<rect width="${W}" height="${H}" fill="#b2c7d9"/>${body}<rect width="${W}" height="96" fill="#b2c7d9"/><text x="48" y="31" font-size="16" font-weight="600" text-anchor="middle" fill="#111">${esc(clk)}</text>${SIG(298, '#111')}
<g fill="none" stroke="${ic}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m25 62-8 9 8 9"/><circle cx="319" cy="70" r="6.5"/><path d="m324 75 5 5M352 64h20M352 71h20M352 78h20"/></g><text x="${W / 2}" y="77" text-anchor="middle" font-size="17" font-weight="600" fill="${ic}">${esc(who)}</text>
<rect y="${H - 84}" width="${W}" height="84" fill="#fff"/><circle cx="27" cy="${H - 58}" r="15" fill="#f2f3f5"/><path d="M27 ${H - 64}v12M21 ${H - 58}h12" stroke="#555" stroke-width="1.8" stroke-linecap="round"/><rect x="52" y="${H - 75}" width="322" height="34" rx="17" fill="#f2f3f5"/><text x="68" y="${H - 53}" font-size="14.5" fill="#a5abb3">메시지 입력</text><g fill="none" stroke="#666" stroke-width="1.7" stroke-linecap="round"><circle cx="326" cy="${H - 58}" r="9"/><path d="M322.5 ${H - 55.5}c2 2.5 5 2.5 7 0M323 ${H - 60.5}h.01M329 ${H - 60.5}h.01M353 ${H - 65}l-2 14M360 ${H - 65}l-2 14M349 ${H - 61}h13M348 ${H - 55}h13"/></g><rect x="128" y="${H - 12}" width="134" height="4.5" rx="2.2" fill="#111"/>`);
  }
  function captureDark(c) {
    const col = c.dark ? { bg: '#000', head: '#fff', me: '#0a84ff', meT: '#fff', th: '#29292e', thT: '#fff', sub: '#8e8e93' } : { bg: '#b2c7d9', head: '#1e2a33', me: '#fee500', meT: '#111', th: '#fff', thT: '#111', sub: '#4a5b68' };
    let y = 78, body = '';
    c.lines.forEach((l, i) => {
      const rows = wrap(l.t, 210), w = Math.max(...rows.map(wide)) + 30, h = rows.length * 27 + 16, x = l.me ? 344 - w : 16;
      body += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${l.me ? col.me : col.th}"/>` + rows.map((r, k) => `<text x="${x + 15}" y="${y + 29 + k * 27}" font-size="19" fill="${l.me ? col.meT : col.thT}">${esc(r)}</text>`).join('');
      if (c.at && (c.at !== (c.lines[i + 1] || {}).at || !!l.me !== !!c.lines[i + 1].me)) body += `<text x="${l.me ? x - 6 : x + w + 6}" y="${y + h - 4}" font-size="12" text-anchor="${l.me ? 'end' : 'start'}" fill="${col.sub}">${esc(c.at)}</text>`;
      y += h + 9;
    });
    const H = Math.max(480, y + 20);
    return uri(360, H, `<rect width="360" height="${H}" fill="${col.bg}"/><path d="m26 28-9 10 9 10" fill="none" stroke="${col.head}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="180" y="45" text-anchor="middle" font-size="20" font-weight="600" fill="${col.head}">${esc(c.name)}</text>${body}`);
  }

  window.S3Attach = { parse, placeholder, capture };
})();
