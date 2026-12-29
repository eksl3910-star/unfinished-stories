/* Instagram stories: the tray on the feed, the story viewer, and posting a story
   (camera screen → gallery → editor → share sheet). My stories are kept per account for 24 story-hours. */
(()=>{
const DUR=5000;
const nowAbs=()=>typeof stAbs==='function'&&stMinutes()!==null?stAbs():0;
const mine=()=>{state.igMyStories=state.igMyStories||[];return state.igMyStories.filter(s=>(s.acct||'A')===(ig.acct||'A')&&nowAbs()-s.at<1440);};
const seen=()=>state.igStorySeen||(state.igStorySeen={});
const ago=m=>m<1?'방금':m<60?Math.floor(m)+'분':Math.floor(m/60)+'시간';
/* the official account's stories: reel stills with the song playing over them */
const TWS_SONGS=['plot twist','마지막 축제','Countdown!','내가 S면 넌 나의 N이 되어줘'];
const TWS_AGO=[180,124,57,21];
const TWS_STORIES=false; /* the TWS stories are taken down for now */
function frames(id){if(id==='me')return mine().map(s=>({mine:true,s,html:`<div class="igs-photo">${image(s.photo)}</div>${s.text?`<div class="igs-text" style="${tposStyle(s.tpos)}">${esc(s.text)}</div>`:''}${s.caption?`<div class="igs-cap">${esc(s.caption)}</div>`:''}`,age:ago(nowAbs()-s.at),key:'me:'+s.id}));
 if(id==='tws'&&TWS_STORIES)return IG_REELS.map((r,i)=>({html:`<div class="igs-photo">${igPhoto(r.photo,'','')}</div>`,age:ago(TWS_AGO[i%TWS_AGO.length]),music:'TWS · '+TWS_SONGS[i%TWS_SONGS.length],key:'tws:'+r.id}));
 if(window.IG_OTHER_STORIES)return window.IG_OTHER_STORIES(id).map(s=>({html:`<div class="igs-photo"><img src="${s.src}" alt="" draggable="false"></div>${s.text?`<div class="igs-cap">${esc(s.text)}</div>`:''}`,age:ago(s.min),key:id+':'+s.at}));return [];}
const unseen=id=>frames(id).some(f=>!seen()[f.key]);
const TRAY=['tws'];

/* ── tray */
igStories=function(){const m=mine();const me=B(m.length?'ig-story':'ig-story-new',`<span class="ig-story-ring own ${m.length?(unseen('me')?'live':'seen'):''}${m.some(s=>s.close)?' close':''}">${igAvatar('me')}${m.length?'':'<b>+</b>'}</span><span>내 스토리</span>`,'data-id="me"');
 return `<div class="ig-stories">${me}${[...TRAY,...(window.IG_STORY_TRAY?window.IG_STORY_TRAY():[])].filter(id=>frames(id).length).map(id=>B('ig-story',`<span class="ig-story-ring ${unseen(id)?'live':'seen'}">${igAvatar(id)}</span><span>${esc(igAccount(id).handle)}</span>`,`data-id="${id}"`)).join('')}</div>`;};

/* ── viewer */
let V=null;
function view(id,start){const list=frames(id);if(!list.length)return igProfile(id);igReturn=igSnapshot();const first=start??Math.max(0,list.findIndex(f=>!seen()[f.key]));V={id,list,i:first<0?0:first,t:0,left:DUR,paused:false};draw();}
function draw(){clearTimeout(V.t);const {id,list,i}=V,f=list[i],a=igAccount(id);seen()[f.key]=1;save();
 const foot=f.mine?`<footer class="igs-foot own">${B('igs-noop',`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><span>활동 ${viewers(f.s)}</span>`,'class="igs-act"')}${B('igs-noop','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 3v13M7 8l5-5 5 5M5 15v4h14v-4"/></svg>','class="igs-ico" aria-label="공유"')}</footer>`
  :`<footer class="igs-foot"><div class="igs-input">메시지 보내기...</div>${B('igs-like',`<svg viewBox="0 0 24 24"><path d="M12 20.6s-7.2-4.4-9.2-9C1.4 8.2 3.4 4.8 6.9 4.8c2.1 0 3.5 1.1 4.3 2.4l.8 1.1.8-1.1c.8-1.3 2.2-2.4 4.3-2.4 3.5 0 5.5 3.4 4.1 6.8-2 4.6-9.2 9-9.2 9z"/></svg>`,`class="igs-ico${V.liked?.[f.key]?' liked':''}" aria-label="좋아요"`)}${B('igs-noop',`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M21.5 3 2.5 10.4l7.4 2.9L21.5 3zM9.9 13.3l2.9 7.4L21.5 3"/></svg>`,'class="igs-ico" aria-label="보내기"')}</footer>`;
 igRender(`<div class="igs-view"><div class="igs-card"><div class="igs-media">${f.html}</div><div class="igs-bars">${list.map((_,k)=>`<i class="${k<i?'done':k===i?'on':''}"><b></b></i>`).join('')}</div>
  <header class="igs-head">${B('igs-profile',igAvatar(id),`data-id="${id}" class="igs-pbtn" aria-label="${esc(a.handle)} 프로필"`)}<div><p>${B('igs-profile',`<strong>${esc(a.handle)}</strong>`,`data-id="${id}" class="igs-pbtn"`)}<small>${f.age}</small></p>${f.music?`<p class="igs-music"><span class="igs-eq"><i></i><i></i><i></i></span>${esc(f.music)} ›</p>`:''}</div>${B('igs-noop','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 9h14M8 15h11"/></svg>','class="igs-hbtn" aria-label="옵션"')}${B('igs-close','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>','class="igs-hbtn" aria-label="닫기"')}</header></div>${foot}</div>`,{route:'ig-story',dock:false});
 const bar=S.querySelector('.igs-bars i.on b');if(bar)bar.style.animationDuration=DUR+'ms';V.left=DUR;V.started=Date.now();V.t=setTimeout(()=>step(1),DUR);bind();}
function viewers(s){const m=nowAbs()-s.at;if((s.acct||'A')==='B')return Math.min(2,Math.floor(m/8)+1);const f=floodFollowers().ig;return Math.max(1,Math.min(Math.round(f*(s.close?0:.4))||3,Math.floor(m*14)+1));}
function step(d){if(!V)return;V.i+=d;if(V.i<0)V.i=0;if(V.i>=V.list.length)return close();draw();}
function close(){if(!V)return;clearTimeout(V.t);V=null;const last=igReturn;igReturn=null;if(last?.route==='igprofile')igProfile(last.profile,last.section);else instagram();}
function pause(on){if(!V||V.paused===on)return;V.paused=on;const bar=S.querySelector('.igs-bars i.on b');if(on){clearTimeout(V.t);V.left-=Date.now()-V.started;if(bar)bar.style.animationPlayState='paused';}else{V.started=Date.now();V.t=setTimeout(()=>step(1),Math.max(200,V.left));if(bar)bar.style.animationPlayState='running';}}
function bind(){const card=S.querySelector('.igs-card');if(!card)return;let x0=0,y0=0,t0=0,dy=0;
 card.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;x0=e.clientX;y0=e.clientY;t0=Date.now();dy=0;pause(true);card.setPointerCapture?.(e.pointerId);});
 card.addEventListener('pointermove',e=>{if(!t0)return;dy=Math.max(0,e.clientY-y0);if(dy>4){card.style.transition='none';card.style.transform=`translateY(${dy}px) scale(${1-dy/1400})`;}});
 card.addEventListener('pointerup',e=>{if(!t0)return;const held=Date.now()-t0;t0=0;card.style.transition='';if(dy>110){card.style.transform=`translateY(100%)`;setTimeout(close,180);return;}card.style.transform='';if(held<250&&dy<8){const r=card.getBoundingClientRect();step(e.clientX-r.left<r.width*.3?-1:1);return;}pause(false);});
 card.addEventListener('pointercancel',()=>{t0=0;card.style.transform='';pause(false);});}
