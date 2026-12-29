/* 버블 소트: 시즌2의 s2-bubble-sort.js 를 그대로 가져왔다. 설치할 때 암호만 시즌3 Apple 계정(가입할 때 만든 것)으로 */
/* 버블 소트 (story 2 only): a level-based colour-sort puzzle. Tap a tube to pick up its top bubbles, tap another to pour them in;
   a tube takes bubbles only onto the same colour (or when empty). Every tube full of one colour (or empty) clears the level.
   Like 큐브 팝 it is not on the phone at first: it is downloaded from the App Store with the Apple ID password (birthday, MMDD).
   Story 2 storage is prefixed by s2-storage.js, so its key never touches story 1. */
(()=>{if(typeof appNames==='undefined')return;
const ID='bubblesort',NAME='버블 소트',KEY='unfinished-bubblesort',CAP=4;
appNames[ID]=NAME;

/* ── save ── */
let bs={installed:false,level:1,game:null};
try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r){bs.installed=!!r.installed;bs.level=Math.max(1,Math.floor(Number(r.level)||1));
 const g=r.game;if(g&&Array.isArray(g.tubes)&&g.tubes.every(t=>Array.isArray(t)&&t.length<=CAP&&t.every(v=>Number.isInteger(v)&&v>=1&&v<=12))&&g.level===bs.level)
  bs.game={level:g.level,tubes:g.tubes,start:Array.isArray(g.start)?g.start:g.tubes.map(t=>t.slice()),hist:[],undos:Math.max(0,Math.min(5,Number(g.undos)||0)),moves:Math.max(0,Number(g.moves)||0)};}}catch{}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify({installed:bs.installed,level:bs.level,game:bs.game&&{level:bs.game.level,tubes:bs.game.tubes,start:bs.game.start,undos:bs.game.undos,moves:bs.game.moves}}));}catch{}};

