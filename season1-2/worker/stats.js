/* Play statistics for the owner only.
   POST /api/beat  — the game, once per page load and when the story starts, an ending is seen or the page is left: {id, endings, started, played}
                     (played = minutes since its last message. A page still on the old version sends no played and a beat each minute.)
                     id is a random anonymous device id; nothing else about the player is sent or stored.
   GET  /admin     — the stats page (asks for the password, kept in this browser after the first time)
   GET  /api/admin/stats — the numbers, only with header X-Admin-Key = the ADMIN_KEY secret
   POST /api/admin/stats — {exclude:id} removes that device from the numbers (same header); the admin page sends it for its own browser
   Tables: migrations/0001_stats.sql (D1 database tus-stats, binding STATS). */
const ENDINGS = [
  ['END-01', '재회', 'END-01'], ['END-02', '재회', 'END-02'], ['END-03', '이별', 'END-03'], ['END-04', '이별', 'END-04'],
  ['END-05', '이별', 'END-05'], ['END-06', '이별', 'END-06'], ['END-07', '이별', 'END-07'], ['END-08', '새드', 'END-08'], ['END-09', '해피', 'END-09'], ['END-19', '히든', 'END-19'], ['END-20', '히든', 'END-20']];
const KNOWN = new Set(ENDINGS.map(e => e[0]));
/* story 2's endings (dist/s2-story.js END_META), counted in their own column endings2 (migrations/0004_endings2.sql) */
const ENDINGS2 = [
  ['S2-END-01', '해피', 'S2-END-01'], ['S2-END-02', '해피', 'S2-END-02'], ['S2-END-03', '이별', 'S2-END-03'], ['S2-END-04', '이별', 'S2-END-04'],
  ['S2-END-05', '이별', 'S2-END-05'], ['S2-END-06', '이별', 'S2-END-06'], ['S2-END-07', '새드', 'S2-END-07'], ['S2-END-08', '히든', 'S2-END-08'], ['S2-END-09', '새드', 'S2-END-09'], ['S2-END-10', '히든', 'S2-END-10']];
const KNOWN2 = new Set(ENDINGS2.map(e => e[0]));
const MIN = 60000, DAY = 86400000, KST = 9 * 3600000;
const kstDay = t => Math.floor((t + KST) / DAY);
/* one row per device per Korean day (migrations/0006_daily.sql), for the admin page's "그날 접속한 사람" graph.
   Kept apart from the beat's own write so a missing table can never break the game's beat. */
/* season 2 hidden ending: which of the three truths this device has met (migrations/0007_hid08.sql). Kept apart from the beat's
   own write, so a missing column can never break the game's beat; an empty or missing list leaves the stored one as it is. */
const HID08 = ['cheat', 'family', 'crop'];
async function markHid08(env, id, b) {
  try {
    if (!Array.isArray(b.hid08) || !b.hid08.length) return;
    const list = JSON.stringify(HID08.filter(t => b.hid08.includes(t)));
    if (list !== '[]') await env.STATS.prepare('UPDATE players SET hid08 = ?1 WHERE id = ?2').bind(list, id).run();
  } catch (e) { /* stats must never break the game */ }
}
async function markDay(env, id, now) {
  try {
    const day = kstDay(now);
    await env.STATS.prepare('INSERT OR IGNORE INTO daily (day, player) VALUES (?1, ?2)').bind(day, id).run();
    if (Math.random() < 0.005) await env.STATS.prepare('DELETE FROM daily WHERE day < ?1').bind(day - 120).run();
  } catch (e) { /* stats must never break the game */ }
}
/* whether a device started the story is recorded from this moment on (2026-11-06 00:20 KST); the funnel counts only devices that first came after it */
const STARTED_FROM = Date.UTC(2026, 10, 5, 15, 20);
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const ip = r => r.headers.get('CF-Connecting-IP') || 'unknown';

