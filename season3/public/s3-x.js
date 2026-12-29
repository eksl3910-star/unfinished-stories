/* 시즌3 X 앱. 화면은 시즌2 X 앱(x.js·x.css)의 틀 그대로이고 내용은 전부 시즌3 것이다.
   · 글·답글·계정·반응은 s3-x-world.js(원고: story-src/x) 에서 온다. 이야기 시계(S3Clock)를 따라 새 글이 올라온다.
   · 이야기 속 글(engine.js 의 S.x)은 sync 로 받아 타임라인에 섞는다.
   · 답글도 하나의 글이다: 누르면 열리고, 마음·재게시·답글을 달 수 있고, 내가 답글을 달면 글쓴이가 답한다.
   · 내가 올린 글은 무슨 말을 썼는지, 무슨 사진을 붙였는지, 목격담이 퍼진 뒤인지에 따라 다른 반응이 달린다. */
(() => {
  'use strict';
  const W = window.S3XW;
  if (typeof xPosts !== 'function' || typeof X_ACCOUNTS === 'undefined' || !W) return;

  const PRE = 'tw3-', START = 1070, LEAK = 2958; // 이야기 시작 24일 17:50 · 목격담이 올라오는 26일 1:18 (24일 0시부터 센 분)
  const T = () => (window.S3Clock ? window.S3Clock.now() : START);

  /* ── 작은 도구 ── */
  const hash = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 13; return Math.imul(h, 1274126177) >>> 0; };
  const rng = (seed) => { let a = hash(seed); return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const shuffle = (l, R) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const day = (a) => new Date(2030, 11, 24, 0, Math.floor(a));
  const hm = (a) => { const t = ((Math.floor(a) % 1440) + 1440) % 1440, h = Math.floor(t / 60); return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${String(t % 60).padStart(2, '0')}`; };
  const ago = (at) => { const d = T() - at; if (d < 1) return '방금'; if (d < 60) return Math.floor(d) + '분'; if (d < 1440) return Math.floor(d / 60) + '시간'; const x = day(at), y = x.getFullYear(); return `${y === 2030 ? '' : y + '년 '}${x.getMonth() + 1}월 ${x.getDate()}일`; };
  const fullTime = (at) => { const d = day(at); return `${hm(at)} · ${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.`; };
  const stamp = (at) => { const d = day(at); return `${d.getMonth() + 1}월 ${d.getDate()}일 (${'일월화수목금토'[d.getDay()]}) ${hm(at)}`; };
  const vw = (n) => (n >= 10000 ? (n / 10000).toFixed(n < 100000 ? 1 : 0).replace('.0', '') + '만' : n.toLocaleString('ko-KR'));

  /* ── 이야기 상태 ── */
  let list = []; // 이야기 속 X 글
  const run = () => { try { return window.S3Engine.debug().S; } catch { return null; } };
  const flag = (k) => { const s = run(); return !!(s && s.flags && s.flags.includes(k)); };
  const sight = () => list.findIndex((p) => p.handle === 'user48201937');
  const heat = () => sight() >= 0;
  const TEST = { heat, quiet: () => !heat() && T() >= LEAK && !flag('plan'), public: () => list.some((p) => p.handle === 'me' && /^저희 셋이/.test(p.text)) };
  const ok = (f) => !f || f.split(',').every((k) => { const no = k[0] === '!', key = no ? k.slice(1) : k, v = TEST[key] ? TEST[key]() : flag(key); return no ? !v : v; });

  /* ── 내 계정에 남는 것 ── */
  const fresh = () => ({ likes: [], reposts: [], bookmarks: [], mine: [], replies: {}, dm: {}, readNoti: [], readDm: [], quotes: [], blocked: [], dmAccepted: [], dmDeleted: [], protected: false, lockAt: 0,
    myrep: [], following: W.FOLLOW.slice(), gone: {}, hide: [], ev: [], votes: {}, dmq: [], dmSeen: {}, told: {}, reqOk: [], reqNo: [], pin: '', grok: [], v3: 1 });
  if (xs.v3 !== 1) { for (const k of Object.keys(xs)) delete xs[k]; Object.assign(xs, fresh()); } // 시즌3 전에 남아 있던 시험 글은 지운다
  else for (const [k, v] of Object.entries(fresh())) if (xs[k] === undefined) xs[k] = v;
  xSave();
  function reset() { for (const k of Object.keys(xs)) delete xs[k]; Object.assign(xs, fresh()); xSave(); list = []; X_DMS.length = 0; }

  /* ── 계정 ── */
  const TONES = ['#8899a6', '#9fb4d8', '#c7a4d8', '#a4d8c2', '#d8c7a4', '#d8a4b4', '#a4b8a0', '#b0a8c8'];
  for (const [h, a] of Object.entries(W.A)) {
    const k = hash(h), small = a.length === 1;
    X_ACCOUNTS[PRE + h] = { name: a[0], handle: h, tone: TONES[k % TONES.length], pic: a[1] ? `assets/xpf/${a[1]}.webp` : small && k % 100 < 58 ? `assets/xpf/r_${1 + (k >>> 8) % 43}.webp` : '',
      kind: a[2] || '', fg: small ? 30 + (k >>> 5) % 610 : a[3], fr: small ? 2 + (k >>> 9) % 940 : a[4], joined: a[5] || `${2019 + (k >>> 4) % 11}.${1 + (k >>> 12) % 12}`, loc: a[6] || '', bio: a[7] || '', verified: ['press', 'ad'].includes(a[2]) || h === 'grok' };
  }
  const known = (h) => X_ACCOUNTS[PRE + h] || (X_ACCOUNTS[PRE + h] = { name: h, handle: h, tone: TONES[hash(h) % TONES.length], pic: '', kind: '', fg: 120, fr: 40, joined: '2026.3', loc: '', bio: '' });
  const avatar0 = xAvatar;
  xAvatar = function (id, cls = '') { const a = X_ACCOUNTS[id]; return a && a.pic ? `<span class="x-avatar ${cls}"><img src="${a.pic}" alt="" loading="lazy"></span>` : avatar0.apply(this, arguments); };
  const circle = new Set(W.M.flatMap((m) => m.r.map((r) => r[0])).filter((h) => h !== 'me')); // 내 글에 늘 답글을 다는 사람들

  /* ── 글 하나의 모양 ── */
  const POST = { get ago() { return ago(this.at); }, get stats() { const n = nums(this); return [n.reply, n.repost, n.like, n.views]; } };
  const mk = (o) => Object.assign(Object.create(POST), o);
  const pic3 = (id) => { const s = W.IMG[id] || [4, 3]; return { img: `assets/x3/${id}.webp`, ratio: s[0] / s[1] }; };

  const byId = new Map(), world = W.P.map((p) => {
    const id = 'xw' + hash(p.b + p.d + p.t.slice(0, 24)).toString(36);
    const o = mk({ id, by: PRE + p.b, text: p.t, at: p.d, src: p.r || [], n: p.n, cond: p.f || '', q: p.q || '', ad: !!p.ad, only: !!p.s, ans: p.a || [], tau: p.f ? 26 : 95 });
    if (p.i) Object.assign(o, pic3(p.i));
    if (p.c) o.card = { brand: W.C[p.c][0], title: W.C[p.c][1], src: W.C[p.c][0] };
    if (p.p) o.poll = p.p;
    byId.set(id, o); return o;
  });
  /* 예전에 내가 올린 글 */
  const old = W.M.map((m, i) => { const o = mk({ id: 'xm' + Math.abs(m.d), by: 'me', text: m.t, at: m.d, src: m.r, base: m.l, old: i + 1, knit: m.i === 'my-knit' }); if (m.i) Object.assign(o, pic3(m.i)); byId.set(o.id, o); return o; });
  const knit = old.find((p) => p.knit), goneEarly = () => knit && xs.gone[knit.id] != null && xs.gone[knit.id] < LEAK;
  const stale = (t) => goneEarly() && /12월 8일/.test(t); // 목격담 전에 니트 글을 지웠으면 그 글 얘기는 나오지 않는다

  /* 이야기 속 글 */
  const SR = (h, t) => (W.SR.find(([a, b]) => a === h && t.startsWith(b)) || [0, 0, []])[2];
  function story(i) {
    const p = list[i]; if (!p) return null;
    const me = p.handle === 'me', at = (window.S3Clock && window.S3Clock.parse(p.at)) ?? T();
    const o = mk({ id: PRE + i, by: me ? 'me' : PRE + p.handle, text: p.text, at, base: Number(p.likes) || 0, story: i + 1, ans: [] });
    if (p.src) { o.img = p.src; o.ratio = 3 / 4; o.tall = true; }
    if (me) { const key = 'st' + i + p.text; o.plan = plans[key] || (plans[key] = plan(p.text, '', 'heat', key, new Set())); o.src = o.plan.rx; } else o.src = SR(p.handle, p.text);
    return o;
  }
  const plans = {};
  const lastMine = (at) => { let k = -1; list.forEach((p, i) => { if (p.handle === 'me' && ((window.S3Clock && window.S3Clock.parse(p.at)) ?? 0) <= at) k = i; }); return k; };

  /* 내가 이 휴대폰으로 올린 글(m). 반응은 이야기 시계보다 빨리 온다: 진짜 6초에 1분씩 더 흐른 것으로 친다 */
  const virt = (o) => Math.max(0, T() - o.g) + Math.max(0, Date.now() - o.ts) / 6000;
  const real = (o, v) => { const e = virt(o); return o.g + Math.max(0, T() - o.g) * (e > 0 ? Math.min(1, v / e) : 1); };
  const mine = (m) => mk({ id: m.id, by: 'me', text: m.text, at: m.g, m, img: m.img, quote: m.quote, src: m.rx || [], ans: [] });

  /** id 로 글을 찾는다. 답글은 '원글_번호', 내 글을 인용한 글은 '원글q번호' */
  function get(id) {
    id = String(id || ''); let m;
    if (byId.has(id)) return byId.get(id);
    if ((m = id.match(/^tw3-(\d+)$/))) return story(+m[1]);
    if ((m = id.match(/^mr\d+$/))) { const r = xs.myrep.find((x) => x.id === id); return r ? myRep(r) : null; }
    if ((m = id.match(/^(.+)_(\d+)$/))) { const r = get(m[1]); if (!r) return null; const x = raw(r).find((y) => y.j === +m[2]); return x ? child(r, x) : null; }
    if ((m = id.match(/^(.+)q(\d+)$/))) { const r = get(m[1]); return r ? quotedBy(r).find((x) => x.id === id) || null : null; }
    if (/^me\d+$/.test(id)) { const x = xs.mine.find((y) => y.id === id); return x ? mine(x) : null; }
    if (/^ev/.test(id)) { const x = xs.ev.find((y) => y.id === id); return x ? event(x) : null; }
    return null;
  }

  /** 지금 보이는 답글 줄들 */
  function raw(p) {
    const now = T(), out = [];
    if (p.mr) return (p.mr.an || []).map((a, j) => ({ j, who: a.who, at: a.g, likes: a.l || 0, text: a.t, par: -1 })).filter((a) => a.at != null);
    const live = p.m || (p.by === 'me' && p.story) ? (p.m || { g: p.at, ts: Date.now() - (now - p.at) * 12000 }) : null;
    const cut = xs.protected && xs.lockAt ? xs.lockAt : Infinity;
    p.src.forEach((r, j) => {
      const at = live ? (r[1] <= virt(live) ? real(live, r[1]) : Infinity) : p.at + r[1];
      if (at > now || (p.by === 'me' && at > cut && !(p.m && p.m.mode === 'private')) || stale(r[3]) || xs.blocked.includes(PRE + r[0])) return;
      out.push({ j, who: r[0], at, likes: r[2], text: r[3], par: r[4] ?? -1, type: r[5] || '' });
    });
    if (p.old && heat()) for (const v of visits(p)) if (v.at <= Math.min(now, cut) && !xs.blocked.includes(PRE + v.who)) out.push(v);
    return out;
  }
  const child = (r, x) => mk({ id: `${r.id}_${x.j}`, by: x.who === 'me' ? 'me' : PRE + x.who, text: x.text, at: x.at, base: x.likes, to: x.par >= 0 ? `${r.id}_${x.par}` : r.id, root: r.id, type: x.type, src: [], ans: x.par < 0 && x.type !== 'h' ? r.ans : [] });
  const myRep = (r) => mk({ id: r.id, by: 'me', text: r.text, at: r.g, img: r.img, to: r.to, root: r.root, mr: r, base: 0, src: [], ans: [] });

  /** p 에 바로 달린 답글들 */
  function kids(p) {
    const root = p.root && !p.mr ? get(p.root) : p, out = [];
    if (root) for (const x of raw(root)) { const c = child(root, x); if (c.to === p.id || (p === root && x.par >= 0 && !raw(root).some((y) => y.j === x.par))) out.push(c); }
    for (const r of xs.myrep) if (r.to === p.id && r.g <= T() + 1) out.push(myRep(r));
    return out;
  }
  /* 목격담이 퍼진 뒤 내 옛 글까지 찾아온 사람들 */
  let visitMap = null;
  function visits(p) {
    if (!visitMap) {
      visitMap = {}; const R = rng('visit'), who = shuffle(W.KO, R); let n = 0;
      const put = (q, type, text, at) => (visitMap[q.id] = visitMap[q.id] || []).push({ j: 100 + (visitMap[q.id] || []).length, who: who[n++ % who.length], at, likes: Math.round(40 + 900 * R() ** 2), text, par: -1, type });
      const K = W.F.visit_knit, V = W.F.visit, near = old.filter((q) => !q.knit).slice(0, 6);
      K[1].forEach((t, i) => put(knit, 'h', t, LEAK + 9 + i * 6)); K[2].forEach((t, i) => put(knit, 's', t, LEAK + 21 + i * 17));
      V[1].forEach((t, i) => put(near[i % near.length], 'h', t, LEAK + 13 + i * 5)); V[2].forEach((t, i) => put(near[i % near.length], 's', t, LEAK + 26 + i * 11));
    }
    return visitMap[p.id] || [];
  }

  /* ── 숫자: 글이 올라온 뒤 시간이 지나며 늘어난다 ── */
  const CURVE = { calm: [2600, 150, .021, .0008], viral: [420000, 170, .031, .0062], heat: [470000, 160, .012, .006], private: [620, 90, .02, 0], public: [6400000, 210, .021, .0088] };
  const curve = (mode, e, k) => { const [cap, tau, l, r] = CURVE[mode], v = Math.floor(cap * k * (1 - Math.exp(-e / tau))); return { v: Math.max(1, v), l: Math.floor(v * l), r: Math.floor(v * r) }; };
  function nums(p) {
    if (!p.m && p.rx) p = mine(p); // xs.mine 에 든 그대로 물어본 것
    const now = T(), a = Math.max(0, (xs.protected && p.by === 'me' && xs.lockAt ? Math.min(now, xs.lockAt) : now) - p.at), h = hash(p.id), k = .7 + (h % 61) / 100;
    const liked = xs.likes.includes(p.id) ? 1 : 0, rt = xs.reposts.includes(p.id) ? 1 : 0;
    let L, R, V, Q = 0;
    if (p.m) {
      const c = curve(p.m.mode, virt(p.m), k); L = c.l; R = c.r; V = c.v;
      if (p.m.mode !== 'heat' && p.m.mode !== 'private' && heat()) { const x = curve('heat', Math.max(0, a - Math.max(0, LEAK - p.at)), .3); L += x.l; R += x.r; V += x.v; }
      Q = p.m.mode === 'heat' ? Math.floor(V * .0032) : 0;
    } else if (p.story && p.by === 'me') { const c = curve(/^저희 셋이/.test(p.text) ? 'public' : 'heat', a * 3, k); L = c.l; R = c.r; V = c.v; Q = Math.floor(V * .0036); }
    else if (p.old) {
      const g = 1; L = p.base * g; R = L > 200 ? Math.round(L * .04) : h % 3; V = L * (28 + h % 14);
      if (heat()) { const x = curve('heat', Math.max(0, now - LEAK), p.knit ? 1.3 : p.old < 7 ? .34 : .06); L += x.l; R += x.r; V += x.v; Q = Math.floor(x.v * .002); }
    } else if (p.story) { const f = .3 + .7 * (1 - Math.exp(-a / 24)); L = Math.round(p.base * f); R = Math.round(L * .31); Q = Math.round(L * .032); V = L * (19 + h % 12); }
    else if (p.ev) { const c = curve('heat', virt(p.ev), p.ev.k || .5); L = c.l; R = c.r; V = c.v; Q = Math.floor(V * .0009); }
    else if (p.root) { const f = 1 - Math.exp(-(a + 1) / 30); L = p.mr ? 0 : Math.round((p.base || 0) * f); R = L > 90 ? Math.round(L * (.02 + (h % 5) / 100)) : 0; V = L * (21 + h % 17) + 3 + Math.min(a, 40) * (1 + h % 3); }
    else { const f = 1 - Math.exp(-(a + .6) / p.tau); L = Math.round(p.n[0] * f); R = Math.round(p.n[1] * f); Q = Math.round(p.n[2] * f); V = L * (18 + h % 23) + R * 6 + 11; }
    const seen = p.root ? kids(p).length : raw(p).length + xs.myrep.filter((r) => r.root === p.id).length;
    return { reply: Math.max(Q, seen), repost: Math.max(R, p.by === 'me' ? quotedBy(p).length : 0) + rt, like: L + liked, views: vw(Math.max(1, Math.round(V))) };
  }
  xStats = nums;

  /* ── 내 글에 달릴 반응 고르기 ── */
  const TOPIC = W.R.map(([name, re, fl, ...v]) => ({ name, re: new RegExp(re, fl), v }));
  function forms(t) {
    const s = t.replace(/\s/g, ''), ko = (s.match(/[가-힣ㄱ-ㅎㅏ-ㅣ]/g) || []).length, out = [];
    if (!s) return out;
    if (/^[^\p{L}\p{N}]+$/u.test(s)) return ['emoji'];
    if (/[ㅠㅜ]{1,}/.test(s)) out.push('cry'); else if (/ㅋㅋ|ㅎㅎ|하하/.test(s)) out.push('laugh');
    if (/[?？]/.test(s) || /(까|나|냐|니|지|어때)$/.test(s) && s.length > 5) out.push('question');
    if (!ko && /[a-z]{3}/i.test(s)) out.push('english');
    if (s.length <= 4) out.push('short'); else if (s.length > 90) out.push('long');
    return out;
  }
  const spent = () => { const u = new Set(); for (const m of xs.mine) { (m.rx || []).forEach((r) => u.add(r[3])); (m.qx || []).forEach((r) => u.add(r[4])); } return u; }; // 앞에 올린 글에서 쓴 반응은 다시 쓰지 않는다
  /** 글 하나에 달릴 답글(rx)과 인용(qx). mode: calm 평소 · heat 목격담 뒤 · private 잠근 계정 */
  function plan(text, photo, mode, seed, used) {
    const R = rng(seed), hot = mode === 'heat', body = text.replace(/\u200b/g, '').trim(), ph = photo ? W.H[photo] : null;
    const viral = mode === 'calm' && !!ph && ph[0].some((t) => /신유/.test(t));
    const take = (l, n) => { const o = []; for (const t of shuffle(l || [], R)) { if (o.length >= n) break; if (used.has(t)) continue; used.add(t); o.push(t); } return o; };
    const ex = W.X[body], topics = TOPIC.filter((t) => t.re.test(body)).slice(0, 3), form = forms(body), F = W.F;
    const say = [], soft = [], qt = [];
    if (mode === 'private') { topics.slice(0, 1).forEach((t) => say.push(...take(t.v[0], 2))); say.push(...take(F.private[0], 3)); }
    else if (hot) {
      if (ex) { say.push(...take(ex[1], 12)); soft.push(...take(ex[2], 6)); qt.push(...take(ex[3], 5)); }
      if (photo) { say.push(...take(ph ? ph[1] : F.photo[1], 5)); soft.push(...take(F.photo[2], 2)); qt.push(...take(F.photo[3], 2)); }
      for (const t of topics) { say.push(...take(t.v[1], 6)); soft.push(...take(t.v[2], 3)); say.push(...take(t.v[0], 1)); qt.push(...take(t.v[3], 3)); }
      for (const f of form) { say.push(...take(F[f][1], 3)); soft.push(...take(F[f][2], 2)); qt.push(...take(F[f][3], 1)); }
      if (!ex) { say.push(...take(F.plain[1], topics.length ? 4 : 7)); soft.push(...take(F.plain[2], 3)); qt.push(...take(F.plain[3], 3)); }
    } else {
      if (ph) say.push(...take(ph[0], viral ? 6 : 3)); else if (photo) say.push(...take(F.photo[0], 3));
      if (viral) { say.push(...take(F.viral[0], 6)); qt.push(...take(F.viral[3], 7)); }
      for (const t of topics) say.push(...take(t.v[0], topics.length > 1 ? 3 : 5));
      for (const f of form) say.push(...take(F[f][0], topics.length ? 1 : 3));
      say.push(...take(F.plain[0], viral ? 3 : topics.length ? 1 : form.length || photo ? 2 : 4));
      if (!viral) for (const t of topics.slice(0, 1)) if (R() < .4) qt.push(...take(t.v[3], 1));
    }
    const names = hot || viral ? shuffle(W.KO, R) : [...shuffle([...circle], R), ...shuffle(W.KO, R)], en = shuffle(W.EN, R);
    let c = 0, e = 0, v = 0; const who = (t) => (/[가-힣ㄱ-ㅎ]/.test(t) || !/[a-z]{3}/i.test(t) ? names[c++ % names.length] : en[e++ % en.length]);
    const rx = [], step = () => (hot ? .25 + R() * .95 : viral ? .3 + R() * 1.1 : v < 4 ? .8 + R() * 1.6 : 1.5 + v * (.25 + R() * .5));
    // 감싸는 말은 절반쯤 앞사람 말에 답하는 모양으로 붙는다
    const gap = soft.length ? Math.max(1, Math.floor(say.length / (soft.length + 1))) : 0;
    say.forEach((t, i) => {
      v += step(); rx.push([who(t), +v.toFixed(1), Math.round(hot || viral ? 30 + 5200 * R() ** 4 : 12 * R() ** 2), t, -1, hot ? 'h' : 'n']);
      if (gap && soft.length && (i + 1) % gap === 0) { const s = soft.shift(), under = R() < .5 ? rx.length - 1 : -1; v += step(); rx.push([who(s), +v.toFixed(1), Math.round(60 + 6400 * R() ** 4), s, under, 's']); }
    });
    soft.forEach((s) => { v += step(); rx.push([who(s), +v.toFixed(1), Math.round(60 + 6400 * R() ** 4), s, -1, 's']); });
    let u = hot || viral ? 1.2 : 9; const qx = qt.map((t) => { u += (hot || viral ? .5 + R() * 2.4 : 8 + R() * 20); return [who(t), +u.toFixed(1), Math.round(hot || viral ? 200 + 14000 * R() ** 3 : 4 + 40 * R()), Math.round(hot || viral ? 60 + 5000 * R() ** 3 : R() * 4), t]; });
    return { rx, qx, viral };
  }

  /** 이 글을 인용한 글들 */
  function quotedBy(p) {
    const out = [];
    const live = p.m || (p.by === 'me' && p.story ? { g: p.at, ts: Date.now() - (T() - p.at) * 12000 } : null), qx = p.m ? p.m.qx : p.plan ? p.plan.qx : null;
    if (live && qx && !(p.m && p.m.mode === 'private')) qx.forEach((r, j) => { if (r[1] <= virt(live)) out.push(mk({ id: `${p.id}q${j}`, by: PRE + r[0], text: r[4], at: real(live, r[1]), base: r[2], n: [r[2], r[3], Math.round(r[2] * .02)], tau: 24, src: [], ans: [], quote: p.id })); });
    return out;
  }
  const allQuotes = (p) => [...quotedBy(p), ...world.filter((w) => w.q && shown(w) && quoteOf(w) === p.id), ...xs.mine.filter((m) => m.quote === p.id).map(mine), ...xs.ev.filter((e) => e.quote === p.id).map(event).filter((e) => e.at <= T())].filter((q) => !xs.blocked.includes(q.by)).sort((a, b) => b.at - a.at);
  const quoteOf = (p) => (p.quote ? p.quote : p.q === 'sighting' && heat() ? PRE + sight() : p.q === 'mine' ? (lastMine(p.at) >= 0 ? PRE + lastMine(p.at) : '') : '');

  /* 내가 한 일(글 지우기·계정 잠그기·재게시)을 보고 올라오는 글 */
  const event = (e) => mk({ id: e.id, by: PRE + e.b, text: e.text, at: virt(e) >= e.v ? real(e, e.v) : Infinity, ev: { ...e, g: e.g, ts: e.ts + e.v * 6000 }, quote: e.quote, src: [], ans: [], base: 0 });
  const LOUD = ['cap_zip_kr', 'ring_zoom', 'new_saii_40', 'two_shot_log', 'bangs_committee'], SOFT = ['stop_rt', 'saii_since_day1', 'law_3rd_year', 'dh_shield', 'mom_is_saii', 'fact_only_'].filter((h) => W.A[h]);
  function fire(kind, quote = '') {
    const L = W.F['event_' + kind]; if (!L || !heat() || (TEST.public() && kind !== 'del')) return;
    const used = new Set(xs.ev.map((e) => e.text)), R = rng(kind + Date.now()), left = (l) => shuffle(l.filter((t) => !used.has(t)), R);
    const h = left(L[1]).slice(0, 2), s = left(L[2]).slice(0, 1), by = shuffle(LOUD.filter((x) => W.A[x]), R), bs = shuffle(SOFT, R);
    [...h.map((t, i) => [by[i], t]), ...s.map((t) => [bs[0], t])].forEach(([b, text], i) => xs.ev.push({ id: `ev${Date.now()}${i}`, b, text, g: T(), ts: Date.now(), v: [.7, 2.6, 5][i], k: +(.25 + R() * .5).toFixed(2), ...(quote && i < 2 ? { quote } : {}) }));
    xSave();
  }

  /* ── 타임라인 ── */
  const shown = (p) => p.at <= T() && ok(p.cond) && !stale(p.text);
  const alive = (p) => !xs.blocked.includes(p.by) && !xs.hide.includes(p.id) && xs.gone[p.id] == null;
  let cache = null, cacheAt = 0;
  function timeline() {
    const t = Date.now(); if (cache && t - cacheAt < 350) return cache;
    const out = [];
    for (const p of world) if (!p.only && shown(p)) out.push(p);
    list.forEach((_, i) => { const p = story(i); if (p) { p.first = 1; out.push(p); if (p.by === 'me') out.push(...quotedBy(p)); } });
    for (const m of xs.mine) if (m.g <= T() + 1) { const p = mine(m); out.push(p, ...quotedBy(p)); }
    for (const e of xs.ev) { const p = event(e); if (p.at <= T()) out.push(p); }
    cache = out.filter(alive).map((p, i) => [p, i]).sort((a, b) => b[0].at - a[0].at || (b[0].first || 0) - (a[0].first || 0) || b[1] - a[1]).map((x) => x[0]); cacheAt = t;
    return cache;
  }
  const dirty = () => { cache = null; };
  xPosts = function () { return timeline(); };
  xFind = function (id) { return get(id); };
  const myPosts = () => [...timeline().filter((p) => p.by === 'me'), ...old.filter(alive)];
  function feed() {
    if (xFeed === 'for') return timeline();
    const f = new Set(xs.following.map((h) => PRE + h));
    return [...timeline().filter((p) => p.by === 'me' || f.has(p.by) || xs.reposts.includes(p.id)), ...old.filter(alive)].sort((a, b) => b.at - a.at);
  }

  /* ── 글 그리기 ── */
  let hit = null; const trOn = new Set();
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  /* 글은 줄(<br>)·@·# 마다 나뉘어 그려져서 화면 번역이 통째로 알아보지 못한다. 그리기 전에 글 전체를 먼저 옮긴다(한국어는 그대로) */
  const TL = (t) => { const s = String(t ?? '').replace(/\u200b/g, ''); return typeof I18N === 'undefined' || I18N.locale === 'ko' || !/[가-힣]/.test(s) ? s : I18N.t(s); };
  xText = function (t) {
    let h = esc(TL(t).replace(/\{me\}/g, '@' + playerId())).replaceAll('\n', '<br>');
    h = h.replace(/(^|[\s>(])@([A-Za-z0-9_]{2,24})/g, (m, a, n) => `${a}<span class="x-link" data-a="x-mention" data-id="${n}">@${n}</span>`).replace(/(^|[\s>(])(#[^\s<#&]+)/g, (m, a, n) => `${a}<span class="x-link" data-a="x-search" data-id="${n}">${n}</span>`);
    if (!hit) return h;
    const re = new RegExp(hit.map((w) => reEsc(esc(w))).join('|'), 'gi');
    return h.split(/(<[^>]+>|&#?\w+;)/).map((s) => (/^(<|&#?\w+;$)/.test(s) ? s : s.replace(re, '<b class="x-hit">$&</b>'))).join('');
  };
  const tr = (p) => { const t = W.T[p.text]; if (!t || (typeof I18N !== 'undefined' && I18N.locale && I18N.locale !== 'ko')) return ''; return trOn.has(p.id) ? `<div class="x-tr"><small>${xi('grok')}한국어로 번역됨 ${B('x-tr', '원문 보기', `data-id="${p.id}"`)}</small><span class="x-text">${xText(t)}</span></div>` : `<div class="x-tr">${B('x-tr', '게시물 번역하기', `data-id="${p.id}"`)}</div>`; };
  function pollHTML(p) {
    const [opts, meta] = p.poll, v = xs.votes[p.id], end = p.at + 1440, now = T(), done = now >= end, open = v !== undefined || done, top = Math.max(...opts.map((o) => o[1])), left = end - now;
    return `<div class="x-poll ${open ? 'open' : ''}">${opts.map(([t, n], i) => (open ? `<div class="${n === top ? 'top' : ''}"><i style="width:${n}%"></i><span>${esc(t)}${v === i ? xi('verified', true) : ''}</span><b>${n}%</b></div>` : B('x-vote', esc(t), `data-id="${p.id}~${i}"`))).join('')}<small>${esc(meta)} · ${done ? '최종 결과' : left > 60 ? Math.floor(left / 60) + '시간 남음' : Math.ceil(left) + '분 남음'}</small></div>`;
  }
  function quoteCard(id) {
    const q = get(id);
    if (!q || xs.gone[id] != null) return `<div class="x-quote x-quote-gone">이 게시물은 작성자에 의해 삭제되었습니다.</div>`;
    const a = xAccount(q.by);
    return B('x-post', `<span class="x-quote-head">${xAvatar(q.by, 'sm')}${xName(q.by)}<small>@${esc(a.handle)} · ${esc(q.ago)}</small></span><span class="x-quote-title">${esc(TL(q.text).replace(/\{me\}/g, '@' + playerId())).replaceAll('\n', '<br>')}</span>${q.img ? `<img class="x-quote-img" src="${esc(q.img)}" alt="" loading="lazy">` : ''}`, `data-id="${q.id}" class="x-quote x-quote-mine"`);
  }
  const media0 = xMedia;
  xMedia = function (p) {
    if (!p) return '';
    let h = '';
    if (p.img) h += `<div class="x-media x-fit" ${p.ratio ? `style="aspect-ratio:${Math.max(p.ratio, .75).toFixed(3)}"` : ''}><img src="${esc(p.img)}" alt="" loading="lazy"></div>`;
    if (p.card) h += media0({ card: p.card });
    if (p.poll) h += pollHTML(p);
    const q = quoteOf(p); if (q) h += quoteCard(q);
    return h;
  };
  function row(p, o = {}) {
    if (typeof o !== 'object') o = {};
    const a = xAccount(p.by), to = p.to && !o.reply ? get(p.to) : null;
    const why = o.pin ? xi('pin') + '메인에 올림' : !o.reply && o.feed && xs.reposts.includes(p.id) ? xi('repost') + '재게시함' : '';
    return `<article class="x-post${o.reply ? ' x-reply-full' : ''}${o.line ? ' x-line' : ''}${o.up ? ' x-up' : ''}${why ? ' has-why' : ''}${o.now ? ' x-now' : ''}" data-row="${p.id}">${why ? `<p class="x-why">${why}</p>` : ''}${B('x-profile', xAvatar(p.by), `data-id="${p.by}" aria-label="${esc(a.name)} 프로필"`)}<div class="x-body">${B('x-post', `<span class="x-meta">${xName(p.by)}<span class="x-handle">@${esc(a.handle)} · ${p.ad ? '광고' : esc(p.ago)}</span></span>${to ? `<span class="x-reply-to">@${esc(xAccount(to.by).handle)} 님에게 보내는 답글</span>` : ''}<span class="x-text">${xText(p.text)}</span>`, `data-id="${p.id}" class="x-post-open"`)}${tr(p)}${xMedia(p)}${xActions(p)}</div>${B('x-post-menu', xi('more'), `data-id="${p.id}" class="x-row-more" aria-label="더 보기"`)}</article>`;
  }
  xRow = row;
  /* 답글 한 갈래: 답글과 거기 달린 답글을 줄로 잇는다 */
  const chain = (c, n = 6) => { const out = [c]; for (const k of kids(c).sort((a, b) => a.at - b.at)) { if (out.length >= n) break; out.push(...chain(k, n - out.length)); } return out; };
  const thread = (c) => { const l = chain(c), more = kids(c).length > 1 && l.length >= 6; return l.map((p, i) => row(p, { reply: 1, line: i < l.length - 1, up: i > 0 })).join('') + (more ? `<div class="x-morerep">${B('x-post', '답글 더 보기', `data-id="${c.id}"`)}</div>` : ''); };

  /* ── 화면 사이 오가기: 탭마다 보던 화면과 자리를 기억한다 ── */
  const nav = [], tabs = {}; let here = null, count = 40;
  const box = () => S.querySelector('.x-page .x-scroll');
  const keep = () => { if (here && current === 'x' && S.querySelector('.x-page')) { here.top = box() ? box().scrollTop : 0; here.count = count; } };
  /** 화면 하나를 그린다. 전에 보던 화면이면 그때 자리로 */
  function show(v) {
    here = v;
    const f = VIEW.get(v.fn); if (f) f(v); else v.fn(v.arg);
    const b = box(); if (!b) return;
    if (v.top != null) b.scrollTop = v.top; else if (!b.classList.contains('x-room') && b.id !== 'x-dm-scroll') b.scrollTop = 0;
  }
  function go(fn, arg) { if (current === 'x' && here) { keep(); nav.push(here); if (nav.length > 30) nav.shift(); } else nav.length = 0; show({ fn, arg }); }
  function root(fn) { nav.length = 0; show({ fn }); }
  function back() { motionBack = true; const v = nav.pop(); if (v) show(v); else TAB[xTab](); }
  const again = () => { if (here && current === 'x') { keep(); dirty(); show(here); } };
  // 화면마다 다른 이름을 주어 글에서 글로 들어갈 때도 옆으로 밀려 들어오게 한다 (launcher.js 가 읽는다)
  window.spatialKey = (r) => (r.classList.contains('x-page') && here ? `x${nav.length}:${xTab}:${here.fn.name}:${here.arg || ''}` : '');

  /* 홈 */
  function homeView(n) {
    xTab = 'home'; count = Math.max(40, n || 40);
    const l = feed();
    xPage(`<header class="x-top">${xMeButton()}<span class="x-logo">${xi('x', true)}</span><span class="x-top-gap"></span></header><div class="x-feedtabs">${B('x-feed', '추천' + xi('down'), `data-id="for" class="${xFeed === 'for' ? 'on' : ''}"`)}${B('x-feed', '팔로우 중', `data-id="following" class="${xFeed === 'following' ? 'on' : ''}"`)}${B('x-feed-add', xi('plus'), 'class="x-feed-add" aria-label="피드 추가"')}</div><div class="content x-scroll">${l.slice(0, count).map((p) => row(p, { feed: 1 })).join('')}</div>`, { cls: 'x-home' });
    xShownIds = new Set(l.map((p) => p.id)); xBindPull(); lazy(l, { feed: 1 });
  }
  xHome = function () { root(xHome); };
  xFeedIds = function () { return S.querySelector('.x-page.x-home') ? feed().map((p) => p.id) : [...xShownIds]; };
  /* 아래로 내리면 이어서 더 그린다 */
  function lazy(l, o) { const b = box(); if (!b) return; b.addEventListener('scroll', () => { if (count >= l.length || b.scrollTop + b.clientHeight < b.scrollHeight - 900) return; b.insertAdjacentHTML('beforeend', l.slice(count, count + 30).map((p) => row(p, o)).join('')); count += 30; }, { passive: true }); }
  xRefresh = () => again();

  /* 글 하나 */
  let sort = 'rel';
  const SORT = { rel: '관련 있음', new: '최신순', like: '마음에 들어요 순' };
  const order = (l, p) => l.slice().sort((a, b) => (sort === 'new' ? b.at - a.at : sort === 'like' ? nums(b).like - nums(a).like : (b.mr ? 1e9 : b.by === p.by ? 1e6 : nums(b).like) - (a.mr ? 1e9 : a.by === p.by ? 1e6 : nums(a).like) || a.at - b.at));
  function detail(id) {
    const p = get(id); if (!p) return;
    xPostId = id; const a = xAccount(p.by), up = [];
    for (let q = p.to && get(p.to), i = 0; q && i < 8; q = q.to && get(q.to), i++) up.unshift(q);
    const h = p.by.slice(PRE.length), fb = p.by !== 'me' && !xs.following.includes(h) ? B('x-follow', '팔로우', `data-id="${p.by}" class="x-white x-dfollow"`) : '';
    current = 'x';
    render(`<div class="app-page x-page"><header class="x-top x-detail-top">${B('x-back', xi('back'), 'aria-label="뒤로"')}<h1>게시</h1>${B('x-post-menu', xi('more'), `data-id="${id}" aria-label="더 보기"`)}</header><div class="content x-scroll">${up.map((q) => row(q, { reply: 1, line: 1 })).join('')}<article class="x-detail" data-detail="${id}">${fb}${B('x-profile', `${xAvatar(p.by)}<span>${xName(p.by)}<small>@${esc(a.handle)}</small></span>`, `data-id="${p.by}" class="x-detail-author"`)}<p class="x-detail-text">${xText(p.text)}</p>${tr(p)}${xMedia(p)}<p class="x-detail-time">${esc(fullTime(p.at))} · 조회 <b>${esc(nums(p).views)}</b>${typeof I18N === 'undefined' || I18N.locale === 'ko' ? '회' : ''}</p>${xActions(p, true)}<div class="x-related">${B('x-sort', SORT[sort] + xi('down'), `data-id="${id}"`)}${B('x-quotes', '인용 조회하기 ›', `data-id="${id}"`)}</div></article><div id="x-kids">${order(kids(p), p).map(thread).join('')}</div></div>${B('x-reply', `${xAvatar('me', 'sm')}<span>답글 게시하기</span>`, `data-id="${id}" class="x-reply-bar"`)}${xTabbar()}</div>`, 'white');
    if (up.length) { const b = box(), d = S.querySelector('.x-detail'); b.classList.add('x-room'); b.scrollTop = Math.max(0, d.offsetTop - b.offsetTop - 62); }
  }
  xDetail = function (id) { if (get(id)) go(detail, id); };
  function quotesPage(id) {
    const p = get(id), l = p ? allQuotes(p) : [];
    xPage(`<header class="x-top x-detail-top">${B('x-back', xi('back'), 'aria-label="뒤로"')}<h1>인용</h1><span class="x-top-gap"></span></header><div class="content x-scroll">${l.length ? l.map((q) => row(q)).join('') : '<div class="x-empty"><b>아직 인용이 없습니다</b><p>이 게시물을 인용한 글이 여기에 표시됩니다.</p></div>'}</div>`, { fab: '' });
  }

  /* 프로필 */
  let tab = 0;
  const COVER = { fan: 'assets/weverse/html-hero.webp' };
  const followers = () => { // 26일 1시 40분까지는 2,341명 그대로. 목격담이 퍼진 뒤에 는다
    const cut = xs.protected && xs.lockAt ? xs.lockAt : Infinity, t = Math.min(T(), cut), pub = list.findIndex((p) => p.handle === 'me' && /^저희 셋이/.test(p.text));
    let n = 2341 + xs.reqOk.length; if (heat() && t > 2980) n += Math.round(17500 * (1 - Math.exp(-(t - 2980) / 230)));
    if (pub >= 0) { const at = story(pub).at; if (t > at) n += Math.round(168000 * (1 - Math.exp(-(t - at) / 260))); }
    return n;
  };
  const count3 = (n) => (n >= 100000 ? vw(n) : n.toLocaleString('ko-KR'));
  const wrote = (id) => { // 이 사람이 쓴 답글
    const h = id === 'me' ? 'me' : id.slice(PRE.length), out = [], see = (p) => { for (const x of raw(p)) if (x.who === h) out.push(child(p, x)); };
    for (const p of [...timeline(), ...old.filter(alive)]) if ((p.src && p.src.some((r) => r[0] === h)) || (p.old && heat())) see(p);
    if (id === 'me') for (const r of xs.myrep) out.push(myRep(r));
    return out.sort((a, b) => b.at - a.at).slice(0, 60);
  };
  function profile(id) {
    const me = id === 'me', a = xAccount(id), h = me ? '' : id.slice(PRE.length), posts = me ? [...myPosts(), ...xs.reposts.map(get).filter((p) => p && p.by !== 'me')].sort((x, y) => y.at - x.at) : [...timeline(), ...world.filter((p) => p.only && p.by === id && shown(p) && alive(p))].filter((p) => p.by === id).sort((x, y) => y.at - x.at);
    const pin = me && xs.pin ? get(xs.pin) : null, on = xs.following.includes(h), fg = me ? xs.following.length : a.fg, fr = me ? followers() : a.fr + (on && !W.FOLLOW.includes(h) ? 1 : 0), dm = !me && dms().find((d) => d.by === id && !d.request);
    const body = tab === 1 ? wrote(id).map((p) => { const t = get(p.to); return (t ? row(t, { reply: 1, line: 1 }) : '') + row(p, { reply: 1, up: 1 }); }).join('') : (tab === 2 ? posts.filter((p) => p.img && p.by === id) : tab === 3 ? xs.likes.map(get).filter(Boolean).reverse() : posts.filter((p) => !pin || p.id !== pin.id)).map((p) => row(p, { feed: me })).join('');
    const none = ['아직 게시물이 없습니다', '아직 답글이 없습니다', '아직 미디어가 없습니다', '아직 마음에 들어요를 누른 게시물이 없습니다'][tab], j = a.joined ? a.joined.split('.') : ['2024', '4'], cover = me ? 'assets/story3/u-fog.webp' : COVER[a.kind] && hash(h) % 3 === 0 ? COVER[a.kind] : '';
    current = 'x';
    render(`<div class="app-page x-page"><header class="x-top x-detail-top">${B('x-back', xi('back'), 'aria-label="뒤로"')}<h1>${esc(a.name)}<small class="x-pcount">게시물 ${(me ? posts.length : Math.max(posts.length, 1 + (hash(h) >>> 6) % (a.kind ? 9000 : 700))).toLocaleString('ko-KR')}개</small></h1>${me ? '<span class="x-top-gap"></span>' : B('x-acc-menu', xi('more'), `data-id="${id}" aria-label="더 보기"`)}</header><div class="content x-scroll"><div class="x-banner" style="--x-tone:${a.tone || '#333'}">${cover ? `<img src="${cover}" alt="">` : ''}</div><div class="x-profile-head">${xAvatar(id, 'big')}<span class="x-pbtns">${dm ? B('x-dm', xi('mail'), `data-id="${dm.id}" class="x-pmail" aria-label="쪽지"`) : ''}${me ? B('x-edit', '프로필 수정', 'class="x-outline"') : B('x-follow', on ? '팔로잉' : '팔로우', `data-id="${id}" class="${on ? 'x-outline' : 'x-white'}"`)}</span></div><div class="x-profile-info">${xName(id)}<small>@${esc(a.handle)}${!me && circle.has(h) ? '<i class="x-mut">나를 팔로우합니다</i>' : ''}</small>${a.bio ? `<p class="x-bio">${xText(a.bio)}</p>` : ''}<p class="x-pmeta">${a.loc ? `<span>${xi('pin')}${esc(a.loc)}</span>` : ''}<span><svg class="x-ico" viewBox="0 0 24 24"><path d="M4 6h16v14H4ZM4 10h16M8 3v5M16 3v5"/></svg>가입일: ${j[0]}년 ${j[1]}월</span></p><p class="x-follow-n">${me ? B('x-people', `<b>${fg}</b> 팔로우 중`, 'data-id="following"') : `<b>${count3(fg)}</b> 팔로우 중`}　${me ? B('x-people', `<b><span data-x-followers>${count3(fr)}</span></b> 팔로워`, 'data-id="followers"') : `<b>${count3(fr)}</b> 팔로워`}</p></div><div class="x-feedtabs">${['게시물', '답글', '미디어', ...(me ? ['마음에 들어요'] : [])].map((t, i) => B('x-ptab', t, `data-id="${i}" class="${i === tab ? 'on' : ''}"`)).join('')}</div>${pin && tab === 0 ? row(pin, { pin: 1 }) : ''}${body || (pin && tab === 0 ? '' : `<div class="x-empty"><b>${none}</b></div>`)}</div>${xTabbar()}</div>`, 'white');
  }
  xProfile = function (id) { tab = 0; go(profile, id); };
  function people(which) {
    const l = which === 'following' ? xs.following : [...circle, ...W.KO.filter((h) => !circle.has(h))].slice(0, 90);
    xPage(`<header class="x-top x-detail-top">${B('x-back', xi('back'), 'aria-label="뒤로"')}<h1>${esc(state.name || '나')}</h1><span class="x-top-gap"></span></header><div class="x-feedtabs two">${B('x-people-tab', '팔로워', `data-id="followers" class="${which === 'followers' ? 'on' : ''}"`)}${B('x-people-tab', '팔로우 중', `data-id="following" class="${which === 'following' ? 'on' : ''}"`)}</div><div class="content x-scroll">${l.map(person).join('')}</div>`, { fab: '' });
  }
  const person = (h) => { const a = known(h), on = xs.following.includes(h); return `<article class="x-post x-person">${B('x-profile', xAvatar(PRE + h), `data-id="${PRE + h}" aria-label="${esc(a.name)} 프로필"`)}<div class="x-body">${B('x-profile', `<span class="x-pname">${xName(PRE + h)}</span><span class="x-handle">@${esc(h)}${circle.has(h) ? '<i class="x-mut">나를 팔로우합니다</i>' : ''}</span>${a.bio ? `<span class="x-text">${esc(TL(a.bio)).replaceAll('\n', ' ')}</span>` : ''}`, `data-id="${PRE + h}" class="x-post-open"`)}</div>${B('x-follow', on ? '팔로잉' : '팔로우', `data-id="${PRE + h}" class="${on ? 'x-outline' : 'x-white'}"`)}</article>`; };

  /* 검색·트렌드 */
  let find = '인기';
  const norm = (s) => String(s).toLowerCase().replace(/[#_@"“”'‘’.,!?…·()]/g, ' ').replace(/\s+/g, ' ').trim();
  const both = (t) => { const k = TL(t); return k === t ? t : t + ' ' + k; }; // 다른 나라 말로 하는 사람은 옮긴 글로도 찾을 수 있다
  function search(q) {
    const words = norm(q).split(' ').filter(Boolean); if (!words.length) return { words, posts: [], users: [] };
    const has = (t) => { const s = norm(t), c = s.replace(/ /g, ''); return words.every((w) => s.includes(w) || c.includes(w)); };
    const tops = [...timeline(), ...world.filter((p) => p.only && shown(p) && alive(p)), ...old.filter(alive)], posts = tops.filter((p) => has(both(p.text).replaceAll('{me}', playerId()) + ' ' + both(xAccount(p.by).name) + ' ' + xAccount(p.by).handle + ' ' + (p.card ? both(p.card.title) : '')));
    const seen = new Set(posts.map((p) => p.id));
    for (const p of tops) for (const x of raw(p)) if (posts.length < 160 && has(both(x.text))) { const c = child(p, x); if (!seen.has(c.id)) { seen.add(c.id); posts.push(c); } }
    const users = Object.keys(W.A).filter((h) => has(h + ' ' + both(W.A[h][0]) + ' ' + both(W.A[h][7] || '')));
    return { words, posts, users };
  }
  const trends = () => { const now = T(), g = W.TR.filter((t) => t.a <= now && now < t.z && ok(t.f)); return (g.at(-1) || W.TR[0]).l.filter((t) => ok(t[3])); };
  const news = () => W.N.filter((n) => n[0] <= T() && ok(n[4])).slice().reverse();
  const trendRow = ([topic, meta, n], i, num) => `<div class="x-trend">${B('x-search', `<small>${num ? i + 1 + ' · ' : ''}${esc(meta)}</small><b>${esc(topic)}</b>${n ? `<small>게시물 ${esc(n)}개</small>` : ''}`, `data-id="${esc(topic)}" class="x-trend-open"`)}${B('x-trend-more', xi('more'), 'class="x-row-more" aria-label="더 보기"')}</div>`;
  const newsRow = ([, title, meta, q], i) => { const f = hashFaces(q || title); return B('x-search', `<b>${esc(title)}</b><small class="x-news-meta"><span class="x-n-faces">${f}</span>${esc(meta)}</small>`, `data-id="${esc(q || title)}" class="x-trend"`); };
  const hashFaces = (q) => shuffle(Object.keys(W.A).filter((h) => W.A[h][1]), rng(q)).slice(0, 3).map((h) => xAvatar(PRE + h, 'sm')).join('');
  xExploreBody = function () {
    if (xQuery) {
      const r = search(xQuery), by = (f) => r.posts.slice().sort(f);
      const l = find === '최신' ? by((a, b) => b.at - a.at) : find === '미디어' ? r.posts.filter((p) => p.img) : by((a, b) => nums(b).like - nums(a).like);
      hit = r.words.length ? [...new Set([...r.words, ...norm(TL(xQuery)).split(' ').filter(Boolean)])] : null;
      try {
        if (find === '사용자') return r.users.map(person).join('') || none();
        const u = find === '인기' && r.users.length ? `<p class="x-set-head x-sec">사용자</p>${r.users.slice(0, 2).map(person).join('')}` : '';
        return u + l.slice(0, 80).map((p) => row(p)).join('') || none();
      } finally { hit = null; }
    }
    const t = trends(), n = news();
    if (xExplore === '뉴스') return n.map(newsRow).join('');
    if (xExplore === '스포츠') return W.SP.map((s, i) => trendRow(s, i)).join('');
    if (xExplore === '엔터테인먼트') return [...n.filter((x) => /엔터/.test(x[2])).map(newsRow), ...t.filter((x) => /K-POP|엔터|음악|영화/.test(x[1])).map((x, i) => trendRow(x, i))].join('');
    if (xExplore === '실시간 트렌드') return `<div class="x-global"><b>글로벌 트렌드</b><p>가장 인기 있는 게시물</p>${B('x-global', '둘러보기', 'class="x-outline"')}</div>${t.map((x, i) => trendRow(x, i, true)).join('')}`;
    return `${n.length ? `<h2 class="x-sec">오늘의 뉴스</h2>${n.slice(0, 3).map(newsRow).join('')}<h2 class="x-sec">회원님을 위한 트렌드</h2>` : ''}${t.map((x, i) => trendRow(x, i)).join('')}`;
  };
  const none = () => `<div class="x-empty"><b>"${esc(TL(xQuery))}"에 대한 결과 없음</b><p>다른 용어를 검색해 보세요.</p></div>`;
  function exploreView() {
    xTab = 'explore';
    xPage(`<header class="x-top x-search-top">${xQuery ? B('x-back', xi('back'), 'class="x-sback" aria-label="뒤로"') : xMeButton()}<form id="x-search-form" class="x-searchbox">${xi('search')}<input id="x-search-input" placeholder="검색" value="${esc(TL(xQuery))}" autocomplete="off" enterkeyhint="search" aria-label="검색"></form>${B('x-settings', xi('gear'), 'aria-label="설정"')}</header><div class="x-scrolltabs">${(xQuery ? ['인기', '최신', '사용자', '미디어'] : ['탐색', '실시간 트렌드', '뉴스', '스포츠', '엔터테인먼트']).map((t) => B(xQuery ? 'x-find-tab' : 'x-explore-tab', (t === '실시간 트렌드' && xExplore === t ? xi('trend') : '') + t, `data-id="${t}" class="${(xQuery ? find : xExplore) === t ? 'on' : ''}"`)).join('')}</div><div class="content x-scroll">${xExploreBody()}</div>`, xQuery ? { fab: '' } : {});
    $('#x-search-form').addEventListener('submit', (e) => { e.preventDefault(); const q = $('#x-search-input').value.trim(); if (q) extraActions['x-search'](q); });
  }
  xExploreView = function () { root(xExploreView); };
  function searchPage(q) { xQuery = q; exploreView(); }

  /* 알림 */
  const dec = (n) => old.find((p) => { const d = day(p.at); return d.getMonth() === 11 && d.getDate() === n; });
  function notis() {
    const now = T(), out = [], cut = xs.protected && xs.lockAt ? xs.lockAt : Infinity;
    W.NO.forEach(([at, kind, target, h, n], i) => { const p = target ? dec(+target.replace(/\D/g, '')) : null; if (at > now || (target && (!p || !alive(p)))) return; out.push({ id: 'nw' + i, at, kind, by: PRE + h, count: n, post: p && p.id }); });
    const group = (p, kind, n, at, key) => { if (n > 0) out.push({ id: `${key}-${p.id}-${Math.floor(Math.log2(n + 1))}`, at, kind, by: PRE + W.KO[hash(p.id + kind) % W.KO.length], count: n - 1, post: p.id }); };
    for (const p of myPosts().filter((x) => !x.old)) {
      const n = nums(p), e = p.m ? virt(p.m) : (now - p.at) * 3, end = p.m ? now : Math.min(now, p.at + 60);
      group(p, 'like', n.like - (xs.likes.includes(p.id) ? 1 : 0), Math.min(end, cut), 'nl'); if (e > 3) group(p, 'repost', n.repost - (xs.reposts.includes(p.id) ? 1 : 0), Math.min(end, cut) - .1, 'nr');
      const q = quotedBy(p); if (q.length) out.push({ id: `nq-${p.id}-${q.length}`, at: q.at(-1).at, kind: 'quote', by: q.at(-1).by, count: q.length - 1, post: p.id });
      raw(p).filter((x) => x.par < 0).slice(-14).forEach((x) => out.push({ id: 'na' + p.id + '_' + x.j, at: x.at, kind: 'mention', post: p.id + '_' + x.j }));
    }
    if (heat()) {
      for (const p of old.slice(0, 7).filter(alive)) for (const v of visits(p)) if (v.at <= Math.min(now, cut)) out.push({ id: `na${p.id}_${v.j}`, at: v.at, kind: 'mention', post: `${p.id}_${v.j}` });
      if (alive(knit) && now > LEAK + 16) group(knit, 'like', Math.max(0, nums(knit).like - knit.base), Math.min(now, LEAK + 110, cut), 'nl');
      const f = followers() - 2341; if (f > 0) out.push({ id: 'nf' + Math.floor(Math.log2(f)), at: Math.min(now, cut), kind: 'follow', by: PRE + W.KO[f % W.KO.length], count: f - 1 });
    }
    for (const p of timeline()) { if (p.by !== 'me' && p.text.includes('{me}')) out.push({ id: 'nm' + p.id, at: p.at, kind: 'mention', post: p.id }); }
    for (const r of xs.myrep) (r.an || []).forEach((x, k) => { if (x.g != null) out.push({ id: `na${r.id}_${k}`, at: x.g, kind: 'mention', post: `${r.id}_${k}` }); });
    return out.filter((n) => !xs.blocked.includes(n.by)).sort((a, b) => b.at - a.at).slice(0, 90);
  }
  const unread = (l) => l.filter((n) => n.at >= START && !xs.readNoti.includes(n.id));
  const NTXT = { like: '회원님의 게시물을 마음에 들어 합니다', repost: '회원님의 게시물을 재게시했습니다', quote: '회원님의 게시물을 인용했습니다', follow: '회원님을 팔로우했습니다' };
  xNotiRow = function (n) {
    if (n.kind === 'mention') { const p = get(n.post); return p ? `<div class="x-noti-mention">${row(p)}</div>` : ''; }
    const a = xAccount(n.by), p = n.post && get(n.post), more = Math.min(4, n.count || 0), seed = hash(n.id), faces = [n.by, ...Array.from({ length: more }, (_, i) => PRE + W.KO[(seed + i * 17) % W.KO.length])];
    const ico = { like: `<span class="x-n-ico like">${xi('heart', true)}</span>`, repost: `<span class="x-n-ico rt">${xi('repost')}</span>`, quote: `<span class="x-n-ico">${xi('quote')}</span>`, follow: `<span class="x-n-ico follow">${xi('follow', true)}</span>` }[n.kind];
    return B(p ? (n.kind === 'quote' ? 'x-quotes' : 'x-post') : n.count > 1 ? 'x-people' : 'x-profile', `${ico}<span class="x-n-body"><span class="x-n-faces">${faces.map((f) => xAvatar(f, 'sm')).join('')}</span><span class="x-n-text"><b>${esc(a.name)}</b>님${n.count ? ` 외 ${n.count.toLocaleString('ko-KR')}명이` : '이'} ${NTXT[n.kind]} <i class="x-sub">· ${esc(ago(n.at))}</i></span>${p ? `<span class="x-noti-quote">${esc(TL(p.text)).slice(0, 90) || '사진'}</span>` : ''}</span>`, `data-id="${p ? p.id : n.count > 1 ? 'followers' : n.by}" class="x-noti"`);
  };
  function notiView() {
    xTab = 'noti'; const all = notis(), un = unread(all), l = xNotiTab === 'mention' ? all.filter((n) => n.kind === 'mention') : all, rq = requests().length;
    xPage(`<header class="x-top">${xMeButton()}<span class="x-title">알림</span>${B('x-settings', xi('gear'), 'aria-label="설정"')}</header><div class="x-feedtabs two">${B('x-noti-tab', xi('bell') + '모두', `data-id="all" class="${xNotiTab === 'all' ? 'on' : ''}"`)}${B('x-noti-tab', '멘션', `data-id="mention" class="${xNotiTab === 'mention' ? 'on' : ''}"`)}</div><div class="content x-scroll">${rq && xNotiTab === 'all' ? B('x-requests', `<span class="x-n-ico follow">${xi('follow', true)}</span><span><b>팔로우 요청</b><small>${askCount().toLocaleString('ko-KR')}개의 요청 대기 중</small></span>`, 'class="x-noti priv-entry"') : ''}${l.length ? l.map(xNotiRow).join('') : '<div class="x-empty"><b>아직 아무것도 없습니다</b><p>누군가 내 계정을 멘션하면 여기에서 확인할 수 있습니다.</p></div>'}</div>`);
    const u = new Set(un.map((n) => n.id)); if (u.size) { xs.readNoti = [...xs.readNoti, ...u].slice(-600); xSave(); }
  }
  xNotifications = function () { root(xNotifications); };
  /* 잠근 동안 쌓이는 팔로우 요청 */
  const askCount = () => (xs.protected && xs.lockAt && heat() ? Math.max(0, Math.round(2600 * (1 - Math.exp(-Math.max(0, T() - Math.max(xs.lockAt, 2980)) / 190))) + 3 - xs.reqOk.length - xs.reqNo.length) : 0);
  const requests = () => { const n = askCount(); return n ? shuffle(W.KO.filter((h) => !circle.has(h)), rng('ask')).slice(0, Math.min(50, n + xs.reqOk.length + xs.reqNo.length)).filter((h) => !xs.reqOk.includes(h) && !xs.reqNo.includes(h)) : []; };
  function requestPage() {
    xPage(`<header class="x-top x-detail-top">${B('x-back', xi('back'), 'aria-label="뒤로"')}<h1>팔로우 요청</h1><span class="x-top-gap"></span></header><div class="content x-scroll priv-list x">${requests().map((h) => `<div class="priv-req" data-req="${h}">${xAvatar(PRE + h, 'sm')}<span><b>${esc(known(h).name)}</b><small>@${esc(h)}</small></span>${B('x-req', '수락', `data-id="1~${h}" class="priv-ok"`)}${B('x-req', '거절', `data-id="0~${h}" class="priv-no"`)}</div>`).join('') || '<p class="priv-empty">팔로우 요청 없음</p>'}</div>`, { fab: '' });
  }

  /* 쪽지 */
  function dms() {
    const now = T(), by = new Map();
    for (const d of W.D) {
      if (d.d > now || !ok(d.f)) continue;
      const g = by.get(d.b) || { id: 'dm3-' + d.b, by: PRE + d.b, lines: [], ans: [], parts: 0, request: d.k === 'request' };
      g.lines.push(['time', stamp(d.d)]); d.l.forEach((l) => g.lines.push(Array.isArray(l) ? ['me', l[1]] : ['them', l]));
      g.at = d.d; g.parts++; g.ans = d.a.length ? d.a : g.ans; g.tr = d.tr || g.tr; by.set(d.b, g);
    }
    return [...by.values()].filter((g) => !xs.blocked.includes(g.by)).map((g) => {
      const sent = xs.dm[g.id] || [], last = sent.at(-1), at = Math.max(g.at, last && last.g != null ? last.g : 0);
      const lastMe = last ? !last.them : g.lines.at(-1)[0] === 'me';
      return { ...g, at, ago: ago(at), read: lastMe || at < START };
    }).sort((a, b) => b.at - a.at);
  }
  function fill() { // 시즌2 쪽지 화면이 읽는 목록을 지금 것으로 바꾼다
    const l = dms(); let ch = false;
    for (const d of l) if ((xs.dmSeen[d.id] || 0) < d.parts) { xs.dmSeen[d.id] = d.parts; xs.readDm = xs.readDm.filter((x) => x !== d.id); ch = true; }
    if (ch) xSave();
    X_DMS.splice(0, X_DMS.length, ...l); return l;
  }
  xLive = (l) => l.slice();
  const isReq = (d) => d.request && !xs.dmAccepted.includes(d.id);
  const lastLine = (d) => { const m = (xs.dm[d.id] || []).at(-1); if (m) return (m.them ? '' : '나: ') + m.t; const l = d.lines.at(-1); return (l[0] === 'me' ? '나: ' : '') + l[1]; };
  xDmRows = function () {
    const l = fill().filter((d) => !xs.dmDeleted.includes(d.id)), req = l.filter(isReq), un = (d) => !d.read && !xs.readDm.includes(d.id), n = req.filter(un).length;
    return (req.length ? B('x-dm-requests', `<span class="xr-ico">${xi('mail')}</span><span class="x-dm-copy"><span><b>쪽지 요청</b>${n ? `<small class="xr-count">${n}</small>` : ''}</span><p>${esc(xAccount(req[0].by).name)}님${req.length > 1 ? ` 외 ${req.length - 1}명` : ''}이 쪽지를 보냈습니다</p></span>`, 'class="x-dm-row xr-entry"') : '')
      + l.filter((d) => !isReq(d)).map((d) => B('x-dm', `${xAvatar(d.by)}<span class="x-dm-copy"><span><b>${esc(xAccount(d.by).name)} <i class="x-sub">@${esc(xAccount(d.by).handle)}</i></b><small class="${un(d) ? 'x-unread' : ''}">${esc(d.ago)}</small></span><p class="${un(d) ? 'x-unread' : ''}">${esc(lastLine(d))}</p></span>`, `data-id="${d.id}" class="x-dm-row ${un(d) ? 'has-dot' : ''}"`)).join('');
  };
  const chat0 = xChat; xChat = function () { root(xChat); };
  const chatView = () => { fill(); chat0(); };
  xJoined = function (d) { const a = xAccount(d.by), j = (a.joined || '2026.1').split('.'); return { joined: `${j[0]}년 ${j[1]}월에 가입함`, followers: count3(a.fr || 0) }; };
  xDmThread = function (d, id) {
    let out = '', prev = '', at = null;
    const time = (t) => { out += `<p class="x-dm-time">${esc(t)}</p>`; prev = ''; };
    const put = (who, t) => { out += `<p class="x-bubble ${who === 'me' ? 'me' : ''} ${prev === who ? 'cont' : ''}">${esc(t)}</p>`; prev = who; };
    for (const [who, t] of d.lines) if (who === 'time') time(t); else { put(who, t); if (d.tr && who === 'them' && !/[가-힣]/.test(t)) out += trOn.has(id) ? `<p class="x-dm-tr">${esc(d.tr)}</p>` : `<p class="x-dm-tr">${B('x-tr', '쪽지 번역하기', `data-id="${id}"`)}</p>`; }
    for (const m of xs.dm[id] || []) { if (m.g != null && (at == null || m.g - at > 60)) time(stamp(m.g)); at = m.g ?? at; put(m.them ? 'them' : 'me', m.t); }
    if (xs.dmq.some((q) => q.id === id && q.due - Date.now() < 3200)) out += '<p class="x-bubble x-typing"><i></i><i></i><i></i></p>';
    return out;
  };
  const dm0 = xDm;
  function dmPage(id) { fill(); dm0(id); }
  const dmOpen = (id) => current === 'x' && here && here.fn === dmPage && here.arg === id && $('#x-dm-scroll');
  function dmLive(id) { // 열려 있는 쪽지의 말풍선만 다시 그린다
    const sc = dmOpen(id), d = sc && fill().find((x) => x.id === id), top = sc && sc.querySelector('.x-dm-intro'); if (!d || !top) return;
    while (top.nextSibling) top.nextSibling.remove();
    top.insertAdjacentHTML('afterend', xDmThread(d, id)); sc.scrollTop = 99999;
    if (!xs.readDm.includes(id)) { xs.readDm.push(id); xSave(); }
  }
  xDm = function (id) {
    if (!dmOpen(id)) return go(dmPage, id);
    const d = X_DMS.find((x) => x.id === id), sent = xs.dm[id] || [], n = sent.filter((m) => m.g == null && !m.them);
    for (const m of n) m.g = T(); // 방금 보낸 쪽지: 상대가 읽고 답한다
    const done = sent.filter((m) => m.them).length + xs.dmq.filter((q) => q.id === id).length;
    if (d && n.length && d.ans[done]) xs.dmq.push({ id, t: d.ans[done], due: Date.now() + 5000 + Math.random() * 5000 });
    xSave(); const i = $('#x-dm-text'); if (i) i.value = ''; dmLive(id);
  };

  /* 아래 단추·배지 */
  const dmUnread = () => dms().filter((d) => !xs.dmDeleted.includes(d.id) && !d.read && !(xs.readDm.includes(d.id) && (xs.dmSeen[d.id] || 0) >= d.parts)).length;
  xTabbar = function () {
    const n = xTab === 'noti' && !nav.length ? 0 : unread(notis()).length, d = xTab === 'chat' ? 0 : dmUnread();
    return `<nav class="x-tabbar">${[['home', xTab === 'home' ? xi('home', true) : xi('homeO')], ['explore', xi('search')], ['grok', xi('grok')], ['noti', (xTab === 'noti' ? xi('bellF', true) : xi('bell')) + (n ? `<i class="x-badge">${n > 99 ? '99+' : n}</i>` : '')], ['chat', (xTab === 'chat' ? xi('chat', true) : xi('chat')) + (d ? '<i class="x-dot"></i>' : '')]].map(([id, h]) => B('x-tab', h, `data-id="${id}" class="${xTab === id ? 'on' : ''}" aria-label="${{ home: '홈', explore: '검색', grok: 'Grok', noti: '알림', chat: 'Chat' }[id]}"`)).join('')}</nav>`;
  };

  /* Grok 에게 묻기 */
  function grokView() {
    xTab = 'grok';
    const talk = xs.grok.map((m) => (m.me ? `<p class="x-gk me">${esc(m.t)}</p>` : `<div class="x-gk">${m.wait ? '<span class="x-typing"><i></i><i></i><i></i></span>' : `<p>${esc(m.t)}</p>`}</div>`)).join('');
    xPage(`<header class="x-top">${xMeButton()}<span class="x-logo">${xi('grok')}</span>${xs.grok.length ? B('x-gk-new', xi('pen'), 'aria-label="새 대화"') : '<span class="x-top-gap"></span>'}</header><div class="content x-scroll ${talk ? 'x-gks' : 'x-grok'}">${talk || `<div class="x-grok-mark">${xi('grok')}</div>`}</div><form class="x-grok-input" id="x-grok-form"><input placeholder="무엇이든 물어보세요" aria-label="Grok에게 질문" autocomplete="off" enterkeyhint="send">${B('x-noop', xi('mic'), 'type="button" aria-label="음성"')}</form>`, { fab: '' });
    const b = box(); if (talk) b.scrollTop = b.scrollHeight;
    $('#x-grok-form').addEventListener('submit', (e) => {
      e.preventDefault(); const t = e.target.querySelector('input').value.trim(); if (!t) return;
      xs.grok.push({ me: 1, t }, { wait: 1, t: grokSays(t) }); xs.grok = xs.grok.slice(-40); xSave(); grokView();
      setTimeout(() => { const m = xs.grok.find((x) => x.wait); if (!m) return; delete m.wait; xSave(); if (current === 'x' && xTab === 'grok' && S.querySelector('.x-gks')) grokView(); }, 1500);
    });
  }
  const grokSays = (t) => { const g = W.GK.find((x) => new RegExp(x[0]).test(t)), h = heat(); if (g) return (h && g[2]) || g[1]; const l = W.ANS[h ? 'grok_heat' : 'grok']; return l[hash(t) % l.length]; };
  xGrok = function () { root(xGrok); };
  const TAB = { home: () => xHome(), explore: () => xExploreView(), noti: () => xNotifications(), chat: () => xChat(), grok: () => xGrok() };
  const VIEW = new Map([[xHome, (v) => homeView(v.count)], [xExploreView, () => { xQuery = ''; exploreView(); }], [xNotifications, notiView], [xChat, chatView], [xGrok, grokView]]);

  /* ── 내가 하는 일 ── */
  const say = (html) => { if (current === 'x') xToast(`<span>${html}</span>`); };
  function answer(r, p) { // 내 답글에 글쓴이가 답한다
    const h = p.by.slice(PRE.length), kind = (X_ACCOUNTS[p.by] || {}).kind || '', hot = heat(), R = rng(r.id), used = new Set(xs.myrep.flatMap((x) => (x.an || []).map((y) => y.t)));
    const pick = (l) => shuffle((l || []).filter((t) => !used.has(t)), R)[0], out = [];
    if (/@grok\b/i.test(r.text) || h === 'grok') { const t = grokSays(r.text.replace(/@grok/gi, '').trim() || p.text); out.push({ who: 'grok', t, due: Date.now() + 5000, l: hot ? 40 : 2 }); }
    if (p.by === 'me' || h === 'grok' || p.ad || kind === 'press') return out;
    const depth = xs.myrep.filter((x) => x.root === r.root).length, own = get(p.root || p.id), mineRoot = own && own.by === 'me';
    if (depth > 4) return out;
    const t = pick(p.ans) || (p.type === 'h' ? pick(W.ANS.hater) : p.type === 's' ? pick(W.ANS.calm) : mineRoot ? pick(hot ? W.ANS.me_heat : W.ANS.fan) : kind === 'none' ? '' : W.ANS[kind] && kind !== 'fan' ? pick(W.ANS[kind]) : pick(hot ? W.ANS.me_heat : kind === 'fan' ? W.ANS.fan : W.ANS.me));
    if (t && !(p.mr && R() < .5)) out.push({ who: h, t, due: Date.now() + 7000 + R() * 14000, l: hot ? Math.round(20 + 600 * R() ** 2) : Math.round(R() * 6) });
    return out;
  }
  extraActions['x-publish'] = () => {
    const ta = $('#x-compose-text'), att = typeof ssAttach !== 'undefined' ? ssAttach : null, text = (ta ? ta.value : '').trim(); if (!text && !att) return;
    const mode = O.dataset.xMode, to = O.dataset.xTarget, now = Date.now(), photo = att ? att.photo || 'camera' : ''; closeOverlay(); dirty();
    if (mode === 'reply') {
      const p = get(to); if (!p) return;
      const r = { id: 'mr' + now, to, root: p.root || p.id, text, g: T(), ts: now, ...(att ? { img: att.src } : {}) }; r.an = answer(r, p); xs.myrep.push(r); xSave();
      again(); return xToast(`<span>${xi('reply')}답글을 보냈습니다</span>${B('x-post', '보기', `data-id="${r.id}"`)}`);
    }
    const md = xs.protected ? 'private' : heat() ? 'heat' : 'calm', key = photoKey(photo), pl = plan(text, key, md, 'me' + now, spent());
    xs.mine.unshift({ id: 'me' + now, text, g: T(), ts: now, mode: pl.viral ? 'viral' : md, rx: pl.rx, qx: pl.qx, ...(att ? { img: att.src, photo } : {}), ...(mode === 'quote' ? { quote: to } : {}) });
    try { localStorage.setItem(X_KEY, JSON.stringify(xs)); } catch { delete xs.mine[0].img; xSave(); }
    xFeed = xFeed === 'following' ? 'following' : 'for'; xHome(); say(xi('verified') + '게시물을 보냈습니다');
  };
  /** 사진 앱의 사진 id → 반응 원고의 사진 이름. 이야기 사진은 그림 이름으로 찾는다 */
  function photoKey(id) {
    if (!id) return '';
    if (/^s3-/.test(id)) { const s = run(), p = s && (s.photos || []).find((x) => 's3-' + x.id === id), k = p ? 's3:' + String(p.img || '').replace(/_(raw|cup|reflect|clean|fast|empty)$/, '') : ''; return W.H[k] ? k : p && /^lounge/.test(p.img) ? 's3:brunch' : 'camera'; }
    return id;
  }
  const patch = (id) => { dirty(); xPatchActions(id); };
  const sheetX = (html) => { O.hidden = false; O.innerHTML = `<div class="x-action-sheet">${html}${B('dismiss', '취소', 'class="x-cancel-row"')}</div>`; };
  const ask = (title, text, a, yes) => { O.hidden = false; O.innerHTML = `<div class="x-alert" role="alertdialog" aria-label="${esc(title)}"><b>${esc(title)}</b><p>${esc(text)}</p><div class="x-alert-two">${B('dismiss', '취소', 'class="x-alert-ok"')}${B(a[0], yes, `data-id="${esc(a[1])}" class="x-alert-ok x-red"`)}</div></div>`; };

  Object.assign(extraActions, {
    'x-back': back,
    'x-post': (id) => { const p = get(id); if (p) go(detail, id); },
    'x-profile': (id) => { tab = 0; go(profile, id); },
    'x-ptab': (id) => { tab = +id; again(); },
    'x-mention': (h) => { if (h === playerId()) extraActions['x-profile']('me'); else if (X_ACCOUNTS[PRE + h]) extraActions['x-profile'](PRE + h); },
    'x-people': (id) => go(people, id), 'x-people-tab': (id) => { here.arg = id; spatialAction = 'ig-tab'; here.top = 0; show(here); },
    'x-quotes': (id) => go(quotesPage, id), 'x-requests': () => go(requestPage),
    'x-req': (v) => { const [y, h] = [v[0], v.slice(2)]; (y === '1' ? xs.reqOk : xs.reqNo).push(h); xSave(); const r = S.querySelector(`[data-req="${h}"]`); if (r) { r.classList.add('done'); r.innerHTML = `<span class="priv-done">${y === '1' ? '팔로우 요청을 수락했습니다' : '요청을 삭제했습니다'}</span>`; setTimeout(() => r.remove(), 900); } },
    'x-search': (q) => { find = '인기'; if (!(here && here.fn === searchPage && current === 'x')) { if (xTab !== 'explore') { keep(); tabs[xTab] = { nav: nav.slice(), here }; xTab = 'explore'; xQuery = ''; nav.length = 0; here = { fn: xExploreView }; } go(searchPage, q); } else { here.arg = q; here.top = null; searchPage(q); } },
    'x-tab': (id) => {
      const inX = current === 'x' && S.querySelector('.x-page') && here, b = box();
      if (inX && id === xTab) { // 보고 있는 탭을 다시 누르면: 안쪽 화면 → 첫 화면, 첫 화면 → 맨 위, 맨 위 → 새로 고침
        if (nav.length) { nav.length = 1; return back(); }
        if (b && b.scrollTop > 10 && !S.querySelector('.x-new-pill')) return b.scrollTo({ top: 0, behavior: 'smooth' });
        return id === 'home' ? xReloadHome() : again();
      }
      if (inX) { keep(); tabs[xTab] = { nav: nav.slice(), here }; }
      spatialAction = 'ig-tab'; const k = tabs[id]; xTab = id;
      if (k && k.here) { nav.length = 0; nav.push(...k.nav); show(k.here); } else TAB[id]();
    },
    'x-find-tab': (id) => { find = id; exploreView(); },
    'x-explore-tab': (id) => { xExplore = id; exploreView(); },
    'x-noti-tab': (id) => { xNotiTab = id; notiView(); },
    'x-feed': (id) => { xFeed = id; dirty(); homeView(40); },
    'x-dm': (id) => xDm(id),
    'x-gk-new': () => { xs.grok = []; xSave(); grokView(); },
    'x-tr': (id) => { if (trOn.has(id)) trOn.delete(id); else trOn.add(id); if (dmOpen(id)) return dmLive(id); again(); },
    'x-vote': (v) => { const [id, i] = v.split('~'); xs.votes[id] = +i; xSave(); const p = get(id); S.querySelectorAll('.x-poll').forEach((el) => { if (el.querySelector(`[data-id^="${id}~"]`)) el.outerHTML = pollHTML(p); }); },
    'x-like': (id) => { xToggle('likes', id); patch(id); },
    'x-do-repost': (id) => { closeOverlay(); const on = xToggle('reposts', id); patch(id); const p = get(id); if (on && p && p.by !== 'me' && (p.ev || p.q || (p.story && heat()))) fire('rt', id); },
    'x-sort': () => { O.hidden = false; O.innerHTML = `<div class="x-action-sheet"><p class="x-sheet-title">답글 정렬 기준</p>${Object.entries(SORT).map(([k, t]) => B('x-sort-by', t + (k === sort ? '<i class="x-ck">✓</i>' : ''), `data-id="${k}"`)).join('')}${B('dismiss', '취소', 'class="x-cancel-row"')}</div>`; },
    'x-sort-by': (k) => { sort = k; closeOverlay(); again(); },
    'x-follow': (id, el) => {
      const h = String(id || '').slice(PRE.length), on = !xs.following.includes(h); if (on) xs.following.push(h); else xs.following = xs.following.filter((x) => x !== h); xSave();
      if (el.classList.contains('x-dfollow')) { el.remove(); return say(`@${esc(h)} 님을 팔로우했습니다`); }
      el.textContent = on ? '팔로잉' : '팔로우'; el.classList.toggle('x-white', !on); el.classList.toggle('x-outline', on);
    },
    'x-post-menu': (id) => {
      const p = get(id); if (!p) return; const h = p.by.slice(PRE.length);
      if (p.by === 'me') return sheetX(`${p.story || p.root && !p.mr ? '' : B('x-del', '삭제하기', `data-id="${id}" class="x-red"`)}${p.root ? '' : B('x-pin', xs.pin === id ? '프로필에서 고정 해제하기' : '프로필에 고정하기', `data-id="${id}"`)}${B('x-copy-link', '링크 복사하기', `data-id="${id}"`)}`);
      return sheetX(`${B('x-hide', '이 게시물에 관심 없음', `data-id="${id}"`)}${B('x-menu-follow', `@${esc(xAccount(p.by).handle)} 님 ${xs.following.includes(h) ? '언팔로우하기' : '팔로우하기'}`, `data-id="${p.by}"`)}${B('x-block', `@${esc(xAccount(p.by).handle)} 님 차단하기`, `data-id="${p.by}"`)}${B('x-report', '게시물 신고하기', `data-id="${id}"`)}`);
    },
    'x-acc-menu': (id) => sheetX(`${B('x-menu-follow', xs.following.includes(id.slice(PRE.length)) ? '언팔로우하기' : '팔로우하기', `data-id="${id}"`)}${B('x-block', '차단하기', `data-id="${id}"`)}${B('x-report', '신고하기', `data-id="${id}"`)}`),
    'x-menu-follow': (id) => { closeOverlay(); const h = id.slice(PRE.length), on = !xs.following.includes(h); if (on) xs.following.push(h); else xs.following = xs.following.filter((x) => x !== h); xSave(); again(); say(`@${esc(h)} 님을 ${on ? '팔로우했습니다' : '언팔로우했습니다'}`); },
    'x-hide': (id) => { closeOverlay(); xs.hide.push(id); xSave(); dirty(); if (here && here.fn === detail && here.arg === id) back(); else { const r = S.querySelector(`[data-row="${id}"]`); if (r) r.outerHTML = '<p class="x-hidden">관심 없음으로 표시했습니다. 이런 게시물을 더 적게 보여 드립니다.</p>'; } },
    'x-block': (by) => { closeOverlay(); if (!xs.blocked.includes(by)) xs.blocked.push(by); xs.following = xs.following.filter((h) => PRE + h !== by); xSave(); dirty(); if (here && (here.arg === by || (get(here.arg) || {}).by === by)) back(); else again(); xAlert('차단됨', `@${xAccount(by).handle} 님을 차단했습니다.`); },
    'x-report-send': () => { closeOverlay(); xAlert('신고해 주셔서 감사합니다', '검토 후 X 규칙에 위반되는 경우 조치가 취해집니다.'); },
    'x-pin': (id) => { closeOverlay(); xs.pin = xs.pin === id ? '' : id; xSave(); if (here && here.fn === profile) again(); say(xs.pin ? '게시물을 프로필에 고정했습니다' : '고정을 해제했습니다'); },
    'x-del': (id) => ask('게시물을 삭제할까요?', '삭제한 게시물은 되돌릴 수 없습니다. 프로필, 팔로워의 타임라인, 검색 결과에서도 사라집니다.', ['x-del-yes', id], '삭제'),
    'x-del-yes': (id) => {
      closeOverlay(); const p = get(id); if (!p) return; xs.gone[id] = T(); if (xs.pin === id) xs.pin = '';
      if (p.m) xs.mine = xs.mine.filter((m) => m.id !== id); if (p.mr) xs.myrep = xs.myrep.filter((m) => m.id !== id); xSave(); dirty();
      if (!p.mr && !xs.protected) fire(p.knit ? 'del_knit' : 'del');
      if (here && here.fn === detail && here.arg === id) back(); else again(); say('게시물을 삭제했습니다');
    },
    'x-protect': () => (xs.protected ? extraActions['x-protect-yes']() : ask('게시물을 보호하시겠어요?', '현재 팔로워와 앞으로 승인하는 사람만 회원님의 게시물과 계정 정보를 볼 수 있습니다.', ['x-protect-yes', ''], '보호하기')),
    'x-protect-yes': () => { closeOverlay(); xs.protected = !xs.protected; xs.lockAt = xs.protected ? T() : 0; xSave(); again(); fire(xs.protected ? 'lock' : 'unlock'); },
    'x-settings': () => go(xAudience), 'x-audience': () => { closeOverlay(); go(xAudience); },
    'x-bookmarks': () => { closeOverlay(); go(bookmarks); },
    'x-edit': () => xAlert('프로필을 수정할 수 없습니다', '잠시 후 다시 시도해 주세요.'),
    'x-drawer': drawer, 'x-drawer-me': () => { closeOverlay(); extraActions['x-profile']('me'); },
    'x-global': () => { xExplore = '탐색'; again(); },
  });
  const book0 = extraActions['x-bookmark']; extraActions['x-bookmark'] = (id) => { dirty(); book0(id); const t = S.querySelector('.x-toast [data-a="x-noop"]'); if (t) { t.dataset.a = 'x-bookmarks'; t.textContent = '북마크 보기'; } };
  function bookmarks() { const l = xs.bookmarks.map(get).filter(Boolean).reverse(); xPage(`<header class="x-top x-detail-top">${B('x-back', xi('back'), 'aria-label="뒤로"')}<h1>북마크</h1><span class="x-top-gap"></span></header><div class="content x-scroll">${l.length ? l.map((p) => row(p)).join('') : '<div class="x-empty"><b>나중을 위해 저장하기</b><p>게시물을 북마크에 추가하면 여기에서 다시 볼 수 있습니다.</p></div>'}</div>`, { fab: '' }); }
  function drawer() {
    const it = (a, i, t) => B(a, `${xi(i)}<span>${t}</span>`, 'class="x-dr-row"');
    O.hidden = false; O.innerHTML = `<div class="x-drawer"><section>${B('x-drawer-me', xAvatar('me'), 'aria-label="프로필"')}${xName('me')}<small>@${esc(playerId())}</small><p class="x-follow-n"><b>${xs.following.length}</b> 팔로우 중　<b>${count3(followers())}</b> 팔로워</p></section>${it('x-drawer-me', 'follow', '프로필')}${it('x-bookmarks', 'bookmark', '북마크')}${it('x-audience', 'gear', '설정 및 개인정보')}</div>`;
    const d = O.querySelector('.x-drawer'), shut = (e) => { if (e.target.closest('.x-drawer')) return; O.removeEventListener('click', shut); if (!d.isConnected) return; d.classList.add('out'); setTimeout(() => { if (d.isConnected) closeOverlay(); }, 200); };
    setTimeout(() => O.addEventListener('click', shut), 30);
  }

  /* 시즌2 가 세던 숫자·알림은 여기 것으로 갈음한다 */
  const fol0 = floodFollowers; floodFollowers = () => ({ ...fol0(), x: followers() });
  floodMyPostNotis = () => {};
  const tot0 = floodReactTotals; floodReactTotals = () => ({ ...tot0(), xl: 0, xr: 0 });
  floodHandle = (i, salt) => { const l = W.KO, n = Math.abs(Math.floor(i)) * 7 + salt * 31; return l[n % l.length]; };
  ssScheduleQuotes = () => {}; ssReplies = () => [];
  floodFollowerPaint = function () { const f = floodFollowers(); S.querySelectorAll('[data-x-followers]').forEach((el) => { const t = count3(f.x); if (el.textContent !== t) el.textContent = t; }); S.querySelectorAll('[data-a="ig-followers"][data-id="me"]>b').forEach((el) => { const t = f.ig.toLocaleString('ko-KR'); if (el.textContent !== t) el.textContent = t; }); };

  /* ── 배너: 누르면 그 글로 간다 ── */
  const queue = []; let bannerAt = 0, target = { id: '', t: 0 };
  const tell = (key, title, text, id) => { if (xs.told[key]) return; xs.told[key] = 1; const ks = Object.keys(xs.told); if (ks.length > 500) for (const k of ks.slice(0, 200)) delete xs.told[k]; queue.push({ title, text, id }); xSave(); };
  const banner0 = floodBanner;
  floodBanner = function (app, title, text) { if (app === 'x' && title === 'X' && list.length) { const i = list.findLastIndex((p) => String(text).startsWith(p.text.slice(0, 12))); if (i >= 0) target = { id: PRE + i, t: Date.now() }; } return banner0.apply(this, arguments); };
  extraRoutes.x = () => { for (const k of Object.keys(tabs)) delete tabs[k]; xTab = 'home'; xQuery = ''; xHome(); if (target.id && Date.now() - target.t < 15000) { const id = target.id; target = { id: '', t: 0 }; if (id.startsWith('dm3-')) { xChat(); xDm(id); } else if (get(id)) xDetail(id); } };

  function tick() {
    if (flag('rebut_lock') && !xs.lockedByStory) { xs.lockedByStory = 1; xs.protected = true; xs.lockAt = T(); xSave(); dirty(); }
    // 답이 도착했다
    for (const r of xs.myrep) (r.an || []).forEach((a, k) => { if (a.g == null && Date.now() >= a.due) { a.g = Math.max(r.g, T()); dirty(); xSave(); tell(`an${r.id}${k}`, known(a.who).name, a.t, `${r.id}_${k}`); } });
    for (const q of xs.dmq.slice()) if (Date.now() >= q.due) {
      xs.dmq = xs.dmq.filter((x) => x !== q); (xs.dm[q.id] = xs.dm[q.id] || []).push({ t: q.t, at: Date.now(), g: T(), them: true });
      if (dmOpen(q.id)) dmLive(q.id); else { xs.readDm = xs.readDm.filter((x) => x !== q.id); queue.push({ title: xAccount(PRE + q.id.slice(4)).name, text: q.t, id: q.id }); }
      xSave();
    } else if (q.due - Date.now() < 3200 && dmOpen(q.id) && !S.querySelector('.x-typing')) dmLive(q.id);
    // 내 글에 온 반응
    for (const m of xs.mine.slice(0, 3)) {
      const e = virt(m); if (e > 60 || (here && here.fn === detail && here.arg === m.id && current === 'x')) continue;
      const p = mine(m), l = raw(p), n = nums(p).like;
      l.slice(0, m.mode === 'heat' ? 3 : 2).forEach((x) => tell(`r${m.id}${x.j}`, known(x.who).name, x.text, `${m.id}_${x.j}`));
      if (n > 2 && e > 6) tell('l' + m.id, 'X', `${known(W.KO[hash(m.id + 'like') % W.KO.length]).name}님 외 ${(n - 1).toLocaleString('ko-KR')}명이 회원님의 게시물을 마음에 들어 합니다`, m.id);
    }
    if (queue.length && Date.now() - bannerAt > 3600 && deviceUnlocked) { const b = queue.shift(); bannerAt = Date.now(); banner0('x', b.title, b.text, 'mention'); target = { id: b.id, t: Date.now() }; }
    if (queue.length > 6) queue.splice(0, queue.length - 6);
    badge(); if (current === 'x') live();
  }
  /* 열어 둔 글에 새 답글이 오면 그 자리에 붙는다 */
  function live() {
    const d = S.querySelector('.x-detail[data-detail]'), wrap = S.querySelector('#x-kids');
    if (d && wrap) {
      const p = get(d.dataset.detail); if (!p) return;
      const all = []; (function walk(x) { for (const k of kids(x)) { all.push(k); if (all.length < 200) walk(k); } })(p);
      for (const k of all) {
        if (wrap.querySelector(`[data-row="${k.id}"]`)) continue;
        const par = k.to !== p.id && wrap.querySelector(`[data-row="${k.to}"]`);
        if (k.to !== p.id && !par) continue;
        if (par) { let last = par; while (last.nextElementSibling && last.nextElementSibling.classList.contains('x-up')) last = last.nextElementSibling; last.classList.add('x-line'); last.insertAdjacentHTML('afterend', row(k, { reply: 1, up: 1, now: 1 })); }
        else wrap.insertAdjacentHTML('beforeend', row(k, { reply: 1, now: 1 }));
      }
      floodNumbers(p.id);
    } else if (S.querySelector('.x-home')) S.querySelectorAll('.x-home .x-post[data-row^="me"]').forEach((r) => floodNumbers(r.dataset.row));
    if (xTab === 'noti' && here && here.fn === xNotifications && box() && box().scrollTop < 8 && unread(notis()).length) notiView();
    const bar = S.querySelector('.x-tabbar'); if (bar) { const b = bar.querySelector('[data-id="noti"]'), n = xTab === 'noti' ? 0 : unread(notis()).length, i = b && b.querySelector('.x-badge'); if (b && n && !i) b.insertAdjacentHTML('beforeend', `<i class="x-badge">${n > 99 ? '99+' : n}</i>`); else if (i && n) i.textContent = n > 99 ? '99+' : n; else if (i) i.remove(); }
  }
  /* 홈 화면 아이콘의 빨간 숫자 */
  function badge() {
    if (!['home', 'folder'].includes(current)) return;
    const n = unread(notis()).length + dmUnread(), put = (icon, folder) => { let b = icon.querySelector(':scope>.flood-badge'); if (!n) { if (b) b.remove(); return; } if (!b) { b = document.createElement('span'); b.className = 'flood-badge' + (folder ? ' folder' : ''); icon.append(b); } const t = n > 99 ? '99+' : String(n); if (b.textContent !== t) b.textContent = t; };
    document.querySelectorAll('[data-a="app"][data-id="x"]').forEach((i) => put(i)); document.querySelectorAll('[data-a="launcher-folder"][data-id="messages"]').forEach((i) => put(i, 1));
  }
  setInterval(() => { try { tick(); } catch (e) { console.warn('X', e); } }, 1000);

  /* ── 이야기와 맞추기 ── */
  function sync(posts, clock) {
    const n = list.length; list = (posts || []).slice(); dirty(); visitMap = heat() ? visitMap : null;
    for (const p of list) if (p.handle !== 'me') { const a = known(p.handle); if (!W.A[p.handle]) a.name = p.name; }
    try { const b = box(); if (list.length !== n && current === 'x' && S.querySelector('.x-home') && b && b.scrollTop < 8) xRefresh(); } catch { /* X 가 안 열려 있음 */ }
  }

  const css = document.createElement('style');
  css.textContent = `.x-avatar>img{width:100%;height:100%;object-fit:cover;display:block}
.x-fit{aspect-ratio:auto;height:auto;max-height:none}.x-fit img{width:100%;height:100%;max-height:520px;object-fit:cover}
.x-quote-gone{color:#71767b;font-size:14px}.x-quote-mine .x-quote-head{width:100%;min-width:0;white-space:nowrap;overflow:hidden}.x-quote-mine .x-quote-head small{overflow:hidden;text-overflow:ellipsis}.x-quote-mine .x-quote-title{word-break:keep-all}.x-page .x-quote{padding:10px 12px}
.x-post.has-why{padding-top:30px}.x-why{position:absolute;left:33px;top:8px;margin:0;display:flex;align-items:center;gap:7px;color:var(--x-sub);font-size:13px;font-weight:700}.x-why .x-ico{width:15px;height:15px}
.x-post.x-line{border-bottom:0;padding-bottom:0}.x-post.x-line:after{content:'';position:absolute;left:26px;top:55px;bottom:-7px;width:2px;background:var(--x-line)}
.x-now{animation:x-now .45s ease-out}@keyframes x-now{from{opacity:0;transform:translateY(8px);background:#1d9bf022}}
.x-morerep{padding:10px 12px 12px 56px;border-bottom:.5px solid var(--x-line)}.x-morerep button{color:#1d9bf0;font-size:14.5px}
.x-room:after{content:'';display:block;height:46vh}
.x-detail{position:relative}.x-page .x-dfollow{position:absolute;right:12px;top:14px;padding:6px 16px!important;z-index:1}
.x-detail-text .x-link,.x-text .x-link{cursor:pointer}
.x-tr{margin:5px 0 0}.x-tr button{color:#1d9bf0;font-size:13.5px}.x-tr small{display:flex;align-items:center;gap:5px;color:var(--x-sub);font-size:13px}.x-tr small .x-ico{width:14px;height:14px}.x-tr .x-text{margin-top:4px}.x-detail .x-tr .x-text{font-size:16px;line-height:23px}
.x-poll{margin-top:10px;display:flex;flex-direction:column;gap:7px}.x-page .x-poll>button{height:34px;border:1px solid #1d9bf0;border-radius:17px;color:#1d9bf0;font-size:14.5px;font-weight:700}.x-poll>div{position:relative;height:32px;display:flex;align-items:center;justify-content:space-between;padding:0 10px;font-size:14.5px}.x-poll>div>i{position:absolute;left:0;top:0;bottom:0;border-radius:5px;background:#3e4144;animation:x-bar .5s cubic-bezier(.2,.8,.2,1)}.x-poll>div.top>i{background:#1d9bf080}.x-poll>div>span,.x-poll>div>b{position:relative}.x-poll>div.top{font-weight:700}.x-poll>div .x-ico{width:15px;height:15px;margin-left:5px;vertical-align:-2px}.x-poll>small{color:var(--x-sub);font-size:13px}@keyframes x-bar{from{width:0}}
.x-banner{overflow:hidden}.x-banner img{width:100%;height:100%;object-fit:cover;display:block}
.x-pbtns{display:flex;align-items:center;gap:8px}.x-page .x-pmail{width:34px;height:34px;border:1px solid #536471;border-radius:50%;display:grid;place-items:center}.x-pmail .x-ico{width:18px;height:18px}
.x-pcount{display:block;font-size:12px;font-weight:400;color:var(--x-sub);line-height:14px}
.x-bio{font-size:14.5px;line-height:20px;margin:9px 0 0;word-break:keep-all}.x-pmeta{display:flex;flex-wrap:wrap;gap:3px 12px;margin:9px 0 0;color:var(--x-sub);font-size:14px}.x-pmeta span{display:flex;align-items:center;gap:4px}.x-pmeta .x-ico{width:15px;height:15px}
.x-follow-n button{color:inherit}.x-mut{font-style:normal;margin-left:6px;padding:1px 5px;border-radius:4px;background:#202327;color:var(--x-sub);font-size:11.5px}
.x-person{align-items:flex-start;padding:11px 12px}.x-person>.x-white,.x-person>.x-outline{align-self:center;flex-shrink:0;padding:6px 14px!important}.x-person .x-post-open{display:flex;flex-direction:column;align-items:flex-start}.x-pname{display:flex;align-items:center;gap:3px;max-width:100%}.x-person .x-handle{margin:0;font-size:14px}
.x-sec{margin:0;padding:14px 12px 4px;font-size:18px;font-weight:800}.x-set-head.x-sec{font-size:14px;color:var(--x-sub);font-weight:700}
.x-news-meta{display:flex;align-items:center;gap:7px}.x-news-meta .x-n-faces{gap:0}.x-news-meta .x-avatar.sm{width:19px;height:19px;border:1.5px solid #000;margin-left:-6px}.x-news-meta .x-avatar.sm:first-child{margin-left:0}
.x-hit{font-weight:800}.x-page .x-sback{width:32px;display:grid;place-items:center}
.x-page button.x-noti{width:100%;text-align:left;padding:12px 14px;border-bottom:.5px solid var(--x-line);align-items:flex-start}.x-noti-mention .x-post{border-bottom:.5px solid var(--x-line)}.x-n-body{flex:1;min-width:0;display:flex;flex-direction:column;gap:7px}.x-n-text{font-size:14.5px;line-height:20px;word-break:keep-all}.x-n-text .x-sub,.x-dm-copy .x-sub{font-style:normal;font-weight:400}.x-n-body .x-noti-quote{font-size:14.5px;line-height:20px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.x-hidden{margin:0;padding:16px 14px;color:var(--x-sub);font-size:14px;border-bottom:.5px solid var(--x-line)}
.x-dm-tr{margin:0 0 2px 6px;color:var(--x-sub);font-size:13.5px;max-width:78%}.x-dm-tr button{color:#1d9bf0}
.x-typing{display:flex;gap:4px;align-items:center;height:20px}.x-bubble.x-typing{height:auto;padding:14px 15px}.x-typing i{width:7px;height:7px;border-radius:50%;background:#8b98a5;animation:x-dots 1.1s infinite}.x-typing i:nth-child(2){animation-delay:.16s}.x-typing i:nth-child(3){animation-delay:.32s}@keyframes x-dots{0%,60%,100%{opacity:.35;transform:none}30%{opacity:1;transform:translateY(-3px)}}
.x-gks{display:flex;flex-direction:column;gap:14px;padding:14px 14px 170px}.x-gk p{margin:0;font-size:15.5px;line-height:23px;word-break:keep-all}p.x-gk{margin:0;font-size:15.5px;line-height:22px}.x-gk.me{align-self:flex-end;max-width:80%;background:#2f3336;border-radius:20px;padding:9px 14px}
.x-sheet-title{margin:0;padding:8px 26px 10px;font-size:18px;font-weight:800}.x-ck{margin-left:auto;font-style:normal;color:#1d9bf0}.x-action-sheet .x-red{color:#f4212e}
.x-alert-two{display:flex;gap:10px}.x-alert .x-alert-ok.x-red{color:#ff453a}
.x-drawer{position:absolute;left:0;top:0;bottom:0;width:78%;background:#000;color:#e7e9ea;padding:64px 0 0;border-right:.5px solid #2f3336;animation:x-dr .26s cubic-bezier(.25,.8,.25,1);display:flex;flex-direction:column}.x-drawer.out{transform:translateX(-100%);transition:transform .2s ease-in}@keyframes x-dr{from{transform:translateX(-100%)}}
.x-drawer section{padding:0 22px 20px;display:flex;flex-direction:column;align-items:flex-start;border-bottom:.5px solid #2f3336;margin-bottom:10px}.x-drawer button{background:none;border:0;color:inherit;font:inherit;padding:0;text-align:left}.x-drawer .x-name{font-size:18px;margin-top:8px}.x-drawer small{color:#71767b;font-size:14.5px}.x-drawer .x-follow-n{color:#71767b;margin:12px 0 0}.x-drawer .x-follow-n b{color:#e7e9ea}.x-drawer .x-dr-row{display:flex;align-items:center;gap:20px;padding:15px 22px;font-size:19px;font-weight:700}.x-drawer .x-dr-row .x-ico{width:24px;height:24px}
.overlay:has(.x-drawer){-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:#5b708366!important}
.x-hidden+.x-post{border-top:0}
.x-page button.x-reply-bar{padding:8px 12px;box-sizing:border-box;width:100%;left:0;right:0}`;
  document.head.append(css);

  /** 저장 공간이 꽉 찼을 때: 직접 찍어 올린 사진(글보다 수천 배 크다)을 가장 오래된 게시물부터 한 장씩 비운다. 더 비울 것이 없으면 false */
  const room = () => {
    const p = [...xs.mine, ...xs.myrep].filter((x) => String(x.img || '').startsWith('data:')).sort((a, b) => a.ts - b.ts)[0];
    if (p) { delete p.img; xSave(); }
    return !!p;
  };
  window.S3X = { room, sync, now: () => {}, reset, redraw: () => again(),
    /** 이야기 속 X 화면(s3-tools.js)에 보여 줄 내 최근 글 */
    old: (n) => [...xs.mine.map(mine), ...old].filter(alive).slice(0, n).map((p) => { const s = nums(p); return { day: ago(p.at), text: TL(p.text), img: p.img || '', reply: s.reply, like: s.like }; }),
    test: { get, kids, raw, nums, timeline, plan, search, trends, news, notis, dms, forms, fire, world, followers, T } };
})();
