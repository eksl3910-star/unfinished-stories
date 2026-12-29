

const FLOOD_KEY='unfinished-flood-v1';
let flood={startedAt:0,seen:{}};
try{const s=JSON.parse(localStorage.getItem(FLOOD_KEY)||'null');if(s&&typeof s==='object')flood={...flood,...s};}catch{}
function floodSave(){try{localStorage.setItem(FLOOD_KEY,JSON.stringify(flood));}catch{}}
function setStoryStage(n){state.storyStage=Math.max(Number(state.storyStage)||0,n);save();floodTick();}
function floodElapsed(){return flood.startedAt?Math.max(0,(Date.now()-flood.startedAt)/1000):0;}
const sat=(max,tau,t)=>Math.floor(max*(1-Math.exp(-t/tau)));
function floodCounts(){const t=Math.max(0,floodElapsed()-45),ramp=Math.min(1,(t/300)**1.6);const c=(max,tau)=>Math.floor(max*(1-Math.exp(-t/tau))*ramp);return {xFollow:c(1840,420),xDm:c(64,480),igFollow:c(3120,400),igDm:c(212,520)};}

function floodRand(i,salt=0){let h=(i+1)*2654435761+salt*97;h^=h>>>13;h=Math.imul(h,1274126177);return ((h^(h>>>16))>>>0)/4294967296;}
const FLOOD_PREFIX=['user','tws_','x','sy_love','ttt','ddd','juju','dk','yu_','zzz','42_','qwe','mm','nana_','b','h0'];
function floodHandle(i,salt){const r=floodRand(i,salt);return FLOOD_PREFIX[Math.floor(r*FLOOD_PREFIX.length)]+String(Math.floor(floodRand(i,salt+5)*99999999)).padStart(5,'0').slice(0,4+Math.floor(r*5));}
const FLOOD_X_DM=["대사 3620","대사 3621","대사 3622","대사 3623","대사 3624","대사 3533","대사 3625","대사 3626","대사 3627","대사 3364","대사 3365","대사 3628","대사 3629","대사 3630","대사 3631","대사 3632","대사 3633","대사 3373","대사 3634","대사 3635","대사 3636","대사 3637","대사 3638","대사 3639","대사 3640","대사 3641","대사 3642","대사 3643","대사 3644","대사 3645","대사 3646","대사 3379","대사 3647","대사 3648","대사 3649","대사 3650","대사 3651","대사 3652","대사 3410","대사 3653","대사 3654","대사 3655","대사 3656","대사 3657","대사 3658","대사 3659","대사 3660","대사 3661","대사 3662","대사 3663"];
const FLOOD_IG_DM=["대사 3391","대사 3664","대사 3665","대사 3396","대사 3397","대사 3666","대사 3398","대사 3667","대사 3668","대사 3055","대사 3400","대사 3669","대사 3670","대사 3671","대사 3672","대사 3402","대사 3673","대사 3674","대사 3675","대사 3406","대사 3407","대사 3676","대사 3677","대사 3678","대사 3408","대사 3679","대사 3680","대사 3418","대사 3681","대사 3419","대사 3411","대사 3412","대사 3682","대사 3413","대사 3414","대사 3683","대사 3684","대사 3685","대사 3686","대사 3687","대사 3688","대사 3689","대사 3690","대사 3691","대사 3692","대사 3693","대사 3694","대사 3695","대사 3696","대사 3697"];

function floodPick(pool,i,salt){const n=pool.length,step=[7,11,13,17,19,23,29,31].find(p=>n%p)||1,off=Math.floor(floodRand(salt,salt)*n),lap=Math.floor(i/n);return pool[(i*step+off+lap*3)%n];}
function floodSeedDms(){const c=floodCounts(),shown=Math.min(c.xDm,40);for(let i=0;i<shown;i++){const id='fx'+i;if(X_DMS.some(d=>d.id===id))continue;const h=floodHandle(i,1);X_ACCOUNTS['fxa'+i]={name:h,handle:h,tone:'#cfd9de'};X_DMS.unshift({id,stage:2,by:'fxa'+i,ago:'방금',request:true,lines:[['time','오늘'],['them',floodPick(FLOOD_X_DM,i,2)]]});}}

X_NOTIFICATIONS.unshift({stage:2,kind:'follow',ago:'방금',get id(){return 'fxf'+Math.floor(privFollowers('x')/25);},get name(){return floodHandle(privFollowers('x'),3);},get count(){return Math.max(0,privFollowers('x')-1);}});