export async function beat(request, env) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  if (!env.STATS) return json({ error: 'unavailable' }, 503);
  if (env.BEAT_LIMITER) { const { success } = await env.BEAT_LIMITER.limit({ key: ip(request) }); if (!success) return json({ error: 'rate_limited' }, 429); }
  let b; try { b = JSON.parse((await request.text()).slice(0, 1000)); } catch (e) { return json({ error: 'bad_json' }, 400); }
  if (!env.ADMIN_KEY) return json({ error: 'unavailable' }, 503);
  /* device ids are issued here and signed, so made-up ids are not counted. A device without one asks for one (2 a minute per IP). */
  if (b.new) {
    if (env.BEAT_NEW_LIMITER) { const { success } = await env.BEAT_NEW_LIMITER.limit({ key: ip(request) }); if (!success) return json({ error: 'rate_limited' }, 429); }
    const nid = [...crypto.getRandomValues(new Uint8Array(12))].map(x => x.toString(36).padStart(2, '0')).join('').slice(0, 20);
    return json({ id: nid, sig: await sign(env, nid) });
  }
  const id = String(b.id || '');
  if (!/^[a-z0-9]{12,40}$/.test(id)) return json({ error: 'bad_id' }, 400);
  let issued;
  if (b.sig && b.sig === await sign(env, id)) issued = null;
  else { /* devices recorded before ids were signed keep their id and get its signature now */
    const known = await env.STATS.prepare('SELECT 1 AS k FROM players WHERE id = ?1').bind(id).first();
    if (!known) return json({ error: 'bad_sig' }, 401);
    issued = await sign(env, id); }
  /* 정보 삭제 및 탈퇴: this device takes its own rows out */
  if (b.delete) {
    await env.STATS.batch([env.STATS.prepare('DELETE FROM players WHERE id = ?1').bind(id), env.STATS.prepare('DELETE FROM beats WHERE player = ?1').bind(id)]);
    try { await env.STATS.prepare('DELETE FROM daily WHERE player = ?1').bind(id).run(); } catch (e) { }
    return json({ ok: true });
  }
  /* which story sent it: the game sends story (1 or 2). Pages from before that (still cached) send none: a list holding S2- ids is
     story 2's, and an empty list leaves the stored endings as they are, since it may be story 2's still-empty list (owner, 2026-11-12:
     a story 2 beat used to overwrite the device's story 1 endings with []). */
  const raw = (Array.isArray(b.endings) ? b.endings : []).map(String);
  const story = b.story === 2 || b.story === 1 ? b.story : raw.some(e => e.startsWith('S2-')) ? 2 : 0;
  const known = story === 2 ? KNOWN2 : KNOWN;
  /* (2026-11-15) season 2's hidden ending counts only with all three truths met: the game sends hid08 with them. A page still on
     the old version (open since before then) resends the stored S2-END-08 without it — 26 devices in ten minutes — so it is dropped. */
  const full08 = Array.isArray(b.hid08) && ['cheat', 'family', 'crop'].every(t => b.hid08.includes(t));
  const endings = JSON.stringify([...new Set(raw.filter(e => known.has(e) && (e !== 'S2-END-08' || full08)))].sort());
  const keep = story === 0 && endings === '[]';
  const col = story === 2 ? 'endings2' : 'endings';
  const started = b.started || endings !== '[]' ? 1 : 0;
  /* which season this device opened (migrations/0005_seasons.sql): at1/at2 = its last beat from that season, st1/st2 = started there.
     A page that sends no story but story 1 endings is season 1; one with nothing to tell by is left unmarked. */
  const season = story || (endings !== '[]' ? 1 : 0);
  const setE = (keep ? '' : `, ${col} = ?3`) + (season ? `, at${season} = ?2, st${season} = MAX(st${season}, ?4)` : '');
  const insS = season ? `, at${season}, st${season}` : '', valS = season ? ', ?2, ?4' : '';
  const now = Date.now(), minute = Math.floor(now / MIN);
  if (typeof b.played === 'number') {
    const played = Math.max(0, Math.min(600, Math.floor(b.played)));
    await env.STATS.prepare(`INSERT INTO players (id, first_at, last_at, minutes, ${col}, started${insS}) VALUES (?1, ?2, ?2, ?5, ?3, ?4${valS})
      ON CONFLICT(id) DO UPDATE SET minutes = minutes + ?5, last_at = ?2${setE}, started = MAX(started, ?4)`).bind(id, now, endings, started, played).run();
    await markDay(env, id, now);
    if (story === 2) await markHid08(env, id, b);
    return json(issued ? { ok: true, sig: issued } : { ok: true });
  }
  /* a minute of play is counted only when at least 50 s have passed since this device's last beat */
  await env.STATS.batch([
    env.STATS.prepare(`INSERT INTO players (id, first_at, last_at, minutes, ${col}, started${insS}) VALUES (?1, ?2, ?2, 1, ?3, ?4${valS})
      ON CONFLICT(id) DO UPDATE SET minutes = minutes + CASE WHEN ?2 - last_at >= 50000 THEN 1 ELSE 0 END, last_at = ?2${setE}, started = MAX(started, ?4)`).bind(id, now, endings, started),
    env.STATS.prepare('INSERT OR IGNORE INTO beats (minute, player) VALUES (?1, ?2)').bind(minute, id)]);
  const row = await env.STATS.prepare('SELECT COUNT(*) AS n FROM beats WHERE minute = ?1').bind(minute).first();
  /* the all-time peak is written only when it goes up (the update matches no row otherwise) */
  await env.STATS.prepare(`INSERT OR IGNORE INTO stats (k, v) VALUES ('peak_all', 0)`).run();
  await env.STATS.prepare(`UPDATE stats SET v = ?1 WHERE k = 'peak_all' AND v < ?1`).bind(row?.n || 0).run();
  /* keep only the last ~25 hours of per-minute rows (the all-time peak is kept in stats) */
  if (Math.random() < 0.02) await env.STATS.prepare('DELETE FROM beats WHERE minute < ?1').bind(minute - 1500).run();
  await markDay(env, id, now);
  if (story === 2) await markHid08(env, id, b);
  return json(issued ? { ok: true, sig: issued } : { ok: true });
}
async function sign(env, id) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode('beat:' + env.ADMIN_KEY), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(id)));
  return [...mac.slice(0, 16)].map(x => x.toString(16).padStart(2, '0')).join('');
}

