

(()=>{
const KEY='x-live',rnd=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return ()=>((h=Math.imul(h^h>>>15,2246822507),h=Math.imul(h^h>>>13,3266489909),(h^=h>>>16)>>>0)/4294967296);};
const NAMES=['투둥','ㅌㅇㅅ','대사 7514','42','대사 7515','소다','플롯','하루','대사 7516','계란','민트','구름','대사 7517','콩','슈','봄','ㅇㅇ','익명','대사 3766','대사 7518'];
const handle=r=>['tws','tw_','42_','user','s','yu','sy','fan'][Math.floor(r()*8)]+Math.floor(r()*9e6+1e5);
function acct(seed){const id='xl_'+seed;if(!X_ACCOUNTS[id]){const r=rnd(seed);X_ACCOUNTS[id]={name:NAMES[Math.floor(r()*NAMES.length)]+(r()<.4?' '+['🍀','💙','☁️','🫧',''][Math.floor(r()*5)]:''),handle:handle(r),tone:['#8899a6','#9fb4d8','#c7a4d8','#a4d8c2','#d8c7a4'][Math.floor(r()*5)]};}return id;}

const POOL_OLD={
 0:['대사 7235','대사 7519','대사 7520','대사 7521','대사 7522','대사 7523','대사 7524','대사 7525','대사 7526','대사 7527'],
 1:['대사 1684','대사 7528','대사 7529','대사 7530','대사 7531','대사 7532','대사 7533','대사 7534','대사 7535','대사 7311'],
 3:['대사 7373','대사 7536','대사 7537','대사 7538','대사 7539','대사 7540','대사 7379','대사 7541','대사 7381','대사 7542'],
 5:['대사 7441','대사 7442','대사 7443','대사 7543','대사 7544','대사 7446','대사 7545','대사 7448','대사 7546','대사 7547']};
const POOL=X_LIVE_BAND;
const band=st=>st>=5?5:st>=3?3:st>=1?1:0;
const REPLIES={
 0:['ㄹㅇ','대사 7548','대사 7549','대사 7550','대사 7551','대사 7552','대사 7553','ㅠㅠㅠ 좋다'],
 1:['대사 4229','대사 4318','대사 7554','대사 7555','대사 7556','대사 7557','대사 7558','대사 7559'],
 3:['대사 4314','대사 7560','대사 4148','대사 7561','대사 4227','대사 7562','대사 7563','대사 7564'],
 5:['대사 7565','대사 7566','대사 7567','대사 7568','대사 7569','대사 7570','대사 7571','대사 3842']};
let live=[];try{live=JSON.parse(localStorage.getItem(KEY)||'[]');}catch{}

{const keep=()=>{const ok=new Set([...X_LIVE_DAILY,...Object.values(X_LIVE_BAND).flat()]);live=live.filter(l=>ok.has(l.text));};
 if(window.TUS_STORY===2)window.xLiveKeep=keep;else keep();}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(live.slice(-600)));}catch{}};
const ago=at=>{const m=Math.floor((Date.now()-at)/60000);return m<1?'방금':m<60?m+'분':Math.floor(m/60)+'시간';};