function floodGrowth(createdAt,now=Date.now()){const t=Math.max(0,(now-createdAt)/1000),hot=!!flood.startedAt||(xs.viral||[]).includes(createdAt),cap=hot?(createdAt>=flood.startedAt?260000:90000):48;const views=Math.floor(cap*(1-Math.exp(-t/(hot?220:400)))+(hot?Math.min(t,8)*7:0));const r=x=>Math.floor(views*x);return {views,likes:r(hot?.072:.12),reposts:r(.011),replies:r(.0042),comments:r(.006)};}
function floodPostTime(id){const n=Number(String(id).replace(/\D/g,''));return n>1e12?n:Date.now();}
const floodBaseXStats=xStats;xStats=function(p){if(p.by==='me'&&String(p.id).startsWith('me')){const g=privGrowth('x',floodPostTime(p.id)),liked=xs.likes.includes(p.id),rt=xs.reposts.includes(p.id);return {reply:g.replies+(xs.replies[p.id]||[]).length,repost:g.reposts+(rt?1:0),like:g.likes+(liked?1:0),views:xCount(Math.max(1,g.views))};}return floodBaseXStats(p);};
const floodBaseIgPosts=igAllPosts;igAllPosts=function(){return floodBaseIgPosts().map(p=>{if(p.author!=='me'||!String(p.id).startsWith('local-'))return p;const g=(p.acct||'A')==='B'?igBGrowth(floodPostTime(p.id)):privGrowth('ig',floodPostTime(p.id));return {...p,likes:g.likes,comments:g.comments};});};

function floodIgRequests(){const n=floodCounts().igDm;return Array.from({length:Math.min(n,60)},(_,i)=>({h:floodHandle(i,7),t:floodPick(FLOOD_IG_DM,i,8)})).reverse();}
extraActions['ig-message-requests']=()=>{const list=ig.acct==='B'?[]:floodIgRequests();igOverlay(`<header><h2>메시지 요청</h2></header>${list.length?`<div class="flood-req-list">${list.map(r=>`<div class="ig-account-row flood-req">${igAvatar('unknown')}<span><strong>${esc(r.h)}</strong><small>${esc(r.t)}</small></span></div>`).join('')}</div>`:'<p class="ig-empty">메시지 요청 없음</p>'}`);};
const floodBaseIgActivity=igActivity;igActivity=function(){floodBaseIgActivity();if(ig.acct==='B')return;const pv=privOn('ig'),n=pv?Math.min(floodCounts().igFollow,flood.priv.ig.a0):floodCounts().igFollow,pvMin=pv?Math.max(1,Math.floor((Date.now()-(flood.priv.ig.since||Date.now()))/60000)):0;if(!n)return;const box=S.querySelector('.ig-main-scroll');if(!box)return;const rows=Array.from({length:Math.min(n,8)},(_,i)=>{const h=floodHandle(n-i,9);return `<div class="ig-account-row flood-follow">${igAvatar('unknown')}<span><strong>${esc(h)}</strong>${i===0&&n>1?`님 외 ${(n-1).toLocaleString('ko-KR')}명이`:'님이'} 대사 3698 <small>${pv?(pvMin+i<60?pvMin+i+'분':Math.floor((pvMin+i)/60)+'시간'):(i<3?'방금':i+'분')}</small></span></div>`;}).join('');box.insertAdjacentHTML('afterbegin',`<h2 class="ig-section-title">팔로우</h2>${rows}`);};
extraActions['ig-activity']=igActivity;

let floodQueue=[],floodShowing=0,floodTimer=0,floodLast={xFollow:0,xDm:0,igFollow:0,igDm:0};

const floodSounds={};let floodSoundAt=0;

const FLOOD_SOUND_FILES={x:'x.m4a',weverse:'x.m4a',instagram:'instagram.m4a','instagram-dm':'instagram-dm.m4a',kakao:'kakao.mp3',messages:'messages.m4a','messages-short':'messages-short.m4a'};let floodMsgSoundAt=0;
function floodSound(app,kind){if(floodMuted(app)||(typeof prefs!=='undefined'&&prefs['cc-silent']===true))return;const now=Date.now(),personal=app==='kakao'||app==='messages';if(!personal&&now-floodSoundAt<900)return;floodSoundAt=now;let key=app==='instagram'&&kind==='dm'?'instagram-dm':app;if(app==='messages'){key=now-floodMsgSoundAt<5000?'messages-short':'messages';floodMsgSoundAt=now;}const file=FLOOD_SOUND_FILES[key];if(!file)return;const a=floodAudio(key);if(!a)return;try{a.muted=false;a.currentTime=0;a.play().catch(()=>{});}catch{}}
function floodAudio(key){const file=FLOOD_SOUND_FILES[key];if(!file)return null;let a=floodSounds[key];if(!a){a=floodSounds[key]=new Audio('assets/sounds/'+file);a.preload='auto';}return a;}