function sameKey(a, b) { a = String(a || ''); b = String(b || ''); if (!a || a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }

/* a report from the game; only the newest 1000 are kept, so a burst of errors cannot fill the database */
export async function saveReport(env, kind, raw) {
  if (!env.STATS) return;
  try {
    await env.STATS.prepare('INSERT INTO reports (kind, at, data) VALUES (?1, ?2, ?3)').bind(kind, Date.now(), raw).run();
    if (Math.random() < 0.05) await env.STATS.prepare('DELETE FROM reports WHERE id <= (SELECT MAX(id) FROM reports) - 1000').run();
  } catch (e) { /* a report must never break the game */ }
}

export async function adminStats(request, env) {
  if (!env.STATS || !env.ADMIN_KEY) return json({ error: 'unavailable' }, 503);
  if (env.ADMIN_LIMITER) { const { success } = await env.ADMIN_LIMITER.limit({ key: ip(request) }); if (!success) return json({ error: 'rate_limited' }, 429); }
  if (!sameKey(request.headers.get('X-Admin-Key'), env.ADMIN_KEY)) return json({ error: 'unauthorized' }, 401);
  if (request.method === 'POST') {
    let b; try { b = JSON.parse((await request.text()).slice(0, 200)); } catch (e) { return json({ error: 'bad_json' }, 400); }
    const id = String(b.exclude || ''); if (!/^[a-z0-9]{12,40}$/.test(id)) return json({ error: 'bad_id' }, 400);
    await env.STATS.batch([env.STATS.prepare('DELETE FROM players WHERE id = ?1').bind(id), env.STATS.prepare('DELETE FROM beats WHERE player = ?1').bind(id)]);
    try { await env.STATS.prepare('DELETE FROM daily WHERE player = ?1').bind(id).run(); } catch (e) { }
    return json({ ok: true });
  }
  const now = Date.now(), db = env.STATS;
  const one = async (sql, ...v) => (await db.prepare(sql).bind(...v).first()) || {};
  /* everything is counted inside D1: with 150,000+ devices, reading every row into the Worker and parsing it ran out of CPU and the page could not load */
  const a = await one(`SELECT COUNT(*) AS total, COALESCE(SUM(last_at >= ?1), 0) AS day, AVG(minutes) AS avg, MIN(minutes) AS min, MAX(minutes) AS max,
      COALESCE(SUM(first_at >= ?2), 0) AS visited, COALESCE(SUM(first_at >= ?2 AND started = 1), 0) AS started, COALESCE(SUM(first_at >= ?2 AND (endings != '[]' OR endings2 != '[]')), 0) AS ended,
      COALESCE(SUM(first_at < ?2), 0) AS before, COALESCE(SUM(json_array_length(endings)), 0) AS sum, MIN(json_array_length(endings)) AS emin, MAX(json_array_length(endings)) AS emax,
      COALESCE(SUM(json_array_length(endings2)), 0) AS sum2, COALESCE(SUM(endings2 != '[]'), 0) AS players2, MAX(json_array_length(endings2)) AS emax2,
      COALESCE(SUM(at1 > 0), 0) AS p1, COALESCE(SUM(at2 > 0), 0) AS p2, COALESCE(SUM(at1 > 0 AND at2 > 0), 0) AS pboth, COALESCE(SUM(at1 = 0 AND at2 = 0), 0) AS pnone,
      COALESCE(SUM(at1 >= ?1), 0) AS d1, COALESCE(SUM(at2 >= ?1), 0) AS d2, COALESCE(SUM(st1), 0) AS st1, COALESCE(SUM(st2), 0) AS st2,
      COALESCE(SUM(at1 > 0 AND endings != '[]'), 0) AS e1, COALESCE(SUM(at2 > 0 AND endings2 != '[]'), 0) AS e2
    FROM players`, now - 86400000, STARTED_FROM);
  const { results: seen = [] } = await db.prepare(`SELECT j.value AS e, COUNT(*) AS n FROM players, json_each(players.endings) AS j WHERE players.endings != '[]' GROUP BY j.value`).all();
  const { results: seen2 = [] } = await db.prepare(`SELECT j.value AS e, COUNT(*) AS n FROM players, json_each(players.endings2) AS j WHERE players.endings2 != '[]' GROUP BY j.value`).all();
  const { results: reportKinds = [] } = await db.prepare('SELECT kind, COUNT(*) AS n FROM reports WHERE at >= ?1 GROUP BY kind').bind(now - 86400000).all();
  const { results: reportList = [] } = await db.prepare('SELECT kind, at, substr(data, 1, 600) AS data FROM reports ORDER BY id DESC LIMIT 10').all();
  /* graphs: new devices per Korean day (from first_at, so past days are there too), devices seen per day (daily table, from
     2026-11-12 on), and how long devices played */
  const today = kstDay(now), from = today - 29;
  const { results: newRows = [] } = await db.prepare(`SELECT (first_at + ${KST}) / ${DAY} AS d, COUNT(*) AS n FROM players WHERE first_at >= ?1 GROUP BY d`).bind(from * DAY - KST).all();
  let activeRows = [], activeFrom = null;
  try {
    ({ results: activeRows = [] } = await db.prepare('SELECT day AS d, COUNT(*) AS n FROM daily WHERE day >= ?1 GROUP BY day').bind(from).all());
    activeFrom = (await one('SELECT MIN(day) AS d FROM daily')).d ?? null;
  } catch (e) { /* table not created yet */ }
  const newBy = new Map(newRows.map(r => [r.d, r.n])), activeBy = new Map(activeRows.map(r => [r.d, r.n]));
  const days = Array.from({ length: 30 }, (_, i) => { const d = from + i;
    return { d: new Date(d * DAY).toISOString().slice(0, 10), n: newBy.get(d) || 0, a: activeFrom != null && d >= activeFrom ? activeBy.get(d) || 0 : null }; });
  const { results: minRows = [] } = await db.prepare(`SELECT CASE WHEN minutes < 5 THEN 0 WHEN minutes < 15 THEN 1 WHEN minutes < 30 THEN 2 WHEN minutes < 60 THEN 3
      WHEN minutes < 120 THEN 4 WHEN minutes < 240 THEN 5 ELSE 6 END AS b, COUNT(*) AS n FROM players GROUP BY b`).all();
  const minuteBins = ['5분 미만', '5~15분', '15~30분', '30분~1시간', '1~2시간', '2~4시간', '4시간 이상'].map((k, i) => ({ k, n: (minRows.find(r => r.b === i) || {}).n || 0 }));
  const counts = Object.fromEntries(ENDINGS.map(e => [e[0], 0]));
  for (const r of seen) if (KNOWN.has(r.e)) counts[r.e] = r.n;
  const counts2 = Object.fromEntries(ENDINGS2.map(e => [e[0], 0]));
  for (const r of seen2) if (KNOWN2.has(r.e)) counts2[r.e] = r.n;
  /* 08 (season 2 hidden): devices by how many of the three truths they met, and by truth */
  let hid08 = null;
  try {
    const h = await one(`SELECT COALESCE(SUM(json_array_length(hid08) = 1), 0) AS n1, COALESCE(SUM(json_array_length(hid08) = 2), 0) AS n2,
        COALESCE(SUM(json_array_length(hid08) = 3), 0) AS n3, COALESCE(SUM(hid08 LIKE '%cheat%'), 0) AS cheat,
        COALESCE(SUM(hid08 LIKE '%family%'), 0) AS family, COALESCE(SUM(hid08 LIKE '%crop%'), 0) AS crop FROM players WHERE hid08 != '[]'`);
    hid08 = { n1: h.n1 || 0, n2: h.n2 || 0, n3: h.n3 || 0, cheat: h.cheat || 0, family: h.family || 0, crop: h.crop || 0 };
  } catch (e) { /* column not created yet */ }
  const players = a.total || 0, sum = a.sum || 0, players2 = a.players2 || 0, sum2 = a.sum2 || 0;
  return json({
    visitors: { day: a.day || 0, total: players },
    minutes: { avg: a.avg == null ? 0 : Math.round(a.avg * 10) / 10, min: a.min || 0, max: a.max || 0 },
    endings: { total: sum, avg: players ? Math.round(sum / players * 100) / 100 : 0, min: a.emin || 0, max: a.emax || 0,
      table: ENDINGS.map(([id, kind, title]) => ({ id, kind, title, seen: counts[id], notSeen: players - counts[id] })) },
    /* story 2: "못 본 사람" counts among devices that saw at least one story 2 ending (there is no story 2 start mark) */
    endings2: { total: sum2, players: players2, avg: players2 ? Math.round(sum2 / players2 * 100) / 100 : 0, max: a.emax2 || 0,
      table: ENDINGS2.map(([id, kind, title]) => ({ id, kind, title, seen: counts2[id], notSeen: players2 - counts2[id] })), hid08 },
    reports: { kinds: reportKinds, recent: reportList },
    funnel: { visited: a.visited || 0, started: a.started || 0, ended: a.ended || 0, before: a.before || 0 },
    /* devices by the season they opened (one device can be in both) */
    seasons: { s1: { total: a.p1 || 0, day: a.d1 || 0, started: a.st1 || 0, ended: a.e1 || 0 }, s2: { total: a.p2 || 0, day: a.d2 || 0, started: a.st2 || 0, ended: a.e2 || 0 },
      both: a.pboth || 0, unknown: a.pnone || 0 },
    graph: { days, minutes: minuteBins },
    players, at: new Date(now).toISOString() });
}

export function adminPage() {
  return new Response(ADMIN_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'Referrer-Policy': 'no-referrer' } });
}

