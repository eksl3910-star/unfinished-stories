

function stAbs(){return (ST().day||0)*1440+(stMinutes()??0);}
ST().stageAt=ST().stageAt||{};

for(let k=1;k<=xStage();k++)if(ST().stageAt[k]===undefined)ST().stageAt[k]=Math.floor(stAbs())-180;
const tmBaseSetStage=setStoryStage;setStoryStage=function(n){const at=ST().stageAt;for(let k=1;k<=n;k++)if(at[k]===undefined)at[k]=Math.floor(stAbs());save();return tmBaseSetStage(n);};

const TM_AFTER={
 'X-P001':0,'s1-01':2,'s1-02':5,'X-P002':7,'s1-03':9,'s1-04':12,'s1-05':15,'s1-06':19,'s1-07':26,'s1-08':33,
 's2-01':3,'X-P003':5,'s2-09':7,'s2-02':9,'s2-03':16,'s2-04':21,'s2-05':25,'s2-06':29,'s2-07':34,'s2-08':36,'s2-10':41,'s2-11':47,'s2-12':55,'s2-13':72,
 'X-P004':0,'s3-02':6,'X-P005':9,'X-P006':12,'X-P006B':17,'s3-03':20,'s3-01':26,'s3-04':31,'s3-05':36,'s3-06':41,'s3-07':48,'s3-08':52,'s3-09':58,'s3-10':63,'s3-11':72,'s3-12':85,
 'd2-x1':6,'d2-x2':18,'d3-x1':12,'d4-x1':4,'d4-x2':4,'d4-x3':12,'d4-x4':40
};
function tmAgo(min){min=Math.max(0,Math.floor(min));return min<1?'방금':min<60?min+'분':min<1440?Math.floor(min/60)+'시간':Math.floor(min/1440)+'일';}

function tmNum(v){if(typeof v==='number')return v;const m=String(v).replace(/,/g,'').match(/([\d.]+)(만)?/);return m?Math.round(parseFloat(m[1])*(m[2]?10000:1)):0;}
function tmScale(st,f){const [r,rt,l,v]=st;return [Math.round(r*f),Math.round(rt*f),Math.round(l*f),xCount(Math.max(1,Math.round(tmNum(v)*f)))];}
function tmAppear(p){const at=ST().stageAt?.[p.stage];if(at===undefined)return null;return at+(TM_AFTER[p.id]??0);}
const tmBaseXPosts=xPosts;xPosts=function(){const now=stAbs(),list=tmBaseXPosts();const timed=[],rest=[];for(const p of list){if(!p.stage||p.react||p.by==='me'){rest.push(p);continue;}const a=tmAppear(p);if(a===null||a>now)continue;const age=now-a,f=Math.min(1,Math.pow((age+1.5)/120,.75));timed.push({...p,ago:tmAgo(age),_at:a,stats:p.stats?tmScale(p.stats,f):p.stats});}
 timed.sort((x,y)=>y._at-x._at);const mine=rest.filter(p=>p.by==='me'),react=rest.filter(p=>p.react),other=rest.filter(p=>p.by!=='me'&&!p.react);return [...mine,...react,...timed,...other];};

const TM_TREND={'신유 열애설':10,'신유':15,'투어스':20,'사생팬':12,'소속사 입장':20,'신유 여친':30,'일상계':15};
const tmBaseExplore=xExploreBody;xExploreBody=function(){const now=stAbs(),hidden=X_TRENDS.filter(t=>t.stage&&TM_TREND[t.topic]!==undefined&&(ST().stageAt?.[t.stage]===undefined||ST().stageAt[t.stage]+TM_TREND[t.topic]>now));hidden.forEach(t=>{t._hold=t.stage;t.stage=99;});try{return tmBaseExplore();}finally{hidden.forEach(t=>t.stage=t._hold);}};

const tmBaseLive=xLive;xLive=function(list){const now=stAbs();return tmBaseLive(list).filter(n=>{if(/^sf\d+$/.test(n.id||'')){const at=ST().stageAt?.[n.stage];return at!==undefined&&at+12+Number(n.id.slice(2))*5<=now;}if(/^sd\d+$/.test(n.id||'')){const at=ST().stageAt?.[n.stage];return at!==undefined&&at+15+Number(n.id.slice(2))*4<=now;}if(n.kind!=='mention'||!n.post)return true;const p=X_POSTS.find(x=>x.id===n.post);if(!p||p.react)return true;const a=tmAppear(p);return a!==null&&a<=now;});};

const GAME_STORAGE=/^(unfinished-|iphone-story-|nv-real$|pause-clock$|x-live$|x-key-seen$|x-mine-g$|tus-(endings|pid|psig|wallpaper)$)/,GAME_SESSION=['lang-switch','ja-picked'];
extraActions.reset=()=>{try{stopCamera();stopRealTorch();}catch{}try{window.stCloseShots?.();}catch{}try{if(typeof galleryDB!=='undefined'&&galleryDB)galleryDB.close();}catch{}

 const carry=(()=>{try{return state.birthday?{version:3,name:state.name||'',familyName:state.familyName||'',birthday:state.birthday,noticeAck:state.noticeAck||''}:null;}catch{return null;}})();
 try{const keep=['tus-endings','tus-pid','tus-psig','unfinished-device-consent-v2','unfinished-nopass','unfinished-kk-custom-v1','unfinished-language-v1'];  for(const k of Object.keys(localStorage))if(GAME_STORAGE.test(k)&&!keep.includes(k))localStorage.removeItem(k);GAME_SESSION.forEach(k=>sessionStorage.removeItem(k)); localStorage.removeItem('s3.save');localStorage.setItem('s3.again','1'); if(prefs.assistiveTouch!==undefined||prefs.assistivePos)localStorage.setItem('unfinished-ios-preferences',JSON.stringify({assistiveTouch:prefs.assistiveTouch,assistivePos:prefs.assistivePos}));if(carry)localStorage.setItem('iphone-story-v2',JSON.stringify(carry));}catch{}

 try{localStorage.setItem('unfinished-reset-at',String(Date.now()));}catch{}try{Storage.prototype.setItem=function(){};}catch{}
 let left=0;const done=()=>{if(++left===2)location.reload();};for(const name of ['unfinished-device-gallery','unfinished-shots']){try{const req=indexedDB.deleteDatabase(name);req.onsuccess=req.onerror=req.onblocked=done;}catch{done();}}setTimeout(()=>location.reload(),1500);};

TM_AFTER['s2-09']=0;TM_AFTER['s3-02']=0;