extraActions['ig-story']=id=>view(id);
extraActions['igs-close']=()=>close();
extraActions['igs-noop']=()=>{};
extraActions['igs-like']=(_,el)=>{const f=V?.list[V.i];if(!f)return;V.liked=V.liked||{};V.liked[f.key]=!V.liked[f.key];el.classList.toggle('liked',V.liked[f.key]);el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');};
igStory=view;

/* ── posting: camera → gallery → editor → share */
let mode='story',pick=null,text='',closeF=false,tpos={x:50,y:46,s:1};
const photos=()=>photoData.filter(p=>!state.deleted.includes(p.id)&&!(prefs.photoHidden||[]).includes(p.id));/* hidden photos stay out of the camera thumbnail and the picker */
function camera(m='story'){mode=m;const last=photos().at(-1);igStopMedia?.();
 igRender(`<div class="igs-cam"><div class="igs-card cam">${last?`<div class="igs-feed">${image(last.id)}</div>`:''}
  <header class="igs-camtop">${B('igs-cam-close','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>','aria-label="닫기"')}${B('igs-noop','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="M13 2 5 13h6l-1 9 8-11h-6z"/><path d="M3 3l18 18"/></svg>','aria-label="플래시"')}${B('igs-noop','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>','aria-label="카메라 설정"')}</header>
  ${mode==='story'?`<nav class="igs-tools">${B('igs-noop','<b class="igs-aa">Aa</b>','aria-label="만들기"')}${B('igs-noop','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 12c-2-3-4-4.5-6-4.5a4.5 4.5 0 0 0 0 9c2 0 4-1.5 6-4.5zm0 0c2 3 4 4.5 6 4.5a4.5 4.5 0 0 0 0-9c-2 0-4 1.5-6 4.5z"/></svg>','aria-label="부메랑"')}${B('igs-noop','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 3v18M12 12h9"/></svg>','aria-label="레이아웃"')}${B('igs-noop','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>','aria-label="더 보기"')}</nav>`:''}
  ${B('igs-shutter','<i></i>','class="igs-shutter" aria-label="촬영"')}</div>
  <footer class="igs-camfoot">${B('igs-gallery',last?image(last.id):'','class="igs-thumb" aria-label="갤러리"')}<nav class="igs-modes">${[['post','게시물'],['story','스토리'],['reel','릴스']].map(([k,t])=>B('igs-mode',t,`data-id="${k}" class="${mode===k?'on':''}"`)).join('')}</nav>${B('igs-noop','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.3-4.6M4 5v4h4M4 13a8 8 0 0 0 14.3 4.6M20 19v-4h-4"/></svg>','class="igs-flip" aria-label="카메라 전환"')}</footer></div>`,{route:'ig-story-cam',dock:false});}
 
function gallery(){stopCamera();const SV=(p,w=1.9)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
 igRender(`<div class="igs-add"><header class="igs-add-top">${B('igs-add-close',SV('<path d="M5 5l14 14M19 5 5 19"/>',2),'aria-label="닫기"')}<h2>스토리에 추가</h2>${B('igs-noop',SV('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8 14 5l3-.4.6 3 2.6 1.6-1.3 2.8 1.3 2.8-2.6 1.6-.6 3-3-.4-2 2.2-2-2.2-3 .4-.6-3L3.8 14.8l1.3-2.8L3.8 9.2l2.6-1.6.6-3 3 .4z"/>'),'aria-label="설정"')}</header>
  <div class="igs-add-tiles">${B('igs-noop','<span class="igs-ti t1"><i></i><b></b><b></b></span><small>직접 추가</small>')}${B('igs-noop','<span class="igs-ti t2">'+SV('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.4"/><path d="M17 4.5v5l3-1"/>')+'</span><small>음악</small>')}${B('igs-noop','<span class="igs-ti t3">'+SV('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 4v16M12 12h8"/>')+'</span><small>콜라주</small>')}</div>
  <div class="igs-add-bar"><b>최근 항목 ${SV('<path d="m6 9 6 6 6-6"/>',2.2)}</b>${B('igs-noop',SV('<rect x="4" y="7" width="13" height="13" rx="3"/><path d="M8 4h9a3 3 0 0 1 3 3v9"/>')+'<span>선택</span>','class="igs-add-select"')}</div>
  <div class="igs-add-grid">${B('igs-add-camera',SV('<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H8l1.5-2h5L16 6h1.5A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.4"/>'),'class="igs-add-cam" aria-label="카메라"')}${photos().slice().reverse().slice(0,60).map(p=>B('igs-pick',image(p.id),`data-id="${p.id}" aria-label="${esc(p.caption||'사진')}"`)).join('')}</div>
  <nav class="igs-add-modes">${[['post','게시물'],['story','스토리'],['instants','INSTANTS'],['reel','릴스']].map(([k,t])=>`<span class="${k===mode?'on':''}">${t}</span>`).join('')}</nav></div>`,{route:'ig-story-add',dock:false});}
function editor(){const fr=igAccount('me');
 igRender(`<div class="igs-cam"><div class="igs-card edit"><div class="igs-photo">${image(pick)}</div>${text?`<div class="igs-text">${esc(text)}</div>`:''}
  ${B('igs-edit-close','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>','class="igs-round igs-x" aria-label="닫기"')}
  <nav class="igs-etools">${B('igs-aa-add','<b class="igs-aa">Aa</b>','class="igs-round" aria-label="텍스트"')}${B('igs-noop','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M20 12.5V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h5.5zM12.5 20c0-4.4 3.1-7.5 7.5-7.5"/><circle cx="9" cy="10" r=".9" fill="currentColor"/><circle cx="15" cy="10" r=".9" fill="currentColor"/><path d="M9 14.5c1.6 1.2 3.4 1.2 5 0"/></svg>','class="igs-round" aria-label="스티커"')}${B('igs-noop','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>','class="igs-round" aria-label="음악"')}${B('igs-noop','<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6zM18 13l.9 2.1L21 16l-2.1.9L18 19l-.9-2.1L15 16l2.1-.9z"/></svg>','class="igs-round" aria-label="효과"')}${B('igs-noop','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>','class="igs-round small" aria-label="더 보기"')}</nav>
  <input id="igs-caption" class="igs-capin" placeholder="캡션 추가..." maxlength="120" autocomplete="off"></div>
  <footer class="igs-editfoot">${B('igs-post',`${igAvatar('me')}<span>내 스토리</span>`,'data-id="all" class="igs-pill"')}${B('igs-post',`<i class="igs-star"><svg viewBox="0 0 24 24"><path fill="#fff" d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z"/></svg></i><span>친한 친구</span>`,'data-id="close" class="igs-pill"')}${B('igs-share-open','<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg>','class="igs-next" aria-label="다음"')}</footer></div>`,{route:'ig-story-edit',dock:false});}
function shareSheet(){const cap=$('#igs-caption')?.value||'';S.dataset.igsCap=cap;closeF=false;
 const row=(k,ico,t,sub,radio)=>B('igs-share-pick',`${ico}<span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</span>${radio?`<i class="igs-radio ${k==='all'?'on':''}" data-r="${k}"></i>`:'<em>›</em>'}`,`data-id="${k}" class="igs-srow"`);
 igOverlay(`<div class="igs-sheet-title">공유</div>${row('all',igAvatar('me'),'내 스토리','공유 옵션 ›',true)}${row('close','<i class="igs-star big"><svg viewBox="0 0 24 24"><path fill="#fff" d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z"/></svg></i>','친한 친구',(ig.acct==='B'?2:3)+'명 ›',true)}${row('dm','<i class="igs-oico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M21.5 3 2.5 10.4l7.4 2.9L21.5 3zM9.9 13.3l2.9 7.4L21.5 3"/></svg></i>','메시지 보내기','',false)}${B('igs-share-go','공유','class="igs-share-btn"')}`,'igs-share-sheet');}
function publish(close){const cap=($('#igs-caption')?.value??S.dataset.igsCap??'').trim();state.igMyStories=state.igMyStories||[];state.igMyStories.push({id:Date.now().toString(36),photo:pick,caption:cap,text,tpos:{...tpos},close:!!close,acct:ig.acct||'A',at:nowAbs()});save();
 closeOverlay();pick=null;text='';igTab='home';instagram();const ring=S.querySelector('.ig-stories .ig-story-ring.own');if(ring){ring.classList.add('uploading');setTimeout(()=>ring.classList.remove('uploading'),1600);}}
Object.assign(extraActions,{
 'ig-story-new':()=>camera('story'),
 'ig-create':()=>camera('post'),
 'igs-mode':k=>{if(k==='reel')return;camera(k);},
 'igs-add-close':()=>camera(mode),'igs-add-camera':()=>camera(mode),
 'igs-cam-close':()=>{igTab='home';instagram();},
 'igs-gallery':()=>gallery(),
 'igs-shutter':(_,el)=>{el.classList.remove('snap');void el.offsetWidth;el.classList.add('snap');
  /* with the live camera on, the shutter takes the picture (saved to Photos too) and goes straight to posting it; without it, the photo picker opens as before */
  const v=S.querySelector('video.igs-live');if(v&&v.videoWidth){const c=document.createElement('canvas'),k=Math.min(1,1280/v.videoWidth);c.width=v.videoWidth*k;c.height=v.videoHeight*k;const x=c.getContext('2d');if(v.classList.contains('front')){x.translate(c.width,0);x.scale(-1,1);}x.drawImage(v,0,0,c.width,c.height);
   const p={id:'capture'+Date.now(),date:'오늘',time:(window.s3Now?window.s3Now():new Date()).toLocaleTimeString('ko-KR',{hour:'numeric',minute:'2-digit'}),caption:'',url:c.toDataURL('image/jpeg',.85)};addCaptured(p);if(typeof galleryPut==='function')galleryPut(p);
   S.querySelector('.igs-card.cam')?.insertAdjacentHTML('beforeend','<i class="igs-flash"></i>');setTimeout(()=>{stopCamera();if(mode==='post')return igCreatePhoto(p.id);pick=p.id;text='';tpos={x:50,y:46,s:1};editor();},220);return;}
  setTimeout(gallery,260);},
 'igs-pick':id=>{closeOverlay();if(mode==='post')return igCreatePhoto(id);pick=id;text='';tpos={x:50,y:46,s:1};editor();},
 'igs-edit-close':()=>camera('story'),
 'igs-aa-add':()=>{const card=S.querySelector('.igs-card.edit');if(!card||card.querySelector('.igs-text.editing'))return;card.querySelector('.igs-text')?.remove();const ed=document.createElement('div');ed.className='igs-text editing';ed.contentEditable='true';ed.textContent=text;card.append(ed);ed.focus();
  let done=false;const fin=()=>{if(done)return;done=true;document.removeEventListener('pointerdown',out,true);text=ed.textContent.trim().slice(0,80);ed.contentEditable='false';ed.classList.remove('editing');if(!text)ed.remove();else bindText();};const out=e=>{if(!ed.contains(e.target))fin();};
  document.addEventListener('pointerdown',out,true);ed.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();fin();}});ed.addEventListener('blur',fin);},
 'igs-post':k=>publish(k==='close'),
 'igs-share-open':()=>shareSheet(),
 'igs-share-pick':k=>{if(k!=='all'&&k!=='close')return;closeF=k==='close';O.querySelectorAll('.igs-radio').forEach(r=>r.classList.toggle('on',r.dataset.r===k));},
 'igs-share-go':()=>publish(closeF)});