/* ── styles (kept in this file so story 1 never loads them) ── */
document.head.insertAdjacentHTML('beforeend',`<style id="bs-style">
.bs-icon{background:linear-gradient(165deg,#ffb7d0,#ff7fa8 55%,#ef5f93)!important;overflow:hidden}
.bs-icon svg{width:100%;height:100%;display:block}
.bs-page{--k1:#ff3b4e;--k2:#ff9a1f;--k3:#ffe14d;--k4:#2fc75a;--k5:#45b6ff;--k6:#8456ff;--k7:#ff7ad9;--k8:#8b5a2b;--k9:#f7f7fb;--k10:#3d3d4a;
 height:100%;position:relative;overflow:hidden;color:#5a2440;font-family:'Arial Rounded MT Bold',-apple-system,'Apple SD Gothic Neo',sans-serif;
 background:linear-gradient(180deg,#fff0f5 0%,#ffe1ec 55%,#ffd3e3 100%);user-select:none;-webkit-user-select:none;touch-action:manipulation}
.bs-page button{font:inherit;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.bs-page svg{display:block}
.bs-dots{position:absolute;inset:0;pointer-events:none}
.bs-dots i{position:absolute;border-radius:50%;opacity:.5;animation:bs-float 6s ease-in-out infinite}
@keyframes bs-float{50%{translate:0 -14px}}
.bs-title{display:flex;flex-direction:column;align-items:center}
.bs-logo{margin-top:26%;text-align:center;position:relative;line-height:1}
.bs-logo b{display:block;font-size:56px;font-weight:900;color:#ff5c8d;letter-spacing:1px;text-shadow:0 4px 0 #d23f70,0 10px 18px rgba(210,63,112,.3)}
.bs-logo b+b{color:#5ab8ff;text-shadow:0 4px 0 #2f8bd0,0 10px 18px rgba(47,139,208,.3);margin-top:6px}
.bs-tlevel{margin:30px 0 0;font-size:20px;font-weight:800;color:#c2577f}
.bs-page .bs-play{position:absolute;bottom:17%;width:70%;height:62px;border-radius:31px;background:linear-gradient(180deg,#ff8db0,#ff5c8d);color:#fff;font-size:24px;font-weight:900;box-shadow:0 6px 0 #d23f70,0 12px 22px rgba(210,63,112,.3)}
.bs-play:active{transform:translateY(4px);box-shadow:0 2px 0 #d23f70}
.bs-game{display:flex;flex-direction:column}
.bs-head{display:flex;align-items:center;justify-content:space-between;padding:8px 16px 0}
.bs-head button{width:42px;height:42px;border-radius:14px;background:#fff;color:#ff5c8d;display:grid;place-items:center;box-shadow:0 3px 0 #f2b6ca;position:relative}
.bs-head button:disabled{opacity:.4}
.bs-head button svg{width:22px;height:22px}
.bs-head button em{position:absolute;right:-5px;top:-5px;min-width:18px;height:18px;border-radius:9px;background:#5ab8ff;color:#fff;font-size:11px;font-style:normal;font-weight:900;display:grid;place-items:center;padding:0 4px;box-sizing:border-box}
.bs-lv{font-size:24px;font-weight:900;color:#ff5c8d}
.bs-tools{display:flex;gap:10px}
.bs-board{flex:1;display:flex;flex-direction:column;justify-content:center;gap:34px;padding:0 10px 60px}
.bs-row{display:flex;justify-content:center;gap:var(--g,14px)}
.bs-tube{position:relative;width:var(--tw,46px);height:calc(var(--tw,46px)*4 - 6px);padding:0 0 4px;box-sizing:content-box;border-radius:6px 6px calc(var(--tw,46px)/2) calc(var(--tw,46px)/2);
 background:rgba(255,255,255,.55);box-shadow:inset 0 0 0 2.5px rgba(255,255,255,.95),inset 6px 0 0 rgba(255,255,255,.5),0 4px 10px rgba(210,63,112,.12);display:flex;flex-direction:column-reverse;align-items:center;transition:transform .18s}
.bs-tube.sel{transform:translateY(-12px)}
.bs-tube.done{box-shadow:inset 0 0 0 2.5px #fff,0 0 0 3px rgba(255,214,102,.8),0 4px 14px rgba(255,180,60,.35)}
.bs-ball{width:calc(var(--tw,46px) - 8px);height:calc(var(--tw,46px) - 8px);margin-top:2px;border-radius:50%;flex:none;
 background:radial-gradient(circle at 34% 30%,rgba(255,255,255,.85) 0 12%,transparent 13%),radial-gradient(circle at 50% 55%,var(--k) 55%,color-mix(in srgb,var(--k) 72%,#000) 100%);box-shadow:0 2px 3px rgba(0,0,0,.15)}
.bs-tube.sel .bs-ball.top{transform:translateY(calc(var(--tw,46px)*-1.1));transition:transform .18s}
.bs-ball.drop{animation:bs-drop .26s ease-out}
@keyframes bs-drop{0%{transform:translateY(-60px);opacity:.3}100%{transform:none;opacity:1}}
.bs-tube.shake{animation:bs-shake .3s}
@keyframes bs-shake{25%{translate:-4px 0}75%{translate:4px 0}}
${[1,2,3,4,5,6,7,8,9,10].map(n=>`.bs-ball.k${n}{--k:var(--k${n})}`).join('')}
.bs-win{position:absolute;inset:0;z-index:30;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(255,240,245,.82);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:bs-in .3s}
@keyframes bs-in{from{opacity:0}}
.bs-win p{margin:0;font-size:44px;font-weight:900;color:#ff5c8d;text-shadow:0 4px 0 #f2b6ca;animation:bs-pop .5s cubic-bezier(.3,1.6,.5,1)}
@keyframes bs-pop{from{transform:scale(.4)}}
.bs-win span{margin:12px 0 40px;font-size:17px;font-weight:800;color:#c2577f}
.bs-win .bs-play{position:static}
.bs-win .bs-ghost{margin-top:14px;background:none;color:#c2577f;font-size:17px;font-weight:800;padding:10px 20px}
</style>`);

