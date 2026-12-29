// 가배포 시험: node tools/e2e-lock.mjs   (약 1분 반. 서버를 스스로 띄우고 끈다)
// 0시 전 → 0시 알림 → 알림 뒤에도 게임 잠김 → PLAY_AT 이 되면 열림, 을 실제 시간 흐름으로 확인한다.
// LAUNCH_AT 을 몇 초 뒤로, PLAY_AT 을 그 1분 뒤로 잡고 로컬 Worker 를 따로(8792, 임시 DB) 돌린다.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execSync } from 'node:child_process';
import { makeReceiver, decrypt, verifyVapid } from './decrypt.mjs';

const BASE = 'http://127.0.0.1:8792', PORT = 8797;
const db = fs.mkdtempSync(path.join(os.tmpdir(), 's3-lock-'));
const got = [], rx = makeReceiver();
const inbox = http.createServer((req, res) => {
  const c = [];
  req.on('data', (x) => c.push(x));
  req.on('end', () => {
    try {
      verifyVapid(req.headers.authorization, `http://127.0.0.1:${PORT}${req.url}`);
      got.push(req.url.split('/')[2] + ':' + JSON.parse(decrypt(rx, Buffer.concat(c))).e);
      res.writeHead(201).end();
    } catch (e) { console.error('  ← 잘못된 알림:', e.message); res.writeHead(400).end(); }
  });
});
await new Promise((r) => inbox.listen(PORT, '127.0.0.1', r));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (f, ms) => { const t = Date.now(); let v; while (!(v = await f()) && Date.now() - t < ms) await sleep(250); return v; };
const post = async (p, b) => { const r = await fetch(BASE + p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }); return { status: r.status, ...(await r.json()) }; };
const state = async () => (await fetch(BASE + '/api/state')).json();
const story = async (p = '/calendar/story/s3.js') => (await fetch(BASE + p)).status;
const cron = () => fetch(BASE + '/__scheduled?cron=*+*+*+*+*');
const sub = (name, tz = 'Asia/Seoul') => post('/api/subscribe', { subscription: { endpoint: `http://127.0.0.1:${PORT}/p/${name}`, keys: rx.keys }, tz, lang: 'ko' });
let fails = 0;
const ok = (c, m) => { console.log(`${c ? '✓' : '✗'} ${m}`); if (!c) fails++; };

execSync(`npx wrangler d1 migrations apply calculator-s3 --local --persist-to "${db}"`, { stdio: 'ignore', env: { ...process.env, CI: '1' } });
const LAUNCH = Date.now() + 22_000, PLAY = LAUNCH + 64_000;
const DAY = new Date(LAUNCH + 9 * 3600_000).toISOString().slice(0, 10); // LAUNCH 의 한국 날짜(현지 0시 계산 기준)
const iso = (t) => new Date(t).toISOString();
const srv = spawn(`npx wrangler dev --port 8792 --ip 127.0.0.1 --test-scheduled --persist-to "${db}" --var DEV_OPEN:0 --var DEV_PUSH:1 --var LOCAL_DATE:${DAY} --var LAUNCH_AT:${iso(LAUNCH)} --var PLAY_AT:${iso(PLAY)}`, { shell: true, stdio: 'ignore' });

try {
  const s = await until(() => state().catch(() => null), 20_000);
  if (!s) throw new Error('서버가 안 켜짐');
  if (s.launchAt !== LAUNCH || s.now >= LAUNCH) throw new Error('시험 시각이 안 맞음(컴퓨터가 느리면 다시 실행)');

  console.log('· 0시 전');
  ok(s.open === false, '게임 잠김');
  ok((await story()) === 403, '대본 파일 403');
  const odd = await Promise.all(['/story/s3.js', '/%73tory/s3.js', '//story/s3.js', '/story%2Fs3.js', '/STORY/s3.js', '/calendar/%73tory/s3.js', '/calendar//story/s3.js', '/calendar/story%2Fs3.js', '/calendar/x/%2e%2e/story/s3.js', '/calendar/.%2Fstory/s3.js', '/calendar/%2573tory/s3.js', '/%63alendar/story/s3.js', '/calendar%2Fstory/s3.js', '/calendar/STORY/s3.js'].map((p) => fetch(BASE + p).then(async (r) => (await r.text()).includes('S3_STORY'))));
  ok(!odd.includes(true), '주소를 비틀어도 대본이 안 나옴');
  const a = await sub('kr');
  ok(a.openingAt === LAUNCH, `알림 신청 → 0시 예약 (${a.openingAt - LAUNCH}ms 차이)`);
  const us = await sub('us', 'Pacific/Honolulu');
  ok(us.openingAt >= LAUNCH, '해외 신청 → 한국 0시보다 빠르지 않음');
  await post('/api/test', { id: a.id });
  ok(await until(() => got.includes('kr:setup'), 5000), '확인 알림 「25일 0시에 연락할게」');
  await cron(); await sleep(1500);
  ok(!got.some((x) => /open/.test(x)), '0시 전에는 연락이 안 나감');

  await sleep(Math.max(0, LAUNCH - Date.now() + 200));
  console.log('· 0시');
  await cron();
  ok(await until(() => got.includes('kr:open1'), 8000), '첫 연락 「새 메시지가 있습니다」 도착');
  ok(!got.includes('kr:open2'), '둘째 연락은 아직');
  ok((await state()).open === false && (await story()) === 403, '연락이 나간 뒤에도 게임·대본은 잠김');
  ok((await post('/api/arm', { id: a.id, event: 'dh_wait' })).status === 403, '잠긴 동안 플레이 알림 예약 거부');
  const late = await sub('late');
  ok(late.openingAt === null, '0시 뒤 신청 → 지난 연락은 예약 안 함');
  await post('/api/test', { id: late.id });
  ok(await until(() => got.includes('late:setup_late'), 5000), '0시 뒤 신청 확인 알림 「좀 이따 연락할게」');

  await sleep(Math.max(0, LAUNCH + 60_200 - Date.now()));
  console.log('· 0시 1분');
  await cron();
  ok(await until(() => got.includes('kr:open2'), 8000), '둘째 연락 「누가 깔아줬어」 도착');
  await cron(); await sleep(1500);
  ok(got.filter((x) => x === 'kr:open1').length === 1 && got.filter((x) => x === 'kr:open2').length === 1, '연락은 한 번씩만');

  await sleep(Math.max(0, PLAY - Date.now() + 200));
  console.log('· 게임 여는 시각(PLAY_AT)');
  ok((await state()).open === true && (await story()) === 200, '게임·대본 열림');
} catch (e) { ok(false, e.message); }

try { execSync(process.platform === 'win32' ? `taskkill /pid ${srv.pid} /T /F` : `kill ${srv.pid}`, { stdio: 'ignore' }); } catch { /* 이미 꺼짐 */ }
inbox.close();
await sleep(500);
try { fs.rmSync(db, { recursive: true, force: true }); } catch { /* 임시 폴더라 남아도 됨 */ }
console.log(fails ? `\n실패 ${fails}개` : '\n모두 통과');
process.exit(fails ? 1 : 0);
