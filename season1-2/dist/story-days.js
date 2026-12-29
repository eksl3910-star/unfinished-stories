

const SV=()=>ST().s,SVN=k=>Number(SV()[k])||0;
let sdEndingCheck=()=>{};

for(const [k,v] of Object.entries({SY_TRUST:50,DH_BOND:15,YJ_BOND:15}))if(SV()[k+'_INIT']!==true){SV()[k]=(Number(SV()[k])||0)+v;SV()[k+'_INIT']=true;}
const bPublic=()=>!!SV().B_EXPOSED_AT;
Object.assign(STORY_NODES,{

 'KY-102':{conv:'sb',at:'10:35',lines:['대사 4795','대사 4796'],choices:[
  {t:'대사 4797',r:['대사 4798','대사 4799'],fx:{A_FOUND_SEEN:true,FRIEND_SUPPORT:1}},
  {t:'대사 4800',r:['대사 4801','대사 4802'],fx:{KNOW_LOCATION_DEBATE:true}},
  {t:'대사 4803',r:['대사 4804'],fx:{FRIEND_SUPPORT:1}}]},
 'DH-102':{conv:'dh',at:'11:00',lines:['대사 4805','대사 4806'],choices:[
  {t:'대사 4807',r:['대사 4808','대사 4809'],fx:{DH_BOND:4,COMPANY_PRESSURE:1}},
  {t:'대사 4810',r:['대사 4811','대사 4812'],fx:{DH_BOND:3}},
  {t:'대사 4813',r:['대사 4814','대사 4815'],fx:{DH_CHECKING:true,SY_RESP:2}},
  {t:'대사 4816',r:['대사 4817'],fx:{PLAYER_BOUNDARY:1}}]},
 'YJ-102':{conv:'yj',at:'11:20',lines:['대사 4818','대사 4819'],choices:[
  {t:'대사 4820',r:['대사 4821','대사 4822'],fx:{YJ_BOND:3,EVIDENCE:1}},
  {t:'대사 4823',r:['대사 4824','대사 4825'],fx:{YJ_BOND:4,EVIDENCE_HINT:true}},
  {t:'대사 4826',r:['대사 4827','대사 4828'],fx:{YJ_BOND:2,SAFETY_CHECK:true}},
  {t:'대사 4829',r:['대사 4781','대사 4830'],fx:{YJ_BOND:1}}]},
 'SY-104':{conv:'sy',at:'12:00',lines:['대사 4831','대사 318'],choices:[
  {t:'대사 4832',r:['대사 4833','대사 4834','대사 4835'],fx:{SY_RESP:3,SY_TRUST:1}},
  {t:'대사 4836',r:['대사 4837','대사 4838'],fx:{SY_TRUST:-3,SY_RESP:1}},
  {t:'대사 4839',r:['맞아','대사 4840'],fx:{SY_RESP:3,INFO_DENIAL_PLAN:true}},
  {t:'대사 4841',r:['대사 938','대사 4842'],fx:{PLAYER_BOUNDARY:3,SY_RESP:2}}]},
 'KY-103':{conv:'sb',at:'19:40',lines:['대사 4843','대사 4844'],choices:[
  {t:'대사 4845',r:['대사 4846','대사 4847'],fx:{FRIEND_SUPPORT:1}},
  {t:'대사 4848',r:['대사 4849','대사 4850'],fx:{B_EXISTS_KNOWN_TO_FRIEND:true}},
  {t:'대사 4851',r:['대사 4852'],fx:{EVIDENCE_HINT:true}}]},

 'SMS-101':{conv:'agency',at:'11:20',lines:[`안녕하세요. ${AGENCY_NAME} 담당자입니다.`,'대사 4853'],choices:[
  {t:'대사 4854',r:['대사 4855'],fx:{COMPANY_PRESSURE:3,COMPANY_CONTESTED:true}},
  {t:'대사 4856',r:['대사 4857'],fx:{COMPANY_PRESSURE:4,REQUEST_CORRECTION:true}},
  {t:'대사 4858',r:['대사 4859'],fx:{PLAYER_BOUNDARY:2}},
  {t:'대사 4860',r:['대사 4861'],fx:{PLAYER_BOUNDARY:2,COMPANY_REPLY_BLOCKED:true}}]},
 'SY-105':{conv:'sy',at:'12:00',lines:['대사 4862','대사 4863','대사 4864'],choices:[
  {t:'대사 4865',r:['응','대사 4866'],fx:{SY_RESP:6,SY_TRUST:2,REQUEST_SY_ADMIT:true}},
  {t:'대사 4867',r:['대사 4868','대사 4869'],fx:{SY_RESP:5,PLAYER_BOUNDARY:2}},
  {t:'대사 4870',r:['대사 4871','대사 4872'],fx:{SY_TRUST:6,SY_RESP:2}},
  {t:'대사 4873',r:['대사 4874','대사 4875'],fx:{PLAYER_BOUNDARY:8,BREAKUP_STATED:true,SY_TRUST:-6,SY_RESP:2}}]},
 'DH-103':{conv:'dh',at:'14:10',lines:['대사 4876','대사 4877'],choices:[
  {t:'대사 4878',r:['대사 4879','대사 4880'],fx:{DH_BOND:4,INFO_DRAFT_HINT:true}},
  {t:'대사 4881',r:['대사 4882','대사 4883'],fx:{INFO_DRAFT_HINT:true,DH_BOND:2}},
  {t:'대사 4884',r:['대사 4885','대사 4886'],fx:{DH_BOND:5,DRAFT_REQUESTED:true}},
  {t:'대사 4887',r:['대사 4888','대사 4889'],fx:{PLAYER_BOUNDARY:1}}]},
 'YJ-103':{conv:'yj',at:'15:30',lines:()=>bPublic()?['대사 4890','대사 4891']:['대사 4892','대사 4893'],choices:[
  {t:'대사 4894',r:['대사 4895','대사 4896'],fx:{YJ_BOND:4,PRIVATE_RELEASE_WARNING_SEEN:true,PRIVATE_RELEASE_ANNOUNCED:true}},
  {t:'대사 4897',r:['대사 4898','대사 4899'],fx:{YJ_BOND:5,ALTERNATIVE_DISCLOSURE_HINT:true}},
  {t:'대사 4900',r:['대사 4901','대사 4902'],fx:{YJ_BOND:6}},
  {t:'대사 4903',r:['대사 4904'],fx:{YJ_BOND:1,PLAYER_BOUNDARY:2}}]},
 'SY-106':{conv:'sy',at:'21:40',lines:()=>bPublic()?[SV().PRIVATE_RELEASE_ANNOUNCED?'대사 4905':'대사 4906','대사 4907']:['대사 4908','대사 4909'],choices:[
  {t:'대사 4910',r:()=>bPublic()?['맞아','대사 4911']:['맞아','대사 4912'],fx:{SY_RESP:6,SY_TRUST:-2}},
  {t:'대사 4913',r:['맞아','대사 4914'],fx:{SY_RESP:5,COMPANY_PRESSURE:2}},
  {t:'대사 4915',r:['대사 4916','대사 4917'],fx:{SY_TRUST:6,SY_RESP:4}},
  {t:'대사 4918',r:['대사 938','대사 4919'],fx:{PLAYER_BOUNDARY:3,SY_RESP:2}}]},
 'DH-104':{conv:'dh',at:'22:05',lines:()=>bPublic()?['대사 4920','대사 4921']:['대사 4922','대사 4923'],choices:[
  {t:'대사 4924',r:['대사 4925','대사 4926'],fx:{DH_BOND:3,COMPANY_PRESSURE:1}},
  {t:'대사 4927',r:['대사 4928','대사 4929'],fx:{DH_BOND:4}},
  {t:'대사 4930',r:['대사 4931','대사 4932'],fx:{DH_BOND:5}},
  {t:'대사 4933',r:['대사 4934','대사 4935'],fx:{DH_BOND:2,PLAYER_BOUNDARY:1}}]},

 'DH-105':{conv:'dh',at:'13:10',lines:['대사 4936','대사 4937','대사 4938'],choices:[
  {t:'대사 4939',r:['대사 4940','대사 4941'],fx:{INFO_DRAFT:true,EVIDENCE:2,DH_BOND:2}},
  {t:'대사 4942',r:['대사 4943','대사 4944'],fx:{INFO_DRAFT:true,EVIDENCE:2,DRAFT_FILE:true,DRAFT_FROM_DH:true,DH_BOND:3}},
  {t:'대사 4945',r:['대사 1198','대사 4946'],fx:{INFO_DRAFT:true,EVIDENCE:1,DH_BOND:4}},
  {t:'대사 4947',r:['대사 4948','대사 4949'],fx:{INFO_DRAFT_HINT:true,PLAYER_BOUNDARY:1}}]},
 'SY-107':{conv:'sy',at:'15:00',lines:['...'],choices:[
  {t:'대사 4950',r:['대사 4951','대사 4952'],fx:{SY_RESP:2,INFO_DENIAL_PLAN:true},next:'SY-108'},
  {t:'대사 4953',r:['대사 4954','대사 4955'],fx:{SY_RESP:4,SY_TRUST:1},next:'SY-108'},
  {t:'대사 4956',r:['대사 4957','대사 4958'],fx:{SY_RESP:4},next:'SY-108'}]},
 'SY-108':{conv:'sy',at:'15:20',lines:['대사 4959','대사 4960'],choices:[
  {t:'대사 4961',r:['대사 4962','대사 4963'],fx:{REQUEST_SY_ADMIT:true,SY_RESP:8,COMPANY_PRESSURE:3}},
  {t:'대사 4964',r:['대사 4965','대사 4966'],fx:{REQUEST_CORRECTION:true,SY_RESP:7,SY_TRUST:3,KEEP_PRIVATE_INTENT:true}},
  {t:'대사 4967',r:['대사 4968','대사 4969'],fx:{PLAYER_BOUNDARY:4,SY_RESP:4}},
  {t:'대사 4970',r:['대사 1099','대사 4971'],fx:{BREAKUP_STATED:true,PLAYER_BOUNDARY:8,SY_TRUST:-6,SY_RESP:4}}]},
 'KY-104':{conv:'sb',at:'17:30',lines:['대사 4972','대사 4973'],choices:[
  {t:'대사 4974',r:['대사 4975','대사 4976'],fx:{}},
  {t:'대사 4977',r:['대사 4978','대사 4979'],fx:{KEEP_PRIVATE_INTENT:true,FRIEND_SUPPORT:1}},
  {t:'대사 4980',r:['대사 4981','대사 4982'],fx:{PRIVATE_RELEASE_WARNING_SEEN:true}}]},
 'YJ-105':{conv:'yj',at:'20:10',lines:()=>['대사 4983','대사 4984',...(SVN('YJ_BOND')>=34&&!SV().BREAKUP_STATED?['대사 4985']:[])],choices:[
  {t:'대사 4986',r:['대사 4987','대사 4988'],fx:{YJ_BOND:6}},
  {t:'대사 4989',r:['대사 4990','대사 4991'],fx:{YJ_BOND:4}},
  {t:'대사 4992',r:['대사 4993','대사 4994'],fx:{YJ_BOND:5}},
  {t:'대사 4995',r:['대사 4996'],fx:{YJ_BOND:4}}]},
 'SMS-102':{conv:'agency',at:'18:40',lines:()=>bPublic()?['대사 4997','대사 4998']:['대사 4999','대사 5000'],choices:[
  {t:'대사 5001',r:['대사 5002'],fx:{REQUEST_CORRECTION:true,COMPANY_PRESSURE:5}},
  {t:'대사 5003',r:['대사 5004'],fx:{COMPANY_PRESSURE:4,PUBLIC_HEAT:2}},
  {t:'대사 5005',r:['대사 5006'],fx:{COMPANY_FORMAL_CHANNEL:true,EVIDENCE:1}}]},

 'SY-109':{conv:'sy',at:'11:00',lines:()=>SVN('SY_RESP')>=12||SV().REQUEST_SY_ADMIT||SV().REQUEST_CORRECTION?['대사 5007','대사 5008']:['대사 5009','대사 5010'],choices:[
  {t:'대사 5011',r:['대사 5012'],fx:{REQUEST_SY_ADMIT:true,SY_RESP:5,COMPANY_PRESSURE:2}},
  {t:'대사 5013',r:['대사 938','대사 5014'],fx:{REQUEST_CORRECTION:true,KEEP_PRIVATE_INTENT:true,SY_RESP:4}},
  {t:'대사 5015',r:['대사 5016'],fx:{COMPANY_PRESSURE:1,SY_RESP:3,PLAYER_BOUNDARY:1}},
  {t:'대사 5017',r:['대사 4745','대사 5018'],fx:{PLAYER_BOUNDARY:5,BREAKUP_STATED:true}}]},
 'KY-105':{conv:'sb',at:'11:40',lines:['대사 5019','대사 5020'],choices:[
  {t:'대사 5021',r:['대사 5022'],fx:{COMPANY_PRESSURE:2,PLAYER_BOUNDARY:1,PLAYER_SELF_ACTION:true}},
  {t:'대사 5023',r:['대사 5024'],fx:{INDEPENDENCE_INTENT:true}},
  {t:'대사 5025',r:['대사 5026'],fx:{SY_TRUST:2,RECONCILE_HINT:true}}]},
 'DH-106':{conv:'dh',at:'13:00',lines:()=>['대사 5027','대사 5028',SVN('DH_BOND')>=34&&SV().BREAKUP_STATED?'대사 5029':'대사 5030'],choices:[
  {t:'대사 5031',r:['대사 5032'],fx:{DH_BOND:7,DH_FUTURE_OPEN:true}},
  {t:'대사 5033',r:['대사 5034','대사 5035'],fx:{DH_BOND:5,DH_FUTURE_OPEN:true}},
  {t:'대사 5036',r:['대사 5037'],fx:{PLAYER_BOUNDARY:3,DH_FUTURE_OPEN:false}},
  {t:'대사 5038',r:['대사 5039'],fx:{DH_FRIEND_ONLY:true,DH_BOND:1}}]},
 'YJ-106':{conv:'yj',at:'13:30',lines:()=>['대사 5040','대사 5041',SVN('YJ_BOND')>=34&&SV().BREAKUP_STATED?'대사 5042':'대사 5043'],choices:[
  {t:'대사 5044',r:['대사 5045'],fx:{YJ_BOND:7,YJ_FUTURE_OPEN:true}},
  {t:'대사 5046',r:['대사 5047'],fx:{YJ_BOND:7,YJ_FUTURE_OPEN:true}},
  {t:'대사 5048',r:['대사 5049'],fx:{PLAYER_BOUNDARY:3,YJ_FUTURE_OPEN:false}},
  {t:'대사 5050',r:['대사 5051'],fx:{YJ_FRIEND_ONLY:true,YJ_BOND:1}}]},
 'SY-110A':{conv:'sy',at:'16:30',lines:['대사 967','대사 5052'],choices:[
  {t:'대사 5053',r:['대사 5054'],fx:{RECONCILE_INTENT:true,SY_TRUST:6}},
  {t:'대사 5055',r:['대사 5056','대사 5057'],fx:{PLAYER_BOUNDARY:4}},
  {t:'대사 5058',r:['대사 938','대사 5059'],fx:{BREAKUP_CONFIRMED:true,PLAYER_BOUNDARY:6}}]},
 'SY-110B':{conv:'sy',at:'16:30',lines:['대사 5060','대사 5061'],choices:[
  {t:'대사 5062',r:['대사 5063'],fx:{PLAYER_SELF_ACTION:true,PLAYER_BOUNDARY:3}},
  {t:'대사 5064',r:['대사 5065'],fx:{SY_RESP:3,LAST_CHANCE:true}},
  {t:'대사 5066',r:['대사 5067'],fx:{SY_TRUST:-5,PLAYER_BOUNDARY:4}},
  {t:'대사 2615',r:['대사 4745'],fx:{BREAKUP_CONFIRMED:true,PLAYER_BOUNDARY:5}}]},
 'DH-107':{conv:'dh',at:'19:00',lines:['대사 5068','대사 5069'],choices:[
  {t:'대사 5070',r:['대사 5071','대사 5072'],fx:{DOHUN_DATE_ACCEPTED:true}},
  {t:'대사 5073',r:['대사 5074'],fx:{DOHUN_MISSED:true}},
  {t:'대사 5075',r:['대사 5076'],fx:{DH_FRIEND_ONLY:true}}]},
 'YJ-107':{conv:'yj',at:'19:30',lines:['대사 671','대사 5077'],choices:[
  {t:'대사 5078',r:['대사 5079','대사 5080'],fx:{YOUNGJAE_DATE_ACCEPTED:true}},
  {t:'대사 5081',r:['대사 5082'],fx:{YOUNGJAE_MISSED:true}},
  {t:'대사 5083',r:['대사 5084'],fx:{YJ_FRIEND_ONLY:true}}]},

 'SY-19':{conv:'sy',lines:['대사 669','대사 5085','대사 5086','대사 5087'],choices:[
  {t:'대사 5088',r:['대사 5089','대사 5090'],fx:{HIDDEN_19_TALK:1}},
  {t:'대사 5091',r:['대사 5092'],fx:{HIDDEN_19_TALK:2}},
  {t:'대사 5093',r:['응','대사 5094'],fx:{HIDDEN_19_TALK:3}}]}
});