/* the story camera shows the real camera behind the controls (when camera use is allowed); it stops when leaving */
let igsFacing='user';
async function liveCam(){if(typeof experienceConsent!=='undefined'&&!experienceConsent.camera)return;
 try{let st=cameraStream;if(!st||!st.active){if(!navigator.mediaDevices?.getUserMedia)return;st=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:igsFacing}},audio:false});cameraStream=st;}
  const c=S.querySelector('.igs-card.cam');if(!c){stopCamera();return;}let v=c.querySelector('video.igs-live');if(!v){v=document.createElement('video');v.className='igs-live';v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');c.prepend(v);}
  v.classList.toggle('front',igsFacing==='user');v.srcObject=st;await v.play();c.querySelector('.igs-feed')?.remove();}catch(e){}}
{const cam0=camera;camera=function(){const r=cam0.apply(this,arguments);S.querySelector('.igs-flip')?.setAttribute('data-a','igs-flip-cam');liveCam();return r;};}
/* camera switch: front ↔ back */
extraActions['igs-flip-cam']=()=>{igsFacing=igsFacing==='user'?'environment':'user';stopCamera();liveCam();};
for(const k of ['igs-cam-close','igs-pick','igs-gallery']){const f=extraActions[k];if(f)extraActions[k]=(...x)=>{if(k!=='igs-gallery')stopCamera();return f(...x);};}
/* story text can be moved (drag), resized (two-finger pinch, mouse wheel, or the size slider that appears when the text is tapped) */
function tposStyle(p){p=p||{x:50,y:46,s:1};return 'left:'+p.x+'%;top:'+p.y+'%;right:auto;width:max-content;max-width:84%;transform:translate(-50%,-50%) scale('+p.s+')';}
function bindText(){const card=S.querySelector('.igs-card.edit'),t=card?.querySelector('.igs-text:not(.editing)');if(!t)return;const put=()=>{t.style.cssText=tposStyle(tpos);const sl=card.querySelector('.igs-size input');if(sl)sl.value=tpos.s;};put();t.style.touchAction='none';
 const pts=new Map();let start=null,moved=false;const clampS=v=>Math.max(.5,Math.min(3.5,v));
 t.addEventListener('pointerdown',e=>{e.stopPropagation();t.setPointerCapture?.(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const r=card.getBoundingClientRect(),[a,b]=[...pts.values()];start={x:tpos.x,y:tpos.y,s:tpos.s,cx:e.clientX,cy:e.clientY,w:r.width,h:r.height,d:b?Math.hypot(a.x-b.x,a.y-b.y):0};moved=false;});
 t.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)||!start)return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const v=[...pts.values()];
  if(v.length>=2&&start.d){tpos.s=clampS(start.s*Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y)/start.d);moved=true;}
  else{const dx=e.clientX-start.cx,dy=e.clientY-start.cy;if(Math.abs(dx)+Math.abs(dy)>3)moved=true;tpos.x=Math.max(5,Math.min(95,start.x+dx/start.w*100));tpos.y=Math.max(5,Math.min(95,start.y+dy/start.h*100));}put();});
 const end=e=>{pts.delete(e.pointerId);if(pts.size===1){const [p]=pts.values();const r=card.getBoundingClientRect();start={x:tpos.x,y:tpos.y,s:tpos.s,cx:p.x,cy:p.y,w:r.width,h:r.height,d:0};}else if(!pts.size){if(!moved)card.classList.toggle('sizing');start=null;}};
 t.addEventListener('pointerup',end);t.addEventListener('pointercancel',end);
 t.addEventListener('wheel',e=>{e.preventDefault();tpos.s=clampS(tpos.s*(e.deltaY<0?1.08:.93));put();},{passive:false});
 if(!card.querySelector('.igs-size')){card.insertAdjacentHTML('beforeend','<label class="igs-size"><input type="range" min="0.5" max="3.5" step="0.05" aria-label="글자 크기"></label>');const sl=card.querySelector('.igs-size input');sl.value=tpos.s;sl.addEventListener('input',()=>{tpos.s=+sl.value;t.style.cssText=tposStyle(tpos);});}}
{const ed0=editor;editor=function(){const r=ed0.apply(this,arguments);bindText();return r;};}
/* tapping the picture or name opens that account's profile */
extraActions['igs-profile']=id=>{extraActions['igs-close']?.();setTimeout(()=>{if(typeof showApp==='function'&&current!=='instagram'&&!S.querySelector('.ig-app'))showApp('instagram');igProfile(id);},30);};
/* ── highlights: 프로필 New → 하이라이트에 추가 (every story I posted, oldest first, a date badge on the first of each day) → 제목 → 추가.
   The circles sit before New on my profile and play like stories. */
