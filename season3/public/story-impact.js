

(()=>{

const cold=fx=>!!fx&&(Number(fx.PLAYER_BOUNDARY)>0||Object.values(fx).some(v=>typeof v==='number'&&v<0));

const CALLBACK={
 'SY-101:3':'대사 5435',
 'SY-102:3':'대사 5436',
 'SY-103:0':'대사 5437',
 'SY-103:3':'대사 5438',
 'SY-104:1':'대사 5439',
 'SY-104:3':'대사 5440',
 'SY-105:2':'대사 5441',
 'SY-105:3':'대사 5442',
 'SY-106:0':'대사 5443',
 'SY-108:3':'대사 5444',
 'DH-101:3':'대사 5445',
 'DH-102:3':'대사 5446',
 'DH-103:3':'대사 5447',
 'DH-104:3':'대사 5448',
 'YJ-101:0':'대사 5449',
 'YJ-101:3':'대사 5450',
 'YJ-102:3':'대사 5451',
 'YJ-103:2':'대사 5452',
 'YJ-103:3':'대사 5453'};
const baseChoose=stChoose;
stChoose=function(id,idx){const s=ST(),node=STORY_NODES[id],ch=node?.choices[idx];if(!ch||s.nodes[id]?.answeredAt)return baseChoose(id,idx);baseChoose(id,idx);
 const now=Date.now();if(cold(ch.fx)){let i=0;for(const l of s.log[node.conv])if(l.node===id+'-r'&&l.showAt>now){l.showAt=now+7000+i*2600;i++;}}
 const cb=CALLBACK[id+':'+idx];s.callback=s.callback||{};if(cb)s.callback[node.conv]=cb;else delete s.callback[node.conv];save();stRefresh?.(true);};
const baseDeliver=stDeliver;
stDeliver=function(id){const s=ST(),node=STORY_NODES[id],had=!!s.nodes[id];baseDeliver(id);if(had||!s.nodes[id]||!node)return;const cb=s.callback?.[node.conv];if(!cb)return;delete s.callback[node.conv];
 const log=s.log[node.conv],mine=log.filter(l=>l.node===id&&l.who==='them');if(!mine.length)return save();const t0=Math.min(...mine.map(l=>l.showAt));mine.forEach(l=>l.showAt+=1700);
 log.splice(log.indexOf(mine[0]),0,{who:'them',text:cb,showAt:t0,node:id,day:mine[0].day??s.day,time:mine[0].time||stLabel(stMinutes(t0)??0)});save();};

const seen=k=>(state.seen||[]).includes(k);
const sawCouple=()=>(state.seen||[]).some(k=>/^photo:PHOTO-00[1-6]$/.test(k));
const sawTicket=()=>seen('file:file-ticket');
const saw4cut=()=>!!ST().s.PHOTO_4CUT_FOUND||seen('file:file-datenotes');
const EXTRA={
 'SY-102':[sawCouple,{t:'대사 5454',r:['대사 5455','대사 5456'],fx:{SY_RESP:3,EVIDENCE:1,EVIDENCE_HINT:true}}],
 'SY-104':[sawTicket,{t:'대사 5457',r:['대사 5458','대사 5459'],fx:{SY_RESP:4,EVIDENCE:1}}],
 'YJ-102':[saw4cut,{t:'대사 5460',r:['대사 5461','대사 5462'],fx:{YJ_BOND:3,EVIDENCE:2,EVIDENCE_HINT:true}}],
 'SY-106':[()=>sawCouple()&&sawTicket(),{t:'대사 5463',r:['알아','대사 5464'],fx:{SY_RESP:3,EVIDENCE:1}}]};
for(const [id,[ok,extra]] of Object.entries(EXTRA)){const node=STORY_NODES[id];if(!node)continue;const base=node.choices;
 Object.defineProperty(node,'choices',{configurable:true,get(){const picked=ST().nodes?.[id]?.choice;return ok()||picked===base.length?[...base,extra]:base;},set(v){base.splice(0,base.length,...v);}});}

const basePhoto=photo;photo=function(id){visit('photo:'+id);return basePhoto(id);};

const waitingOnPlayer=()=>Object.entries(ST().nodes).some(([id,n])=>STORY_NODES[id]&&!n.answeredAt);
sdDayCheck=function(){const s=ST();if(s.overnight||s.ending)return;const day=STORY_DAYS[s.day];if(!day||s.day>=4)return;
 const done=day.req.every(id=>!STORY_NODES[id]||s.nodes[id]?.answeredAt||id==='SY-107');const busy=Object.values(s.log).some(l=>l.some(x=>x.showAt>Date.now()))||s.ringing;
 const since=s.dayStartedAt||s.startedAt,stalled=Date.now()-since>9*60*1000&&!waitingOnPlayer();
 if((done||stalled)&&!busy){if(!s.dayDoneAt){s.dayDoneAt=Date.now();save();}if(Date.now()-s.dayDoneAt>30000)sdOvernight();}else if(s.dayDoneAt&&!done&&!stalled){s.dayDoneAt=0;save();}};
})();

(()=>{const s=()=>ST().s;
 if(ST().fired?.['d1-found'])s().IG_PROFILE_SEEN=true;if(ST().nodes?.['KY-102']?.answeredAt||(ST().day||0)>=2)s().B_UNLOCKED=true;if(ST().fired?.['d2-yj'])s().B_VISITED=true;
 if(!s().B_UNLOCKED&&ig.acct==='B'){ig.acct='A';saveIG();}
 const gate=(day,id,flag)=>{const ev=STORY_DAYS[day]?.events.find(e=>e.id===id);if(ev)ev.need=flag;};
 gate(1,'d1-found','IG_PROFILE_SEEN');gate(2,'d2-yj','B_VISITED');
 const baseProfile=igProfile;igProfile=function(id='me',...a){if(id==='me'&&ig.acct==='B'&&!s().B_UNLOCKED){ig.acct='A';saveIG();}const r=baseProfile(id,...a);if(id==='me'){const k=ig.acct==='B'?'B_VISITED':'IG_PROFILE_SEEN';if(!s()[k]){s()[k]=true;save();}}return r;};
 const baseSwitch=extraActions['ig-switch'];extraActions['ig-switch']=(...a)=>{baseSwitch(...a);if(!s().B_UNLOCKED)O.querySelector('[data-a="ig-switch-to"][data-id="B"]')?.remove();};
 const baseSwitchTo=extraActions['ig-switch-to'];extraActions['ig-switch-to']=k=>{if(k==='B'&&!s().B_UNLOCKED)return;baseSwitchTo(k);};
 const chooseNow=stChoose;stChoose=function(id,idx){chooseNow(id,idx);if(id==='KY-102'&&!s().B_UNLOCKED){s().B_UNLOCKED=true;save();}};

 const ky=STORY_NODES['KY-103'];if(ky){const all=ky.choices;Object.defineProperty(ky,'choices',{configurable:true,get(){const picked=ST().nodes?.['KY-103']?.choice;return s().B_VISITED||picked!==undefined?all:all.filter(c=>!c.t.includes('비공개'));},set(v){all.splice(0,all.length,...v);}});}

 const baseCheck=sdDayCheck;sdDayCheck=function(){const d=ST().day||0;if((d===1&&!s().IG_PROFILE_SEEN)||(d===2&&!s().B_VISITED)){const st=ST();if(st.dayDoneAt){st.dayDoneAt=0;save();}const day=STORY_DAYS[d];const done=day.req.every(id=>!STORY_NODES[id]||st.nodes[id]?.answeredAt);if(!done)return;}return baseCheck();};
})();