{const primed=new Set(),keys=Object.keys(FLOOD_SOUND_FILES);
 const prime=()=>{for(const k of keys){if(primed.has(k))continue;const a=floodAudio(k);if(!a)continue;try{a.muted=true;const p=a.play();primed.add(k);
   const stop=()=>{try{if(a.muted){a.pause();a.currentTime=0;a.muted=false;}}catch{}};if(p&&p.then)p.then(stop,()=>{primed.delete(k);a.muted=false;});else stop();}catch{a.muted=false;}}
  if(primed.size>=keys.length)for(const t of ['touchend','pointerdown','click','keydown'])removeEventListener(t,prime,true);};
 for(const t of ['touchend','pointerdown','click','keydown'])addEventListener(t,prime,true);}
function floodBanner(app,title,text,kind){if(floodMuted(app))return;floodSound(app,kind);const host=$('.glass');if(!host)return;let el=$('#flood-banner');if(!el){el=document.createElement('button');el.id='flood-banner';el.type='button';el.addEventListener('click',()=>{el.classList.remove('in');const a=el.dataset.app;if(!deviceUnlocked){pendingApp=a;passcode();}else showApp(a);});host.append(el);}
 el.dataset.app=app;floodPersonalUntil=app==='kakao'||app==='messages'?Date.now()+3200:floodPersonalUntil;el.innerHTML=`${appIcon(app)}<span class="flood-copy"><b>${esc(title)}</b><small>지금</small><span>${esc(text)}</span></span>`;el.classList.remove('in');void el.offsetWidth;el.classList.add('in');clearTimeout(floodShowing);floodShowing=setTimeout(()=>el.classList.remove('in'),2600);}

function floodDndOn(){return typeof prefs!=='undefined'&&(prefs['cc-focus']===true||prefs['setting-focus-0']===true);}
function floodMuted(app){return floodDndOn()&&(app==='x'||app==='instagram');}

function floodDnd(){return false;}
let floodPersonalUntil=0;
function floodPump(){floodTimer=0;if(!floodQueue.length)return;if(floodDndOn())floodQueue=floodQueue.filter(q=>!floodMuted(q.app));if(!floodQueue.length)return;const hold=floodPersonalUntil-Date.now();if(hold>0){floodTimer=setTimeout(floodPump,hold);return;}const curApp=typeof uiAppKey==='function'?uiAppKey():'';const pi=floodQueue.findIndex(q=>q.pri);let item=pi>=0?floodQueue.splice(pi,1)[0]:floodQueue.shift();if(item){const same=q=>q.app===item.app&&q.kind===item.kind,extra=floodQueue.filter(same).length,group=extra>3&&item.kind!=='dm',tail={follow:item.app==='x'?'회원님을 팔로우했습니다':'대사 3698',like:item.app==='x'?'대사 3699':'회원님의 게시물을 좋아합니다.',repost:'대사 3700',request:item.app==='x'?'팔로우를 요청했습니다':'대사 3701'}[item.kind];floodBanner(item.app,item.title,group?`${item.text.split('님')[0]}님 외 ${extra}명이 ${tail}`:item.text,item.kind);if(group)floodQueue=floodQueue.filter(q=>!same(q));}
 floodQueue=[...floodQueue.filter(q=>q.pri),...floodQueue.filter(q=>!q.pri).slice(-30)];if(floodQueue.length)floodTimer=setTimeout(floodPump,700+Math.random()*900);}
