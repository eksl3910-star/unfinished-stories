// 《걔가 내 남친이지 왜 네 남친이야》 시즌3 Worker
//  - /api/state      서버 시각·공개 시각·대기 인원 (폰 시계를 바꿔도 먼저 열리지 않게 서버 기준)
//  - /api/config     VAPID 공개키
//  - /api/subscribe  푸시 구독 저장 + 0시 오프닝 예약
//  - /api/test       개통 확인 알림 즉시 발송
//  - /api/arm        앱을 비우면 N분 뒤 연락 예약 / /api/disarm 취소
//  - /api/account/*  게임 속 Apple 계정: signup·login·check·save (다른 기기에서 기록 불러오기)
//  - /api/visit      사이트 접속 세기 / /admin 관리자 집계(stats.js)
//  - /story/*        게임을 열기(PLAY_AT) 전에는 403 (스토리 파일을 미리 열어보지 못하게)
//  - scheduled       매분: 기한이 된 알림을 묶어 큐로
//  - queue           큐 컨슈머: 실제 Web Push 발송

// 주소는 example.com/calendar/ 아래. 정적 파일은 dist/calendar 에서 바로 나가고, 여기로는 /calendar/api·/calendar/story 와
// 앞부분 없이 들어온 주소(workers.dev 의 옛 주소)만 온다.

import { isMedia, media } from './media.js';
import { sendPush } from './webpush.js';
import { ALL_EVENTS, NUDGE_EVENTS, OPEN_EVENTS } from './events.js';
import { adminPage, adminStats, note, saveReport, visit } from './stats.js';

const BASE = '/calendar';
const CHUNK = 50;           // 큐 메시지 하나가 맡는 알림 수. 작게 나눠야 컨슈머가 빨리 늘어나 0시 알림이 한꺼번에 나간다(한 번 실행에 동시 연결은 6개뿐)
const SEND_PARALLEL = 50;   // 컨슈머 안 동시 발송 수
const NUDGE = new Set(NUDGE_EVENTS);
const KNOWN = new Set(ALL_EVENTS);

// 엔드포인트는 알려진 푸시 서비스만 받는다(임의 주소로 요청을 보내게 만드는 것 방지).
const PUSH_HOSTS = [
  /^fcm\.googleapis\.com$/,
  /^web\.push\.apple\.com$/,
  /^updates\.push\.services\.mozilla\.com$/,
  /\.notify\.windows\.com$/,
  /^[\w-]+\.push\.samsungosp\.com$/,
];

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
  });

const launchAt = (env) => Date.parse(env.LAUNCH_AT);
// 게임이 열렸는지. 0시 알림(LAUNCH_AT)과 따로 간다 — PLAY_AT 이 비어 있으면 알림이 나간 뒤에도 잠겨 있다
const isOpen = (env, now = Date.now()) => env.DEV_OPEN === '1' || (!!env.PLAY_AT && now >= Date.parse(env.PLAY_AT));

/* ── 시간대 ─────────────────────────────────────────────── */

function tzOffset(tz, t) {
  const f = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
  const p = Object.fromEntries(f.formatToParts(new Date(t)).map((x) => [x.type, x.value]));
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - Math.floor(t / 1000) * 1000;
}

/** tz 기준 날짜(YYYY-MM-DD)의 0시를 UTC ms 로 */
function localMidnight(tz, ymd) {
  const [y, m, d] = ymd.split('-').map(Number);
  const wall = Date.UTC(y, m - 1, d);
  let t = wall;
  for (let i = 0; i < 3; i++) t = wall - tzOffset(tz, t);
  return t;
}

function safeTz(tz) {
  try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return tz; } catch { return 'Asia/Seoul'; }
}

/** 이 구독자의 오프닝 시각: 현지 0시. 단 한국 공개 시각보다 빠를 수는 없다. */
function openingAt(env, tz) {
  return Math.max(launchAt(env), localMidnight(tz, env.LOCAL_DATE));
}