/* ── icon ── */
const tubeSvg=(x,cols)=>`<rect x="${x}" y="13" width="11" height="34" rx="5.5" fill="#fff" fill-opacity=".45" stroke="#fff" stroke-width="1.6"/>${cols.map((c,i)=>`<circle cx="${x+5.5}" cy="${41-i*8.5}" r="3.9" fill="${c}"/>`).join('')}`;
const baseIcon=appIcon;appIcon=function(id){return id===ID?`<span class="app-icon native-image bs-icon"><svg viewBox="0 0 60 60" aria-hidden="true">${tubeSvg(9,['#4fc3ff','#ffe066','#4fc3ff'])}${tubeSvg(24.5,['#ffe066','#ffe066','#ffe066','#ffe066'])}${tubeSvg(40,['#5ee0a0','#4fc3ff'])}</svg></span>`:baseIcon.apply(this,arguments);};

function installIcon(){const f=LAUNCH_FOLDERS.find(x=>x.id==='favorites');if(f&&!f.apps.includes(ID))f.apps.push(ID);
 const g=LIBRARY_GROUPS['최근 추가된 항목'];if(g&&!g.includes(ID))g.unshift(ID);const e=LIBRARY_GROUPS['엔터테인먼트'];if(e&&!e.includes(ID))e.push(ID);}
if(bs.installed)installIcon();

/* ── App Store ── */
const row=()=>`<div class="store-row">${B('store-detail',appIcon(ID),`data-id="${ID}"`)}<span><strong>${NAME}</strong><small>컬러 퍼즐 · 게임</small></span>${bs.installed?B('app','열기',`class="open-pill" data-id="${ID}"`):B('bs-get','받기',`class="open-pill" aria-label="${NAME} 받기"`)}</div>`;
{const base=storeResults;storeResults=function(q=''){const out=base.apply(this,arguments);const k=String(q).toLowerCase().trim();if(k&&!'버블 소트 버블소트 bubble sort 퍼즐 게임 컬러 공 정렬'.includes(k))return out;return row()+out;};}
{const base=extraActions['store-detail'];extraActions['store-detail']=id=>{if(id!==ID)return base(id);
 sheet(`<div class="store-detail">${appIcon(ID)}<h2>${NAME}</h2><p>퍼즐 · 게임</p>${bs.installed?B('app','열기',`class="open-pill" data-id="${ID}"`):B('bs-get','받기','class="open-pill"')}<p>평가 및 리뷰　4.8 ★★★★★</p></div>`);};}
/* 큐브 팝's 게임 tab keeps only its own row; put this one back right under it */
{const base=appstore;appstore=function(){const r=base.apply(this,arguments);if(typeof detailStoreTab==='string'&&detailStoreTab==='games'){const box=S.querySelector('.detail-store-content>div:last-child');
 if(box&&!box.querySelector(`[data-id="${ID}"]`)){const cube=box.querySelector('.store-row');(cube?cube:box).insertAdjacentHTML(cube?'afterend':'beforeend',row());}}return r;};extraRoutes.appstore=appstore;extraActions.appstore=appstore;}
extraActions['bs-get']=()=>S3AppleSign('설치',()=>{closeOverlay();download();});
/* same ring as 큐브 팝 (cp-dl styles come from cube-pop.css) */
function download(){appstore();const ring='<span class="cp-dl"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="cp-dl-bg"/><circle cx="18" cy="18" r="15" class="cp-dl-fg"/><rect x="13.5" y="13.5" width="9" height="9" rx="1.5" class="cp-dl-stop"/></svg></span>';
 const put=()=>S.querySelectorAll('[data-a="bs-get"]').forEach(b=>{b.outerHTML=ring.replace('cp-dl"','cp-dl bs-dl"');});put();
 const t0=Date.now(),dur=3400;const tick=()=>{if(bs.installed)return;if(current==='appstore'&&!S.querySelector('.bs-dl'))put();const p=Math.min(1,Math.max(0,(Date.now()-t0-600)/(dur-600)));
  S.querySelectorAll('.bs-dl').forEach(el=>{el.classList.toggle('wait',Date.now()-t0<600);el.style.setProperty('--p',p);});
  if(p<1)return requestAnimationFrame(tick);bs.installed=true;store();installIcon();if(typeof buildLauncher==='function')buildLauncher();if(current==='appstore')appstore();};requestAnimationFrame(tick);}