const STORY_DAYS={
 1:{start:'09:40',req:['KY-102','DH-102','YJ-102','SY-104'],events:[
  {id:'d1-found',after:['day',50],clock:'10:20',stage:3,banner:['x','대사 3568','대사 5095']},
  {id:'d1-x',after:['d1-found',35],banner:['x','대사 3719','대사 5096']},
  {id:'d1-sb',after:['d1-found',55],node:'KY-102'},
  {id:'d1-dh',after:['KY-102',20],or:['d1-sb',60],node:'DH-102'},
  {id:'d1-yj',after:['d1-dh',18],node:'YJ-102'},
  {id:'d1-sy',after:['d1-yj',25],node:'SY-104'},
  {id:'d1-sb2',after:['SY-104',30],or:['d1-sy',90],node:'KY-103'}]},
 2:{start:'10:50',stage:4,req:['SY-105','DH-103','YJ-103','SY-106','SMS-101'],events:[
  {id:'d2-notice',after:['day',8],clock:'11:00',banner:['weverse','TWS','대사 5097']},
  {id:'d2-sms',after:['d2-notice',20],node:'SMS-101'},
  {id:'d2-sy',after:['d2-sms',20],node:'SY-105'},
  {id:'d2-dh',after:['SY-105',25],or:['d2-sy',80],node:'DH-103'},
  {id:'d2-yj',after:['DH-103',20],or:['d2-dh',80],node:'YJ-103'},
  {id:'d2-sy2',after:['YJ-103',40],or:['d2-yj',100],node:'SY-106'},
  {id:'d2-dh2',after:['SY-106',20],node:'DH-104'}]},
 3:{start:'12:40',stage:5,req:['SY-108','KY-104','YJ-105','SMS-102'],events:[
  {id:'d3-dh',after:['day',12],need:['INFO_DRAFT_HINT','DRAFT_REQUESTED'],node:'DH-105'},
  {id:'d3-sy',after:['day',70],or:['DH-105',20],node:'SY-107'},
  {id:'d3-sb',after:['SY-108',8],or:['d3-sy',60],node:'KY-104'},
  {id:'d3-sms',after:['d3-sb',30],node:'SMS-102'},
  {id:'d3-yj',after:['SMS-102',25],or:['d3-sms',80],node:'YJ-105'}]},
 4:{start:'10:30',stage:6,req:[],events:[
  {id:'d4-sy',after:['day',10],node:'SY-109'},
  {id:'d4-sb',after:['SY-109',25],or:['d4-sy',80],node:'KY-105'},
  {id:'d4-dh',after:['KY-105',20],or:['d4-sb',70],node:'DH-106'},
  {id:'d4-yj',after:['DH-106',20],or:['d4-dh',70],node:'YJ-106'},
  {id:'d4-decide',after:['YJ-106',30],or:['d4-yj',90],decide:true}]}
};

