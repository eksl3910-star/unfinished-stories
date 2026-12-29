

(()=>{if(window.TUS_STORY!==2||typeof STORY_CALLS==='undefined'||typeof STORY_D0==='undefined'||typeof stRing!=='function')return;
const ID='S2-CALL-SB01',NODE='S2-SB-01',EV='s2d0-sb';
const STEPS=[
 {audio:'assets/story2/sb-call-1.m4a?v=2',text:'대사 3447',dur:1800,reply:'대사 3447'},
 {audio:'assets/story2/sb-call-2.m4a?v=2',text:'대사 3448',dur:1900,reply:'대사 3449'},
 {audio:'assets/story2/sb-call-3.m4a?v=2',text:'대사 3450',dur:4800,reply:null}];
STORY_CALLS[ID]={from:'sb',lines:[],choices:[]};
const SV=()=>ST().s;

{const ev=STORY_D0.find(e=>e.id===EV);if(ev&&ev.node===NODE){delete ev.node;ev.call=ID;}}

{const n=STORY_NODES[NODE];if(n){const d=Object.getOwnPropertyDescriptor(n,'lines')||{value:n.lines};const base=function(){const v=d.get?d.get.call(n):d.value;return typeof v==='function'?v():(v||[]);};
 Object.defineProperty(n,'lines',{configurable:true,enumerable:true,get(){const all=base();
  if(!SV().S2_SB_CALL_HEARD)return all;const link=(all||[]).filter(x=>typeof x!=='string'||/^\[링크\]$/.test(String(x).trim()));return link.length?link:all;},
  set(v){d.get=null;d.value=v;}});}}
const deliverChat=()=>{setTimeout(()=>{try{const s=ST();if(!s.nodes[NODE]&&!s.ending)stDeliver(NODE);}catch(e){}},2500);};

const voice=new Audio();voice.preload='auto';
let tick=0,playing=-1;
const stop=()=>{clearTimeout(tick);playing=-1;voice.onended=null;voice.onerror=null;try{voice.pause();}catch(e){}};
const paint=()=>{const r=ST().ringing;if(!r||r.id!==ID||!r.answered)return;const el=$('#st-call');if(!el)return;
 if(!r.log){r.log=[];r.step=0;save();}

 if(!r.ask&&r.step<STEPS.length&&playing!==r.step&&!(r.heard>r.step)){const i=r.step,st=STEPS[i];playing=i;
  if(r.log.filter(l=>l.who==='them').length<=i)r.log.push({who:'them',text:st.text});save();
  const done=()=>{if(playing!==i)return;playing=-1;const rr=ST().ringing;if(!rr||rr.id!==ID)return;rr.heard=i+1;
   if(i===STEPS.length-1){SV().S2_SB_CALL_HEARD=true;save();tick=setTimeout(()=>{if(ST().ringing===rr)stEndCall(false);},900);}
   else{rr.ask=true;save();paint();}};
  try{voice.src=st.audio;voice.currentTime=0;voice.onended=done;voice.onerror=()=>{clearTimeout(tick);tick=setTimeout(done,st.dur);};

   Promise.resolve(voice.play()).then(()=>{clearTimeout(tick);tick=setTimeout(done,st.dur+1500);},()=>{clearTimeout(tick);tick=setTimeout(done,st.dur);});}catch(e){tick=setTimeout(done,st.dur);}}
 const st=STEPS[r.step],ask=r.ask&&st&&st.reply;
 const grid=el.querySelector('.cg-grid,.cg-pad'),pad=el.classList.contains('cg-padding');grid?.remove();
 el.className='st-call in-call'+(pad?' cg-padding':'');
 el.innerHTML=`<div class="st-call-top"><small id="st-call-timer">${esc($('#st-call-timer')?.textContent||'00:00')}</small><h2>${esc(STORY_CONVS.sb)}</h2></div><div class="st-captions">${r.log.map(l=>`<p class="${l.who}">${esc(l.text)}</p>`).join('')}</div>${ask?`<div class="st-call-choices">${B('st-sbcall-say',esc(st.reply))}</div>`:''}<div class="st-call-end">${B('st-call-hangup',icon('phone'),'aria-label="통화 종료" class="st-red"')}</div>`;
 if(grid){el.querySelector('.st-call-end')?.remove();el.append(grid);}
 const cap=el.querySelector('.st-captions');if(cap)cap.scrollTop=cap.scrollHeight;};
extraActions['st-sbcall-say']=()=>{const r=ST().ringing;if(!r||r.id!==ID||!r.ask)return;const st=STEPS[r.step];if(!st||!st.reply)return;
 r.log.push({who:'me',text:st.reply});r.ask=false;r.step++;save();paint();};
{const sc=stCallScreen;stCallScreen=function(){const out=sc.apply(this,arguments);try{const r=ST().ringing;if(r?.id===ID&&r.answered)paint();}catch(e){}return out;};}

{const ec=stEndCall;stEndCall=function(){const r=ST().ringing,mine=r&&r.id===ID;if(mine){stop();SV().S2_SB_CALL_HEARD=!!r.answered;}
 const out=ec.apply(this,arguments);if(mine)deliverChat();return out;};}

setInterval(()=>{try{const s=ST();if(!s.startedAt||s.ending||s.nodes[NODE]||s.ringing||s.ringWait)return;if(s.fired[EV]&&Date.now()-s.fired[EV]>45000)stDeliver(NODE);}catch(e){}},5000);
})();
