/* One final renderer: preserve navigation state and animate only moving layers. */
const settingsPositions=new Map();
let motionRoute='',motionBack=false,motionDirection=0,motionLayer=null,motionAnimation=null,activePermissionsApp='';
const motionBaseRender=render;
function settingsRoute(root){if(!root?.classList.contains('ios-dark'))return '';return root.classList.contains('settings-root')?'설정':root.querySelector('h1')?.textContent||activeSettingsTitle;}
function saveSettingsPosition(root){const key=settingsRoute(root),scroll=root?.querySelector('.ios-settings-scroll');if(key&&scroll)settingsPositions.set(key,scroll.scrollTop);}
function restoreSettingsPosition(root){const key=settingsRoute(root),scroll=root?.querySelector('.ios-settings-scroll');if(!key||!scroll)return;scroll.scrollTop=settingsPositions.get(key)||0;root.querySelector('.settings-sticky-title')?.classList.toggle('shown',scroll.scrollTop>80);}
function syncScreenSurface(root){
 const glass=$('.glass');if(!root||typeof getComputedStyle!=='function')return;
 glass.dataset.gradient='false';const clear=['home','folder','lock','passcode'].includes(current),style=getComputedStyle(root),color=style.backgroundColor;
 glass.dataset.surface=current==='passcode'?'passcode':clear?'wallpaper':'opaque';
 glass.style.backgroundColor=clear?'#0e233f':color==='rgba(0, 0, 0, 0)'?'#fff':color;glass.style.backgroundImage=clear?'none':style.backgroundImage;glass.style.backgroundSize=style.backgroundSize;glass.style.backgroundPosition=style.backgroundPosition;glass.style.backgroundRepeat=style.backgroundRepeat;glass.dataset.gradient=String(!clear&&style.backgroundImage!=='none');
}
render=function(html,mode=''){saveSettingsPosition(S.firstElementChild);motionBaseRender(html,mode);restoreSettingsPosition(S.firstElementChild);syncScreenSurface(S.firstElementChild);};
const motionBaseDispatch=dispatch;
dispatch=function(action,id,el){motionBack=!!el?.closest('.ios-detail-header,.toolbar')&&el.getAttribute('aria-label')==='뒤로';if(action==='launcher-page')motionDirection=Number(id)>launcherPage?1:-1;return motionBaseDispatch(action,id,el);};
const motionLauncherSwipe=launcherSwipe;launcherSwipe=function(action){motionDirection=action==='next-page'?1:-1;motionLauncherSwipe(action);};
function setAirplaneMode(on){if(on===state.airplane)return;state.airplane=on;if(on){prefs.wifiBeforeAirplane=state.wifi;state.wifi=false;prefs.hotspot=false;}else{state.wifi=prefs.wifiBeforeAirplane??true;}save();savePrefs();}
const motionControlAction=extraActions['cc-toggle'];extraActions['cc-toggle']=id=>{if(id==='airplane'){setAirplaneMode(!state.airplane);controlCenter();}else motionControlAction?motionControlAction(id):(state[id]=!state[id],save(),controlCenter());};
extraActions['app-search-settings']=id=>{activePermissionsApp=id;darkPage('검색',group(B('permission-toggle',`<span>검색에서 앱 보기</span>${toggleUI(prefs.permissions?.[id]?.search!==false)}`,`class="ios-row" data-id="${id}" data-pref="search"`)),'application-access');};
extraActions['application-access']=()=>extraActions['app-permissions'](activePermissionsApp);
function widgetHome(){current='home';locked=false;closeOverlay();const d=offsetDate(20),c=weatherCache?.current,dayName=d.toLocaleDateString('ko-KR',{weekday:'long'});render(`<div class="homescreen widget-home"><div class="widgets">${B('calendar',`<small>${dayName}</small><b>${d.getDate()}</b><p>크리스마스 이브<br>케이크 찾기</p>`,'class="widget cal-widget" aria-label="캘린더 위젯"')}${B('weather',`<small>나의 위치</small><b>${c?Math.round(c.temperature_2m)+'°':'—'}</b><p>${c?weatherLabel(c.weather_code):'날씨'}</p>`,'class="widget weather-widget" aria-label="날씨 위젯"')}</div><div class="page-dots">${[0,1].map(n=>B('launcher-page','',`class="${launcherPage===n?'on':''}" data-id="${n}" aria-label="${n===1?'위젯 홈 화면':'폴더 홈 화면'}"`)).join('')}</div>${B('spotlight',icon('search')+'검색','class="home-search"')}<div class="dock">${['phone','messages','safari','settings'].map(id=>app(id,true)).join('')}</div>`,'white');}
// Draw once, after every app and status renderer is available.
rebuildRecords();setWallpaper();