STORY_DAYS[0]={req:['SY-103','DH-101','YJ-101']};

function stResolve(v){return typeof v==='function'?v():v;}
stDeliver=function(id){const s=ST(),node=STORY_NODES[id];if(!node||s.nodes[id])return;s.nodes[id]={deliveredAt:Date.now()};if(node.at)stSetClock(node.at);const t0=Date.now()+600;stResolve(node.lines).forEach((text,i)=>{const n0=(s.log[node.conv]||[]).length;stPush(node.conv,'them',text,t0+i*1700);const m0=s.log[node.conv]?.[n0];if(m0)m0.node=id;});save();};
stChoose=function(id,idx){const s=ST(),node=STORY_NODES[id],ch=node?.choices[idx];if(!ch||!s.nodes[id]||s.nodes[id].answeredAt)return;const now=Date.now();s.nodes[id].answeredAt=now;s.nodes[id].choice=idx;stPush(node.conv,'me',ch.t,now);stResolve(ch.r).forEach((text,i)=>{const n0=(s.log[node.conv]||[]).length;stPush(node.conv,'them',text,now+2200+i*1500);const m0=s.log[node.conv]?.[n0];if(m0)m0.node=id+'-r';});stApply(ch.fx);if(ch.next)s.next.push({node:ch.next,at:now+(ch.delay||9)*1000});save();stRefresh(true);};
const sdBaseRef=stRef;stRef=function(key){if(key==='day')return ST().dayStartedAt||0;return sdBaseRef(key);};
const sdBaseEvents=stEvents;
stEvents=function(){const s=ST();if(s.overnight){if(Date.now()-s.overnight>8000){sdNewDay();lock();}return;}if(s.ending){sdEndingCheck();return;}if(!s.day){sdBaseEvents();}else{const now=Date.now(),day=STORY_DAYS[s.day];for(const ev of day?.events||[]){if(s.fired[ev.id])continue;if(ev.need){const needs=Array.isArray(ev.need)?ev.need:[ev.need];if(!needs.some(k=>s.s[k])){continue;}}const a=stRef(ev.after[0]),o=ev.or?stRef(ev.or[0]):0;if((a&&now>=a+ev.after[1]*1000)||(o&&now>=o+ev.or[1]*1000))sdFire(ev);}s.next=s.next.filter(n=>{if(now<n.at)return true;stDeliver(n.node);return false;});}
 sdDayCheck();sdEndingCheck();};