function floodEnqueue(c){const add=(app,kind,from,to,make)=>{for(let i=from;i<to&&i<from+6;i++)floodQueue.push({app,kind,...make(i)});};
 add('x','follow',floodLast.xFollow,c.xFollow,i=>({title:'X',text:privOn('x')?`@${floodHandle(i,3)}대사 3702`:`@${floodHandle(i,3)}대사 3703`,kind:privOn('x')?'request':'follow'}));
 add('x','dm',floodLast.xDm,c.xDm,i=>({title:floodHandle(i,1),text:floodPick(FLOOD_X_DM,i,2)}));
 add('instagram','follow',floodLast.igFollow,c.igFollow,i=>({title:'Instagram',text:privOn('ig')?`${floodHandle(i,9)}대사 3704`:`${floodHandle(i,9)}대사 3705`,kind:privOn('ig')?'request':'follow'}));
 add('instagram','dm',floodLast.igDm,c.igDm,i=>({title:floodHandle(i,7),text:floodPick(FLOOD_IG_DM,i,8)}));
 floodQueue.sort(()=>Math.random()-.5);if(!floodTimer&&floodQueue.length)floodTimer=setTimeout(floodPump,350);}

function floodBadges(){const c=floodCounts(),xUnread=xLive(X_NOTIFICATIONS).filter(n=>!xs.readNoti.includes(n.id)).length+xLive(X_DMS).filter(d=>!d.read&&!xs.readDm.includes(d.id)).length,igUnread=Math.min(99,Math.max(0,c.igDm-(flood.seen.igDm||0))+Math.max(0,Math.floor((privOn('ig')?Math.min(c.igFollow,flood.priv.ig.a0):c.igFollow)/40)-(flood.seen.igFollow||0)));
 const set=(sel,n)=>document.querySelectorAll(sel).forEach(icon=>{let b=icon.querySelector(':scope>.flood-badge');if(!n){b?.remove();return;}if(!b){b=document.createElement('span');b.className='flood-badge';icon.append(b);}b.textContent=n>99?'99+':String(n);});
 set('[data-a="app"][data-id="x"]',xUnread);set('[data-a="app"][data-id="instagram"]',igUnread);
 document.querySelectorAll('[data-a="launcher-folder"][data-id="messages"]').forEach(f=>{let b=f.querySelector('.flood-badge');const total=xUnread+igUnread;if(!total){b?.remove();return;}if(!b){b=document.createElement('span');b.className='flood-badge folder';f.append(b);}b.textContent=total>99?'99+':String(total);});}

function floodReactTotals(){let xl=0,xr=0,il=0;for(const p of xs.mine){const st=xStats({...p,by:'me'});xl+=st.like;xr+=st.repost;}for(const p of igAllPosts())if(p.author==='me'&&String(p.id).startsWith('local-'))il+=p.likes;return {xl,xr,il};}
let floodReact=null;
function floodReactions(){const t=floodReactTotals();if(!floodReact){floodReact=t;return;}const q=(app,kind,from,to,make)=>{for(let i=from;i<to&&i<from+3;i++)floodQueue.push({app,kind,...make(i)});};
 q('x','like',floodReact.xl,t.xl,i=>({title:'X',text:`@${floodHandle(i,11)}대사 3706`}));
 q('x','repost',floodReact.xr,t.xr,i=>({title:'X',text:`@${floodHandle(i,12)}대사 3707`}));
 q('instagram','like',floodReact.il,t.il,i=>({title:'Instagram',text:`${floodHandle(i,13)}대사 3708`}));
 if(t.xl>floodReact.xl||t.xr>floodReact.xr||t.il>floodReact.il){floodReact=t;if(!floodTimer&&floodQueue.length)floodTimer=setTimeout(floodPump,350);}}
function floodMyPostNotis(){for(const p of xs.mine){for(const kind of ['like','repost']){const key='fr-'+kind+'-'+p.id;if(X_NOTIFICATIONS.some(n=>n.key===key))continue;const salt=kind==='like'?11:12;X_NOTIFICATIONS.unshift({key,kind,stage:0,ago:'방금',quote:p.text,get id(){const st=xStats({...p,by:'me'}),n=kind==='like'?st.like:st.repost;return n?key+'-'+Math.floor(Math.log2(n+1)):key+'-0';},get by(){const st=xStats({...p,by:'me'}),n=kind==='like'?st.like:st.repost;const id='frx'+kind;X_ACCOUNTS[id]={name:floodHandle(n,salt),handle:floodHandle(n,salt),tone:'#8899a6'};return id;},get text(){const st=xStats({...p,by:'me'}),n=kind==='like'?st.like:st.repost;return (n>1?`님 외 ${(n-1).toLocaleString('ko-KR')}명이 `:'님이 ')+(kind==='like'?'대사 3699':'대사 3700');}});}}}

