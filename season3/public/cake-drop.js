/* 케이크 드롭: 시즌2의 s2-cake-drop.js 를 그대로 가져왔다. 설치할 때 암호만 시즌3 Apple 계정(가입할 때 만든 것)으로 */


(()=>{if(typeof appNames==='undefined')return;
const ID='cakedrop',NAME='케이크 드롭',KEY='unfinished-cakedrop';
appNames[ID]=NAME;
const T=['🍬','🍭','🍪','🍩','🧁','🍮','🥞','🥧','🍰','🎂'];
const COL=['#ffd3df','#ffe7a3','#ecd2b4','#ffc4d4','#dcc8ff','#fff0b0','#ffd9ad','#f3c39b','#ffdcea','#fff3d2'];
const RAD=[14,18,23,28,34,41,49,58,68,80];          /* on a 340 px wide box */
const PTS=[1,3,6,10,15,21,28,36,45,55];
const MAXT=T.length-1,SPAWN=5;                      /* new pieces are one of the first five */

/* ── save ── */
let cd={installed:false,best:0,game:null};
try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r){cd.installed=!!r.installed;cd.best=Math.max(0,Number(r.best)||0);
 const g=r.game;if(g&&Array.isArray(g.b)&&g.b.every(o=>Array.isArray(o)&&o.length===3&&o.every(Number.isFinite)))cd.game={b:g.b,score:Math.max(0,Number(g.score)||0),cur:g.cur|0,next:g.next|0};}}catch{}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify({installed:cd.installed,best:cd.best,game:cd.game}));}catch{}};

/* ── styles (this file only, so story 1 never loads them) ── */
document.head.insertAdjacentHTML('beforeend',`<style id="cd-style">
.cd-icon{background:linear-gradient(165deg,#fff1c9,#ffc9d9 60%,#ff9fbe)!important;overflow:hidden;display:grid!important;place-items:center}
.cd-icon b{font-size:34px;line-height:1;filter:drop-shadow(0 2px 2px rgba(160,60,90,.25))}
.cd-page{height:100%;position:relative;overflow:hidden;color:#7a3b52;font-family:'Arial Rounded MT Bold',-apple-system,'Apple SD Gothic Neo',sans-serif;
 background:linear-gradient(180deg,#fff8ec 0%,#ffeef3 60%,#ffe2ec 100%);user-select:none;-webkit-user-select:none;touch-action:manipulation}
.cd-page button{font:inherit;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.cd-title{display:flex;flex-direction:column;align-items:center}
.cd-float{position:absolute;inset:0;pointer-events:none}
.cd-float i{position:absolute;font-style:normal;opacity:.55;animation:cd-f 6s ease-in-out infinite}
@keyframes cd-f{50%{translate:0 -14px}}
.cd-logo{margin-top:24%;text-align:center;line-height:1}
.cd-logo span{display:block;font-size:64px;margin-bottom:8px}
.cd-logo b{display:block;font-size:50px;font-weight:900;color:#ff6f98;letter-spacing:1px;text-shadow:0 4px 0 #d9507a,0 10px 18px rgba(217,80,122,.28)}
.cd-logo b+b{color:#f2a23a;text-shadow:0 4px 0 #c97d1c,0 10px 18px rgba(201,125,28,.28);margin-top:6px}
.cd-tbest{margin:28px 0 0;font-size:19px;font-weight:800;color:#c4607f}
.cd-page .cd-play{position:absolute;bottom:17%;width:70%;height:62px;border-radius:31px;background:linear-gradient(180deg,#ff97b5,#ff6f98);color:#fff;font-size:24px;font-weight:900;box-shadow:0 6px 0 #d9507a,0 12px 22px rgba(217,80,122,.28)}
.cd-play:active{transform:translateY(4px);box-shadow:0 2px 0 #d9507a}
.cd-game{display:flex;flex-direction:column}
.cd-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 14px 6px}
.cd-head button{width:42px;height:42px;border-radius:14px;background:#fff;color:#ff6f98;display:grid;place-items:center;box-shadow:0 3px 0 #f3bccd;flex:none}
.cd-head button svg{width:22px;height:22px;display:block}
.cd-score{flex:1;text-align:center;line-height:1.1}
.cd-score b{display:block;font-size:28px;font-weight:900;color:#ff6f98}
.cd-score em{font-style:normal}.cd-score small{font-size:12.5px;font-weight:800;color:#c4607f}
.cd-next{width:54px;height:42px;border-radius:14px;background:#fff;box-shadow:0 3px 0 #f3bccd;display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none}
.cd-next small{font-size:10px;font-weight:800;color:#c4607f;line-height:1}
.cd-next span{font-size:20px;line-height:1.1}
.cd-tiers{display:flex;align-items:center;justify-content:center;gap:1px;margin:2px 12px 8px;padding:6px 8px;border-radius:14px;background:rgba(255,255,255,.7);box-shadow:0 2px 0 #f3bccd}
.cd-tiers b{font-size:19px;line-height:1;opacity:.28;filter:grayscale(.6);transition:opacity .3s,filter .3s}.cd-tiers b.on{opacity:1;filter:none}
.cd-tiers i{font-style:normal;font-size:11px;font-weight:900;color:#e7a3b8}
.cd-box{flex:1;position:relative;margin:0 12px 24px;border-radius:18px;background:rgba(255,255,255,.55);box-shadow:inset 0 0 0 3px rgba(255,255,255,.95),0 6px 16px rgba(217,80,122,.12);overflow:hidden;touch-action:none}
.cd-box canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.cd-over{position:absolute;inset:0;z-index:30;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(255,242,247,.84);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:cd-in .3s}
@keyframes cd-in{from{opacity:0}}
.cd-over p{margin:0;font-size:40px;font-weight:900;color:#ff6f98;text-shadow:0 4px 0 #f3bccd;animation:cd-pop .5s cubic-bezier(.3,1.6,.5,1)}
@keyframes cd-pop{from{transform:scale(.4)}}
.cd-over span{margin:12px 0 4px;font-size:30px;font-weight:900;color:#7a3b52}
.cd-over small{margin-bottom:36px;font-size:15px;font-weight:800;color:#c4607f}
.cd-over .cd-play{position:static}
.cd-over .cd-ghost{margin-top:14px;background:none;color:#c4607f;font-size:17px;font-weight:800;padding:10px 20px}
</style>`);

