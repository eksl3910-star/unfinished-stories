import { JA_EXAMPLES } from './understand-locales.js';
import { media } from './media.js';
import { serveMounted } from './mount.js';
import { beat, adminStats, adminPage, saveReport } from './stats.js';
/* Worker: runs only for /api/* (everything else is served as static files from ./dist, see wrangler.jsonc).
   Proxies Naver search (news, blog, web, image, 지식iN, cafe, encyclopedia) so the API keys stay server-side,
   and reads typed chat messages with Workers AI (/api/understand).
   Secrets: NAVER_CLIENT_ID, NAVER_CLIENT_SECRET (wrangler secret put …) — the Client ID / Client Secret of a
   NAVER API HUB application (NAVER Cloud console), or of an old Developers Center app.
   A second key pair, NAVER_CLIENT_ID_2 / NAVER_CLIENT_SECRET_2, is used when the first one's daily quota runs out
   (or the first one is refused); a key that ran out is skipped until midnight in Korea, when Naver resets the quota. */
const NV_SPENT = {};
const nvMidnight = () => { const k = Date.now() + 9 * 3600e3; return k - (k % 86400e3) + 86400e3 - 9 * 3600e3; };
const application = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    /* /api/naver-search?type=news|blog|webkr|image|kin|cafearticle|encyc&q=…  (/api/naver-news = type news) */
    const TYPES = { news: 20, blog: 10, webkr: 10, image: 20, kin: 10, cafearticle: 10, encyc: 5, shop: 5 };
    const SORTED = ['news', 'blog', 'kin', 'cafearticle', 'image'];
    if (url.pathname.startsWith('/media/')) return media(request, env, url);
    if (url.pathname === '/api/understand') return understand(request, env, ctx);
    if (url.pathname === '/api/report') return report(request, env);
    if (url.pathname === '/api/beat') return beat(request, env);
    if (url.pathname === '/api/support-clicks') return supportClicks(request, env, url);
    if (url.pathname === '/api/admin/stats') return adminStats(request, env);
    if (url.pathname === '/admin' || url.pathname === '/admin/') return adminPage();
    if (url.pathname !== '/api/naver-news' && url.pathname !== '/api/naver-search') return env.ASSETS.fetch(request);
    const type = url.pathname === '/api/naver-news' ? 'news' : url.searchParams.get('type') || 'news';
    if (!TYPES[type]) return json({ error: 'bad_type', items: [] }, 400);
    const q = (url.searchParams.get('q') || '').trim().slice(0, 100);
    if (!q) return json({ items: [] });
    const keys = [[env.NAVER_CLIENT_ID, env.NAVER_CLIENT_SECRET], [env.NAVER_CLIENT_ID_2, env.NAVER_CLIENT_SECRET_2]].filter(([i, k]) => i && k);
    if (!keys.length) return json({ error: 'not_configured', items: [] }, 503);
    const cache = caches.default, key = new Request('https://cache.local/naver-search?type=' + type + '&q=' + encodeURIComponent(q));
    const hit = await cache.match(key);
    if (hit) return hit;
    /* the site is public: each IP gets a few uncached searches a minute so nobody can drain the daily Naver quota */
    if (env.SEARCH_LIMITER) {
      const { success } = await env.SEARCH_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
      if (!success) return json({ error: 'rate_limited', items: [] }, 429);
    }
    /* NAVER API HUB (keys from the NAVER Cloud console) first; keys from the old Developers Center still work */
    const qs = 'query=' + encodeURIComponent(q) + '&display=' + TYPES[type], sort = SORTED.includes(type) ? '&sort=sim' : '';
    const tries = ([id, secret]) => {
      const hub = { 'X-NCP-APIGW-API-KEY-ID': id, 'X-NCP-APIGW-API-KEY': secret };
      return [
        ['https://naverapihub.apigw.ntruss.com/search/v1/' + type + '?' + qs + sort, hub],
        ...(sort ? [['https://naverapihub.apigw.ntruss.com/search/v1/' + type + '?' + qs, hub]] : []),
        ['https://openapi.naver.com/v1/search/' + type + '.json?' + qs + sort, { 'X-Naver-Client-Id': id, 'X-Naver-Client-Secret': secret }]
      ];
    };
    /* keys whose quota ran out today go last, so a spent first key is not asked again on every search */
    const order = keys.filter(([i]) => !(NV_SPENT[i] > Date.now())).concat(keys.filter(([i]) => NV_SPENT[i] > Date.now()));
    let r = null;
    for (const key of order) {
      let spent = false;
      for (const [u, headers] of tries(key)) { r = await fetch(u, { headers }); if (r.ok) break; if (r.status === 429) spent = true; }
      if (r.ok) break;
      if (spent) NV_SPENT[key[0]] = nvMidnight();
    }
    if (!r.ok) return json({ error: 'upstream_' + r.status, items: [] }, 502);
    const data = await r.json();
    const list = data.items || data.result?.items || data.data?.items || [];
    const items = list.map(i => ({ title: i.title, description: i.description || '', link: i.link, originallink: i.originallink || i.link,
      pubDate: i.pubDate || i.pubdate || '', postdate: i.postdate || '', bloggername: i.bloggername || '', cafename: i.cafename || '',
      thumbnail: i.thumbnail || '', image: i.image || '', lprice: i.lprice || '', mallName: i.mallName || '' }));
    const res = json({ items });
    res.headers.set('Cache-Control', 'public, max-age=600');
    ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  }
};
/* (2026-11-15) observability is off (wrangler.jsonc), so an exception left no trace anywhere. It is now kept as a 'worker-error'
   report (path and message only, at most one every 10 s from each running copy) and shows on the stats page with the game's reports. */