const floodBaseLive=xLive;xLive=function(list){return floodBaseLive(list).filter(n=>{if(!n.key)return true;const p=xs.mine.find(m=>n.key.endsWith(m.id));if(!p)return false;const st=xStats({...p,by:'me'});return (n.kind==='like'?st.like:st.repost)>0;});};
function floodFollowers(){return {x:41+privFollowers('x'),ig:128+privFollowers('ig')};}
xMyFollowers=()=>floodFollowers().x.toLocaleString('ko-KR');

function floodNumbers(id){const p=xFind(id);if(!p)return;const st=xStats(p),put=(sel,v)=>S.querySelectorAll(sel).forEach(b=>{let sp=b.querySelector('span');if(!v){sp?.remove();return;}if(!sp){sp=document.createElement('span');b.append(sp);}sp.textContent=xCount(v);});put(`[data-a="x-reply"][data-id="${id}"]:not(.x-reply-bar)`,st.reply);put(`[data-a="x-repost"][data-id="${id}"]`,st.repost);put(`[data-a="x-like"][data-id="${id}"]`,st.like);S.querySelectorAll(`[data-a="x-like"][data-id="${id}"]`).forEach(b=>{const v=b.closest('.x-actions')?.querySelector('.x-views>span');if(v)v.textContent=st.views;});if(xPostId===id){const b=S.querySelector('.x-detail-time b');if(b)b.textContent=st.views;}}
function floodPaint(){if(current==='x'){xs.mine.forEach(p=>floodNumbers(p.id));const req=S.querySelector('.x-dm-scroll')?null:S.querySelector('#x-dm-list');if(req&&xTab==='chat'){const before=req.children.length;floodSeedDms();if(xLive(X_DMS).length!==before)req.innerHTML=xDmRows();}}
 if(uiAppKey?.()==='instagram'){igAllPosts().filter(p=>p.author==='me').forEach(p=>S.querySelectorAll(`[data-ig-like-count="${p.id}"]`).forEach(el=>{el.textContent=igCount(p.likes+Number(ig.liked.includes(p.id)));}));const reqBtn=S.querySelector('[data-a="ig-message-requests"]');const n=typeof igReqList==='function'?igReqList().length:floodCounts().igDm;if(reqBtn){const base=reqBtn.textContent.replace(/\s*[\d+]+$/,'');reqBtn.textContent=base+(n?' '+(n>99?'99+':n):'');}if(reqBtn&&ig.acct!=='B'){flood.seen.igDm=floodCounts().igDm;floodSave();}if(current&&S.querySelector('.ig-section-title')&&S.innerHTML.includes('flood-follow')){flood.seen.igFollow=Math.floor(floodCounts().igFollow/40);floodSave();}}}
function floodTick(){floodMyPostNotis();floodReactions();floodFollowerPaint();if(xStage()>=3&&!flood.startedAt&&xPosts().some(p=>p.id==='X-P004')){flood.startedAt=Date.now();floodSave();}if(!flood.startedAt)return floodPaintOnly();const c=floodCounts();floodSeedDms();if(c.xFollow>floodLast.xFollow||c.xDm>floodLast.xDm||c.igFollow>floodLast.igFollow||c.igDm>floodLast.igDm){if(floodElapsed()<900)floodEnqueue(c);floodLast=c;}floodBadges();floodPaint();}
function floodFollowerPaint(){const f=floodFollowers();S.querySelectorAll('[data-x-followers]').forEach(el=>el.textContent=f.x.toLocaleString('ko-KR'));S.querySelectorAll('[data-a="ig-followers"][data-id="me"]>b').forEach(el=>el.textContent=f.ig.toLocaleString('ko-KR'));}
function floodPaintOnly(){if(current==='x')xs.mine.forEach(p=>floodNumbers(p.id));if(uiAppKey?.()==='instagram')igAllPosts().filter(p=>p.author==='me').forEach(p=>S.querySelectorAll(`[data-ig-like-count="${p.id}"]`).forEach(el=>{el.textContent=igCount(p.likes+Number(ig.liked.includes(p.id)));}));}

if(flood.startedAt){floodLast=floodCounts();floodSeedDms();}
setInterval(floodTick,1200);



