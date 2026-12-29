// 관리자 집계: example.com/calendar/admin
//  - note()       진행 기록이 올라올 때 요약 숫자만 progress 표에 적는다(실패해도 게임 저장에는 영향이 없다)
//  - adminStats() 집계 숫자. 비밀번호는 시즌2 관리자 페이지(example.com/X/admin)와 같다 — 시즌2 Worker 에 물어본다
//  - adminPage()  시즌2 관리자 페이지와 같은 모양
const ENDINGS = [
  ['h4_public', '결말 1', 1], ['h4_delete', '결말 2', 1], ['h4_equal', '결말 3', 1], ['h3', '결말 4', 1], ['h1', '결말 5', 1], ['h2', '결말 6', 1],
  ['zoom', '결말 7'], ['confess', '결말 8'], ['dohoon', '결말 9'], ['yj', '결말 10', 1], ['accomplice', '결말 11'], ['perfect', '결말 12'],
  ['forgive', '결말 13'], ['goodbye', '결말 14'], ['unread', '결말 15'],
];
const KNOWN = new Set([...ENDINGS.map((e) => e[0]), 'gaiden']);
const LANGS = new Set(['ko', 'en', 'ja', 'zh-CN']);
const HOUR = 3600e3, DAY = 24 * HOUR, KST = 9 * HOUR;
const kstDay = (t) => Math.floor((t + KST) / DAY);
const obj = (s) => { try { const v = JSON.parse(s); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

export async function note(env, id, data, now = Date.now()) {
  try {
    const save = obj(data['s3.save']), meta = obj(data['s3.meta']), l = data['unfinished-language-v1'];
    const ends = [...new Set((Array.isArray(meta.endings) ? meta.endings : []).filter((e) => KNOWN.has(e)))].sort();
    const ch = data['s3.save'] ? Math.max(1, Math.min(5, (save.ch | 0) + 1)) : 0;
    const best = ends.some((e) => e !== 'gaiden') ? 6 : ch;
    await env.DB.batch([
      env.DB.prepare(`INSERT INTO progress (id, first_at, at, ch, best, endings, runs, lang) VALUES (?1, ?2, ?2, ?3, ?4, ?5, ?6, ?7)
        ON CONFLICT(id) DO UPDATE SET at = ?2, ch = ?3, best = MAX(best, ?4), endings = ?5, runs = ?6, lang = ?7`)
        .bind(id, now, ch, best, JSON.stringify(ends), Math.max(0, Math.min(9999, meta.runs | 0)), LANGS.has(l) ? l : 'ko'),
      env.DB.prepare('INSERT OR IGNORE INTO visits (day, id) VALUES (?1, ?2)').bind(kstDay(now), id),
    ]);
  } catch (e) { console.warn('stats', e && e.message); }
}

/** 사이트에 들어온 기기 하나(계정이 없어도). 번호는 브라우저가 만든 무작위 24자리 */
export async function visit(env, b, now = Date.now()) {
  const id = String((b && b.id) || '');
  if (!/^[0-9a-f]{24}$/.test(id)) return false;
  await env.DB.prepare(`INSERT INTO site (id, first_at, at, web, app, acct) VALUES (?1, ?2, ?2, ?3, ?4, ?5)
    ON CONFLICT(id) DO UPDATE SET at = ?2, web = MAX(web, ?3), app = MAX(app, ?4), acct = MAX(acct, ?5)`).bind(id, now, b.app ? 0 : 1, b.app ? 1 : 0, b.acct ? 1 : 0).run();
  return true;
}

/* 화면 오류·이야기 멈춤 신고. 종류마다 최근 1,000건만 남긴다(사진 신고가 몰려도 진짜 오류가 밀려나지 않게).
   받는 칸을 정해 두고, 이름·대화일 수 있는 한글 등은 지운다. 게임 저장과 같은 DB 라서 오류가 한꺼번에 몰려도 Worker 하나가 1분에 30건까지만 쓴다 */
const KINDS = new Set(['error', 'rejection', 'img', 'stall', 'worker-error']);
let minute = 0, wrote = 0;
export async function saveReport(env, b, ua, now = Date.now()) {
  const m = Math.floor(now / 60e3);
  if (m !== minute) { minute = m; wrote = 0; }
  if (++wrote > 30) return;
  const t = (v, n) => String(v ?? '').replace(/[^\x20-\x7e]+/g, '?').slice(0, n), num = (v) => (Number.isFinite(v) ? v : undefined);
  const s = b.state && typeof b.state === 'object' ? b.state : {}, kind = KINDS.has(b.kind) ? b.kind : 'etc';
  const data = {
    msg: t(b.msg, 200), src: t(b.src || b.img, 160), line: num(b.line), col: num(b.col), stack: t(b.stack, 400), idleMin: num(b.idleMin),
    build: t(b.bundle, 20), lang: t(b.lang, 6), path: t(b.path, 80),
    os: t((/(?:iPhone OS|CPU OS|Android|Windows NT|Mac OS X) [\d._]+/.exec(ua) || [''])[0], 30),
    web: t((/(?:KAKAOTALK|Instagram|NAVER|SamsungBrowser|CriOS|FxiOS|Firefox|Edg|Chrome|Version)[/ ][\d.]+/.exec(ua) || [''])[0], 40),
    at: 'ch' in s ? { ch: num(s.ch), i: num(s.i), beat: t(s.beat, 60), mode: t(s.mode, 2), away: !!s.away, ask: !!s.ask } : undefined, // 이야기 자리(engine.js 의 E.at)
  };
  try {
    await env.DB.prepare('INSERT INTO reports (kind, at, data) VALUES (?1, ?2, ?3)').bind(kind, now, JSON.stringify(data)).run();
    if (Math.random() < 0.05) await env.DB.prepare('DELETE FROM reports WHERE kind = ?1 AND id <= (SELECT id FROM reports WHERE kind = ?1 ORDER BY id DESC LIMIT 1 OFFSET 1000)').bind(kind).run();
  } catch (e) { console.warn('report', e && e.message); }
}

/* 맞는 비밀번호는 10분 동안 기억한다(해시로) — 새로고침마다 시즌2 에 묻지 않게 */
let okKey = '', okUntil = 0, last = null;
const same = (a, b) => { if (!a || a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
async function allowed(req, env) {
  const key = String(req.headers.get('x-admin-key') || '');
  if (!key || key.length > 200) return 401;
  const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key)))].map((x) => x.toString(16).padStart(2, '0')).join('');
  if (Date.now() < okUntil && same(h, okKey)) return 200;
  const ip = req.headers.get('cf-connecting-ip') || 'unknown';
  if (env.ACCT_LIMITER && !(await env.ACCT_LIMITER.limit({ key: 'admin:' + ip })).success) return 429;
  if (env.ADMIN_KEY) { if (!same(key, env.ADMIN_KEY)) return 401; } // 로컬 시험용
  else {
    if (!env.STORIES) return 503;
    // 시즌2 는 비밀번호를 먼저 보고, 맞으면 잘못된 기기 번호라서 400 을 준다(아무것도 바꾸지 않는다)
    const r = await env.STORIES.fetch('https://example.com/X/api/admin/stats', { method: 'POST', headers: { 'x-admin-key': key, 'cf-connecting-ip': ip, 'content-type': 'application/json' }, body: '{"exclude":"-"}' });
    if (r.status !== 400) return r.status === 401 || r.status === 429 ? r.status : 503;
  }
  okKey = h; okUntil = Date.now() + 600e3;
  return 200;
}