/* ── 공통 ───────────────────────────────────────────────── */

async function limited(env, binding, req) {
  const lim = env[binding];
  if (!lim) return false;
  const key = req.headers.get('cf-connecting-ip') || 'local';
  const { success } = await lim.limit({ key });
  return !success;
}

async function body(req) {
  try { const v = await req.json(); return v && typeof v === 'object' ? v : {}; } catch { return {}; } // 'null' 처럼 객체가 아닌 것도 빈 것으로
}

function validSubscription(s, env) {
  if (!s || typeof s.endpoint !== 'string' || !s.keys) return false;
  let u;
  try { u = new URL(s.endpoint); } catch { return false; }
  const devLocal = (env.DEV_OPEN === '1' || env.DEV_PUSH === '1') && (u.hostname === '127.0.0.1' || u.hostname === 'localhost');
  if (!devLocal && (u.protocol !== 'https:' || !PUSH_HOSTS.some((r) => r.test(u.hostname)))) return false;
  return typeof s.keys.p256dh === 'string' && typeof s.keys.auth === 'string' && s.endpoint.length < 1024;
}

async function getSub(env, id) {
  if (typeof id !== 'string' || id.length !== 32) return null;
  return env.DB.prepare('SELECT * FROM subs WHERE id = ?').bind(id).first();
}

/* ── API ───────────────────────────────────────────────── */

async function apiState(env, ctx, req) {
  // 대기 인원은 10초 캐시
  const cache = caches.default;
  const key = new Request(new URL(BASE + '/api/state', req.url));
  const hit = await cache.match(key);
  let waiting;
  if (hit) waiting = (await hit.json()).waiting;
  else {
    const row = await env.DB.prepare("SELECT n FROM counters WHERE k = 'waiting'").first();
    waiting = row ? row.n : 0;
    ctx.waitUntil(cache.put(key, new Response(JSON.stringify({ waiting }), { headers: { 'cache-control': 'max-age=10' } })));
  }
  const now = Date.now();
  return json({ now, launchAt: launchAt(env), open: isOpen(env, now), waiting });
}