flood.priv=flood.priv||{};
for(const k of ['ig','x'])flood.priv[k]={on:false,a0:0,fixed:0,acc:[],dec:[],decTotal:0,reacted:0,...(flood.priv[k]||{})};
function privArrivals(k){if(!flood.startedAt)return 0;const c=floodCounts();return k==='x'?c.xFollow:c.igFollow;}
function privOn(k){return !!flood.priv[k].on;}
function privFollowers(k){const p=flood.priv[k];return p.on?p.fixed+p.acc.length:Math.max(0,privArrivals(k)-p.decTotal);}
function privPending(k){const p=flood.priv[k];if(!p.on)return [];const out=[];for(let i=privArrivals(k)-1;i>=p.a0&&out.length<80;i--)if(!p.acc.includes(i)&&!p.dec.includes(i))out.push(i);return out;}
function privHandle(k,i){return floodHandle(i,k==='x'?3:9);}
function privSet(k,on){const p=flood.priv[k];if(p.on===on)return;if(on){p.fixed=privFollowers(k);p.on=true;p.a0=privArrivals(k);p.since=Date.now();p.sinceAbs=typeof stAbs==='function'?stAbs():0;p.dm0=floodCounts()[k==='x'?'xDm':'igDm'];p.acc=[];p.dec=[];if(flood.startedAt&&!p.reacted){p.reacted=Date.now();privReact(k);}}else{p.on=false;p.acc=[];p.dec=[];delete p.since;delete p.sinceAbs;delete p.dm0;}floodSave();floodFollowerPaint();}


for(const k of ['ig','x']){const p=flood.priv[k];if(p.on&&!p.since){p.since=Date.now();p.sinceAbs=typeof stAbs==='function'?stAbs():0;p.dm0=floodCounts()[k==='x'?'xDm':'igDm'];floodSave();}}
function privGrowth(k,createdAt){const p=flood.priv[k];if(!p.on)return floodGrowth(createdAt);if(createdAt<p.since)return floodGrowth(createdAt,p.since);
 const g=floodGrowth(createdAt),f=(k==='x'?41:128)+privFollowers(k),cap=x=>Math.min(x,Math.floor(f*.5));return {views:cap(g.views),likes:Math.min(g.likes,Math.floor(f*.06)),reposts:0,replies:Math.min(g.replies,1),comments:Math.min(g.comments,1)};}

function igBGrowth(createdAt){if(!ig.bPrivate)return floodGrowth(createdAt);const t=(Date.now()-createdAt)/1000;return {views:0,likes:t>40?1:0,reposts:0,replies:0,comments:0};}

const PRIV_ONLY_PUBLIC=['대사 3410','대사 3664','대사 3411','대사 3682','대사 3709','대사 3710'];
const PRIV_ONLY_PRIVATE=['대사 3400','대사 3711','대사 3712','대사 3713'];
function privLineOk(text,privateEra){return privateEra?!PRIV_ONLY_PUBLIC.includes(text):!PRIV_ONLY_PRIVATE.includes(text);}

{const basePick=floodPick;floodPick=function(pool,i,salt){if(pool!==FLOOD_IG_DM)return basePick(pool,i,salt);const pv=privOn('ig')&&i>=(flood.priv.ig.dm0??Infinity);for(let k=0;k<pool.length;k++){const t=basePick(pool,i+k*pool.length,salt+k);if(privLineOk(t,pv))return t;}return basePick(pool,i,salt);};}

const PRIV_ACC={pa1:['대사 3714','gone_private_bot','#556'],pa2:['대사 3715','tl_archive_42','#445'],pa3:['대사 3716','omg_why_','#744'],pa4:['대사 3717','was_following_u','#486'],pa5:['대사 3718','stop_it_pls','#586'],pa6:['대사 3719','summary_king_','#5a5a7a']};
Object.entries(PRIV_ACC).forEach(([id,[name,handle,tone]])=>X_ACCOUNTS[id]={name,handle,tone});
const PRIV_POSTS={ig:[
 {id:'pv-ig1',by:'pa1',ago:'방금',text:'대사 3720',stats:[402,1880,2410,'38만']},
 {id:'pv-ig2',by:'pa2',ago:'1분',text:'대사 3721',media:'A-COMPARE',stats:[611,5020,3310,'72만']},
 {id:'pv-ig3',by:'pa4',ago:'2분',text:'대사 3722',stats:[88,301,1220,'9.2만']},
 {id:'pv-ig4',by:'pa3',ago:'3분',text:'대사 3723',stats:[520,880,1904,'31만']},
 {id:'pv-ig5',by:'pa5',ago:'4분',text:'대사 3724',stats:[140,4120,16020,'66만']},
 {id:'pv-ig6',by:'pa6',ago:'6분',text:'대사 3725',media:'A-COMPARE',stats:[702,6630,4020,'90만']}],
 x:[
 {id:'pv-x1',by:'pa1',ago:'방금',text:'대사 3726',stats:[210,902,1730,'21만']},
 {id:'pv-x2',by:'pa2',ago:'1분',text:'대사 3727',stats:[330,2410,2002,'40만']}]};