let lastErrorReport=0;
export default {async fetch(request,env,ctx){
  try{return await serveMounted(request,env,ctx,application);}
  catch(e){
    try{if(Date.now()-lastErrorReport>10000){lastErrorReport=Date.now();
      ctx.waitUntil(saveReport(env,'worker-error',JSON.stringify({kind:'worker-error',method:request.method,path:new URL(request.url).pathname.slice(0,120),why:String(e&&e.message||e).slice(0,300)})));}}catch(x){}
    return new Response('error',{status:500,headers:{'Cache-Control':'no-store'}});
  }
}};
/* POST /api/understand — what a typed chat message means, with the bge-m3 sentence model (Workers AI).
   {mode:'choice', text, opts:[...]} → {pick: index | -1}: which waiting answer the player typed, if any
   {mode:'intent', text}            → {kind: name | null}: what kind of message it is (story-voice2.js FREE)
   The answer sets and examples are embedded once and kept in the edge cache; each call embeds only the typed text.
   Any failure (daily free AI limit, rate limit) answers 503 and the page falls back to its keyword rules. */
const INTENT = {
  dismiss: ['됐다', '됐어 그만해', '이제 연락하지 마', '알아서 해', '말 걸지 마', '더 얘기하기 싫어', '몰라 이제'],
  angry: ['진짜 짜증나', '열받아 죽겠네', '어이가 없다', '너무 화나', '미친 거 아니야 진짜', '개빡치네'],
  scold: ['처신 똑바로 해', '잘 좀 하자', '정신 좀 차려', '왜 가만히 있어', '책임져야지', '그걸로 끝이야?', '제대로 좀 해'],
  sigh: ['하..', '후', '에휴', '...', '한숨만 나온다', '하아'],
  sad: ['너무 힘들어', '나 무서워', '눈물 나', '잠이 안 와', '지쳤어', '불안해 죽겠어', '울고 싶다'],
  love: ['보고 싶어', '사랑해', '좋아해', '네 생각 많이 나', '안고 싶다'],
  sorry: ['미안해', '내가 잘못했어', '죄송해요', '미안 괜히 화냈다'],
  thanks: ['고마워', '진짜 고맙다', '덕분에 살았다', '땡큐'],
  laugh: ['ㅋㅋㅋㅋ', '웃기네 진짜', 'ㅎㅎ', '개웃겨'],
  trust: ['믿어도 돼?', '너 믿어도 되는 거지?', '나는 너 믿어', '믿을게'],
  news: ['회사에서 뭐래?', '공지 봤어?', '기사 떴어?', '소속사 입장 나왔어?', '해명 언제 해?'],
  ask: ['왜 그랬어?', '어떻게 할 건데?', '지금 어디야?', '언제 말할 거야?', '그게 무슨 뜻이야?'],
  hi: ['자?', '뭐해', '안녕', '아직 안 자?']
};
const EXAMPLES = Object.entries(INTENT).flatMap(([k, a]) => a.map(t => [k, t]));
const unit = v => { const n = Math.hypot(...v) || 1; return v.map(x => x / n); };
const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };
async function embed(env, texts) {
  const out = [];
  for (let i = 0; i < texts.length; i += 100) out.push(...(await env.AI.run('@cf/baai/bge-m3', { text: texts.slice(i, i + 100) })).data);
  return out.map(unit);
}
async function cachedEmbed(env, ctx, texts) {
  const id = [...new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(JSON.stringify(texts))))].map(b => b.toString(16).padStart(2, '0')).join('');
  const key = new Request('https://cache.local/emb/' + id), hit = await caches.default.match(key);
  if (hit) return hit.json();
  const vecs = await embed(env, texts);
  ctx.waitUntil(caches.default.put(key, new Response(JSON.stringify(vecs), { headers: { 'Cache-Control': 'public, max-age=2592000' } })));
  return vecs;
}
async function understand(request, env, ctx) {
  if (request.method !== 'POST' || !env.AI) return json({ error: 'unavailable' }, 503);
  let body; try { body = await request.json(); } catch (e) { return json({ error: 'bad_json' }, 400); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ error: 'bad_json' }, 400);
  const locale=body.locale??'ko';
  if (!['ko','ja'].includes(locale)) return json({ error: 'bad_locale' }, 400);
  const examples=locale==='ja'?JA_EXAMPLES:EXAMPLES;
  const text = String(body.text || '').trim().slice(0, 200), opts = Array.isArray(body.opts) ? body.opts.slice(0, 8).map(o => String(o).slice(0, 200)) : [];
  if (!text || (body.mode === 'choice' && !opts.length)) return json({ error: 'empty' }, 400);
  if (env.UNDERSTAND_LIMITER) {
    const { success } = await env.UNDERSTAND_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
    if (!success) return json({ error: 'rate_limited' }, 429);
  }
  try {
    const [v] = await embed(env, [text]);
    if (body.mode === 'choice') {
      const sc = (await cachedEmbed(env, ctx, opts)).map(x => dot(v, x)), order = sc.map((s, i) => i).sort((a, b) => sc[b] - sc[a]);
      const [a, b] = order, ok = sc[a] >= 0.65 && (b === undefined || sc[a] - sc[b] >= 0.1);
      return json({ pick: ok ? a : -1, score: +sc[a].toFixed(3) });
    }
    const sc = (await cachedEmbed(env, ctx, examples.map(e => e[1]))).map(x => dot(v, x));
    let best = 0; sc.forEach((s, i) => { if (s > sc[best]) best = i; });
    return json({ kind: sc[best] >= 0.68 ? examples[best][0] : null, score: +sc[best].toFixed(3), near: examples[best][1] });
  } catch (e) { return json({ error: 'ai_unavailable' }, 503); }
}
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

