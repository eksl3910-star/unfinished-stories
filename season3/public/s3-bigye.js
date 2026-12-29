

(() => {
  'use strict';
  const A = (window.S3_BASE || '') + '/assets/story3/';
  const ME = '1014._', DH = '_.1014';
  const POSTS = [
    { id: 'm9', by: 'me', at: [12, 21, 21, 40], img: 'u-round', t: '대사 7649', c: [['dh', '대사 7650'], ['me', '대사 7651'], ['dh', '대사 7652']] },
    { id: 'm8', by: 'me', at: [12, 15, 18, 12], img: 'u-two', t: '대사 7653', c: [['dh', '대사 7654'], ['dh', '대사 7655'], ['me', '대사 7656'], ['dh', '대사 7657'], ['me', '왜?'], ['dh', '그냥']] },
    { id: 'd3', by: 'dh', at: [12, 12, 13, 25], img: 'p14', t: '대사 7658', c: [['me', '대사 7659'], ['dh', '대사 7660']] },
    { id: 'm7', by: 'me', at: [12, 7, 20, 31], img: 'u-tower', t: '대사 7661', c: [['dh', '대사 7662']] },
    { id: 'm6', by: 'me', at: [11, 30, 21, 48], img: 'u-alley', t: '대사 7663', c: [['dh', '대사 7664'], ['me', '대사 7665'], ['dh', '대사 7666']] },
    { id: 'd2', by: 'dh', at: [11, 22, 16, 3], img: 'p18', t: '대사 7667', c: [['me', '대사 7668']] },
    { id: 'm5', by: 'me', at: [11, 16, 23, 5], img: 'u-hand', t: '', c: [['dh', '대사 7669'], ['me', '대사 7670'], ['dh', '응']] },
    { id: 'm4', by: 'me', at: [11, 2, 19, 26], img: 'u-bbq', t: '대사 7671', c: [['dh', '대사 7672'], ['me', '대사 7673']] },
    { id: 'm3', by: 'me', at: [10, 26, 20, 4], img: 'u-bridge', t: '대사 7674', c: [['dh', '대사 7675'], ['me', '대사 7676']] },
    { id: 'd1', by: 'dh', at: [10, 23, 1, 12], img: 'u-fog', t: '대사 7677', c: [['me', '대사 7678'], ['dh', '대사 7679']] },
    { id: 'm2', by: 'me', at: [10, 19, 18, 40], img: 'u-street', t: '대사 7680', c: [['dh', '대사 7681'], ['me', '대사 3458']] },
  ];
  const STORIES = [
    { id: 'sm1', by: 'me', at: [12, 23, 18, 58], img: 'u-lights', t: '대사 7682' },
    { id: 'sm2', by: 'me', at: [12, 23, 22, 10], img: 'u-tree', t: '대사 7683' },
    { id: 'sd1', by: 'dh', at: [12, 23, 23, 50], img: 'u-river', t: '대사 7684' },
  ];

  const ROLL = [
    ['u-street', [10, 19, 17, 55]], ['u-stall', [10, 19, 18, 22]], ['u-bridge', [10, 26, 19, 31]], ['u-grill', [11, 2, 18, 47]], ['u-bbq', [11, 2, 19, 2]], ['u-hand', [11, 16, 22, 14]], ['u-hand2', [11, 16, 22, 15]],
    ['u-alley', [11, 30, 21, 40]], ['u-tower', [12, 7, 19, 58]], ['u-tunnel', [12, 7, 21, 12]], ['u-two', [12, 15, 16, 36]], ['u-lotte', [12, 21, 19, 20]], ['u-round', [12, 21, 20, 47]], ['u-lights', [12, 23, 18, 52]], ['u-tree', [12, 23, 22, 6]],
  ].map(([k, at]) => ({ src: `${A}${k}.webp`, k, at }));
  const pickable = () => [...(api.S.photos || []).filter((p) => p.img).map((p) => api.img(p.sent || p.img)).reverse(), ...ROLL.filter((p) => mins(p.at) <= now() && !(api.S.hid || []).includes(p.src)).map((p) => p.src).reverse()];
  const HL = [['12월', 'u-lights', ['u-tower', 'u-two', 'u-lights', 'u-round']], ['11월', 'u-hand', ['u-bbq', 'u-hand']], ['10월', 'u-bridge', ['u-street', 'u-bridge']]];

  const gl = (n) => (typeof igGlyph === 'function' ? igGlyph(n) : ''), IGA = (typeof IG_ASSET === 'string' ? IG_ASSET : 'assets/instagram/reference/');
  const btn = (go, glyph, label, extra = '') => `<button data-g="${go}" aria-label="${label}" ${extra}>${gl(glyph)}</button>`;
  let api = null, page = { n: 'home' }, timer = 0;
  const e = (s) => api.esc(s), st = () => (api.S.ig = api.S.ig || { like: {}, seen: {}, c: {}, mine: [] });
  const mins = ([m, d, h, i]) => Math.round(Date.UTC(2030, m - 1, d, h, i) / 6e4);
  const now = () => { const m = String(api.S.clock || '12월 24일 오후 5:52').match(/(\d+)월 (\d+)일 (오전|오후) (\d+):(\d+)/); return m ? mins([+m[1], +m[2], (+m[4] % 12) + (m[3] === '오후' ? 12 : 0), +m[5]]) : mins([12, 24, 17, 52]); };
  const ago = (at, short) => { const d = now() - mins(at); return d < 1 ? '방금' : d < 60 ? `${d}분${short ? '' : ' 전'}` : d < 1440 ? `${Math.floor(d / 60)}시간${short ? '' : ' 전'}` : d < 10080 ? `${Math.floor(d / 1440)}일${short ? '' : ' 전'}` : short ? `${Math.floor(d / 10080)}주` : `${at[0]}월 ${at[1]}일`; };
  const nick = (w) => (w === 'me' ? ME : DH);
  const src = (i) => (/^(data:|\/|@|\[)/.test(i) ? api.img(i) : `${A}${i}.webp`);
  const pic = (w) => `<span class="ig-avatar"><img src="${src(w === 'me' ? 'u-hand' : 'n-snowman')}" alt="" draggable="false"></span>`;
  const posts = () => [...st().mine, ...POSTS].filter((p) => mins(p.at) <= now()).sort((a, b) => mins(b.at) - mins(a.at));
  const live = (w) => STORIES.filter((s) => s.by === w && mins(s.at) <= now() && now() - mins(s.at) < 1440);
  const ring = (w) => { const l = live(w); return !l.length ? '' : l.some((s) => !st().seen[s.id]) ? 'live' : 'seen'; };
  const cms = (p) => [...p.c, ...(st().c[p.id] || []).map((t) => ['me', t, 1])];

  const nav = (on) => `<nav class="ig-dock" aria-label="Instagram 탭">${[['home', 'home', '홈'], ['reels', 'reels', '릴스'], ['dms', 'direct', '메시지'], ['find', 'search', '검색']].map(([k, n, t]) => btn(k, n + ((k === 'home' || k === 'reels') && on === k ? '-filled' : ''), t, on === k ? 'class="selected"' : '')).join('')}<button data-g="who:me" class="${on === 'me' ? 'selected' : ''}" aria-label="내 프로필">${pic('me')}</button></nav>`;
  const bar = (title, back, right = '<span></span>') => `<header class="ig-toolbar">${btn(back, 'back', '뒤로', 'class="ig-back"')}<h1>${title}</h1>${right}</header>`;
  const body = (html, cls = '') => `<div class="content ig-main-scroll ${cls}">${html}</div>`;
  const row = (w, small, to = 'who:' + w) => `<button class="ig-account-row" data-g="${to}">${pic(w)}<span><strong>${nick(w)}</strong><small>${small}</small></span></button>`;
  const full = (w) => (w === 'me' ? e(api.name) : '도훈');
  const card = (p) => {
    const own = p.by === 'me', liked = !!st().like[p.id], n = (own && !p.fresh ? 1 : 0) + (liked ? 1 : 0), c = cms(p);
    return `<article class="ig-post" data-p="${p.id}"><header><button class="ig-post-author" data-g="who:${p.by}">${pic(p.by)}<span><strong>${nick(p.by)}</strong></span></button>${btn('menu:' + p.id, 'post-more', '게시물 옵션')}</header>
<div class="ig-post-media photo-stage" data-like="${p.id}"><button data-g="x" aria-label="게시물 사진"><img src="${src(p.img)}" alt="" draggable="false"></button><span class="ig-double-heart" aria-hidden="true">♥</span></div>
<div class="ig-post-actions"><button data-like="${p.id}" class="${liked ? 'liked' : ''}" aria-pressed="${liked}" aria-label="좋아요">${gl('heart')}</button><span>${n || ''}</span>${btn('cm:' + p.id, 'comment', '댓글')}<span>${c.length || ''}</span>${btn('dm', 'send', '공유')}<button data-save="${p.id}" class="ig-save ${(st().save || {})[p.id] ? 'saved' : ''}" aria-label="저장">${gl('bookmark')}</button></div>
${p.t ? `<p class="ig-caption"><b>${nick(p.by)}</b> ${e(p.t).replace(/\n/g, '<br>')}</p>` : ''}${c.length ? `<button class="ig-view-comments" data-g="cm:${p.id}">댓글 ${c.length}개 ${c.length > 1 ? '모두 ' : ''}보기</button>` : ''}<small class="ig-post-date">${ago(p.at)}</small></article>`;
  };

  const borrow = (f) => { const r0 = igRender, p0 = typeof igStartReelPlayback === 'function' ? igStartReelPlayback : null; let h = ''; try { igRender = (b) => { h = b; }; if (p0) igStartReelPlayback = () => {}; f(); } catch {   } finally { igRender = r0; if (p0) igStartReelPlayback = p0; } return h.replace(/data-a="/g, 'data-z="'); };

  const V = {
    home() {
      const ring1 = (w) => `<button data-g="${live(w).length ? 'st' : w === 'me' ? 'add' : 'who'}:${w}"><span class="ig-story-ring ${w === 'me' ? 'own ' : ''}${ring(w)}">${pic(w)}${w === 'me' && !live(w).length ? '<b>+</b>' : ''}</span><span>${w === 'me' ? '내 스토리' : nick(w)}</span></button>`;
      return `<header class="ig-home-header">${btn('add', 'plus', '만들기')}<button data-g="x"><img class="ig-wordmark" src="${IGA}wordmark.webp" alt="Instagram"><span>⌄</span></button>${btn('act', 'heart', '활동')}</header>${body(`<div class="ig-stories">${ring1('me')}${ring1('dh')}</div>${posts().map(card).join('')}<div class="s2-ig-end">${gl('heart')}<b>대사 7685</b><small>대사 7686</small></div>`, 'ig-feed')}${nav('home')}`;
    },
    who(w) {
      const l = posts().filter((p) => p.by === w), me = w === 'me';
      return `<header class="ig-profile-header">${me ? btn('add', 'plus', '만들기') : btn('home', 'back', '뒤로', 'class="ig-back"')}<h1><svg class="s2-ig-lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10.5V8a5 5 0 0 1 10 0v2.5M5.5 10.5h13v9.5h-13z"/></svg>${nick(w)}${me ? '<span>⌄</span>' : ''}</h1>${btn('x', me ? 'menu' : 'more', '더 보기')}</header>
${body(`<div class="ig-profile-summary"><button data-g="${live(w).length ? 'st:' + w : 'x'}" aria-label="프로필 사진"><span class="${live(w).length ? 'ig-story-ring s2-ring ' + ring(w) : ''}">${pic(w)}</span></button><div><h2>${full(w)}</h2><div class="ig-profile-counts"><button data-g="x"><b>${l.length}</b><span>게시물</span></button><button data-g="fw:${w}"><b>1</b><span>팔로워</span></button><button data-g="fw:${w}"><b>1</b><span>팔로잉</span></button></div></div></div>
<div class="ig-profile-bio">${me ? '<p>여기만</p>' : ''}</div><div class="ig-profile-buttons">${me ? '<button data-g="x">프로필 편집</button><button data-g="x">프로필 공유</button>' : '<button data-g="x" class="following">팔로잉 ⌄</button><button data-g="dm">메시지</button>'}${btn('x', 'plus', '추천 계정')}</div>
${me ? `<div class="ig-highlights">${HL.map(([t, c], i) => `<button data-g="hl:${i}"><img src="${src(c)}" alt=""><span>${t}</span></button>`).join('')}</div>` : ''}<nav class="ig-profile-tabs">${[['grid', '게시물'], ['profile-reels', '릴스'], ['profile-repost', '리포스트'], ['tagged', '태그됨']].map(([n, t], i) => btn('x', n, t, i ? '' : 'class="selected"')).join('')}</nav>
<div class="ig-profile-grid">${l.map((p) => `<button data-g="post:${p.id}" aria-label="${e(p.t || '게시물')}"><img src="${src(p.img)}" alt="" draggable="false"></button>`).join('')}</div>`, 'ig-profile-scroll')}${nav(me ? 'me' : 'home')}`;
    },
    post(id) { const p = posts().find((x) => x.id === id); return `${bar('게시물', 'who:' + p.by)}${body(posts().filter((x) => x.by === p.by).map(card).join(''))}${nav(p.by === 'me' ? 'me' : 'home')}`; },
    fw(w) { const x = w === 'me' ? 'dh' : 'me'; return `${bar(nick(w), 'who:' + w)}<nav class="ig-follow-tabs"><b>팔로워 1명</b></nav>${body(row(x, full(x)))}${nav('')}`; },
    act() {
      const l = posts().filter((p) => p.by === 'me' && !p.fresh).slice(0, 8);
      return `${bar('활동', 'home')}${body(l.map((p) => { const c = p.c.filter(([w]) => w === 'dh').pop(); return `<button class="ig-account-row s2-ig-act" data-g="post:${p.id}">${pic('dh')}<span><strong>${DH}</strong>${c ? `대사 7687 ${e(c[1])}` : '대사 3708'} <small>${ago(p.at, true)}</small></span><img src="${src(p.img)}" alt=""></button>`; }).join(''))}${nav('')}`;
    },
    dms() { return `<header class="ig-toolbar"><span></span><h1>${ME}</h1>${btn('x', 'compose', '새 메시지')}</header><div class="ig-inbox-search">${gl('search')}<span>검색</span></div><div class="ig-inbox-label"><b>메시지</b><button data-g="x">요청</button></div>${body(row('dh', '회원님: ㅇㅋ · 9주', 'dm'))}${nav('dms')}`; },
    dm() {
      const b = (t, me) => `<div class="ig-bubble ${me ? 'mine' : ''}">${t}</div>`;
      return `<header class="ig-toolbar ig-conversation-header">${btn('dms', 'back', '뒤로', 'class="ig-back"')}${pic('dh')}<h1>${DH}</h1>${btn('who:dh', 'more', '대화 정보')}</header>${body(`<div class="ig-conversation-profile">${pic('dh')}<h2>도훈</h2><small>${DH} · Instagram</small></div><p class="s2-ig-time">10월 19일 오후 11:02</p>${b('대사 7688', 1)}${b('대사 7689')}${b('대사 7690')}${b('대사 7691', 1)}${b('대사 7692')}${b('ㅇㅋ', 1)}`, 'ig-message-scroll')}`;
    },
    find() { return `<header class="ig-search-header"><label>${gl('search')}<input placeholder="검색" aria-label="Instagram 검색" autocomplete="off"></label></header>${body(typeof igExplore === 'function' ? igExplore().replace(/data-a="/g, 'data-z="') : '', 's2-ig-find')}${nav('find')}`; },
    reels() { return `${borrow(() => igReels(0))}${nav('reels')}`; },
    add() {
      const l = pickable();
      return `<header class="ig-toolbar">${btn('home', 'close', '닫기', 'class="ig-back"')}<h1>새 게시물</h1><span></span></header>${body(l.length ? `<div class="ig-profile-grid">${l.map((x, i) => `<button data-g="new:${i}" aria-label="사진 ${i + 1}"><img src="${e(x)}" alt="" loading="lazy"></button>`).join('')}</div>` : '<p class="ig-empty">대사 7693</p>')}`;
    },
    new(i) { const x = /^\d+$/.test(i) ? pickable()[+i] : i; return `${bar('대사 7694', 'add')}${body(`<div class="ig-create-preview"><img src="${e(x)}" alt=""></div><div class="s2-ig-new"><textarea rows="3" maxlength="200" placeholder="문구를 입력하세요..." aria-label="게시물 문구"></textarea><button class="ig-primary-button" data-share="${e(x)}">공유</button></div>`)}`; },
  };

  const alive = () => !!api.el.querySelector('.ig-app');

  function draw() {
    clearTimeout(timer);
    const [n, a] = [page.n, page.a], old = api.el.querySelector('.ig-main-scroll'), top = page.keep && old ? old.scrollTop : 0;
    api.el.innerHTML = `<section class="s2-page screen native-app s2-ig" data-app="instagram"><div class="app-page ig-app ${n === 'reels' ? 'ig-reels-app' : ''}">${V[n](a)}</div></section>`;
    const s = api.el.querySelector('.ig-main-scroll'), box = api.el.firstElementChild;
    if (s) { if (n === 'post' && !page.keep) s.querySelector(`[data-p="${a}"]`)?.scrollIntoView(); else if (n === 'dm') s.scrollTop = 1e5; else s.scrollTop = top; }
    page.keep = false;
    box.addEventListener('click', click);
    let last = 0;
    box.querySelectorAll('.ig-post-media').forEach((x) => x.addEventListener('click', () => { const t = Date.now(); if (t - last < 350) like(x.dataset.like, x, true); last = t; }));
    if (n === 'reels') playReels(box);
    const q = box.querySelector('.ig-search-header input');
    if (q) q.oninput = () => { const v = q.value.trim().toLowerCase(); s.innerHTML = !v ? igExplore().replace(/data-a="/g, 'data-z="') : ['dh', 'me'].filter((w) => (nick(w) + full(w)).toLowerCase().includes(v)).map((w) => row(w, full(w))).join('') || '<p class="ig-empty">검색 결과가 없습니다.</p>'; };
  }
  function playReels(box) {
    const o = new IntersectionObserver((l) => l.forEach((x) => { const v = x.target.querySelector('video'); if (!v) return; if (x.isIntersecting) { if (!v.src && v.dataset.videoSrc) v.src = v.dataset.videoSrc; v.muted = true; v.play().catch(() => {}); } else v.pause(); }), { root: box.querySelector('.ig-reel-scroll'), threshold: 0.6 });
    box.querySelectorAll('.ig-reel').forEach((r) => { o.observe(r); const v = r.querySelector('video'); r.querySelector('.ig-video-touch')?.addEventListener('click', () => (v.paused ? v.play().catch(() => {}) : v.pause())); r.querySelector('.ig-reel-sound')?.addEventListener('click', (ev) => { v.muted = !v.muted; ev.currentTarget.classList.toggle('muted', v.muted); }); });
  }
  const go = (n, a) => { page = { n, a }; draw(); };
  function like(id, el, only) {
    const L = st().like, art = el.closest('article'), m = art.querySelector('.ig-post-media');
    if (only) { m.classList.remove('heart-pop'); void m.offsetWidth; m.classList.add('heart-pop'); if (L[id]) return; }
    L[id] = !L[id]; api.save();
    const p = posts().find((x) => x.id === id), b = art.querySelector('.ig-post-actions [data-like]'), n = (p.by === 'me' && !p.fresh ? 1 : 0) + (L[id] ? 1 : 0);
    b.classList.toggle('liked', L[id]); b.setAttribute('aria-pressed', String(L[id])); b.nextElementSibling.textContent = n || '';
  }

  function click(ev) {
    const b = ev.target.closest('[data-g],button[data-like],[data-share],[data-save],[data-z]'); if (!b) return;
    if (b.dataset.z) { if (b.dataset.z === 'ig-open-reel') go('reels'); return; }
    if (b.dataset.save) { const v = st().save = st().save || {}; v[b.dataset.save] = !v[b.dataset.save]; api.save(); b.classList.toggle('saved', v[b.dataset.save]); return; }
    if (b.dataset.like) return like(b.dataset.like, b);
    if (b.dataset.share !== undefined) {
      const m = String(api.S.clock || '').match(/(\d+)월 (\d+)일 (오전|오후) (\d+):(\d+)/) || [0, 12, 24, '오후', 5, 52];
      st().mine.push({ id: 'n' + Date.now(), by: 'me', at: [+m[1], +m[2], (+m[4] % 12) + (m[3] === '오후' ? 12 : 0), +m[5]], img: b.dataset.share, t: api.el.querySelector('textarea').value.trim(), c: [], fresh: 1 }); api.save();
      return go('home');
    }
    const k = b.dataset.g.indexOf(':'), n = k < 0 ? b.dataset.g : b.dataset.g.slice(0, k), a = k < 0 ? undefined : b.dataset.g.slice(k + 1);
    if (n === 'exit') return api.back();
    if (n === 'x') return;
    if (n === 'cm') return comments(a);
    if (n === 'menu') return menu(a);
    if (n === 'st') return story(live(a), a, 0);
    if (n === 'hl') { const h = HL[+a]; return story(h[2].map((i) => ({ ...(POSTS.find((p) => p.img === i) || STORIES.find((s) => s.img === i)), id: 'h' + i, t: '' })), 'me', 0, h[0]); }
    go(n, a);
  }

  function sheet(html, cls = '', shut = () => {}) {
    const box = document.createElement('div');
    box.className = 'overlay ig-overlay s2-ig-ov' + (cls.includes('comments') ? ' ig-comment-overlay' : '');
    box.innerHTML = `<section class="ig-sheet ${cls}"><div class="ig-sheet-handle"></div>${html}</section>`;
    const off = () => { box.remove(); shut(); };
    box.addEventListener('click', (ev) => { if (ev.target === box || ev.target.closest('.ig-sheet-handle,[data-off]')) off(); });
    api.el.firstElementChild.append(box);
    return { box, off };
  }
  function menu(id) {
    const p = posts().find((x) => x.id === id), mine = p.by === 'me' && String(id).startsWith('n');
    const { box, off } = sheet(`<div class="ig-menu-actions"><button data-do="save">${gl('bookmark')}${(st().save || {})[id] ? '저장 취소' : '저장'}</button><button data-do="who">${pic(p.by)}이 계정 정보</button>${mine ? '<button data-do="del" class="s2-red">삭제</button>' : ''}<button data-off>취소</button></div>`);
    box.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-do]'); if (!b) return; ev.stopPropagation(); off();
      if (b.dataset.do === 'who') return go('who', p.by);
      if (b.dataset.do === 'save') { const v = st().save = st().save || {}; v[id] = !v[id]; } else st().mine = st().mine.filter((x) => x.id !== id);
      api.save(); if (b.dataset.do === 'del') go('who', 'me'); else { page.keep = true; draw(); }
    });
  }
  function comments(id) {
    const p = posts().find((x) => x.id === id);
    const rows = () => `<div class="ig-comment-original-caption"><div class="ig-original-author">${pic(p.by)}<b>${nick(p.by)}</b></div><p>${e(p.t || '')}</p><small>${ago(p.at)}</small></div>${cms(p).map(([w, x, mine]) => `<div class="ig-comment-author">${pic(w)}<p><b>${nick(w)}</b><span>${e(x)}</span><small>${mine ? '방금' : ago(p.at, true)}</small></p></div>`).join('')}`;
    const { box } = sheet(`<button class="ig-comments-close" data-off aria-label="댓글 닫기">닫기</button><div class="ig-comments-scroll">${rows()}</div><form class="ig-comment-form">${pic('me')}<div class="ig-comment-composer"><input aria-label="댓글 추가" placeholder="대화에 참여하세요..." maxlength="150" autocomplete="off"><button type="submit" aria-label="댓글 게시">↑</button></div></form>`, 'ig-comments-sheet', () => { page.keep = true; draw(); });
    box.querySelector('form').onsubmit = (ev) => { ev.preventDefault(); const i = box.querySelector('input'), v = i.value.trim(); if (!v) return; (st().c[id] = st().c[id] || []).push(v); api.save(); i.value = ''; const l = box.querySelector('.ig-comments-scroll'); l.innerHTML = rows(); l.scrollTop = l.scrollHeight; };
  }

  const DUR = 5000;
  function story(list, w, i, title) {
    clearTimeout(timer);
    if (i >= list.length) { page.keep = true; return draw(); }
    i = Math.max(0, i);
    const s = list[i], mine = w === 'me', sv = (d, x = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${x}><path d="${d}"/></svg>`;
    if (!title) { st().seen[s.id] = 1; api.save(); }
    const foot = mine ? `<footer class="igs-foot own">${title ? '<span class="igs-act"></span>' : `<button data-seen class="igs-act">${sv('M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z')}<span>활동 1</span></button>`}<button class="igs-ico" aria-label="공유">${sv('M12 3v13M7 8l5-5 5 5M5 15v4h14v-4')}</button></footer>`
      : `<footer class="igs-foot"><div class="igs-input">메시지 보내기...</div><button data-l class="igs-ico${st().like[s.id] ? ' liked' : ''}" aria-label="좋아요"><svg viewBox="0 0 24 24"><path d="M12 20.6s-7.2-4.4-9.2-9C1.4 8.2 3.4 4.8 6.9 4.8c2.1 0 3.5 1.1 4.3 2.4l.8 1.1.8-1.1c.8-1.3 2.2-2.4 4.3-2.4 3.5 0 5.5 3.4 4.1 6.8-2 4.6-9.2 9-9.2 9z"/></svg></button><button class="igs-ico" aria-label="보내기">${sv('M21.5 3 2.5 10.4l7.4 2.9L21.5 3zM9.9 13.3l2.9 7.4L21.5 3')}</button></footer>`;
    api.el.innerHTML = `<section class="s2-page screen native-app s2-ig s2-ig-story" data-app="instagram"><div class="app-page ig-app"><div class="igs-view"><div class="igs-card"><div class="igs-media"><div class="igs-photo"><img src="${src(s.img)}" alt="" draggable="false"></div>${s.t ? `<div class="igs-cap">${e(s.t)}</div>` : ''}</div><div class="igs-bars">${list.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'on' : ''}"><b></b></i>`).join('')}</div>
<header class="igs-head"><button class="igs-pbtn" data-x="who">${pic(w)}</button><div><p><strong>${title || nick(w)}</strong><small>${title ? `${s.at[0]}월 ${s.at[1]}일` : ago(s.at, true)}</small></p></div><button class="igs-hbtn" aria-label="옵션">${sv('M5 9h14M8 15h11')}</button><button class="igs-hbtn" data-x="1" aria-label="닫기">${sv('M5 5l14 14M19 5 5 19')}</button></header></div>${foot}</div></div></section>`;
    const box = api.el.querySelector('.igs-card'), on = api.el.querySelector('.igs-bars i.on b');
    let left = DUR, t0 = Date.now(), d = null;
    const next = () => story(list, w, i + 1, title), run = () => { t0 = Date.now(); clearTimeout(timer); timer = setTimeout(() => alive() && next(), Math.max(200, left)); on.style.animationPlayState = 'running'; }, hold = () => { clearTimeout(timer); left -= Date.now() - t0; on.style.animationPlayState = 'paused'; };
    on.style.animationDuration = DUR + 'ms'; run();
    box.addEventListener('pointerdown', (ev) => { if (ev.target.closest('button')) return; d = { x: ev.clientX, y: ev.clientY, t: Date.now() }; hold(); });
    const up = (ev) => { if (!d) return; const g = d; d = null; if (ev.clientY - g.y > 70) return story(list, w, 1e9, title); if (Date.now() - g.t > 260) return run(); const r = box.getBoundingClientRect(); ev.clientX - r.left < r.width * .3 ? story(list, w, i - 1, title) : next(); };
    box.addEventListener('pointerup', up); box.addEventListener('pointercancel', () => { d = null; run(); });
    box.querySelectorAll('[data-x]').forEach((b) => { b.onclick = () => { clearTimeout(timer); b.dataset.x === 'who' ? go('who', w) : story(list, w, 1e9, title); }; });
    const l = api.el.querySelector('[data-l]'); if (l) l.onclick = () => { st().like[s.id] = !st().like[s.id]; api.save(); l.classList.toggle('liked'); };
    const r = api.el.querySelector('[data-seen]');
    if (r) r.onclick = () => { hold(); sheet(`<header><h2>조회한 사람 1명</h2></header><div class="ig-account-row">${pic('dh')}<span><strong>${DH}</strong><small>도훈</small></span></div>`, '', run); };
  }

  const stop = () => clearTimeout(timer);
  window.S3Bigye = {

    render(a, fresh) { api = a; if (fresh || !page) page = a.start || { n: 'home' }; else if (a.el.querySelector('.ig-app')) { if (a.el.querySelector('.igs-view,.s2-ig-ov,textarea,.ig-reel,input')) return; page.keep = true; } draw(); },
    stop,

    roll: () => ROLL,

    badge(S) { api = api || { S, esc: String }; const keep = api.S; api.S = S; const n = live('dh').filter((s) => !st().seen[s.id]).length; api.S = keep; return n; },
  };
})();
