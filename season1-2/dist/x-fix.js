

(()=>{
for(const t of X_TRENDS)if(['대사 6977','대사 6978','대사 6980','자컨','대사 6981'].includes(t.topic))delete t.until;

const agoMin=a=>{const m=String(a||'').match(/(\d+)\s*(분|시간|일)/);return m?Number(m[1])*(m[2]==='분'?1:m[2]==='시간'?60:1440):0;};
function whenOf(p){let mins,date;const s=typeof ST==='function'?ST():null;
 if(s?.startedAt&&typeof stMinutes==='function'&&stMinutes()!==null){mins=stMinutes();date=new Date(stDayDate(s.day||0));}else{const n=new Date();mins=n.getHours()*60+n.getMinutes();date=n;}
 let t=Math.floor(mins-agoMin(p.ago));while(t<0){t+=1440;date.setDate(date.getDate()-1);}t%=1440;
 const h=Math.floor(t/60),m=t%60,time=typeof stLabel==='function'?stLabel(t):`${h<12?'오전':'오후'} ${h%12||12}:${String(m).padStart(2,'0')}`;
 return {time,date:`${date.getFullYear()}. ${date.getMonth()+1}. ${date.getDate()}.`};}
const detail0=xDetail;xDetail=function(id){const r=detail0.apply(this,arguments);const p=xFind(id),el=S.querySelector('.x-detail-time');
 if(p&&el){const w=whenOf(p),views=el.querySelector('b')?.textContent||'';
  const unit=p.id.startsWith('S2-X')&&({ja:'回表示','zh-CN':' 次查看',en:' views'})[I18N.locale];
  const count=unit?`<b>${esc(I18N.t(views))}</b>${unit}`:`조회 <b>${esc(views)}</b>회`;
  el.innerHTML=`${esc(w.time)} · ${esc(w.date)} · ${count}`;}return r;};
extraActions['x-post']=id=>xDetail(id);

const TREND_POSTS=[
 ['대사 6980',0,['대사 6999','대사 7000','대사 7001']],
 ['대사 6977',0,['대사 7002','대사 7003','대사 7004']],
 ['대사 6978',0,['대사 7005','대사 7006','대사 7007']],
 ['대사 6981',0,['대사 7008','대사 7009','대사 7010']],
 ['대사 7011',2,['대사 7012','대사 7013','대사 7014']],
 ['대사 5494',2,['대사 7015','대사 7016','대사 7017']],
 ['대사 7018',3,['대사 7019','대사 7020']],
 ['대사 3740',2,['대사 7021','대사 7022']],
 ['대사 5418',2,['대사 7023','대사 7024']],
 ['대사 5419',2,['대사 7025','대사 7026']]];
const BYS=['meme','cafe','hanriver','ticket','morning','sodapop','plotlog','skeptic','calm','sharp','detective','a42log'];
const TP=TREND_POSTS.flatMap(([topic,stage,list],k)=>list.map((text,i)=>({id:`xt_${k}_${i}`,stage,by:BYS[(k*3+i)%BYS.length],ago:(i*9+4)+'분',text,stats:[2+i*3,5+k+i,18+k*4+i*7,(1+i)+'천']})));
window.X_TREND_TP=TP;
const find0=xFind;xFind=function(id){if(String(id).startsWith('xt_'))return TP.find(p=>p.id===id)||null;return find0(id);};
const norm=s=>String(s).toLowerCase().replace(/[#_]/g,' ').replace(/\s+/g,' ').trim();
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
let hitWords=null;
const text0=xText;xText=function(t){const h=text0(t);if(!hitWords)return h;const re=new RegExp(hitWords.map(w=>reEsc(esc(w))).join('|'),'gi');
 return h.split(/(<[^>]+>)/).map(part=>part.startsWith('<')?part:part.replace(re,'<b class="x-hit">$&</b>')).join('');};
const explore0=xExploreBody;xExploreBody=function(){if(!xQuery)return explore0();const words=norm(xQuery).split(' ').filter(Boolean);if(!words.length)return explore0();
 const seen=new Set(),cand=[],add=p=>{if(!p)return;const k=p.by==='me'||String(p.id||'').startsWith('me')?'id:'+p.id:p.text;if(seen.has(k))return;seen.add(k);cand.push(p);};
 xPosts().forEach(add);
 const st=Math.max(xStage(),0);TP.filter(p=>p.stage<=st&&X_ACCOUNTS[p.by]).forEach(add);[['d',X_LIVE_DAILY],...Object.entries(X_LIVE_BAND)].forEach(([b,list])=>{if(b!=='d'&&Number(b)>st)return;list.forEach((t,i)=>add(xFind('xs'+b+'_'+i)));});
 const localized=p=>/^S2-X/.test(p.id)&&I18N.locale!=='ko';
 const has=text=>{const s=norm(String(text).replace('{me}','@'+playerId())),c=s.replace(/ /g,'');return words.every(w=>s.includes(w)||c.includes(w));};
 const hits=cand.filter(p=>has(p.text)||(localized(p)&&has(I18N.t(p.text))));
 if(!hits.length)return `<div class="x-empty"><b>"${esc(xQuery)}"에 대한 결과 없음</b><p>대사 7027</p></div>`;
 hitWords=words;try{return hits.map(p=>localized(p)?xRow({...p,text:I18N.t(p.text)}):xRow(p)).join('');}finally{hitWords=null;}};

S.addEventListener('click',e=>{if(current!=='x'||e.target.closest('button,a,input,textarea,[data-a]'))return;const open=e.target.closest('.x-post')?.querySelector('[data-a="x-post"]');if(open)extraActions['x-post'](open.dataset.id);});
})();

{const KEY=p=>/^X-P|^dd-x/.test(String(p.id))||p.id==='s2-09'||p.id==='s3-02';

 const SEEN='x-key-seen';let seen={};try{seen=JSON.parse(localStorage.getItem(SEEN)||'{}');}catch(e){}
 const xp0=xPosts;xPosts=function(){const list=xp0();const mine=list.filter(p=>p.by==='me'),others=list.filter(p=>p.by!=='me');
  const pinned=others.filter(p=>KEY(p)&&!seen[p.id]).sort((a,b)=>(b._at??0)-(a._at??0)),flow=others.filter(p=>!(KEY(p)&&!seen[p.id]));
  const head=[...mine,...pinned,...flow].slice(0,120),inHead=new Set(head.map(p=>p.id)),tail=flow.filter(p=>KEY(p)&&!inHead.has(p.id));return [...head,...tail];};
 const mark=()=>{if(typeof current==='undefined'||!/^x/.test(current))return;const box=document.querySelector('#screen .content');if(!box)return;const r=box.getBoundingClientRect();let ch=false;
  box.querySelectorAll('article.x-post').forEach(a=>{const p=[...a.querySelectorAll('[data-id]')].map(e=>xFind?.(e.dataset.id)).find(Boolean),id=p?.id;if(!p||seen[id]||!KEY(p))return;const b=a.getBoundingClientRect();const vis=Math.min(b.bottom,r.bottom)-Math.max(b.top,r.top);if(vis>Math.min(b.height,r.height)*0.6){seen[id]=Date.now();ch=true;}});
  if(ch)try{localStorage.setItem(SEEN,JSON.stringify(seen));}catch(e){}};
 setInterval(mark,1200);}

let xPicDown=null;
document.addEventListener('pointerdown',e=>{const img=e.target.closest?.('.x-media img,.x-quote-img');xPicDown=img&&S.contains(img)?{img,x:e.clientX,y:e.clientY}:null;},true);

document.addEventListener('click',e=>{const down=xPicDown;xPicDown=null;if(!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>10)return;const img=down.img;e.preventDefault();e.stopPropagation();
 const box=img.closest('.x-media'),list=box?[...box.querySelectorAll('img')]:[img],v=document.createElement('div');v.className='x-viewer';
 v.innerHTML='<button class="x-viewer-close" aria-label="닫기">✕</button><div class="x-viewer-row">'+list.map(()=>'<span><img alt=""></span>').join('')+'</div>';
 v.querySelectorAll('img').forEach((el,k)=>{el.src=list[k].currentSrc||list[k].src;});
 v.addEventListener('click',ev=>{ev.stopPropagation();v.remove();});
 $('.glass').appendChild(v);const row=v.querySelector('.x-viewer-row');row.scrollLeft=row.clientWidth*list.indexOf(img);},true);
