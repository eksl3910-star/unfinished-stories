/* Browser-local foreground app usage; launcher and locked surfaces never count. */
let screenUsagePeriod='day',screenUsageCategories=false;
const usageNow=()=>window.s3Now?window.s3Now():new Date(); /* 시즌3: 이야기 속 날짜로 적는다 */
function usageDateKey(date=usageNow()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');}
if(prefs.usageVersion!==2){prefs.usageLegacy={...prefs.usage};prefs.usage={};prefs.usageHistory={};prefs.usageVersion=2;savePrefs();}
prefs.usageHistory??={};
function usageDay(key=usageDateKey()){return prefs.usageHistory[key]||{apps:{},hours:Array.from({length:24},()=>({}))};}
function activeScreenUsageApp(){
 if(document.hidden||!deviceUnlocked||switcherShown||['home','folder','lock','passcode','setup'].includes(current))return '';
 if(!O.hidden&&['control-center-overlay','recent-overlay','spotlight-overlay'].some(c=>O.classList.contains(c)))return '';
 const key=uiAppKey();return Object.hasOwn(appNames,key)?key:'';
}
function recordScreenUsage(key,seconds,end=usageNow()){
 if(key&&Object.hasOwn(appNames,key)&&Number.isFinite(seconds)&&seconds>0){
  let start=end.getTime()-seconds*1000;
  while(start<end.getTime()){
   const date=new Date(start),day=usageDateKey(date),next=new Date(date.getFullYear(),date.getMonth(),date.getDate(),date.getHours()+1),stop=Math.min(next.getTime(),end.getTime()),amount=(stop-start)/1000;
   const bucket=prefs.usageHistory[day]??=usageDay(day);bucket.apps[key]=(bucket.apps[key]||0)+amount;const hour=bucket.hours[date.getHours()]??={};hour[key]=(hour[key]||0)+amount;start=stop;
  }
 }
 prefs.usage={...usageDay().apps};
 const days=Object.keys(prefs.usageHistory).sort();for(const day of days.slice(0,-56))delete prefs.usageHistory[day];
 const widget=document.querySelector('.today-usage');if(widget&&widget.dataset.minute!==String(Math.floor(usageTotal()/60))){widget.dataset.minute=String(Math.floor(usageTotal()/60));widget.querySelector('h2').textContent=elapsedLabel(usageTotal());const bars=widget.querySelector('.usage-bars');if(bars)bars.outerHTML=usageBars();widget.querySelectorAll('[data-id]').forEach(el=>{const label=el.querySelector('small');if(label)label.textContent=elapsedLabel(prefs.usage[el.dataset.id]||0);});}
}
function usageCategory(id){return ['kakao','instagram','weverse','postype'].includes(id)?0:['settings','safari','chatgpt','notes','files','calculator','calendar','appstore'].includes(id)?1:2;}
function usageCategoryValues(apps){const totals=[0,0,0];for(const [id,n] of Object.entries(apps))totals[usageCategory(id)]+=Number(n)||0;return totals;}
function usageSum(apps){return Object.values(apps).reduce((a,b)=>a+Number(b||0),0);}
function usageWeek(){const today=usageNow(),start=new Date(today.getFullYear(),today.getMonth(),today.getDate()-today.getDay());return Array.from({length:7},(_,i)=>{const d=new Date(start);d.setDate(start.getDate()+i);return usageDateKey(d);});}
function usageChart(columns,labels){const peak=Math.max(60,...columns.map(usageSum));return `<div class="screen-usage-chart" style="--usage-peak:${peak}">${columns.map((apps,i)=>`<div class="screen-usage-column"><div>${usageCategoryValues(apps).map((n,k)=>`<i class="usage-color-${k}" style="height:${n/peak*100}%"></i>`).join('')}</div><small>${labels[i]||''}</small></div>`).join('')}</div>`;}
usageTotal=function(){return usageSum(usageDay().apps);};
usageBars=function(){const hours=usageDay().hours,peak=Math.max(60,...hours.map(usageSum));return `<div class="usage-bars">${hours.map(apps=>`<span style="--bar:${usageSum(apps)/peak*100}%;--usage-color:#36b9cd"></span>`).join('')}</div>`;};
function screenUsageData(){const days=screenUsagePeriod==='day'?[usageDateKey()]:usageWeek(),apps={};for(const day of days)for(const [id,n] of Object.entries(usageDay(day).apps))apps[id]=(apps[id]||0)+n;return {days,apps,total:usageSum(apps)};}
screenTimePage=function(){
 current='settings';activeSettingsTitle='스크린 타임';closeOverlay();const {days,apps,total}=screenUsageData(),week=screenUsagePeriod==='week',today=usageNow(),categories=usageCategoryValues(apps),names=['소셜 미디어','생산성 및 금융','기타'];
 const weekGraph=usageChart(usageWeek().map(d=>usageDay(d).apps),['일','월','화','수','목','금','토']);
 const rows=screenUsageCategories?names.map((name,k)=>({id:String(k),name,value:categories[k]})):Object.entries(apps).filter(([id,n])=>appNames[id]&&n>0).sort((a,b)=>b[1]-a[1]).map(([id,n])=>({id,name:appNames[id],value:n}));const max=Math.max(1,...rows.map(r=>r.value));
 render(`<div class="app-page screen-usage-page"><header class="screen-usage-header">${B('settings',icon('back'),'aria-label="뒤로"')}<h1>${esc(state.name)}</h1><span></span></header><div class="content screen-usage-scroll"><div class="screen-usage-period">${['week','day'].map(p=>B('screen-usage-period',p==='week'?'주':'일',`data-id="${p}" class="${screenUsagePeriod===p?'selected':''}"`)).join('')}</div><h2>스크린 타임</h2><section class="screen-usage-card"><p>${week?'일일 평균':`오늘, ${today.getMonth()+1}월 ${today.getDate()}일`}</p><strong>${elapsedLabel(week?total/Math.max(1,Math.min(7,today.getDay()+1)):total)}</strong>${weekGraph}${week?'':usageChart(usageDay().hours,Array.from({length:24},(_,i)=>({0:'오전 12시',6:'오전 6시',12:'오후 12시',18:'오후 6시'}[i]||'')))}<div class="screen-usage-categories">${names.map((name,k)=>`<div class="usage-text-${k}">${name}<span>${elapsedLabel(categories[k])}</span></div>`).join('')}</div>${week?`<footer>총 스크린 타임<span>${elapsedLabel(total)}</span></footer>`:''}</section><p class="screen-usage-updated">오늘 ${today.toLocaleTimeString('ko-KR',{hour:'numeric',minute:'2-digit'})}에 업데이트됨</p><div class="screen-usage-list-heading"><h2>최다 사용</h2>${B('screen-usage-categories',screenUsageCategories?'앱 보기':'카테고리 보기')}</div><section class="screen-usage-card screen-usage-list">${rows.length?rows.map(r=>B('screen-usage-detail',`${screenUsageCategories?'':appIcon(r.id)}<span><b>${r.name}</b><small><i style="width:${r.value/max*100}%"></i>${elapsedLabel(r.value)}</small></span><em>›</em>`,`data-id="${r.id}"`)).join(''):'<p>사용 기록 없음</p>'}</section></div></div>`);
};
extraActions['screen-time-open']=()=>{screenUsagePeriod='day';screenTimePage();};
extraActions['screen-usage-period']=period=>{screenUsagePeriod=period==='week'?'week':'day';screenTimePage();};
extraActions['screen-usage-categories']=()=>{screenUsageCategories=!screenUsageCategories;screenTimePage();};
extraActions['screen-usage-detail']=id=>{const {apps}=screenUsageData(),total=screenUsageCategories?usageCategoryValues(apps)[Number(id)]:apps[id]||0;sheet(`<h2>${esc(screenUsageCategories?['소셜 미디어','생산성 및 금융','기타'][Number(id)]:appNames[id])}</h2><p>${elapsedLabel(total)}</p>${B('dismiss','완료','class="cancel"')}`);};
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('.today-usage')){e.preventDefault();extraActions['screen-time-open']();}});
recordScreenUsage('',0);