function sdFire(ev){const s=ST();s.fired[ev.id]=Date.now();if(ev.clock)stSetClock(ev.clock);if(ev.stage)setStoryStage(ev.stage);if(ev.banner&&!floodDnd())floodBanner(...ev.banner);if(ev.node)stDeliver(ev.node);if(ev.hidden19)sdHidden19();if(ev.decide)sdDecide();save();}

const sdBaseDeliver=stDeliver;stDeliver=function(id){if(id==='SY-107'&&!(SV().INFO_DRAFT||SV().INFO_DRAFT_HINT))return sdBaseDeliver('SY-108');if(id==='DH-105'&&SV().DRAFT_FILE===undefined){}sdBaseDeliver(id);};
function sdDayCheck(){const s=ST();if(s.overnight||s.ending)return;const day=STORY_DAYS[s.day];if(!day||s.day>=4)return;const done=day.req.every(id=>!STORY_NODES[id]||s.nodes[id]?.answeredAt||(id==='SY-107'));const busy=Object.values(s.log).some(l=>l.some(x=>x.showAt>Date.now()))||s.ringing;const since=s.dayStartedAt||s.startedAt;const timeout=Date.now()-since>20*60*1000;
 if((done&&!busy)||(timeout&&!busy)){if(!s.dayDoneAt){s.dayDoneAt=Date.now();save();}if(Date.now()-s.dayDoneAt>40000)sdOvernight();}}