const PRIV_DMS={ig:['대사 3728','대사 3729','대사 3730','대사 3731','대사 3732','대사 3733','대사 3734','대사 3735'],x:['대사 3736','대사 3737','대사 3738','대사 3739']};
const DM_EXTRA_IG=[];
function privInstall(k){if(!flood.priv[k].reacted)return;for(const p of PRIV_POSTS[k])if(!X_POSTS.some(x=>x.id===p.id))X_POSTS.push({...p,stage:2,react:k});
 if(k==='ig'&&!X_TRENDS.some(t=>t.topic==='비공계 전환'))X_TRENDS.push({topic:'대사 3740',meta:'대사 1634',stage:2,rank:-2,posts:'1.4만'});
 PRIV_POSTS[k].filter(p=>p.text.includes('{me}')).forEach(p=>{const id='pvm-'+p.id;if(!X_NOTIFICATIONS.some(n=>n.id===id))X_NOTIFICATIONS.unshift({id,stage:2,kind:'mention',by:p.by,post:p.id,ago:p.ago});});
 if(k==='ig'&&!DM_EXTRA_IG.length)PRIV_DMS.ig.forEach((t,i)=>DM_EXTRA_IG.push({h:floodHandle(i,22),t}));}
function privReact(k){privInstall(k);const app=k==='x'?'x':'instagram';PRIV_DMS[k].forEach((t,i)=>floodQueue.push({app,kind:'dm',pri:true,title:floodHandle(i,k==='x'?21:22),text:t}));PRIV_POSTS[k].filter(p=>p.text.includes('{me}')).forEach(p=>floodQueue.push({app:'x',kind:'mention',pri:true,title:X_ACCOUNTS[p.by].name,text:p.text.replace('{me}','@'+playerId()).replace(/\n/g,' ')}));if(!floodTimer&&floodQueue.length)floodTimer=setTimeout(floodPump,400);}
privInstall('ig');privInstall('x');
const privBaseXPosts=xPosts;xPosts=function(){const list=privBaseXPosts(),react=list.filter(p=>p.react).sort((a,b)=>(flood.priv[b.react].reacted||0)-(flood.priv[a.react].reacted||0));return [...list.filter(p=>p.by==='me'),...react,...list.filter(p=>p.by!=='me'&&!p.react)];};
const privBaseIgReq=floodIgRequests;floodIgRequests=function(){return [...DM_EXTRA_IG.slice().reverse(),...privBaseIgReq()];};

function privReqRows(k){const list=privPending(k);return list.map(i=>`<div class="priv-req" data-row="${k}-${i}">${k==='x'?xAvatar('dm3','sm'):igAvatar('unknown')}<span><b>${esc(privHandle(k,i))}</b><small>${k==='x'?'@'+esc(privHandle(k,i)):'대사 3741'}</small></span>${B('priv-accept',k==='x'?'수락':'확인',`data-id="${k}-${i}" class="priv-ok"`)}${B('priv-decline',k==='x'?'거절':'삭제',`data-id="${k}-${i}" class="priv-no"`)}</div>`).join('')||'<p class="priv-empty">팔로우 요청 없음</p>';}
function privOpen(k){if(k==='ig')igOverlay(`<header><h2>팔로우 요청</h2></header><div class="priv-list ig">${privReqRows('ig')}</div>`);else{current='x';render(`<div class="app-page x-page"><header class="x-top x-detail-top">${B('x-back',xi('back'),'aria-label="뒤로"')}<h1>팔로우 요청</h1><span class="x-top-gap"></span></header><div class="content x-scroll priv-list x">${privReqRows('x')}</div>${xTabbar()}</div>`,'white');}}
function privHandleReq(id,ok){const [k,n]=id.split('-'),i=Number(n),p=flood.priv[k];if(!p.on||p.acc.includes(i)||p.dec.includes(i))return;(ok?p.acc:p.dec).push(i);if(!ok)p.decTotal++;floodSave();const row=document.querySelector(`[data-row="${id}"]`);if(row){row.classList.add('done');row.innerHTML=`<span class="priv-done">${ok?(k==='x'?'팔로우 요청을 수락했습니다':'대사 3742'):'요청을 삭제했습니다'}</span>`;setTimeout(()=>row.remove(),900);}floodFollowerPaint();}
Object.assign(extraActions,{'priv-open':privOpen,'priv-accept':id=>privHandleReq(id,true),'priv-decline':id=>privHandleReq(id,false)});