/* ── levels ── */
/* colours grow with the level (3 → 10), two empty tubes; the deal is checked with a solver so every level can be finished */
const colorsFor=lv=>Math.min(10,3+Math.floor((lv-1)/2));
const key=t=>t.map(x=>x.join('')).sort().join('|');
const canPour=(a,b)=>a.length&&b.length<CAP&&(!b.length||b[b.length-1]===a[a.length-1]);
const pourN=(a,b)=>{const c=a[a.length-1];let n=0;for(let i=a.length-1;i>=0&&a[i]===c;i--)n++;return Math.min(n,CAP-b.length);};
const solved=t=>t.every(x=>!x.length||(x.length===CAP&&x.every(v=>v===x[0])));
function solvable(tubes){const seen=new Set();let budget=40000;
 const go=t=>{if(solved(t))return true;if(--budget<0)return false;const k=key(t);if(seen.has(k))return false;seen.add(k);
  for(let i=0;i<t.length;i++)for(let j=0;j<t.length;j++){if(i===j||!canPour(t[i],t[j]))continue;const a=t[i];
   if(!t[j].length&&a.every(v=>v===a[0]))continue; /* moving a pure tube into an empty one changes nothing */
   const n=pourN(a,t[j]),nt=t.map(x=>x.slice());for(let m=0;m<n;m++)nt[j].push(nt[i].pop());if(go(nt))return true;}return false;};
 return go(tubes);}
function deal(lv){const n=colorsFor(lv);for(let tries=0;tries<60;tries++){const balls=[];for(let c=1;c<=n;c++)for(let i=0;i<CAP;i++)balls.push(c);
  for(let i=balls.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[balls[i],balls[j]]=[balls[j],balls[i]];}
  const t=[];for(let c=0;c<n;c++)t.push(balls.slice(c*CAP,c*CAP+CAP));t.push([],[]);
  if(t.some(x=>x.length&&x.every(v=>v===x[0])))continue; /* no tube starts already sorted */
  if(solvable(t.map(x=>x.slice())))return t;}
 const t=[];for(let c=1;c<=n;c++)t.push(Array(CAP).fill(c));t.push([],[]);for(let k=0;k<n*6;k++){const a=t[Math.floor(Math.random()*t.length)],b=t[Math.floor(Math.random()*t.length)];if(a!==b&&a.length&&b.length<CAP)b.push(a.pop());}return t;}
function newGame(){const tubes=deal(bs.level);bs.game={level:bs.level,tubes,start:tubes.map(t=>t.slice()),hist:[],undos:5,moves:0};store();}

/* ── screens ── */
let sel=null,busy=false;
const bubbles=[['10%','16%',38,'k1'],['78%','12%',30,'k5'],['16%','64%',26,'k4'],['82%','60%',40,'k3'],['50%','82%',22,'k6'],['64%','34%',18,'k7']];
function title(){current=ID;sel=null;
 render(`<div class="app-page bs-page bs-title"><div class="bs-dots" aria-hidden="true">${bubbles.map(([l,t,s,k],i)=>`<i style="left:${l};top:${t};width:${s}px;height:${s}px;background:var(--${k});animation-delay:${-i*.9}s"></i>`).join('')}</div>
 <div class="bs-logo"><b>BUBBLE</b><b>SORT</b></div><p class="bs-tlevel">레벨 ${bs.level}</p>${B('bs-play','플레이','class="bs-play"')}</div>`,'white');}
