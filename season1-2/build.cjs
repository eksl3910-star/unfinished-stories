// Build for deploy: dist/dev.html is the source page (local preview and the checks use it).
// This writes dist/index.html, served at "/" as a plain static file: one stylesheet, one script bundle and the
// phone's own images are fetched behind a boot screen before anything runs, instead of 90+ separate files.
// The bundle is split back into the original files at run time and each runs as its own <script>,
// so files share globals exactly as before and an error in one file does not stop the others.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),D=path.join(__dirname,'dist');
const html=fs.readFileSync(path.join(D,'dev.html'),'utf8');
const entryNotice=fs.readFileSync(path.join(__dirname,'service-notice.html'),'utf8');
const strip=u=>u.replace(/[?#].*$/,'');
const css=[...html.matchAll(/<link rel="stylesheet" href="([^"]+)"[^>]*>/g)].filter(m=>!/^https?:/.test(m[1]));
const js=[...html.matchAll(/<script defer src="([^"]+)"><\/script>/g)];
const read=f=>fs.readFileSync(path.join(D,strip(f)),'utf8');
const hash=s=>crypto.createHash('sha1').update(s).digest('hex').slice(0,10);
const SEP='\n//@@file ';
/* watermark: the bundle, the stylesheet, the page and every file inside the bundle start with the owner's copyright line and
   this build's id (a hash of the sources), and watermark.js gets the id at run time. A copied build can be traced to its build. */
const BUILD_ID=hash(js.map(m=>read(m[1])).join('')+css.map(m=>read(m[1])).join(''));
const WM=`unfinished-stories · build ${BUILD_ID} · see LICENSE`;
const cssText=`/*! ${WM} */\n`+css.map(m=>`/* ${strip(m[1])} */\n`+read(m[1])).join('\n');
const jsText=`/*! ${WM} */\n`+js.map(m=>SEP+strip(m[1])+'\n/*! '+WM+' */\n'+(strip(m[1])==='watermark.js'?'var TUS_BUILD_ID='+JSON.stringify(BUILD_ID)+';\n':'')+read(m[1])).join('\n');
if(!js.some(m=>strip(m[1])==='watermark.js'))throw new Error('watermark.js is not in dev.html');
if(jsText.split(SEP).length-1!==js.length)throw new Error('a script contains the bundle separator');
/* keep the six newest older bundles: a phone still holding the previous index.html must find the files it names (deleting them left the game blank) */
for(const ext of ['js','css']){const old=fs.readdirSync(D).filter(f=>new RegExp('^app\\.[0-9a-f]{10}\\.'+ext+'$').test(f)).map(f=>[f,fs.statSync(path.join(D,f)).mtimeMs]).sort((x,y)=>y[1]-x[1]);for(const [f] of old.slice(6))fs.unlinkSync(path.join(D,f));}
const cssName=`app.${hash(cssText)}.css`,jsName=`app.${hash(jsText)}.js`;
fs.writeFileSync(path.join(D,cssName),cssText);fs.writeFileSync(path.join(D,jsName),jsText);
/* ── story 2 《그 사진 속 여자는 내가 아니었다》: dist/dev2.html is generated from dev.html. Same phone and apps; s2-storage.js runs first
   (its own save space), story 1's lawsuit and dialogue-table files are left out, and the s2-*.js story files run last, replacing
   story 1's chats, posts and endings. Its bundle is app2.<hash>.js. */
/* Story 2 is NOT public: the start-screen choice is built only with TUS_S2=1 (local testing). Without it index.html is story 1 only,
   and dist/.assetsignore keeps every story 2 file (s2-*.js, dev2.html, app2.*.js) out of the deploy. Release = owner says so. */
const S2=process.env.TUS_S2==='1';
const S2_OUT=['story-ending-sue.js','ecfs.js','story-patch-data.js','story-patch.js'];
const s2files=fs.readdirSync(D).filter(f=>/^s2-.+\.js$/.test(f)&&f!=='s2-storage.js').sort();
let dev2=html.replace('<script src="pause.js','<script>window.TUS_STORY=2</script><script src="pause.js');
for(const m of js)if(S2_OUT.includes(strip(m[1])))dev2=dev2.replace(m[0],'');
{const i=dev2.indexOf('<script defer src=');dev2=dev2.slice(0,i)+'<script defer src="s2-storage.js"></script>'+dev2.slice(i);}
{const i=dev2.lastIndexOf('<script defer src=');const e=dev2.indexOf('</script>',i)+9;dev2=dev2.slice(0,e)+s2files.map(f=>`<script defer src="${f}"></script>`).join('')+dev2.slice(e);}
dev2=dev2.replace(/<title>[^<]*<\/title>/,'<title>iPhone</title>');
fs.writeFileSync(path.join(D,'dev2.html'),dev2);
const js2=[...dev2.matchAll(/<script defer src="([^"]+)"><\/script>/g)];
const jsText2=`/*! ${WM} */\n`+js2.map(m=>SEP+strip(m[1])+'\n/*! '+WM+' */\n'+(strip(m[1])==='watermark.js'?'var TUS_BUILD_ID='+JSON.stringify(BUILD_ID)+';\n':'')+read(m[1])).join('\n');
if(jsText2.split(SEP).length-1!==js2.length)throw new Error('a story 2 script contains the bundle separator');
{const old=fs.readdirSync(D).filter(f=>/^app2\.[0-9a-f]{10}\.js$/.test(f)).map(f=>[f,fs.statSync(path.join(D,f)).mtimeMs]).sort((x,y)=>y[1]-x[1]);for(const [f] of old.slice(6))fs.unlinkSync(path.join(D,f));}
const jsName2=`app2.${hash(jsText2)}.js`;fs.writeFileSync(path.join(D,jsName2),jsText2);const size2=Buffer.byteLength(jsText2);
// images and sounds the phone itself uses (home, lock screen, chats, calls); app media like reels and music load when opened
const used=new Set();
for(const m of (cssText+jsText).matchAll(/assets\/(?:icons|ui|story|sounds|calls)\/[\w\-./]+\.(?:webp|png|jpe?g|m4a|mp3)/g))if(fs.existsSync(path.join(D,m[0])))used.add(m[0]);
const pre=[...used],preBytes=pre.reduce((n,f)=>n+fs.statSync(path.join(D,f)).size,0);
const size=Buffer.byteLength(jsText);
const boot=`<style>#boot{position:fixed;inset:0;z-index:2147483646;display:grid;place-items:center;background:#000;transition:opacity .35s}#boot.done{opacity:0;pointer-events:none}#boot b{position:relative;display:block;width:150px;height:5px;border-radius:3px;background:#3a3a3c;overflow:hidden}#boot i{display:block;height:100%;background:#fff;transform-origin:left;transform:scaleX(0);transition:transform .2s}#boot b::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent);transform:translateX(-100%);animation:bootsh 1.1s ease-in-out infinite}@keyframes bootsh{to{transform:translateX(100%)}}</style>`;
/* (owner 2026-11-14: "시즌 1/2 선택할 때 불러오는 시간 … 렉 걸린 것 같아서 불러오고 있다는 걸 알 수 있는 모션") the loading bar has a light that
   keeps passing over it, so a stall in the download does not look frozen; a tapped story shows a spinner until the page reloads */
/* story choice: every new visit starts on a choice between the two stories (outside the phone, on the boot screen). The pick is kept
   for this tab, and the page reloads once so that pause.js and the save space start with the chosen story. */
const TITLES={1:{ko:'소속사가 나를 사생팬이라고 발표했다',ja:'事務所に私生ファンだと発表された',zh:'公司宣布我是私生饭',en:'My Idol’s Agency Called Me a Stalker'},
 2:{ko:'그 사진 속 여자는 내가 아니었다',ja:'あの写真の女性は私じゃなかった',zh:'照片里的女人不是我',en:'The Girl in That Photo Wasn’t Me'}};
const pickCss=`#boot .pick{display:flex;flex-direction:column;gap:14px;width:min(320px,calc(100vw - 48px))}#boot .pick button{all:unset;cursor:pointer;display:block;padding:22px 20px;border-radius:18px;background:#1c1c1e;color:#fff;font:600 17px/1.35 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",sans-serif;letter-spacing:-.2px;text-align:left;transition:background .15s}#boot .pick button:active{background:#2c2c2e}#boot .pick button{position:relative;transition:background .15s,opacity .2s}#boot .pick.wait button:not(.go){opacity:.35}#boot .pick button.go{background:#2c2c2e;padding-right:52px}#boot .pick button.go::after{content:"";position:absolute;right:20px;top:50%;width:18px;height:18px;margin-top:-11px;border:2px solid rgba(255,255,255,.25);border-top-color:#fff;border-radius:50%;animation:bootspin .8s linear infinite}@keyframes bootspin{to{transform:rotate(360deg)}}#boot .pick small{display:block;margin-bottom:6px;color:#8e8e93;font-size:13px;font-weight:500}#boot .maint{margin:0;padding:0 24px;color:#fff;text-align:center;font:500 17px/1.5 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",sans-serif;letter-spacing:-.2px}`;
const loader=`<script>(async()=>{
const entryNotice=document.getElementById('service-notice');
if(entryNotice){entryNotice.showModal();
await new Promise(resolve=>entryNotice.addEventListener('close',resolve,{once:true}));}
const JS=${JSON.stringify(jsName)},JS2=${JSON.stringify(S2?jsName2:'')},PRE=${JSON.stringify(pre)},bar=document.querySelector('#boot i');
let picked=false,story=1;if(!${S2})picked=true;else try{picked=!!sessionStorage.getItem('tus-story-picked');story=localStorage.getItem('tus-story')==='2'?2:1;}catch(e){picked=true;}
/* season 2 maintenance (owner, 2026-11-11): season2.json {"maintenance":true} closes story 2 without a rebuild. Picking 02 shows the
   notice; a page already in story 2 checks every minute and when shown again, and goes back to the choice with the notice. A failed
   check never closes it. */
/* the check gives up after 5 s (counted as open): a request that never answers must not hold the start screen */
const s2m=()=>Promise.race([fetch('season2.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():{}).then(j=>!!(j&&j.maintenance),()=>false),new Promise(r=>setTimeout(()=>r(false),5000))]);
const s2close=()=>{try{sessionStorage.removeItem('tus-story-picked');sessionStorage.setItem('tus-s2-maint','1');}catch(e){}location.reload();};
if(${S2}&&picked&&story===2){s2m().then(m=>{if(m)s2close();else start();});return;}
if(!picked){const T=${JSON.stringify(S2?TITLES:{})},getL=()=>{try{const l=localStorage.getItem('unfinished-language-v1')||'';return l.startsWith('ja')?'ja':l.startsWith('zh')?'zh':l==='en'?'en':'ko';}catch(e){return 'ko';}};let L=getL();
 /* (owner 2026-11-12) a new visit starts with the language, then the story, then the phone's own 시작하기 (name, birthday) */
 const LANGS=[['ko','한국어'],['ja','日本語'],['zh-CN','简体中文'],['en','English']],langDone=()=>{try{return !!sessionStorage.getItem('tus-lang-picked')||!!localStorage.getItem('unfinished-language-v1');}catch(e){return true;}};
 /* (2026-11-15, owner and players: "사이트 나갔다가 다시 들어가면 일본어가 되어 있음") every new visit opened on the language list, whose
    buttons sit where 01 / 02 are: a returning player tapping the 2nd button out of habit chose 日本語, the 3rd 简体中文, and it was kept.
    A language chosen once is kept: returning visits go straight to the story list (설정 › 언어 및 지역 still changes it) */
 const langList='<div class="pick">'+LANGS.map(([v,t])=>'<button data-lang="'+v+'">'+t+'</button>').join('')+'</div>';
 const MSG={ko:'점검중입니다.<br>다음에 다시 방문해 주세요!',ja:'メンテナンス中です。<br>またのご訪問をお待ちしています！',zh:'正在维护中。<br>请下次再来访问！',en:'Under maintenance.<br>Please visit again next time!'};
 const boot=document.getElementById('boot'),st=document.createElement('style');st.textContent=${JSON.stringify(pickCss)};document.head.append(st);
 const listOf=()=>'<div class="pick">'+[1,2].map(n=>'<button data-n="'+n+'"><small>'+(n===1?'01':'02')+'</small>'+T[n][L]+'</button>').join('')+'</div>';let list=listOf();
 const maint=()=>{boot.innerHTML='<p class="maint">'+MSG[L]+'</p>';};let busy=false;
 boot.innerHTML=langDone()?list:langList;try{if(sessionStorage.getItem('tus-s2-maint')){sessionStorage.removeItem('tus-s2-maint');maint();}}catch(e){}
 boot.onclick=async e=>{if(boot.querySelector('.maint')){boot.innerHTML=list;return;}const b=e.target.closest('button');if(!b||busy)return;
  if(b.dataset.lang){try{localStorage.setItem('unfinished-language-v1',b.dataset.lang);sessionStorage.setItem('tus-lang-picked','1');if(b.dataset.lang==='ja')sessionStorage.setItem('ja-picked','1');}catch(x){}L=getL();list=listOf();boot.innerHTML=list;return;}
  busy=true;b.classList.add('go');b.parentElement.classList.add('wait');
  if(b.dataset.n==='2'){const m=await s2m();if(m){busy=false;return maint();}}
  try{localStorage.setItem('tus-story',b.dataset.n);sessionStorage.setItem('tus-story-picked','1');}catch(x){}
  /* the picked story loads on this page, no reload (2026-11-15): iPhone Safari kept the start screen with 02's spinner on view
     while the reloaded page fetched the game, and Japanese players reported it as frozen there. pause.js skipped itself while
     the choice was open (TUS_SELECT), so it runs now, before the game, as it would at the top of a reloaded page. */
  story=b.dataset.n==='2'?2:1;boot.onclick=null;boot.innerHTML='<b><i></i></b>';window.TUS_SELECT=false;if(story===2)window.TUS_STORY=2;
  const pz=document.createElement('script');pz.src=(document.querySelector('script[src*="pause.js"]')||{}).getAttribute?.('src')||'pause.js';pz.onload=pz.onerror=()=>start();document.head.append(pz);};return;}
start();function start(){
/* (owner 2026-11-15: "게임 시작할 때 '게임 내에서 일어나는 모든 일들은 픽션이며….' 검은 배경에 빨간색 글씨로 … 인 아웃으로 부드럽게")
   a fiction notice on black, in red, fading in and out once per start, while the game downloads behind it; the game starts after it */
const notice=new Promise(done=>{try{const lg=(()=>{try{const l=localStorage.getItem('unfinished-language-v1')||'';return l.startsWith('ja')?'ja':l.startsWith('zh')?'zh':l==='en'?'en':'ko';}catch(e){return 'ko';}})();
 const T={ko:'게임 내에서 일어나는 모든 일들은 픽션이며,<br>실제 인물·단체·사건과는 관련이 없습니다.',ja:'ゲーム内で起こるすべての出来事はフィクションであり、<br>実在の人物・団体・事件とは関係ありません。',zh:'游戏中发生的一切均为虚构，<br>与真实人物、团体、事件无关。',en:'Everything that happens in this game is fiction<br>and has no connection to real people, groups or events.'};
 const d=document.createElement('div');d.id='fiction';d.setAttribute('role','note');
 d.style.cssText='position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:#000;padding:0 28px;transition:opacity .9s ease';
 d.innerHTML='<p style="margin:0;max-width:340px;color:#e5333a;text-align:center;font:600 16px/1.75 -apple-system,BlinkMacSystemFont,&quot;Apple SD Gothic Neo&quot;,sans-serif;letter-spacing:-.2px;opacity:0;transition:opacity 1.1s ease">'+T[lg]+'</p>';
 document.body.append(d);const p=d.firstChild;
 void p.offsetWidth;setTimeout(()=>{p.style.opacity='1';},40);
 /* (owner: "좀만 더 늘려줘") about 1.6 s longer on screen */
 setTimeout(()=>{p.style.opacity='0';},5200);
 setTimeout(()=>{done();d.style.opacity='0';setTimeout(()=>d.remove(),950);},6400);}catch(e){done();}});
const SRC=story===2?JS2:JS,SIZE=story===2?${S2?size2:0}:${size};
let got=0,done=0;const paint=()=>{const i=document.querySelector('#boot i')||bar;if(i)i.style.transform='scaleX('+Math.min(1,.6*got/SIZE+.4*done/(PRE.length||1))+')';};
/* a start that has not reached the game after 40 s sends one report (story, language, how much came, browser), so a stall before
   the game's own reporting is loaded can still be found (Japanese iPhone players, 2026-11-15) */
let ran=false,why='';const bootReport=kind=>{try{fetch('api/report',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,story,lang:(()=>{try{return localStorage.getItem('unfinished-language-v1');}catch(e){return null;}})(),got,size:SIZE,media:done+'/'+PRE.length,why,ua:navigator.userAgent.slice(0,180)})}).catch(()=>{});}catch(e){}};
setTimeout(()=>{if(!ran)bootReport('boot-stall');},40000);
const media=PRE.map(u=>new Promise(r=>{const end=()=>{done++;paint();r();};if(/\\.(m4a|mp3)$/.test(u))fetch(u).then(x=>x.blob()).then(end,end);else{const im=new Image();im.onload=im.onerror=end;im.src=u;}}));
/* a download that stops coming is cut and fetched again (2026-11-15: after season 2 reopened, 34 starts in 30 minutes stayed on the
   start screen; the same phone reported the same byte count 30 s apart — the connection had stopped and the page waited for it forever).
   No answer in 20 s, or no new bytes for 25 s once it has started, aborts this try; a slow download that keeps coming is left alone.
   (2026-11-15 evening: most boot-fail reports were slow phones cut at 8 s without new bytes or at the XHR's fixed 90 s, each retry
   starting again from zero — the XHR now only gives up after 30 s without progress) */
const get=async n=>{const ac=typeof AbortController==='function'?new AbortController():null;let last=Date.now(),b=0;const wd=ac&&setInterval(()=>{if(Date.now()-last>(b?25000:20000))ac.abort();},1000);
 try{/* retries skip the browser cache: a 404 cached during a deploy must not keep the game blank */const opt={signal:ac?ac.signal:undefined};if(n)opt.cache='reload';const r=await fetch(SRC,opt);last=Date.now();if(!r.ok){why='http '+r.status;throw 0;}if(!r.body)return await r.text();const rd=r.body.getReader(),parts=[];for(;;){const {done:d,value}=await rd.read();if(d)break;parts.push(value);got+=value.length;b+=value.length;last=Date.now();paint();}
 /* a download cut short (weak signal: 7 "Unexpected end of script" reports on 2026-11-14) ran half a game: it is fetched again (the last try runs what came, as before) */if(SIZE&&got<SIZE&&n<3)throw 0;
 const all=new Uint8Array(got);let o=0;for(const p of parts){all.set(p,o);o+=p.length;}return new TextDecoder().decode(all);}catch(e){clearInterval(wd);if(e!==0)why=(ac&&ac.signal.aborted?'timeout ':'')+String(e&&e.name||e)+': '+String(e&&e.message||'').slice(0,80);else if(!why.startsWith('http'))why='short '+got;if(n>3)throw e;got=0;await new Promise(r=>setTimeout(r,1500));return get(n+1);}finally{clearInterval(wd);}};
const run=src=>{const ready=[],add=document.addEventListener;document.addEventListener=function(t,f,o){if(t==='DOMContentLoaded')ready.push(f);else add.call(this,t,f,o);};
 for(const part of src.split(${JSON.stringify(SEP)}).slice(1)){const nl=part.indexOf('\\n'),s=document.createElement('script');s.textContent=part.slice(nl+1)+'\\n//# sourceURL='+part.slice(0,nl);document.body.append(s);}
 document.addEventListener=add;const ev=new Event('DOMContentLoaded');for(const f of ready){try{f.call(document,ev);}catch(e){setTimeout(()=>{throw e;});}}};
/* (2026-11-15, Japanese player: "選択画面で真っ暗のまま") boot-fail reports where every try got 0 bytes: before reloading (which only
   failed again), the bundle is asked for once more with XMLHttpRequest, and the report says why the downloads failed */
const xhr=()=>new Promise((ok,no)=>{try{const q=new XMLHttpRequest();q.open('GET',SRC+(SRC.includes('?')?'&':'?')+'x='+Date.now());let qlast=Date.now();const qwd=setInterval(()=>{if(Date.now()-qlast>30000){clearInterval(qwd);try{q.abort();}catch(x){}why+=' | xhr stalled '+got;no();}},2000);q.onloadend=()=>clearInterval(qwd);q.onprogress=e=>{qlast=Date.now();got=e.loaded;paint();};
 q.onload=()=>{/* bytes, not characters (the Korean text is fewer characters than bytes), counted from the text itself: a compressed download reports fewer bytes loaded */let n=0;try{n=new TextEncoder().encode(q.responseText||'').length;}catch(x){n=SIZE;}if(q.status===200&&q.responseText&&(!SIZE||n>=SIZE*0.98))ok(q.responseText);else{why+=' | xhr '+q.status+' '+n;no();}};q.onerror=()=>{why+=' | xhr error';no();};q.ontimeout=()=>{why+=' | xhr timeout '+got;no();};q.send();}catch(e){why+=' | xhr '+e;no();}});
const getAll=()=>get(0).catch(()=>{got=0;return xhr();});
Promise.all([getAll(),Promise.race([Promise.all(media),new Promise(r=>setTimeout(r,12000))]),notice]).then(([src])=>{ran=true;run(src);got=SIZE;done=PRE.length;paint();const b=document.getElementById('boot');setTimeout(()=>{b.classList.add('done');setTimeout(()=>b.remove(),400);},150);if(story===2&&${S2}){const chk=()=>s2m().then(m=>{if(m)s2close();});setInterval(()=>{if(document.visibilityState==='visible')chk();},60000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')chk();});}},()=>{ran=true;bootReport('boot-fail');setTimeout(()=>location.reload(),300);});}})();</script>`;
let out=(S2?html.replace('<script src="pause.js',`<script>try{window.TUS_SELECT=!sessionStorage.getItem('tus-story-picked');if(!window.TUS_SELECT&&localStorage.getItem('tus-story')==='2')window.TUS_STORY=2;}catch(e){}</script><script src="pause.js`):html).replace('<meta charset="utf-8">',`<meta charset="utf-8">
<!-- ${WM} -->
`);
for(const m of css)out=out.replace(m[0],'');
out=out.replace('</head>',`<link rel="stylesheet" href="${cssName}" onerror="if(!this.dataset.r){this.dataset.r=1;this.href='${cssName}?r='+Date.now();}">${boot}</head>`);
for(const m of js)out=out.replace(m[0],'');
out=out.replace('<body>','<body><div id="boot"><b><i></i></b></div>').replace('</body>',entryNotice+loader+'</body>');
if(/<script defer src=/.test(out))throw new Error('a script tag was not bundled');
fs.writeFileSync(path.join(D,'index.html'),out);
/* ── story 2 for a few people (owner, 2026-11-10): only at an unlisted address, example.com/X/<secret>/. The secret is a long random
   name kept in .s2-secret (never committed: it and the folder are in .git/info/exclude). dist/<secret>/ gets its own page, which is
   the public index.html started straight on story 2, its bundle g.<hash>.js (not app2.*, which .assetsignore keeps out) and story 2's
   pictures in a/ (assets/story2 stays out of the deploy). The page sits under <base href="/X/"> (worker/mount.js), so everything else
   is the public site's own files. Nothing public links to it; the page asks not to be indexed and sends no referrer. */
const SECRET=path.join(__dirname,'.s2-secret');
/* Admin address (owner, 2026-11-12): while season2.json closes story 2 for maintenance, the old unlisted address is where admins
   play it. It is the public page with the maintenance check switched off (same bundle app2.*.js and pictures, same saves).
   Owner 2026-11-12 ("처음부터 끝까지 … 그 언어 선택하는 곳 부터"): it no longer jumps straight into story 2 — it runs the public
   page's whole start (language → 01/02 → the phone's 시작하기), and 02 is never closed here. */
if(S2&&fs.existsSync(SECRET)){const tok=fs.readFileSync(SECRET,'utf8').trim();const dir=path.join(D,tok);
 if(fs.existsSync(dir))for(const f of fs.readdirSync(dir))fs.rmSync(path.join(dir,f),{recursive:true,force:true});else fs.mkdirSync(dir,{recursive:true});
 let pg=out;const sub=(a,c)=>{if(!pg.includes(a))throw new Error('admin page: '+a.slice(0,50)+' not found');pg=pg.split(a).join(c);};
 sub("const s2m=()=>Promise.race(","const s2m=()=>Promise.resolve(false),s2mOff=()=>Promise.race(");
 if(!pg.includes("const langList="))throw new Error('admin page: language choice missing');
 pg=pg.replace('<meta charset="utf-8">','<meta charset="utf-8"><meta name="robots" content="noindex,nofollow,noarchive"><meta name="referrer" content="no-referrer">').replace(/<title>[^<]*<\/title>/,'<title>iPhone</title>');
 /* the admin page is marked, so admin-only tests (s2-zzzz-hiddentest.js, "?hiddentest") never run for players */
 if(!pg.includes('<meta name="referrer" content="no-referrer">'))throw new Error('admin page: head not found');
 pg=pg.replace('<meta name="referrer" content="no-referrer">','<meta name="referrer" content="no-referrer"><script>window.TUS_ADMIN=1</script>');
 fs.writeFileSync(path.join(dir,'index.html'),pg);
 console.log('build: admin story 2 page dist/<secret>/ (no maintenance check)');}
if(!S2&&fs.existsSync(SECRET)){const tok=fs.readFileSync(SECRET,'utf8').trim();if(!/^[A-Za-z0-9]{32,}$/.test(tok))throw new Error('.s2-secret must be 32+ letters and digits');
 const dir=path.join(D,tok),adir=path.join(dir,'a');fs.mkdirSync(adir,{recursive:true});
 const txt=jsText2.replace(/assets\/story2\//g,tok+'/a/'),gName=`g.${hash(txt)}.js`;
 {const old=fs.readdirSync(dir).filter(f=>/^g\.[0-9a-f]{10}\.js$/.test(f)&&f!==gName).map(f=>[f,fs.statSync(path.join(dir,f)).mtimeMs]).sort((x,y)=>y[1]-x[1]);for(const [f] of old.slice(5))fs.unlinkSync(path.join(dir,f));}
 fs.writeFileSync(path.join(dir,gName),txt);
 const S2A=path.join(D,'assets','story2');if(fs.existsSync(S2A))for(const f of fs.readdirSync(S2A))fs.copyFileSync(path.join(S2A,f),path.join(adir,f));
 const want=[`const JS=${JSON.stringify(jsName)}`,`SIZE=story===2?0:${size};`,'<script src="pause.js','<meta charset="utf-8">'];
 for(const w of want)if(!out.includes(w))throw new Error('story 2 page: '+w+' not found in index.html');
 const page=out.replace(want[0],`const JS=${JSON.stringify(tok+'/'+gName)}`).replace(want[1],`SIZE=story===2?0:${Buffer.byteLength(txt)};`)
  .replace(want[2],'<script>window.TUS_STORY=2</script>'+want[2]).replace(want[3],want[3]+'<meta name="robots" content="noindex,nofollow,noarchive"><meta name="referrer" content="no-referrer">')
  .replace(/<title>[^<]*<\/title>/,'<title>iPhone</title>');
 fs.writeFileSync(path.join(dir,'index.html'),page);
 console.log(`build: story 2 page dist/<secret>/ -> ${gName} (${(Buffer.byteLength(txt)/1024|0)} KB)`);}
console.log(`build: ${js.length} scripts -> ${jsName} (${(size/1024|0)} KB), ${css.length} stylesheets -> ${cssName} (${(Buffer.byteLength(cssText)/1024|0)} KB), ${pre.length} images/sounds preloaded (${(preBytes/1024/1024).toFixed(1)} MB)`);
