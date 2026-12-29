/* Persistent launcher pages and geometry-based navigation. No cross-fades. */
let launcherStage=null,launcherTrack=null,launcherFooter=null,launcherBuildSlot=null,launcherStamp='',launcherDragX=0,launcherWidth=0,launcherScrollAnimation=null;
let spatialRoute='',spatialApp='',spatialOrigin=null,spatialAnimation=null,spatialOutgoing=null,spatialIncoming=null,spatialOutgoingAnimation=null,spatialEpoch=0,spatialAction='';
const spatialNavigation=new Map(),spatialPositions=new Map();
const spatialBaseRender=render,spatialBaseHome=home,spatialBaseDispatch=dispatch;
const spatialEasing='cubic-bezier(.22,.75,.2,1)';
function spatialReduced(){return window.matchMedia('(prefers-reduced-motion: reduce)').matches;}
function removeSpatialOutgoing(){++spatialEpoch;spatialAnimation?.cancel();spatialOutgoingAnimation?.cancel();spatialAnimation=null;spatialOutgoingAnimation=null;spatialOutgoing?.remove();spatialOutgoing=null;S.querySelector(':scope>.motion-dim')?.remove();spatialIncoming?.classList.remove('motion-incoming');spatialIncoming=null;delete S.dataset.transition;}
function spatialBackDirection(app,next,previousApp,previousRoute,explicit=false){
 if(!app)return false;let stack=spatialNavigation.get(app);
 if(app!==previousApp||!stack){spatialNavigation.set(app,[next]);return false;}
 if(next===previousRoute)return false;
 const found=stack.lastIndexOf(next),back=explicit||found>=0&&found<stack.length-1;
 if(found>=0)stack=stack.slice(0,found+1);else{if(explicit)stack.pop();stack.push(next);}
 spatialNavigation.set(app,stack);return back;
}
function saveSpatialPosition(root,key){if(root?.querySelectorAll&&key)spatialPositions.set(key,[...root.querySelectorAll('.content,.ios-settings-scroll')].map(el=>el.scrollTop));}
function restoreSpatialPosition(root,key){const values=spatialPositions.get(key);if(values)root.querySelectorAll('.content,.ios-settings-scroll').forEach((el,i)=>{el.scrollTop=values[i]||0;});}
/* 바탕이 비치는 화면은 겹치는 동안만 바탕색을 채운다 */
function spatialSolid(el,color){if(!el)return;const c=getComputedStyle(el);if(c.backgroundColor==='rgba(0, 0, 0, 0)'&&c.backgroundImage==='none'){el.style.backgroundColor=color||'#fff';return ()=>{el.style.backgroundColor='';};}}
function animateSpatialPages(root,oldRoot,back,top,scrolls=[],oldColor=''){
  
 const epoch=spatialEpoch,options={duration:340,easing:'cubic-bezier(.25,.8,.25,1)'},incoming=back?'translate3d(-100%,0,0)':'translate3d(100%,0,0)';const clearSolid=oldRoot?spatialSolid(root,$('.glass').style.backgroundColor):null;
 S.dataset.transition=back?'back':'forward';root.classList.add('motion-incoming');spatialIncoming=root;
 if(oldRoot){oldRoot.classList.add('motion-outgoing');oldRoot.style.setProperty('--motion-top',top+'px');oldRoot.inert=true;oldRoot.setAttribute('aria-hidden','true');oldRoot.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));S.append(oldRoot);oldRoot.querySelectorAll('.content,.ios-settings-scroll').forEach((el,i)=>{el.scrollTop=scrolls[i]||0;});spatialOutgoing=oldRoot;spatialSolid(oldRoot,oldColor);spatialOutgoingAnimation=oldRoot.animate([{transform:'translate3d(0,0,0)'},{transform:back?'translate3d(100%,0,0)':'translate3d(-100%,0,0)'}],{...options,fill:'forwards'});}
 spatialAnimation=root.animate([{transform:incoming},{transform:'translate3d(0,0,0)'}],options);
 Promise.allSettled([spatialAnimation.finished,spatialOutgoingAnimation?.finished]).then(()=>{oldRoot?.remove();clearSolid?.();root.classList.remove('motion-incoming');if(epoch!==spatialEpoch)return;spatialAnimation=null;spatialOutgoingAnimation=null;spatialOutgoing=null;spatialIncoming=null;delete S.dataset.transition;});
}
function revealLauncherBackdrop(){if(!deviceUnlocked||['lock','passcode','setup'].includes(current)){if(launcherStage){launcherStage.hidden=true;launcherStage.style.visibility='hidden';launcherStage.inert=true;launcherStage.setAttribute('aria-hidden','true');}return;}const glass=$('.glass');if(launcherStage){launcherStage.hidden=false;launcherStage.style.visibility='visible';}glass.dataset.surface='wallpaper';glass.dataset.gradient='false';glass.style.backgroundImage='none';glass.style.backgroundColor='transparent';}
function launcherStateStamp(){return JSON.stringify([state.name,state.birthday,state.sumInstalled,prefs.hidden,prefs.removed,hiddenLibraryUnlocked,/* 시즌3: 앱스토어에서 받은 앱이 폴더 겉에도 바로 보이게 */LAUNCH_FOLDERS.map(f=>f.apps.join())]);}
function buildLauncher(){
 if(!S.replaceChildren||!S.parentElement)return false;
 if(launcherStage&&launcherStamp===launcherStateStamp())return true;
 if(!launcherStage){launcherStage=document.createElement('div');launcherStage.className='launcher-stage';launcherStage.setAttribute('aria-label','홈 화면');S.parentElement.insertBefore(launcherStage,S);}
 launcherStage.innerHTML='<div class="launcher-viewport"><div class="launcher-track"></div></div><div class="launcher-footer"></div>';
 launcherTrack=launcherStage.querySelector('.launcher-track');launcherFooter=launcherStage.querySelector('.launcher-footer');
 const saved={current,locked},builders=[todayView,launcherHome,widgetHome,appLibrary];
 for(let i=0;i<4;i++){const slot=document.createElement('div');slot.className='launcher-slot';slot.dataset.page=String(i-1);slot.setAttribute('aria-hidden','true');slot.inert=true;launcherTrack.append(slot);launcherBuildSlot=slot;builders[i]();launcherBuildSlot=null;if(i===1){for(const selector of ['.page-dots','.home-search','.dock']){const node=slot.querySelector(selector);if(node)launcherFooter.append(node);}}else if(i===2){slot.querySelectorAll('.page-dots,.home-search,.dock').forEach(n=>n.remove());}}
 current=saved.current;locked=saved.locked;launcherStamp=launcherStateStamp();launcherStage.hidden=!deviceUnlocked;launcherStage.style.visibility=deviceUnlocked?'visible':'hidden';launcherStage.inert=current!=='home';launcherStage.setAttribute('aria-hidden',String(current!=='home'));setLauncherPosition(launcherPage,0);return true;
}
function updateLauncherRecords(){
 if(!launcherStage)return;const usage=launcherStage.querySelector('.today-usage h2');if(usage)usage.textContent=elapsedLabel(usageTotal());const unread=3-['sy','dh','yj'].filter(id=>state.read.includes(id)).length;
 launcherStage.querySelectorAll('.badge,.folder-badge').forEach(el=>{el.textContent=String(unread);el.hidden=!unread;});
 const weather=launcherStage.querySelector('[aria-label="날씨 위젯"]');if(weather&&weatherCache){weather.querySelector('b').textContent=Math.round(weatherCache.current.temperature_2m)+'°';weather.querySelector('p').textContent=weatherLabel(weatherCache.current.weather_code);}
 launcherFooter.querySelectorAll('[data-a="launcher-page"]').forEach(el=>el.classList.toggle('on',Number(el.dataset.id)===launcherPage));
}
let launcherDragging=false,launcherDragBase=0,launcherOffset=0,launcherAnimationEpoch=0,launcherFooterAnimation=null;
function launcherPixelOffset(){if(!launcherTrack)return 0;if(typeof getComputedStyle!=='function')return launcherOffset;const value=getComputedStyle(launcherTrack).transform;if(value==='none')return 0;const values=value.match(/matrix(?:3d)?\(([^)]+)\)/)?.[1].split(',').map(Number);return values?(values.length===16?values[12]:values[4]):launcherOffset;}
function paintLauncherOffset(offset){
 if(!launcherTrack)return;const width=launcherStage.clientWidth||390;launcherWidth=width;launcherOffset=offset;launcherTrack.style.transform=`translate3d(${offset}px,0,0)`;
 const position=-offset/width-1,travel=Math.max(0,Math.min(1,position<0?-position:position>1?position-1:0)),footerX=position<0?-position*width:position>1?-(position-1)*width:0;launcherFooter.style.transform=`translate3d(${footerX}px,0,0)`;$('.glass').style.setProperty('--launcher-frost',String(travel));launcherFooter.inert=launcherPage<0||launcherPage>1;launcherFooter.setAttribute('aria-hidden',String(launcherPage<0||launcherPage>1));
 launcherTrack.querySelectorAll('.launcher-slot').forEach(slot=>{const n=Number(slot.dataset.page),left=(n+1)*width+offset;slot.style.visibility=left<width-.5&&left>-width+.5?'visible':'hidden';slot.inert=n!==launcherPage;slot.setAttribute('aria-hidden',String(n!==launcherPage));});
}
function stopLauncherAnimation(){launcherAnimationEpoch++;launcherScrollAnimation?.cancel();launcherFooterAnimation?.cancel();launcherScrollAnimation=null;launcherFooterAnimation=null;}
function setLauncherPosition(page,dx){if(!launcherTrack)return;paintLauncherOffset(-(page+1)*(launcherStage.clientWidth||390)+dx);}
function dragLauncher(dx){
 if(!launcherTrack||current!=='home'||!O.hidden)return;if(!launcherDragging){launcherDragBase=launcherPixelOffset();stopLauncherAnimation();launcherDragging=true;}
 const width=launcherStage.clientWidth||390,min=-3*width,raw=launcherDragBase+dx;launcherDragX=dx;paintLauncherOffset(raw>0?raw*.22:raw<min?min+(raw-min)*.22:raw);
}
function settleLauncher(page,animate=true){
 if(!launcherTrack)return;const from=launcherPixelOffset(),footerFrom=typeof getComputedStyle==='function'?getComputedStyle(launcherFooter).transform:launcherFooter.style.transform;stopLauncherAnimation();const epoch=launcherAnimationEpoch;launcherPage=Math.max(-1,Math.min(2,page));launcherDragging=false;launcherDragX=0;const target=-(launcherPage+1)*(launcherStage.clientWidth||390);paintLauncherOffset(target);updateLauncherRecords();
 if(!animate||spatialReduced()||!launcherTrack.animate||Math.abs(from-target)<.5)return;
 const width=launcherWidth;launcherTrack.querySelectorAll('.launcher-slot').forEach(slot=>{const x=(Number(slot.dataset.page)+1)*width;if(x+Math.max(from,target)>-width&&x+Math.min(from,target)<width)slot.style.visibility='visible';});
 launcherScrollAnimation=launcherTrack.animate([{transform:`translate3d(${from}px,0,0)`},{transform:`translate3d(${target}px,0,0)`}],{duration:300,easing:spatialEasing});launcherFooterAnimation=launcherFooter.animate([{transform:footerFrom},{transform:launcherFooter.style.transform}],{duration:300,easing:spatialEasing});launcherScrollAnimation.finished.catch(()=>{}).finally(()=>{if(epoch===launcherAnimationEpoch&&!launcherDragging){paintLauncherOffset(target);launcherScrollAnimation=null;launcherFooterAnimation=null;}});
}
function cancelLauncherDrag(){if(launcherDragging)settleLauncher(Math.round(-launcherPixelOffset()/(launcherWidth||390)-1));}
function launcherAppRect(id){
 if(!launcherStage)return null;const dock=launcherFooter.querySelector(`[data-a="app"][data-id="${id}"] .native-image`),slot=launcherTrack.querySelector(`[data-page="${launcherPage}"]`),direct=slot?.querySelector(`[data-a="app"][data-id="${id}"] .native-image`),folder=LAUNCH_FOLDERS.find(f=>f.apps.includes(id)),folderIcon=folder&&slot?.querySelector(`[data-a="launcher-folder"][data-id="${folder.id}"] .folder-icon`);return(dock||direct||folderIcon)?.getBoundingClientRect()||spatialOrigin;
}
function rectTransform(rect,root){const bounds=root.getBoundingClientRect();if(!rect||!bounds.width||!bounds.height)return 'translate3d(0,35%,0) scale(.4)';return `translate3d(${rect.left-bounds.left}px,${rect.top-bounds.top}px,0) scale(${rect.width/bounds.width},${rect.height/bounds.height})`;}
/* Closing an app, as on iOS: the screen quickly gives way to the app's own icon, and that icon is what shrinks onto its place on the home screen.
   The real icon stays hidden until the moving one lands exactly on it, so the swap at the end cannot be seen. */
