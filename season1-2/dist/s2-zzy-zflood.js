

(()=>{if(window.TUS_STORY!==2||typeof flood==='undefined'||typeof FLOOD_X_DM==='undefined')return;
const SV=()=>{try{return ST().s||{};}catch(e){return {};}};
const now=()=>typeof stAbs==='function'?stAbs():0,mm=t=>{const [h,m]=String(t).split(':').map(Number);return h*60+m;},A=(d,t)=>d*1440+mm(t);

FLOOD_X_DM.splice(0,FLOOD_X_DM.length,
 '대사 3355','대사 3356','대사 3357','대사 3358','대사 3359','대사 3360','대사 3361',
 '대사 3362','대사 3363','대사 3364','대사 3365','대사 3366',
 '대사 3367','대사 3368','대사 3369','대사 3370','대사 3371',
 '대사 3372','대사 3373','대사 3374','대사 3375',
 '대사 3376','대사 3377','대사 3378','대사 3379','대사 3380',
 '대사 3381','대사 3382','대사 3383','대사 3384','대사 3385','대사 3386',
 '대사 3387','대사 3388','대사 3389','대사 3390');
FLOOD_IG_DM.splice(0,FLOOD_IG_DM.length,
 '대사 3391','대사 3392','대사 3393','대사 3394','대사 3395','대사 3396',
 '대사 3397','대사 3398','대사 3399','대사 3400','대사 3401','대사 3402',
 '대사 3403','대사 3404','대사 3405','대사 3406','대사 3407','대사 3408',
 '대사 3409','대사 3410','대사 3411','대사 3412','대사 3413','대사 3414',
 '대사 3415','대사 3416','대사 3417','대사 3418','대사 3419','대사 3420',
 '대사 3421','대사 3422','대사 3423','대사 3424','대사 3425','대사 3426');

const start=()=>{try{const s=ST();if(flood.startedAt||!s.startedAt||s.ending)return;const at=s.fired?.['s2d0-photo'];if(!at)return;
  if(at>1e12&&Date.now()-at<60000)return;flood.startedAt=Date.now();floodSave();}catch(e){}};

for(const n of X_NOTIFICATIONS){try{if(n.kind==='follow'&&String(n.id).startsWith('fxf'))n.stage=1;}catch(e){}}
{const sd=floodSeedDms;floodSeedDms=function(){const r=sd.apply(this,arguments);for(const d of X_DMS)if(/^fx\d+$/.test(String(d.id)))d.stage=1;return r;};}

Object.assign(X_ACCOUNTS,{s2m1:{name:'ㅇㅇ',handle:'tl_watcher_9',tone:'#6b7a8f'},s2m2:{name:'대사 3427',handle:'tws_3yrs_',tone:'#7aa2c4'},s2m3:{name:'대사 3428',handle:'just_curious_q',tone:'#8a7f6a'},
 s2m4:{name:'대사 3429',handle:'still_watching__',tone:'#59606b'},s2m5:{name:'대사 3430',handle:'dawn_mood_42',tone:'#8073a8'},s2m6:{name:'대사 3431',handle:'say_sth_pls',tone:'#a36a5c'}});
const MENTIONS=[
 ['S2-XM01',0,'22:04','s2m1','대사 3432',[3,12,41,'3,204']],
 ['S2-XM02',0,'22:47','s2m3','대사 3433',[1,4,22,'1,870']],
 ['S2-XM11',1,'11:26','s2m2','대사 3434',[8,31,120,'1.2만']],
 ['S2-XM12',1,'16:08','s2m6','대사 3435',[5,44,203,'2.1만']],
 ['S2-XM21',2,'12:33','s2m3','대사 3436',[2,6,35,'4,410']],
 ['S2-XM22',2,'20:12','s2m5','대사 3437',[14,210,1304,'6.8만']],
 ['S2-XM31',3,'13:17','s2m4','대사 3438',[6,18,77,'9,032']],
 ['S2-XM32',3,'21:40','s2m2','대사 3439',[3,52,410,'1.9만']],
 ['S2-XM41',4,'15:21','s2m1','대사 3440',[9,27,96,'1.1만']]];
for(const [id,d,t,acc,text,stats] of MENTIONS){const at=A(d,t),p={id,stage:d?2:1,by:acc,text,stats,s2ment:true};
 Object.defineProperty(p,'_at',{enumerable:true,configurable:true,value:at});
 Object.defineProperty(p,'ago',{enumerable:true,configurable:true,get(){return typeof tmAgo==='function'?tmAgo(now()-at):'방금';}});
 p.when=()=>now()>=at;X_POSTS.push(p);
 const n={id:'s2mn-'+id,stage:p.stage,kind:'mention',by:acc,post:id,s2at:at};
 Object.defineProperty(n,'ago',{enumerable:true,configurable:true,get(){return typeof tmAgo==='function'?tmAgo(now()-at):'방금';}});X_NOTIFICATIONS.unshift(n);}
{const xl=xLive;xLive=function(list){return xl.apply(this,arguments).filter(n=>n.s2at===undefined||now()>=n.s2at);};}
const mentionBanners=()=>{try{const s=ST(),sv=s.s;if(!s.startedAt||s.ending||s.overnight)return;sv.S2_MENT=sv.S2_MENT||{};const t=now();let ch=false;
  for(const [id,d,tm,acc,text] of MENTIONS){const at=A(d,tm);if(t<at||sv.S2_MENT[id])continue;sv.S2_MENT[id]=1;ch=true;
   if(t-at<=6)floodBanner('x',xAccount(acc).name,text.replace('{me}','@'+playerId()).replace(/\n/g,' '));}
  if(ch)save();}catch(e){}};

const SAY=['대사 3441','대사 3442','대사 3443','대사 3444'];
if(typeof xComposer==='function'){const xc=xComposer;xComposer=function(mode='post',id){const r=xc.apply(this,arguments);
 try{const sv=SV();if(mode==='post'&&flood.startedAt&&!sv.S2_X_EXPOSE_AT&&!sv.S2_X_WANT&&!sv.S2_X_CAN&&!ST().ending){
   const said=new Set((xs.mine||[]).map(m=>String(m.text||'').trim())),list=SAY.filter(t=>!said.has(t)).slice(0,2);
   if(list.length){const sheet=O.querySelector('.x-compose-sheet');let box=sheet?.querySelector('.x-presets');
    if(sheet&&!box){sheet.insertAdjacentHTML('beforeend','<div class="x-presets"></div>');box=sheet.querySelector('.x-presets');}
    box?.insertAdjacentHTML('afterbegin',list.map(t=>B('s2-x-say',esc(t),`data-id="${SAY.indexOf(t)}"`)).join(''));}}}catch(e){}return r;};
 extraActions['s2-x-say']=i=>{const t=$('#x-compose-text');if(!t||!SAY[Number(i)])return;t.value=SAY[Number(i)];t.dispatchEvent(new Event('input'));};}

const NUDGE=[90000,240000,480000];
const nudge=()=>{try{const s=ST(),sv=s.s;if(!s.startedAt||s.ending||sv.S2_X_EXPOSE_AT||!(sv.S2_X_WANT||sv.S2_X_CAN))return;
  if(!sv.S2_X_NUDGE_AT){sv.S2_X_NUDGE_AT=Date.now();sv.S2_X_NUDGED=0;save();return;}const n=sv.S2_X_NUDGED||0;
  if(n>=NUDGE.length||Date.now()-sv.S2_X_NUDGE_AT<NUDGE[n])return;if(document.querySelector('.x-compose-sheet'))return;
  sv.S2_X_NUDGED=n+1;save();floodBanner('x','X','대사 3445');}catch(e){}};
setInterval(()=>{start();mentionBanners();nudge();},1500);
})();
