

(()=>{if(window.TUS_STORY!==2||typeof callScreen!=='function')return;
 const snd=new Audio('assets/story2/call-ringback.m4a?v=1');snd.preload='auto';
 let run=0,watch=0,tail=0;
 const stop=()=>{run++;clearInterval(watch);clearTimeout(tail);snd.onended=null;try{snd.pause();}catch(e){}};
 const onCall=()=>current==='call'&&!!S.querySelector('.native-call');

 const syVoicemail=name=>{try{const n=String(name||''),sv=ST().s;return !!n&&(n===stCallName('sy')||n===people.sy?.name||(typeof stWho==='function'&&stWho(n)==='sy'))&&sv.S2_CALL_WAIT&&!sv.S2_CALLED_SY;}catch(e){return false;}};
 const ce=extraActions['call-end'];extraActions['call-end']=function(){stop();return ce?.apply(this,arguments);};
 const cs=callScreen;callScreen=function(name){stop();const special=syVoicemail(name);const r=cs.apply(this,arguments);
  if(special)return r;
  const st=S.querySelector('.native-call .call-status');if(!st)return r;

  const st2=st.cloneNode(true);st.replaceWith(st2);
  const me=run;
  const finish=()=>{if(me!==run)return;clearInterval(watch);if(!onCall()||!st2.isConnected)return;
   let story=false;try{story=(Object.values(STORY_CONVS).includes(name)||name==='엄마')&&!!ST().startedAt;}catch(e){}
   st2.textContent=story?'응답 없음':'대사 3446';
   tail=setTimeout(()=>{if(me===run&&onCall()&&st2.isConnected){run++;phone('recent');}},2500);};
  snd.onended=finish;
  try{snd.currentTime=0;snd.play().catch(()=>{if(me===run)tail=setTimeout(finish,9500);});}catch(e){tail=setTimeout(finish,9500);}

  watch=setInterval(()=>{if(me!==run)return clearInterval(watch);if(!onCall()||!st2.isConnected)stop();},300);
  return r;};
 try{call=callScreen;}catch(e){}
})();

(()=>{if(window.TUS_STORY!==2||typeof stCallScreen!=='function')return;
 const snd=new Audio('assets/story2/call-ringtone.m4a?v=1');snd.preload='auto';snd.loop=true;
 let cur=null,cap=0,unlocked=false;
 const stop=()=>{cur=null;clearTimeout(cap);try{snd.pause();}catch(e){}};

 const gameOn=()=>{try{return !!state.birthday&&!!ST().startedAt&&!document.querySelector('#setup-form,.s2i');}catch(e){return false;}};
 const sync=()=>{let r=null;try{r=ST().ringing;}catch(e){}
  if(!r||r.answered||!gameOn()){if(cur||!snd.paused)stop();return;}
  if(cur===r.at)return;
  const left=30000-(Date.now()-(r.at||Date.now()));if(left<=0){stop();return;}
  stop();cur=r.at;const me=cur;

  try{snd.muted=false;snd.currentTime=0;Promise.resolve(snd.play()).then(()=>{unlocked=true;},()=>{if(cur===me)cur=null;});}catch(e){cur=null;}
  cap=setTimeout(stop,left);};
 const sc=stCallScreen;stCallScreen=function(){const out=sc.apply(this,arguments);sync();return out;};

 const unlock=()=>{let r=null;try{r=ST().ringing;}catch(e){}
  if(r&&!r.answered&&gameOn()){if(snd.paused){cur=null;sync();}return;}
  if(unlocked||cur)return;
  try{snd.muted=true;Promise.resolve(snd.play()).then(()=>{unlocked=true;if(!cur){snd.pause();snd.currentTime=0;}},()=>{});}catch(e){}};
 for(const ev of ['pointerdown','touchend','keydown'])document.addEventListener(ev,unlock,{capture:true,passive:true});
 if(typeof stEndCall==='function'){const ec=stEndCall;stEndCall=function(){const out=ec.apply(this,arguments);sync();return out;};}
})();