export async function adminStats(req, env) {
  const st = await allowed(req, env);
  if (st !== 200) return json({ error: 'no' }, st);
  const now = Date.now(), db = env.DB;
  if (last && now - last.t < 20e3) return json(last.d); // 새로고침을 여러 번 눌러도 20초에 한 번만 센다
  const day = kstDay(now), hour = Math.floor((now + KST) / HOUR), day0 = day * DAY - KST;
  const [a, acc, subs, ends, chs, langs, hours, newDays, actDays, site, siteHours, siteDays] = await db.batch([
    db.prepare(`SELECT COUNT(*) AS n, COALESCE(SUM(at >= ?1), 0) AS m5, COALESCE(SUM(at >= ?2), 0) AS h1, COALESCE(SUM(at >= ?3), 0) AS today,
      COALESCE(SUM(best >= 1), 0) AS b1, COALESCE(SUM(best >= 2), 0) AS b2, COALESCE(SUM(best >= 3), 0) AS b3, COALESCE(SUM(best >= 4), 0) AS b4, COALESCE(SUM(best >= 5), 0) AS b5, COALESCE(SUM(best >= 6), 0) AS b6,
      COALESCE(SUM(runs), 0) AS runs, COALESCE(SUM(runs >= 2), 0) AS again, COALESCE(MAX(json_array_length(endings)), 0) AS emax FROM progress`).bind(now - 5 * 60e3, now - HOUR, day0),
    db.prepare('SELECT COUNT(*) AS n FROM accounts'),
    db.prepare('SELECT COUNT(*) AS n FROM subs'),
    db.prepare(`SELECT j.value AS e, COUNT(*) AS n FROM progress, json_each(progress.endings) AS j WHERE progress.endings != '[]' GROUP BY j.value`),
    db.prepare('SELECT ch, COUNT(*) AS n FROM progress WHERE ch > 0 GROUP BY ch'),
    db.prepare('SELECT lang, COUNT(*) AS n FROM progress GROUP BY lang'),
    db.prepare(`SELECT (first_at + ${KST}) / ${HOUR} AS h, COUNT(*) AS n FROM progress WHERE first_at >= ?1 GROUP BY h`).bind((hour - 23) * HOUR - KST),
    db.prepare(`SELECT (first_at + ${KST}) / ${DAY} AS d, COUNT(*) AS n FROM progress WHERE first_at >= ?1 GROUP BY d`).bind(day0 - 13 * DAY),
    db.prepare('SELECT day AS d, COUNT(*) AS n FROM visits WHERE day >= ?1 GROUP BY day').bind(day - 13),
    db.prepare(`SELECT COUNT(*) AS n, COALESCE(SUM(at >= ?1), 0) AS h1, COALESCE(SUM(at >= ?2), 0) AS today, COALESCE(SUM(web), 0) AS web, COALESCE(SUM(app), 0) AS app,
      COALESCE(SUM(acct = 0), 0) AS only, MIN(first_at) AS since FROM site`).bind(now - HOUR, day0),
    db.prepare(`SELECT (first_at + ${KST}) / ${HOUR} AS h, COUNT(*) AS n FROM site WHERE first_at >= ?1 GROUP BY h`).bind((hour - 23) * HOUR - KST),
    db.prepare(`SELECT (first_at + ${KST}) / ${DAY} AS d, COUNT(*) AS n FROM site WHERE first_at >= ?1 GROUP BY d`).bind(day0 - 13 * DAY),
  ]).then((rs) => rs.map((r) => r.results || []));
  const p = a[0], cnt = Object.fromEntries(ends.map((r) => [r.e, r.n])), by = (rows, k) => new Map(rows.map((r) => [r[k], r.n]));
  const hm = by(hours, 'h'), nm = by(newDays, 'd'), am = by(actDays, 'd'), cm = by(chs, 'ch'), lm = by(langs, 'lang'), shm = by(siteHours, 'h'), sdm = by(siteDays, 'd');
  const table = ENDINGS.map(([id, title, hid]) => ({ title, kind: hid ? '히든' : '일반', seen: cnt[id] || 0, notSeen: p.b6 - (cnt[id] || 0) }));
  const d = {
    at: now, accounts: acc[0].n, players: p.n, subs: subs[0].n, now5: p.m5, hour1: p.h1, today: p.today,
    site: site[0],
    funnel: [['계정 만들기', acc[0].n], ['이야기 시작', p.b1], ['2장', p.b2], ['3장', p.b3], ['4장', p.b4], ['5장', p.b5], ['엔딩', p.b6]],
    chapters: [1, 2, 3, 4, 5].map((c) => [c + '장', cm.get(c) || 0]),
    endings: { table, total: table.reduce((s, x) => s + x.seen, 0), max: p.emax, runs: p.runs, again: p.again, gaiden: cnt.gaiden || 0 },
    langs: [['한국어', 'ko'], ['영어', 'en'], ['일본어', 'ja'], ['중국어', 'zh-CN']].map(([k, l]) => [k, lm.get(l) || 0]),
    hours: Array.from({ length: 24 }, (_, i) => { const h = hour - 23 + i; return [h % 24 + '시', hm.get(h) || 0, shm.has(h) ? shm.get(h) : null]; }),
    days: Array.from({ length: 14 }, (_, i) => { const x = day - 13 + i; return { d: new Date(x * DAY).toISOString().slice(5, 10).replace('-', '/'), n: nm.get(x) || 0, a: am.has(x) ? am.get(x) : null, s: sdm.get(x) || 0 }; }),
  };
  last = { t: now, d };
  return json(d);
}