const gNow=()=>typeof stAbs==='function'&&typeof stMinutes==='function'&&stMinutes()!==null?stAbs():null;
const gAge=(g,at)=>{const n=gNow();return n!==null&&g!=null?Math.max(0,n-g):(Date.now()-at)/60000;};
const agoMin=m=>{m=Math.floor(m);return m<1?'방금':m<60?m+'분':m<1440?Math.floor(m/60)+'시간':Math.floor(m/1440)+'일';};
const MINE_G='x-mine-g';let mineG={};try{mineG=JSON.parse(localStorage.getItem(MINE_G)||'{}');}catch{}
const myG=p=>{if(mineG[p.id]==null){const n=gNow();if(n===null)return null;mineG[p.id]=n;try{localStorage.setItem(MINE_G,JSON.stringify(mineG));}catch{}}return mineG[p.id];};
const toPost=l=>({id:l.id,daily:!!l.daily,stage:l.stage,by:acct(l.id),ago:agoMin(gAge(l.g,l.at)),text:l.text,stats:l.stats,live:true});
function addLive(){const st=xStage(),b0=band(st),daily=Math.random()<(b0?0.35:0.6),b=daily?"d":b0,pool=daily?X_LIVE_DAILY:POOL[b0],used=new Set(live.filter(l=>l.band===b).map(l=>l.text));const left=pool.filter(t=>!used.has(t));const r=rnd(Date.now());
 const text=(left.length?left:pool)[Math.floor(r()*(left.length||pool.length))];const v=Math.floor(r()*(daily?3:b0?90:12))+1;
 live.push({daily,id:'xl'+Date.now().toString(36),band:b,stage:st,at:Date.now(),g:gNow(),text,stats:[Math.floor(r()*40*(daily?0.2:b0+1)),Math.floor(r()*120*(daily?0.2:b0+1)),Math.floor(r()*400*(daily?0.2:b0+1)),v>=10?(v/10).toFixed(1)+'만':v*1000+'']});store();}
let nextAt=0;setInterval(()=>{if(!state.storyStage&&state.storyStage!==0&&typeof xStage!=='function')return;const now=Date.now();if(!nextAt)nextAt=now+8000;if(now<nextAt)return;addLive();nextAt=now+(18+Math.random()*30)*1000;},3000);

const myAt=p=>Number(String(p.id).slice(2))||0;
const baseXPosts=xPosts;xPosts=function(){const base=baseXPosts(),st=xStage(),now=Date.now(),g=typeof stAbs==='function'?stAbs():null,timed=[],rest=[];
 for(const p of base){if(p.by==='me'){const a=gAge(myG(p),myAt(p));timed.push({...p,ago:agoMin(a),_k:now-a*60000});}else if(p._at!==undefined&&g!==null)timed.push({...p,_k:now-(g-p._at)*60000});else rest.push(p);}
 for(const l of live)if(l.stage<=st)timed.push({...toPost(l),_k:now-gAge(l.g,l.at)*60000});
 return [...timed.sort((a,b)=>b._k-a._k),...rest];};
const baseFind=xFind;xFind=function(id){if(String(id).startsWith('xl')){const l=live.find(x=>x.id===id);return l?toPost(l):null;}return baseFind(id);};

function genReplies(p){const r=rnd("rep"+p.id),b=band(p.stage||xStage()),daily=p.daily||String(p.id).startsWith("xsd"),pool=(window.xReplyPool&&window.xReplyPool(p))||(daily?REPLIES[0]:REPLIES[b]),n=3+Math.floor(r()*5),out=[];const left=pool.slice();for(let i=0;i<n&&left.length;i++)out.push({by:acct(p.id+'r'+i),text:left.splice(Math.floor(r()*left.length),1)[0],ago:(i+1)*Math.ceil(r()*4)+'분'});return out;}
const baseDetail=xDetail;xDetail=function(id){baseDetail(id);const p=xFind(id),art=S.querySelector('.x-detail');if(!p||!art)return;if(p.by==='me')return;const a=xAccount(p.by);
 art.insertAdjacentHTML('afterend',genReplies(p).map(c=>{const ac=xAccount(c.by);return `<article class="x-post">${B('x-profile',xAvatar(c.by),`data-id="${c.by}"`)}<div class="x-body"><span class="x-meta">${xName(c.by)}<span class="x-handle">@${esc(ac.handle)} · ${esc(c.ago)}</span></span><span class="x-reply-to">@${esc(a.handle)} 대사 1587</span><span class="x-text">${esc(c.text)}</span></div></article>`;}).join(''));};

