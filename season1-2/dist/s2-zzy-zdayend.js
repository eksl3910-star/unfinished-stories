

(()=>{if(window.TUS_STORY!==2||typeof sdDayCheck!=='function'||typeof STORY_DAYS==='undefined')return;
const ref=k=>{try{return typeof stRef==='function'?stRef(k):0;}catch(e){return 0;}};
const onTheWay=()=>{const s=ST(),day=STORY_DAYS[s.day];if(!day||!Array.isArray(day.events))return null;
 for(const ev of day.events){if(!ev||!ev.node||s.fired[ev.id]||s.nodes[ev.node])continue;
  if(ev.need){const needs=Array.isArray(ev.need)?ev.need:[ev.need];if(!needs.some(k=>s.s[k]))continue;}
  const a=Array.isArray(ev.after)?ref(ev.after[0]):0,o=Array.isArray(ev.or)?ref(ev.or[0]):0;
  if(!a&&!o)continue;

  const due=Math.min(a?a+ev.after[1]*1000:Infinity,o?o+ev.or[1]*1000:Infinity);
  if(Date.now()<due+120000)return ev.id;}
 return null;};
const dc=sdDayCheck;sdDayCheck=function(){try{const s=ST();if(!s.overnight&&!s.ending&&(s.day||0)<4&&onTheWay()){if(s.dayDoneAt){s.dayDoneAt=0;save();}return;}}catch(e){}
 return dc.apply(this,arguments);};
window.S2_DAY_ON_THE_WAY=onTheWay;
})();