function sdOvernight(){const s=ST();s.overnight=Date.now();save();const fade=document.createElement('div');fade.className='st-sleep';$('.glass').append(fade);requestAnimationFrame(()=>fade.classList.add('on'));setTimeout(()=>{if(ST().overnight)sdNewDay();lock();setTimeout(()=>{fade.classList.remove('on');setTimeout(()=>fade.remove(),900);},600);},1800);}
function sdNewDay(){const s=ST();s.day=(s.day||0)+1;s.overnight=0;s.dayDoneAt=0;s.dayStartedAt=Date.now();const d=STORY_DAYS[s.day];const [h,m]=d.start.split(':').map(Number);s.clock={base:h*60+m,at:Date.now()};if(d.stage)setStoryStage(d.stage);if(s.day===3){if(SV().DRAFT_FILE)SV().DRAFT_FILE_READY=true;sdHidden19();}save();}

function sdDecide(retry){const s=SV();let kind='';if(s.REQUEST_SY_ADMIT&&SVN('SY_RESP')>=12&&SVN('COMPANY_PRESSURE')>=6)kind='admit';else if(s.REQUEST_CORRECTION&&(SVN('SY_RESP')>=10||(SVN('EVIDENCE')>=4&&SVN('COMPANY_PRESSURE')>=8)))kind='correct';else if(SVN('SY_RESP')>=20&&SVN('SY_TRUST')>=55&&SVN('COMPANY_PRESSURE')>=6)kind=s.REQUEST_SY_ADMIT&&!s.KEEP_PRIVATE_INTENT?'admit':'correct';else if(retry&&(SVN('SY_RESP')>=10||SVN('COMPANY_PRESSURE')>=10))kind='correct';
 if(kind){s.W_N003=kind;s.COMPANY_CORRECTED=true;if(kind==='admit')s.SY_ADMIT=true;stSetClock('16:00');if(!floodDnd())floodBanner('weverse','TWS',kind==='admit'?'대사 5098':'대사 2998');ST().next.push({node:'SY-110A',at:Date.now()+25000});}
 else{s.W_N003='none';ST().next.push({node:'SY-110B',at:Date.now()+15000});}save();}