const baseExplore=xExploreBody;xExploreBody=function(){if(!xQuery)return baseExplore();const words=xQuery.toLowerCase().replace(/[#_]/g,' ').split(/\s+/).filter(Boolean),st=xStage();
 const extra=[["d",X_LIVE_DAILY],...Object.entries(POOL)].filter(([b])=>b==="d"||Number(b)<=Math.max(st,0)).flatMap(([b,list])=>list.map((t,i)=>({id:'xs'+b+'_'+i,stage:b==="d"?0:Number(b),by:acct('xs'+b+'_'+i),ago:(i+2)*7+'분',text:t,stats:[3+i,12+i*3,40+i*9,(2+i)+'천']})));

 const key=p=>p.by==='me'||String(p.id||'').startsWith('me')?'id:'+p.id:p.text;
 const seen=new Set(),all=[...xPosts(),...extra].filter(p=>!seen.has(key(p))&&seen.add(key(p)));
 const score=p=>{const s=(p.text.replace('{me}','@'+playerId())+xAccount(p.by).name+xAccount(p.by).handle).toLowerCase();return words.filter(w=>s.includes(w)).length;};
 const hits=all.map(p=>[p,score(p)]).filter(([,s])=>s>0).sort((a,b)=>b[1]-a[1]).map(([p])=>p);
 return hits.length?hits.map(xRow).join(''):`<div class="x-empty"><b>"${esc(xQuery)}"에 대한 결과 없음</b><p>대사 7027</p></div>`;};
const baseFindExtra=xFind;xFind=function(id){if(String(id).startsWith('xs')){const [bs,is]=String(id).slice(2).split('_'),i=Number(is),b=bs==='d'?'d':Number(bs);const t=(b==='d'?X_LIVE_DAILY:POOL[b])?.[i];return t?{id,stage:b==='d'?0:b,by:acct(id),ago:(i+2)*7+'분',text:t,stats:[3+i,12+i*3,40+i*9,(2+i)+'천']}:null;}return baseFindExtra(id);};

const baseDetail2=xDetail;xDetail=function(id){baseDetail2(id);const box=S.querySelector('.x-detail');if(!box)return;let n=0;
 for(const row of S.querySelectorAll('.x-detail ~ .x-post')){if(row.dataset.styled)continue;row.dataset.styled='1';row.classList.add('x-reply-full');row.querySelector('.x-reply-to')?.remove();
  const body=row.querySelector('.x-body'),text=row.querySelector('.x-text')?.textContent||'',r=rnd('rv'+id+text+n++),views=Math.floor(r()*2600+300),likes=r()<.35?Math.floor(r()*40+1):0;
  body.insertAdjacentHTML('beforeend',`<div class="x-actions">${B('x-noop',xi('reply'),'aria-label="답글"')}${B('x-noop',xi('repost'),'aria-label="재게시"')}${B('x-rlike',xi('heart')+(likes?`<span>${likes}</span>`:''),`data-n="${likes}" aria-label="마음에 들어요"`)}<span class="x-views">${xi('views')}<span>${views}</span></span>${B('x-rmark',xi('bookmark'),'aria-label="북마크"')}${B('x-noop',xi('share'),'aria-label="공유"')}</div>`);
  row.insertAdjacentHTML('beforeend',`<span class="x-row-icons">${B('x-noop',xi('grok'),'aria-label="게시물 설명"')}${B('x-noop',xi('more'),'aria-label="더 보기"')}</span>`);}};
extraActions['x-rlike']=(id,el)=>{const b=el||event?.target?.closest('[data-a="x-rlike"]');if(!b)return;const on=!b.classList.contains('on-like'),n=Number(b.dataset.n)+(on?1:0);b.classList.toggle('on-like',on);b.innerHTML=xi('heart',on)+(n?`<span>${n}</span>`:'');};
extraActions['x-rmark']=(id,el)=>{const b=el||event?.target?.closest('[data-a="x-rmark"]');if(!b)return;const on=!b.classList.contains('on-bm');b.classList.toggle('on-bm',on);b.innerHTML=xi('bookmark',on);};

extraActions['x-post']=id=>xDetail(id);
})();
