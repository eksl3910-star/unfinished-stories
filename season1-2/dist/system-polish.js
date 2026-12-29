/* Install final surface rules before drawing the first screen. */
if(!prefs.statusGaugeOnlyV1){prefs.batteryPercent=false;prefs.statusGaugeOnlyV1=true;savePrefs();}
const polishStatus=updateStatus;updateStatus=function(){polishStatus();const v=$('#control-battery-value');if(v)v.textContent=Math.floor(prefs.battery)+'%';};
const polishRebuild=rebuildRecords;rebuildRecords=function(){polishRebuild();for(const note of baseNotes)note.text=playerIdentityText(note.text);for(const file of FILE_RECORDS)file.text=playerIdentityText(file.text);};
const polishRender=render;render=function(html,mode=''){polishRender(playerIdentityText(html),mode);$('.glass').dataset.view=current;if(current!=='home'&&current!=='folder'&&launcherStage&&!spatialAnimation){launcherStage.hidden=true;launcherStage.style.visibility='hidden';}if(prefs.screenBrightness)$('.glass').style.filter=`brightness(${Math.max(25,prefs.screenBrightness)/100})`;};
const polishLock=lock;lock=function(){hiddenLibraryUnlocked=false;launcherStamp='';return polishLock();};extraActions.lock=lock;
function updatePasscodeFooter(){if(current!=='passcode')return;const b=$('#pin-footer-back');if(b){b.dataset.a=pin.length?'pin-delete':'lock';b.textContent=pin.length?'지우기':'취소';}}
const polishPinAction=extraActions.pin;extraActions.pin=key=>{polishPinAction(key);updatePasscodeFooter();};extraActions['pin-delete']=()=>extraActions.pin('⌫');extraActions['pin-emergency']=()=>sheet(`<h2>긴급 상황</h2><p>실제 긴급 통화는 휴대폰의 전화 앱에서 이용할 수 있습니다.</p>${B('dismiss','닫기','class="cancel"')}`);
let recentCloseEpoch=0;
const polishRecent=recentApps;recentApps=function(){recentCloseEpoch++;if(!deviceUnlocked)return passcode();snapshotApp();if(!recentViews.size){if(!O.hidden)closeOverlay();return;}return polishRecent();};
removeRecent=function(id){recentViews.delete(id);if(lastUiApp===id){lastUiApp='';lastUiSession=null;}const card=O.querySelector(`[data-recent="${id}"]`);if(card){card.dataset.swiping='yes';const done=()=>card.remove();if(card.animate&&!spatialReduced())card.animate([{translate:card.style.translate||'0 0',opacity:card.style.opacity||'1'},{translate:'0 -120%',opacity:0}],{duration:180,easing:spatialEasing}).finished.catch(()=>{}).finally(done);else done();}if(recentViews.size)return;const epoch=++recentCloseEpoch;setTimeout(()=>{if(epoch!==recentCloseEpoch||recentViews.size||!switcherShown)return;const finish=()=>{if(epoch!==recentCloseEpoch||recentViews.size)return;closeOverlay();lastUiApp='';home();};if(O.animate&&!spatialReduced())O.animate([{opacity:1},{opacity:0}],{duration:140,easing:'ease-out'}).finished.catch(()=>{}).finally(finish);else finish();},180);};
let weatherWarmPromise=null;
async function warmWeatherAccess(){if(!experienceConsent.decided||!experienceConsent.location)return;if(weatherWarmPromise)return weatherWarmPromise;weatherWarmPromise=(async()=>{if(!grantedWeatherCoords){const access=await requestLocationAccess();if(!experienceConsent.location)return;if(!access.allowed){experienceConsent.location=false;experienceConsent.locationAccess=access.status;persistExperienceConsent();if(current==='weather')polishWeather();return;}grantedWeatherCoords=access.coords;}if(grantedWeatherCoords)await fetchWeatherCoordinates(grantedWeatherCoords.lat,grantedWeatherCoords.lon);})().finally(()=>weatherWarmPromise=null);return weatherWarmPromise;}
const polishWeather=weather;weather=function(){polishWeather();if(experienceConsent.location&&!weatherCache){$('#weather-content').innerHTML='<div class="weather-location"><h1>날씨</h1><p>현재 위치</p><div class="weather-loading-spinner"></div></div>';warmWeatherAccess();}};extraRoutes.weather=weather;extraActions.weather=weather;
const polishCaptureAction=extraActions['camera-shoot'];extraActions['camera-shoot']=async()=>{await polishCaptureAction();if(current==='camera'){const p=photoData.find(p=>!state.deleted.includes(p.id));if(p)$('#camera-recent').innerHTML=image(p.id);}};
// A single first draw ensures no legacy notification icons or backgrounds flash through.
rebuildRecords();setWallpaper();if(state.birthday)lock();else setup();if(state.birthday&&!experienceConsent.decided)openExperienceConsent();else if(experienceConsent.location)warmWeatherAccess();

/* the home bar follows the page: white on a light page could not be seen (Music, Notes) */
{const barBase=render;const lightPage=()=>{for(const el of [S.firstElementChild,S]){if(!el)continue;const m=getComputedStyle(el).backgroundColor.match(/[\d.]+/g);if(!m||m[3]==='0')continue;return (Number(m[0])*.3+Number(m[1])*.59+Number(m[2])*.11)>190;}return false;};
 render=function(...a){const r=barBase.apply(this,a);if(current!=='home'&&typeof getComputedStyle==='function'&&lightPage()){$('#home').classList.remove('light');$('#status').classList.remove('white');}return r;};}

/* Photos: the grids use small copies (assets/story/t), loaded as they scroll into view. Full pictures are only for the photo itself. */
{const thumbBase=render,small=()=>{for(const img of S.querySelectorAll('.photo-thumb img,.detail-album-cards img,.st-shared-img')){const src=img.getAttribute('src')||'',m=src.match(/^(.*assets\/story\/)([\w-]+\.webp)$/);img.loading='lazy';img.decoding='async';if(!m)continue;img.onerror=()=>{img.onerror=null;img.src=src;};img.src=m[1]+'t/'+m[2];}};
 render=function(...a){const r=thumbBase.apply(this,a);if(S.querySelector('.detail-photos,.detail-photo-grid'))small();return r;};
 for(const name of ['st-shared'])if(extraActions[name]){const f=extraActions[name];extraActions[name]=(...a)=>{const r=f(...a);small();return r;};}}



try{const root=document.documentElement;
 const st=document.createElement('style');st.textContent='@media(max-width:600px){body{height:max(100svh,var(--tus-vh,0px))!important}.iphone{height:calc(max(100svh,var(--tus-vh,0px)) - var(--shell-top,0px) - var(--shell-bottom-gap,0px))!important}}';
 (document.head||root)?.appendChild?.(st);
 const fit=()=>{const h=Math.round(window.innerHeight||0);if(h>200)root.style.setProperty('--tus-vh',h+'px');};
 fit();for(const ev of ['resize','orientationchange','pageshow','focus'])window.addEventListener?.(ev,fit);
 document.addEventListener?.('visibilitychange',()=>{if(!document.hidden){fit();setTimeout(fit,300);}});
 for(const t of [100,600,1500,4000])setTimeout(fit,t);}catch(e){}
