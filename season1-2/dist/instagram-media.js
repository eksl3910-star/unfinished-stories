/* Inline playback starts in the tab/cell click itself; observation only selects later reels. */
const IG_MEDIA_REV='20261101-2';
let igPlaybackSession=null;
const igReelPositions=new Map();
function igSetMediaPhase(page,phase){
 if(!page)return;
 page.dataset.mediaStatus=phase;
 page.classList.toggle('paused',['paused','blocked','failed'].includes(phase));
 const button=page.querySelector('.ig-video-touch');
 if(button)button.setAttribute('aria-label',phase==='failed'?'릴스 다시 재생':phase==='playing'?'일시 정지':'릴스 재생');
}
function igRememberReelTime(page){
 const video=page.querySelector('video');
 if(video&&Number.isFinite(video.currentTime)&&video.currentTime>0)igReelPositions.set(page.dataset.reelId,video.currentTime);
}
function igReleaseReelPlayback(){
 const session=igPlaybackSession;
 if(!session)return;
 igPlaybackSession=null;
 session.observer?.disconnect();
 session.cleanup.forEach(fn=>fn());
 session.pages.forEach(page=>{igRememberReelTime(page);page.querySelector('video')?.pause?.();});
 for(const url of session.blobs)URL.revokeObjectURL(url);
 session.blobs.clear();
}
function igSyncSoundButtons(){
 S.querySelectorAll('.ig-reel-sound').forEach(button=>{
  button.classList.toggle('muted',igMuted);
  button.setAttribute('aria-label',igMuted?'소리 켜기':'소리 끄기');
 });
}
async function igStartVideo(page,session,retry=false){
 if(igPlaybackSession!==session||current!=='ig-reels'||switcherShown)return;
 const video=page.querySelector('video');
 if(!video)return;
 const index=Number(page.dataset.reelIndex);
 if(index!==igReelIndex)return;
 page.dataset.userPaused='false';
 const wanted=video.dataset.videoSrc+'?v='+IG_MEDIA_REV;
 video.playsInline=true;
 video.setAttribute('playsinline','');
 video.setAttribute('webkit-playsinline','');
 video.defaultMuted=igMuted;
 video.muted=igMuted;
 video.volume=Math.max(0,Math.min(1,(Number(prefs.mediaVolume)||60)/100));
 video.autoplay=true;
 video.preload='metadata';
 if(!video.getAttribute('src')||retry&&video.error){
  video.src=wanted;
  video.load();
 }
 igSetMediaPhase(page,'loading');
 try{await video.play();}
 catch(error){
  if(igPlaybackSession!==session||igReelIndex!==index)return;
  if(error?.name==='AbortError')return;
  if(error?.name==='NotAllowedError'&&!video.muted){
   igMuted=true;video.defaultMuted=true;video.muted=true;igSyncSoundButtons();
   try{await video.play();return;}catch{}
  }
  igSetMediaPhase(page,error?.name==='NotAllowedError'?'blocked':'failed');
 }
}
async function igRetryAsBlob(page,session){
 if(igPlaybackSession!==session||page.dataset.blobTried==='true')return;
 const video=page.querySelector('video');
 if(!video)return;
 page.dataset.blobTried='true';
 igSetMediaPhase(page,'loading');
 const controller=new AbortController();
 session.cleanup.push(()=>controller.abort());
 try{
  const response=await fetch(video.dataset.videoSrc+'?v='+IG_MEDIA_REV,{credentials:'same-origin',signal:controller.signal});
  if(!response.ok)throw Error('media '+response.status);
  const data=await response.arrayBuffer();
  const header=new Uint8Array(data,0,Math.min(12,data.byteLength));
  if(header.length<8||String.fromCharCode(...header.slice(4,8))!=='ftyp')throw Error('not an MP4 response');
  if(igPlaybackSession!==session)return;
  const url=URL.createObjectURL(new Blob([data],{type:'video/mp4'}));
  session.blobs.add(url);video.src=url;video.load();
  if(Number(page.dataset.reelIndex)===igReelIndex)await igStartVideo(page,session);
 }catch(error){if(error?.name!=='AbortError'&&igPlaybackSession===session)igSetMediaPhase(page,'failed');}
}
function igActivateReel(index){
 const session=igPlaybackSession;
 if(!session)return;
 const selected=Math.max(0,Math.min(session.pages.length-1,index));
 igReelIndex=selected;
 session.pages.forEach((page,i)=>{
  page.setAttribute?.('aria-hidden',String(i!==selected));page.inert=i!==selected;
  if(i===selected){if(page.dataset.userPaused!=='true')igStartVideo(page,session);}
  else{igRememberReelTime(page);page.querySelector('video')?.pause?.();if(page.dataset.mediaStatus==='playing')igSetMediaPhase(page,'paused');}
 });
}
function igStartReelPlayback(scroller,index){
 igReleaseReelPlayback();
 if(!scroller)return;
 const session={scroller,pages:[...scroller.querySelectorAll('.ig-reel')],cleanup:[],blobs:new Set(),observer:null,positioning:true};
 igPlaybackSession=session;
 session.pages.forEach(page=>{
  const video=page.querySelector('video');
  const listen=(name,fn)=>{video.addEventListener(name,fn);session.cleanup.push(()=>video.removeEventListener(name,fn));};
  listen('loadedmetadata',()=>{const time=igReelPositions.get(page.dataset.reelId);if(time&&Number.isFinite(video.duration)&&time<video.duration){try{video.currentTime=time;}catch{}}});
  listen('playing',()=>{if(igPlaybackSession===session&&Number(page.dataset.reelIndex)===igReelIndex)igSetMediaPhase(page,'playing');else video.pause();});
  listen('timeupdate',()=>{if(!video.paused&&video.currentTime>0&&Number(page.dataset.reelIndex)===igReelIndex)igSetMediaPhase(page,'playing');});
  listen('waiting',()=>{if(Number(page.dataset.reelIndex)===igReelIndex&&!video.paused)igSetMediaPhase(page,'loading');});
  listen('pause',()=>{if(page.dataset.userPaused==='true')igSetMediaPhase(page,'paused');});
  listen('error',()=>{if(igPlaybackSession===session){igSetMediaPhase(page,'failed');if(Number(page.dataset.reelIndex)===igReelIndex)igRetryAsBlob(page,session);}});
 });
 const select=()=>{
  if(igPlaybackSession!==session||session.positioning)return;
  const next=Math.max(0,Math.min(session.pages.length-1,Math.round(scroller.scrollTop/(scroller.clientHeight||1))));
  if(next!==igReelIndex)igActivateReel(next);
 };
 scroller.addEventListener('scroll',select,{passive:true});
 session.cleanup.push(()=>scroller.removeEventListener('scroll',select));
 scroller.scrollTop=index*(scroller.clientHeight||0);
 // This call remains inside the user's tab/thumbnail click, including on iOS.
 igActivateReel(index);
 const position=()=>{if(igPlaybackSession!==session)return;scroller.scrollTop=index*(scroller.clientHeight||0);session.positioning=false;};
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(position);else position();
 if(typeof IntersectionObserver==='function'){
  session.observer=new IntersectionObserver(()=>select(),{root:scroller,threshold:[.1,.5,.9]});
  session.pages.forEach(page=>session.observer.observe(page));
 }
 igSyncSoundButtons();
}
function igToggleReelPlayback(page){
 const session=igPlaybackSession,video=page?.querySelector('video');
 if(!session||!video)return;
 if(!video.paused&&page.dataset.mediaStatus==='playing'){
  page.dataset.userPaused='true';video.pause();igSetMediaPhase(page,'paused');
 }else{page.dataset.userPaused='false';igStartVideo(page,session,true);}
}
function igToggleReelSound(){
 igMuted=!igMuted;igSyncSoundButtons();
 const session=igPlaybackSession;
 session?.pages.forEach((page,i)=>{const video=page.querySelector('video');video.defaultMuted=igMuted;video.muted=igMuted;if(i===igReelIndex&&video.paused&&page.dataset.userPaused!=='true')igStartVideo(page,session);});
}
function igResumeVisibleReel(){
 const session=igPlaybackSession,page=session?.pages[igReelIndex];
 if(page&&page.dataset.userPaused!=='true')igStartVideo(page,session);
}
