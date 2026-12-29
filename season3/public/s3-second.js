

(() => {
  'use strict';
  const e = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const BASE = window.S3_BASE || '';
  const own = (html) => String(html).replace(/data-a="/g, 'data-z="');
  const BACK = `<img src="${BASE}/assets/ui/ios-back.png" alt="">`;
  const circle = (act, html, label) => `<button class="detail-circle" data-s="${act}" aria-label="${label}">${html}</button>`;
  const person = () => `<span class="s2-av">${icon('person')}</span>`;
  const ICON = { 메시지: 'messages', 사진: 'photos', 메모: 'notes', X: 'x', 카카오톡: 'kakao', 인스타그램: 'instagram', 계산기: 'calculator' };
  const app = (label) => appIcon(ICON[label] || 'messages');
  const DAY = '일월화수목금토';

  const when = (c) => {
    const x = String(c || '').match(/(\d+)월\s*(\d+)일(?:[^오\d]*(오전|오후)\s*(\d+):(\d+))?/);
    if (!x) return { m: 12, d: 24, t: '', at: '', w: '화' };
    const h = x[3] ? (Number(x[4]) % 12) + (x[3] === '오후' ? 12 : 0) : null;
    return { m: +x[1], d: +x[2], t: h == null ? '' : `${h}:${x[5]}`, at: x[3] ? `${x[3]} ${x[4]}:${x[5]}` : '', w: DAY[new Date(2030, x[1] - 1, +x[2]).getDay()] };
  };

  const U = {
    e, when, app, person, circle, BACK, ICON,

    shell() {
      const sig = document.querySelector('#status .signal');
      return `<div class="ph glass"><div class="wallpaper"></div>
        <header class="status white"><span class="sb-time"></span><i class="sb-island"></i><div class="signal">${sig ? sig.innerHTML : ''}</div></header>
        <div class="views"></div>
        <button class="to-main" aria-label="메인폰으로"><span><i></i>메인폰</span></button>
        <button class="banner" hidden></button>
        <div class="cc overlay control-center-overlay" hidden></div>
        <div class="ov" hidden></div>
        <button class="home-bar home-indicator light" aria-label="홈"><span></span></button>
      </div>`;
    },

    page: (cls, name, body) => `<section class="s2-page screen native-app detail-dark" data-app="${name}"><div class="app-page detail-native ${cls}">${body}</div></section>`,

    home({ apps, clock, extras }) {
      const c = when(clock), w = extras && window.S3Real ? window.S3Real.weather() : null;
      return `<section class="s2-page s2-home"><div class="launcher-slot" style="visibility:visible"><div class="homescreen widget-home">
        ${w ? `<div class="widgets"><button class="widget cal-widget s2-cal" data-s="none" aria-label="캘린더 위젯"><small>${c.w}요일</small><b>${c.d}</b><span>오늘 일정 없음</span></button><button class="widget weather-widget" data-s="none" aria-label="날씨 위젯"><small>나의 위치</small><b>${w.t}°</b><p>${w.label}<br>최고 ${w.hi}° 최저 ${w.lo}°</p></button></div>
        <div class="s3-wid"><button class="s3-w-photo" data-s="wphoto" aria-label="사진 위젯"><img src="${extras.photo.src}" alt=""><small>사진 추천</small><b>${e(extras.photo.cap)}</b></button><button class="s2-w-note" data-s="wnote" aria-label="메모 위젯"><i>메모</i><b>${e(extras.note.title)}</b><small>${e(extras.note.sub)}</small></button></div>` : ''}
      </div></div>
      <div class="launcher-footer"><button class="home-search" data-s="none">${icon('search')}검색</button><div class="dock n${apps.length}">${apps.map((a, i) => `<button class="app" data-i="${i}" aria-label="${e(a.label)}">${app(a.label)}${a.n ? `<span class="badge">${a.n}</span>` : ''}</button>`).join('')}</div></div></section>`;
    },

    list({ label, rows }) {
      return U.page('detail-messages', 'messages', `<header class="detail-header"><button class="detail-text-circle" data-s="none">편집</button><span></span>${circle('none', icon('more'), '대사 7731')}</header><h1 class="detail-large-title">${e(label)}</h1>
        <div class="content detail-message-list">${rows.map((r) => `<button class="detail-message-row row" data-t="${e(r.id)}">${r.n ? '<i class="sms-unread-dot"></i>' : ''}${person()}<span class="detail-message-copy"><strong>${e(r.name)}</strong><p>${e(r.last)}</p></span><time>${e(r.at)}　›</time></button>`).join('')}</div>
        <div class="detail-bottom"><label class="detail-search">${icon('search')}<input placeholder="검색" aria-label="검색" data-q></label>${circle('none', icon('edit'), '새 메시지')}</div>`);
    },
    thread({ name, kakao, log }) {
      return U.page(`sms2-page s2-chat${kakao ? ' s2-kakao' : ''}`, 'messages', `<header class="sms2-head">${circle('back', BACK, '뒤로')}<div class="sms2-who">${person()}<button class="sms2-number who" data-s="who">${e(name)}<span>›</span></button></div></header>
        <div class="content sms2-scroll log">${log}</div>
        <div class="s2-foot"><div class="compose st-choices"></div><div class="sms2-input"><button class="detail-circle" data-s="none" aria-label="추가">${icon('plus')}</button><div class="sms2-field"><span class="s2-typed"></span><em>${kakao ? '대사 365' : 'iMessage'}</em><b class="s2-send" aria-hidden="true">↑</b></div></div></div>`);
    },

    photos({ items, tab, albums }) {
      const dock = `<div class="detail-bottom"><nav class="detail-pill"><button data-s="tab:lib" class="${tab === 'lib' ? 'selected' : ''}">${icon('image')}<span>보관함</span></button><button data-s="tab:alb" class="${tab === 'alb' ? 'selected' : ''}">${icon('grid')}<span>모음</span></button></nav>${circle('none', icon('search'), '검색')}</div>`;
      const body = tab === 'lib'
        ? `<header class="detail-photos-header"><div><h1>보관함</h1><small>${items.length}개의 항목</small></div>${circle('none', icon('more'), '정렬')}<button class="detail-photo-select" data-s="none">선택</button></header>
           <div class="content detail-photo-library"><div class="photo-grid detail-photo-grid">${items.map((p, i) => `<button class="photo-thumb" data-i="${i}" aria-label="${e(p.date)}"><div class="photo-fill"><img src="${e(p.src)}" alt="" loading="lazy" decoding="async"></div></button>`).join('') || '<p class="s2-none">사진 없음</p>'}</div></div>`
        : `<header class="detail-photos-header"><h1>모음</h1>${circle('none', icon('more'), '대사 7732')}</header>
           <div class="content detail-photo-collections">${items.length ? `<h2>추억 ›</h2><div class="detail-memory-cards">${albums.memories.map((m) => `<button data-i="${m.i}"><div class="photo-fill"><img src="${e(m.src)}" alt=""></div><span>${e(m.t)}</span></button>`).join('')}</div>` : ''}
           <h2>앨범 ›</h2><div class="s2-albums">${albums.list.map((a) => `<button ${a.i == null ? 'data-s="none"' : `data-i="${a.i}"`}><div class="photo-fill">${a.src ? `<img src="${e(a.src)}" alt="">` : icon('heart')}</div><b>${e(a.t)}</b><small>${a.n}</small></button>`).join('')}</div></div>`;
      return U.page('detail-photos', 'photos', body + dock);
    },
    photo({ p, fav, edit, del }) {
      return U.page('photo-view', 'photos', `<header class="toolbar"><button data-s="back" aria-label="사진 목록">${icon('back')}</button><h1>${e(p.date)}<small>${e(p.time)}</small></h1>${edit ? `<button data-s="edit" class="s2-edit" aria-label="편집"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5"/></svg></button>` : '<span class="s2-gap"></span>'}</header>
        <div class="photo-stage"><div class="photo-fill"><img src="${e(p.src)}" alt="" draggable="false"></div></div>
        <div class="photo-actions"><button data-s="share" aria-label="공유">${icon('share')}</button><button data-s="fav" aria-label="즐겨찾기" class="${fav ? 'liked' : ''}">${icon('heart')}</button><button data-s="info" aria-label="정보">${icon('info')}</button>${edit ? `<button data-s="edit" aria-label="편집"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5"/></svg></button>` : ''}<button data-s="del" aria-label="삭제"${del ? '' : ' disabled'}>${icon('trash')}</button></div>`);
    },
    info: (p) => `<div class="s2-info"><strong>${e(p.date)} ${e(p.time)}</strong><small>IMG_${e(p.no)}.HEIC · iPhone</small><small>12 MP · 3024 × 4032</small></div>`,

    notes({ notes, q }) {
      const row = (n) => { const l = n.text.split('\n').map((x) => x.replace(/^[☐☑]\s*/, '')).filter(Boolean); return `<button class="note-row ni-row" data-n="${e(n.id)}"><strong>${e(l[0] || '새로운 메모')}</strong><small><b>${e(n.date)}</b> ${e(l[1] || '추가 텍스트 없음')}</small></button>`; };
      const groups = []; for (const n of notes) { const g = groups.find((x) => x[0] === n.group); g ? g[1].push(n) : groups.push([n.group, [n]]); }
      return U.page('ni-page', 'notes', `<header class="ni-head">${circle('back', BACK, '홈')}<span></span>${circle('none', icon('more'), '더 보기')}</header>
        <h1 class="ni-title">메모</h1><p class="ni-count">${notes.length}개의 메모</p><div class="content ni-list">${groups.map(([t, l]) => `<section><h2>${e(t)}</h2><div class="ni-card">${l.map(row).join('')}</div></section>`).join('') || '<p class="ni-empty">메모 없음</p>'}</div>
        <div class="ni-bottom"><label class="ni-search">${icon('search')}<input data-q placeholder="검색" value="${e(q)}" aria-label="검색"></label>${circle('newnote', icon('edit'), '대사 7733')}</div>`);
    },
    note(n, extra = '') {
      const line = (l) => { const m = l.match(/^([☐☑])\s*(.*)$/); return m ? `<div class="ni-todo"><span class="ni-cb${m[1] === '☑' ? ' on' : ''}" contenteditable="false"></span>${e(m[2]) || '&#8203;'}</div>` : `<div>${e(l) || '<br>'}</div>`; };
      return U.page('ni-editor', 'notes', `<header class="ni-ed-head">${circle('back', BACK, '대사 7734')}<span class="ni-sp"></span>${extra || `<span class="ni-pill"><button data-s="none" aria-label="공유"><i class="ni-ico ni-share"></i></button><button data-s="delnote" aria-label="삭제">${icon('trash')}</button></span>`}</header>
        <div class="content ni-ed-scroll"><p class="ni-ed-date">${e(n.date)}</p><div class="ni-ed" ${extra ? '' : 'contenteditable="true" spellcheck="false"'}>${n.text.split('\n').map((l, i) => (i === 0 && l ? `<h1>${e(l)}</h1>` : line(l))).join('')}</div></div>
        ${extra ? '' : `<div class="ni-ed-bottom"><span class="ni-pill"><button data-s="check" aria-label="체크리스트"><i class="ni-ico ni-checklist"></i></button><button data-s="none" aria-label="첨부"><i class="ni-ico ni-clip"></i></button><button data-s="none" aria-label="마크업"><i class="ni-ico ni-markup"></i></button></span>${circle('newnote', icon('edit'), '대사 7733')}</div>`}`);
    },

    noteText(el) { const d = el.cloneNode(true); d.querySelectorAll('.ni-cb').forEach((c) => c.replaceWith(c.classList.contains('on') ? '☑ ' : '☐ ')); d.querySelectorAll('div,p,h1,br').forEach((x) => x.append('\n')); return d.textContent.replace(/\u200b/g, '').replace(/\n+$/, ''); },

    control(np, link) {
      let grid = ''; try { grid = own(controlFavorites()); } catch {   }
      return `<div class="control-center-native s2-cc"><header class="control-edit-bar"><button data-s="none">${systemGlyph('plus')}</button><button data-s="none">${systemGlyph('power')}</button></header><div class="control-carrier"><span>${systemGlyph('cellular')}SKT ${systemGlyph('wifi')}</span><span><b>62%</b><i class="control-battery" style="--control-charge:62%"></i></span></div><div class="control-page-scroll">${grid}</div></div>`
        .replace(/<strong>[^<]*<\/strong>(?=<nav>)/, `<strong>${np ? e(np.title) : '재생 중이 아님'}</strong>${np ? `<small class="s2-np">${e(np.artist || '')}${np.where ? `<br>${e(np.where)}` : ''}</small>` : ''}${link ? `<a class="s2-yt" target="_blank" rel="noopener" href="${e(link)}">YouTube</a>` : ''}`);
    },

    lock({ date, time, notes = [], foot = '' }) {
      return `<div class="lockscreen s2-lock"><div class="lock-clock"><span class="lock-status-symbol"><i class="system-glyph" style="--system-glyph:url(${BASE}/assets/ui/system/lock.webp)"></i></span><div class="lock-date">${e(date)}</div><div class="lock-time">${e(time)}</div></div>
        <div class="notifications">${notes.map((n) => `<button class="notification lock-noti"><span class="notification-app-icon">${app(n.app || '계산기')}</span><span class="notif-body"><strong>${e(n.title)}</strong><small>${e(n.at || '지금')}</small><br>${e(n.body)}</span></button>`).join('')}</div>
        <div class="lock-controls"><span class="round-control">${systemGlyph('flashlight')}</span><span class="round-control">${systemGlyph('camera')}</span></div>${foot ? `<div class="s2-foottext">${e(foot)}</div>` : ''}</div>`;
    },
    banner: (label, name, text) => `${app(label)}<span class="flood-copy"><b>${e(name)}</b><small>지금</small><span>${e(text)}</span></span>`,

    SEED: [
      ['s-alibi', 12, 21, '대사 7735'],
      ['s-dh', 11, 24, '대사 7736'],
      ['s-none', 11, 16, '대사 7737'],
      ['s-go', 11, 3, '대사 7738'],
      ['s-phone', 10, 14, '대사 7739'],
    ],
  };
  window.S3Second = U;
})();
