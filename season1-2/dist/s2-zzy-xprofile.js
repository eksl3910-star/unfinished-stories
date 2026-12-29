

(()=>{if(window.TUS_STORY!==2||typeof X_NOTIFICATIONS==='undefined'||typeof xProfile!=='function')return;
const SV=()=>{try{return ST().s||{};}catch(e){return {};}};

for(const id of ['n1','n2']){const i=X_NOTIFICATIONS.findIndex(n=>n.id===id);if(i>=0)X_NOTIFICATIONS.splice(i,1);}
X_NOTIFICATIONS.push(
 {id:'s2n-cafe',kind:'follow',name:'대사 1514',count:0,ago:'10월 29일'},
 {id:'s2n-pc',kind:'follow',name:'대사 1619',count:0,ago:'5월 16일'},
 {id:'s2n-tix',kind:'follow',name:'대사 1618',count:0,ago:'2027년 4월 28일'});

const grown=()=>{const at=SV().S2_X_EXPOSE_AT;if(!at)return 0;const t=(Date.now()-at)/1000;return t<=0?0:Math.floor(18000*(1-Math.exp(-t/150)));};
const who=n=>typeof floodHandle==='function'?floodHandle(n,3):'user'+n;
X_NOTIFICATIONS.unshift({stage:0,kind:'follow',ago:'방금',s2grow:true,get id(){return 's2f'+Math.floor(Math.log2(grown()+1));},get name(){return who(grown());},get count(){return Math.max(0,grown()-1);}});
{const xl=xLive;xLive=function(list){return xl.apply(this,arguments).filter(n=>!(String(n.id).startsWith('fxf')&&(typeof privFollowers!=='function'||privFollowers('x')<1))&&(!n.s2grow||grown()>0));};}

const BASE={x:3972,ig:1919};
if(typeof floodFollowers==='function'){const ff=floodFollowers;floodFollowers=function(){const f=ff.apply(this,arguments);f.x+=BASE.x+grown();f.ig+=BASE.ig;return f;};}

if(typeof igProfile==='function'){const ip=igProfile;igProfile=function(id='me'){const r=ip.apply(this,arguments);try{if(id==='me'){const n=floodFollowers().ig.toLocaleString('ko-KR');
  S.querySelectorAll('[data-a="ig-followers"][data-id="me"]>b').forEach(el=>el.textContent=n);}}catch(e){}return r;};}

const exposeStats=()=>{const at=SV().S2_X_EXPOSE_AT;if(!at)return null;const t=Math.max(0,(Date.now()-at)/1000);

 const views=Math.floor(2300000*(1-Math.exp(-t/110))+Math.min(t,10)*9);return {views,like:Math.floor(views*.072),repost:Math.floor(views*.031),reply:Math.floor(views*.006)};};
const isExpose=p=>{if(!p||!SV().S2_X_EXPOSE_AT)return false;const id=String(SV().S2_X_POST_ID||'');
 return id?String(p.id)===id:(p.by==='me'&&typeof xs!=='undefined'&&String(xs.mine?.[0]?.id)===String(p.id));};
if(typeof xStats==='function'){const st0=xStats;xStats=function(p){const g=isExpose(p)?exposeStats():null;if(!g)return st0.apply(this,arguments);
 const liked=xs.likes.includes(p.id),rt=xs.reposts.includes(p.id);
 return {reply:g.reply+(xs.replies[p.id]||[]).length,repost:g.repost+(rt?1:0),like:g.like+(liked?1:0),views:xCount(Math.max(1,g.views))};};}

const num=n=>n>=100000?Math.round(n/10000)+'만':n>=10000?(Math.round(n/1000)/10)+'만':n.toLocaleString('ko-KR');
const sizeOf=id=>{const a=xAccount(id),h=xHash(id);let top=0;for(const p of X_POSTS)if(p.by===id&&p.stats)top=Math.max(top,Number(p.stats[2])||0);
 if(a.verified)return {following:3+h%60,followers:420000+h%1900000};
 if(top>=3000)return {following:40+h%320,followers:Math.round(top*(1.6+(h%9)/10))};
 if(top>=300)return {following:60+h%540,followers:Math.round(top*(.8+(h%7)/10))+h%90};
 return {following:24+h%760,followers:18+h%640};};
const joined=id=>{if(id==='me')return '2024년 1월';const h=xHash(id+'j');return `${2016+h%12}년 ${1+h%12}월`;};
const CAL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4V3h2v1h6V3h2v1h1.5A2.5 2.5 0 0 1 21 6.5v12a2.500 2.500 0 0 1-2.5 2.5h-13A2.500 2.500 0 0 1 3 18.5v-12A2.500 2.500 0 0 1 5.5 4H7zm0 2H5.5a.5.5 0 0 0-.5.5v12a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-12a.5.5 0 0 0-.5-.5H17v1h-2V6H9v1H7V6zm0 6h2v-2H7v2zm0 4h2v-2H7v2zm4-4h2v-2h-2v2zm0 4h2v-2h-2v2zm4-4h2v-2h-2v2z"/></svg>';
const css=document.createElement('style');css.textContent='.x-joined{display:flex;align-items:center;gap:5px;margin:10px 0 0;font-size:14.5px;color:var(--x-sub)}.x-joined svg{width:17px;height:17px;fill:currentColor;flex-shrink:0}.x-joined+.x-follow-n{margin-top:8px}';
document.head.append(css);

const OLD=[
 ['10월 29일','오후 2:44','2028. 10. 29.','대사 3347',[0,0,4,'96']],
 ['10월 12일','오후 8:05','2028. 10. 12.','대사 3348',[1,0,7,'143']],
 ['9월 7일','오후 9:52','2028. 9. 7.','대사 3349',[0,1,9,'201']],
 ['5월 15일','오후 6:03','2028. 5. 15.','대사 3350',[0,2,11,'318']],
 ['1월 22일','오전 12:00','2028. 1. 22.','대사 3351',[0,1,8,'174']],
 ['2027년 5월 22일','오후 11:18','2027. 5. 22.','대사 3352',[2,0,13,'402']],
 ['2027년 5월 2일','오후 4:51','2027. 5. 2.','대사 3353',[0,3,10,'266']],
 ['2026년 7월 18일','오후 1:30','2026. 7. 18.','대사 3354',[1,2,3,'512']]
].map(([ago,time,date,text,stats],i)=>({id:'s2old-'+(i+1),by:'me',ago,time,date,text,stats,s2old:true}));
X_POSTS.push(...OLD);
{const xp=xPosts;xPosts=function(){return xp.apply(this,arguments).filter(p=>!p.s2old);};}

{const xd=xDetail;xDetail=function(id){const r=xd.apply(this,arguments);try{const p=OLD.find(o=>o.id===id),el=S.querySelector('.x-detail-time');
  if(p&&el){const v=el.querySelector('b')?.textContent||p.stats[3];el.innerHTML=`${esc(p.time)} · ${esc(p.date)} · 조회 <b>${esc(v)}</b>${I18N.locale==='ko'?'회':'' }`;}}catch(e){}return r;};
}

const paint=id=>{try{const h='@'+xAccount(id).handle;
  for(const info of S.querySelectorAll('.x-profile-info')){if(info.querySelector('small')?.textContent!==h||info.querySelector('.x-joined'))continue;const fn=info.querySelector('.x-follow-n');if(!fn)continue;
   if(id!=='me'){const z=sizeOf(id),b=fn.querySelectorAll('b');if(b[0])b[0].textContent=num(z.following);if(b[1])b[1].textContent=num(z.followers);}
   fn.insertAdjacentHTML('beforebegin',`<p class="x-joined">${CAL}가입일: ${joined(id)}</p>`);
   if(id==='me'){const sc=info.parentElement;sc.querySelector('.x-empty')?.remove();sc.insertAdjacentHTML('beforeend',OLD.map(xRow).join(''));}}}catch(e){}};
const prof=xProfile;xProfile=function(id){const r=prof.apply(this,arguments);paint(id);setTimeout(()=>paint(id),60);return r;};
if(typeof extraActions!=='undefined'){extraActions['x-profile']=xProfile;extraActions['x-drawer']=()=>xProfile('me');}
})();
