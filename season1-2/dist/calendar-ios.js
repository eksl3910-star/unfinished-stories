

(()=>{
const CAL_W=['일','월','화','수','목','금','토'];
const calToday=()=>typeof stDayDate==='function'&&typeof ST==='function'&&ST().startedAt?stDayDate(ST().day||0):new Date();
const ck=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
let calSel=null,calList=true,calYearView=false,calFocus=null;
state.calUser=state.calUser&&typeof state.calUser==='object'?state.calUser:{};
const calEv=d=>{const k=ck(d),e=calendarEvents[k],u=state.calUser[k]||[];return [...(e?[{t:e[0],c:e[1]||''}]:[]),...u.map(t=>({t,c:''}))];};
const ICON={
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4 7 12l8 8"/></svg>',
 list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3.5" y="4" width="17" height="7" rx="2"/><rect x="3.5" y="13" width="17" height="7" rx="2"/><path d="M7 7.5h6M7 16.5h6"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.6-4.6"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 4v16M4 12h16"/></svg>',
 cals:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M3.5 9h17" /><path d="M7.5 12.5h.01M10.5 12.5h.01M13.5 12.5h.01M16.5 12.5h.01M7.5 15.5h.01M10.5 15.5h.01M13.5 15.5h.01" stroke-width="2.2" stroke-linecap="round"/></svg>',
 inbox:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 13.5 6.5 6h11l2.5 7.5V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18z"/><path d="M4 13.5h4.5a3.5 3.5 0 0 0 7 0H20"/></svg>'};
function calMonth(y,m){const today=calToday(),sel=calSel||today,first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();
 const cells=[];for(let i=0;i<first;i++)cells.push('');for(let d=1;d<=days;d++)cells.push(d);
 const weeks=[];for(let i=0;i<cells.length;i+=7)weeks.push(cells.slice(i,i+7));
 const cell=(d,col)=>{if(!d)return '<span class="cal-c empty"></span>';const dt=new Date(y,m,d),isT=ck(dt)===ck(today),isS=calSel&&ck(dt)===ck(sel),ev=calEv(dt);
  const cls=['cal-c',col===0||col===6?'we':'',isT?'today':'',isS?'sel':''].join(' ');
  return B('cal-day',`<b>${d}</b>${ev.slice(0,2).map(e=>`<em>${esc(e.t)}</em>`).join('')}${ev.length>2?`<em class="more">+${ev.length-2}</em>`:''}`,`data-id="${ck(dt)}" class="${cls}"`);};
 return `<section class="cal-month" data-month="${y}-${m+1}"><h2 class="cal-mname" style="--col:${first}">${m+1}월</h2>${weeks.map((w,wi)=>`<div class="cal-week" style="${wi===0?`--start:${first}`:''}${wi===weeks.length-1?`;--end:${w.length}`:''}">${Array.from({length:7},(_,c)=>cell(w[c],c)).join('')}</div>`).join('')}</section>`;}
function calDayList(){const d=calSel||calToday(),ev=calEv(d);
 return `<div class="cal-list"><p class="cal-list-date">${d.getMonth()+1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일</p>${ev.length?ev.map(e=>`<div class="cal-ev"><i></i><span><b>${esc(e.t)}</b>${e.c?`<small>${esc(e.c)}</small>`:''}</span><small class="cal-ev-t">하루 종일</small></div>`).join(''):'<p class="cal-none">이벤트 없음</p>'}</div>`;}
function calYear(y){return `<div class="cal-years"><h1 class="cal-ytitle">${y}년</h1><div class="cal-ygrid">${Array.from({length:12},(_,m)=>{const first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate(),t=calToday();
 return B('cal-ymonth',`<b>${m+1}월</b><span class="cal-mini">${'<i></i>'.repeat(first)}${Array.from({length:days},(_,i)=>`<i class="${y===t.getFullYear()&&m===t.getMonth()&&i+1===t.getDate()?'t':''}">${i+1}</i>`).join('')}</span>`,`data-id="${y}-${m}"`);}).join('')}</div></div>`;}
calendar=function(){current='calendar';const t=calToday(),focus=calFocus||new Date(t.getFullYear(),t.getMonth(),1);
 const top=`<header class="cal-top">${B('cal-year',`${ICON.back}<span>${calYearView?focus.getFullYear()-0:focus.getFullYear()}년</span>`,'class="cal-glass cal-yearbtn"')}<span class="cal-glass cal-tools">${B('cal-listmode',ICON.list,`class="${calList?'on':''}" aria-label="목록"`)}${B('cal-noop',ICON.search,'aria-label="검색"')}${B('cal-add',ICON.plus,'aria-label="추가"')}</span></header>`;
 if(calYearView){render(`<div class="app-page cal-page">${top}<div class="content cal-scroll">${calYear(focus.getFullYear())}</div></div>`,'');return;}
 const months=[];for(let k=-6;k<=12;k++){const d=new Date(focus.getFullYear(),focus.getMonth()+k,1);months.push(calMonth(d.getFullYear(),d.getMonth()));}
 render(`<div class="app-page cal-page${calList?' split':''}">${top}<div class="cal-head"><h1 class="cal-title" id="cal-title">${focus.getMonth()+1}월</h1><div class="cal-wd">${CAL_W.map((w,i)=>`<span class="${i===0||i===6?'we':''}">${w}</span>`).join('')}</div></div>
 <div class="content cal-scroll" id="cal-scroll">${months.join('')}</div>${calList?calDayList():''}
 <div class="cal-bottom">${B('cal-today','오늘','class="cal-glass cal-todaybtn"')}<span class="cal-glass cal-tools">${B('cal-noop',ICON.cals,'aria-label="캘린더"')}${B('cal-noop',ICON.inbox,'aria-label="받은 편지함"')}</span></div></div>`,'');
 const sc=[...S.querySelectorAll('#cal-scroll')].find(e=>!e.closest('.motion-outgoing')),target=sc?.querySelector(`[data-month="${focus.getFullYear()}-${focus.getMonth()+1}"]`);if(sc&&target){target.classList.add('top');sc.scrollTop=target.offsetTop+target.querySelector('.cal-week').offsetTop-sc.offsetTop;}
 const title=sc?.closest('.cal-page')?.querySelector('#cal-title');sc?.addEventListener('scroll',()=>{let cur=null;for(const m of sc.querySelectorAll('.cal-month')){if(m.offsetTop-sc.offsetTop<=sc.scrollTop+40)cur=m;}if(cur&&title){const [yy,mm]=cur.dataset.month.split('-').map(Number);title.textContent=mm+'월';calFocus=new Date(yy,mm-1,1);{const yb=S.querySelector('.cal-yearbtn span');if(yb)yb.textContent=yy+'년';}}},{passive:true});};
extraRoutes.calendar=calendar;
Object.assign(extraActions,{
 'cal-day':k=>{const [y,m,d]=k.split('-').map(Number);calSel=new Date(y,m-1,d);calFocus=new Date(y,m-1,1);
  /* select in place: no re-render, so the page neither slides nor jumps */
  const page=[...S.querySelectorAll('.cal-page')].find(e=>!e.closest('.motion-outgoing'))||S;page.querySelectorAll('.cal-c.sel').forEach(c=>c.classList.remove('sel'));page.querySelector(`.cal-c[data-id="${k}"]`)?.classList.add('sel');
  const list=page.querySelector('.cal-list');if(list)list.outerHTML=calDayList();},
 'cal-today':()=>{calSel=null;calYearView=false;calFocus=null;calendar();},
 'cal-listmode':()=>{calList=!calList;calendar();},
 'cal-year':()=>{calYearView=!calYearView;calendar();},
 'cal-ymonth':k=>{const [y,m]=k.split('-').map(Number);calFocus=new Date(y,m,1);calYearView=false;calendar();},
 'cal-noop':()=>{},
 'cal-add':()=>{const d=calSel||calToday();sheet(`<h2>새로운 이벤트</h2><p>${d.getMonth()+1}월 ${d.getDate()}일</p><form id="cal-add-form"><input id="cal-add-t" placeholder="제목" autocomplete="off" aria-label="제목"></form>${B('cal-add-save','추가','class="row"')}${B('dismiss','취소','class="cancel"')}`);$('#cal-add-t')?.focus();$('#cal-add-form')?.addEventListener('submit',e=>{e.preventDefault();extraActions['cal-add-save']();});},
 'cal-add-save':()=>{const t=$('#cal-add-t')?.value.trim();if(!t)return;const k=ck(calSel||calToday());(state.calUser[k]=state.calUser[k]||[]).push(t);save();closeOverlay();calendar();},
 'calendar-today':()=>extraActions['cal-today']()});
})();