const ADMIN_HTML = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>플레이 통계</title><style>
:root{--bg:#f4f4f6;--card:#fff;--ink:#16161a;--sub:#6e6e76;--line:#ececf0;--hi:#e5484d;--lo:#0a84ff}
@media (prefers-color-scheme:dark){:root{--bg:#0e0e10;--card:#1a1a1e;--ink:#f2f2f4;--sub:#9a9aa3;--line:#2a2a30}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif}
main{max-width:720px;margin:0 auto;padding:20px 16px 40px}h1{font-size:22px;margin:4px 0 2px}p.at{color:var(--sub);font-size:12px;margin:0 0 14px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:12px}
.card{background:var(--card);border-radius:14px;padding:14px 16px}.card h2{font-size:13px;color:var(--sub);margin:0 0 8px;font-weight:600}
.row{display:flex;justify-content:space-between;padding:3px 0}.row span{color:var(--sub)}.row b{font-variant-numeric:tabular-nums}
table{width:100%;border-collapse:collapse;font-size:14px}th,td{padding:8px 6px;border-bottom:1px solid var(--line);text-align:left}th{color:var(--sub);font-weight:600;font-size:12px}
td.n{text-align:right;font-variant-numeric:tabular-nums}tr.hi td.seen{color:var(--hi);font-weight:700}tr.lo td.miss{color:var(--lo);font-weight:700}
form{display:flex;gap:8px;margin-top:30px}input{flex:1;height:42px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);padding:0 12px;font-size:15px}
button{height:42px;border-radius:10px;border:0;background:var(--ink);color:var(--bg);padding:0 16px;font-weight:700;font-size:14px}.err{color:var(--hi);font-size:13px;min-height:18px}
.legend{color:var(--sub);font-size:12px;margin:8px 0 0}
.bars{display:grid;grid-template-columns:minmax(52px,max-content) minmax(48px,1fr) auto;gap:7px 8px;align-items:center;font-size:13px}.bar{display:contents}
.bar .bl{color:var(--sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bar .bt{height:10px;background:var(--line);border-radius:5px;overflow:hidden}
.bar .bt i{display:block;height:100%;border-radius:5px;min-width:2px}.bar b{font-variant-numeric:tabular-nums;text-align:right;min-width:44px;font-size:13px}.bar .bl{max-width:150px}
.chart{width:100%;height:auto;display:block}.chart .gl{stroke:var(--line)}.chart .ra{fill:var(--lo);opacity:.28}.chart .rn{fill:var(--lo)}.chart .tx{fill:var(--sub);font-size:11px}
.key{display:inline-block;width:10px;height:10px;border-radius:2px;vertical-align:-1px;margin:0 4px 0 10px}.sub{font-size:12px;color:var(--sub);margin:10px 0 2px;font-weight:600}
</style></head><body><main id="app"></main><script>
const app=document.getElementById('app');let key='',excluded=false;try{key=localStorage.getItem('tus-admin')||'';}catch(e){}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function login(msg){app.innerHTML='<h1>플레이 통계</h1><form id="f"><input id="k" type="password" placeholder="관리자 비밀번호" autocomplete="current-password"><button>보기</button></form><p class="err">'+esc(msg||'')+'</p>';
 document.getElementById('f').onsubmit=e=>{e.preventDefault();key=document.getElementById('k').value.trim();load();};}
const row=(k,v)=>'<div class="row"><span>'+k+'</span><b>'+v+'</b></div>';
const tbl=(h,t,note)=>{const ms=Math.max(...t.map(x=>x.seen)),mm=Math.max(...t.map(x=>x.notSeen));return '<div class="card" style="margin-top:12px"><h2>'+h+'</h2>'+endBars(t)+'<table><thead><tr><th>엔딩</th><th>종류</th><th class="n">본 사람</th><th class="n">못 본 사람</th></tr></thead><tbody>'+t.map(x=>'<tr class="'+(x.seen===ms&&ms>0?'hi ':'')+(x.notSeen===mm&&mm>0?'lo':'')+'"><td>'+esc(x.title)+'</td><td>'+esc(x.kind)+'</td><td class="n seen">'+x.seen+'</td><td class="n miss">'+x.notSeen+'</td></tr>').join('')+'</tbody></table><p class="legend">'+note+'</p></div>';};
const pct=(n,all)=>n+'대'+(all?' ('+Math.round(n/all*100)+'%)':'');
/* graphs: horizontal bars (k label, v value, t text, c color) and the 30-day column chart */
const bars=(items,top)=>{const mx=Math.max(1,top||0,...items.map(x=>x.v));return '<div class="bars">'+items.map(x=>'<div class="bar"><span class="bl">'+esc(x.k)+'</span><span class="bt"><i style="width:'+(x.v/mx*100).toFixed(1)+'%;background:'+(x.c||'var(--lo)')+'"></i></span><b>'+(x.t!=null?x.t:x.v)+'</b></div>').join('')+'</div>';};
const pc=(n,all)=>all?Math.round(n/all*100)+'%':'-';
function dayChart(days){const W=600,H=170,P=20,n=days.length,mx=Math.max(1,...days.map(x=>Math.max(x.n,x.a||0))),bw=(W-P-4)/n,y=v=>H-(H-P)*v/mx;
 let s='<svg class="chart" viewBox="0 0 '+W+' '+(H+22)+'" role="img" aria-label="날짜별 접속">';
 for(let i=0;i<=4;i++){const g=P+(H-P)*i/4;s+='<line class="gl" x1="'+P+'" x2="'+W+'" y1="'+g+'" y2="'+g+'"/>';}
 days.forEach((x,i)=>{const X=P+i*bw;if(x.a!=null)s+='<rect class="ra" x="'+(X+1).toFixed(1)+'" y="'+y(x.a).toFixed(1)+'" width="'+(bw-2).toFixed(1)+'" height="'+(H-y(x.a)).toFixed(1)+'"><title>'+x.d+' 접속 '+x.a+'명</title></rect>';
  s+='<rect class="rn" x="'+(X+bw*.25).toFixed(1)+'" y="'+y(x.n).toFixed(1)+'" width="'+(bw*.5).toFixed(1)+'" height="'+(H-y(x.n)).toFixed(1)+'"><title>'+x.d+' 새 방문 '+x.n+'명</title></rect>';
  if(i%5===0||i===n-1)s+='<text class="tx" x="'+(X+bw/2).toFixed(1)+'" y="'+(H+16)+'" text-anchor="middle">'+x.d.slice(5).replace('-','/')+'</text>';});
 return s+'<text class="tx" x="'+P+'" y="'+(P-6)+'">'+mx+'명</text></svg>';}
function graphs(d){const g=d.graph;if(!g)return '';const days=g.days,last=days[days.length-1],week=days.slice(-7),sumN=week.reduce((a,x)=>a+x.n,0);
 const s1=d.seasons&&d.seasons.s1,s2=d.seasons&&d.seasons.s2;
 return '<div class="card" style="margin-bottom:12px"><h2>날짜별 접속 (최근 30일)</h2>'+dayChart(days)
  +'<p class="legend"><span class="key" style="background:var(--lo);margin-left:0"></span>새로 온 사람<span class="key" style="background:var(--lo);opacity:.28"></span>그날 접속한 사람 (11/12부터 기록)</p>'
  +row('오늘 새로 온 사람',last.n+'명')+(last.a!=null?row('오늘 접속한 사람',last.a+'명'):'')+row('최근 7일 새로 온 사람',sumN+'명')+'</div>'
  +'<div class="grid"><div class="card"><h2>어디까지 했나</h2>'+bars([{k:'접속',v:d.funnel.visited,t:d.funnel.visited+'대'},{k:'게임 시작',v:d.funnel.started,t:pc(d.funnel.started,d.funnel.visited)},{k:'엔딩까지',v:d.funnel.ended,t:pc(d.funnel.ended,d.funnel.visited),c:'var(--hi)'}])+'</div>'
  +(s1?'<div class="card"><h2>시즌1 · 시즌2 비교</h2><p class="sub">누른 사람</p>'+bars([{k:'시즌1',v:s1.total,t:s1.total+'명'},{k:'시즌2',v:s2.total,t:s2.total+'명',c:'var(--hi)'}])
   +'<p class="sub">게임 시작</p>'+bars([{k:'시즌1',v:s1.started,t:pc(s1.started,s1.total)},{k:'시즌2',v:s2.started,t:pc(s2.started,s2.total),c:'var(--hi)'}],Math.max(s1.total,s2.total))
   +'<p class="sub">엔딩까지</p>'+bars([{k:'시즌1',v:s1.ended,t:pc(s1.ended,s1.total)},{k:'시즌2',v:s2.ended,t:pc(s2.ended,s2.total),c:'var(--hi)'}],Math.max(s1.total,s2.total))+'</div>':'')
  +'<div class="card"><h2>플레이 시간 분포</h2>'+bars(g.minutes.map(x=>({k:x.k,v:x.n,t:x.n+'명'})))+'</div></div>';}
const endBars=t=>'<div style="margin-bottom:10px">'+bars(t.map(x=>({k:x.title,v:x.seen,t:x.seen+'명'})))+'</div>';
/* whoever opens this page is the owner: this browser stops being counted, and what it already sent is removed. The mark is a cookie, because the game's own reset wipes localStorage. */
async function excludeSelf(){if(excluded)return;excluded=true;document.cookie='tus-nostat=1; Path='+(location.pathname.startsWith('/X/')?'/X':'/')+'; Max-Age=315360000; SameSite=Lax';let id='';try{id=localStorage.getItem('tus-pid')||'';}catch(e){}if(!id)return;await fetch('/api/admin/stats',{method:'POST',headers:{'X-Admin-Key':key,'Content-Type':'application/json'},body:JSON.stringify({exclude:id})}).catch(()=>{});try{localStorage.removeItem('tus-pid');localStorage.removeItem('tus-psig');}catch(e){}}
async function load(){let r;try{r=await fetch('/api/admin/stats',{headers:{'X-Admin-Key':key},cache:'no-store'});}catch(e){return login('연결할 수 없습니다.');}
 if(r.status===401){try{localStorage.removeItem('tus-admin');}catch(e){}return login('비밀번호가 맞지 않습니다.');}if(r.status===429)return login('잠시 후 다시 시도해 주세요.');if(!r.ok)return login('불러오지 못했습니다.');
 try{localStorage.setItem('tus-admin',key);}catch(e){}if(!excluded){await excludeSelf();return load();}const d=await r.json();const t=d.endings.table;const maxSeen=Math.max(...t.map(x=>x.seen)),maxMiss=Math.max(...t.map(x=>x.notSeen));
 app.innerHTML='<h1>플레이 통계</h1><p class="at">'+new Date(d.at).toLocaleString('ko-KR')+' 기준 · 기기 '+d.players+'대 <button id="re" style="height:30px;padding:0 12px;font-size:12px;margin-left:6px">새로고침</button></p>'
 +graphs(d)
 +'<div class="grid"><div class="card"><h2>접속자 수</h2>'+row('24시간',d.visitors.day+'명')+row('총',d.visitors.total+'명')+'</div>'
 +(d.seasons?[1,2].map(n=>{const s=d.seasons['s'+n];return '<div class="card"><h2>시즌'+n+' 누른 사람</h2>'+row('24시간',s.day+'명')+row('총',s.total+'명')+row('게임 시작',pct(s.started,s.total))+row('엔딩까지',pct(s.ended,s.total))+'</div>';}).join('')
  +'<div class="card"><h2>시즌 구분</h2>'+row('시즌1만',(d.seasons.s1.total-d.seasons.both)+'명')+row('시즌2만',(d.seasons.s2.total-d.seasons.both)+'명')+row('둘 다',d.seasons.both+'명')+row('구분 기록 전',d.seasons.unknown+'명')+'</div>':'')

 +'<div class="card"><h2>어디까지 했나</h2>'+row('접속',d.funnel.visited+'대')+row('게임 시작',pct(d.funnel.started,d.funnel.visited))+row('엔딩까지',pct(d.funnel.ended,d.funnel.visited))+row('시작 기록 전 접속 (제외)',d.funnel.before+'대')+'</div>'
 +'<div class="card"><h2>1인 플레이 시간</h2>'+row('평균',d.minutes.avg+'분')+row('가장 적은 사람',d.minutes.min+'분')+row('가장 많은 사람',d.minutes.max+'분')+'</div>'
 +'<div class="card"><h2>본 엔딩 수 (시즌1)</h2>'+row('전체 합계',d.endings.total+'개')+row('1인 평균',d.endings.avg+'개')+row('가장 적은 사람',d.endings.min+'개')+row('가장 많은 사람',d.endings.max+'개')+'</div>'
 +(d.endings2?'<div class="card"><h2>본 엔딩 수 (시즌2)</h2>'+row('엔딩 본 기기',d.endings2.players+'대')+row('전체 합계',d.endings2.total+'개')+row('1인 평균',d.endings2.avg+'개')+row('가장 많은 사람',d.endings2.max+'개')+'</div>':'')+'</div>'
 +'<div class="card" style="margin-bottom:12px"><h2>오류 보고 (24시간)</h2>'+(d.reports.kinds.length?d.reports.kinds.map(k=>row(esc(k.kind),k.n+'건')).join(''):row('없음','0건'))+(d.reports.recent.length?'<details style="margin-top:8px"><summary style="cursor:pointer;color:var(--sub);font-size:13px">최근 10건 보기</summary>'+d.reports.recent.map(x=>'<p style="font-size:12px;word-break:break-all;margin:8px 0;color:var(--sub)"><b>'+esc(x.kind)+'</b> '+new Date(x.at).toLocaleString('ko-KR')+'<br>'+esc(x.data)+'</p>').join('')+'</details>':'')+'</div>'
 +'<div class="card"><h2>시즌1 엔딩별</h2>'+endBars(t)+'<table><thead><tr><th>엔딩</th><th>종류</th><th class="n">본 사람</th><th class="n">못 본 사람</th></tr></thead><tbody>'
 +t.map(x=>'<tr class="'+(x.seen===maxSeen&&maxSeen>0?'hi ':'')+(x.notSeen===maxMiss&&maxMiss>0?'lo':'')+'"><td>'+esc(x.title)+'</td><td>'+esc(x.kind)+'</td><td class="n seen">'+x.seen+'</td><td class="n miss">'+x.notSeen+'</td></tr>').join('')
 +'</tbody></table><p class="legend">빨간 숫자 = 가장 많이 본 엔딩 · 파란 숫자 = 가장 많이 못 본 엔딩</p></div>'+(d.endings2?tbl('시즌2 엔딩별',d.endings2.table,'못 본 사람 = 시즌2 엔딩을 하나라도 본 기기 중 이 엔딩을 못 본 수'):'')+(d.endings2&&d.endings2.hid08?'<div class="card" style="margin-top:12px"><h2>시즌2 히든 08 — 깬 개수</h2>'+row('1개 깸 (1/3)',d.endings2.hid08.n1+'명')+row('2개 깸 (2/3)',d.endings2.hid08.n2+'명')+row('3개 다 깸 (해금)',d.endings2.hid08.n3+'명')+'<p class="legend" style="margin-top:8px">진실별로 깬 사람: 바람(김하정) '+d.endings2.hid08.cheat+'명 · 가족(신하윤) '+d.endings2.hid08.family+'명 · 스태프(정민지) '+d.endings2.hid08.crop+'명 · 2026-11-15 이후 기록부터</p></div>':'')+'<p class="legend" style="margin-top:12px">이 브라우저는 통계에서 제외됩니다.</p>';document.getElementById('re').onclick=load;}
if(key)load();else login();
</script></body></html>`;