STORY_NOTICES.push(
 {id:'W-N002',stage:4,day:2,date:'11:00',title:'대사 5097',get body(){return bPublic()?`안녕하세요. ${AGENCY_NAME}대사 5099`:`안녕하세요. ${AGENCY_NAME}대사 5100`;}},
 {id:'W-N003',stage:6,day:4,date:'16:00',when:()=>['admit','correct'].includes(SV().W_N003),get title(){return SV().W_N003==='admit'?'대사 5098':'대사 2998';},get body(){return SV().W_N003==='admit'?`안녕하세요. ${AGENCY_NAME}대사 5101`:`안녕하세요. ${AGENCY_NAME}대사 5102`;}}
);

X_POSTS.push(
 {id:'d2-x1',stage:4,by:'s_moon',ago:'12분',text:'대사 5103',stats:[220,3310,5120,'61만']},
 {id:'d2-x2',stage:4,by:'s_cool',ago:'20분',text:'대사 5104',stats:[180,5520,12030,'88만']},
 {id:'d3-x1',stage:5,by:'s_ana',ago:'30분',text:'대사 5105',stats:[402,2210,3310,'49만']},
 {id:'d4-x1',stage:6,by:'s_ent',ago:'방금',when:()=>SV().W_N003==='admit',text:'대사 5106',stats:[3310,22010,18830,'520만']},
 {id:'d4-x2',stage:6,by:'s_ent',ago:'방금',when:()=>SV().W_N003==='correct',text:'대사 5107',stats:[2210,15530,14420,'390만']},
 {id:'d4-x3',stage:6,by:'s_tw42',ago:'5분',when:()=>['admit','correct'].includes(SV().W_N003),text:'대사 5108',stats:[120,2210,9930,'70만']},
 {id:'d4-x4',stage:6,by:'s_yuyu',ago:'1시간',when:()=>SV().W_N003==='none',text:'대사 5109',stats:[220,3310,8840,'58만']}
);
const sdBaseXPosts=xPosts;xPosts=function(){return sdBaseXPosts().filter(p=>!p.when||p.when());};
STORY_NEWS.push({id:'N-005',stage:6,day:4,when:()=>['admit','correct'].includes(SV().W_N003),outlet:'대사 1810',reporter:'대사 1811',time:'16:12',get title(){return SV().W_N003==='admit'?'대사 5110':'대사 5111';},body:['대사 5112','대사 5113'],comments:[['대사 4249','6.1천'],['대사 5114','4.8천']]});
const sdBaseNews=stNewsLive;stNewsLive=function(){return sdBaseNews().filter(n=>!n.when||n.when());};

