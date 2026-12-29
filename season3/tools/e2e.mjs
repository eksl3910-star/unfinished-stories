// 로컬 끝단 시험: node tools/e2e.mjs http://127.0.0.1:8790/calendar
// 가짜 푸시 서비스(127.0.0.1:8798)를 띄우고, 로컬 Worker(DEV_OPEN=1)에 구독 → 개통 확인 알림 → 오프닝 예약 → 강제 발송 → 큐 →
// 실제로 암호화된 알림이 도착해 복호화되는지까지 확인한다.
import http from 'node:http';
import { makeReceiver, decrypt, verifyVapid } from './decrypt.mjs';

const BASE = process.argv[2] || 'http://127.0.0.1:8790/calendar';
const PORT = 8798;
const rx = makeReceiver();
const got = [];

const server = http.createServer((req, res) => {
  const chunks = [];
  req.on('data', (c) => chunks.push(c));
  req.on('end', () => {
    try {
      const ep = `http://127.0.0.1:${PORT}${req.url}`;
      verifyVapid(req.headers.authorization, ep);
      const text = decrypt(rx, Buffer.concat(chunks));
      got.push(JSON.parse(text).e);
      console.log('  ← 알림 도착:', text, `(TTL ${req.headers.ttl}, ${req.headers['content-encoding']})`);
      res.writeHead(201).end();
    } catch (e) {
      console.error('  ← 잘못된 알림:', e.message);
      res.writeHead(400).end();
    }
  });
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));

const post = async (p, body) => (await fetch(BASE + p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).json();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const waitFor = async (pred, ms = 15000) => { const t = Date.now(); while (!pred() && Date.now() - t < ms) await sleep(200); return pred(); };
let fails = 0;
const ok = (c, m) => { console.log(`${c ? '✓' : '✗'} ${m}`); if (!c) fails++; };

const state = await (await fetch(BASE + '/api/state')).json();
ok(typeof state.now === 'number' && state.open === true, `/api/state (open=${state.open}, waiting=${state.waiting})`);
ok((await fetch(BASE + '/story/s3.js')).status === 200, '공개 상태에서 /story 열림');
{ // iPhone 은 소리·영상을 나눠 받을 수 있어야 재생한다
  const r = await fetch(BASE + '/assets/calls/dh-sulk.m4a', { headers: { range: 'bytes=0-1' } });
  ok(r.status === 206 && /^bytes 0-1\/\d+$/.test(r.headers.get('content-range') || '') && (await r.arrayBuffer()).byteLength === 2, '소리 파일을 나눠 보냄(206)');
}

const sub = await post('/api/subscribe', {
  subscription: { endpoint: `http://127.0.0.1:${PORT}/push/${Date.now()}`, keys: rx.keys },
  tz: 'Asia/Seoul', lang: 'ko',
});
ok(typeof sub.id === 'string' && sub.id.length === 32, '구독 저장');

const bad = await (await fetch(BASE + '/api/subscribe', { method: 'POST', headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ subscription: { endpoint: 'https://evil.example.com/x', keys: rx.keys } }) })).json();
ok(bad.error === 'bad subscription', '모르는 푸시 주소 거부');

const t = await post('/api/test', { id: sub.id });
ok(t.ok && (await waitFor(() => got.includes('setup_late'))), '개통 확인 알림(setup_late) 즉시 도착');

const arm = await post('/api/arm', { id: sub.id, event: 'open1' });
ok(arm.ok && arm.at, '늦게 온 사람 오프닝 예약(3분 뒤)');
const again = await post('/api/arm', { id: sub.id, event: 'open1' });
ok(again.already === true, '오프닝은 한 번만 예약');

const n = await post('/api/arm', { id: sub.id, event: 'dh_photo', delay: 60 });
ok(n.ok, 'nudge 예약');
ok((await post('/api/arm', { id: sub.id, event: 'rm_rf', delay: 60 })).error === 'bad event', '모르는 이벤트 거부');

// 크론 대신 4분 앞당겨 발송 처리 → 큐 컨슈머가 보낸다
const d = await (await fetch(BASE + '/api/dev/dispatch?ahead=' + 4 * 60_000, { method: 'POST' })).json();
ok(d.queued === 3, `발송 대상 묶기 (${d.queued}건: open1·open2·dh_photo)`);
ok(await waitFor(() => ['open1', 'open2', 'dh_photo'].every((e) => got.includes(e)), 20000), '큐를 거쳐 open1·open2·dh_photo 도착');

const d2 = await (await fetch(BASE + '/api/dev/dispatch?ahead=' + 4 * 60_000, { method: 'POST' })).json();
ok(d2.queued === 0, '같은 알림은 다시 안 나감');

server.close();
console.log(fails ? `\n실패 ${fails}개` : '\n모두 통과');
process.exit(fails ? 1 : 0);