/* ── icon ── */
const baseIcon=appIcon;appIcon=function(id){return id===ID?`<span class="app-icon native-image cd-icon"><b>🎂</b></span>`:baseIcon.apply(this,arguments);};
function installIcon(){const f=LAUNCH_FOLDERS.find(x=>x.id==='favorites');if(f&&!f.apps.includes(ID))f.apps.push(ID);
 const g=LIBRARY_GROUPS['최근 추가된 항목'];if(g&&!g.includes(ID))g.unshift(ID);const e=LIBRARY_GROUPS['엔터테인먼트'];if(e&&!e.includes(ID))e.push(ID);}
if(cd.installed)installIcon();

/* ── App Store (same flow as 버블 소트) ── */
const row=()=>`<div class="store-row">${B('store-detail',appIcon(ID),`data-id="${ID}"`)}<span><strong>${NAME}</strong><small>디저트 퍼즐 · 게임</small></span>${cd.installed?B('app','열기',`class="open-pill" data-id="${ID}"`):B('cd-get','받기',`class="open-pill" aria-label="${NAME} 받기"`)}</div>`;
{const base=storeResults;storeResults=function(q=''){const out=base.apply(this,arguments);const k=String(q).toLowerCase().trim();if(k&&!'케이크 드롭 케이크드롭 cake drop 디저트 퍼즐 게임 합치기'.includes(k))return out;return row()+out;};}
{const base=extraActions['store-detail'];extraActions['store-detail']=id=>{if(id!==ID)return base(id);
 sheet(`<div class="store-detail">${appIcon(ID)}<h2>${NAME}</h2><p>퍼즐 · 게임</p>${cd.installed?B('app','열기',`class="open-pill" data-id="${ID}"`):B('cd-get','받기','class="open-pill"')}<p>평가 및 리뷰　4.9 ★★★★★</p></div>`);};}
{const base=appstore;appstore=function(){const r=base.apply(this,arguments);if(typeof detailStoreTab==='string'&&detailStoreTab==='games'){const box=S.querySelector('.detail-store-content>div:last-child');
 if(box&&!box.querySelector(`[data-id="${ID}"]`)){const rows=box.querySelectorAll('.store-row'),last=rows[rows.length-1];(last?last:box).insertAdjacentHTML(last?'afterend':'beforeend',row());}}return r;};extraRoutes.appstore=appstore;extraActions.appstore=appstore;}