const PRIV_WAIT=['대사 3743','잠시 후 다시 시도해 주세요.'];
extraActions['ig-private']=()=>{const to=!ig.profile.private;if(to&&!flood.startedAt)return igOverlay(`<header><h2>${PRIV_WAIT[0]}</h2></header><ul class="priv-points"><li>${PRIV_WAIT[1]}</li></ul>${B('dismiss','확인','class="priv-cancel"')}`);igOverlay(to?`<header><h2>대사 3744</h2></header><ul class="priv-points"><li>대사 3745</li><li>대사 3746</li><li>대사 3747</li></ul>${B('priv-ig-confirm','비공개로 전환','class="ig-primary-button" data-id="1"')}${B('dismiss','취소','class="priv-cancel"')}`:`<header><h2>대사 3748</h2></header><ul class="priv-points"><li>대사 3749</li><li>대사 3750</li></ul>${B('priv-ig-confirm','공개로 전환','class="ig-primary-button" data-id="0"')}${B('dismiss','취소','class="priv-cancel"')}`);};
extraActions['priv-ig-confirm']=id=>{ig.profile.private=id==='1';saveIG();privSet('ig',ig.profile.private);closeOverlay();S.inert=false;igSettings();};
if(ig.profile?.private&&!flood.priv.ig.on){flood.priv.ig.fixed=privFollowers('ig');flood.priv.ig.on=true;flood.priv.ig.a0=privArrivals('ig');}
const privBaseActivity=igActivity;igActivity=function(){privBaseActivity();if(ig.acct==='B')return;const list=privPending('ig');if(!list.length)return;S.querySelector('.ig-main-scroll')?.insertAdjacentHTML('afterbegin',B('priv-open',`${igAvatar('unknown')}<span><b>팔로우 요청</b><small>${esc(privHandle('ig',list[0]))}님${list.length>1?` 외 ${(list.length-1).toLocaleString('ko-KR')}명`:''}</small></span><i class="priv-dot"></i>`,'data-id="ig" class="ig-account-row priv-entry"'));};
extraActions['ig-activity']=igActivity;

XI.lock='M7 10.5V8a5 5 0 0 1 10 0v2.5M5.5 10.5h13v10h-13Z';
xs.protected=!!xs.protected;if(xs.protected&&!flood.priv.x.on){flood.priv.x.fixed=privFollowers('x');flood.priv.x.on=true;flood.priv.x.a0=privArrivals('x');}
function xAudience(){current='x';render(`<div class="app-page x-page"><header class="x-top x-detail-top">${B('x-back',xi('back'),'aria-label="뒤로"')}<h1>대사 3753</h1><span class="x-top-gap"></span></header><div class="content x-scroll"><p class="x-set-head">@${esc(playerId())}</p>${B('x-protect',`<span><b>게시물 보호하기</b><small>대사 3752</small></span><i class="x-switch ${xs.protected?'on':''}"></i>`,'class="x-set-row"')}</div>${xTabbar()}</div>`,'white');}
extraActions['x-settings']=xAudience;
if(!flood.startedAt){if(ig.profile?.private){ig.profile.private=false;flood.priv.ig.on=false;saveIG();}if(xs.protected){xs.protected=false;flood.priv.x.on=false;xSave();}}
extraActions['x-protect']=()=>{if(!xs.protected&&!flood.startedAt)return xAlert(...PRIV_WAIT);xs.protected=!xs.protected;xSave();privSet('x',xs.protected);xAudience();};
const privBaseXName=xName;xName=function(id){return privBaseXName(id)+(id==='me'&&xs.protected?`<span class="x-lock">${xi('lock')}</span>`:'');};
const privBaseNoti=xNotifications;xNotifications=function(){privBaseNoti();const n=privPending('x').length;if(!n)return;S.querySelector('.x-scroll')?.insertAdjacentHTML('afterbegin',B('priv-open',`<span class="x-n-ico follow">${xi('follow',true)}</span><span><b>팔로우 요청</b><small>${n.toLocaleString('ko-KR')}개의 요청 대기 중</small></span>`,'data-id="x" class="x-noti priv-entry"'));};
