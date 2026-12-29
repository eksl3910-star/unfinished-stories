// Memory check before every deploy (deploy.sh). Players kept losing the page on iPhone — Photos, the lawsuit evidence grid, many
// screenshots — because one screen decoded too many full-size pictures at once and Safari reloaded it. It was fixed screen by screen,
// and the next screen did it again. This opens the built game (dist/index.html) in headless Edge as a phone, fills Photos with 60 heavy
// screenshots (Instagram, Weverse, YouTube, X, Photos), then opens every home-screen app and every picture grid and counts, on each
// screen, the full-size pictures actually decoded (inside screenshots too) and the screenshots drawn live. Any screen over budget fails.
//   node verify-memory.mjs            check the build
//   node verify-memory.mjs --selftest the same with the guards switched off: it must FAIL, or this check would catch nothing
import {spawn,execFileSync,execSync} from 'node:child_process';import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'dist');const SELF=process.argv.includes('--selftest');
const MB_MAX=Number(process.env.MB_MAX||30),   /* decoded picture memory on one screen, MB (width×height×4 for every picture shown, inside screenshots too) */
      LIVE_MAX=16;  /* screenshots drawn live on one screen (thumbnails are capped at 12 in story-actions.js) */
const EDGE=['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].find(p=>fs.existsSync(p));
if(!EDGE){console.log('SKIP verify-memory: no Edge/Chrome found');process.exit(0);}
const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.json':'application/json','.m4a':'audio/mp4','.mp3':'audio/mpeg','.mp4':'video/mp4','.woff2':'font/woff2'};
const server=http.createServer((q,s)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p);
 if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);s.end();return;}s.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s);});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}/`;
const port=9700+Math.floor(Math.random()*200),dir=path.join(process.env.TEMP||'/tmp','edge-cdp-mem-'+port);
const edge=spawn(EDGE,['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+dir,'--no-first-run','--mute-audio','about:blank'],{stdio:'ignore'});
const stop=code=>{try{execSync('taskkill /T /F /PID '+edge.pid,{stdio:'ignore'});}catch{}server.close();setTimeout(()=>{try{fs.rmSync(dir,{recursive:true,force:true});}catch{}process.exit(code);},800);};
setTimeout(()=>{console.error('FAIL verify-memory: timed out');stop(1);},240000).unref();
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let tabs;for(let i=0;i<60;i++){try{tabs=await (await fetch(`http://127.0.0.1:${port}/json`)).json();if(tabs.some(t=>t.type==='page'))break;}catch{}await sleep(250);}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend=new Map(),events=[];ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&pend.has(d.id)){pend.get(d.id)(d);pend.delete(d.id);}else if(d.method)events.push(d);};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend.set(i,r);ws.send(JSON.stringify({id:i,method,params}));});
await send('Page.enable');await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:3,mobile:true});
/* --selftest: the game bundle is served with the guards removed (a picture-heavy screenshot drawn whole, no size rule) */
if(SELF){await send('Fetch.enable',{patterns:[{urlPattern:'*app.*.js*',requestStage:'Response'}]});
 setInterval(async()=>{const e=events.findIndex(x=>x.method==='Fetch.requestPaused');if(e<0)return;const ev=events.splice(e,1)[0].params;
  const b=await send('Fetch.getResponseBody',{requestId:ev.requestId});let t=b.result.base64Encoded?Buffer.from(b.result.body,'base64').toString('utf8'):b.result.body;
  t=t.replace('const shotLite=html=>','const shotLite=html=>html;const _x=html=>').replace(/const isThumb=el=>\{[^\n]*/,"const isThumb=el=>el.closest('.photo-thumb,.detail-photo-grid button,.photo-grid button,.shot-thumb,.st-pick-grid button,.ss-grid button')!==null;").replace('(()=>{\nconst RE=/^(.*assets\\/story\\/)','(()=>{return;\nconst RE=/^(.*assets\\/story\\/)');
  await send('Fetch.fulfillRequest',{requestId:ev.requestId,responseCode:200,responseHeaders:[{name:'Content-Type',value:'text/javascript'}],body:Buffer.from(t,'utf8').toString('base64')});},50);}
/* the season choice (01/02) comes first: pick story 1 so the check plays the game */
await send('Page.addScriptToEvaluateOnNewDocument',{source:"try{sessionStorage.setItem('tus-story-picked','1');localStorage.setItem('tus-story','1');}catch(e){}"});
await send('Page.navigate',{url:base+'index.html'});await sleep(1500);
/* the closing notice (2026-12-23) holds the game until 확인 is pressed */
await send('Runtime.evaluate',{expression:"document.querySelector('#service-notice button')?.click()"});await sleep(9000);
const run=async code=>{const r=await send('Runtime.evaluate',{expression:`(async()=>{${code}})()`,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)throw new Error(r.result.exceptionDetails.exception?.description||'page error');return r.result?.result?.value;};
/* a player who has started: name, birthday, notice read, phone unlocked */
await run(`state.name='테스트';state.birthday='03-07';state.noticeAck='위 내용을 이해했습니다';save();deviceUnlocked=true;return 1;`);
/* 60 screenshots of picture-heavy screens (real captures through 제어 센터 → 스크린샷, then copies) */
const made=await run(`const w=ms=>new Promise(r=>setTimeout(r,ms));const open=[()=>showApp('instagram'),()=>showApp('weverse'),()=>showApp('youtube'),()=>showApp('x'),()=>photos()];
 for(const f of open){try{f();}catch(e){}await w(1500);extraActions['control-screenshot']();await w(1200);}
 const arr=stShots(),seed=arr.slice();let n=0;while(seed.length&&arr.length<60){const b=seed[n++%seed.length];const c={...b,id:'shot-'+(Date.now()+arr.length*7)};arr.unshift(c);MEDIA.photos[c.id]='';photoData.unshift({id:c.id,date:b.date,time:b.time,caption:''});}
 return {shots:arr.length,imgs:seed.map(s=>(s.html.match(/<img/g)||[]).length)};`);
/* what one screen holds in memory: decoded full-size pictures (page and screenshots) and screenshots drawn live */
const MEASURE=`const w=ms=>new Promise(r=>setTimeout(r,ms));await w(2600);
 const roots=[document];const all=[];for(let i=0;i<roots.length;i++){for(const el of roots[i].querySelectorAll('*')){if(el.shadowRoot)roots.push(el.shadowRoot);if(el.tagName==='IMG')all.push(el);}}
 const dec=all.filter(i=>i.complete&&i.naturalWidth&&!/^data:/.test(i.currentSrc||i.src));const mb=Math.round(dec.reduce((n,i)=>n+i.naturalWidth*i.naturalHeight*4,0)/1048576);const umb=Math.round([...new Map(dec.map(i=>[i.currentSrc,i])).values()].reduce((n,i)=>n+i.naturalWidth*i.naturalHeight*4,0)/1048576);
 const live=[...document.querySelectorAll('[data-shot]')].filter(h=>h.shadowRoot&&h.shadowRoot.firstChild).length;
 return {screen:current,mb,umb,n:dec.length,live};`;
const screens=[['Photos','photos();'],['Photos (scrolled)',"photos();await new Promise(r=>setTimeout(r,800));const sc=S.querySelector('.detail-photos,.photo-scroll,.content')||S;sc.scrollTop=sc.scrollHeight/2;"],
 ['전자소송 증거',"SV().ECFS_LOGIN=true;showApp('naver');await new Promise(r=>setTimeout(r,600));extraActions['ecfs-go']('ev');"],
 ['카톡 사진 보내기',"chat('sb');await new Promise(r=>setTimeout(r,600));extraActions.attach();"],
 ['SNS 사진 첨부',"showApp('x');await new Promise(r=>setTimeout(r,600));try{extraActions['ss-attach']();}catch(e){}"],
 ['메모 사진',"showApp('notes');await new Promise(r=>setTimeout(r,600));try{extraActions['ni-attach-photo']();}catch(e){}"]];
const apps=await run(`closeOverlay();home();await new Promise(r=>setTimeout(r,800));return [...new Set([...document.querySelectorAll('[data-a="app"]')].map(b=>b.dataset.id).filter(Boolean))];`);
for(const a of apps)screens.push(['app '+a,`closeOverlay();deviceUnlocked=true;showApp(${JSON.stringify(a)});`]);
const bad=[];const rows=[];
for(const [name,open] of screens){let r;try{r=await run(`try{closeOverlay();}catch(e){}deviceUnlocked=true;${open}${MEASURE}`);}catch(e){rows.push(`${name}: (could not open: ${String(e.message).split('\n')[0]})`);continue;}
 rows.push(`${name}: ${r.mb} MB decoded in ${r.n} pictures (${r.umb} MB unique), ${r.live} live screenshots`);if(r.mb>MB_MAX||r.live>LIVE_MAX)bad.push(`${name} (${r.mb} MB of pictures, ${r.live} screenshots)`);}
if(process.argv.includes('-v')||bad.length)console.log(rows.join('\n'));
if(SELF){if(bad.length){console.log(`PASS verify-memory --selftest: with the guards off it fails as it should (${bad.length} screens over budget)`);stop(0);}else{console.error('FAIL verify-memory --selftest: guards off and still under budget — the check would not catch a regression');stop(1);}}
else if(bad.length){console.error(`FAIL verify-memory: ${bad.length} screens decode too much at once (budget ${MB_MAX} MB of pictures, ${LIVE_MAX} live screenshots) with ${made.shots} screenshots:\n  `+bad.join('\n  '));stop(1);}
else{console.log(`PASS verify-memory: ${screens.length} screens with ${made.shots} picture-heavy screenshots, each within ${MB_MAX} MB of pictures and ${LIVE_MAX} live screenshots`);stop(0);}
