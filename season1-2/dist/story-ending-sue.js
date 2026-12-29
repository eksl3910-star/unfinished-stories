

(()=>{if(!window.TUS_SUE)return;

STORY_NODES['SB-SUE']={conv:'sb',at:'18:40',lines:['대사 5259','대사 5260','대사 5261','대사 5262'],
 choices:[
  {t:'대사 5263',more:['대사 5264'],r:['ㅇㅋ','대사 5265','대사 5266','대사 5267'],fx:{SUE_INTENT:true,PLAYER_BOUNDARY:3}},
  {t:'대사 5268',r:['대사 5269','대사 5270','대사 5271'],fx:{SUE_INTENT:true}},
  {t:'대사 5272',r:['대사 325','대사 5273'],fx:{SUE_DECLINED:true}}]};
const sueReady=sv=>!sv.COMPANY_CORRECTED&&sv.PLAYER_SELF_ACTION&&Number(sv.EVIDENCE)>=3&&ST().nodes['SY-110B']?.answeredAt&&ST().nodes['SY-110B'].choice===0;

END_TITLES['END-09']='대사 5274';

delete END_SCENES['END-09'];

STORY_NODES['SB-WIN']={conv:'sb',lines:['대사 5275'],choices:[
 {t:'대사 5276',more:['대사 5277','대사 5278'],r:['대사 5279','대사 5280','대사 5281','대사 5282']},
 {t:'대사 5283',more:['대사 5284','대사 5285'],r:['ㅠㅠㅠㅠ','대사 5286','대사 5287','대사 5288']},
 {t:'대사 5289',more:['대사 5290'],r:['…진짜?','대사 5291','대사 5292','대사 5293']}]};
{const meta=Object.entries(END_META);for(const k of Object.keys(END_META))delete END_META[k];
 for(const [k,v] of meta){END_META[k]=v;if(k==='END-08')END_META['END-09']=['해피','승소','대사 5294','#4fc3a1'];}}

const choose0=seChooseEnding;seChooseEnding=function(){const r=choose0.apply(this,arguments),sv=SV();
 if(sv.SUE_INTENT&&sv.SUE_FILED&&Number(sv.SUE_SCORE)>=3&&!sv.COMPANY_CORRECTED&&!['END-19','END-03','END-04','END-05','END-06'].includes(r))return 'END-09';return r;};

const check0=seEndingCheck;seEndingCheck=function(){const s=ST(),sv=SV();
 if(!s.ending&&!s.endingAt&&s.day===4&&sueReady(sv)){if(!s.nodes['SB-SUE']){if(!Object.values(s.log||{}).some(l=>l.some(x=>x.showAt>Date.now())))stDeliver('SB-SUE');return;}
  if(!s.nodes['SB-SUE'].answeredAt)return;

  if(sv.SUE_INTENT){const since=Date.now()-s.nodes['SB-SUE'].answeredAt,ok=sv.SUE_FILED&&Number(sv.SUE_SCORE)>=3,busy=Object.values(s.log||{}).some(l=>l.some(x=>x.showAt>Date.now()&&x.showAt<Date.now()+60000));
   if(!ok&&since<360000){if(!busy){const say=(k,lines)=>{if(sv[k])return;sv[k]=Date.now();const t0=Date.now()+800;lines.forEach((t,i)=>stPush('sb','them',t,t0+i*1600));save();};
     if(!sv.SUE_FILED&&since>60000)say('SUE_NUDGE',['대사 5295','대사 5296']);
     if(sv.SUE_FILED&&Number(sv.SUE_SCORE)<3)say('SUE_NUDGE_WEAK',['대사 5297','대사 5298','대사 5299']);}return;}
   if(ok&&!sv.SUE_OK_SAID){sv.SUE_OK_SAID=Date.now();const t0=Date.now()+800;['냈어?','대사 5300','대사 5301'].forEach((t,i)=>stPush('sb','them',t,t0+i*1600));save();return;}
   if(busy)return;}}
 return check0.apply(this,arguments);};

const PAY=20000000,COURT='+82 2-3480-1100';
const caseNo=()=>SV().SUE_CASE||'2026가단5091853';
const smsText=()=>`대사 5302 ${caseNo()} 대사 5303`;
const tr=k=>{try{return I18N.t(k);}catch(e){return k;}};

function courtThread(){const at=SV().SUE_SMS;if(!at||typeof SMS_THREADS==='undefined'||SMS_THREADS.some(t=>t.id==='s-court'))return;
 const m=SV().SUE_SMS_CLOCK??(typeof stMinutes==='function'?stMinutes():null),lab=m!=null&&typeof stLabel==='function'?stLabel(m):'';
 const d=typeof stDayDate==='function'?stDayDate(ST().day||0):new Date();
 SMS_THREADS.unshift({id:'s-court',from:COURT,kind:'SMS',list:lab,unread:!(state.smsRead||[]).includes('s-court'),lines:[['time',`${d.getMonth()+1}월 ${d.getDate()}일 (${'일월화수목금토'[d.getDay()]}) ${lab}`],['m',smsText()]]});
 if(typeof I18N!=='undefined'){const ko=smsText().replaceAll('{name}',state.name||'고객');I18N.register('ja',{[ko]:`대사 5304 ${state.name||''}様、${caseNo()} 대사 5305`});
  I18N.register('zh-CN',{[ko]:`대사 5306 ${state.name||''}您好，${caseNo()} 대사 5307`});
  I18N.register('en',{[ko]:`[Web]\n[Courts of Korea] ${state.name||''}, the judgment in case ${caseNo().replace("가단","Gadan")} (damages) has been delivered.\nYou can read it on the e-Filing site under My Cases.\nhttps://ecfs.scourt.go.kr`});}}
courtThread();
{const run0=seRunEnding;seRunEnding=function(){const s=ST();if(s.ending||!s.endingAt||Date.now()<s.endingAt||s.endingId!=='END-09')return run0.apply(this,arguments);
 s.ending='END-09';s.titleAt=Number.MAX_SAFE_INTEGER;SV().SUE_WON=true;SV().SUE_VERDICT_AT=Date.now()+3000;save();};}
setInterval(()=>{const s=typeof ST==='function'?ST():null;if(!s||s.ending!=='END-09')return;const sv=SV(),now=Date.now();
 if(s.titleAt===Number.MAX_SAFE_INTEGER){
  if(!sv.SUE_SMS&&sv.SUE_VERDICT_AT&&now>=sv.SUE_VERDICT_AT){sv.SUE_SMS=now;sv.SUE_SMS_CLOCK=typeof stMinutes==='function'?stMinutes():null;save();courtThread();
   try{if(typeof floodBanner==='function')floodBanner('messages',COURT,tr('대사 5308'));}catch(e){}if(current==='messages'&&typeof messages==='function')messages();}

  if(sv.SUE_SMS&&now>sv.SUE_SMS+7000&&!s.nodes['SB-WIN']){stDeliver('SB-WIN');save();return;}
  const n=s.nodes['SB-WIN'];if(!n?.answeredAt)return;
  const last=Math.max(0,...(s.log?.sb||[]).map(l=>l.showAt||0));if(now>last+400){s.titleAt=Math.max(now,last)+6000;save();}return;}

 if(!s.endCardClosed)return;
 if(!sv.SUE_NOTICE_AT&&now>s.endCardClosed+15000){sv.SUE_NOTICE_AT=now;sv.SUE_NOTICE_CLOCK=typeof stMinutes==='function'?stMinutes():null;save();noticeI18n();try{if(typeof floodBanner==='function')floodBanner('weverse','TWS',tr('대사 5309'));}catch(e){}}
 if(sv.SUE_NOTICE_AT&&!sv.SUE_PAID&&now>sv.SUE_NOTICE_AT+25000){sv.SUE_PAID=now;save();if(window.kpay)kpay.add(PAY);try{if(typeof floodBanner==='function')floodBanner('kakao',tr('대사 5310'),PAY.toLocaleString('ko-KR')+tr('대사 5311'));}catch(e){}}},1000);

function noticeI18n(){if(typeof I18N==='undefined')return;const n=STORY_NOTICES.find(x=>x.id==='W-N009');if(!n)return;const c=caseNo(),AN={ja:'대사 5312','zh-CN':'PLEDIS娱乐',en:'PLEDIS Entertainment'};
 const TX={
  ja:[`こんにちは。${AN.ja}です。`,`대사 5313`,`裁判所は${c}대사 5314`,`대사 5315`,`대사 5316`],
  'zh-CN':[`您好，这里是${AN['zh-CN']}。`,`대사 5317`,`法院在${c}대사 5318`,`대사 5319`,`谢谢。`],
  en:[`Hello, this is ${AN.en}.`,`In our earlier notice, we named the person in the photos with our artist TWS's Shinyu as someone who had violated the artist's privacy.`,`In case ${c.replace("가단","Gadan")}, the court found that this was not true. The person in the photos never tracked or approached the artist's schedule or movements, and our statement was made without confirming the facts.`,`We sincerely apologize to the person who was deeply harmed by our false statement. Please stop speculating about her and sharing her personal information.`,`Thank you.`]};

 const ko=n.body.split('\n\n');
 for(const [loc,ps] of Object.entries(TX)){const map={[n.body]:ps.join('\n\n')};ko.forEach((p,i)=>{if(ps[i])map[p]=ps[i];});I18N.register(loc,map);}}

STORY_NOTICES.push({id:'W-N009',stage:0,get day(){return ST().day||4;},get date(){const m=SV().SUE_NOTICE_CLOCK;if(m==null)return '';const v=((Math.floor(m)%1440)+1440)%1440;return String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0');},when:()=>!!SV().SUE_NOTICE_AT,title:'대사 5309',
 get body(){return `안녕하세요. ${AGENCY_NAME}대사 5320 ${caseNo()} 대사 5321`;}});
noticeI18n();
if(typeof I18N!=='undefined'){const T=[['대사 5276','대사 5322','대사 5323','The verdict is out'],['대사 5277','대사 5324','대사 5325','대사 5326'],
 ['대사 5278','대사 5327','대사 5328','대사 5329'],['대사 5279','え、やば','대사 5330','No way'],['대사 5280','대사 5331','대사 5332','You really won?'],
 ['대사 5281','대사 5333','대사 5334','대사 5335'],['대사 5282','대사 5336','대사 5337','대사 5338'],
 ['대사 5283','대사 5339','我赢了','I won'],['대사 5284','대사 5340','대사 5341','대사 5342'],['대사 5285','대사 5343','대사 5344','대사 5345'],
 ['ㅠㅠㅠㅠ','うぅぅ','呜呜呜','😭😭😭'],['대사 5286','대사 5346','대사 5347','You did so well'],['대사 5287','대사 5348','대사 5349','대사 5350'],['대사 5288','대사 5351','대사 5352','대사 5353'],
 ['대사 5289','대사 5354','대사 5355','대사 5356'],['대사 5290','대사 5357','대사 5358','대사 5359'],['…진짜?','…ほんと？','……真的？','…Really?'],['대사 5291','대사 5360','대사 5361','대사 5362'],['대사 5292','대사 5363','대사 5364','대사 558'],['대사 5293','대사 5365','대사 5366','대사 5367'],
 ['대사 5308','대사 5368','대사 5369','[Courts of Korea] The judgment has been delivered.'],['대사 5309','대사 5370','대사 5371','[Correction] Correction following the court’s ruling'],['대사 5310','대사 5372','KakaoPay','KakaoPay'],['판결 선고 (원고 승)','대사 5373','대사 5374','Judgment delivered (plaintiff won)'],['주문','主文','대사 5375','Order'],['판결 선고','대사 5376','宣判','Judgment delivered'],['판결서 송달','대사 5377','대사 5378','Judgment served'],['대사 5379','대사 5380','대사 5381','1. The defendant shall pay the plaintiff 20,000,000 won with damages for delay.'],['대사 5382','대사 5383','대사 5384','2. Within 7 days of this judgment becoming final, the defendant shall post a correction on its official community.'],['대사 5385','대사 5386','대사 5387','3. The defendant shall bear the costs of the suit.'],['대사 5311','대사 5388','대사 5389',' won received.']];
 const ja={},zh={},en={};for(const [k,j,z,e] of T){ja[k]=j;zh[k]=z;en[k]=e;}I18N.register('ja',ja);I18N.register('zh-CN',zh);I18N.register('en',en);}

setInterval(()=>{try{const s=ST();if(!s||s.ending!=='END-09'||s.titleAt!==Number.MAX_SAFE_INTEGER)return;const sv=SV(),now=Date.now();
 if(!sv.SUE_SMS&&!sv.SUE_VERDICT_AT){sv.SUE_VERDICT_AT=now;save();return;}
 const n=s.nodes['SB-WIN'];

 if(n&&!n.answeredAt&&!sv.SUE_ASKED&&!(s.log?.sb||[]).some(l=>l.who==='them'&&(l.showAt||0)>=(n.deliveredAt||0))){sv.SUE_ASKED=now;stPush('sb','them','대사 5275',now+800);save();}
 if(n?.answeredAt&&now-n.answeredAt>20000){s.titleAt=now+1500;save();}}catch(e){}},3000);
if(typeof I18N!=='undefined'){I18N.register('en',{'대사 5275':'대사 5390'});I18N.register('ja',{'대사 5275':'대사 5391'});I18N.register('zh-CN',{'대사 5275':'대사 5392'});}
})();