const hls=()=>{state.igHighlights=state.igHighlights||[];return state.igHighlights.filter(h=>(h.acct||'A')===(ig.acct||'A'));};
const archive=()=>(state.igMyStories||[]).filter(s=>(s.acct||'A')===(ig.acct||'A')).sort((a,b)=>a.at-b.at);
const dayOf=s=>{const d=typeof stDayDate==='function'?stDayDate(Math.floor(s.at/1440)):new Date(2026,10,1+Math.floor(s.at/1440));return {d:d.getDate(),m:d.getMonth()+1,k:d.toDateString()};};
const longAgo=m=>m<1440?ago(m):m<10080?Math.floor(m/1440)+'일':Math.floor(m/10080)+'주';
const hlCard=s=>`<div class="igs-photo">${image(s.photo)}</div>${s.text?`<div class="igs-text" style="${tposStyle(s.tpos)}">${esc(s.text)}</div>`:''}${s.caption?`<div class="igs-cap">${esc(s.caption)}</div>`:''}`;
const CHECK='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 12.5 4 4 8-9"/></svg>';
let hlPick=[],hlCover=null;
function hlGrid(){let last='';const list=archive();
 igRender(`<div class="ighl-wrap"><div class="ighl-grid">${list.map(s=>{const d=dayOf(s),badge=d.k!==last?`<span class="ighl-date"><b>${d.d}</b>${d.m}월</span>`:'';last=d.k;const on=hlPick.includes(s.id);
   return B('ighl-pick',`<span class="ighl-thumb">${hlCard(s)}</span>${badge}<i class="ighl-check${on?' on':''}">${on?CHECK:''}</i>`,`data-id="${s.id}"`);}).join('')}</div>
  <header class="ighl-head">${B('ighl-cancel','취소','class="ighl-pill"')}<h1>하이라이트에 추가</h1>${B('ighl-next','다음',`class="ighl-pill${hlPick.length?' on':''}"`)}</header></div>`,{route:'ig-hl',dock:false});}
