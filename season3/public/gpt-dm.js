

(()=>{
const SS=()=>ST().s,node=(id)=>ST().nodes?.[id],chose=(id,...c)=>{const n=node(id);return !!n?.answeredAt&&c.includes(n.choice);},answered=id=>!!node(id)?.answeredAt;
const store=()=>{const s=ST();s.gptRec=s.gptRec||{};s.igDm2=s.igDm2||{at:{},read:{},reply:{},blocked:{}};return s;};
const nowAbs=()=>stMinutes()===null?null:stAbs();


const GPT_BASE=[
 [-41,'23:12','대사 249',[
  '대사 250',
  '대사 251',
  '대사 252',
  '대사 253']],
 [-19,'01:46','대사 254',[
  '대사 255',
  '대사 256',
  '대사 257',
  '대사 258']],
 [-6,'22:30','대사 259',[
  '대사 260',
  '대사 261',
  '대사 262']],
 [-1,'18:02','대사 263',[
  '대사 264',
  '대사 265',
  '대사 266']]];

const GPT_COND=[
 ['defame',()=>answered('SY-102')&&!chose('SY-102',3),'대사 267',[
  '대사 268',
  '대사 269'],2],
 ['quiet',()=>chose('SY-102',3)||chose('SY-103',3),'대사 270',[
  '대사 271',
  '대사 272'],6],
 ['photo-date',()=>chose('SY-102',4)||chose('YJ-102',1)||!!SS().EVIDENCE_HINT,'대사 273',[
  '대사 274',
  '대사 275'],4],
 ['private',()=>answered('KY-102'),'대사 276',[
  '대사 277',
  '대사 278'],7],
 ['delete',()=>chose('YJ-102',2)||chose('KY-103',2),'대사 279',[
  '대사 280',
  '대사 281'],5],
 ['company-reply',()=>chose('SMS-101',0,1),'대사 282',[
  '대사 283',
  '대사 284'],3],
 ['company-no',()=>chose('SMS-101',2,3),'대사 285',[
  '대사 286',
  '대사 287'],3],
 ['draft-compare',()=>chose('DH-105',1),'대사 288',[
  '대사 289',
  '대사 290'],4],
 ['go-public',()=>chose('YJ-103',0)||chose('KY-104',2),'대사 291',[
  '대사 292',
  '대사 293'],5],
 ['no-photos',()=>chose('YJ-103',1)||chose('SY-108',1)||chose('SY-109',1),'대사 294',[
  '대사 295',
  '대사 296'],4],
 ['written',()=>chose('SMS-102',2),'대사 297',[
  '대사 298',
  '대사 299'],3],
 ['tired',()=>chose('YJ-105',1,2),'대사 300',[
  '대사 301',
  '대사 302'],8],
 ['breakup',()=>chose('SY-105',3)||chose('SY-108',3)||chose('SY-109',3),'대사 303',[
  '대사 304',
  '대사 305'],10]];


const gptBase=()=>window.GPT_STORY?.base||GPT_BASE,gptCond=()=>window.GPT_STORY?.cond||GPT_COND;
function gptStamp(){const s=store(),abs=nowAbs();if(abs===null)return;let changed=false;
 for(const [id,cond,,,lag] of gptCond())if(!s.gptRec[id]&&cond()){s.gptRec[id]=abs+lag;changed=true;}
 if(changed)save();}
function gptRecords(){const s=store(),abs=nowAbs()??0;const list=gptBase().map(([d,t,title,msgs])=>{const [h,m]=t.split(':').map(Number);return {at:d*1440+h*60+m,title,msgs};});
 for(const [id,,title,msgs] of gptCond()){const at=s.gptRec[id];if(at!=null&&at<=abs)list.push({at,title,msgs});}
 return list.sort((a,b)=>b.at-a.at);}
function gptSync(){const recs=gptRecords();gptHistory.splice(0,gptHistory.length,...recs.map(r=>[r.title,r.msgs]));return recs;}
function gptGroup(at){const today=ST().day||0,d=today-Math.floor(at/1440);if(d<=0)return '오늘';if(d===1)return '어제';if(d<=7)return '대사 306';if(d<=30)return '대사 307';const dt=stDayDate(Math.floor(at/1440));return dt.getFullYear()<stDayDate(today).getFullYear()?`${dt.getFullYear()}년`:`${dt.getMonth()+1}월`;}

if(!state.gptV2){state.gptV2=true;state.gptLog=[];save();}
extraActions['gpt-history']=()=>{const recs=gptSync();let last='';sheet(`<h2>ChatGPT</h2><div class="gpt-history-list">${recs.map((r,i)=>{const g=gptGroup(r.at),head=g!==last?`<small class="gpt-history-group">${g}</small>`:'';last=g;return head+B('gpt-chat',esc(r.title),`class="row" data-id="${i}"`);}).join('')}</div>${B('dismiss','닫기','class="cancel"')}`);};
extraActions['gpt-chat']=id=>{gptSync();closeOverlay();chatgpt(Number(id));};
setInterval(gptStamp,2000);


const SUGGEST=(t,r,fx)=>({t,r,fx});
const DM_THREADS={
 yunnie:{acct:'A',handle:'yu.nnie_',name:'대사 308',lines:[
  [-9,'16:40','them','대사 309'],[-9,'16:41','them','대사 310'],[-9,'17:05','me','대사 311'],[-9,'17:05','me','대사 312'],[-9,'17:20','them','대사 313'],
  [-2,'13:12','them','대사 314'],[-2,'13:30','me','대사 315'],[-2,'13:30','me','대사 316'],[-2,'13:31','them','대사 317']],
  after:{when:()=>!!flood.startedAt,lag:40,lines:['대사 318','대사 319','대사 320'],
   choices:[SUGGEST('대사 321',['대사 322','대사 323']),SUGGEST('대사 324',['대사 325','대사 326']),SUGGEST('대사 327',['대사 328','대사 329'])]}},
 anon:{acct:'A',handle:'anon_question_01',name:'',stranger:true,lines:[],
  after:{when:()=>!!flood.startedAt,lag:30,lines:['대사 330','대사 331'],
   choices:[SUGGEST('대사 332',['대사 333'],{PUBLIC_HEAT:-1,IG_PUBLIC_REPLY:true}),SUGGEST('대사 334',['대사 335'],{PUBLIC_HEAT:1,IG_PUBLIC_REPLY:true}),SUGGEST('대사 336',['대사 337'],{})]}},
 bfan:{acct:'B',handle:'lily_on_the_side',name:'',stranger:true,lines:[],
  after:{when:()=>!!(ig.bExposed||SS().B_EXPOSED_AT),lag:20,lines:['대사 338'],
   choices:[SUGGEST('대사 339',['대사 340'],{}),SUGGEST('대사 341',['대사 342'],{})]}}};

function RQ(){const s=ST();s.igReq=s.igReq||{acc:{},gone:{}};return s.igReq;}
function rqIds(){return Object.keys(RQ().acc).filter(k=>k.startsWith((ig.acct||'A')+':')).map(k=>'rq:'+k);}
function TH(id){if(DM_THREADS[id])return DM_THREADS[id];if(!String(id).startsWith('rq:'))return undefined;const k=id.slice(3),r=RQ().acc[k];if(!r)return undefined;const d=Math.floor(r.at/1440),m=Math.max(0,r.at-d*1440);
 return {acct:k.split(':')[0],handle:k.slice(k.indexOf(':')+1),name:'',stranger:true,lines:[[d,String(Math.floor(m/60)).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0'),'them',r.t]]};}
function dmStamp(){const s=store(),abs=nowAbs();if(abs===null)return;let ch=false;for(const [id,t] of Object.entries(DM_THREADS))if(t.after&&s.igDm2.at[id]==null&&t.after.when()){s.igDm2.at[id]=abs+t.after.lag;ch=true;}if(ch)save();}

function dmLines(id){const s=store(),t=TH(id),abs=nowAbs()??0,out=t.lines.map(([d,tm,who,text])=>{const [h,m]=tm.split(':').map(Number);return {abs:d*1440+h*60+m,who,text};});
 const at=s.igDm2.at[id];if(at!=null){t.after.lines.forEach((text,i)=>out.push({abs:at+i,who:'them',text}));const r=s.igDm2.reply[id];if(r){const c=t.after.choices[r.i];out.push({abs:r.at,who:'me',text:c.t});c.r.forEach((text,i)=>out.push({abs:r.at+2+i,who:'them',text}));}}
 for(const m of (s.igDm2.typed?.[id]||[]))out.push({abs:m.abs,who:'me',text:m.text,typed:true});out.sort((a,b)=>a.abs-b.abs);
 return out.filter(l=>l.abs<=abs);}
function dmUnread(id){const n=dmLines(id).filter(l=>l.who==='them').length;return n>(store().igDm2.read[id]||0);}
function dmVisibleIds(){return [...Object.keys(DM_THREADS),...rqIds()].filter(id=>TH(id).acct===(ig.acct||'A')&&dmLines(id).length).sort((a,b)=>dmLines(b).at(-1).abs-dmLines(a).at(-1).abs);}
function dmAgo(abs){const d=(nowAbs()??0)-abs;if(d<1)return '방금';if(d<60)return Math.floor(d)+'분';if(d<1440)return Math.floor(d/60)+'시간';if(d<10080)return Math.floor(d/1440)+'일';return Math.floor(d/10080)+'주';}
function dmName(t){return t.name||t.handle;}
function dmPreview(id,last,unread){
 const age=dmAgo(last.abs),mine=last.who==='me';
 if(id!=='s2-her')return (unread?'새 메시지':esc((mine?'대사 343':'')+last.text))+' · '+age;
 const t=I18N.t,prefix=mine?esc(t('회원님:'))+' ':'';
 const body=last.typed?`<span data-i18n-user>${esc(last.text)}</span>`:esc(t(last.text));
 return (unread?esc(t('새 메시지')):prefix+body)+` · <span>${esc(t(age))}</span>`;
}
dmList=function(){dmStamp();const ids=dmVisibleIds();igRender(`<div class="ig-inbox-search">${igGlyph('search')}<span>검색</span></div><div class="ig-inbox-notes">${['me','sy','dh','yj'].map(id=>B('ig-profile',igAvatar(id)+`<small>${esc(id==='me'?'내 메모':igAccount(id).name)}</small>`,`data-id="${id}"`)).join('')}</div><div class="ig-inbox-label"><b>메시지</b>${B('ig-message-requests','요청')}</div><div class="content ig-main-scroll">${ids.length?ids.map(id=>{const t=TH(id),L=dmLines(id),last=L.at(-1),un=dmUnread(id);return B('dm',`${igAvatar('unknown')}<span><strong>${esc(dmName(t))}</strong><small>${dmPreview(id,last,un)}</small></span>${un?'<i class="ig-unread-dot"></i>':''}`,`class="ig-account-row ig-dm-row ${un?'unread':'read'}" data-id="${id}"`);}).join(''):'<p class="ig-empty">메시지 없음</p>'}</div>`,{route:'dm-list',tab:'messages',header:igTop(igAccount('me').handle,'','compose')});};
let dmOpen='';
dm=function(id){const t=TH(id);if(!t)return;dmOpen=id;activeUiDm=id;const s=store(),L=dmLines(id);s.igDm2.read[id]=L.filter(l=>l.who==='them').length;save();igRemember?.();
 let lastDay=null;const body=L.map(l=>{const d=Math.floor(l.abs/1440);
  let div='';if(d!==lastDay){const date=stDatePill(d).replace(/ \S+요일$/,''),time=stLabel(l.abs-d*1440);
   const stamp=id==='s2-her'?I18N.t(date)+' '+I18N.t(time):date+' '+time;
   div=`<div class="date-divider-native">${esc(stamp)}</div>`;}
  lastDay=d;return div+`<div class="ig-bubble ${l.who==='me'?'mine':''}"${id==='s2-her'&&l.typed?' data-i18n-user':''}>${esc(l.text)}</div>`;}).join('');
 const blocked=s.igDm2.blocked[id],a=t.after,can=!blocked&&a&&s.igDm2.at[id]!=null&&!s.igDm2.reply[id]&&L.length>=t.lines.length+a.lines.length;
 const foot=blocked?'<div class="ig-disabled">대사 344</div>':`<div class="ig-dm-compose">${can?`<div class="ig-dm-suggest">${a.choices.map((c,i)=>B('ig-dm-reply',esc(c.t),`data-id="${id}:${i}"`)).join('')}</div>`:''}<form class="ig-dm-input ig-dm-typed" data-id="${esc(id)}"><input id="ig-dm-text" placeholder="메시지 보내기..." autocomplete="off" enterkeyhint="send" aria-label="메시지 보내기"><button type="submit" class="ig-dm-send" hidden>보내기</button></form></div>`;
 igRender(`<div class="content ig-main-scroll ig-message-scroll"><div class="ig-conversation-profile">${igAvatar('unknown')}<h2>${esc(dmName(t))}</h2><small>${esc(t.handle)} · Instagram</small></div>${body}</div>${foot}`,{route:'dm',tab:'messages',header:`<header class="ig-toolbar ig-conversation-header">${igButton('ig-dms','back','뒤로')}${igAvatar('unknown')}<h1>${esc(dmName(t))}</h1>${igButton('ig-conversation-info','more','대화 정보',`data-id="${id}"`)}</header>`,dock:false});
 const sc=S.querySelector('.ig-message-scroll');if(sc)sc.scrollTop=sc.scrollHeight;};
extraActions.dm=id=>dm(id);

document.addEventListener('submit',e=>{const f=e.target;if(!f.classList?.contains('ig-dm-typed'))return;e.preventDefault();const id=f.dataset.id,inp=f.querySelector('input'),text=inp.value.trim();if(!text||!TH(id))return;
 const s=store();s.igDm2.typed=s.igDm2.typed||{};const L=dmLines(id),abs=Math.max(nowAbs()??0,(L.at(-1)?.abs??0));(s.igDm2.typed[id]=s.igDm2.typed[id]||[]).push({abs,text:text.slice(0,500)});save();dm(id);});
document.addEventListener('input',e=>{if(e.target?.id!=='ig-dm-text')return;const b=e.target.form?.querySelector('.ig-dm-send');if(b)b.hidden=!e.target.value.trim();});
{const st=document.createElement('style');st.textContent='.ig-dm-typed input{flex:1;min-width:0;height:100%;border:0;background:transparent;font:inherit;color:#111;outline:0;padding:0}.ig-app .ig-dm-typed input{color:#f5f5f5}.ig-dm-typed input::placeholder{color:#8e8e93}.ig-dm-send{border:0;background:none;color:#0095f6;font:inherit;font-weight:600;padding:0 0 0 10px}';document.head.append(st);}extraActions['ig-dms']=()=>dmList();extraActions['ig-member-message']=()=>dmList();
extraActions['ig-dm-reply']=v=>{const [id,i]=v.split(':'),t=TH(id),s=store();if(!t||s.igDm2.reply[id])return;s.igDm2.reply[id]={i:Number(i),at:nowAbs()??0};stApply(t.after.choices[i].fx||{});save();dm(id);
  setTimeout(()=>{if(current==='dm'&&dmOpen===id)dm(id);},2600);};
extraActions['ig-conversation-info']=id=>{const t=TH(id||dmOpen);if(!t)return;const s=store(),bl=s.igDm2.blocked[id||dmOpen];igOverlay(`<header><h2>${esc(dmName(t))}</h2></header>${t.stranger?B('ig-dm-block',bl?'대사 345':'차단',`class="ig-sheet-row danger" data-id="${id||dmOpen}"`):''}${B('dismiss','닫기','class="ig-sheet-row"')}`);};
extraActions['ig-dm-block']=id=>{const s=store();s.igDm2.blocked[id]=!s.igDm2.blocked[id];save();closeOverlay();dm(id);};
extraActions['ig-compose']=()=>{igOverlay(`<header><h2>새 메시지</h2>${igButton('dismiss','close','닫기')}</header>${dmVisibleIds().map(id=>B('ig-open-anonymous',igAvatar('unknown')+`<span>${esc(dmName(TH(id)))}</span>`,`class="ig-account-row" data-id="${id}"`)).join('')||'<p class="ig-empty">메시지 없음</p>'}`);};
extraActions['ig-open-anonymous']=id=>{closeOverlay();dm(id);};

setInterval(()=>{dmStamp();if(current==='dm'&&dmOpen&&O.hidden){const n=dmLines(dmOpen).length;if(n!==S.querySelectorAll('.ig-bubble').length)dm(dmOpen);}else if(current==='dm-list'&&O.hidden){const sig=dmVisibleIds().map(id=>id+dmLines(id).length+dmUnread(id)).join();if(sig!==dmList.sig){dmList.sig=sig;dmList();}}},2000);


const rqKey=h=>(ig.acct||'A')+':'+h;
{const reqBase=window.igReqList;window.igReqList=function(){return (reqBase?reqBase():[]).filter(r=>!RQ().acc[rqKey(r.h)]&&!RQ().gone[rqKey(r.h)]);};}
const ICO_EDIT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/></svg>';
const ICO_SEND='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M21.5 3 2.5 10.4l7.4 2.9L21.5 3zM9.9 13.3l2.9 7.4L21.5 3"/></svg>';
let rqTab='known';
function reqPage(){dmOpen='';const list=igReqList();
 igRender(`<div class="content ig-main-scroll ig-req-page"><div class="ig-req-tabs">${B('ig-req-tab','알 수도 있는 사람',`data-id="known" class="${rqTab==='known'?'on':''}"`)}${B('ig-req-tab','스팸',`data-id="spam" class="${rqTab==='spam'?'on':''}"`)}</div>
  ${rqTab==='known'&&list.length?list.map(r=>B('ig-req-open',`${igAvatar('unknown')}<span><strong>${esc(r.h)}</strong><small>${esc(r.t)}</small></span>`,`data-id="${esc(r.h)}" class="ig-account-row ig-req-row"`)).join('')
  :`<div class="ig-req-empty"><i>${ICO_SEND}</i><h2>대사 346</h2><p>대사 347</p>${B('ig-req-noop','모두 보기','class="ig-req-all"')}</div>`}</div>`,
  {route:'ig-requests',tab:'messages',dock:false,header:`<header class="ig-toolbar ig-req-head">${igButton('ig-dms','back','뒤로','class="ig-round"')}<h1>메시지 요청</h1>${B('ig-req-noop',ICO_EDIT,'class="ig-round ig-req-pen" aria-label="새 메시지"')}</header>`});}
function reqOpen(h){const r=igReqList().find(x=>x.h===h);if(!r)return reqPage(); dmOpen='';
 igRender(`<div class="content ig-main-scroll ig-message-scroll"><div class="ig-conversation-profile">${igAvatar('unknown')}<h2>${esc(h)}</h2><small>${esc(h)} · Instagram</small></div><div class="ig-bubble">${esc(r.t)}</div></div>
  <div class="ig-req-accept"><b>${esc(h)}대사 348</b><p>대사 349</p>
  <div>${B('ig-req-act','차단',`data-id="block:${esc(h)}" class="danger"`)}${B('ig-req-act','삭제',`data-id="del:${esc(h)}" class="danger"`)}${B('ig-req-act','수락',`data-id="ok:${esc(h)}"`)}</div></div>`,
  {route:'dm',tab:'messages',dock:false,header:`<header class="ig-toolbar ig-conversation-header">${igButton('ig-message-requests','back','뒤로')}${igAvatar('unknown')}<h1>${esc(h)}</h1><span></span></header>`});
 const sc=S.querySelector('.ig-message-scroll');if(sc)sc.scrollTop=sc.scrollHeight;}
extraActions['ig-message-requests']=()=>{closeOverlay();reqPage();};
extraActions['ig-req-tab']=k=>{rqTab=k;reqPage();};
extraActions['ig-req-open']=h=>reqOpen(h);
extraActions['ig-req-noop']=()=>{};
extraActions['ig-req-act']=v=>{const i=v.indexOf(':'),act=v.slice(0,i),h=v.slice(i+1),r=igReqList().find(x=>x.h===h),k=rqKey(h);if(!r)return reqPage();
 if(act==='ok'){RQ().acc[k]={t:r.t,at:nowAbs()??0};save();dm('rq:'+k);return;}RQ().gone[k]=act;save();reqPage();};



const GI={menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 9h14M5 15h9"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
 deep:'<svg viewBox="0 0 24 24" fill="none" stroke="#4d8dff" stroke-width="2.2" stroke-linecap="round"><path d="M4.5 15.5A8 8 0 1 1 19 17"/><circle cx="12" cy="12.5" r="2.6"/><path d="m14 14.5 2.4 2.4"/></svg>',
 mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
 voice:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M6 10v4M9.5 7v10M13 9v6M16.5 6v12M20 10v4"/></svg>',
 send:'<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
 lib:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="3.5" y="4" width="4" height="16" rx="1"/><rect x="8.5" y="4" width="4" height="16" rx="1"/><path d="m14 5.2 3.6-1 3.9 14.5-3.6 1z"/></svg>',
 folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3.5 7a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M3.5 10h17"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l-3 2"/></svg>',
 grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="3.25"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/></svg>',
 edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="3"/><path d="M12 2.8l2 2.1 2.9-.5.9 2.8 2.7 1.2-.7 2.8 1.6 2.4-2.2 1.9.1 2.9-2.9.4-1.4 2.6-2.7-1.1-2.7 1.1-1.4-2.6-2.9-.4.1-2.9-2.2-1.9 1.6-2.4-.7-2.8 2.7-1.2.9-2.8 2.9.5z"/></svg>'};
let gptIdx=-1;
chatgpt=function(idx=-1){current='chatgpt';gptIdx=Number(idx);const recs=gptSync();
 const body=gptIdx<0?(state.gptLog||[]).map(([q,a])=>`<div class="gpt-message user">${esc(q)}</div><div class="gpt-message">${esc(a)}</div>`).join(''):gptHistory[gptIdx][1].map((t,i)=>`<div class="gpt-message ${i%2===0?'user':''}">${esc(t)}</div>`).join('');
 const drawer=`<aside class="gpt-drawer"><div class="gpt-dtop"><h2>ChatGPT</h2>${B('gpt-noop',GI.search,'class="gpt-round" aria-label="검색"')}</div>
  ${[['lib','대사 350'],['folder','대사 351'],['clock','예약'],['grid','대사 352']].map(([k,t])=>B('gpt-noop',`${GI[k]}<span>${t}</span>`,'class="gpt-dnav"')).join('')}
  <h3>최근</h3><div class="gpt-recent">${recs.map((r,i)=>B('gpt-chat',esc(r.title),`data-id="${i}" class="${i===gptIdx?'on':''}"`)).join('')}</div>
  <div class="gpt-dfoot">${B('gpt-new',`${GI.edit}<span>Chat</span>`,'class="gpt-chatbtn"')}${B('gpt-noop',GI.gear,'class="gpt-round" aria-label="설정"')}</div></aside>`;
 render(`<div class="app-page gpt-page gpt-dark">${drawer}<div class="gpt-main">${B('gpt-history',GI.menu,'class="gpt-round gpt-menu" aria-label="메뉴"')}
  <div class="content gpt-conversation" id="gpt-messages">${body}</div>
  <form id="gpt-form" class="gpt-box"><textarea id="gpt-input" rows="1" placeholder="ChatGPT에게 물어보세요" aria-label="ChatGPT 메시지"></textarea>
  <div class="gpt-row">${B('gpt-noop',GI.plus,'class="gpt-ic" aria-label="첨부"')}<span></span>${B('gpt-noop',GI.deep,'class="gpt-ic" aria-label="심층 리서치"')}${B('gpt-noop',GI.mic,'class="gpt-ic" aria-label="받아쓰기"')}<button type="submit" class="gpt-go" aria-label="음성 모드">${GI.voice}</button></div></form></div></div>`,'white');
 if(gptIdx>=0)visit('gpt:'+gptIdx);
 const inp=$('#gpt-input'),go=S.querySelector('.gpt-go'),msgs=$('#gpt-messages');msgs.scrollTop=gptIdx<0?msgs.scrollHeight:0;
 inp.addEventListener('input',()=>{inp.style.height='auto';inp.style.height=Math.min(120,inp.scrollHeight)+'px';const has=!!inp.value.trim();go.classList.toggle('send',has);go.innerHTML=has?GI.send:GI.voice;});
 $('#gpt-form').addEventListener('submit',e=>{e.preventDefault();const text=inp.value.trim();if(!text)return;inp.value='';inp.dispatchEvent(new Event('input'));
  if(gptIdx>=0){gptIdx=-1;msgs.innerHTML='';}const answer=/안녕/.test(text)?'대사 353':'대사 354';
  state.gptLog=state.gptLog||[];state.gptLog.push([text,answer]);save();msgs.insertAdjacentHTML('beforeend',`<div class="gpt-message user">${esc(text)}</div><div class="gpt-message gpt-typing"><i></i></div>`);msgs.scrollTop=1e6;
  setTimeout(()=>{const t=msgs.querySelector('.gpt-typing');if(t){t.classList.remove('gpt-typing');t.textContent=answer;}msgs.scrollTop=1e6;},900);});};
extraRoutes.chatgpt=()=>chatgpt();
extraActions['gpt-history']=()=>S.querySelector('.gpt-page')?.classList.toggle('drawer');
extraActions['gpt-chat']=id=>chatgpt(Number(id));
extraActions['gpt-new']=()=>{state.gptLog=[];save();chatgpt();};
extraActions['gpt-noop']=()=>{};


const BDAYS=[[11,7,'대사 7648'],[1,30,'대사 356'],[5,31,'대사 357']];
const calBase=stBuildCalendar;stBuildCalendar=function(...a){const r=calBase.apply(this,a);const y0=stDayDate(0).getFullYear();
 for(const y of [y0-1,y0,y0+1])for(const [m,d,t] of BDAYS){const k=`${y}-${m}-${d}`,cur=calendarEvents[k];calendarEvents[k]=cur?(cur[0].includes(t)?cur:[cur[0]+' · '+t,cur[1]]):[t,''];}
 const today=stDayDate(ST().day||0);calYear=today.getFullYear();month=today.getMonth()+1;day=today.getDate();return r;};
stBuildCalendar();

window.IG_DM={threads:DM_THREADS,store,nowAbs,open:id=>dm(id),sug:SUGGEST};
})();
