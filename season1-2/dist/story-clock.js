

(()=>{
const BASE=1/20000;
const GLIDE_MS_PER_MIN=450,GLIDE_MIN=2000,GLIDE_MAX=9000;

const PAUSE=.4;

const OR_SLOW=3;for(const ev of [...STORY_D0,...Object.values(STORY_DAYS).flatMap(d=>d.events||[])]){if(ev.after)ev.after[1]=Math.round(ev.after[1]*PAUSE);if(ev.or)ev.or[1]=Math.round(ev.or[1]*PAUSE*OR_SLOW);}
const toMin=hhmm=>{if(!hhmm)return null;const [h,m]=String(hhmm).split(':').map(Number);return h*60+m;};
const S_=()=>ST();

const waiting=()=>{const st=S_();if(!st?.startedAt||typeof stPendingNode!=='function')return false;for(const c of [...ST_CONV_ORDER,'agency']){const p=stPendingNode(c);if(p&&!STORY_NODES[p]?.small)return true;}return false;};
const idleRate=()=>waiting()?BASE/3:BASE;

stMinutes=function(at=Date.now()){const c=S_().clock;if(!c)return null;const r=c.rate||BASE;
 if(c.to!=null&&c.reach!=null&&at>=c.reach)return c.to+(at-c.reach)*(c.post||BASE);return c.base+(at-c.at)*r;};

{const c=S_().clock;if(c&&c.rate===undefined){const now=Date.now();S_().clock={base:c.base+(now-c.at)/60000,at:now,rate:BASE};save();}}
function glideTo(target,now=Date.now()){const s=S_(),c=s.clock;if(!c||target==null)return;const cur=stMinutes(now);if(target<=cur+.01)return;
 if(c.to!=null&&c.reach>now&&c.to>=target)return;
 const gap=target-cur,dur=Math.max(GLIDE_MIN,Math.min(GLIDE_MAX,gap*GLIDE_MS_PER_MIN));
 s.clock={base:cur,at:now,rate:gap/dur,to:target,reach:now+dur,post:idleRate()};save();}
const reached=t=>t==null||stMinutes()>=t-.01;

stSetClock=function(hhmm){glideTo(toMin(hhmm));};

const waitList=()=>S_().clockWait||(S_().clockWait={});
const dv=stDeliver;stDeliver=function(id){const node=STORY_NODES[id],s=S_();if(!node||s.nodes[id]){if(waitList()[id]){delete waitList()[id];save();}return dv.apply(this,arguments);}
 const t=toMin(node.at);if(!reached(t)){waitList()[id]=1;glideTo(t);save();return;}
 if(waitList()[id]){delete waitList()[id];save();}return dv.apply(this,arguments);};
const evTime=ev=>{const a=toMin(ev.clock),b=ev.node?toMin(STORY_NODES[ev.node]?.at):null;return a==null?b:b==null?a:Math.max(a,b);};

const QUIET=12000,ANSWER_WAIT=150000;
const busy=()=>{const st=S_(),now=Date.now();let last=0;for(const l of Object.values(st.log||{}))for(const x of l){if(!x.showAt)continue;if(x.showAt>now)return true;if(x.showAt>last)last=x.showAt;}
 if(now-last<QUIET)return true;for(const c of [...ST_CONV_ORDER,'agency']){const p=stPendingNode(c);if(p&&!STORY_NODES[p]?.small&&now-(st.nodes[p]?.deliveredAt||0)<ANSWER_WAIT)return true;}return false;};
const gate=f=>function(ev){if(ev.node&&busy())return;const t=evTime(ev);if(!reached(t)){glideTo(t);return;}return f.apply(this,arguments);};
stFire=gate(stFire);sdFire=gate(sdFire);

const STORY_START=()=>window.TUS_START||'2026-11-01';stDayDate=function(off){return new Date(2026,10,1+(Number(off)||0));};const fixDate=()=>{const st=S_();if(st.startedAt&&st.startDate!==STORY_START()){st.startDate=STORY_START();save();}};fixDate();

const retune=()=>{const st=S_(),c=st.clock;if(!c)return;const now=Date.now(),want=idleRate();
 if(c.to!=null&&c.reach>now){if(c.post!==want){c.post=want;save();}return;}
 const cur=c.to!=null&&c.reach<=now?null:c.rate;if(cur===want&&c.to==null)return;const m=stMinutes(now);st.clock={base:m,at:now,rate:want};save();};

const clockTick=()=>{const st=S_();if(!st?.startedAt)return;fixDate();retune();const w=st.clockWait;if(w)for(const id of Object.keys(w)){const t=toMin(STORY_NODES[id]?.at);if(reached(t))stDeliver(id);else glideTo(t);}};
const tick0=stTick;stTick=function(){const r=tick0.apply(this,arguments);clockTick();return r;};setInterval(clockTick,1000);

const gliding=()=>{const st=S_(),c=st.clock;const w=st.clockWait||{};for(const id of Object.keys(w))if(st.nodes?.[id]||!STORY_NODES[id]){delete w[id];save();}return !!(c&&c.reach>Date.now())||Object.keys(w).length>0;};
const day0=sdDayCheck;sdDayCheck=function(){if(gliding())return;return day0.apply(this,arguments);};
})();
