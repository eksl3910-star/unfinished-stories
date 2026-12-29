

(()=>{if(window.TUS_STORY!==2||typeof STORY_CALLS==='undefined'||typeof stChoose!=='function')return;
const ID='S2-CALL-SY02',NODE='S2-SY-02',PICK='봤어',HANG='대사 3451';
const OPEN=['대사 901','대사 3452','대사 3453'];
const ROUNDS=[
 {ch:[['대사 3454',['대사 3455','대사 1222','대사 3456']],
      ['대사 3457',['대사 3458','대사 3459']],
      ['대사 3460',['…그치','대사 3461','대사 3462']]],
  after:['대사 3463','대사 3464','대사 3465']},
 {ch:[['대사 3466',['대사 3467','대사 3468','대사 3469']],
      ['대사 3470',['대사 3471','대사 3472','대사 3473']],
      ['대사 3474',['대사 3475','대사 3476']]],
  after:['대사 3477','대사 3478']},
 {ch:[['대사 3479',['대사 3480','대사 3481','대사 3482']],
      ['대사 3483',['대사 3484','대사 3485','대사 3486']],
      ['대사 3487',['…','대사 3488','대사 3489']],
      [HANG,null]],
  after:[]}];
const GAP=1700,FIRST=1200,ME_GAP=1400,END_AFTER=2600;
STORY_CALLS[ID]={from:'sy',lines:[],choices:[]};

const sv=()=>ST().s;
{const c0=stChoose;stChoose=function(id,idx){const before=ST().nodes?.[id]?.answeredAt;const out=c0.apply(this,arguments);
 try{const s=ST();if(id===NODE&&!before&&s.nodes[id]?.answeredAt&&String(STORY_NODES[id]?.choices?.[idx]?.t||'').trim()===PICK&&!sv().S2_SY02_CALL_AT){
  sv().S2_SY02_CALL_AT=Date.now()+8000;save();}}catch(e){}
 return out;};}
setInterval(()=>{try{const s=ST(),v=s.s;if(!v.S2_SY02_CALL_AT||!s.startedAt||!state.birthday||s.fired['call:'+ID]||s.ringing||s.ending)return;if(Date.now()<v.S2_SY02_CALL_AT)return;
 if(typeof current!=='undefined'&&current==='call')return;
 s.fired['call:'+ID]=Date.now();save();stRing(ID);}catch(e){}},1000);

if(typeof sdDayCheck==='function'){const dc=sdDayCheck;sdDayCheck=function(){const s=ST();if(s.s.S2_SY02_CALL_AT&&(!s.fired['call:'+ID]||s.ringing?.id===ID))return;return dc.apply(this,arguments);};}

const push=(r,who,lines,t0,gap)=>{lines.forEach((text,i)=>r.log.push({who,text,at:t0+i*gap}));return t0+lines.length*gap;};
const lastAt=r=>r.log.reduce((m,l)=>Math.max(m,l.at),0);
let tick=0;
const paint=()=>{const r=ST().ringing;if(!r||r.id!==ID||!r.answered)return;const el=$('#st-call');if(!el)return;
 if(!r.log){r.log=[];r.step=0;push(r,'them',OPEN,r.answered+FIRST,GAP);save();}
 const now=Date.now(),shown=r.log.filter(l=>l.at<=now),waiting=r.log.some(l=>l.at>now);
 const round=ROUNDS[r.step],ask=!waiting&&round&&!r.ending;

 const grid=el.querySelector('.cg-grid,.cg-pad'),pad=el.classList.contains('cg-padding');grid?.remove();
 el.className='st-call in-call'+(pad?' cg-padding':'');
 el.innerHTML=`<div class="st-call-top"><small id="st-call-timer">${esc($('#st-call-timer')?.textContent||'00:00')}</small><h2>${esc(STORY_CONVS.sy)}</h2></div><div class="st-captions">${shown.map(l=>`<p class="${l.who}">${esc(l.text)}</p>`).join('')}</div>${ask?`<div class="st-call-choices">${round.ch.map(([t],i)=>B('st-call-say',esc(t),`data-i="${i}"`)).join('')}</div>`:''}<div class="st-call-end">${B('st-call-hangup',icon('phone'),'aria-label="통화 종료" class="st-red"')}</div>`;
 if(grid){el.querySelector('.st-call-end')?.remove();el.append(grid);}
 const cap=el.querySelector('.st-captions');if(cap)cap.scrollTop=cap.scrollHeight;
 clearTimeout(tick);const next=r.log.filter(l=>l.at>now).map(l=>l.at)[0];
 if(next)tick=setTimeout(paint,Math.max(60,next-now+30));
 else if(r.ending&&!r.closing){r.closing=true;tick=setTimeout(()=>{if(ST().ringing===r)stEndCall(false);},END_AFTER);}};
{const sc=stCallScreen;stCallScreen=function(){const out=sc.apply(this,arguments);try{const r=ST().ringing;if(r?.id===ID&&r.answered)paint();}catch(e){}return out;};}
{const say=extraActions['st-call-say'];extraActions['st-call-say']=function(id,el){const r=ST().ringing;if(!r||r.id!==ID)return say?.apply(this,arguments);
 const round=ROUNDS[r.step];if(!round||r.ending||r.log?.some(l=>l.at>Date.now()))return;const pick=round.ch[Number(el?.dataset?.i)];if(!pick)return;
 const [t,reply]=pick;if(!reply){stEndCall(false);return;}
 const now=Date.now();r.log.push({who:'me',text:t,at:now});
 let at=push(r,'them',reply,now+ME_GAP,GAP);
 at=push(r,'them',round.after,at+400,GAP);
 (r.picks=r.picks||[]).push(t);r.step++;if(!ROUNDS[r.step])r.ending=true;
 if(!sv().S2_SY02_PICKS)sv().S2_SY02_PICKS=[];sv().S2_SY02_PICKS=r.picks.slice();save();paint();};}
{const ec=stEndCall;stEndCall=function(){clearTimeout(tick);return ec.apply(this,arguments);};}
})();

(()=>{if(window.TUS_STORY!==2||typeof stPush!=='function')return;
 const IMG='assets/story2/group-selfie.webp?v=2';
 const p0=stPush;stPush=function(conv,who,text){if(typeof text==='string'&&text.trim()==='[단체 셀카 사진]'){const a=[...arguments];a[2]={img:IMG};return p0.apply(this,a);}return p0.apply(this,arguments);};})();