function closeIntoIcon(root,id,start){
 const glass=$('.glass'),g=glass.getBoundingClientRect(),W=glass.offsetWidth,H=glass.offsetHeight,k=g.width/(W||g.width),slot=launcherTrack.querySelector(`[data-page="${launcherPage}"]`);
 const real=launcherFooter.querySelector(`[data-a="app"][data-id="${id}"] .native-image`)||slot?.querySelector(`[data-a="app"][data-id="${id}"] .native-image`)||slot?.querySelector(`.folder-icon [data-app-id="${id}"]`);
 const rect=real?.getBoundingClientRect()||launcherAppRect(id),holder=document.createElement('div');holder.innerHTML=appIcon(id);const icon=holder.firstElementChild;
 if(!rect||!icon||/rot-/.test(document.documentElement.className))return null;
 const BASE=62,from=`translate3d(0,${(H-W)/2}px,0) scale(${W/BASE})`,to=`translate3d(${(rect.left-g.left)/k}px,${(rect.top-g.top)/k}px,0) scale(${rect.width/k/BASE})`,options={duration:400,easing:'cubic-bezier(.3,.7,.2,1)',fill:'forwards'};
 icon.classList.add('spatial-icon');icon.style.width=icon.style.height=BASE+'px';glass.append(icon);if(real)real.style.visibility='hidden';
 icon.animate([{transform:from,opacity:0},{offset:.4,opacity:1},{transform:to,opacity:1}],options);
 const closing=root.animate([{transform:start,borderRadius:'22px',opacity:1},{offset:.62,opacity:0},{transform:rectTransform(rect,root),borderRadius:'180px',opacity:0}],options);
 closing.finished.catch(()=>{}).finally(()=>{if(real)real.style.visibility='';icon.remove();});
 return closing;
}
function showPersistentHome(){
 if(!buildLauncher())return spatialBaseHome();const root=S.firstElementChild,appId=lastUiApp;const intoIsland=/^(music|mu-|ml-)/.test(current||'')&&typeof mu!=='undefined'&&mu.playing&&$('#mu-island');saveSettingsPosition(root);snapshotApp();removeSpatialOutgoing();stopCamera();clearInterval(watchTimer);closeOverlay();
 current='home';$('.glass').dataset.view='home';locked=false;lastUiApp='';lastUiSession=null;swapScreen(()=>S.replaceChildren());S.classList.remove('native-app','detail-dark');$('.glass').classList.remove('detail-dark-surface');S.classList.add('launcher-visible');S.dataset.app='';S.style.background='transparent';
 launcherStage.hidden=false;launcherStage.style.visibility='visible';launcherStage.inert=false;launcherStage.setAttribute('aria-hidden','false');setLauncherPosition(launcherPage,0);updateLauncherRecords();revealLauncherBackdrop();$('#status').className='status white';$('#home').classList.add('light');updateStatus();spatialRoute='home:'+launcherPage;spatialApp='';
 if(root&&appId&&root.animate&&!spatialReduced()){
  root.classList.add('spatial-closing');root.inert=true;root.setAttribute('aria-hidden','true');$('.glass').append(root);spatialOutgoing=root;const start=root.style.transform||'none';root.style.transform='';root.style.transformOrigin='0 0';
  /* leaving Music while a song plays: the app shrinks up into the Dynamic Island (keeping its shape), then the island widens with the cover */
  if(intoIsland){const isl=intoIsland.getBoundingClientRect(),bd=root.getBoundingClientRect(),W=bd.width||1,H=bd.height||1,dur=360;
   /* one continuous move: shrink while rising toward the island (keeping the app's shape, darkening), then melt into the island's own pill shape */
   const s1=Math.min(1,isl.width*1.3/W),mid=`translate3d(${isl.left+isl.width/2-bd.left-W*s1/2}px,${isl.top-bd.top+4}px,0) scale(${s1})`;
   const sx=isl.width/W,sy=isl.height/H,end=`translate3d(${isl.left-bd.left}px,${isl.top-bd.top}px,0) scale(${sx},${sy})`,pill=`${isl.height/2/sx}px / ${isl.height/2/sy}px`;
   window.muIslandHold=Date.now()+dur*.88;intoIsland.classList.remove('live');
   spatialAnimation=root.animate([{transform:start,borderRadius:'22px',filter:'brightness(1)',easing:'cubic-bezier(.33,.15,.7,.75)'},{offset:.62,transform:mid,borderRadius:`${20/s1}px`,filter:'brightness(.55)',easing:'cubic-bezier(.3,.35,.35,1)'},{transform:end,borderRadius:pill,filter:'brightness(0)'}],{duration:dur,easing:'linear',fill:'forwards'});
   /* the island takes over just before the app is gone, so there is no pause between them */
   setTimeout(()=>{window.muIslandHold=0;intoIsland.classList.add('mu-absorb');setTimeout(()=>intoIsland.classList.remove('mu-absorb'),420);if(typeof muIsland==='function')muIsland();},dur*.88);}
  else{spatialAnimation=closeIntoIcon(root,appId,start)||root.animate([{transform:start,borderRadius:'22px'},{transform:rectTransform(launcherAppRect(appId),root),borderRadius:'180px'}],{duration:320,easing:spatialEasing,fill:'forwards'});}spatialAnimation.finished.catch(()=>{}).finally(()=>{root.remove();if(spatialOutgoing===root)spatialOutgoing=null;});
 }
}
render=function(html,mode=''){
 if(launcherBuildSlot){launcherBuildSlot.innerHTML=html;return;}
 const oldColor=$('.glass').style.backgroundColor,oldRoot=S.firstElementChild,previousRoute=spatialRoute,previousApp=spatialApp,oldTop=oldRoot?.offsetTop||59;saveSpatialPosition(oldRoot,previousApp+'|'+previousRoute);removeSpatialOutgoing();S.classList.remove('launcher-visible');spatialBaseRender(html,mode);const root=S.firstElementChild;if(!root)return;
 if(launcherStage){launcherStage.hidden=true;launcherStage.style.visibility='hidden';launcherStage.inert=true;launcherStage.setAttribute('aria-hidden','true');}
 const key=settingsRoute(root),next=key?'settings:'+key:current+':'+(window.spatialKey?.(root)||root.querySelector('h1')?.textContent||'');spatialRoute=next;spatialApp=uiAppKey();
 const back=spatialBackDirection(spatialApp,next,previousApp,previousRoute,motionBack);if(back)restoreSpatialPosition(root,spatialApp+'|'+next);
 if(!previousRoute||previousRoute===next||spatialApp==='appstore'&&previousApp==='appstore'||!root.animate||spatialReduced()||['kakao-tab','detail-photo-tab','ig-tab'].includes(spatialAction)){motionBack=false;return;}
 if(['lock','passcode','setup'].includes(current)){const dy=current==='passcode'?'18%':'-8%';spatialAnimation=root.animate([{transform:`translate3d(0,${dy},0)`},{transform:'none'}],{duration:190,easing:spatialEasing});motionBack=false;return;}
 const options={duration:360,easing:spatialEasing};root.style.transformOrigin='0 0';
 if(spatialApp&&(previousRoute.startsWith('home:')||previousRoute.startsWith('folder:')||previousRoute==='lock:'&&current==='camera')){
  revealLauncherBackdrop();const origin=spatialOrigin||launcherAppRect(spatialApp),from=rectTransform(origin,root);spatialAnimation=root.animate([{transform:from,borderRadius:'180px'},{transform:'none',borderRadius:'0px'}],options);const owned=root;spatialAnimation.finished.catch(()=>{}).finally(()=>{if(S.firstElementChild===owned){syncScreenSurface(owned);if(launcherStage&&current!=='home'&&current!=='folder'){launcherStage.hidden=true;launcherStage.style.visibility='hidden';}}});
 }else{
  animateSpatialPages(root,previousApp===spatialApp?oldRoot:null,back,oldTop,spatialPositions.get(previousApp+'|'+previousRoute),oldColor);
 }
 motionBack=false;
};
function routeHomeGesture(){if(current==='camera'&&!deviceUnlocked)return lock();if(!deviceUnlocked)return passcode();home();}
home=function(){if(!state.birthday)return setup();if(!deviceUnlocked)return passcode();showPersistentHome();};
launcherSwipe=function(action){if(!launcherStage){launcherPage=Math.max(-1,Math.min(2,launcherPage+(action==='next-page'?1:-1)));return home();}settleLauncher(launcherPage+(action==='next-page'?1:-1));};
extraActions['launcher-page']=id=>{if(!launcherStage){launcherPage=Number(id);return home();}settleLauncher(Number(id));};extraActions['home-page']=extraActions['launcher-page'];
dispatch=function(action,id,el){
 if(action==='flash'&&el?.closest('.lock-controls'))return;
 if(action==='app'||['calendar','weather','notes','photos'].includes(action)){const origin=el?.querySelector('.native-image')||el;if(origin?.getBoundingClientRect)spatialOrigin=origin.getBoundingClientRect();}
 const origin=['launcher-folder','library-category'].includes(action)?(el?.querySelector('.folder-icon,.library-tile')||el)?.getBoundingClientRect():null;const previousAction=spatialAction;spatialAction=action;try{const result=spatialBaseDispatch(action,id,el);if(origin)animateFolderOpen(origin,el);return result;}finally{spatialAction=previousAction;}
};
// Press feedback is driven by the real pointer, not by delayed route changes.
let lockHold=null;
extraActions['lock-camera']=()=>{};
gestureSurface.addEventListener('pointerdown',e=>{const button=e.target.closest('[data-a="lock-camera"],.lock-controls [data-a="flash"]');if(!button||!button.closest('.lock-controls')||current!=='lock')return;cancelLockHold();lockHold={button,x:e.clientX,y:e.clientY,timer:0,activated:false};button.classList.add('camera-holding');const hold=lockHold;hold.timer=setTimeout(()=>{if(lockHold!==hold)return;hold.activated=true;button.classList.add('camera-held');spatialOrigin=button.getBoundingClientRect();if(button.dataset.a==='lock-camera')camera();else toggleRealTorch();},300);});
function cancelLockHold(){if(!lockHold)return;clearTimeout(lockHold.timer);lockHold.button.classList.remove('camera-holding','camera-held');lockHold=null;}
gestureSurface.addEventListener('pointermove',e=>{if(lockHold&&!lockHold.activated&&Math.hypot(e.clientX-lockHold.x,e.clientY-lockHold.y)>16)cancelLockHold();});gestureSurface.addEventListener('pointerup',cancelLockHold);gestureSurface.addEventListener('pointercancel',cancelLockHold);window.addEventListener?.('blur',cancelLockHold);document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelLockHold();});
gestureSurface.addEventListener('keydown',e=>{const b=e.target.closest('.lock-controls button');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(b.dataset.a==='lock-camera')camera();else toggleRealTorch();}});
const spatialPin=enterPin;extraActions.pin=key=>{const wrong=key!=='⌫'&&pin.length===3&&pin+key!==state.birthday.replace('-','');spatialPin(key);if(wrong){const dots=$('#pin-dots');$('#pin-error').textContent='';dots.animate?.([{transform:'translateX(0)'},{transform:'translateX(-14px)'},{transform:'translateX(14px)'},{transform:'translateX(-10px)'},{transform:'translateX(10px)'},{transform:'translateX(0)'}],{duration:350,easing:'ease-in-out'});}};
window.addEventListener?.('resize',()=>{if(launcherTrack){stopLauncherAnimation();launcherDragging=false;setLauncherPosition(launcherPage,0);}});
// All four pages and icon decodes start while the lock screen is visible.
buildLauncher();if(typeof Image!=='undefined'){const img=new Image();img.src=UI_ICON_ATLAS;img.decode?.().catch(()=>{});}
if(launcherStage){spatialRoute=current+':';spatialApp=uiAppKey();launcherStage.hidden=!deviceUnlocked;launcherStage.style.visibility=deviceUnlocked?'visible':'hidden';launcherStage.inert=!deviceUnlocked;}