extraActions['cd-get']=()=>S3AppleSign('설치',()=>{closeOverlay();download();});
function download(){appstore();const ring='<span class="cp-dl"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="cp-dl-bg"/><circle cx="18" cy="18" r="15" class="cp-dl-fg"/><rect x="13.5" y="13.5" width="9" height="9" rx="1.5" class="cp-dl-stop"/></svg></span>';
 const put=()=>S.querySelectorAll('[data-a="cd-get"]').forEach(b=>{b.outerHTML=ring.replace('cp-dl"','cp-dl cd-dl"');});put();
 const t0=Date.now(),dur=3400;const tick=()=>{if(cd.installed)return;if(current==='appstore'&&!S.querySelector('.cd-dl'))put();const p=Math.min(1,Math.max(0,(Date.now()-t0-600)/(dur-600)));
  S.querySelectorAll('.cd-dl').forEach(el=>{el.classList.toggle('wait',Date.now()-t0<600);el.style.setProperty('--p',p);});
  if(p<1)return requestAnimationFrame(tick);cd.installed=true;store();installIcon();if(typeof buildLauncher==='function')buildLauncher();if(current==='appstore')appstore();};requestAnimationFrame(tick);}

/* ── game ── */
const rnd=()=>Math.floor(Math.random()*SPAWN);
let W=340,H=520,K=1,bodies=[],aimX=170,cur=0,next=1,score=0,canDrop=0,overAt=0,over=false,raf=0,last=0,ctx=null,cv=null,dpr=1,dirty=false,pops=[],top=0;
const LINE=()=>Math.round(H*.16);
const rad=t=>RAD[t]*K;
const toSave=()=>{cd.game=over?null:{b:bodies.map(o=>[+(o.x/K).toFixed(1),+(o.y/K).toFixed(1),o.t]),score,cur,next,top};store();};
function newGame(){bodies=[];score=0;cur=rnd();next=rnd();over=false;overAt=0;pops=[];top=Math.max(cur,next);cd.game=null;store();}
function load(){const g=cd.game;bodies=[];if(!g){newGame();return;}score=g.score;cur=Math.min(SPAWN-1,g.cur);next=Math.min(SPAWN-1,g.next);over=false;overAt=0;pops=[];
 for(const [x,y,t] of g.b)if(t>=0&&t<=MAXT)bodies.push({x:x*K,y:y*K,vx:0,vy:0,a:0,w:0,t,r:rad(t),born:0});top=Math.max(Number(g.top)||0,cur,next,...bodies.map(o=>o.t));}
function drop(){if(over||performance.now()<canDrop)return;const r=rad(cur);const x=Math.max(r,Math.min(W-r,aimX));
 bodies.push({x,y:r+4,vx:0,vy:0,a:0,w:0,t:cur,r,born:performance.now()});cur=next;next=rnd();top=Math.max(top,next);canDrop=performance.now()+520;dirty=true;head();}


