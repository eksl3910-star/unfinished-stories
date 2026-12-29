

if(window.TUS_STORY===2){const fix=()=>{try{const L=JSON.parse(localStorage.getItem('tus-endings')||'[]');if(Array.isArray(L)&&L.includes('END-20'))localStorage.setItem('tus-endings',JSON.stringify(L.filter(e=>e!=='END-20')));}catch(e){}
 try{const s=typeof ST==='function'?ST():null;if(!s)return;let ch=false;
  if(s.ending==='END-20'||s.endingId==='END-20'){for(const k of ['ending','endingAt','endingId','titleAt','titleShown','endCardClosed'])delete s[k];ch=true;}
  if(s.s&&s.s.GHOST){delete s.s.GHOST;ch=true;}if(ch){save();document.querySelector('.st-end-card')?.remove();}}catch(e){}};
 fix();setTimeout(fix,0);setTimeout(fix,1500);}
(()=>{if(window.TUS_STORY===2||typeof END_META==='undefined'||typeof END_SCENES==='undefined')return;
const WARN=15*60000,END=25*60000,PEOPLE=['sy','dh','yj','sb'];
END_META['END-20']=['히든','잠수','대사 220','#6f8396'];
END_SCENES['END-20']={conv:'sb',lines:['대사 221','대사 222','대사 223']};
const myLines=s=>Object.values(s.log||{}).reduce((n,l)=>n+(Array.isArray(l)?l.filter(x=>x.who==='me').length:0),0);
const waiting=()=>PEOPLE.some(c=>{try{return stUnread(c)>0||!!stPendingNode(c);}catch(e){return false;}});
let last=0;
function tick(){let s;try{s=ST();}catch(e){return;}if(!s?.startedAt)return;const g=s.s.GHOST=s.s.GHOST||{ms:0,me:0,warned:false};
 const now=Date.now(),dt=last?Math.min(now-last,10000):0;last=now;
 const me=myLines(s);if(me!==g.me){g.me=me;g.ms=0;g.warned=false;return;}
 const counting=(s.day||0)>=1&&!s.ending&&!s.endingAt&&!s.overnight&&!s.ringing&&document.visibilityState==='visible'&&!document.getElementById('pause-veil')&&waiting();
 if(!counting)return;g.ms+=dt;
 if(g.ms>=WARN&&!g.warned){g.warned=true;const t=now+1500;
  stPush('sb','them','대사 224',t);stPush('sb','them','대사 225',t+1400);
  stPush('dh','them','대사 226',t+5000);stPush('dh','them','대사 227',t+6600);}
 if(g.ms>=END){s.endingAt=now+3000;s.endingId='END-20';}
 if(Math.floor(g.ms/5000)!==Math.floor((g.ms-dt)/5000)||g.ms>=END)save();}
setInterval(tick,2000);
if(typeof I18N!=='undefined'){const T=[['잠수','Gone Quiet','대사 228','玩失踪'],
 ['대사 220','대사 229','대사 230','대사 231'],
 ['대사 221','대사 232','대사 233','대사 234'],['대사 222','Everyone’s worried about you','대사 235','대사 236'],
 ['대사 223','대사 237','대사 238','대사 239'],
 ['대사 224','Hey, you alive?','대사 240','대사 241'],['대사 225','대사 242','대사 243','대사 244'],
 ['대사 226','Ghosting us? lol','대사 245','대사 246'],['대사 227','…You’re okay, right?','대사 247','대사 248']];
 const en={},ja={},zh={};for(const [k,e,j,z] of T){en[k]=e;ja[k]=j;zh[k]=z;}I18N.register('en',en);I18N.register('ja',ja);I18N.register('zh-CN',zh);}
})();