function board(){current=ID;const g=bs.game,t=g.tubes,n=t.length,rows=n<=6?[t.map((_,i)=>i)]:[t.slice(0,Math.ceil(n/2)).map((_,i)=>i),t.slice(Math.ceil(n/2)).map((_,i)=>i+Math.ceil(n/2))];
 const per=Math.max(...rows.map(r=>r.length)),tw=Math.min(50,Math.floor((340-(per-1)*12)/per));
 render(`<div class="app-page bs-page bs-game" style="--tw:${tw}px;--g:${per>5?10:14}px"><header class="bs-head">${B('bs-home','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m4 11 8-7 8 7M6.5 9.5V20h11V9.5"/></svg>','aria-label="처음으로"')}
 <span class="bs-lv">레벨 ${g.level}</span><span class="bs-tools">${B('bs-undo',`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg><em>${g.undos}</em>`,`aria-label="되돌리기"${g.undos&&g.hist.length?'':' disabled'}`)}${B('bs-restart','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/></svg>','aria-label="다시 시작"')}</span></header>
 <div class="bs-board">${rows.map(r=>`<div class="bs-row">${r.map(i=>`<div class="bs-tube${sel===i?' sel':''}${t[i].length===CAP&&t[i].every(v=>v===t[i][0])?' done':''}" data-t="${i}">${t[i].map((v,j)=>`<i class="bs-ball k${v}${j===t[i].length-1?' top':''}"></i>`).join('')}</div>`).join('')}</div>`).join('')}</div></div>`,'white');
 S.querySelectorAll('.bs-tube').forEach(el=>el.addEventListener('click',()=>tap(Number(el.dataset.t))));}
function tap(i){const g=bs.game;if(!g||busy)return;const t=g.tubes;
 if(sel===null){if(!t[i].length)return;sel=i;S.querySelector(`.bs-tube[data-t="${i}"]`)?.classList.add('sel');return;}
 if(sel===i){sel=null;S.querySelector(`.bs-tube[data-t="${i}"]`)?.classList.remove('sel');return;}
 const a=t[sel],b=t[i];if(!canPour(a,b)){const el=S.querySelector(`.bs-tube[data-t="${i}"]`);if(t[i].length){S.querySelector(`.bs-tube[data-t="${sel}"]`)?.classList.remove('sel');sel=i;el?.classList.add('sel');}else{el?.classList.remove('shake');void el?.offsetWidth;el?.classList.add('shake');}return;}
 const n=pourN(a,b);g.hist.push(t.map(x=>x.slice()));if(g.hist.length>20)g.hist.shift();for(let m=0;m<n;m++)b.push(a.pop());g.moves++;sel=null;store();board();
 const balls=S.querySelectorAll(`.bs-tube[data-t="${i}"] .bs-ball`);for(let m=0;m<n;m++)balls[balls.length-1-m]?.classList.add('drop');
 if(solved(t)){busy=true;setTimeout(win,420);}}
function win(){busy=false;if(current!==ID)return;const done=bs.game.level;bs.level=done+1;bs.game=null;store();
 S.querySelector('.bs-game')?.insertAdjacentHTML('beforeend',`<div class="bs-win"><p>클리어!</p><span>레벨 ${done}</span>${B('bs-next','다음 레벨','class="bs-play"')}${B('bs-home','처음으로','class="bs-ghost"')}</div>`);}
Object.assign(extraActions,{[ID]:title,
 'bs-play':()=>{if(!bs.game||bs.game.level!==bs.level)newGame();sel=null;board();},
 'bs-next':()=>{newGame();sel=null;board();},
 'bs-home':()=>{sel=null;title();},
 'bs-undo':()=>{const g=bs.game;if(!g||!g.undos||!g.hist.length)return;g.tubes=g.hist.pop();g.undos--;sel=null;store();board();},
 'bs-restart':()=>{const g=bs.game;if(!g)return;g.tubes=g.start.map(x=>x.slice());g.hist=[];g.moves=0;sel=null;store();board();}});
extraRoutes[ID]=title;
})();