async function apiSubscribe(env, req) {
  if (await limited(env, 'SUB_LIMITER', req)) return json({ error: 'slow down' }, 429);
  const b = await body(req);
  if (!validSubscription(b.subscription, env)) return json({ error: 'bad subscription' }, 400);
  const { endpoint, keys } = b.subscription;
  const tz = safeTz(String(b.tz || 'Asia/Seoul'));
  const lang = ['ko', 'en', 'ja', 'zh'].includes(b.lang) ? b.lang : 'ko';
  const now = Date.now();

  const existing = await env.DB.prepare('SELECT id FROM subs WHERE endpoint = ?').bind(endpoint).first();
  let id;
  const stmts = [];
  if (existing) {
    id = existing.id;
    stmts.push(env.DB.prepare('UPDATE subs SET p256dh = ?, auth = ?, tz = ?, lang = ? WHERE id = ?').bind(keys.p256dh, keys.auth, tz, lang, id));
  } else {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    id = [...bytes].map((x) => x.toString(16).padStart(2, '0')).join('');
    stmts.push(env.DB.prepare('INSERT INTO subs (id, endpoint, p256dh, auth, tz, lang, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .bind(id, endpoint, keys.p256dh, keys.auth, tz, lang, now));
    stmts.push(env.DB.prepare("UPDATE counters SET n = n + 1 WHERE k = 'waiting'"));
  }

  // 0시 전 가입자: 현지 0시에 오프닝 두 줄 예약(재구독이면 다시 잡는다)
  const at = openingAt(env, tz);
  const due = !isOpen(env, now) && now < at;
  if (due) {
    stmts.push(env.DB.prepare("DELETE FROM pushes WHERE sub_id = ? AND kind = 'open' AND state = 0").bind(id));
    stmts.push(env.DB.prepare("INSERT INTO pushes (sub_id, event, kind, due_at) VALUES (?, 'open1', 'open', ?), (?, 'open2', 'open', ?)")
      .bind(id, at, id, at + 60_000));
  }
  await env.DB.batch(stmts);
  return json({ id, openingAt: due ? at : null });
}

async function apiTest(env, req) {
  if (await limited(env, 'TEST_LIMITER', req)) return json({ error: 'slow down' }, 429);
  const b = await body(req);
  const sub = await getSub(env, b.id);
  if (!sub) return json({ error: 'unknown' }, 404);
  const now = Date.now();
  if (now - sub.test_at < 30_000) return json({ error: 'wait' }, 429);
  await env.DB.prepare('UPDATE subs SET test_at = ? WHERE id = ?').bind(now, sub.id).run();
  const status = await sendPush(sub, { e: isOpen(env, now) || now >= openingAt(env, sub.tz) ? 'setup_late' : 'setup' }, env, { ttl: 600 });
  if (status === 404 || status === 410) await dropSubs(env, [sub.id]);
  return json({ ok: status >= 200 && status < 300, status });
}

async function apiArm(env, req) {
  if (await limited(env, 'ARM_LIMITER', req)) return json({ error: 'slow down' }, 429);
  const b = await body(req);
  const sub = await getSub(env, b.id);
  if (!sub) return json({ error: 'unknown' }, 404);
  const now = Date.now();
  if (!isOpen(env, now)) return json({ error: 'not open' }, 403);

  // 늦게 온 사람의 오프닝: 폰을 내려놓으면 3분 뒤
  if (b.event === 'open1') {
    const had = await env.DB.prepare("SELECT 1 FROM pushes WHERE sub_id = ? AND kind = 'open' LIMIT 1").bind(sub.id).first();
    if (had) return json({ ok: true, already: true });
    const at = now + 180_000;
    await env.DB.prepare("INSERT INTO pushes (sub_id, event, kind, due_at) VALUES (?, 'open1', 'open', ?), (?, 'open2', 'open', ?)")
      .bind(sub.id, at, sub.id, at + 60_000).run();
    return json({ ok: true, at });
  }

  if (!NUDGE.has(b.event)) return json({ error: 'bad event' }, 400);
  const delay = Math.min(3600, Math.max(30, Number(b.delay) || 300)) * 1000;
  // 사용자당 대기 중인 nudge 는 하나만
  await env.DB.batch([
    env.DB.prepare("DELETE FROM pushes WHERE sub_id = ? AND kind = 'nudge' AND state = 0").bind(sub.id),
    env.DB.prepare("INSERT INTO pushes (sub_id, event, kind, due_at) VALUES (?, ?, 'nudge', ?)").bind(sub.id, b.event, now + delay),
  ]);
  return json({ ok: true, at: now + delay });
}

/** 이 기기의 0시 오프닝 알림이 이미 나갔는지. 알림을 못 보고(또는 안 누르고) 계산기로 들어온 사람이
 *  시계만 있는 잠금화면에 갇히지 않게, 세컨폰이 열릴 때 묻는다. 구독이 사라졌으면(unknown) 기다릴 알림도 없다. */
async function apiOpening(env, req) {
  const b = await body(req);
  const sub = await getSub(env, b.id);
  if (!sub) return json({ sent: false, unknown: true });
  const r = await env.DB.prepare("SELECT 1 FROM pushes WHERE sub_id = ? AND kind = 'open' AND state = 2 LIMIT 1").bind(sub.id).first();
  return json({ sent: !!r });
}

async function apiDisarm(env, req) {
  const b = await body(req);
  const sub = await getSub(env, b.id);
  if (!sub) return json({ error: 'unknown' }, 404);
  await env.DB.prepare("DELETE FROM pushes WHERE sub_id = ? AND kind = 'nudge' AND state = 0").bind(sub.id).run();
  return json({ ok: true });
}

async function dropSubs(env, ids) {
  if (!ids.length) return;
  const stmts = [];
  for (const id of ids) {
    stmts.push(env.DB.prepare('DELETE FROM pushes WHERE sub_id = ? AND state = 0').bind(id));
    stmts.push(env.DB.prepare('DELETE FROM subs WHERE id = ?').bind(id));
  }
  await env.DB.batch(stmts);
}

/* ── 발송 ───────────────────────────────────────────────── */

/** 기한이 된 알림을 batch 번호로 묶고, id 구간을 나눠 큐에 넣는다. */
async function dispatch(env, now) {
  const batch = now;
  const r = await env.DB.prepare('UPDATE pushes SET state = 1, batch = ? WHERE state = 0 AND due_at <= ?').bind(batch, now).run();
  if (!r.meta.changes) return 0;
  const { a, b } = await env.DB.prepare('SELECT MIN(id) AS a, MAX(id) AS b FROM pushes WHERE batch = ?').bind(batch).first();
  const msgs = [];
  for (let from = a; from <= b; from += CHUNK) msgs.push({ body: { batch, from, to: Math.min(b, from + CHUNK - 1) } });
  for (let i = 0; i < msgs.length; i += 100) await env.PUSHQ.sendBatch(msgs.slice(i, i + 100));
  return r.meta.changes;
}

async function deliver(env, { batch, from, to }) {
  const { results } = await env.DB.prepare(
    `SELECT p.id, p.event, s.id AS sid, s.endpoint, s.p256dh, s.auth
       FROM pushes p JOIN subs s ON s.id = p.sub_id
      WHERE p.batch = ? AND p.id BETWEEN ? AND ? AND p.state = 1`,
  ).bind(batch, from, to).all();

  const gone = new Set();
  let sent = 0;
  for (let i = 0; i < results.length; i += SEND_PARALLEL) {
    await Promise.all(results.slice(i, i + SEND_PARALLEL).map(async (row) => {
      if (!KNOWN.has(row.event)) return;
      try {
        const st = await sendPush(row, { e: row.event }, env, { ttl: OPEN_EVENTS.includes(row.event) ? 6 * 3600 : 1800 });
        if (st === 404 || st === 410) gone.add(row.sid);
        else if (st >= 200 && st < 300) sent++;
        else console.warn('push status', st, row.event);
      } catch (e) {
        console.error('push failed', row.event, e && e.message);
      }
    }));
  }
  await env.DB.prepare('UPDATE pushes SET state = 2 WHERE batch = ? AND id BETWEEN ? AND ? AND state = 1').bind(batch, from, to).run();
  await dropSubs(env, [...gone]);
  return sent;
}

/* ── 진입점 ─────────────────────────────────────────────── */

/* ── 게임 속 Apple 계정 ───────────────────────────────────
   아이디 + 암호로 가입·로그인. 로그인하면 토큰을 주고, 폰은 그 토큰으로 진행 기록을 올린다(드문드문).
   다른 기기에서 로그인하면 마지막으로 올린 기록을 돌려준다. */

const ID_RE = /^[a-z0-9][a-z0-9._]{2,19}$/;
const MAX_DATA = 1800 * 1024; // 바이트. 사진을 여러 장 넣으면 256KB 를 넘어 저장이 거절됐다(2026-12-25). D1 한 칸이 2MB 까지라 그 아래로
const hex = (buf) => [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
const randHex = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha = async (s) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
async function pbkdf2(pw, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 60000 }, k, 256));
}
function same(a, b) { // 같은 길이 문자열을 시간 차 없이 비교
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
const cleanId = (v) => String(v || '').trim().toLowerCase().replace(/@.*$/, '');
const okPw = (v) => typeof v === 'string' && v.length >= 8 && v.length <= 64;

async function apiSignup(env, req) {
  if (await limited(env, 'ACCT_LIMITER', req)) return json({ error: 'slow down' }, 429);
  const b = await body(req);
  const id = cleanId(b.id);
  if (!ID_RE.test(id)) return json({ error: 'bad id' }, 400);
  if (!okPw(b.pw)) return json({ error: 'bad pw' }, 400);
  const salt = randHex(16), token = randHex(24), now = Date.now();
  const r = await env.DB.prepare('INSERT OR IGNORE INTO accounts (id, salt, hash, token, data, created_at, updated_at) VALUES (?, ?, ?, ?, NULL, ?, ?)')
    .bind(id, salt, await pbkdf2(b.pw, salt), await sha(token), now, now).run();
  if (!r.meta.changes) return json({ error: 'taken' }, 409);
  return json({ id, token });
}

async function apiLogin(env, req) {
  if (await limited(env, 'ACCT_LIMITER', req)) return json({ error: 'slow down' }, 429);
  const b = await body(req);
  const id = cleanId(b.id);
  const row = ID_RE.test(id) && okPw(b.pw) ? await env.DB.prepare('SELECT salt, hash, data FROM accounts WHERE id = ?').bind(id).first() : null;
  if (!row || !same(await pbkdf2(b.pw, row.salt), row.hash)) return json({ error: 'wrong' }, 401);
  const token = randHex(24);
  await env.DB.prepare('UPDATE accounts SET token = ? WHERE id = ?').bind(await sha(token), id).run();
  return json({ id, token, data: row.data ? JSON.parse(row.data) : null });
}

/** 앱스토어에서 앱을 받을 때 쓰는 암호 확인. 맞는지만 답하고, 로그인 토큰은 바꾸지 않는다(이 기기도 다른 기기도 그대로) */
async function apiCheck(env, req) {
  if (await limited(env, 'ACCT_LIMITER', req)) return json({ error: 'slow down' }, 429);
  const b = await body(req);
  const id = cleanId(b.id);
  const row = ID_RE.test(id) && okPw(b.pw) ? await env.DB.prepare('SELECT salt, hash FROM accounts WHERE id = ?').bind(id).first() : null;
  if (!row || !same(await pbkdf2(b.pw, row.salt), row.hash)) return json({ error: 'wrong' }, 401);
  return json({ ok: true });
}

async function apiSave(env, req, ctx) {
  if (await limited(env, 'ARM_LIMITER', req)) return json({ error: 'slow down' }, 429);
  const text = await req.text();
  if (new TextEncoder().encode(text).length > MAX_DATA) return json({ error: 'too big' }, 413);
  let b; try { b = JSON.parse(text); } catch { return json({ error: 'bad' }, 400); }
  const id = cleanId(b.id);
  if (!ID_RE.test(id) || typeof b.token !== 'string' || !b.data || typeof b.data !== 'object') return json({ error: 'bad' }, 400);
  const r = await env.DB.prepare('UPDATE accounts SET data = ?, updated_at = ? WHERE id = ? AND token = ?')
    .bind(JSON.stringify(b.data), Date.now(), id, await sha(b.token)).run();
  if (!r.meta.changes) return json({ error: 'signed out' }, 401); // 다른 기기에서 로그인함
  ctx.waitUntil(note(env, id, b.data)); // 집계는 답을 준 뒤에
  return json({ ok: true });
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const mounted = url.pathname === BASE || url.pathname.startsWith(BASE + '/');
    const p = mounted ? url.pathname.slice(BASE.length) || '/' : url.pathname;

    // %73tory 처럼 비튼 주소도 같은 곳으로 본다
    let plain = p; try { plain = decodeURIComponent(p); } catch { /* 깨진 주소 */ }
    if (/^[\\/.]*story([\\/]|$)/i.test(plain)) {
      if (!isOpen(env)) return new Response('', { status: 403, headers: { 'cache-control': 'no-store' } });
      const res = await env.ASSETS.fetch(new Request(new URL(BASE + p, url), req));
      const h = new Headers(res.headers);
      h.set('cache-control', 'no-store');
      return new Response(res.body, { status: res.status, headers: h });
    }

    if (p.startsWith('/api/')) {
      try {
        if (p === '/api/state' && req.method === 'GET') return await apiState(env, ctx, req);
        if (p === '/api/config' && req.method === 'GET') return json({ vapidPublicKey: env.VAPID_PUBLIC_KEY || '' });
        if (p === '/api/admin/stats' && req.method === 'GET') return await adminStats(req, env);
        // 네이버 앱의 검색은 시즌2 Worker 가 한다(검색 열쇠와 횟수 제한이 거기 있다)
        if (p === '/api/naver-search' && req.method === 'GET') return env.STORIES && url.searchParams.get('type') !== 'shop' /* 쇼핑은 검색 열쇠에 권한이 없어 늘 실패한다 */ ? await env.STORIES.fetch(new Request('https://example.com/X' + p + url.search, { headers: { 'cf-connecting-ip': req.headers.get('cf-connecting-ip') || '' } })) : json({ items: [] });
        if (req.method !== 'POST') return json({ error: 'method' }, 405);
        // 화면에서 난 오류 신고(시즌2 story-actions.js 가 보낸다) → DB 의 reports 표와 Workers 로그에 남긴다. 이름·대화일 수 있는 한글은 지운다
        if (p === '/api/report') {
          if (await limited(env, 'VISIT_LIMITER', req)) return json({ ok: false }, 429);
          const r = await body(req), t = (v, n) => String(v || '').replace(/[^\x20-\x7e]+/g, '?').slice(0, n);
          console.error('화면 오류', t(r.kind, 12), t(r.msg, 200), t(r.stack || r.src || r.img, 300), t(r.bundle, 20), (/iPhone|iPad|Android|Windows|Macintosh/.exec(req.headers.get('user-agent') || '') || ['?'])[0]);
          ctx.waitUntil(saveReport(env, r, req.headers.get('user-agent') || ''));
          return json({ ok: true });
        }
        if (p === '/api/visit') return (await limited(env, 'VISIT_LIMITER', req)) ? json({ ok: false }, 429) : json({ ok: await visit(env, await body(req)) });
        if (p === '/api/subscribe') return await apiSubscribe(env, req);
        if (p === '/api/test') return await apiTest(env, req);
        if (p === '/api/arm') return await apiArm(env, req);
        if (p === '/api/disarm') return await apiDisarm(env, req);
        if (p === '/api/opening') return await apiOpening(env, req);
        if (p === '/api/account/signup') return await apiSignup(env, req);
        if (p === '/api/account/login') return await apiLogin(env, req);
        if (p === '/api/account/save') return await apiSave(env, req, ctx);
        if (p === '/api/account/check') return await apiCheck(env, req);
        // 로컬 전용: 크론을 기다리지 않고 지금 바로 발송 처리
        if (p === '/api/dev/dispatch' && env.DEV_OPEN === '1') {
          const n = await dispatch(env, Date.now() + Number(url.searchParams.get('ahead') || 0));
          return json({ queued: n });
        }
        return json({ error: 'not found' }, 404);
      } catch (e) {
        console.error(e);
        ctx.waitUntil(saveReport(env, { kind: 'worker-error', msg: e && e.message, path: p }, req.headers.get('user-agent') || ''));
        return json({ error: 'server' }, 500);
      }
    }

    if (mounted && /^\/admin\/?$/.test(p)) return adminPage();

    // 앞부분 없이 들어온 주소는 /calendar/ 아래로
    if (!mounted) return new Response(null, { status: 302, headers: { location: BASE + (p.startsWith('//') ? '/' : p) + url.search, 'cache-control': 'no-store' } });
    if (isMedia(p)) return media(req, env, p);
    return env.ASSETS.fetch(req);
  },

  async scheduled(event, env, ctx) {
    // 정각에 맞춘 알림이 같은 분 안에 나가도록 예정 시각 기준 +1초까지 포함
    const now = Math.max(Date.now(), event.scheduledTime) + 1000;
    ctx.waitUntil(dispatch(env, now));
  },

  async queue(batch, env) {
    for (const msg of batch.messages) {
      await deliver(env, msg.body);
      msg.ack();
    }
  },
};
