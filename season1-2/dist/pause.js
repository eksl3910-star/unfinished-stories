

(()=>{if(window.TUS_SELECT)return;  /* the start screen is choosing a story: nothing runs until the page reloads with the pick */
/* each story has its own paused clock and speed (story 2 keeps its keys under s2:) */
const S2=(()=>{try{return window.TUS_STORY===2||!!(sessionStorage.getItem('tus-story-picked')&&localStorage.getItem('tus-story')==='2');}catch(e){return false;}})();
const K=S2?'s2:pause-clock':'pause-clock',KS=S2?'s2:tus-speed':'tus-speed',RealDate=Date,realNow=RealDate.now.bind(RealDate);
const clamp=v=>Math.min(2,Math.max(1,Math.round((Number(v)||1)*20)/20));
let c={off:0,at:0};try{c=Object.assign(c,JSON.parse(localStorage.getItem(K)||'{}'));}catch(e){}
/* the speed lives outside the game's save keys, so starting over keeps it */
let sp=1;try{sp=clamp(localStorage.getItem(KS)||1);}catch(e){}
/* virtual time = vb + (real time − rb) × speed; saves from before speed existed start from their offset */
if(c.vb===undefined){const r=c.at||realNow();c.vb=r-(c.off||0);c.rb=r;}
const store=()=>{try{localStorage.setItem(K,JSON.stringify(c));}catch(e){}};
const vnow=()=>Math.round(c.vb+((c.at||realNow())-c.rb)*sp);
/* a new segment starting now at the current virtual time (while paused, the segment starts where it froze) */
const anchor=()=>{c.vb=vnow();c.rb=c.at||realNow();};
class VDate extends RealDate{constructor(...a){a.length?super(...a):super(vnow());}static now(){return vnow();}}
window.Date=VDate;
window.tusSpeed={get:()=>sp,set(v){const n=clamp(v);if(n===sp)return sp;anchor();sp=n;store();try{localStorage.setItem(KS,String(n));}catch(e){}dispatchEvent(new CustomEvent('tus-speed',{detail:n}));return sp;}};
const media=[];


let held=false;
window.tusHold={on(){if(c.at)return;anchor();c.at=realNow();c.rb=c.at;store();held=true;},off(){if(!held)return;held=false;if(c.at&&!document.getElementById('pause-veil'))unfreeze();}};
function pause(){if(c.at)return;anchor();c.at=realNow();c.rb=c.at;store();document.querySelectorAll('audio,video').forEach(m=>{if(!m.paused){m.pause();media.push(m);}});show();}
function unfreeze(){c.vb=vnow();c.at=0;c.rb=realNow();store();}
function resume(){if(!c.at)return;unfreeze();document.getElementById('pause-veil')?.remove();media.splice(0).forEach(m=>m.play?.().catch(()=>{}));}
function show(){if(document.getElementById('pause-veil')||!document.body)return;const v=document.createElement('div');v.id='pause-veil';
 v.style.cssText='position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:rgba(0,0,0,.45);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)';
 const b=document.createElement('button');b.type='button';let label='이어서 하기';try{if(localStorage.getItem('unfinished-language-v1')==='ja')label='続ける';}catch(e){}b.textContent=label;
 b.style.cssText='padding:14px 34px;border:0;border-radius:999px;background:rgba(255,255,255,.92);color:#000;font:600 17px -apple-system,BlinkMacSystemFont,sans-serif;cursor:pointer';
 b.addEventListener('click',resume);v.append(b);document.body.append(v);}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
addEventListener('pagehide',pause);
/* came back after closing the tab while paused */
/* changing the language reloads the page, which is not leaving the game */
let langSwitch=false;try{langSwitch=sessionStorage.getItem('lang-switch')==='1';sessionStorage.removeItem('lang-switch');}catch(e){}
if(c.at&&langSwitch)unfreeze();


if(c.at){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show();}
})();
