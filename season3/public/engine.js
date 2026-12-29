

(() => {
  'use strict';

  const E = (window.S3Engine = { running: false });
  /** 세컨폰을 덮을 때: 인스타그램·제어 센터는 접어 둔다(그 틀이 남아 있으면 메인폰 상태 막대 색이 바뀐다) */
  E.hide = () => { if (!ui.views) return; if (!ui.cc.hidden) closeCC(); if (view.name === 'bigye') go('home'); };
  const SAVE = 's3.save';
  const META = 's3.meta';
  const HOLD = 's3.hold'; // 엔딩을 다시 보는 동안 맡아 둔 하던 이야기(E.again)
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

  let story, base, ctx, root, S, meta, gen = 0;  
  const ui = {};
  let view = { name: 'home', tid: null };
  let pendingAsk = null; // { tid, beat, resolve }

  /* ── 상태 ───────────────────────────────────────── */
  

   
  const gaidenOpen = () => !!(base.gaiden && (!base.gaiden.draft || ctx.dev) && meta.hidden.includes(base.gaiden.unlock));
  const flipLog = (lines) => lines.map((x) => (typeof x === 'string' && /^[<>] /.test(x) ? (x[0] === '<' ? '>' : '<') + x.slice(1) : x));
  function useGaiden() {
    const g = base.gaiden;
    story = { ...base, threads: { ...base.threads, ...g.threads }, phones: { second: [] }, past: { dj: g.past, jd: flipLog(g.past) },
      chapters: g.chapters, endings: [{ id: 'gaiden', title: g.title, when: () => true, last: [] }], mirror: g.mirror || {}, isGaiden: true };
  }
  function setPov(pov) {
    S.pov = pov;
    story.phones = { second: base.gaiden.phones[pov] || [] };
    updateBar();
  }

  function fresh() {
    const threads = {};
    for (const [tid, lines] of Object.entries(story.past || {})) {
      threads[tid] = window.S3Script.parseLog(lines, q).map((l) => ({ f: l.f, t: F(l.f === 'sys' ? l.date : l.t), at: l.f === 'sys' ? '' : l.at }));
    }
    return {
      v: story.version || 1,
      ch: 0, i: 0, carded: false, teaser: false,
      clock: '', phone: 'second',
      vars: { ...story.vars },
      clues: [], flags: [], lies: [],
      threads, unread: {}, x: [], photos: [], notes: '',
      nowPlaying: null, profiles: {},
      ended: null,
      ...(story.isGaiden ? { mode: 'g', teaser: true, ...lastRun() } : {}),
    };
  }
   
  const lastRun = () => { const r = meta.lastRun || {}; return { vars: { ...story.vars, ...(r.vars || {}) }, clues: [...(r.clues || [])], flags: [...(r.flags || [])] }; };
  /** 메인폰(카톡)에 미리 넣어 둘 예전 대화 */
  const pastMain = () => Object.fromEntries(Object.entries(story.past || {})
    .filter(([tid]) => (story.threads[tid] || {}).phone === 'main')
    .map(([tid, lines]) => [tid, window.S3Script.parseLog(lines, q).filter((l) => l.f !== 'sys').map((l) => ({ ...l, t: F(l.t) }))]));
  // (2026-12-25) 휴대폰 저장 공간이 꽉 차면 여기서 오류가 나 이야기가 그 자리에서 멈췄다(검은 화면) → 자리를 만들어 다시 저장하고, 그래도 안 되면 저장 없이 이어 간다
  const put = (k, v) => { for (;;) { try { localStorage.setItem(k, v); return; } catch { if (!window.S3X?.room?.()) return; } } };
  const save = () => put(SAVE, JSON.stringify(S));
  // 대사 속 {이름}·{이름아} → 가입 때 적은 이름(메인폰 state.name)
  const myName = () => { try { return (typeof state !== 'undefined' && state && state.name) || ''; } catch { return ''; } };
  const F = (t) => (window.S3Script ? window.S3Script.fill(t, myName()) : t);
  const saveMeta = () => put(META, JSON.stringify(meta));

  /* 대화 속 붙임(s3-attach.js): [사진:…]·[위치]·[메모] 를 그림·카드로 바꾼다. t 에는 목록·배너에 보일 글이 남는다 */
  function photoSrc(a) {
    const shot = a.id[0] === '@' && S.photos.find((p) => p.id === a.id.slice(1));
    if (shot) return IMG(shot.sent || shot.img);
    if (a.id === '@fake' && S.fake) return window.S3Attach.capture(S.fake);
    if (a.id.startsWith('@log:')) {
      const b = ((base.endings.find((e) => e.id === a.id.slice(5)) || {}).last || []).find((x) => x.log);
      if (b) return window.S3Attach.capture({ name: b.log.title, dark: true, lines: window.S3Script.parseLog(b.log.lines, q).filter((l) => l.f !== 'sys').map((l) => ({ me: l.f === 'me', t: F(l.t) })) });
    }
    return (base.art || []).includes(a.id) ? IMG(a.id) : window.S3Attach.placeholder(a.label);
  }
  function attach(msg) {
    const a = window.S3Attach && window.S3Attach.parse(msg.t);
    if (!a) return msg;
    if (a.kind === 'photo') return { ...msg, t: '사진을 보냈습니다.', img: photoSrc(a), cap: a.label };
    if (a.kind === 'place') return { ...msg, t: '위치: ' + a.label, place: a.label };
    return { ...msg, t: '메모를 보냈습니다.', memo: true };
  }

  // 조건 함수에 넘기는 읽기 도구
  const q = {
    get v() { return S.vars; },
    has: (c) => S.clues.includes(c),
    flag: (f) => S.flags.includes(f),
    count: (list) => list.filter((c) => S.clues.includes(c)).length,
    seen: (h) => meta.hidden.includes(h),
    app: (id) => !!(window.S3Apps && window.S3Apps.has(id)), // 메인폰 앱스토어에서 받아 둔 앱
    get meta() { return meta; },
  };

  function applyFx(fx) {
    if (!fx) return;
    if (fx.add) for (const [k, v] of Object.entries(fx.add)) S.vars[k] = (S.vars[k] || 0) + v;
    if (fx.set) Object.assign(S.vars, fx.set);
    for (const c of [].concat(fx.clue || [])) if (!S.clues.includes(c)) S.clues.push(c);
    for (const f of [].concat(fx.flag || [])) if (!S.flags.includes(f)) S.flags.push(f);
    for (const f of [].concat(fx.unflag || [])) { const i = S.flags.indexOf(f); if (i >= 0) S.flags.splice(i, 1); } // 약속을 취소하는 것처럼 되돌릴 때
    if (fx.lie) S.lies.push({ ...fx.lie, at: S.clock });
    if (ctx.dev) console.debug('[fx]', fx, JSON.stringify(S.vars));
  }
  const giveClue = (c) => { if (c && !S.clues.includes(c)) { S.clues.push(c); save(); if (ctx.dev) console.debug('[clue]', c); } };

  /* ── 화면 골격 ─────────────────────────────────────
     모양은 전부 s3-second.js(메인폰과 같은 화면 조각). 여기서는 무엇을 보여 줄지와 누르면 무엇이 되는지만 정한다. */
  const U = window.S3Second;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  function shell() {
    root.innerHTML = U.shell();
    const $ = (s) => root.querySelector(s);
    Object.assign(ui, { ph: $('.ph'), time: $('.sb-time'), views: $('.views'), banner: $('.banner'), cc: $('.cc'), ov: $('.ov') });
    ui.ghost = document.createElement('div'); ui.ghost.className = 's2-ghost'; ui.views.before(ui.ghost);
    $('.status').onclick = toggleCC;
    $('.to-main').onclick = () => (ctx.leave || ctx.close)();
    ui.views.addEventListener('click', onTap);
    gestures(ui.ph);
    updateBar();
  }

  function updateBar() { ui.time.textContent = U.when(S.clock).t; }

  

  let marks = null;
  const nextMark = (c) => {
    const K = window.S3Clock, a = K.parse(c);
    if (!marks) {
      const seen = new Set(), all = new Set();
      (function walk(o) {
        if (!o || typeof o !== 'object' || seen.has(o)) return;
        seen.add(o);
        if (typeof o.clock === 'string') all.add(K.parse(o.clock));
        for (const v of Object.values(o)) walk(v);
      })([base.chapters, base.endings]);
      marks = [...all].filter((x) => x != null).sort((x, y) => x - y);
    }
    return marks.find((x) => x > a);
  };
  function setClock(c) {
    S.clock = c;
    if (window.S3Clock && S.mode !== 'g') window.S3Clock.set(c, nextMark(c));
    updateBar();
  }
  setInterval(() => {
    if (!E.running || !S || !S.clock || S.ended || S.mode === 'g' || !window.S3Clock) return;
    const t = window.S3Clock.text();
    if (t !== S.clock) { S.clock = t; updateBar(); }
  }, 1000);

  /** 홈 바: 쓸어 올리거나 톡 누르면 홈, 홈에서 한 번 더면 메인폰으로 */
  function goHome() {
    if (!ui.cc.hidden) { closeCC(); return; }
    view.name === 'home' ? (ctx.leave || ctx.close)() : go('home', null, 'close');
  }
  function goBack() {
    const b = ui.views.querySelector('[data-s="back"],.ig-back');
    if (b) b.click();
  }
  function gestures(ph) {
    let d = null, eat = 0;
    ph.addEventListener('pointerdown', (e) => {
      const r = ph.getBoundingClientRect(), k = r.width / ph.offsetWidth || 1;
      d = { x: e.clientX, y: e.clientY, l: (e.clientX - r.left) / k, b: (r.bottom - e.clientY) / k, t: (e.clientY - r.top) / k };
    });
    ph.addEventListener('pointerup', (e) => {
      if (!d) return;
      const g = d, dx = e.clientX - g.x, dy = e.clientY - g.y; d = null;
      if (!ui.ov.hidden) return;
      if (g.b < 44 && dy < -36) { eat = Date.now(); goHome(); }
      else if (g.t < 60 && dy > 50 && ui.cc.hidden) { eat = Date.now(); toggleCC(); }
      else if (g.l < 26 && dx > 64 && Math.abs(dy) < 80) { eat = Date.now(); goBack(); }
    });
    ph.addEventListener('pointercancel', () => { d = null; });
    root.querySelector('.home-bar').onclick = () => { if (Date.now() - eat > 400) goHome(); };
    ph.addEventListener('click', (e) => { if (Date.now() - eat < 400) { e.stopPropagation(); e.preventDefault(); } }, true); // 쓸어 넘긴 손가락이 버튼까지 누르지 않게
  }

  /* 화면이 바뀌는 움직임. 이전 화면은 잠깐 뒤(또는 앞)에 남아 있다가 사라진다.
     open/close = 앱 아이콘에서 커지고 작아짐, push/pop = 두 화면이 나란히 옆으로 밀림(시즌2와 같게, 덮지 않는다) */
  let lastIcon = null;
  function move(dir) {
    const old = ui.views.firstElementChild;
    if (!dir || dir === 'none' || !old || calm()) return () => {};
    const tops = [...old.querySelectorAll('.content')].map((x) => [x, x.scrollTop]);
    ui.ghost.replaceChildren(old);
    tops.forEach(([x, t]) => { x.scrollTop = t; });
    ui.ghost.classList.toggle('up', dir === 'pop' || dir === 'close');
    return () => {
      const now = ui.views.firstElementChild, ease = 'cubic-bezier(.22,.8,.24,1)';
      if (!now) return;
      const at = lastIcon ? `${lastIcon.x}px ${lastIcon.y}px` : '50% 88%';
      const run = (el, frames, ms) => { el.style.transformOrigin = at; return el.animate(frames, { duration: ms, easing: ease, fill: 'both' }); };
      let a;
      if (dir === 'push') { a = run(now, [{ transform: 'translateX(100%)' }, { transform: 'none' }], 340); run(old, [{ transform: 'none' }, { transform: 'translateX(-100%)' }], 340); }
      else if (dir === 'pop') { a = run(old, [{ transform: 'none' }, { transform: 'translateX(100%)' }], 320); run(now, [{ transform: 'translateX(-100%)' }, { transform: 'none' }], 320).onfinish = (e) => e.target.cancel(); }
      else if (dir === 'open') a = run(now, [{ transform: 'scale(.16)', opacity: 0, borderRadius: '90px' }, { opacity: 1, offset: 0.35 }, { transform: 'none', opacity: 1, borderRadius: '0px' }], 360);
      else { a = run(old, [{ transform: 'none', opacity: 1, borderRadius: '0px' }, { opacity: 1, offset: 0.6 }, { transform: 'scale(.16)', opacity: 0, borderRadius: '90px' }], 320); }
      const end = () => { if (ui.ghost.firstElementChild === old) ui.ghost.replaceChildren(); a.cancel(); };
      a.onfinish = end; setTimeout(end, 500);
    };
  }

  function go(name, tid = null, dir = 'none') {
    keepNote();
    if (view.name === 'bigye' && name !== 'bigye' && window.S3Bigye) window.S3Bigye.stop();
    view = { name, tid };
    if (name === 'thread' && tid) { S.unread[tid] = 0; save(); }
    const fin = move(dir);
    render();
    fin();
  }

  const PAGES = { home: () => renderHome(), list: () => renderList(), thread: () => renderThread(view.tid), photos: () => renderPhotos(), photo: () => renderPhoto(), notes: () => renderNotes(), note: () => renderNote(), bigye: () => renderBigye(true) };
  const render = () => (PAGES[view.name] || PAGES.home)();

  /* 화면 안의 단추: data-s = 할 일 */
  const TAPS = {
    back: () => (view.name === 'thread' ? go(threadApp() ? 'list' : 'home', threadApp(), 'pop') : view.name === 'photo' ? go('photos', null, 'pop') : view.name === 'note' ? go('notes', null, 'pop') : go('home', null, 'close')),
    who: () => showProfile(view.tid),
    wphoto: () => { go('photo', Math.max(0, photoItems().findIndex((p) => p.src.includes('u-two'))), 'open'); },
    wnote: () => { const n = noteList()[0]; go('note', n && n.id, 'open'); },
    'tab:lib': () => { photoTab = 'lib'; renderPhotos(); }, 'tab:alb': () => { photoTab = 'alb'; renderPhotos(); },
    newnote: () => { const n = { id: 'u' + Date.now(), at: S.clock || '12월 24일 오후 5:52', text: '' }; noteList().unshift(n); save(); go('note', n.id, 'push'); const el = ui.views.querySelector('.ni-ed'); if (el) el.focus(); },
    delnote: () => askSheet('이 메모를 삭제하시겠습니까?', [['메모 삭제', 'red']]).then((v) => { if (v !== '0') return; S.notes = noteList().filter((n) => n.id !== view.tid); view.gone = true; save(); go('notes', null, 'pop'); }),
    check: () => { const ed = ui.views.querySelector('.ni-ed'), last = ed.lastElementChild; const h = '<div class="ni-todo"><span class="ni-cb" contenteditable="false"></span>&#8203;</div>'; last && !last.textContent.trim() && last.tagName !== 'H1' ? (last.outerHTML = h) : ed.insertAdjacentHTML('beforeend', h); keepNote(true); },
    share: () => sharePhoto(), fav: () => favPhoto(), info: () => ui.views.querySelector('.s2-page').classList.toggle('s2-showinfo'), del: () => delPhoto(), edit: () => { const p = photoItems()[view.tid]; if (p && p.sp) editPhoto(p.sp); },
  };
  function onTap(e) {
    const b = e.target.closest('[data-s]');
    if (b && !b.disabled && TAPS[b.dataset.s]) TAPS[b.dataset.s](b);
  }
  const askSheet = (title, acts) => overlay(`<div class="s2-act"><div><p>${esc(title)}</p>${acts.map(([t, c], i) => `<button data-v="${i}" class="${c || ''}">${esc(t)}</button>`).join('')}</div><button data-close>취소</button></div>`, { cls: 'actov' });

   
  function renderBigye(first, start) {
    window.S3Bigye.render({ el: ui.views, S, save, esc, name: myName(), back: () => go('home', null, 'close'), img: (im) => (/^(data:|\/|assets)/.test(im) ? im : IMG(im)), start }, first);
  }
  const secondApps = () => (window.S3Bigye && S.mode !== 'g' ? [...story.phones.second, { label: '인스타그램', view: 'bigye' }] : story.phones.second);
  const appOf = (label) => secondApps().find((a) => a.label === label);
  /** 지금 대화방이 들어 있는 앱. 대화가 하나뿐이어도 뒤로 가면 메시지 목록이 있다 */
  const threadApp = () => (secondApps().find((a) => (a.threads || []).includes(view.tid)) || {}).label;

  function renderHome() {
    const apps = secondApps().map((a) => {
      const ids = a.threads || [];
      const n = ids.reduce((s, t) => s + (S.unread[t] || 0), 0) + (a.view === 'bigye' ? window.S3Bigye.badge(S) : 0);
      return { label: a.label, n: n || (pendingAsk && ids.includes(pendingAsk.tid) ? 1 : 0) };
    });
    let extras = null;
    if (appOf('인스타그램')) {  
      const n = noteList()[0], l = (n ? n.text : '').split('\n').filter(Boolean);
      extras = { photo: { src: `${S3_BASE}/assets/story3/u-two.webp`, cap: '2030년 12월' }, note: { title: l[0] || '메모', sub: l.slice(1, 4).join('\n').replace(/[☐☑] /g, '') } };
    }
    ui.views.innerHTML = U.home({ apps, clock: S.clock, extras });
    ui.views.querySelectorAll('.app').forEach((b) => (b.onclick = () => {
      const r = b.getBoundingClientRect(), p = ui.ph.getBoundingClientRect(), k = p.width / ui.ph.offsetWidth || 1;
      lastIcon = { x: (r.left + r.width / 2 - p.left) / k, y: (r.top + r.height / 2 - p.top) / k };
      openApp(secondApps()[+b.dataset.i]);
    }));
  }

  function openApp(a) {
    if (a.view) return go(a.view, null, 'open');
    const live = liveThreads(a);
    live.length === 1 ? go('thread', live[0], 'open') : go('list', a.label, 'open');
  }
  const liveThreads = (a) => a.threads.filter((t, i) => !i || (S.threads[t] || []).length || (pendingAsk && pendingAsk.tid === t));

  // 대화 목록
  function renderList() {
    const a = appOf(view.tid) || secondApps()[0];
    const today = U.when(S.clock);
    const rows = liveThreads(a).map((t) => {
      const log = S.threads[t] || [], i = log.findLastIndex((m) => m.f !== 'sys'), last = log[i];
      const day = last && (last.d || (log.slice(0, i).reverse().find((m) => m.f === 'sys') || {}).t);
      const w = day ? U.when(day) : null;
      return { id: t, name: F(story.threads[t].name), last: last ? last.t : '', at: !last ? '' : w && (w.m !== today.m || w.d !== today.d) ? `${w.m}. ${w.d}.` : last.at || '', n: (S.unread[t] || 0) + (pendingAsk && pendingAsk.tid === t ? 1 : 0) };
    });
    ui.views.innerHTML = U.list({ label: a.label, rows });
    ui.views.querySelectorAll('.row').forEach((r) => (r.onclick = () => go('thread', r.dataset.t, 'push')));
    const q0 = ui.views.querySelector('[data-q]');
    q0.oninput = () => ui.views.querySelectorAll('.row').forEach((r) => { r.hidden = !(r.textContent.includes(q0.value.trim()) || (S.threads[r.dataset.t] || []).some((m) => m.t.includes(q0.value.trim()))); });
  }

  function renderThread(tid) {
    const th = story.threads[tid];
    ui.views.innerHTML = U.thread({ name: F(th.name), kakao: th.style === 'kakao', log: logHTML(S.threads[tid] || []) });
    const logEl = ui.views.querySelector('.log');
    wireLog(logEl);
    drawChoices(tid);
    if (typing === tid) logEl.insertAdjacentHTML('beforeend', TYPING);
    logEl.scrollTop = logEl.scrollHeight;
  }

  /** 말풍선 누르기(시각·단서·사진·메모)와, 왼쪽으로 끌면 시각이 다 보이는 것 */
  function wireLog(logEl) {
    logEl.addEventListener('click', (e) => {
      const b = e.target.closest('.b');
      if (b) { b.classList.toggle('peeked'); if (b.dataset.c) giveClue(b.dataset.c); }
      const pic = e.target.closest('.att-img');
      if (pic) { const v = document.createElement('div'); v.className = 's2-full'; v.innerHTML = `<img src="${esc(pic.getAttribute('src'))}" alt="">`; v.onclick = () => v.remove(); ui.ph.append(v); return; }
      if (!ui.ov.hidden) return;
      const memo = e.target.closest('.att-card.memo') && base.endings.flatMap((x) => x.last || []).find((x) => x.note);
      if (memo) notePad(memo.note);
    });
    let x0 = null, y0 = 0;
    logEl.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; });
    logEl.addEventListener('pointermove', (e) => { if (x0 != null) logEl.classList.toggle('times', x0 - e.clientX > 24 && Math.abs(e.clientY - y0) < 40); });
    for (const k of ['pointerup', 'pointercancel', 'pointerleave']) logEl.addEventListener(k, () => { x0 = null; logEl.classList.remove('times'); });
  }

  // 붙임 말풍선: 사진은 누르면 크게, 메모는 누르면 열린다
  const attHTML = (m) => (m.img ? `<img class="att-img" src="${esc(m.img)}" alt="${esc(m.cap || '사진')}">`
    : m.place ? `<span class="att-card"><i class="att-map"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.6 7-12a7 7 0 0 0-14 0c0 5.4 7 12 7 12Z" fill="#ff453a"/><circle cx="12" cy="10" r="2.6" fill="#fff"/></svg></i><b>${esc(m.place)}</b></span>`
    : m.memo ? `<span class="att-card memo">${U.app('메모')}<b>제목 없음</b></span>` : '');
  /** 메모 한 장: 메모 앱의 편집 화면 그대로(읽기만) */
  const notePad = (n) => overlay(U.note({ date: F(n.sub || ''), text: `${F(n.title)}\n\n${F(n.text)}` }, '<button class="s2-done" data-close>완료</button>'), { cls: 'black pageov' });

  // m.c = 이 말풍선을 눌러 봐야 얻는 단서
  const bubble = (m) => `<p class="sms2-bubble b ${m.f === 'me' ? 'me' : 'them'}${m.img || m.place || m.memo ? ' att' : ''}"${m.c ? ` data-c="${esc(m.c)}"` : ''}>${m.from ? `<small class="from">${esc(m.from)}</small>` : ''}${attHTML(m) || esc(m.t)}<time>${esc(m.at || '')}</time>${m.r ? `<span class="rx">${esc(m.r)}</span>` : ''}</p>`;
  const TYPING = '<p class="sms2-bubble b them s2-typing" aria-label="입력 중"><i></i><i></i><i></i></p>';
  /* 메시지 앱처럼 말풍선 사이에 날짜·시각을 넣는다: 날짜가 바뀌거나 10분 넘게 비었을 때 */
  const mins = (at) => { const x = String(at || '').match(/(오[전후])\s*(\d+):(\d+)/); return x ? ((+x[2] % 12) + (x[1] === '오후' ? 12 : 0)) * 60 + +x[3] : null; };
  const stamp = (d, at) => { const w = U.when(d), n = U.when(S.clock); return `<p class="sms2-time" data-d="${esc(d || '')}" data-at="${esc(at || '')}">${d ? `<b>${w.m === n.m && w.d === n.d ? '오늘' : `${w.m}월 ${w.d}일 ${w.w}요일`}</b> ` : ''}${esc(at || '')}</p>`; };
  const gap = (a, b) => { const x = mins(a), y = mins(b); return x == null || y == null ? a !== b : y - x >= 10 || y < x; };
  function logHTML(log) {
    let d = '', at = null, out = '';
    for (const m of log) {
      if (m.f === 'sys') { if (/^\d+월 \d+일/.test(m.t)) { d = m.t; at = null; } else out += `<p class="sms2-time">${esc(m.t)}</p>`; continue; }
      const day = m.d || d;
      if (at === null || (m.d && m.d !== d) || gap(at, m.at)) out += stamp(day, m.at);
      d = day; at = m.at; out += bubble(m);
    }
    return out;
  }
  /** 보고 있는 대화방에 한 줄 더 */
  function addBubble(msg) {
    const log = ui.views.querySelector('.log');
    if (!log) return;
    log.querySelectorAll('.s2-typing').forEach((x) => x.remove());
    if (msg.f === 'sys') log.insertAdjacentHTML('beforeend', /^\d+월 \d+일/.test(msg.t) ? '' : `<p class="sms2-time">${esc(msg.t)}</p>`);
    else {
      const t = [...log.querySelectorAll('.b time')].pop(), s = [...log.querySelectorAll('.sms2-time[data-d]')].pop();
      if (!t || !s || U.when(s.dataset.d).d !== U.when(msg.d).d || gap(t.textContent, msg.at)) log.insertAdjacentHTML('beforeend', stamp(msg.d, msg.at));
      log.insertAdjacentHTML('beforeend', bubble(msg));
      log.lastElementChild.classList.add('pop');
    }
    log.scrollTop = log.scrollHeight;
  }
  // 상대가 쓰는 중(말풍선 안 점 세 개)
  let typing = null;
  function setTyping(tid) {
    typing = tid;
    const log = view.name === 'thread' && ui.views.querySelector('.log');
    if (!log) return;
    log.querySelectorAll('.s2-typing').forEach((x) => x.remove());
    if (tid && view.tid === tid) { log.insertAdjacentHTML('beforeend', TYPING); log.scrollTop = log.scrollHeight; }
  }

  function drawChoices(tid) {
    if (view.name !== 'thread' || view.tid !== tid) return;
    const box = ui.views.querySelector('.compose'), log = ui.views.querySelector('.log'), foot = ui.views.querySelector('.s2-foot');
    if (!box) return;
    const fit = () => { log.style.paddingBottom = foot.offsetHeight + 30 + 'px'; log.scrollTop = log.scrollHeight; }; // 선택지만큼 대화 칸을 밀어 올린다(방금 온 말이 가려지지 않게)
    // 화면 높이가 나중에 바뀌어도(안드로이드 아래 버튼 줄·키보드, 늦게 온 글꼴) 다시 맞춘다. 지난 대화를 보려고 올려 둔 때는 그대로 둔다
    if (!log._fit) {
      let end = true;
      log.addEventListener('scroll', () => { end = log.scrollHeight - log.scrollTop - log.clientHeight < 60; }, { passive: true });
      log._fit = () => { if (!log.isConnected || !foot.offsetHeight) return; const keep = end; log.style.paddingBottom = foot.offsetHeight + 30 + 'px'; if (keep) { log.scrollTop = log.scrollHeight; end = true; } };
      if (window.ResizeObserver) { const ro = new ResizeObserver(() => (log.isConnected ? log._fit() : ro.disconnect())); ro.observe(log, { box: 'border-box' }); ro.observe(foot, { box: 'border-box' }); }
      document.fonts?.ready.then(log._fit);
    }
    if (!pendingAsk || pendingAsk.tid !== tid) { box.innerHTML = ''; fit(); return; }
    const opts = visibleOptions(pendingAsk.beat);
    box.innerHTML = opts.map((o, i) => `<button data-i="${i}">${esc(F(o.text))}</button>`).join('');
    fit();
    box.querySelectorAll('button').forEach((b) => (b.onclick = async () => {
      const p = pendingAsk, o = opts[+b.dataset.i];
      if (!p) return;
      pendingAsk = null;
      box.innerHTML = ''; fit();
      const say = F(o.say || o.text);
      if (!o.silent && !/^\[/.test(say)) await typeOut(ui.views.querySelector('.s2-typed'), window.S3Tr ? S3Tr.t(say) : say);
      p.resolve(o);
    }));
  }
  /** 고른 말이 입력칸에 써진 다음 보내진다(메인폰 카톡과 같게) */
  async function typeOut(el, text) {
    if (!el) return;
    const f = el.closest('.sms2-field'), n = Math.min(text.length, 18), step = Math.min(34, 520 / n);
    f.classList.add('on');
    for (let i = 1; i <= n; i++) { el.textContent = text.slice(0, Math.ceil(text.length * i / n)); await sleep(step); }
    await sleep(120);
    el.textContent = ''; f.classList.remove('on');
  }

  const visibleOptions = (beat) => beat.options.filter((o) => !o.if || o.if(q));

  // 연출 이미지: public/s3img/<id>.webp (art/PROMPTS.md). 없으면 글만 보인다
  const IMG = (id) => `${S3_BASE}/s3img/${encodeURIComponent(id)}.webp`;
  const imgTag = (id, cls) => id ? `<img class="${cls}" src="${/^(\/|data:)/.test(id) ? esc(id) : IMG(id)}" alt="" onerror="this.remove()">` : '';

  // 배경 그림. 같은 배경이 이어질 때는 다시 나타나는 움직임을 주지 않는다
  let lastBg = null;
  const bgTag = (id) => { const still = id && id === lastBg; lastBg = id || null; return id ? `<div class="nbg${still ? ' still' : ''}" style="background-image:url('${IMG(id)}')"></div>` : ''; };
  // 마주 앉은 대화 한 장면: 배경 + 말하는 사람 + 말(+ 고를 것)
  const scene = (c, text, extra = '') => `${bgTag(c.bg)}<div class="talk"><small>${esc(c.who)}</small>${(c.prev || []).map((t) => `<p class="was">${esc(F(t))}</p>`).join('')}${text ? `<p>${esc(text)}</p>` : ''}${extra}</div>`;

  // 메인폰 X 앱에도 같은 글을 넣는다(s3-x.js)
  const syncX = () => { if (window.S3X) window.S3X.sync(S.x.map((p) => ({ ...p, src: p.img ? (/^(\/|data:)/.test(p.img) ? p.img : IMG(p.img)) : '' })), S.clock); };

  /* ── 사진: 이 휴대폰으로 찍은 사진(s3-bigye.js ROLL) + 이야기에서 찍은 사진 ── */
  let photoTab = 'lib';
  const srcOf = (im) => (/^(\/|data:|assets)/.test(im) ? im : IMG(im));
  function photoItems() {
    const roll = window.S3Bigye && appOf('인스타그램') ? window.S3Bigye.roll() : [], hid = S.hid || [];
    const mine = roll.filter((p) => !hid.includes(p.src)).map((p) => ({ ...p, date: `2030년 ${p.at[0]}월 ${p.at[1]}일`, time: `${p.at[2] < 12 ? '오전' : '오후'} ${p.at[2] % 12 || 12}:${String(p.at[3]).padStart(2, '0')}`, k: p.at[0] * 1e6 + p.at[1] * 1e4 + p.at[2] * 100 + p.at[3], mon: `${p.at[0]}월` }));
    const st = S.photos.filter((p) => p.img).map((p) => { const w = U.when(p.clock || p.label); return { src: srcOf(p.img), sp: p, date: `2030년 ${w.m}월 ${w.d}일`, time: w.at, k: w.m * 1e6 + w.d * 1e4 + (mins(w.at) != null ? Math.floor(mins(w.at) / 60) * 100 + mins(w.at) % 60 : 0), mon: `${w.m}월` }; });
    return [...mine, ...st].sort((a, b) => a.k - b.k).filter((p) => p.k <= nowKey()).map((p, i) => ({ ...p, no: 3100 + i * 7 }));
  }
  const nowKey = () => { const w = U.when(S.clock); return w.m * 1e6 + w.d * 1e4 + 9999; };

  function renderPhotos() {
    const items = photoItems(), fav = S.favs || [], old = ui.views.querySelector('.detail-photo-library'), top = old ? old.scrollTop : -1;
    const mons = [...new Set(items.map((p) => p.mon))].reverse(), of = (f) => items.map((p, i) => [p, i]).filter(([p]) => f(p));
    const album = (t, l) => { const c = l[l.length - 1]; return { t, n: l.length, src: c && c[0].src, i: c && c[1] }; };
    ui.views.innerHTML = U.photos({ items, tab: photoTab, albums: {
      memories: mons.slice(0, 3).map((m) => { const l = of((p) => p.mon === m), c = l[Math.floor(l.length / 2)]; return { i: c[1], src: c[0].src, t: '2030년 ' + m }; }),
      list: [album('최근 항목', of(() => true)), album('즐겨찾기', of((p) => fav.includes(p.src))), ...mons.map((m) => album(m, of((p) => p.mon === m)))],
    } });
    const box = ui.views.querySelector('.content');
    if (photoTab === 'lib') box.scrollTop = top >= 0 ? top : box.scrollHeight; // 사진 앱처럼 최근(맨 아래)부터
    ui.views.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => go('photo', +b.dataset.i, 'push')));
  }

  function renderPhoto() {
    const items = photoItems();
    if (!items.length) return go('photos');
    view.tid = Math.min(Math.max(0, view.tid || 0), items.length - 1);
    const p = items[view.tid];
    ui.views.innerHTML = U.photo({ p, fav: (S.favs || []).includes(p.src), edit: p.sp && p.sp.erase, del: !p.sp });
    ui.views.querySelector('.photo-actions').insertAdjacentHTML('beforebegin', U.info(p));
    swipePhotos(ui.views.querySelector('.photo-stage'), items);
  }
  /* 넘기기: 메인폰 사진 앱과 같은 방향·속도. 사진만 움직이고 위아래 막대는 그대로 있다 */
  function swipePhotos(st, items) {
    const E3 = 'transform .3s cubic-bezier(.2,.8,.2,1)', el = () => st.querySelector('.photo-fill:not(.out)');
    let d = null;
    st.addEventListener('pointerdown', (e) => { d = e.isPrimary ? { x: e.clientX, y: e.clientY, dx: 0, h: null, id: e.pointerId } : null; });
    st.addEventListener('pointermove', (e) => {
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (d.h === null && Math.hypot(dx, dy) > 8) { d.h = Math.abs(dx) > Math.abs(dy); if (d.h) try { st.setPointerCapture(e.pointerId); } catch { /* 이미 뗌 */ } }
      if (d.h) { const i = view.tid; d.dx = (dx < 0 && i === items.length - 1) || (dx > 0 && i === 0) ? dx / 3 : dx; el().style.transition = 'none'; el().style.transform = `translate3d(${d.dx}px,0,0)`; }
    });
    const up = () => {
      const g = d; d = null; if (!g || !g.h) return;
      const n = view.tid + (g.dx < 0 ? 1 : -1), a = el();
      if (Math.abs(g.dx) < 40 || !items[n]) { a.style.transition = E3; a.style.transform = ''; return; }
      const w = st.clientWidth, dir = g.dx < 0 ? 1 : -1, b = a.cloneNode(true), p = items[n];
      b.querySelector('img').src = p.src; b.style.transition = 'none'; b.style.transform = `translate3d(${dir * w + g.dx}px,0,0)`;
      a.classList.add('out'); st.append(b); view.tid = n;
      const page = ui.views.querySelector('.photo-view'), next = document.createElement('div');
      next.innerHTML = U.photo({ p, fav: (S.favs || []).includes(p.src), edit: p.sp && p.sp.erase, del: !p.sp });
      page.querySelector('.toolbar').innerHTML = next.querySelector('.toolbar').innerHTML;
      page.querySelector('.photo-actions').innerHTML = next.querySelector('.photo-actions').innerHTML;
      page.querySelector('.s2-info').outerHTML = U.info(p);
      requestAnimationFrame(() => requestAnimationFrame(() => { a.style.transition = b.style.transition = E3; a.style.transform = `translate3d(${-dir * w}px,0,0)`; b.style.transform = ''; }));
      setTimeout(() => a.remove(), 340);
    };
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
    for (const k of [view.tid - 1, view.tid + 1, view.tid + 2]) if (items[k]) { const im = new Image(); im.src = items[k].src; }
  }
  function favPhoto() { const p = photoItems()[view.tid]; S.favs = S.favs || []; S.favs = S.favs.includes(p.src) ? S.favs.filter((x) => x !== p.src) : [...S.favs, p.src]; save(); ui.views.querySelector('[data-s="fav"]').classList.toggle('liked', S.favs.includes(p.src)); }
  async function delPhoto() {
    const p = photoItems()[view.tid]; if (!p || p.sp) return;
    if (await askSheet('이 사진이 삭제됩니다.', [['사진 삭제', 'red']]) !== '0') return;
    (S.hid = S.hid || []).push(p.src); save();
    photoItems().length ? renderPhoto() : go('photos', null, 'pop');
  }
  async function sharePhoto() {
    const p = photoItems()[view.tid], v = await askSheet('사진 공유', [['인스타그램에 게시'], [(S.favs || []).includes(p.src) ? '즐겨찾기에서 제거' : '즐겨찾기에 추가']]);
    if (v === '1') return favPhoto();
    if (v !== '0' || !window.S3Bigye) return;
    const fin = move('push'); view = { name: 'bigye', tid: null }; renderBigye(true, { n: 'new', a: p.src }); fin();
  }

  

  const GLYPH = { x: 'M6 6l12 12M18 6 6 18', edit: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5', ai: 'M12 3.5 14 10l6.5 2L14 14l-2 6.5L10 14l-6.5-2L10 10zM19 3v4M17 5h4', back: 'M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11' };
  const glyph = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${GLYPH[k]}"></path></svg>`;
  const photoPage = (p, title, right, acts) => overlay(`
      <div class="eraser pv2">
        <header class="etb"><button class="ecirc" data-close aria-label="닫기">${glyph('x')}</button><h1>${esc(title)}</h1>${right || '<span class="ecirc" style="visibility:hidden"></span>'}</header>
        <div class="ewrap"><div class="estage"><img class="eimg" src="${/^(\/|data:)/.test(p.img) ? esc(p.img) : IMG(p.img)}" alt="" draggable="false"></div></div>
        <div class="eacts"${acts ? '' : ' style="visibility:hidden"'}>${acts || '<span class="ego"></span>'}</div>
      </div>`, { cls: 'black epage' });
  async function editPhoto(p) {
    for (;;) {
      const v = await photoPage(p, '편집', p.edited ? `<button class="ecirc" data-v="undo" aria-label="원본으로">${glyph('back')}</button>` : '', `<button class="ego" data-v="ai">${glyph('ai')}<span>AI 편집</span></button>`);
      if (v === 'undo') { p.img = p.orig; p.hits = []; p.edited = false; delete p.pick; photoChanged(p); continue; }
      if (v !== 'ai') return;
      const r = await eraseTool(p);
      if (!r) continue;
      p.orig = p.orig || p.img; p.hits = r.hits; p.pick = r.pick; p.edited = true;
      if (p.erase.options[r.pick].img) p.img = p.erase.options[r.pick].img;
      photoChanged(p);
      return;
    }
  }
  function photoChanged(p) { save(); if (window.S3Photos) window.S3Photos.sync(S.photos); if (view.name === 'photos') renderPhotos(); if (view.name === 'photo') renderPhoto(); return p; }
  E.editPhoto = async (id) => { const p = S && S.photos.find((x) => x.id === id); if (p && p.erase && ui.ov.hidden) await editPhoto(p); };

  /* ── 메모: 처음부터 있던 메모(s3-second.js SEED) + 내가 쓴 메모 ── */
  let noteQ = '';
  function noteList() {
    if (!Array.isArray(S.notes)) { // 예전 저장은 글 한 덩어리였다 → 맨 위 메모로 옮긴다
      const mine = String(S.notes || '').trim();
      S.notes = [...(mine ? [{ id: 'u0', at: S.clock || '12월 24일 오후 5:52', text: mine }] : []), ...U.SEED.map(([id, m, d, text]) => ({ id, at: `${m}월 ${d}일`, text }))];
      save();
    }
    return S.notes;
  }
  const noteView = (n) => { // 목록 묶음: 오늘 · 이전 7일 · 이전 30일 · 달
    const w = U.when(n.at), t = U.when(S.clock), days = Math.round((new Date(2030, t.m - 1, t.d) - new Date(2030, w.m - 1, w.d)) / 864e5);
    return { ...n, date: days <= 0 ? w.at || '오늘' : days === 1 ? '어제' : `${w.m}월 ${w.d}일`, group: days <= 0 ? '오늘' : days <= 7 ? '이전 7일' : days <= 30 ? '이전 30일' : `${w.m}월` };
  };
  function renderNotes() {
    const key = noteQ.trim(), list = noteList().filter((n) => n.text.trim() && (!key || n.text.includes(key))).map(noteView);
    ui.views.innerHTML = U.notes({ notes: list, q: noteQ });
    ui.views.querySelectorAll('[data-n]').forEach((b) => (b.onclick = () => go('note', b.dataset.n, 'push')));
    const i = ui.views.querySelector('[data-q]');
    i.oninput = () => { noteQ = i.value; renderNotes(); const j = ui.views.querySelector('[data-q]'); j.focus(); j.setSelectionRange(noteQ.length, noteQ.length); };
  }
  function renderNote() {
    const n = noteList().find((x) => x.id === view.tid);
    if (!n) { view = { name: 'notes', tid: null }; return renderNotes(); }
    const w = U.when(n.at);
    // 글 칸은 고칠 수 있는 칸이라 화면 번역(i18n.js)이 건너뛴다. 고친 적 없는 메모만 번역한 글로 그린다
    const same = window.S3Tr && U.SEED.some(([id, , , text]) => id === n.id && text === n.text);
    const text = same ? n.text.split('\n').map((l) => (l.trim() ? S3Tr.t(l) : l)).join('\n') : n.text;
    ui.views.innerHTML = U.note({ ...n, text, date: `2030년 ${w.m}월 ${w.d}일${w.at ? ' ' + w.at : ''}` });
    const ed = ui.views.querySelector('.ni-ed');
    if (!n.text) ed.innerHTML = '<h1><br></h1>';
    ed.oninput = () => keepNote(true);
    ed.onclick = (e) => { const c = e.target.closest('.ni-cb'); if (c) { c.classList.toggle('on'); keepNote(true); } };
  }
  // 번역이 도착하기 전에 연 메모: 고치지 않았으면 다시 그린다
  addEventListener('s3-tr', () => { try { const n = view.name === 'note' && noteList().find((x) => x.id === view.tid); if (E.running && n && U.SEED.some(([id, , , text]) => id === n.id && text === n.text)) renderNote(); } catch { /* 세컨폰을 열지 않았다 */ } });
  /** 고친 메모를 저장한다. 맨 위로 올라가고, 비워 두고 나가면 사라진다 */
  function keepNote(typed) {
    if (view.name !== 'note' || view.gone) return;
    const n = noteList().find((x) => x.id === view.tid), ed = ui.views.querySelector('.ni-ed');
    if (!n || !ed) return;
    if (typed) { n.text = U.noteText(ed); n.at = S.clock || n.at; S.notes = [n, ...noteList().filter((x) => x !== n)]; save(); }
    else if (!n.text.trim()) { S.notes = noteList().filter((x) => x !== n); save(); }
  }

  /** 연락처 카드 */
  /** 연락처: 메인폰 연락처 화면(ios-native-detail.js 의 detail-contact)과 같은 틀. 번호는 시즌2와 같은 번호이고 메인폰과 같은 자리를 X로 가린다(story-media.js) */
  function showProfile(tid) {
    const p = S.profiles[tid], name = F(story.threads[tid].name), num = stMask010({ 도훈: '010-0002-7715', 정환: '010-0001-1937' }[story.threads[tid].name] || '');
    overlay(`<div class="app-page detail-phone s2-contact"><header class="detail-header"><button class="detail-circle x" data-close aria-label="뒤로">${U.BACK}</button><span></span><span></span></header>
      <div class="detail-contact-profile">${U.person()}<h2>${esc(name)}</h2></div>
      <div class="detail-contact-options"><button data-close>${icon('chat')}메시지</button><button data-v="call">${icon('phone')}통화</button></div>
      ${num ? `<div class="detail-card"><div class="detail-info-row"><small>휴대전화</small><span class="detail-member-number">${num}</span></div></div>` : ''}
      ${p && p.music ? `<div class="detail-card"><div class="detail-info-row"><small>프로필 음악</small><span class="s2-line">♪ ${esc(p.music)}</span></div></div>` : ''}</div>`, { cls: 'black pageov' }).then((v) => { if (v === 'call') callOut(name); });
    if (p && p.clue) giveClue(p.clue);
  }
  /** 전화 걸기: 메인폰 통화 화면(ui.js 의 callScreen)과 같은 틀. 받지 않으면 잠시 뒤 끊긴다 */
  function callOut(name) {
    const b = (id, t) => `<button data-n><img src="assets/ui/call-${id}.png" alt=""><span>${t}</span></button>`;
    const done = overlay(`<div class="app-page native-call"><div class="call-name">${esc(name)}</div><p class="call-status">연결 중…</p><div class="call-grid">${b('mute', '음소거')}${b('keypad', '키패드')}${b('speaker', '스피커')}${b('add', '통화 추가')}${b('video', 'FaceTime')}${b('contacts', '연락처')}</div><button class="native-call-end" data-close aria-label="통화 종료"><img src="assets/ui/call-end.png" alt=""></button></div>`, { cls: 'black pageov' });
    if (window.S3Call) window.S3Call.dress(ui.ov.querySelector('.native-call'), 'data-close');
    const st = ui.ov.querySelector('.call-status');
    setTimeout(() => { if (st.isConnected) st.textContent = '응답 없음'; }, 7000);
    setTimeout(() => { if (st.isConnected) ui.ov.querySelector('.native-call-end').click(); }, 9500);
    return done;
  }

  // 내용까지 지운다: 메인폰 상태 막대는 .control-center-native 가 있기만 하면 숨는다(system-polish.css)
  function closeCC() { ui.cc.hidden = true; ui.cc.innerHTML = ''; }
  function toggleCC() {
    if (!ui.cc.hidden) { closeCC(); return; }
    if (!ui.ov.hidden) return;
    const np = S.nowPlaying, yt = np && story.youtube && story.youtube[np.title];
    ui.cc.innerHTML = U.control(np && { ...np, title: np.title }, yt ? `https://www.youtube.com/watch?v=${yt}` : '');
    ui.cc.hidden = false;
    ui.cc.onclick = (e) => { if (!e.target.closest('button,a,input,.control-card')) closeCC(); };
    ui.cc.querySelectorAll('input[type=range]').forEach((r) => { r.oninput = () => r.closest('.control-slider').style.setProperty('--control-value', r.value + '%'); });
    ui.cc.querySelectorAll('.control-connection,.control-round').forEach((b) => { b.onclick = () => b.classList.toggle(b.classList.contains('control-round') ? 'selected' : 'on'); });
    if (np && np.clue) giveClue(np.clue);
  }

  /* ── 오버레이 / 배너 ─────────────────────────────── */
  /* 세컨폰을 닫고 메인폰을 보는 동안(away)에도 내레이션·도구·폰 엎기 화면은 보여야 한다.
     그동안만 세컨폰 화면을 '오버레이만' 모드(ovonly)로 띄웠다가, 끝나면 다시 닫아 둔다. */
  function surface() { if (root.classList.contains('away')) { root.classList.remove('away'); root.classList.add('ovonly'); } }
  function unsurface() { if (root.classList.contains('ovonly')) { root.classList.remove('ovonly'); root.classList.add('away'); } }

  /** tapped 를 주면 누른 티를 먼저 보여 주고(1.3초) 닫는다 */
  function overlay(html, { cls = '', timeout = 0, closeOnTap = false, tapped = null } = {}) {
    surface();
    return new Promise((resolve) => {
      const ov = ui.ov;
      ov.className = 'ov ' + cls;
      ov.innerHTML = html;
      ov.hidden = false;
      let t = null;
      const done = (v) => { clearTimeout(t); ov.hidden = true; ov.innerHTML = ''; ov.onclick = null; if (ov === ui.ov) unsurface(); resolve(v); };
      ov.onclick = (e) => {
        const b = e.target.closest('[data-v],[data-close]');
        if (b) return done(b.dataset.v ?? null);
        if (closeOnTap && tapped) { clearTimeout(t); ov.onclick = null; tapped(); setTimeout(() => done('tap'), ctx.dev ? 200 : 1300); } else if (closeOnTap) done('tap');
      };
      if (timeout) t = setTimeout(() => done(null), timeout);
    });
  }

  let bannerTimer = null;
  function banner(tid, text) {
    const isX = tid === '__x';
    // 세컨폰을 닫아 둔 동안: X 는 메인폰 X 알림으로, 세컨폰 연락은 '계산기' 알림(내용 숨김)으로 메인폰에 뜬다
    if (ctx.away && ctx.away()) { if (ctx.ping) ctx.ping(isX ? 'x' : 'second', isX ? text : ''); return; }
    const th = isX ? { name: 'X', app: 'X' } : story.threads[tid] || { name: tid, app: '계산기' };
    ui.banner.innerHTML = U.banner(th.app, F(th.name), text);
    ui.banner.hidden = false;
    ui.banner.classList.remove('in'); void ui.banner.offsetWidth; ui.banner.classList.add('in');
    ui.banner.onclick = () => {
      ui.banner.hidden = true;
      if (!isX) return go('thread', tid, view.name === 'home' ? 'open' : 'push');
      (ctx.leave || ctx.close)(); // X 는 메인폰에 있다: 세컨폰을 닫고 메인폰 X 로
      try { if (typeof showApp === 'function') showApp('x'); } catch { /* 메인폰이 잠겨 있으면 그대로 */ }
    };
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => { ui.banner.classList.remove('in'); bannerTimer = setTimeout(() => { ui.banner.hidden = true; }, 420); }, 3500);
    if (navigator.vibrate) navigator.vibrate(80);
  }

  /** 세컨폰을 보는 중에 메인폰 카톡이 오면 여기에도 알림을 띄운다. 누르면 세컨폰을 닫고 그 대화방으로.
      (2026-12-24) 이게 없어서 세컨폰에 있으면 문자가 안 온 것처럼 보였다 */
  function mainBanner(tid, text) {
    if (!ui.banner || (ctx.away && ctx.away())) return; // 메인폰을 보고 있으면 메인폰 카톡이 알림을 띄운다
    const th = story.threads[tid] || { name: tid };
    ui.banner.innerHTML = U.banner('카카오톡', F(th.name), text);
    ui.banner.hidden = false;
    ui.banner.classList.remove('in'); void ui.banner.offsetWidth; ui.banner.classList.add('in');
    ui.banner.onclick = () => {
      ui.banner.hidden = true;
      if (ctx.toMain) ctx.toMain(tid); else (ctx.leave || ctx.close)();
    };
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => { ui.banner.classList.remove('in'); bannerTimer = setTimeout(() => { ui.banner.hidden = true; }, 420); }, 7000);
    if (navigator.vibrate) navigator.vibrate(80);
  }
  /** 이 회차의 대화에 한 줄 적는다(화면은 건드리지 않는다) */
  function jot(tid, msg) {
    msg = attach({ ...msg, t: F(msg.t) });
    msg.at = msg.at || S.clock.replace(/^.*\s(?=오)/, '');
    msg.d = (S.clock.match(/\d+월 \d+일/) || [''])[0];
    (S.threads[tid] = S.threads[tid] || []).push({ ...msg });
    return msg;
  }
  const lastThem = (tid) => [...(S.threads[tid] || [])].reverse().find((m) => m.f === 'them');

   
  const onMain = (tid) => !!(ctx.main && ctx.main.owns(tid));

  function push(tid, msg) {
    msg = jot(tid, msg);
    if (typing === tid) setTyping(null);
    if (onMain(tid)) { ctx.main.push(tid, msg, S.clock); if (msg.f === 'them') mainBanner(tid, msg.t); save(); return; }
     
    const mt = story.mirror && story.mirror[tid];
    if (mt) (S.threads[mt] = S.threads[mt] || []).push({ ...msg, f: msg.f === 'me' ? 'them' : msg.f === 'them' ? 'me' : msg.f });
    const viewing = view.name === 'thread' && view.tid === tid;
    if (!viewing && msg.f === 'them') { S.unread[tid] = (S.unread[tid] || 0) + 1; banner(tid, msg.t); }
    save();
    if (viewing) addBubble(msg);
    else if (view.name === 'home') renderHome();
    else if (view.name === 'list') renderList();
  }

  // 메인폰 카톡에 떠 있는 질문. 고르는 사이에 조건이 바뀌면(앱을 받음) 선택지를 다시 보여 준다
  let mainAsk = null;
  const shownOf = (opts) => opts.map((o) => { const a = o.say != null ? attach({ t: F(o.say) }) : {}; return { ...o, text: F(o.text), say: a.t, img: a.img, silent: !!o.silent }; });
  E.refreshAsk = () => {
    if (mainAsk) { mainAsk.opts = visibleOptions(mainAsk.beat); ctx.main.update(mainAsk.beat.ask, shownOf(mainAsk.opts)); }
    if (pendingAsk) drawChoices(pendingAsk.tid);
  };

  /* ── 비트 실행 ───────────────────────────────────── */
   
  const keepPick = (opts, o) => { if (!story.isGaiden || o.silent) return; meta.gaiden = (meta.gaiden || []).filter((t) => !opts.some((x) => x.text === t)).concat(o.text); saveMeta(); };
   
  async function holdScene(ch, my) {
    const b = [...ch.beats].reverse().find((x) => x.msg || x.me), tid = b && (b.msg || b.me);
    if (!tid) return; // 얼굴 보고 하는 말로 끝나는 장면은 이미 눌러서 넘긴다
    if (!(view.name === 'thread' && view.tid === tid)) go('thread', tid);
    return exec({ ask: tid, options: [{ text: ch === story.chapters[story.chapters.length - 1] ? '닫기' : '다음 장면', silent: true }] }, my);
  }

  /** 앱을 다시 열면 캘린더가 먼저 화면을 덮는다. 그 뒤에서 이야기가 흘러가 짧은 장면을 놓쳤다(2026-12-25) → 캘린더가 걷힐 때까지 멈춘다 */
  const shown = async (my) => { while (my === gen && window.S3Cal && window.S3Cal.open && document.querySelector('#s3-cal')) await sleep(250); };

  async function exec(b, my) {
    await shown(my);
    if (my !== gen) return 'STOP';
    if (b.clock) { setClock(b.clock); if (window.S3X) window.S3X.now(S.clock); }
    if (b.if && !b.goto) throw new Error('if 비트에는 goto 가 필요합니다');
    if (b.if) return b.if(q) ? b.goto : undefined;
    if (b.goto) return b.goto;
    if (b.label) return;
    if (b.fx) applyFx(b.fx);

    if (b.msg) {
      const wait = ctx.dev ? 250 : Math.min(2600, b.delay ?? 700 + b.text.length * 45) * (story.isGaiden ? 1.6 : 1), sec = !onMain(b.msg);
      if (sec && wait > 600) { await sleep(320); if (my !== gen) return 'STOP'; setTyping(b.msg); }
      await sleep(sec && wait > 600 ? wait - 320 : wait);
      if (my !== gen) return 'STOP';
      push(b.msg, { f: 'them', t: b.text, ...(b.from ? { from: b.from } : {}), ...(b.tapClue ? { c: b.tapClue, at: b.at } : {}) });
    } else if (b.me) {
       
      if (story.isGaiden && !(view.name === 'thread' && view.tid === b.me)) { await sleep(ctx.dev ? 60 : 900); if (my !== gen) return 'STOP'; go('thread', b.me); }
      await sleep(ctx.dev ? 120 : story.isGaiden ? 1500 : 650);
      if (my !== gen) return 'STOP';
      push(b.me, { f: 'me', t: b.text });
    } else if (b.react) {
      // 상대가 내 마지막 말에 공감(하트)을 누른다 — 새 메시지는 보내지 않는다
      await sleep(ctx.dev ? 150 : 900);
      if (my !== gen) return 'STOP';
      if (onMain(b.react)) { if (ctx.main.react) ctx.main.react(b.react, b.emo || '❤️'); }
      else {
        const mine = [...(S.threads[b.react] || [])].reverse().find((m) => m.f === 'me');
        if (mine) {
          mine.r = b.emo || '❤️'; save();
          if (view.name === 'thread' && view.tid === b.react) {
            const el = [...ui.views.querySelectorAll('.log .b.me')].pop();
            if (el && !el.querySelector('.rx')) el.insertAdjacentHTML('beforeend', `<span class="rx">${esc(mine.r)}</span>`);
          }
        }
      }
    } else if (b.sys) {
      push(b.sys, { f: 'sys', t: b.text });
    } else if (b.ask) {
      if (b.nudge) ctx.nudge.set(b.nudge);
      if (onMain(b.ask)) {
        const now = (mainAsk = { beat: b, opts: visibleOptions(b) });
        // 답을 기다리는 동안 못 본 문자를 다시 알려 준다: 세컨폰을 보고 있으면 25초, 메인폰이면 45초마다. 조작 안내가 알림을 가렸으면 닫자마자
        let n = 0, hid = false;
        const again = setInterval(() => {
          if (my !== gen || mainAsk !== now) return clearInterval(again);
          n++;
          if (document.querySelector('.tut-layer')) { hid = true; return; }
          const out = !!(ctx.away && ctx.away());
          if (!hid && n % (out ? 45 : 25)) return;
          hid = false;
          if (out) { if (ctx.main.remind) ctx.main.remind(b.ask); } else if (ui.ov.hidden) mainBanner(b.ask, lastThem(b.ask)?.t || '');
        }, 1000);
        const idx = await ctx.main.ask(b.ask, shownOf(now.opts), S.clock);
        clearInterval(again);
        ctx.nudge.clear();
        if (my !== gen) return 'STOP';
        mainAsk = null;
        const o = now.opts[idx] || now.opts[0];
        applyFx(o.fx);
        // 답장 글은 메인폰 카톡이 이미 넣었다. 엔진 기록에만 남긴다
        if (!o.silent) jot(b.ask, { f: 'me', t: o.say || o.text });
        return o.goto;
      }
      const o = await new Promise((resolve) => {
        pendingAsk = { tid: b.ask, beat: b, resolve };
        drawChoices(b.ask);
        const last = [...(S.threads[b.ask] || [])].reverse().find((m) => m.f === 'them');
        if (ctx.away && ctx.away()) banner(b.ask, '');
        else if (view.name === 'home') renderHome();
        else if (last && !(view.name === 'thread' && view.tid === b.ask)) banner(b.ask, last.t);
        // 세컨폰 답을 기다리는데 메인폰에 나가 있으면 10초마다 계산기 알림을 다시 띄운다
        // (2026-12-25) 40초마다 한 번이라 알림을 놓친 사람은 케이크·호텔 장면 뒤에 게임이 멈춘 줄 알았다
        const again = setInterval(() => { if (my !== gen || pendingAsk?.beat !== b) return clearInterval(again); if (ctx.away && ctx.away() && ui.ov.hidden) banner(b.ask, ''); }, 10000);
      });
      ctx.nudge.clear();
      if (my !== gen) return 'STOP';
      applyFx(o.fx); keepPick(b.options, o);
      if (!o.silent) push(b.ask, { f: 'me', t: o.say || o.text });
      return o.goto;
    } else if (b.flip) {
      await flipBeat(b.flip, my);
    } else if (b.peek) {
      // 남의 폰 잠금 화면에 뜬 알림. 가운데 창만 뜨고 누르면 그냥 사라져서 안 눌린 줄 알았다(2026-12-25) → 폰 모양으로, 누르면 눌린 티가 나게
      const [app, text] = b.peek.text.split('\n'), w = U.when(S.clock), m = mins(S.clock) || 0;
      await overlay(`${bgTag(lastBg)}<div class="peek-phone">${U.lock({ date: `${w.m}월 ${w.d}일 ${w.w}요일`, time: `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`, notes: [{ title: app, body: text, app }] })}<p class="peek-code">암호를 입력해야 볼 수 있어요</p></div><small class="peek-who">${esc(b.peek.title || '')}</small>`,
        { cls: 'lockov peekov', timeout: ctx.dev ? 1500 : Math.max(6000, b.peek.ms || 0), closeOnTap: true, tapped: () => { giveClue(b.peek.clue); ui.ov.classList.add('hit'); if (navigator.vibrate) navigator.vibrate(40); } });
    } else if (b.music) {
      S.nowPlaying = b.music;
    } else if (b.profile) {
      S.profiles[b.profile.tid] = b.profile;
    } else if (b.x) {
      postX(b.x);
      syncX();
      if (b.x.banner !== false) banner('__x', F(b.x.text));
    } else if (b.photo) {
      S.photos.push({ ...b.photo, clock: S.clock });
      if (window.S3Photos) window.S3Photos.sync(S.photos);
      if (b.photo.img) await overlay(`<div class="pview shot">${imgTag(b.photo.img, 'pbig')}</div>`, { cls: 'black', timeout: ctx.dev ? 400 : 3200, closeOnTap: true });
    } else if (b.tool) {
      // 지우개·캡처 위조 등 실제 도구가 들어갈 자리. 지금은 선택지로 대신한다.
      const opts = b.tool.options.filter((o) => !o.if || o.if(q));
      const tv = window.S3Tools && window.S3Tools.view(b.tool, opts, { F, esc, fakeLines, fake: S.fake, name: myName(), src: (im) => { const a = window.S3Attach && window.S3Attach.parse(im), p = im[0] === '@' ? S.photos.find((z) => z.id === im.slice(1)) : null; return p ? IMG(p.sent || p.img) : a ? photoSrc(a) : IMG(im); } }); // 진짜 앱 모양(s3-tools.js)
      const vp = overlay(tv ? tv.html : `
        <div class="tool">
          <small>${esc(b.tool.app || '')}</small><b>${esc(b.tool.title)}</b>
          ${b.tool.photo ? imgTag((S.photos.find((x) => x.id === b.tool.photo) || {}).img, 'timg') : ''}
          ${b.tool.text ? `<p>${esc(F(b.tool.text))}</p>` : ''}
          ${opts.map((o, i) => `<button class="btn ${i ? 'ghost' : ''}" data-v="${i}">${fakeTalk(F(o.text)) || esc(F(o.text))}</button>`).join('')}
        </div>`, tv ? { cls: 'epage' } : {});
      if (tv && tv.mount) tv.mount(ui.ov);
      const v = await vp;
      if (my !== gen) return 'STOP';
      const o = opts[+v] || opts[0];
      const aft = tv && tv.after && tv.after(opts.indexOf(o));
      if (aft) await overlay(aft.html, { cls: 'epage', timeout: ctx.dev && !ctx.slow ? 400 : aft.ms, closeOnTap: true });
      applyFx(o.fx);
      toolDone(b.tool, o);
      if (o.img && b.tool.photo) await overlay(`<div class="pview shot">${imgTag(o.img, 'pbig')}</div>`, { cls: 'black', timeout: ctx.dev ? 400 : 2800, closeOnTap: true });
      return o.goto;
    } else if (b.sendPhoto) {
      // 사진 앱에 지금 있는 모습 그대로 보낸다. AI 편집을 해 두었으면 그 결과의 표시가, 아니면 raw 가 남는다
      const p = S.photos.find((x) => x.id === b.sendPhoto) || {};
      const o = p.pick != null && p.erase ? p.erase.options[p.pick] : null;
      p.sent = p.img;
      applyFx(o ? o.fx : b.raw);
    } else if (b.ring) {
      if (ctx.main?.ring) await ctx.main.ring(b.ring, b.lines.map((t) => F(t)));
    } else if (b.ipad) {
      await ipadBeat(b.ipad);
    } else if (b.flash) {
      const v = await overlay(`<div class="flash"><small>${esc(b.flash.title || '')}</small><p>${esc(F(b.flash.text))}</p></div>`, { cls: 'dim', timeout: b.flash.ms || 1500, closeOnTap: true });
      if (v === 'tap') applyFx(b.flash.fx);
    } else if (b.narr) {
      // 메신저 밖, 같은 자리에서 일어나는 일. 눌러서 넘기거나 잠시 뒤 저절로 넘어간다
      const t = F(b.narr);
      await overlay(`${bgTag(b.bg)}<div class="narr"><p>${esc(t)}</p></div>`, { cls: 'dim', timeout: ctx.dev ? 400 : Math.min(7000, 1800 + t.length * 75), closeOnTap: true });
    } else if (b.say) {
      const t = F(b.say.text);
      await overlay(scene(b.say, t), { cls: 'dim talkov', timeout: ctx.dev ? 400 : story.isGaiden ? 4500 + t.length * 120 : Math.min(7000, 1500 + t.length * 85), closeOnTap: true });
    } else if (b.pick) {
      const opts = visibleOptions(b.pick);
      const v = await overlay(scene(b.pick, F(b.pick.text || ''), `<div class="picks">${opts.map((o, i) => `<button class="btn ghost" data-v="${i}">${spoken(o)}</button>`).join('')}</div>`), { cls: 'dim talkov' });
      if (my !== gen) return 'STOP';
      const o = opts[+v] || opts[0];
      applyFx(o.fx); keepPick(b.pick.options, o);
      return o.goto;
    } else if (b.log) {
      await logBeat(b.log);
    } else if (b.note) {
      await notePad(b.note);
    } else if (b.echo) {
      for (const e of [].concat(b.echo)) { ctx.notify(e); await sleep(1200); }
    } else if (b.wait) {
      await sleep(ctx.dev ? Math.min(400, b.wait) : b.wait);
    } else if (b.ending) {
      return { ending: b.ending };
    }
    return undefined;
  }

  function postX(x) {
    // img: '@사진id' 는 그 사진의 지금 모습(지운 결과)을 붙인다
    const shot = x.img && x.img[0] === '@' ? S.photos.find((p) => p.id === x.img.slice(1)) || {} : null;
    const tok = x.img && window.S3Attach && window.S3Attach.parse(x.img);
    const xi = shot ? shot.sent || shot.img : tok ? photoSrc(tok) : x.img;  
    S.x.push({ ...x, img: xi, name: F(x.name), text: F(x.text), at: S.clock });
  }
  function toolDone(tool, o) {
    // 가상 톡 만들기: 고른 말과 시각으로 캡처가 만들어진다([사진:@fake])
    if (tool.app === '가상 톡 만들기') { const f = fakeLines(F(o.text)); if (f) S.fake = { name: tool.title, lines: [{ me: true, t: f[0] }, { t: f[1] }] }; else if (S.fake) S.fake.at = o.text; }
    if (tool.photo && !o.keep) { const p = S.photos.find((x) => x.id === tool.photo); if (p) { p.edited = true; if (o.img) p.img = o.img; } }
  }

  

  const moments = (mode, f) => new Promise((ok) => {
    try {
      const r = indexedDB.open('s3-endings', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('s');
      r.onerror = () => ok(null);
      r.onsuccess = () => {
        const d = r.result, t = d.transaction('s', mode), rq = f(t.objectStore('s'));
        t.oncomplete = () => { d.close(); ok(rq.result ?? null); };
        t.onabort = () => { d.close(); ok(null); };
      };
      setTimeout(() => ok(null), 3000); // 저장소가 대답이 없는 폰
    } catch { ok(null); }
  });
  /** 앱에서 부른다: 그 엔딩으로 돌아가게 준비한다. 뒤이어 세컨폰을 열면(mount) 마지막 장면부터 흐른다 */
  E.again = async (id) => {
    const kept = await moments('readonly', (s) => s.get(id)), v = window.S3_STORY.version || 1;
    E.unmount();
    const now = load(SAVE, null);
    if (now && !now.again && !now.ended && (now.v || 1) === v) put(HOLD, JSON.stringify({ ...now, refill: true }));
    else if (!now || !now.again) localStorage.removeItem(HOLD);
    put(SAVE, JSON.stringify({ ...(kept && (kept.v || 1) === v ? kept : { v, bare: true }), again: id, refill: true, ended: null }));
  };
  /** 그 엔딩으로 가는 길을 화면 없이 걸어 회차를 만든다 */
  function recall(id) {
    S = fresh();
    const [path, seen] = (window.S3_ROUTES || {})[id] || [];
    if (path) try {
      let k = 0;
      const rq = Object.create(q, { seen: { value: (h) => (seen || []).includes(h) }, app: { value: () => false } });
      window.S3Script.walk(story, S, rq, (b, l) => l[parseInt(path[k++], 36)], (b, o) => {
        applyFx(b.fx); if (o) applyFx(o.fx);
        if (b.msg) jot(b.msg, { f: 'them', t: b.text, ...(b.from ? { from: b.from } : {}), ...(b.tapClue ? { c: b.tapClue, at: b.at } : {}) });
        else if (b.me) jot(b.me, { f: 'me', t: b.text });
        else if (b.sys) jot(b.sys, { f: 'sys', t: b.text });
        else if (b.ask) { if (!o.silent) jot(b.ask, { f: 'me', t: o.say || o.text }); }
        else if (b.react) { const m = [...(S.threads[b.react] || [])].reverse().find((x) => x.f === 'me'); if (m) m.r = b.emo || '❤️'; }
        else if (b.music) S.nowPlaying = b.music;
        else if (b.profile) S.profiles[b.profile.tid] = b.profile;
        else if (b.x) postX(b.x);
        else if (b.photo) S.photos.push({ ...b.photo, clock: S.clock });
        else if (b.tool) toolDone(b.tool, o);
        else if (b.sendPhoto) { const p = S.photos.find((x) => x.id === b.sendPhoto); if (p) { if (o.img) { p.orig = p.img; p.img = o.img; p.edited = true; } p.sent = p.img; } }
      });
    } catch (e) { fault(e); S = fresh(); } // 길이 안 맞으면 앞 대화 없이 마지막 장면만
    Object.assign(S, { again: id, refill: true, teaser: true, carded: true });
  }
  /** 메인폰 카톡과 카카오뱅크를 이 회차(S)의 대화로 바꿔 끼운다 */
  function refill() {
    const logs = pastMain(), t0 = Date.now() - 1e7;
    for (const tid of Object.keys(S.threads).filter(onMain)) {
      const all = S.threads[tid], from = all.findIndex((m) => m.d); // 이야기 전의 대화에는 날짜(d)가 없다
      let d = '';
      if (from >= 0) logs[tid] = [...(logs[tid] || []), ...all.slice(from).map((m, i) => { d = m.d || d; return { ...m, t: m.f === 'sys' ? `(${m.t})` : m.t, date: d, showAt: t0 + (window.S3Clock ? window.S3Clock.parse(`${d} ${m.at}`) || 0 : 0) * 1000 + i }; })];
    }
    ctx.main.reset(logs, true);
  }
  /** 마지막 장면에서 처음 말이 오가는 방. 말이 아닌 것(메모·내레이션)으로 시작하면 없다 */
  function firstRoom(list) {
    for (let i = 0, n = 0; i >= 0 && i < list.length && n < 200; n++) {
      const b = list[i], to = b.if ? b.if(q) && b.goto : b.goto;
      if (to) { i = list.findIndex((x) => x.label === to); continue; }
      if (b.msg || b.me || b.ask || b.sys) return b.msg || b.me || b.ask || b.sys;
      if (b.log || b.note || b.narr || b.tool || b.say || b.pick) return null;
      i++;
    }
    return null;
  }

  async function flipBeat(f, my) {
    const secs = f.seconds || 6;
    if (ctx.flip.down) { applyFx(f.ok); return; }
    let left = secs;
    // 센서가 안 되는 폰(허용 안 함·PC)은 처음부터, 되는 폰은 3초 뒤에 누르는 버튼을 준다
    const html = () => `<div class="flipcard"><b>${esc(f.text)}</b><span>폰을 엎으세요</span><i>${left}</i><button class="btn" data-hide${ctx.flip.live ? ' style="visibility:hidden"' : ''}>화면 가리기</button></div>`;
    surface();
    const ov = ui.ov;
    ov.className = 'ov warn';
    ov.innerHTML = html();
    ov.hidden = false;
    ov.onclick = null; // 앞에 열어 둔 창(사진·연락처)의 누르기가 남아 이 화면을 지우지 않게
    const num = ov.querySelector('.flipcard i'), hide = ov.querySelector('[data-hide]');
    const ok = await new Promise((resolve) => {
      const done = (v) => { clearInterval(t); off(); resolve(v); };
      const off = ctx.flip.on((d) => { if (d) done(true); });
      hide.onclick = (e) => { e.stopPropagation(); done(true); };
      const t = setInterval(() => {
        left--;
        if (left <= 0 || my !== gen) return done(false);
        num.textContent = left;
        if (secs - left >= 3) hide.style.visibility = '';
      }, 1000);
    });
    if (my !== gen) return;
    ov.innerHTML = `<div class="flipcard"><b>${ok ? '…' : esc(f.caught || '봤다.')}</b></div>`;
    await sleep(900);
    if (my !== gen) return;
    ov.hidden = true;
    unsurface();
    applyFx(ok ? f.ok : f.fail);
    // 엎은 채로 기다리게 하는 구간(그 사이 메시지가 쌓인다)
    if (ok && f.hold) {
      await new Promise((resolve) => {
        if (!ctx.flip.down) return resolve();
        const off = ctx.flip.on((d) => { if (!d) { off(); resolve(); } });
        setTimeout(() => { off(); resolve(); }, (f.hold || 5) * 1000);
      });
    }
  }

   
  const fakeLines = (t) => { const m = t.match(/^“([^”]+)” “([^”]+)”$/); return m && [m[1], m[2]]; };
  const fakeTalk = (t) => { const m = fakeLines(t); return m ? `<span class="ftalk"><i class="me">${esc(m[0])}</i><i>${esc(m[1])}</i></span>` : ''; };

  // 지우개: 사진 위를 문지르면 흔적이 남고, [지우기]를 누르면 변환 진행률이 찬 뒤 결과 사진으로 바뀐다.
  // 선택지마다 hit: ['구역'…] 을 두고, 문지른 구역이 그 목록을 모두 덮는 첫 선택지를 고른다(hit 없음 = 기본).
  // 한 번 지운 사진을 다시 열면 전에 지운 구역에 이어서 지운다. 돌려주는 값: 고른 결과 번호와 지금까지 지운 구역(닫으면 null)
  function eraseTool(p) {
    const zones = p.erase.zones || {}, opts = p.erase.options;
    let chosen = opts[opts.length - 1], all = [...(p.hits || [])];
     
    // (app.js photo(): 검은 바탕, 둥근 유리 단추 둘 사이 날짜, 아래 유리 막대) 모양을 그대로 따른다.
    const wait = overlay(`
      <div class="eraser pv2">
        <header class="etb">
          <button class="ecirc" data-a="undo" aria-label="다시" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11"></path></svg></button>
          <h1>AI 편집<small class="ehint">지울 부분을 손가락으로 문지르세요</small></h1>
          <button class="ecirc" data-close aria-label="닫기">${glyph('x')}</button>
        </header>
        <div class="ewrap"><div class="estage">
          <img class="eimg" src="${IMG(p.img || '')}" alt="" draggable="false">
          <canvas class="ecv"></canvas>
          <div class="escan" hidden></div>
          <div class="eprog" hidden><b>AI가 사진을 다시 그리고 있어요</b><span class="epct">0%</span><i class="ebar"><i></i></i></div>
        </div></div>
        <div class="eacts"><button class="ego" data-a="go" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 21-4.3-4.3a1 1 0 0 1 0-1.4L13.3 4.7a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L11 21M7 21h14M8.5 9.5l6 6"></path></svg><span>지우기</span></button></div>
      </div>`, { cls: 'black epage' });
    const root = ui.ov.querySelector('.eraser');
    const st = root.querySelector('.estage'), cv = root.querySelector('.ecv'), img = root.querySelector('.eimg');
    const go = root.querySelector('[data-a=go]'), undo = root.querySelector('[data-a=undo]'), hint = root.querySelector('.ehint');
    const g = cv.getContext('2d');
    let pts = [], drawing = false, last = null, len = 0;
    const fit = () => { const r = st.getBoundingClientRect(), d = devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; g.setTransform(d, 0, 0, d, 0, 0); };
    requestAnimationFrame(fit);
    const at = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height }; };
    const stroke = (a, b2) => {
      g.lineCap = g.lineJoin = 'round'; g.lineWidth = 26; g.strokeStyle = 'rgba(255,255,255,.42)';
      g.shadowColor = 'rgba(190,220,255,.9)'; g.shadowBlur = 14;
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b2.x, b2.y); g.stroke();
    };
    cv.onpointerdown = (e) => { if (st.classList.contains('busy')) return; drawing = true; cv.setPointerCapture(e.pointerId); last = at(e); stroke(last, last); pts.push([last.x / last.w, last.y / last.h]); };
    cv.onpointermove = (e) => {
      if (!drawing) return;
      const c = at(e); len += Math.hypot(c.x - last.x, c.y - last.y); stroke(last, c); last = c;
      pts.push([c.x / c.w, c.y / c.h]);
      if (len > 40) go.disabled = undo.disabled = false;
    };
    cv.onpointerup = cv.onpointercancel = () => { drawing = false; };
    undo.onclick = () => { g.clearRect(0, 0, cv.width, cv.height); pts = []; len = 0; go.disabled = undo.disabled = true; };
    go.onclick = async () => {
      const hits = new Set(Object.keys(zones).filter((k) => { const [x, y, w, h] = zones[k]; return pts.filter(([a, b2]) => a >= x && a <= x + w && b2 >= y && b2 <= y + h).length >= 3; }));
      for (const k of all) hits.add(k);
      all = [...hits];
      chosen = [...opts].sort((a, b2) => (b2.hit || []).length - (a.hit || []).length).find((o) => (o.hit || []).every((k) => hits.has(k))) || chosen;
      go.disabled = undo.disabled = true; st.classList.add('busy'); hint.textContent = '지우는 중…';
      root.querySelector('.escan').hidden = false;
      const pr = root.querySelector('.eprog'), pct = root.querySelector('.epct'), bar = root.querySelector('.ebar i');
      pr.hidden = false;
      const total = ctx.dev ? 600 : 3400, t0 = performance.now();
      await new Promise((res) => {
        const tick = (now) => {
          const k = Math.min(1, (now - t0) / total);
          // 처음엔 빠르게, 80%대에서 한 번 머뭇거렸다가 끝난다
          const v = k < .55 ? k / .55 * .78 : k < .8 ? .78 + (k - .55) / .25 * .09 : .87 + (k - .8) / .2 * .13;
          const n = Math.floor(v * 100); pct.textContent = n + '%'; bar.style.width = n + '%';
          if (k < 1) requestAnimationFrame(tick); else res();
        };
        requestAnimationFrame(tick);
      });
      if (chosen.img) img.src = IMG(chosen.img);
      st.classList.remove('busy'); st.classList.add('done');
      root.querySelector('.escan').hidden = true; pr.hidden = true;
      hint.textContent = '완료';
      undo.style.visibility = 'hidden';
      root.querySelector('.eacts').innerHTML = '<button class="ego save" data-v="done"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19.5 7"></path></svg><span>저장</span></button>';
    };
    return wait.then((v) => (v === 'done' ? { pick: opts.indexOf(chosen), hits: all } : null));
  }

  /** 남의 대화방을 들여다보는 화면. 끝까지 내려가면 live 줄이 하나씩 새로 온다 */
  async function logBeat(l) {
    const P = window.S3Script.parseLog;
    const row = (x) => (x.f === 'sys' ? `<p class="sms2-time"><b>${esc(F(x.date))}</b> ${esc(x.at)}</p>` : `<p class="sms2-bubble b ${x.f === 'me' ? 'me' : 'them'}">${esc(F(x.t))}</p>`);
    surface();
    ui.ov.className = 'ov black logov pageov';
    ui.ov.innerHTML = U.page('sms2-page s2-chat s2-peek', 'messages', `<header class="sms2-head"><div class="sms2-who">${U.person()}<span class="sms2-number">${esc(l.title)}</span></div></header><small class="s2-owner">${esc(l.owner)}의 계산기</small><div class="content sms2-scroll plog">${P(l.lines, q).map(row).join('')}</div><button class="s2-close" data-close>닫기</button>`);
    ui.ov.hidden = false;
    const box = ui.ov.querySelector('.plog');
    const live = P(l.live, q);
    let started = false, done = !live.length;
    const atEnd = () => box.scrollTop + box.clientHeight >= box.scrollHeight - 30;
    const play = async () => {
      if (started || done) return;
      started = true;
      for (const x of live) {
        await sleep(ctx.dev ? 150 : x.f === 'sys' ? 900 : 1500);
        box.insertAdjacentHTML('beforeend', row(x));
        box.scrollTop = box.scrollHeight;
        if (x.f !== 'sys' && navigator.vibrate) navigator.vibrate(40);
      }
      done = true;
    };
    box.onscroll = () => { if (atEnd()) play(); };
    setTimeout(() => { if (atEnd()) play(); }, 1200);
    await new Promise((resolve) => {
      ui.ov.onclick = (e) => {
        if (!e.target.closest('[data-close]')) return;
        if (!atEnd()) { box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' }); return; } // 먼저 맨 아래로
        if (!done) { play(); return; }
        resolve();
      };
    });
    ui.ov.hidden = true; ui.ov.innerHTML = ''; ui.ov.onclick = null;
    unsurface();
  }

   
  async function ipadBeat(cfg) {
    const PAGES = [['사진', '메모', '설정', '캘린더', '카카오톡', 'YouTube'], ['음악', '파일', '계산기']];
    const IC = { 사진: 'photos.webp', 메모: 'notes.webp', 설정: 'settings.svg', 캘린더: 'calendar.webp', 카카오톡: 'kakao.webp', YouTube: 'youtube.webp', 음악: 'music.webp', 파일: 'files.webp', 계산기: 'calculator.webp' };
    const list = (rows) => `<div class="ipad-list">${rows.map((r) => (Array.isArray(r) ? `<button data-note="${r[2]}"><b>${esc(r[0])}</b><small>${esc(r[1])}</small></button>` : `<p>${esc(r)}</p>`)).join('')}</div>`;
    const NOTES = [
      ['예시 메모', '메모 내용\n둘째 줄'],
      ['예시 메모 2', '메모 내용'],
    ];
    const letter = cfg.letterFx && q.seen('h1'); // 히든 ①을 본 사람에게만 보이는 메모
    const APPS = {
      사진: () => list(['12월 25일', '리허설 8장', '대기실 6장']),
      메모: () => list([...(letter ? [['제목 없음', '12월 25일 오후 9:05', 'letter']] : []), ...NOTES.map((n, i) => [n[0], n[1].split('\n')[0], i])]),
      설정: () => list(['신정환의 iPad', '저장 공간 64GB 중 51GB 사용']),
      캘린더: () => list(['예시 일정 1', '예시 일정 2']),
      카카오톡: () => list(['로그아웃되어 있습니다']),
      YouTube: () => list(['시청 기록', '투어스 크리스마스 케이크 만들기']),
      음악: () => `<div class="ipad-list"><p><small>최근 재생</small></p><p><b>${esc(cfg.recent)}</b></p></div>`,
      파일: () => list(['비어 있음']),
      계산기: () => `<div class="ipad-calc"><output>${esc(digits || '0')}</output>${['7', '8', '9', '4', '5', '6', '1', '2', '3', 'C', '0', '='].map((k) => `<button data-k="${k}"${k === '=' ? ' class="eq"' : ''}>${k}</button>`).join('')}</div>`,
    };
    let page = 0, app = null, digits = '', fresh0 = true;
    const draw = () => {
      const body = app
        ? `<div class="ipad-app"><header><button data-back aria-label="뒤로">‹</button><b>${esc(app)}</b><i></i></header>${APPS[app]()}</div>`
        : `<div class="ipad-grid">${PAGES[page].map((n) => `<button data-app="${n}"><img class="ic" src="${S3_BASE}/assets/icons/hd/${IC[n]}" alt=""><span>${n}</span>${n === '계산기' ? '<i class="badge">1</i>' : ''}</button>`).join('')}</div>
        <div class="ipad-nav"><button data-pg="-1" aria-label="이전" ${page ? '' : 'disabled'}>‹</button><span>${page + 1} / ${PAGES.length}</span><button data-pg="1" aria-label="다음" ${page < PAGES.length - 1 ? '' : 'disabled'}>›</button></div>`;
      ui.ov.innerHTML = `<div class="ipad"><small>정환의 아이패드</small>${body}<button class="btn ghost" data-close>내려놓기</button></div>`;
    };
    surface();
    ui.ov.className = 'ov';
    draw();
    ui.ov.hidden = false;
    await new Promise((resolve) => {
      const timer = setTimeout(close, (cfg.seconds || 40) * 1000);
      function close() { clearTimeout(timer); ui.ov.hidden = true; ui.ov.innerHTML = ''; ui.ov.onclick = null; unsurface(); resolve(); }
      ui.ov.onclick = async (e) => {
        const hit = (sel) => e.target.closest(sel);
        if (hit('[data-close]')) return close();
        if (hit('[data-back]')) { app = null; digits = ''; return draw(); }
        const pg = hit('[data-pg]');
        if (pg) { page += +pg.dataset.pg; draw(); if (page === PAGES.length - 1) giveClue(cfg.lastPageClue); return; }
        const note = hit('[data-note]');
        if (note) {
          if (note.dataset.note === 'letter') { applyFx(cfg.letterFx); return close(); }
          const n = NOTES[+note.dataset.note];
          ui.ov.querySelector('.ipad-list').innerHTML = `<p><b>${esc(n[0])}</b></p><p>${esc(n[1])}</p>`;
          return;
        }
        const k = hit('[data-k]');
        if (k) {
          const v = k.dataset.k;
          if (v === 'C') digits = '';
          else if (v !== '=') { digits = ((fresh0 ? '' : digits) + v).slice(0, 9); fresh0 = false; }
          else if (digits === story.jhCode) {
            applyFx(cfg.unlockFx);
            if (cfg.chat) {  
              ui.ov.onclick = null;
              ui.ov.querySelector('.ipad-app').innerHTML = `<header><i></i><b>메시지</b><i></i></header><div class="ipad-list"><p><b>${esc(cfg.chat[0])}</b><br>${esc(cfg.chat[1])}</p></div>`;
              await sleep(ctx.dev ? 400 : 2600);
            }
            return close();
          } else fresh0 = true; // 평범한 계산기처럼 숫자만 그대로 남는다
          return draw();
        }
        const a = hit('[data-app]');
        if (!a) return;
        app = a.dataset.app; digits = ''; fresh0 = true;
        draw();
        if (app === '음악') giveClue(cfg.musicClue);
      };
    });
  }

   
  const labelIndex = (ch, name) => {
    const i = ch.beats.findIndex((b) => b.label === name);
    if (i < 0) throw new Error(`없는 label: ${name}`);
    return i;
  };

  async function teaser(my) {
    const t = story.teaser;
    if (!t) return;
    const wp = getComputedStyle(document.querySelector('#wallpaper') || document.body).backgroundImage;  
    await overlay(`<div class="teaser" style="--wp:${esc(wp)}">${U.lock({ date: '12월 26일 목요일', time: '0:00', notes: t.notes.map((n) => ({ ...n, app: '카카오톡' })) })}</div>`, { cls: 'lockov', timeout: ctx.dev ? 0 : 3500, closeOnTap: true }); // 안 눌러도 3.5초 뒤 넘어간다
    if (my !== gen) return;
    await overlay(`<div class="card"><b>${esc(t.card)}</b><small>${esc(t.sub)}</small></div>`, { cls: 'black', timeout: ctx.dev ? 600 : 1500, closeOnTap: true });
  }

  async function chapterCard(ch) {
    await overlay(`<div class="card">${story.isGaiden ? `<small><span>외전</span> <span>${S.ch + 1} / ${story.chapters.length}</span></small>` : ''}<b>${esc(ch.clock)}</b>${ch.pov ? `<small>${esc(base.gaiden.pov[ch.pov])}의 폰</small>` : ''}</div>`, { cls: 'black', timeout: ctx.dev ? 500 : story.isGaiden ? 3500 : 1800, closeOnTap: true });
  }

  async function finish(id, my) {
    const e = id === 'auto' ? story.endings.find((x) => x.when(q)) : story.endings.find((x) => x.id === id);
     
    if (!meta.endings.includes(e.id)) { meta.endings.push(e.id); saveMeta(); }
    if (S.again) {
      await overlay(`<div class="card"><small>${esc(S.clock)}</small><b>《<span>${esc(e.title)}</span>》</b></div>`, { cls: 'black', timeout: ctx.dev ? 500 : 2200, closeOnTap: true });
      if (my !== gen) return;
      const tid = firstRoom(e.last || []);
      if (tid && !onMain(tid)) go('thread', tid); else if (tid && ctx.toMain) ctx.toMain(tid);
    } else if (!S.kept) { S.kept = true; const now = JSON.parse(JSON.stringify(S)); moments('readwrite', (s) => s.put(now, e.id)); }
    await runList(e.last || [], my);
    await sleep(ctx.dev ? 300 : 2500);
    if (my !== gen) return;
    if (S.again) { // 다시 본 것은 회차로 세지 않는다. 맡아 둔 이야기가 있으면 되돌려 놓는다
      await overlay(`<div class="card ending"><b>《<span>${esc(e.title)}</span>》</b></div>`, { cls: 'black fade', timeout: 4000 });
      if (my !== gen) return;
      E.running = false;
      const hold = localStorage.getItem(HOLD);
      if (hold) put(SAVE, hold); else localStorage.removeItem(SAVE);
      localStorage.removeItem(HOLD);
      ctx.close();
      if (ctx.back) ctx.back();
      return;
    }
    S.ended = e.id;
    save();
    if (e.hidden && !meta.hidden.includes(e.id)) meta.hidden.push(e.id);
    if (!story.isGaiden) { meta.runs++; meta.lastRun = { flags: S.flags, vars: S.vars, clues: S.clues }; }
    saveMeta();
    await overlay(`<div class="card ending"><b>《<span>${esc(e.title)}</span>》</b></div>`, { cls: 'black fade', timeout: 4000 });
    E.running = false;
    localStorage.removeItem(SAVE); // 다음에 열면 새 회차
    ctx.close();
     
    const credits = () => setTimeout(() => window.s3Credits?.(), 900);
    if (!window.S3App?.endCard) return credits();
    window.S3App.endCard({ title: e.title, kind: story.isGaiden ? '외전' : e.hidden ? '히든 엔딩' : '엔딩', color: story.isGaiden || e.hidden ? '#c99ad6' : '#7fb2e6',
      line: '엔딩 모음에서 다시 볼 수 있어요', n: base.endings.filter((x) => meta.endings.includes(x.id)).length, all: base.endings.length }, credits);
  }

  async function runList(list, my) {
    let i = 0;
    while (i < list.length) {
      if (my !== gen) return;
      const r = await exec(list[i], my);
      if (r === 'STOP') return;
      i = typeof r === 'string' ? list.findIndex((x) => x.label === r) : i + 1;
      if (i < 0) throw new Error('결말 장면에 없는 label: ' + r);
    }
  }

  async function run(my) {
    if (S.again) { await shown(my); return my === gen ? finish(S.again, my) : undefined; }
    let quick = false; // 예고 바로 뒤: 날짜 화면을 또 띄우지 않고 첫 메시지도 바로 온다
    if (!S.teaser) { await teaser(my); if (my !== gen) return; S.teaser = quick = true; save(); }
    for (;;) {
      if (my !== gen) return;
      const ch = story.chapters[S.ch];
      if (!ch) return finish('auto', my);
      if (ch.pov && S.pov !== ch.pov) { setPov(ch.pov); if (view.name === 'home') renderHome(); else go('home'); }
      await shown(my); if (my !== gen) return;
       
      if (story.isGaiden && !S.carded) { const f = ch.beats.find((x) => x.msg || x.me || x.ask || x.pick); if (f && !f.pick) go('thread', f.msg || f.me || f.ask); }
      if (!S.carded) { setClock(ch.clock); if (!quick) await chapterCard(ch); S.carded = true; save(); if (quick && !story.isGaiden && ctx.toMain && ch.beats[0]?.msg && onMain(ch.beats[0].msg)) ctx.toMain(); } // 첫 문자는 메인폰 카톡으로 온다 → 메인폰에서 시작
      const b = ch.beats[S.i];
      if (!b) {
        if (story.isGaiden && (await holdScene(ch, my)) === 'STOP') return;
        // 장 끝: 화면이 꺼졌다 켜진다
        await overlay('', { cls: 'black', timeout: ctx.dev ? 300 : 1200 });
        S.ch++; S.i = 0; S.carded = false; save();
        continue;
      }
      const r = await exec(quick && b.msg ? { ...b, delay: 300 } : b, my);
      quick = false;
      if (r === 'STOP' || my !== gen) return;
      if (r && r.ending) return finish(r.ending, my);
      S.i = typeof r === 'string' ? labelIndex(ch, r) : S.i + 1;
      save();
    }
  }

  const fault = (e) => { console.error(e); if (window.reportError) window.reportError(e); };

  /* ── 진입 ───────────────────────────────────────── */
  E.mount = function (el, c, st) {
    root = el; ctx = c; base = story = window.S3Script ? window.S3Script.prepare(st) : st;
    meta = load(META, { endings: [], hidden: [], runs: 0 });
    S = load(SAVE, null);
    mainAsk = null;
    if (ctx.main) ctx.main.setup(base);
    let isNew = !S || S.ended || (S.v || 1) !== (base.version || 1);
    if (isNew) localStorage.removeItem(HOLD);
    else if (S.bare) recall(S.again);
    if (!isNew && S.refill) { if (S.mode !== 'g' && ctx.main) refill(); delete S.refill; save(); }
    else if (!isNew && S.mode !== 'g' && ctx.main && ctx.main.heal && ctx.main.heal(pastMain()) === 'new') isNew = true;
    if (isNew) S = fresh();
    else if (S.mode === 'g') { useGaiden(); if (S.pov) story.phones = { second: base.gaiden.phones[S.pov] || [] }; }
    if (window.S3Photos) window.S3Photos.sync(S.photos);
    syncX();
    E.running = true;
    view = { name: 'home', tid: null };
    pendingAsk = null;
    shell();
    marks = null;
    if (isNew) { if (window.S3Clock) window.S3Clock.reset(); if (window.S3X && window.S3X.reset) window.S3X.reset(); } else if (S.clock) setClock(S.clock);
    render();
    const my = ++gen;
    (async () => {
      if (isNew) {
         
        const pick = gaidenOpen() ? await overlay(`<div class="tool"><small>계산기</small><b>어떤 이야기를 볼까요?</b><button class="btn" data-v="m">본편 처음부터</button><button class="btn ghost" data-v="g">외전 「${esc(base.gaiden.title)}」</button></div>`, { cls: 'black' }) : 'm';
        if (my !== gen) return;
        if (pick === 'g') { useGaiden(); S = fresh(); save(); render(); }
        else if (ctx.main) ctx.main.reset(pastMain());
      }
      // (2026-12-25) 이야기 도중 난 오류는 여기서 묻혀 신고도 안 되고 화면만 멈췄다 → 신고하고(story-actions.js) 같은 자리에서 두 번까지 다시 이어 간다
      for (let left = 2; ; left--) {
        try { return await run(my); } catch (e) {
          fault(e);
          if (!left || my !== gen) return;
          await sleep(1500);
          if (my !== gen) return;
        }
      }
    })().catch(fault);
  };

   
  const spoken = (o) => (o.cut && (typeof I18N === 'undefined' || I18N.locale === 'ko') ? o.cut.map((t) => `<span class="part">${esc(F(t))}</span>`).join('') : esc(F(o.text)));

  /** 메인폰에서 '계산기' 알림을 눌렀을 때: 답을 기다리는(없으면 안 읽은) 대화방을 연다 */
  E.toWaiting = () => {
    if (!ui.views || !ui.ov.hidden) return;
    const tid = pendingAsk ? pendingAsk.tid : Object.keys(S.unread).find((t) => S.unread[t] && story.threads[t]);
    if (tid && !(view.name === 'thread' && view.tid === tid)) go('thread', tid);
  };

  E.unmount = function () {
    gen++;
    mainAsk = null;
    E.running = false;
    pendingAsk = null;
    if (ctx && ctx.nudge) ctx.nudge.clear();
  };

  /** 오류·멈춤 신고(story-actions.js)에 붙이는 이야기 자리. 글은 넣지 않는다. ask = 카톡·문자 답을 기다리는 중 */
  E.at = () => {
    if (!E.running || !S || !story) return null;
    const b = (story.chapters[S.ch] || { beats: [] }).beats[S.i];
    return { ch: S.ch, i: S.i, beat: b ? Object.keys(b).join(',') : '', mode: S.mode || '', away: !!(ctx.away && ctx.away()), ask: !!(pendingAsk || mainAsk) };
  };

  E.debug = () => ({ S, meta });
})();