const X_OWN=[['X-OWN-01','대사 5115',{X_PUBLIC_REPLY:'deny_stalker',COMPANY_PRESSURE:3,PUBLIC_HEAT:4}],['X-OWN-02',`${AGENCY_NAME}대사 5116`,{X_PUBLIC_REPLY:'correction',REQUEST_CORRECTION:true,COMPANY_PRESSURE:6,PUBLIC_HEAT:5}],['X-OWN-03','대사 5117',{X_PUBLIC_REPLY:'evidence',PHOTO_SHARED:true,PUBLIC_HEAT:15,COMPANY_PRESSURE:7,EVIDENCE:2},'PHOTO_4CUT_FOUND'],['X-OWN-04','대사 5118',{X_PUBLIC_REPLY:'silence',PUBLIC_HEAT:1}]];
const sdBaseComposer=xComposer;xComposer=function(mode='post',id=''){sdBaseComposer(mode,id);if(mode!=='post'||xStage()<2||window.TUS_STORY===2)return;const box=O.querySelector('.x-compose-sheet');box?.insertAdjacentHTML('beforeend',`<div class="x-presets">${X_OWN.filter(o=>!o[3]||SV()[o[3]]).map(o=>B('x-preset',esc(o[1]),`data-id="${o[0]}"`)).join('')}</div>`);};
extraActions['x-preset']=id=>{const o=X_OWN.find(x=>x[0]===id),t=$('#x-compose-text');if(!o||!t)return;t.value=o[1];t.dispatchEvent(new Event('input'));};
const sdBasePublish=extraActions['x-publish'];extraActions['x-publish']=(...a)=>{const t=$('#x-compose-text')?.value.trim(),o=X_OWN.find(x=>x[1]===t);if(o&&!SV()['DONE_'+o[0]]){SV()['DONE_'+o[0]]=true;stApply(o[2]);save();}return sdBasePublish(...a);};

ST_FILES.push({id:'file-draft',folder:'다운로드',name:'입장문_1차안_가림.pdf',offset:3,stage:5,need:'DRAFT_FILE',text:"대사 5119"},
 {id:'file-draft-sy',folder:'다운로드',name:'입장문_1차안.pdf',offset:3,stage:5,need:'DRAFT_SENT_sy',text:"대사 5119"});