// Folder geometry stays tied to the actual tapped icon through open and close.
let folderMotion=null,folderEpoch=0;
function folderIconTransform(origin,panel){const r=panel.getBoundingClientRect();return `translate3d(${origin.left+origin.width/2-r.left-r.width/2}px,${origin.top+origin.height/2-r.top-r.height/2}px,0) scale(${origin.width/r.width},${origin.height/r.height})`;}
function clearFolderMotion(){if(folderMotion?.label)folderMotion.label.style.opacity='';++folderEpoch;for(const a of folderMotion?.animations||[])a.cancel();folderMotion=null;}
function animateFolderOpen(origin,source){
 clearFolderMotion();const panel=O.querySelector('.folder-panel'),title=O.querySelector('.folder-open h1');if(!panel||!panel.animate||spatialReduced())return;
 const from=folderIconTransform(origin,panel),options={duration:380,easing:'cubic-bezier(.25,.8,.25,1)',fill:'both'},animations=[];
 const label=source?.querySelector(':scope > span:nth-of-type(2)');if(label)label.style.opacity='0';folderMotion={from,panel,title,animations,label};animations.push(panel.animate([{transform:from,borderRadius:'85px'},{transform:'none',borderRadius:'35px'}],options));
 if(title)animations.push(title.animate([{opacity:0,offset:0},{opacity:0,offset:.72},{opacity:1,offset:1}],{...options,duration:520}));
 if(launcherStage?.animate)animations.push(launcherStage.animate([{transform:'scale(1)',opacity:1},{transform:'scale(1.035)',opacity:.8}],options));
}
const folderBaseCloseOverlay=closeOverlay;closeOverlay=function(){clearFolderMotion();return folderBaseCloseOverlay();};
const folderBaseClose=extraActions['close-folder'];extraActions['close-folder']=()=>{
 const m=folderMotion;if(!m||spatialReduced())return folderBaseClose();const epoch=++folderEpoch,start=getComputedStyle(m.panel).transform;for(const a of m.animations)a.cancel();
 const options={duration:320,easing:'cubic-bezier(.25,.8,.25,1)',fill:'forwards'};m.animations=[m.panel.animate([{transform:start},{transform:m.from,borderRadius:'85px'}],options)];
 if(m.title)m.animations.push(m.title.animate([{opacity:1},{opacity:0}],{...options,duration:100}));
 if(launcherStage?.animate)m.animations.push(launcherStage.animate([{transform:'scale(1.035)',opacity:.8},{transform:'scale(1)',opacity:1}],options));
 Promise.allSettled(m.animations.map(a=>a.finished)).then(()=>{if(epoch===folderEpoch){const label=m.label;folderBaseClose();label?.animate?.([{opacity:0},{opacity:1}],{duration:180,easing:'ease-out'});}});
};

extraActions['store-detail']=id=>{closeOverlay();current='appstore';render(`<div class="app-page detail-store">${detailHeader(appNames[id],'appstore')}<div class="content"><div class="store-detail">${appIcon(id)}<h2>${appNames[id]}</h2><p>사진 및 비디오 · 라이프스타일</p>${id==='sumone'&&!state.sumInstalled?B('store-download',icon('share'),'class="open-pill" aria-label="썸원 다시 다운로드"'):B('app','열기',`class="open-pill" data-id="${id}"`)}<p>평가 및 리뷰　4.8 ★★★★★</p></div></div></div>`,'white');};