const MU=.35,EN=.22;
function step(dt){const g=1500*K,mOf=o=>o.r*o.r;
 for(const o of bodies){o.vy+=g*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.w*dt;o.w*=.9985;}
 for(let it=0;it<6;it++){const imp=it===0;
  for(let i=0;i<bodies.length;i++){const a=bodies[i];if(a.gone)continue;
   for(let j=i+1;j<bodies.length;j++){const b=bodies[j];if(b.gone)continue;const dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy,rr=a.r+b.r;if(d2>=rr*rr)continue;
    const d=Math.sqrt(d2)||.01;
    if(a.t===b.t){a.gone=b.gone=true;const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
     if(a.t===MAXT){score+=PTS[MAXT]*2;pops.push({x:mx,y:my,t:MAXT,at:performance.now(),big:1});}
     else{const t=a.t+1;bodies.push({x:mx,y:my,vx:(a.vx+b.vx)/2,vy:Math.min(a.vy,b.vy)/2,a:(a.a+b.a)/2,w:(a.w+b.w)/2,t,r:rad(t),born:0});score+=PTS[t];top=Math.max(top,t);pops.push({x:mx,y:my,t,at:performance.now()});}
     dirty=true;break;}
    const nx=dx/d,ny=dy/d,ov=rr-d,ma=mOf(a),mb=mOf(b),s2=ma+mb;
    a.x-=nx*ov*mb/s2;a.y-=ny*ov*mb/s2;b.x+=nx*ov*ma/s2;b.y+=ny*ov*ma/s2;
    if(!imp)continue;
    const inv=1/ma+1/mb,rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;let jn=0;
    if(rv<0){jn=-(1+EN)*rv/inv;a.vx-=jn*nx/ma;a.vy-=jn*ny/ma;b.vx+=jn*nx/mb;b.vy+=jn*ny/mb;}
    /* friction along the contact: turns the relative slide into spin */
    const tx=-ny,ty=nx,vt=(b.vx-a.vx)*tx+(b.vy-a.vy)*ty-b.w*b.r-a.w*a.r,lim=MU*Math.max(jn,ov*60/inv);
    let jt=-vt/(3*inv);if(jt>lim)jt=lim;else if(jt<-lim)jt=-lim;
    a.vx-=jt*tx/ma;a.vy-=jt*ty/ma;b.vx+=jt*tx/mb;b.vy+=jt*ty/mb;a.w-=2*jt/(ma*a.r);b.w-=2*jt/(mb*b.r);}}
  if(bodies.some(o=>o.gone))bodies=bodies.filter(o=>!o.gone);
  for(const o of bodies){const m=mOf(o);
   if(o.x<o.r){o.x=o.r;if(imp&&o.vx<0)o.vx*=-.3;}if(o.x>W-o.r){o.x=W-o.r;if(imp&&o.vx>0)o.vx*=-.3;}
   if(o.y>H-o.r){o.y=H-o.r;if(imp){let jn=0;if(o.vy>0){jn=(1+EN*.6)*o.vy*m;o.vy*=-EN*.6;}
     /* floor: bottom point speed vx − w·r goes to zero (rolling), light rolling resistance */
     const vt=o.vx-o.w*o.r,lim=MU*Math.max(jn,m*g*dt);let jt=-vt*m/3;if(jt>lim)jt=lim;else if(jt<-lim)jt=-lim;
     o.vx+=jt/m;o.w-=2*jt/(m*o.r);o.vx*=.999;o.w*=.999;}}}}
 /* over the line: a piece that has settled (not one just dropped) staying above it for 2 s */
 const now=performance.now(),high=bodies.some(o=>now-o.born>1400&&o.y-o.r<LINE()&&Math.abs(o.vy)<60*K);
 if(high){if(!overAt)overAt=now;else if(now-overAt>2000)end();}else overAt=0;}
 
