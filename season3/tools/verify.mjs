// 서버 없이 돌리는 점검: node tools/verify.mjs
//  1) Web Push 암호화 ↔ 독립 구현 복호화 왕복
//  2) VAPID 서명 검증
//  3) 서버/폰 알림 이벤트 목록 일치
//  4) 이야기 데이터 정합성(label·대화방·결말), 무작위 플레이 20000회로 막힘/시각/결말 분포 확인
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { encrypt, vapidHeader } from '../worker/webpush.js';
import { ALL_EVENTS } from '../worker/events.js';
import { makeReceiver, decrypt, verifyVapid } from './decrypt.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
let fails = 0;
const ok = (cond, msg) => { console.log(`${cond ? '✓' : '✗'} ${msg}`); if (!cond) fails++; };

/* 1 */
{
  const rx = makeReceiver();
  const msg = JSON.stringify({ e: 'open1', t: '예시 알림' });
  const body = await encrypt(msg, rx.keys.p256dh, rx.keys.auth);
  let out = null;
  try { out = decrypt(rx, body); } catch (e) { console.error(e); }
  ok(out === msg, 'aes128gcm 암호화 → 독립 복호화 왕복');
}

/* 2 */
{
  const pair = await webcrypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']);
  const jwk = await webcrypto.subtle.exportKey('jwk', pair.privateKey);
  const pub = Buffer.from(await webcrypto.subtle.exportKey('raw', pair.publicKey)).toString('base64url');
  const env = { VAPID_PRIVATE_JWK: JSON.stringify(jwk), VAPID_PUBLIC_KEY: pub, VAPID_SUBJECT: 'https://example.invalid' };
  const ep = 'https://fcm.googleapis.com/fcm/send/abc';
  let claims = null;
  try { claims = verifyVapid(await vapidHeader(ep, env), ep); } catch (e) { console.error(e); }
  ok(claims && claims.sub === env.VAPID_SUBJECT, 'VAPID JWT 서명·aud·exp');
}

/* 3 */
{
  const ctx = { self: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'public/events.js'), 'utf8'), ctx);
  const phone = Object.keys(ctx.self.S3_EVENTS).sort().join(',');
  const server = [...ALL_EVENTS].sort().join(',');
  ok(phone === server, `알림 이벤트 목록 일치 (${ALL_EVENTS.length}개)`);
}