function hlTitle(){const ss=archive(),cov=ss.find(s=>s.id===hlCover)||ss.find(s=>s.id===hlPick[0]);
 igRender(`<div class="ighl-wrap ighl-name"><header class="ighl-head solid">${B('ighl-back','뒤로','class="ighl-pill on"')}<h1>제목</h1>${B('ighl-add','추가','class="ighl-pill on"')}</header>
  <div class="ighl-namebox">${B('ighl-cover',`<span class="ighl-bigcover">${cov?image(cov.photo):''}</span>`,'aria-label="커버"')}${B('ighl-cover','커버 수정','class="ighl-covtxt"')}<input id="ighl-title" value="하이라이트" maxlength="16" autocomplete="off" aria-label="제목"></div></div>`,{route:'ig-hl-name',dock:false});}
/* the row on my profile (files-places.js puts it before New) */
window.igHlRow=()=>{const ss=archive();return hls().map(h=>{const c=ss.find(s=>s.id===h.cover)||ss.find(s=>h.items.includes(s.id));return B('ig-hl-open',`<span class="ighl-cover">${c?image(c.photo):''}</span><small>${esc(h.title)}</small>`,`data-id="${h.id}"`);}).join('');};
Object.assign(extraActions,{
 'ig-hl-new':()=>{igRemember?.();hlPick=[];hlCover=null;hlGrid();},
 'ighl-pick':(id,el)=>{const i=hlPick.indexOf(id);if(i>=0)hlPick.splice(i,1);else hlPick.push(id);const c=el.querySelector('.ighl-check'),on=hlPick.includes(id);c.classList.toggle('on',on);c.innerHTML=on?CHECK:'';S.querySelector('[data-a="ighl-next"]')?.classList.toggle('on',hlPick.length>0);},
 'ighl-cancel':()=>{hlPick=[];igProfile('me');},
 'ighl-next':()=>{if(!hlPick.length)return;hlTitle();},
 'ighl-back':()=>hlGrid(),
 'ighl-cover':()=>{if(hlPick.length<2)return;const i=hlPick.indexOf(hlCover??hlPick[0]);hlCover=hlPick[(i+1)%hlPick.length];const ss=archive(),c=ss.find(s=>s.id===hlCover);const box=S.querySelector('.ighl-bigcover');if(box&&c)box.innerHTML=image(c.photo);},
 'ighl-add':()=>{const t=($('#ighl-title')?.value||'').trim()||'하이라이트';state.igHighlights=state.igHighlights||[];state.igHighlights.push({id:'h'+Date.now().toString(36),title:t,items:[...hlPick],cover:hlCover||hlPick[0],acct:ig.acct||'A'});save();hlPick=[];hlCover=null;igProfile('me');},
 'ig-hl-open':hid=>{const h=hls().find(x=>x.id===hid);if(!h)return;const ss=archive();const list=h.items.map(id=>ss.find(s=>s.id===id)).filter(Boolean).map(s=>({mine:true,s,html:hlCard(s),age:longAgo(nowAbs()-s.at),key:'hl:'+s.id}));if(!list.length)return;igReturn=igSnapshot();V={id:'me',list,i:0,t:0,left:DUR,paused:false};draw();}
});
})();
