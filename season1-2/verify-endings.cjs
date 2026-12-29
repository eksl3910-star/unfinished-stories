// Ending check: plays the whole story (D0-D4) on a fake clock once per ending with a choice plan,
// and fails if any of the endings can no longer be reached. Run by deploy.sh.
//   node verify-endings.cjs            all endings
//   node verify-endings.cjs --play <plan json> [19]   one playthrough (used internally)
const {execFileSync}=require('child_process');
if(process.argv[2]==='--play'){
 const plan=JSON.parse(process.argv[3]||'{}'),hidden=process.argv[4]==='19';
 const {run,adv}=require('./verify-story.cjs');
 run(`state.birthday='03-07';state.name='테스트';state.noticeAck=NOTICE_PHRASE;deviceUnlocked=true;`);
 const C=JSON.parse(run('JSON.stringify(ST_CONV_ORDER)')).concat(['agency']);let shared=false;
 for(let i=0;i<6000;i++){adv(4000);run('stTick()');
  const s=JSON.parse(run('JSON.stringify({o:ST().overnight,r:ST().ringing&&ST().ringing.id,e:ST().ending,d:ST().day,t:ST().titleAt})'));
  /* what a player does between chats: the overnight fade ends the day, they decline calls, look at their own Instagram (D1) and private account (D2) */
  if(s.o)run('sdNewDay()');run('ST().s.IG_PROFILE_SEEN=true;if(ST().day>=2)ST().s.B_VISITED=true;');
  if(s.r)run(`extraActions['st-call-decline']&&extraActions['st-call-decline']();if(ST().ringing)stEndCall(true)`);
  if(hidden&&!shared&&s.d===3){run(`extraActions['st-share-to']('sy',{dataset:{photo:'SH-19'}})`);shared=true;}
  for(const c of C){const p=run(`stPendingNode('${c}')`);if(!p)continue;const vis=JSON.parse(run(`JSON.stringify(STORY_NODES['${p}'].choices.map((x,i)=>x.hide?-1:i).filter(i=>i>=0))`));
   let k=plan[p]!==undefined?plan[p]:vis[0];if(!vis.includes(k))k=vis[0];run(`stChoose('${p}',${k})`);}
  /* END-09: the 소장 is filed on the in-game 전자소송 site (ecfs.js); the plan's ECFS is the evidence score it was filed with */
  if(plan.ECFS)run(`if(ST().nodes['SB-SUE']?.answeredAt&&!SV().SUE_FILED){SV().SUE_FILED=Date.now();SV().SUE_SCORE=${Number(plan.ECFS)};SV().SUE_ITEMS=[];save();}`);
  if(s.e&&s.t&&Date.now()>s.t)break;}
 console.log(JSON.stringify({flags:JSON.parse(run('JSON.stringify(Object.fromEntries(Object.entries(SV()).filter(([k])=>/CORRECT|RECONCILE|BREAKUP|SELF|X_PUBLIC|EVIDENCE|TRUST|ADMIT|LAST/.test(k))))')),ending:run('ST().ending')||null,card:!!run(`(seTitle(),!!document.querySelector)`)}));
 return;}
const DH={'DH-101':2,'DH-102':0,'DH-103':2,'DH-104':2,'DH-105':2},YJ={'YJ-101':0,'YJ-102':1,'YJ-103':2,'YJ-105':0},cold={'SY-110A':2,'SY-110B':1};
const PLANS={
 'END-01':[{}],
 'END-02':[{'SY-105':2,'SY-108':1,'SY-109':1,'SMS-101':1,'SMS-102':0,'SY-110A':0}],
 'END-03':[{...DH,...cold,'DH-106':0,'YJ-106':2,'DH-107':0}],
 'END-04':[{...DH,...cold,'DH-106':0,'YJ-106':2,'DH-107':1}],
 'END-05':[{...YJ,...cold,'YJ-106':1,'DH-106':2,'YJ-107':0}],
 'END-06':[{...YJ,...cold,'YJ-106':1,'DH-106':2,'YJ-107':2}],
 'END-07':[{'SY-110A':1,'DH-106':2,'YJ-106':2}],
 'END-08':[{'SMS-101':3,'SMS-102':2,'SY-105':2,'SY-108':2,'SY-109':3,'SY-103':3,'SY-101':3,'SY-110B':2,'DH-106':2,'YJ-106':2,'DH-101':0,'YJ-101':2,'KY-105':1,'DH-105':3}],
 'END-09':[{'SMS-101':3,'SMS-102':2,'SY-105':2,'SY-108':2,'SY-109':3,'SY-103':3,'SY-101':3,'SY-110B':0,'SB-SUE':0,'DH-106':2,'YJ-106':2,'DH-101':0,'YJ-101':2,ECFS:3}],
 'END-19':[{},'19']};
let bad=0;
for(const [want,[plan,h]] of Object.entries(PLANS)){let got='?';try{got=JSON.parse(execFileSync('node',[__filename,'--play',JSON.stringify(plan),h||''],{encoding:'utf8',cwd:__dirname}).trim().split('\n').pop()).ending;}catch(e){got='error: '+e.message.split('\n')[0];}
 const ok=got===want;if(!ok)bad++;console.log((ok?'OK   ':'FAIL ')+want+(ok?'':' (got '+got+')'));}
if(bad)process.exitCode=1;