const SUPPORT_CLICK_KEYS = ['support_ably_uim88s6', 'support_ably_8ln1lin', 'support_ably_946b4c907b', 'support_ably_b9zsokc', 'support_ably_n87y60x', 'support_ably_ev5_128c49fb22', 'support_ably_036odw5', 'support_ably_4ecmtqc', 'support_ably_4lpulrz', 'support_ably_2qrk8wi', 'support_ably_aviw1dv'];
async function supportClicks(request, env, url) {
  const reply = (body, status) => {
    const response = json(body, status);
    response.headers.set('Cache-Control', 'no-store');
    return response;
  };
  if (!['GET', 'POST'].includes(request.method)) return reply({ error: 'method' }, 405);
  if (!env.STATS) return reply({ error: 'unavailable' }, 503);
  try {
    if (request.method === 'GET') {
      const placeholders = SUPPORT_CLICK_KEYS.map(() => '?').join(', ');
      const { results } = await env.STATS.prepare('SELECT k, v FROM stats WHERE k IN (' + placeholders + ')').bind(...SUPPORT_CLICK_KEYS).all();
      return reply({ counts: SUPPORT_CLICK_KEYS.map(key => results.find(row => row.k === key)?.v ?? 0) });
    }
    if (request.headers.get('Origin') !== url.origin) return reply({ error: 'origin' }, 403);
    const link = url.searchParams.get('link');
    const key = /^[1-9]\d*$/.test(link ?? '') ? SUPPORT_CLICK_KEYS[Number(link) - 1] : undefined;
    if (!key) return reply({ error: 'link' }, 400);
    if (env.BEAT_LIMITER) {
      const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
      const { success } = await env.BEAT_LIMITER.limit({ key: 'support-clicks:' + ip });
      if (!success) return reply({ error: 'rate_limited' }, 429);
    }
    const { v } = await env.STATS.prepare(`INSERT INTO stats (k, v) VALUES (?1, 1)
      ON CONFLICT(k) DO UPDATE SET v = v + 1 RETURNING v`).bind(key).first();
    return reply({ count: v });
  } catch {
    return reply({ error: 'unavailable' }, 503);
  }
}

/* /api/report: the game sends an error or a stall (story not moving) with a short summary of progress — day, clock, pending
   chats, waiting scenes; no name, birthday or messages. It is kept in the reports table and shown on the owner's stats page. */
async function report(request, env) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  if (env.REPORT_LIMITER) {
    const { success } = await env.REPORT_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
    if (!success) return json({ error: 'rate_limited' }, 429);
  }
  const raw = (await request.text()).slice(0, 4000);
  let body; try { body = JSON.parse(raw); } catch (e) { return json({ error: 'bad_json' }, 400); }
  await saveReport(env, String(body.kind || '').slice(0, 20), raw);
  return json({ ok: true });
}