/* 4 */
{
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'public/s3-script.js'), 'utf8'), ctx);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'public/story/s3.js'), 'utf8'), ctx);
  // 대본은 중첩 모양으로 쓰고 엔진은 평평한 비트를 돈다 — 엔진과 같은 변환(s3-script.js)을 거친 뒤 검사한다
  const st = ctx.window.S3Script.prepare(ctx.window.S3_STORY);
  const problems = [];
  const optionsOf = (b) => (b.ask ? b.options : b.tool ? b.tool.options : b.pick ? b.pick.options : []);
  const KNOWN = ['msg', 'me', 'sys', 'ask', 'tool', 'flip', 'peek', 'music', 'profile', 'x', 'photo', 'ipad', 'flash', 'narr', 'say', 'pick', 'log', 'note', 'echo', 'wait', 'ending', 'clock', 'label', 'goto', 'fx', 'react', 'sendPhoto', 'ring'];
  const lists = [...st.chapters.map((c) => [c.id, c.beats]), ...st.endings.map((e) => [`결말 ${e.id}`, e.last || []])];
  for (const [id, beats] of lists) {
    const labels = beats.filter((b) => b.label).map((b) => b.label);
    for (const l of labels) if (labels.indexOf(l) !== labels.lastIndexOf(l)) problems.push(`${id}: 겹치는 label ${l}`);
    for (const b of beats) {
      if (!KNOWN.some((k) => k in b)) problems.push(`${id}: 엔진이 모르는 비트 ${JSON.stringify(b).slice(0, 80)}`);
      for (const t of [b.goto, ...optionsOf(b).map((o) => o.goto)]) if (t && !labels.includes(t)) problems.push(`${id}: 없는 label ${t}`);
      if (b.ask && b.options.some((o) => o.silent && o.say)) problems.push(`${id}: 말 없는 선택지에 say`);
      for (const k of ['msg', 'me', 'sys', 'ask']) if (b[k] && !st.threads[b[k]]) problems.push(`${id}: 없는 대화방 ${b[k]}`);
      if (b.profile && !st.threads[b.profile.tid]) problems.push(`${id}: 없는 대화방 ${b.profile.tid}`);
    }
  }
  const allTids = new Set(Object.values(st.phones).flat().flatMap((a) => a.threads || []));
  for (const t of Object.keys(st.threads)) if (!allTids.has(t)) problems.push(`홈 화면에 없는 대화방 ${t}`);
  for (const t of Object.keys(st.past || {})) if (!st.threads[t]) problems.push(`예전 대화: 없는 대화방 ${t}`);
  if (!st.endings.at(-1).when({})) problems.push('마지막 결말이 항상 참이 아님(빠지는 경우가 생김)');
  ok(problems.length === 0, '이야기 데이터 정합성' + (problems.length ? '\n   ' + [...new Set(problems)].join('\n   ') : ''));

  // 무작위 플레이: engine.js 와 같은 규칙(goto/label/if/fx)만 흉내 낸다. 결말 장면까지 끝까지 돈다
  const minutes = (c) => { const m = c.match(/(\d+)월 (\d+)일 (오[전후]) (\d+):(\d+)/); return m ? new Date(2030, m[1] - 1, +m[2], (+m[4] % 12) + (m[3] === '오후' ? 12 : 0), +m[5]).getTime() : null; };
  const tally = {}, back = new Set(), reached = new Set(), flagSet = new Set(), clueSet = new Set();
  const stuckAt = new Set();
  let stuck = 0;
  const RUNS = +process.env.RUNS || 20000;
  for (let run = 0; run < RUNS; run++) {
    const seen = run % 3 === 0 ? ['h1', 'h2', 'h3'] : run % 3 === 1 ? ['h1'] : [];
    const S = { vars: { ...st.vars }, clues: [], flags: [] };
    const q = {
      get v() { return S.vars; },
      has: (c) => S.clues.includes(c), flag: (f) => S.flags.includes(f),
      count: (l) => l.filter((c) => S.clues.includes(c)).length, seen: (h) => seen.includes(h),
      app: () => run % 2 === 0, // 절반은 '가상 톡 만들기' 를 받아 둔 폰
    };
    const fx = (f) => {
      if (!f) return;
      for (const [k, v] of Object.entries(f.add || {})) { if (!(k in st.vars)) stuckAt.add(`모르는 수치 ${k}`); S.vars[k] = (S.vars[k] || 0) + v; }
      Object.assign(S.vars, f.set || {});
      for (const c of [].concat(f.clue || [])) { clueSet.add(c); if (!S.clues.includes(c)) S.clues.push(c); }
      for (const g of [].concat(f.flag || [])) { flagSet.add(g); if (!S.flags.includes(g)) S.flags.push(g); }
      for (const g of [].concat(f.unflag || [])) { const i = S.flags.indexOf(g); if (i >= 0) S.flags.splice(i, 1); }
    };
    const photos = {};
    let now = 0, ending = null;
    /** 비트 목록 하나를 돈다. 결말 비트를 만나면 그 이름을, 막히면 'STUCK' 을 돌려준다 */
    const play = (id, beats) => {
      let i = 0, steps = 0;
      while (i < beats.length) {
        if (++steps > 3000) { stuckAt.add(`${id}: 끝나지 않음`); return 'STUCK'; }
        const b = beats[i];
        reached.add(b);
        let next;
        if (b.clock) { const t = minutes(b.clock); if (t && t < now) back.add(`${id}: ${b.clock} 이 앞 시각보다 이르다`); if (t) now = t; }
        if (b.if) next = b.if(q) ? b.goto : undefined;
        else if (b.goto) next = b.goto;
        else {
          fx(b.fx);
          if (b.tapClue && Math.random() < 0.5) fx({ clue: b.tapClue }); // 말풍선을 눌러 봤다
          const opts = optionsOf(b);
          if (b.photo) photos[b.photo.id] = b.photo;
          if (b.sendPhoto) { // 사진 앱에서 안 고쳤거나, 고친 결과 중 하나
            const p = photos[b.sendPhoto];
            if (!p) stuckAt.add(`${id}: 없는 사진 ${b.sendPhoto}`);
            const pick = Math.floor(Math.random() * ((p?.erase?.options.length || 0) + 1));
            fx(pick ? p.erase.options[pick - 1].fx : b.raw);
          } else if (opts.length) {
            const shown = opts.filter((o) => !o.if || o.if(q));
            if (!shown.length) { stuckAt.add(`${id}: 선택지가 모두 숨겨짐 ${JSON.stringify(opts.map((o) => o.text))}`); return 'STUCK'; }
            const o = shown[Math.floor(Math.random() * shown.length)];
            fx(o.fx); next = o.goto;
          } else if (b.peek || b.music || b.profile) {
            const c = b.peek ? b.peek.clue : b.music ? b.music.clue : b.profile.clue;
            if (c && Math.random() < 0.5) fx({ clue: c });
          } else if (b.ipad) {
            if (b.ipad.lastPageClue && Math.random() < 0.5) fx({ clue: b.ipad.lastPageClue });
            if (b.ipad.musicClue && Math.random() < 0.5) fx({ clue: b.ipad.musicClue });
            if (b.ipad.letterFx && seen.includes('h1') && Math.random() < 0.3) fx(b.ipad.letterFx);
            else if (Math.random() < 0.3) fx(b.ipad.unlockFx);
          } else if (b.flip) fx(Math.random() < 0.7 ? b.flip.ok : b.flip.fail);
          else if (b.flash) { if (Math.random() < 0.5) fx(b.flash.fx); }
          else if (b.ending) return b.ending;
        }
        i = next ? beats.findIndex((x) => x.label === next) : i + 1;
      }
      return null;
    };
    for (const ch of st.chapters) { now = Math.max(now, minutes(ch.clock) || 0); ending = play(ch.id, ch.beats); if (ending) break; }
    if (ending === 'STUCK') { stuck++; continue; }
    const e = !ending || ending === 'auto' ? st.endings.find((x) => x.when(q)) : st.endings.find((x) => x.id === ending);
    // 드문 결말(히든 ② 는 1000번에 한 번꼴)은 같은 상태에서 여러 번 돌려 갈래를 다 본다
    const keep = JSON.stringify([S, now]);
    let jam = false;
    for (let n = (tally[e.id] || 0) < 40 ? 25 : 1; n > 0; n--) {
      const [k, t] = JSON.parse(keep); Object.assign(S, k); now = t;
      if (play(`결말 ${e.id}`, e.last || []) === 'STUCK') jam = true;
    }
    if (jam) { stuck++; continue; }
    tally[e.id] = (tally[e.id] || 0) + 1;
  }
  ok(stuck === 0 && !stuckAt.size, `무작위 플레이 ${RUNS}회 막힘 없음 (막힘 ${stuck})` + (stuckAt.size ? '\n   ' + [...stuckAt].join('\n   ') : ''));
  ok(back.size === 0, '이야기 시각이 거꾸로 가지 않음' + (back.size ? '\n   ' + [...back].join('\n   ') : ''));
  const never = lists.flatMap(([id, beats]) => beats.filter((b) => !reached.has(b) && !b.label && !b.goto).map((b) => `${id}: ${JSON.stringify(b).slice(0, 110)}`));
  ok(never.length === 0, '안 나오는 장면 없음' + (never.length ? `\n   ${never.slice(0, 20).join('\n   ')}` : ''));
  const src = fs.readFileSync(path.join(ROOT, 'public/story/s3.js'), 'utf8');
  const used = (kind) => [...src.matchAll(new RegExp(`q\\.${kind}\\('([^']+)'\\)`, 'g'))].map((m) => m[1]);
  const ghosts = [...new Set([...used('flag').filter((f) => !flagSet.has(f)), ...used('has').filter((c) => !clueSet.has(c))])];
  ok(ghosts.length === 0, '조건에 쓰인 표시가 모두 어딘가에서 생김' + (ghosts.length ? ` (안 생김: ${ghosts.join(', ')})` : ''));
  const missing = st.endings.map((e) => e.id).filter((id) => !tally[id]);
  console.log('   결말 분포:', Object.entries(tally).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' · '));
  ok(missing.length === 0, '모든 결말 도달 가능' + (missing.length ? ` (안 나온 결말: ${missing.join(', ')})` : ''));
}

console.log(fails ? `\n실패 ${fails}개` : '\n모두 통과');
process.exit(fails ? 1 : 0);