export function adminPage() {
  return new Response(HTML, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'referrer-policy': 'no-referrer', 'x-frame-options': 'DENY' } });
}

const HTML = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>시즌3 플레이 통계</title><style>
:root{--bg:#f4f4f6;--card:#fff;--ink:#16161a;--sub:#6e6e76;--line:#ececf0;--hi:#e5484d;--lo:#0a84ff}
@media (prefers-color-scheme:dark){:root{--bg:#0e0e10;--card:#1a1a1e;--ink:#f2f2f4;--sub:#9a9aa3;--line:#2a2a30}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif}
main{max-width:720px;margin:0 auto;padding:20px 16px 40px}h1{font-size:22px;margin:4px 0 2px}p.at{color:var(--sub);font-size:12px;margin:0 0 14px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:12px}
.card{background:var(--card);border-radius:14px;padding:14px 16px}.card h2{font-size:13px;color:var(--sub);margin:0 0 8px;font-weight:600}
.row{display:flex;justify-content:space-between;padding:3px 0}.row span{color:var(--sub)}.row b{font-variant-numeric:tabular-nums}
table{width:100%;border-collapse:collapse;font-size:14px}th,td{padding:8px 6px;border-bottom:1px solid var(--line);text-align:left}th{color:var(--sub);font-weight:600;font-size:12px}
.n{text-align:right;font-variant-numeric:tabular-nums}tr.hi td.seen{color:var(--hi);font-weight:700}tr.lo td.miss{color:var(--lo);font-weight:700}
form{display:flex;gap:8px;margin-top:30px}input{flex:1;height:42px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);padding:0 12px;font-size:16px}
button{height:42px;border-radius:10px;border:0;background:var(--ink);color:var(--bg);padding:0 16px;font-weight:700;font-size:14px}.err{color:var(--hi);font-size:13px;min-height:18px}
.legend{color:var(--sub);font-size:12px;margin:8px 0 0}
.bars{display:grid;grid-template-columns:minmax(52px,max-content) minmax(48px,1fr) auto;gap:7px 8px;align-items:center;font-size:13px}.bar{display:contents}
.bar .bl{color:var(--sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:170px}.bar .bt{height:10px;background:var(--line);border-radius:5px;overflow:hidden}
.bar .bt i{display:block;height:100%;border-radius:5px;min-width:2px}.bar b{font-variant-numeric:tabular-nums;text-align:right;min-width:44px;font-size:13px}
.chart{width:100%;height:auto;display:block}.chart .gl{stroke:var(--line)}.chart .ra{fill:var(--lo);opacity:.28}.chart .rn{fill:var(--lo)}.chart .tx{fill:var(--sub);font-size:11px}
.key{display:inline-block;width:10px;height:10px;border-radius:2px;vertical-align:-1px;margin:0 4px 0 10px}
</style></head><body><main id="app"></main><script>
const app=document.getElementById('app'),K='s3-admin';let key='';try{key=localStorage.getItem(K)||'';}catch(e){}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),N=n=>Number(n).toLocaleString('ko-KR'),pc=(n,all)=>all?Math.round(n/all*100)+'%':'-';
function login(msg){app.innerHTML='<h1>시즌3 플레이 통계</h1><form id="f"><input id="k" type="password" placeholder="관리자 비밀번호(시즌2와 같음)" autocomplete="current-password"><button>보기</button></form><p class="err">'+esc(msg||'')+'</p>';
 document.getElementById('f').onsubmit=e=>{e.preventDefault();key=document.getElementById('k').value.trim();load();};}
const row=(k,v)=>'<div class="row"><span>'+k+'</span><b>'+v+'</b></div>',card=(h,b)=>'<div class="card"><h2>'+h+'</h2>'+b+'</div>',wide=(h,b)=>'<div class="card" style="margin-bottom:12px"><h2>'+h+'</h2>'+b+'</div>';
const bars=items=>{const mx=Math.max(1,...items.map(x=>x.v));return '<div class="bars">'+items.map(x=>'<div class="bar"><span class="bl">'+esc(x.k)+'</span><span class="bt"><i style="width:'+(x.v/mx*100).toFixed(1)+'%;background:'+(x.c||'var(--lo)')+'"></i></span><b>'+x.t+'</b></div>').join('')+'</div>';};
/* 기둥 그래프: [{k 이름표, n 진한 기둥, a 옅은 기둥}] */
function chart(list,every,name){const W=600,H=170,P=20,n=list.length,mx=Math.max(1,...list.map(x=>Math.max(x.n,x.a||0))),bw=(W-P-4)/n,y=v=>H-(H-P)*v/mx;
 let s='<svg class="chart" viewBox="0 0 '+W+' '+(H+22)+'" role="img" aria-label="'+name+'">';
 for(let i=0;i<=4;i++){const g=P+(H-P)*i/4;s+='<line class="gl" x1="'+P+'" x2="'+W+'" y1="'+g+'" y2="'+g+'"/>';}
 list.forEach((x,i)=>{const X=P+i*bw,r=(c,v,l,w,t)=>'<rect class="'+c+'" x="'+l.toFixed(1)+'" y="'+y(v).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+(H-y(v)).toFixed(1)+'"><title>'+x.k+' '+t+' '+N(v)+'명</title></rect>';
  if(x.a!=null)s+=r('ra',x.a,X+1,bw-2,'접속');s+=r('rn',x.n,X+bw*.25,bw*.5,'새로 옴');
  if((n-1-i)%every===0)s+='<text class="tx" x="'+(X+bw/2).toFixed(1)+'" y="'+(H+16)+'" text-anchor="middle">'+x.k+'</text>';});
 return s+'<text class="tx" x="'+P+'" y="'+(P-6)+'">'+N(mx)+'명</text></svg>';}
async function load(){let r;const url=location.pathname.replace(/\\/admin\\/?$/,'')+'/api/admin/stats';try{r=await fetch(url,{headers:{'X-Admin-Key':key},cache:'no-store'});}catch(e){return login('연결할 수 없습니다.');}
 if(r.status===401){try{localStorage.removeItem(K);}catch(e){}return login('비밀번호가 맞지 않습니다.');}if(r.status===429)return login('잠시 후 다시 시도해 주세요.');if(!r.ok)return login('불러오지 못했습니다.');
 try{localStorage.setItem(K,key);}catch(e){}const d=await r.json(),s=d.site,e=d.endings,t=e.table,ended=d.funnel[6][1],start=d.funnel[1][1];
 const mxS=Math.max(...t.map(x=>x.seen)),mxM=Math.max(...t.map(x=>x.notSeen));
 app.innerHTML='<h1>시즌3 플레이 통계</h1><p class="at">'+new Date(d.at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})+' 기준 · 계정 '+N(d.accounts)+'개 <button id="re" style="height:30px;padding:0 12px;font-size:12px;margin-left:6px">새로고침</button></p>'
 +'<div class="grid">'+card('사이트 접속 (계정 없이도)',row('최근 1시간',N(s.h1)+'대')+row('오늘',N(s.today)+'대')+row('총',N(s.n)+'대')+row('접속만 하고 계정 없음',N(s.only)+'대'))
 +card('어디로 열었나',row('브라우저',N(s.web)+'대')+row('홈 화면 앱',N(s.app)+'대')+'<p class="legend">'+(s.since?new Date(s.since).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'})+'부터 셉니다. ':'')+'아이폰은 사파리와 홈 화면 앱을 따로 셉니다.</p>')
 +card('게임하는 사람 (계정)',row('최근 5분',N(d.now5)+'명')+row('최근 1시간',N(d.hour1)+'명')+row('오늘',N(d.today)+'명')+row('총',N(d.players)+'명'))
 +card('시작과 엔딩',row('이야기 시작',N(start)+'명')+row('엔딩까지',N(ended)+'명 ('+pc(ended,start)+')')+row('두 번 이상 본 사람',N(e.again)+'명')+row('알림 켠 기기',N(d.subs)+'대'))
 +card('본 엔딩 수',row('전체 합계',N(e.total)+'개')+row('1인 평균',(ended?Math.round(e.total/ended*100)/100:0)+'개')+row('가장 많은 사람',e.max+'개')+row('외전 본 사람',N(e.gaiden)+'명'))+'</div>'
 +wide('시간별 새로 온 사람 (최근 24시간)',chart(d.hours.map(x=>({k:x[0],n:x[1],a:x[2]})),3,'시간별 새로 온 사람')+'<p class="legend"><span class="key" style="background:var(--lo);margin-left:0"></span>계정을 만든 사람<span class="key" style="background:var(--lo);opacity:.28"></span>사이트에 처음 들어온 기기</p>')
 +wide('날짜별 접속 (최근 14일)',chart(d.days.map(x=>({k:x.d,n:x.n,a:x.a})),2,'날짜별 접속')+'<p class="legend"><span class="key" style="background:var(--lo);margin-left:0"></span>새로 온 사람<span class="key" style="background:var(--lo);opacity:.28"></span>그날 접속한 사람 (12/25부터 기록)</p>')
 +'<div class="grid">'+card('어디까지 했나',bars(d.funnel.map((x,i)=>({k:x[0],v:x[1],t:N(x[1])+' · '+pc(x[1],d.funnel[0][1]),c:i===6?'var(--hi)':''}))))
 +card('지금 몇 장에 있나',bars(d.chapters.map(x=>({k:x[0],v:x[1],t:N(x[1])+'명'}))))
 +card('언어',bars(d.langs.map(x=>({k:x[0],v:x[1],t:N(x[1])+'명'}))))+'</div>'
 +'<div class="card"><h2>엔딩별</h2><div style="margin-bottom:10px">'+bars([...t].sort((a,b)=>b.seen-a.seen).map(x=>({k:x.title,v:x.seen,t:N(x.seen)+'명',c:x.kind==='히든'?'var(--hi)':''})))+'</div>'
 +'<table><thead><tr><th>엔딩</th><th>종류</th><th class="n">본 사람</th><th class="n">못 본 사람</th></tr></thead><tbody>'+t.map(x=>'<tr class="'+(x.seen===mxS&&mxS?'hi ':'')+(x.notSeen===mxM&&mxM?'lo':'')+'"><td>'+esc(x.title)+'</td><td>'+x.kind+'</td><td class="n seen">'+N(x.seen)+'</td><td class="n miss">'+N(x.notSeen)+'</td></tr>').join('')
 +'</tbody></table><p class="legend">막대: 파랑 = 일반, 빨강 = 히든 · 못 본 사람 = 엔딩을 하나라도 본 사람 중 이 엔딩을 못 본 수<br>숫자는 게임이 기록을 올릴 때(약 3분마다, 앱을 내릴 때) 바뀝니다.</p></div>';
 document.getElementById('re').onclick=load;}
if(key)load();else login();
</script></body></html>`;