function drawBody(o,alpha=1){ctx.save();ctx.globalAlpha=alpha;ctx.translate(o.x,o.y);if(o.a)ctx.rotate(o.a);
 ctx.font=`${Math.round(o.r*1.92)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(T[o.t],0,o.r*.08);ctx.restore();}
function draw(){const now=performance.now();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
 const warn=!!overAt;ctx.setLineDash([7*K,6*K]);ctx.lineWidth=2;ctx.strokeStyle=warn&&Math.floor(now/250)%2?'#ff4d6d':'rgba(255,111,152,.45)';ctx.beginPath();ctx.moveTo(8,LINE());ctx.lineTo(W-8,LINE());ctx.stroke();ctx.setLineDash([]);
 if(!over){const r=rad(cur),x=Math.max(r,Math.min(W-r,aimX));ctx.strokeStyle='rgba(255,111,152,.22)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,r*2+6);ctx.lineTo(x,H);ctx.stroke();
  drawBody({x,y:r+4,r,t:cur},now<canDrop?.35:1);}
 for(const o of bodies)drawBody(o);
 pops=pops.filter(p=>now-p.at<450);for(const p of pops){const k=(now-p.at)/450;ctx.globalAlpha=1-k;ctx.beginPath();ctx.arc(p.x,p.y,rad(p.t)*(1+k*(p.big?1.2:.5)),0,Math.PI*2);ctx.strokeStyle=p.big?'#f2a23a':'#ff8fb0';ctx.lineWidth=4*K*(1-k);ctx.stroke();ctx.globalAlpha=1;}}
let saveAt=0;
function loop(t){if(current!==ID||!S.contains(cv)){raf=0;toSave();return;}
 const dt=Math.min(.033,Math.max(0,(t-(last||t))/1000));last=t;const n=3;for(let i=0;i<n;i++)step(dt/n);draw();
 if(dirty){dirty=false;head();if(t-saveAt>1500){saveAt=t;toSave();}}
 raf=requestAnimationFrame(loop);}
function head(){const s=S.querySelector('.cd-score b'),b=S.querySelector('.cd-score em'),nx=S.querySelector('.cd-next span');if(score>cd.best){cd.best=score;store();}
 if(s)s.textContent=score;if(b)b.textContent=cd.best;if(nx)nx.textContent=T[next];S.querySelectorAll('.cd-tiers b').forEach(el=>el.classList.toggle('on',Number(el.dataset.t)<=top));}
function end(){if(over)return;over=true;overAt=0;if(score>cd.best)cd.best=score;cd.game=null;store();
 S.querySelector('.cd-game')?.insertAdjacentHTML('beforeend',`<div class="cd-over"><p>게임 오버</p><span>${score}</span><small><span>최고 점수</span> ${cd.best}</small>${B('cd-again','다시 하기','class="cd-play"')}${B('cd-home','처음으로','class="cd-ghost"')}</div>`);}

/* ── screens ── */
const floats=[['10%','14%',34,0],['80%','10%',28,1],['14%','62%',30,3],['82%','58%',38,8],['48%','84%',26,4],['64%','32%',22,2]];
function title(){current=ID;if(raf){cancelAnimationFrame(raf);raf=0;}
 render(`<div class="app-page cd-page cd-title"><div class="cd-float" aria-hidden="true">${floats.map(([l,t,s,k],i)=>`<i style="left:${l};top:${t};font-size:${s}px;animation-delay:${-i*.9}s">${T[k]}</i>`).join('')}</div>
 <div class="cd-logo"><span>🎂</span><b>CAKE</b><b>DROP</b></div><p class="cd-tbest"><span>최고 점수</span> ${cd.best}</p>${B('cd-play',cd.game?'이어 하기':'플레이','class="cd-play"')}</div>`,'white');}
function game(fresh){current=ID;if(raf){cancelAnimationFrame(raf);raf=0;}
 render(`<div class="app-page cd-page cd-game"><header class="cd-head">${B('cd-home','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m4 11 8-7 8 7M6.5 9.5V20h11V9.5"/></svg>','aria-label="처음으로"')}
 <span class="cd-score"><b>0</b><small><span>최고 점수</span> <em>${cd.best}</em></small></span><span class="cd-next"><small>다음</small><span></span></span></header><div class="cd-tiers" aria-hidden="true">${T.map((e,i)=>`${i?'<i>›</i>':''}<b data-t="${i}">${e}</b>`).join('')}</div><div class="cd-box"><canvas></canvas></div></div>`,'white');
 const box=S.querySelector('.cd-box');cv=box.querySelector('canvas');const rc=box.getBoundingClientRect();W=Math.max(200,rc.width);H=Math.max(300,rc.height);K=W/340;dpr=Math.min(2,window.devicePixelRatio||1);
 cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx=cv.getContext('2d');aimX=W/2;
 if(fresh)newGame();else load();head();
 const xOf=e=>{const r=cv.getBoundingClientRect();return (e.clientX-r.left)*(W/r.width);};
 let down=false;
 box.addEventListener('pointerdown',e=>{down=true;aimX=xOf(e);try{box.setPointerCapture(e.pointerId);}catch{}});
 box.addEventListener('pointermove',e=>{aimX=xOf(e);});
 box.addEventListener('pointerup',e=>{if(!down)return;down=false;aimX=xOf(e);drop();});
 box.addEventListener('pointercancel',()=>{down=false;});
 last=0;raf=requestAnimationFrame(loop);}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&current===ID&&!over)toSave();});
Object.assign(extraActions,{[ID]:title,
 'cd-play':()=>game(!cd.game),
 'cd-again':()=>game(true),
 'cd-home':()=>{if(!over)toSave();title();}});
extraRoutes[ID]=title;
})();
