

(()=>{if(window.TUS_STORY!==2||!window.TUS_ADMIN)return;
let on=false,want='cheat';try{on=/[?&]hiddentest\b/.test(location.search)||/hiddentest/.test(location.hash);

 const m=String(location.search+location.hash).match(/hiddentest=(cheat|family|crop)/);if(m)want=m[1];}catch(e){}
if(!on)return;
const NAME={cheat:'바람',family:'대사 3616',crop:'대사 3617'};
const apply=()=>{try{
 if(typeof ST!=='function'||typeof sdNewDay!=='function'||typeof state==='undefined')return false;
 const s=ST(),sv=s.s;if(!state.birthday||!s.startedAt||s.ending)return false;
 if(sv.S2_HIDDEN_TEST)return true;
 sv.S2_TRUTH=want;sv.S2_TRUTH_LOCKED=true;sv.S2_TRUTH_P={cheat:0,crop:0,family:0,[want]:100};delete sv.S2_SELF_END;
 let g=0;while((s.day||0)<4&&g++<6)sdNewDay();
 sv.S2_HIDDEN_TEST=Date.now();save();
 try{if(typeof floodBanner==='function')floodBanner('x','대사 3618',NAME[want]+'대사 3619');}catch(e){}
 return true;}catch(e){return false;}};
const t=setInterval(()=>{if(apply())clearInterval(t);},1000);
})();
