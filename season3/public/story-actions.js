

(()=>{
const SV2=()=>ST().s,live=()=>{const s=ST();return s.startedAt&&!s.ending;};

function say(conv,lines,delay){if(!live())return;const t=Date.now()+delay*1000;lines.forEach((l,i)=>stPush(conv,'them',l,t+i*1200));save();}

function xReact(key,posts){if(X_POSTS.some(p=>p.id===key+'-0'))return;posts.forEach(([name,handle,text,stats],i)=>{const by='act_'+key+i;X_ACCOUNTS[by]=X_ACCOUNTS[by]||{name,handle,tone:['#7a8a99','#8a7a99','#6f86b7'][i%3]};X_POSTS.unshift({id:key+'-'+i,by,ago:i?i*2+'분':'방금',text,stats,stage:Math.max(1,xStage())});});}
const aFound=()=>typeof xStage==='function'&&xStage()>=3;



const SHOT_KEY='unfinished-shots-v1';let shots=[];

let shotConn=null;window.stCloseShots=()=>{try{shotConn?.close();}catch(e){}shotConn=null;};
const shotDb=()=>new Promise((ok,no)=>{if(shotConn)return ok(shotConn);try{const r=indexedDB.open('unfinished-shots',1);r.onupgradeneeded=()=>{try{r.result.createObjectStore('s');}catch(e){}};r.onsuccess=()=>{const db=r.result; db.onclose=()=>{if(shotConn===db)shotConn=null;};db.onversionchange=()=>{try{db.close();}catch(e){}if(shotConn===db)shotConn=null;};shotConn=db;ok(db);};r.onerror=()=>no(r.error);}catch(e){no(e);}});


const SHOT_MAX=60;function shotTrim(){let su=[],fav=[];try{su=ST().s.SUE_ITEMS||[];}catch(e){}try{fav=(state.favorites||[]).filter(id=>String(id).startsWith('shot-'));}catch(e){}const keep=new Set([...su,...fav]);let n=0;const drop=[];shots=shots.filter(x=>{if(keep.has(x.id))return true;if(n<SHOT_MAX){n++;return true;}drop.push(x);return false;});return drop;}
window.stShots=()=>shots;
const storeShots=(again)=>{shotsRead.then(shotDb).then(db=>{const tx=db.transaction('s','readwrite');tx.objectStore('s').put(shots,'all');}).catch(()=>{shotConn=null;if(!again)storeShots(true);});};

const readShots=(tries=3)=>shotDb().then(db=>new Promise((ok,no)=>{const g=db.transaction('s').objectStore('s').get('all');g.onsuccess=()=>ok(g.result||[]);g.onerror=()=>no(g.error);})).catch(()=>{shotConn=null;if(tries<2)return [];
 return new Promise(ok=>{const go=()=>setTimeout(ok,400);if(document.hidden)document.addEventListener('visibilitychange',go,{once:true});else go();}).then(()=>readShots(tries-1));});
const shotsRead=readShots();
shotsRead.then(list=>{let old=[];try{old=JSON.parse(localStorage.getItem(SHOT_KEY)||'[]');localStorage.removeItem(SHOT_KEY);}catch{}

 {let cut=0;try{cut=Number(localStorage.getItem('unfinished-reset-at'))||0;}catch{}const t=x=>Number(String(x?.id||'').slice(5))||0;
  if(cut){const n=list.length+old.length;list=list.filter(x=>t(x)>=cut);old=old.filter(x=>t(x)>=cut);if(list.length+old.length<n)setTimeout(storeShots,0);}}
 const known=new Set(shots.map(x=>x.id));for(const x of [...list,...old])if(!known.has(x.id)){shots.push(x);known.add(x.id);}shots.sort((a,b)=>b.id.localeCompare(a.id));shotTrim();if(old.length)storeShots();
 shots.slice().reverse().forEach(x=>{if(!photoData.some(p=>p.id===x.id)){MEDIA.photos[x.id]='';photoData.unshift(shotPhoto(x));}});document.querySelectorAll('[data-shot]').forEach(hydrate);}).catch(()=>{});


let shotCss=null,shotCssText='';function shotText(){if(shotCssText)return shotCssText;let css='';for(const ss of document.styleSheets){try{for(const r of ss.cssRules)css+=r.cssText+'\n';}catch{}}return shotCssText=css+':host{display:block;position:relative;overflow:hidden}.shot-root{position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none}';}
function shotSheet(){if(shotCss)return shotCss;shotCss=new CSSStyleSheet();shotCss.replaceSync(shotText());return shotCss;}

const shotSafe=html=>String(html||'').replace(/<(video|audio|iframe)\b[\s\S]*?<\/\1>/gi,'<div style="width:100%;height:100%;background:#111"></div>').replace(/<(video|audio|iframe)\b[^>]*>/gi,'').replace(/<img\b(?![^>]*\bloading=)/gi,'<img loading="lazy" decoding="async" ');


const LITE_CSS='img{background:#c7c7cc!important}*,*::before,*::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;filter:none!important;box-shadow:none!important;text-shadow:none!important;animation:none!important;transition:none!important;will-change:auto!important;mask:none!important;-webkit-mask:none!important}:host{contain:strict}';
let liteCss=null;const liteSheet=()=>{if(!liteCss){liteCss=new CSSStyleSheet();liteCss.replaceSync(LITE_CSS);}return liteCss;};


const isThumb=el=>{if(el.closest('.photo-thumb,.detail-photo-grid button,.photo-grid button,.shot-thumb,.st-pick-grid button,.ss-grid button,.ec-pic'))return true;const w=el.getBoundingClientRect().width;return w>0&&w<=240;};


const BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const shotLite=html=>html.replace(/<img\b[^>]*>/gi,m=>m.replace(/\s(src|srcset)=("[^"]*"|'[^']*')/gi,'').replace(/^<img/i,`<img src="${BLANK}"`)).replace(/url\((?:&quot;|["'])?[^)]*?\.(?:webp|jpe?g|png|gif)(?:&quot;|["'])?\)/gi,'none');


const THUMB_MAX=12,thumbsOn=new Set(),thumbsWant=new Set();
const pumpThumbs=()=>{for(const el of [...thumbsWant]){if(!el.isConnected){thumbsWant.delete(el);continue;}if(thumbsOn.size>=THUMB_MAX)break;thumbsWant.delete(el);thumbsOn.add(el);drawShot(el);}};
const dropThumb=el=>{thumbsWant.delete(el);if(thumbsOn.delete(el)&&el.shadowRoot)el.shadowRoot.innerHTML='';};
setInterval(()=>{for(const el of [...thumbsOn])if(!el.isConnected)thumbsOn.delete(el);pumpThumbs();},1000);
const shotView=typeof IntersectionObserver==='function'?new IntersectionObserver(list=>{for(const e of list){const el=e.target;
 if(!isThumb(el)){if(e.isIntersecting)drawShot(el);continue;}
 if(e.isIntersecting){if(!thumbsOn.has(el))thumbsWant.add(el);}else dropThumb(el);}pumpThumbs();},{rootMargin:'0px'}):null;
const drawFit=new WeakMap();
function hydrate(el){if(el.dataset.shotSeen)return;el.dataset.shotSeen='1';if(isThumb(el)&&!el.style.backgroundColor)el.style.backgroundColor='#d1d1d6';
if(shotView)shotView.observe(el);else drawShot(el);}
function drawShot(el){const shot=shots.find(x=>x.id===el.dataset.shot);if(!shot||el.shadowRoot?.firstChild)return;const thumb=isThumb(el),root=el.shadowRoot||el.attachShadow({mode:'open'});let inlineCss='';try{root.adoptedStyleSheets=thumb?[shotSheet(),liteSheet()]:[shotSheet()];}catch(e){inlineCss=`<style>${shotText()}${thumb?LITE_CSS:''}</style>`;}
 const surf=shot.surface!==undefined?shot.surface:(['home','lock','passcode','setup'].includes(shot.app)?'':'opaque');
 root.innerHTML=inlineCss+`<div class="shot-root glass"${(shot.attrs||[]).map(([k,v])=>` ${k}="${esc(v)}"`).join('')}${surf?` data-surface="${surf}"`:''} style="background:${shot.bg||'#000'};color:${shot.color||'inherit'};width:${shot.w}px;height:${shot.h}px">${thumb?shotLite(shotSafe(shot.html)):shotSafe(shot.html)}</div>`;shotRestore(root);requestAnimationFrame(()=>shotRestore(root));

 const fit=()=>{const box={width:el.offsetWidth,height:el.offsetHeight},inner=root.firstElementChild;if(!box.width||!box.height||!inner)return;const k=thumb?Math.max(box.width/shot.w,box.height/shot.h):Math.min(box.width/shot.w,box.height/shot.h);
  inner.style.transform=`translate(${(box.width-shot.w*k)/2}px,${(box.height-shot.h*k)/2}px) scale(${k})`;};
 fit();if(!el.dataset.shotFit){el.dataset.shotFit='1';try{new ResizeObserver(()=>el.shadowRoot?.firstElementChild&&drawFit.get(el)?.()).observe(el);}catch{}}drawFit.set(el,fit);}
new MutationObserver(()=>document.querySelectorAll('[data-shot]').forEach(hydrate)).observe(document.body,{childList:true,subtree:true});
const baseImage=image;image=function(id){if(String(id).startsWith('shot-'))return `<div class="photo-fill shot-fill" data-shot="${esc(id)}"></div>`;return baseImage(id);};
function shotPhoto(s){return {id:s.id,date:s.date,time:s.time,caption:''};}



const shotAudio=new Audio('assets/sounds/capture.m4a');shotAudio.preload='auto';
function shutter(){if(typeof prefs!=='undefined'&&prefs['cc-silent']===true)return;try{shotAudio.currentTime=0;const p=shotAudio.play();if(p&&p.catch)p.catch(shutterSynth);}catch{shutterSynth();}}
function shutterSynth(){try{const AC=window.AudioContext||window.webkitAudioContext,c=new AC(),n=c.sampleRate*.09,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();f.type='bandpass';f.frequency.value=2400;g.gain.value=.5;src.buffer=b;src.connect(f).connect(g).connect(c.destination);src.start();setTimeout(()=>c.close(),400);}catch{}}




function shotScrolls(g,clone){const a=[g,...g.querySelectorAll('*')],b=[clone,...clone.querySelectorAll('*')];if(a.length!==b.length)return;a.forEach((el,i)=>{if(el.scrollLeft||el.scrollTop){b[i].dataset.shotSl=Math.round(el.scrollLeft);b[i].dataset.shotSt=Math.round(el.scrollTop);}
 const tag=el.tagName;if(tag==='IMG'||tag==='VIDEO'||tag==='IFRAME'){const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)return;
  if(tag==='IMG'){b[i].style.width=w+'px';b[i].style.height=h+'px';b[i].removeAttribute('loading');}
  else{const d=document.createElement('div');d.style.cssText=`width:${w}px;height:${h}px;background:#111;flex:none`;b[i].replaceWith(d);}}});}
function shotRestore(root){root.querySelectorAll('[data-shot-sl]').forEach(el=>{el.scrollLeft=Number(el.dataset.shotSl)||0;el.scrollTop=Number(el.dataset.shotSt)||0;});}
function takeShot(){const g=$('.glass');if(!g)return;const r=g.getBoundingClientRect(),clone=g.cloneNode(true);shotScrolls(g,clone);clone.querySelectorAll('script,.shot-flash,.shot-thumb,#st-call input').forEach(n=>n.remove());clone.querySelectorAll('[data-shot]').forEach(n=>n.removeAttribute('data-shot'));
 const text=I18N.originalText(S)+' '+(O.hidden?'':I18N.originalText(O)),hasTip=!!S.querySelector('img[src*="x-tip"]');
 const now=stMinutes?.()??null,d=stDayDate?stDayDate(ST().day||0):new Date();
 const shot={id:'shot-'+Date.now(),w:Math.round(r.width),h:Math.round(r.height),html:clone.innerHTML,bg:getComputedStyle(g).backgroundColor,color:getComputedStyle(g).color,attrs:[...g.attributes].filter(x=>/^data-/.test(x.name)&&x.name!=='data-surface').map(x=>[x.name,x.value]),surface:g.dataset.surface||'',date:`${d.getMonth()+1}월 ${d.getDate()}일`,time:now!==null?stLabel(now):'',app:current};
 shots.unshift(shot);{const drop=shotTrim();for(const x of drop){const i=photoData.findIndex(p=>p.id===x.id);if(i>=0)photoData.splice(i,1);delete MEDIA.photos[x.id];}}storeShots();MEDIA.photos[shot.id]='';photoData.unshift(shotPhoto(shot));

 if(live()){const s=SV2();if(hasTip&&!s.CAP_TIP){s.CAP_TIP=true;stApply({EVIDENCE:1});}if(!s.CAP_NOTICE&&/사생/.test(text)&&/(플레디스|PLEDIS)/i.test(text)){s.CAP_NOTICE=true;stApply({EVIDENCE:1});}s.SHOTS=(s.SHOTS||0)+1;save();}

 g.insertAdjacentHTML('beforeend','<div class="shot-flash"></div>');setTimeout(()=>g.querySelector('.shot-flash')?.remove(),450);
 shutter();
 g.querySelector('.shot-thumb')?.remove();g.insertAdjacentHTML('beforeend',B('shot-open',`<div class="photo-fill shot-fill" data-shot="${shot.id}"></div>`,`class="shot-thumb" data-id="${shot.id}" aria-label="스크린샷"`));
 const th=g.querySelector('.shot-thumb');if(th)th.style.height=Math.round(92*shot.h/shot.w)+'px';setTimeout(()=>{th?.classList.add('out');setTimeout(()=>th?.remove(),400);},4500);}
extraActions['shot-open']=id=>{$('.shot-thumb')?.remove();closeOverlay();showApp('photos');const b=S.querySelector(`[data-id="${id}"]`);b?.click();};
extraActions['control-screenshot']=()=>{closeOverlay();setTimeout(takeShot,420);};
const ccBase=controlCenter;controlCenter=function(...a){const r=ccBase(...a);const row=O.querySelector('.control-last-row');if(row&&!row.querySelector('[data-a="control-screenshot"]'))row.insertAdjacentHTML('beforeend',B('control-screenshot','<i class="shot-glyph" aria-hidden="true"></i>','aria-label="스크린샷" class="control-round"'));return r;};


const baseLock=extraActions['priv-ig-confirm'];extraActions['priv-ig-confirm']=(id,el)=>{const out=baseLock?.(id,el);const s=SV2();
 if(ig.acct!=='B'&&ig.profile.private&&aFound()&&live()&&!s.A_LOCKED){s.A_LOCKED=Date.now();save();
  xReact('alock',[['대사 3754','oneday_42','대사 3755',[88,410,1520,'9.8만']],['대사 3756','cap_fairy__','대사 3757',[52,230,980,'6.1만']],['ㅇㅇ','user0915','대사 3758',[31,190,2210,'5.4만']]]);
  say('sb',['대사 3759','대사 1303','대사 3760','대사 3761'],40);}
 return out;};
const baseArchive=extraActions['ig-archive'];extraActions['ig-archive']=id=>{baseArchive(id);const p=IG_STORY_POSTS.find(x=>x.id===id),s=SV2();
 if(p?.acct==='A'&&aFound()&&live()&&!s.A_CLEARED){s.A_CLEARED=Date.now();stApply({PUBLIC_HEAT:2});save();
  xReact('aclear',[['대사 3762','live_sum_','대사 3763',[140,920,1880,'14만']],['대사 3764','arch1ve_now','대사 3765',[96,1310,2400,'17만']],['대사 3766','passing_by7','대사 3767',[44,520,3100,'8.2만']]]);
  say('dh',['대사 3768','대사 3769','대사 3770'],50);}};




ig.deactivated={};try{const d=JSON.parse(localStorage.getItem('unfinished-instagram-v1')||'null')?.deactivated;if(d&&typeof d==='object')for(const k of ['A','B'])if(Number(d[k])>0)ig.deactivated[k]=Number(d[k]);}catch(e){}
const igOff=()=>!!ig.deactivated[ig.acct];

{const igAcctOf=q=>q.pri?'B':'A';const pump0=floodPump;floodPump=function(){if(ig.deactivated.A||ig.deactivated.B)floodQueue=floodQueue.filter(q=>q.app!=='instagram'||!ig.deactivated[igAcctOf(q)]);return pump0.apply(this,arguments);};
 const badges0=floodBadges;floodBadges=function(){const r=badges0.apply(this,arguments);if(ig.deactivated.A)document.querySelectorAll('[data-a="app"][data-id="instagram"]>.flood-badge').forEach(b=>b.remove());return r;};}
let igDeactDrawing=false;
const igDeactRender=igRender;igRender=function(body,opts={}){if(!igOff()||igDeactDrawing)return igDeactRender(body,opts);igDeactDrawing=true;try{const a=igAccount('me'),other=ig.acct==='A'?'B':'A',canOther=other==='A'||!!SV2().B_UNLOCKED;
 igDeactRender(`<div class="content ig-deact-login"><img class="ig-wordmark ig-deact-mark" src="${IG_ASSET}wordmark.webp" alt="Instagram">${igAvatar('me')}<b>${esc(a.handle||'')}</b>${B('ig-deact-login','로그인','class="ig-deact-primary"')}${canOther&&!ig.deactivated[other]?B('ig-switch-to','다른 계정으로 전환',`data-id="${other}" class="ig-deact-link"`):''}</div>`,{route:'instagram',dock:false,cls:'ig-deact-page'});}finally{igDeactDrawing=false;}};
const igDeactSettings=igSettings;igSettings=function(){igDeactSettings();const list=S.querySelector('.ig-settings-list');if(list&&!list.querySelector('[data-a="ig-deact"]'))list.insertAdjacentHTML('beforeend',`<h2>계정</h2>${B('ig-deact','계정 비활성화<span>›</span>')}`);};
extraActions['ig-deact']=()=>{
 if(typeof flood!=='undefined'&&!flood.startedAt&&!ig.deactivated[ig.acct])return igOverlay(`<header><h2>대사 3743</h2></header><ul class="priv-points"><li>대사 3771</li></ul>${B('dismiss','확인','class="priv-cancel"')}`);
 const a=igAccount('me');igOverlay(`<header><h2>계정 비활성화</h2></header><div class="ig-deact-sheet"><p><b>${esc(a.handle||'')}</b> 대사 3772</p><ul class="priv-points"><li>대사 3773</li><li>대사 3774</li></ul>${B('ig-deact-confirm','계정 비활성화','class="ig-deact-primary"')}${B('ig-deact-cancel','취소','class="ig-deact-link"')}</div>`);};
extraActions['ig-deact-cancel']=()=>{closeOverlay();S.inert=false;};
extraActions['ig-deact-confirm']=()=>{const k=ig.acct,s=SV2();ig.deactivated[k]=Date.now();saveIG();closeOverlay();S.inert=false;
 if(live()){if(k==='A'&&aFound()&&!s.A_DEACT){s.A_DEACT=Date.now();save();
   xReact('adeact',[['대사 3762','live_sum_','대사 3775',[120,860,1640,'12만']],['ㅇㅇ','dd_0912','대사 3776',[64,310,1120,'7.3만']],['대사 3777','just_pass_','대사 3778',[38,240,2650,'6.6만']]]);
   say('sb',['대사 3779','대사 3780','대사 3781','대사 3782'],35);}
  else if(k==='B'&&!s.B_DEACT){s.B_DEACT=Date.now();save();if(s.B_EXPOSED_AT)xReact('bdeact',[['대사 3762','live_sum_','대사 3783',[150,1020,2380,'16만']],['대사 3764','arch1ve_now','대사 3784',[70,640,1290,'9.4만']],['대사 3785','quiet_cheer','대사 3786',[33,410,3020,'7.1만']]]);say('yj',['대사 3787','대사 3788','대사 3789'],45);}}
 igProfile('me');};
extraActions['ig-deact-login']=()=>{delete ig.deactivated[ig.acct];saveIG();igProfile('me');};


xs.blocked=Array.isArray(xs.blocked)?xs.blocked:[];
const baseXPosts=xPosts;xPosts=function(){return baseXPosts().filter(p=>!xs.blocked.includes(p.by));};
const sheetX=html=>{O.hidden=false;O.innerHTML=`<div class="x-action-sheet">${html}${B('dismiss','취소','class="x-cancel-row"')}</div>`;};
extraActions['x-post-menu']=id=>{const p=xFind(id);if(!p||p.by==='me')return sheetX(B('dismiss','게시물 고정하기')+B('dismiss','게시물 수정하기'));const a=xAccount(p.by);
 sheetX(`${B('dismiss','이 게시물에 관심 없음')}${B('x-block',`@${esc(a.handle)} 님 차단하기`,`data-id="${p.by}"`)}${B('x-report','게시물 신고하기',`data-id="${p.id}"`)}`);};
extraActions['x-block']=by=>{if(!xs.blocked.includes(by))xs.blocked.push(by);xSave();closeOverlay();const s=SV2();if(live()){s.X_BLOCKS=(s.X_BLOCKS||0)+1;save();}
 if(xPostId&&xFind(xPostId)?.by===by){xTab='home';xHome();}else if(S.querySelector('.x-page'))(xTab==='home'?xHome:()=>{})();xAlert('차단됨',`@${xAccount(by).handle} 대사 3790`);};
extraActions['x-report']=id=>{sheetX(`<p class="x-sheet-title">대사 3795</p>${['대사 3791','대사 3792','대사 3793','스팸','대사 3794'].map(t=>B('x-report-send',t,`data-id="${id}"`)).join('')}`);};
extraActions['x-report-send']=id=>{closeOverlay();const s=SV2();xAlert('신고해 주셔서 감사합니다','대사 3796');if(!live())return;s.X_REPORTS=(s.X_REPORTS||0)+1;save();
 if(s.X_REPORTS===3)say('sb',['대사 3797','대사 3798','대사 3799'],35);};


const basePublish=extraActions['x-publish'];extraActions['x-publish']=(...a)=>{const mode=O.dataset.xMode,before=xs.mine.length;const out=basePublish(...a);const s=SV2();

 if(window.TUS_STORY!==2&&mode!=='reply'&&xs.mine.length>before&&(xStage()>=3||xExposing(xs.mine[0]))&&live()&&!s.X_SELF_POST){s.X_SELF_POST=Date.now();stApply({COMPANY_PRESSURE:3,PUBLIC_HEAT:5,PLAYER_SELF_ACTION:true});save();
  say('sb',['대사 3800','대사 3801','대사 3802'],25);
  say('dh',['야','대사 3803','대사 3804'],70);
  say('sy',['대사 3805','대사 1226','대사 3806'],120);}
 return out;};


{const fire=sdFire;sdFire=function(ev){fire(ev);if(ev.call)stRing(ev.call);};
 const check=sdDayCheck;sdDayCheck=function(){const s=ST();if(s.day===1&&!s.fired['d1-call-sy']&&!s.ending)return;return check();};
 const decline=extraActions['st-call-decline'];extraActions['st-call-decline']=(...a)=>{const r=ST().ringing;if(r?.id==='CALL-SY-001'){stApply({SY_TRUST:-2,SY_CALL_DECLINED:true});}return decline(...a);};}


setInterval(()=>{const s=ST();if(s.startedAt&&!(s.day||0)&&s.s.MORNING_REQ_DAY===undefined&&!s.fired['voice-morning-1']){s.s.MORNING_REQ_DAY=0;save();}},3000);


Object.assign(STORY_CALLS,{
 'VOICE-DH-SULK':{from:'dh',audio:'assets/calls/dh-sulk.m4a',fx:{DH_BOND:2},declined:{conv:'dh',lines:['대사 3807','대사 3808','대사 3809']}},
 'VOICE-SY-MORNING':{from:'sy',audio:'assets/calls/sy-morning.m4a?v=2',fx:{SY_TRUST:2},declined:{conv:'sy',lines:['대사 3810','대사 3811','대사 3812']}},
 'VOICE-SY-WALK':{from:'sy',audio:'assets/calls/sy-walk.m4a?v=2',fx:{SY_TRUST:2},declined:{conv:'sy',lines:['대사 3813','대사 3814']}}});
const voice=new Audio();
for(const event of ['timeupdate','seeked','playing'])voice.addEventListener(event,()=>I18N.paintCall?.(voice));
voice.addEventListener('error',()=>I18N.paintCall?.(voice,true));
const baseScreen=stCallScreen;stCallScreen=function(){const r=ST().ringing,call=r&&STORY_CALLS[r.id];if(!call?.audio||!r.answered)return baseScreen();
 let el=$('#st-call');if(!el){el=document.createElement('div');el.id='st-call';$('.glass').append(el);}
 el.className='st-call in-call';el.innerHTML=`<div class="st-call-top"><small id="st-call-timer">00:00</small><h2>${esc(STORY_CONVS[call.from])}</h2></div><div class="st-call-end">${B('st-call-hangup',icon('phone'),'aria-label="통화 종료" class="st-red"')}</div>`;
 clearInterval(stCallTimer);stCallTimer=setInterval(()=>{const t=$('#st-call-timer');if(!t)return clearInterval(stCallTimer);const sec=Math.floor((Date.now()-r.answered)/1000);t.textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');},500);
 if(voice.dataset.call!==String(r.answered)){voice.dataset.call=String(r.answered);if(typeof mu!=='undefined'&&mu.playing)muSetPlaying(false);voice.src=call.audio;voice.currentTime=0;Promise.resolve(voice.play()).catch(()=>I18N.paintCall?.(voice,true));
  if(call.fx&&!r.fxDone){r.fxDone=true;stApply(call.fx);save();}
  voice.onended=()=>setTimeout(()=>{if(ST().ringing===r)stEndCall(false);},900);}};
const baseEnd=stEndCall;stEndCall=function(missed){voice.pause();voice.onended=null;return baseEnd(missed);};

const pushReq=stPush;stPush=function(conv,who,text,showAt,day){const l=pushReq(conv,who,text,showAt,day);if(conv==='sy'&&who==='me'&&typeof text==='string'&&/모닝콜|깨워/.test(text)){const m=stMinutes()??0,h=Math.floor(m/60)%24;if(h>=20||h<4){ST().s.MORNING_REQ_DAY=ST().day||0;save();}}return l;};
const nightOk=()=>{const sv=SV2();return !sv.BREAKUP_STATED&&!sv.BREAKUP_CONFIRMED;};
setInterval(()=>{const s=ST();if(!live()||s.overnight||s.ringing)return;const sv=s.s,now=Date.now(),f=s.fired;

 const dh=s.nodes['DH-101'],dhf=s.nodes['DH-101~3'];
 if(!f['voice-dh']&&!s.day&&dh?.choice===3&&dh.answeredAt){const cold=dhf?.choice===1,ignored=!dhf?.answeredAt&&now-dh.answeredAt>90000;const since=cold?dhf.answeredAt:dh.answeredAt;
  if((cold&&now-since>35000)||ignored){f['voice-dh']=now;save();stRing('VOICE-DH-SULK');return;}}

 if(sv.MORNING_REQ_DAY!==undefined&&(s.day||0)===sv.MORNING_REQ_DAY+1&&!f['voice-morning-'+s.day]&&nightOk()&&now-(s.dayStartedAt||0)>8000){f['voice-morning-'+s.day]=now;delete sv.MORNING_REQ_DAY;save();stRing('VOICE-SY-MORNING');return;}

 const w=s.nodes['SY-109'],r=s.nodes['SY-110A'];const ok=(w?.choice===0&&w.answeredAt)?w.answeredAt:(r?.choice===0&&r.answeredAt)?r.answeredAt:0;
 if(!f['voice-walk']&&ok&&nightOk()&&now-ok>100000){const h=Math.floor((stMinutes()??720)/60)%24;if(h>=9&&h<19){f['voice-walk']=now;save();stRing('VOICE-SY-WALK');}}},2000);



{const liveAt=p=>String(p.id).startsWith('xl')?parseInt(String(p.id).slice(2),36)||0:0;
 const era=p=>{if(!privOn('ig'))return false;const at=liveAt(p);return at?at>=(flood.priv.ig.since||0):true;};
 const basePosts=xPosts;xPosts=function(){return basePosts().filter(p=>privLineOk(p.text,era(p)));};
 const baseLive=xLive;xLive=function(list){return baseLive(list).filter(d=>!d.lines||d.lines.every(l=>l[0]!=='them'||!PRIV_ONLY_PRIVATE.includes(l[1])||privOn('ig')&&d.at>=(flood.priv.ig.since||Infinity)));};}


const pickUnique=(pool,n,seed)=>{const left=pool.slice(),out=[];let r=seed>>>0||1;while(out.length<n&&left.length){r=Math.imul(r^r>>>15,2246822507)>>>0;out.push(left.splice(r%left.length,1)[0]);}return out;};
const seedOf=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};

const ME_TOPIC=[
 [/먹|맛|밥|카페|커피|빵|배고|디저트/,['대사 3815','대사 3344','대사 3816','대사 3817'],['대사 3818','대사 3819','대사 3820']],
 [/피곤|힘들|졸려|우울|지친|ㅠ/,['대사 3821','대사 3822','ㅠㅠ 힘내'],['대사 3823','대사 3824','대사 3825']],
 [/투어스|신유|tws|노래|무대|앨범|컴백/i,['대사 3826','대사 3827','대사 3828'],['대사 3829','대사 3830','대사 3831']],
 [/날씨|비 |비가|눈 |추워|더워|하늘|바람/,['대사 3832','대사 3833'],['대사 3834','대사 3835']],
 [/해명|사과|사생|오해|회사|입장|아니에요|아닙니다|사실|억울/,[],['대사 3836','대사 3837','대사 3838','대사 3839','대사 3840','대사 3841','대사 3515','대사 3842']]];
const ME_LIGHT=['ㅋㅋㅋ','ㅎㅎ','공감','대사 3038'];
const ME_HEAT=['대사 3843','대사 3844','대사 3845','대사 3846','대사 3847','대사 3848','대사 3849'];
ssReplies=function(p){if(!p||p.by!=='me'||!xs.mine.some(m=>m.id===p.id))return [];
 const text=String(p.text||''),age=(Date.now()-(Number(String(p.id).replace(/\D/g,''))||Date.now()))/1000,seed=seedOf(p.id);
 const hit=ME_TOPIC.filter(([re])=>re.test(text)),heat=xStage()>=3&&!privOn('x');
 let pool,n;if(heat){pool=[...hit.flatMap(t=>t[2]),...ME_HEAT];n=Math.min(pool.length,8,2+Math.floor(age/25));}
 else{pool=[...hit.flatMap(t=>t[1]),...ME_LIGHT];n=Math.min(privOn('x')?1:2,age>40?2:age>15?1:0);}
 return pickUnique(pool,n,seed).map((t,i)=>({h:floodHandle(i+(seed%97),heat?51:57),text:t,ago:tmAgo(i*2)}));};

const A_SPECIFIC={'A-P01':['대사 3850','대사 3851','대사 3852'],'A-P02':['대사 3853','대사 3854','대사 3855'],
 'A-P03':['대사 3856','대사 3857','대사 3858'],'A-P04':['대사 3859','대사 3860','대사 3861'],'A-P05':['대사 3862','대사 3863','대사 3834']};
const A_GENERAL=['대사 3864','대사 3865','대사 3866','대사 3867','대사 3709','대사 3868','대사 3869','대사 3055','대사 3870'];
const B_SPECIFIC={'B-P01':['대사 3871','대사 3872'],'B-P02':['대사 3873','대사 3874'],'B-P03':['대사 3875','대사 3876'],'B-P04':['대사 3877','대사 3878'],'B-P05':['대사 3879','대사 3880'],'B-P06':['대사 3881','대사 3882']};
const B_GENERAL=['대사 3883','대사 3884','대사 3538','대사 3885','대사 3886','대사 3887'];
const baseIgRows=ssIgRows;ssIgRows=function(p){const id=String(p.id);if(p.author!=='me'||!(id.startsWith('A-')||id.startsWith('B-')))return baseIgRows(p);const base=baseIgRows(p);if(!base)return null;
 const A=id.startsWith('A-'),pool=(A?[...(A_SPECIFIC[id]||[]),...A_GENERAL]:[...(B_SPECIFIC[id]||[]),...B_GENERAL]).filter(t=>privLineOk(t,false));
 const texts=pickUnique(pool,Math.min(base.length,pool.length,9),seedOf(id));return texts.map((t,i)=>({...base[i],text:t}));};




const QA=[['대사 3888','sweetpotato_l'],['ㅇㅅㅇ','o_s_o_'],['대사 3889','tudung_diary'],['대사 3430','dawn_mood_'],['대사 3890','mintchoco_ok'],['대사 3891','go2work_again'],['대사 3892','passing_tdg'],['말랑','mallang_22'],['콩떡','kongtteok_'],['둥둥','dungdung_42'],['대사 3893','halfasleep__'],['대사 3894','left_umbrella']];
QA.forEach(([name,handle],i)=>{X_ACCOUNTS['qa'+i]=X_ACCOUNTS['qa'+i]||{name,handle,tone:['#8899a6','#9fb4d8','#c7a4d8','#a4d8c2','#d8c7a4'][i%5]};});
const QPOSTS=[
 ['X-P001','대사 3895',6],['X-P001','대사 3896',11],['X-P002','대사 3897',5],['s1-03','대사 3898',7],['s1-07','대사 3899',8],
 ['X-P003','대사 3900',4],['X-P003','대사 3901',6],['X-P003','대사 3902',9],['s2-11','대사 3903',6],['s2-07','대사 3904',5],['s2-12','대사 3905',7],
 ['X-P004','대사 3906',5],['s3-02','대사 3907',6],['s3-02','대사 3908',9],['s3-05','대사 3909',7],['s3-07','대사 3910',4],['s3-11','대사 3911',6],
 ['d2-x1','대사 3912',5],['d2-x2','대사 3913',6],['d3-x1','대사 3914',7],
 ['d4-x1','대사 3915',5],['d4-x2','대사 3916',6],['d4-x4','대사 3917',5]];
QPOSTS.forEach(([of,text,after],i)=>{const id='qx'+i,orig=X_POSTS.find(p=>p.id===of);if(!orig||X_POSTS.some(p=>p.id===id))return;
 X_POSTS.push({id,by:'qa'+(i%QA.length),stage:orig.stage,quoteOf:of,ago:after+'분',text,stats:[3+i%7,20+i*13%90,80+i*37%600,(2+i%9)+'천']});

 const j=[...id].reduce((h,c)=>(h*31+c.charCodeAt(0))%9973,7);if(typeof TM_AFTER!=='undefined')TM_AFTER[id]=(TM_AFTER[of]??0)+after+(j%5===0?0:j%38);});
{const basePosts=xPosts;xPosts=function(){const list=basePosts(),ids=new Set(list.map(p=>p.id));return list.filter(p=>!p.quoteOf||ids.has(p.quoteOf));};}
{const baseMedia=xMedia;xMedia=function(p){const h=baseMedia(p);if(!p.quoteOf)return h;const q=xFind(p.quoteOf);if(!q)return h;const a=xAccount(q.by),img=q.media==='IMG-01'?(MEDIA.photos?.['IMG-01']||''):'';
 return h+B('x-post',`<span class="x-quote-head">${xAvatar(q.by,'sm')}<b>${esc(a.name)}</b><small>@${esc(a.handle)}</small></span><span class="x-quote-title">${esc(String(q.text).replace('{me}','@'+playerId()))}</span>${img?`<img class="x-quote-img" src="${esc(img)}" alt="">`:''}`,`data-id="${q.id}" class="x-quote x-quote-mine"`);};}

const IDOL_PHOTOS=['PHOTO-001','PHOTO-002','PHOTO-003','PHOTO-004','PHOTO-005','PHOTO-006','PHOTO-007','PHOTO-009'];
const PHOTO_Q={
 'PHOTO-007':['대사 3918','대사 3919','대사 3920','대사 3921'],
 'PHOTO-001':['대사 3922','대사 3923','대사 3924','대사 3925'],
 'PHOTO-002':['대사 3926','대사 3927','대사 3928','대사 3929'],
 'PHOTO-003':['대사 3930','대사 3931','대사 3932','대사 3933'],
 'PHOTO-004':['대사 3934','대사 3935','대사 3936','대사 3937'],
 'PHOTO-005':['대사 3938','대사 3939','대사 3940','대사 3941'],
 'PHOTO-006':['대사 3942','대사 3943','대사 3944','대사 3945'],
 'PHOTO-009':['대사 3946','대사 3947','대사 3948','대사 3949'],
 'daily-01':['대사 3950','대사 3951','대사 3952'],
 'daily-02':['대사 3953','대사 3954','대사 3955'],
 'daily-03':['대사 3956','대사 3957','대사 3958'],
 'daily-04':['대사 3959','대사 3960','대사 3961'],
 'daily-05':['대사 3962','대사 3963','대사 3964'],
 'daily-06':['대사 3965','대사 3966','대사 3967'],
 'daily-07':['대사 3968','대사 3969','대사 3970'],
 'daily-08':['대사 3971','대사 3972','대사 3973'],
 'daily-09':['대사 3974','대사 3975','대사 3976']};
const OWN_Q={'X-OWN-01':['대사 3977','대사 3978','대사 3979','대사 3980','대사 3981','대사 3982'],
 'X-OWN-02':['대사 3983','대사 3984','대사 3985','대사 3986','대사 3987','대사 3988'],
 'X-OWN-03':['대사 3989','대사 3990','대사 3991','대사 3992','대사 3993','대사 3994'],
 'X-OWN-04':['대사 3995','대사 3996','대사 3997','대사 3998','대사 3999']};
const ownKind=m=>X_OWN.find(o=>o[1]===String(m?.text||'').replace(/​/g,'').trim())?.[0];
function xExposing(m){return !!m&&(!!ownKind(m)||IDOL_PHOTOS.includes(m.photo));}
ssScheduleQuotes=function(m,kind){const own=ownKind(m),pool=own?OWN_Q[own]:PHOTO_Q[m.photo];if(!pool)return;
 const expose=xExposing(m);if(xStage()<3&&!expose)return;
 if(expose){const at=floodPostTime(m.id);xs.viral=xs.viral||[];if(!xs.viral.includes(at))xs.viral.push(at);if(!flood.startedAt){flood.startedAt=Date.now();floodSave();}}
 xs.quotes=xs.quotes||[];const now=stAbs(),big=expose,seed=seedOf(m.id);
 pickUnique(pool,pool.length,seed).forEach((t,i)=>{const id='q'+m.id+'-'+i;if(xs.quotes.some(q=>q.id===id))return;
  xs.quotes.push({id,mine:m.id,by:'ss'+((i*7+String(m.id).length)%SS_NAMES.length),text:t,at:now+.4+i*1.1,stats:[(seed>>i&63)+5,((seed>>(i+3))&511)*(big?6:1)+20,((seed>>(i+5))&1023)*(big?9:1)+40,'0'],views:(big?120000:15000)+((seed>>i)&0xffff)*(big?4:1)});});xSave();};

{const baseReplies=ssReplies;ssReplies=function(p){const out=baseReplies(p);const m=p&&xs.mine.find(x=>x.id===p.id);const pool=m&&PHOTO_Q[m.photo];if(!pool||!out.length)return out;
 const extra=pickUnique(pool,Math.min(2,out.length),seedOf('r'+p.id)).filter(t=>!out.some(o=>o.text===t));return [...extra.map((t,i)=>({h:floodHandle(i+(seedOf(p.id)%89),59),text:t,ago:tmAgo(i)})),...out].slice(0,8);};}



const CALL_ICON={
 speaker:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
 facetime:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="6.5" width="12.5" height="11" rx="2.5"/><path d="m16.5 10.5 4.5-3v9l-4.5-3z"/></svg>',
 mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" stroke="none"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M4 4l16 16"/></svg>',
 add:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="10" cy="8" r="3.5" fill="currentColor" stroke="none"/><path d="M3.5 19.5c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M19 8v6M16 11h6"/></svg>',
 keypad:'<svg viewBox="0 0 24 24" fill="currentColor">'+[5,12,19].flatMap(y=>[6,12,18].map(x=>`<circle cx="${x}" cy="${y-1}" r="2"/>`)).join('')+'<circle cx="12" cy="22" r="1.6"/></svg>'};
let callUI={key:null,mute:false,speaker:false,keypad:false,digits:''};


const callVolume=()=>{try{voice.volume=callUI.speaker?1:.75;voice.muted=!!callUI.mute;}catch{}};
function callGrid(){if(window.S3Call)return S3Call.received(callUI);const b=(k,label,on,dim)=>`<span class="cg-cell">${B('cg-'+k,CALL_ICON[k],`class="cg-btn ${on?'on':''} ${dim?'dim':''}" aria-label="${label}" aria-pressed="${on?'true':'false'}"`)}<small>${label}</small></span>`;
 if(callUI.keypad)return `<div class="cg-pad"><p class="cg-digits">${esc(callUI.digits)}</p><div class="cg-keys">${['1','2','3','4','5','6','7','8','9','*','0','#'].map(d=>B('cg-digit',`<b>${d}</b>`,`data-id="${d}" class="cg-key"`)).join('')}</div><div class="cg-padfoot"><span></span>${B('st-call-hangup',icon('phone'),'aria-label="통화 종료" class="st-red"')}${B('cg-keypad','숨기기','class="cg-hide"')}</div></div>`;
 return `<div class="cg-grid">${b('speaker','스피커',callUI.speaker)}${b('facetime','FaceTime',false,true)}${b('mute','음소거',callUI.mute)}${b('add','추가',false,true)}<span class="cg-cell">${B('st-call-hangup',icon('phone'),'aria-label="통화 종료" class="st-red"')}<small>종료</small></span>${b('keypad','키패드',false)}</div>`;}
function callPaintGrid(){const el=$('#st-call.in-call');if(!el)return;const r=ST().ringing;const key=r?String(r.answered):'';if(callUI.key!==key){callUI={key,mute:false,speaker:false,keypad:false,digits:''};}
 el.querySelector('.st-call-end')?.remove();el.querySelector('.cg-grid,.cg-pad')?.remove();el.insertAdjacentHTML('beforeend',callGrid());el.classList.toggle('cg-padding',callUI.keypad);if(window.S3Call){el.classList.add('s3c');el.classList.toggle('typed',callUI.keypad&&!!callUI.digits);}callVolume();}
{const baseScreen2=stCallScreen;stCallScreen=function(){const out=baseScreen2();callPaintGrid();return out;};}
Object.assign(extraActions,{'cg-speaker':()=>{callUI.speaker=!callUI.speaker;callPaintGrid();},'cg-mute':()=>{callUI.mute=!callUI.mute;callPaintGrid();},
 'cg-keypad':()=>{callUI.keypad=!callUI.keypad;callPaintGrid();},'cg-digit':d=>{callUI.digits=(callUI.digits+d).slice(-16);callPaintGrid();},'cg-facetime':()=>{},'cg-add':()=>{}});


const SPIN_ACC=[['🗂','scene_log__'],['대사 4000','oneshot_aday'],['대사 4001','fan_diary_tw'],['대사 4002','two_am_tws']];
SPIN_ACC.forEach(([name,handle],i)=>{X_ACCOUNTS['spa'+i]=X_ACCOUNTS['spa'+i]||{name,handle,tone:['#6f86b7','#c7a4d8','#a4d8c2','#8899a6'][i]};});
const SPIN_POSTS=[
 {id:'sp0',by:'spa0',ago:'3시간',q:'대사 4003',text:'대사 4004',stats:[2,4,58,'3,120']},
 {id:'sp1',by:'spa1',ago:'5시간',q:'대사 4005',text:'대사 4006',stats:[1,2,41,'2,870']},
 {id:'sp2',by:'spa2',stage:1,after:14,q:'대사 4007',text:'대사 4008',stats:[6,18,210,'1.2만']},
 {id:'sp3',by:'spa3',stage:2,after:22,q:'대사 4009',text:'대사 4010',stats:[24,140,1320,'8.4만']},
 {id:'sp4',by:'spa0',stage:3,after:18,q:'대사 4011',text:'대사 4012',stats:[31,402,2980,'15만']},
 {id:'sp5',by:'spa1',stage:3,after:41,q:'대사 4013',text:'대사 4014',stats:[18,96,870,'6.1만']},
 {id:'sp6',by:'spa2',stage:6,after:12,q:'대사 4015',text:'대사 4016',stats:[12,230,1910,'9.8만']}];
SPIN_POSTS.forEach(p=>{if(X_POSTS.some(x=>x.id===p.id))return;X_POSTS.push({id:p.id,by:p.by,ago:p.ago||'방금',text:p.text,stats:p.stats,spin:p.q,...(p.stage?{stage:p.stage}:{})});if(p.stage&&typeof TM_AFTER!=='undefined')TM_AFTER[p.id]=p.after;});
{const baseMedia2=xMedia;xMedia=function(p){const h=baseMedia2(p);if(!p.spin)return h;
 return h+`<div class="spin-card"><div class="spin-frame"><i class="spin-logo">Spin spin</i><p>${esc(p.spin)}</p></div><span class="spin-alt">${esc(p.spin)}</span></div><small class="spin-src">출처: spin-spin.com</small>`;};}


{let bannerGone=0;const baseBanner=floodBanner;floodBanner=function(...args){ clearTimeout(bannerGone);const old=$('#flood-banner');if(old){old.style.transform='';old.style.opacity='';old.style.transition='';}const out=baseBanner.apply(this,args);const el=$('#flood-banner');if(!el||el.dataset.swipe)return out;el.dataset.swipe='1';
 let y0=null,dy=0,t0=0,moved=false;
 const start=e=>{const p=e.touches?e.touches[0]:e;y0=p.clientY;dy=0;t0=Date.now();moved=false;clearTimeout(floodShowing);el.style.transition='none';};
 const move=e=>{if(y0===null)return;const p=e.touches?e.touches[0]:e;const d=p.clientY-y0;dy=d<0?d:d*.25;if(Math.abs(d)>6)moved=true;if(!moved)return;el.style.transform=`translateY(${dy}px)`;if(e.cancelable)e.preventDefault();};
 const end=()=>{if(y0===null)return;y0=null;el.style.transition='transform .28s cubic-bezier(.2,.9,.3,1),opacity .28s';
  if(dy<-28||(dy<-10&&Date.now()-t0<220)){el.style.transform='translateY(-140%)';el.style.opacity='0';bannerGone=setTimeout(()=>{el.classList.remove('in');el.style.transform='';el.style.opacity='';el.style.transition='';},280);}
  else{el.style.transform='';setTimeout(()=>{el.style.transition='';},300);floodShowing=setTimeout(()=>el.classList.remove('in'),2200);}};
 el.addEventListener('touchstart',start,{passive:true});el.addEventListener('touchmove',move,{passive:false});el.addEventListener('touchend',end);el.addEventListener('touchcancel',end);
 el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;start(e);try{el.setPointerCapture(e.pointerId);}catch{}});el.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')move(e);});el.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')end();});
 el.addEventListener('click',e=>{if(moved){e.stopImmediatePropagation();e.preventDefault();moved=false;}},true);
 return out;};}



{const baseDetail3=xDetail;xDetail=function(id){const out=baseDetail3(id);const art=S.querySelector('.x-detail');if(!art)return out;
 const p=xPosts().find(x=>x.id===id)||xFind(id);if(!p)return out;const total=xStats(p).reply,mine=(xs.replies[id]||[]).length;
 const rows=[...S.querySelectorAll('.x-detail ~ .x-post')],gen=rows.slice(0,Math.max(0,rows.length-mine));gen.slice(Math.max(0,total-mine)).forEach(r=>r.remove());
 const big=art.querySelector('.x-actions.big');if(big){const put=(sel,v)=>{const b=big.querySelector(sel);if(!b)return;let sp=b.querySelector('span');if(!v){sp?.remove();return;}if(!sp){sp=document.createElement('span');b.append(sp);}sp.textContent=xCount(v);};
  const st=xStats(p);put('[data-a="x-reply"]',st.reply);put('[data-a="x-repost"]',st.repost);put('[data-a="x-like"]',st.like);}
 return out;};}


{const baseLive2=xLive;xLive=function(list){const out=baseLive2(list);if(!out.some(n=>n.post))return out;const vis=new Set(xPosts().map(p=>p.id));return out.filter(n=>!n.post||vis.has(n.post));};}

extraActions['st-open-link']=id=>{if(!id)return;closeOverlay?.();showApp('x');setTimeout(()=>extraActions['x-post'](id),60);};



const IG_FRIEND={'A-P01':['대사 4017','대사 4018'],'A-P02':['대사 4019'],'A-P03':['대사 4020','대사 4021','대사 4022'],
 'A-P04':['대사 4023','대사 4024','대사 4025','대사 4026','대사 4027'],'A-P05':['대사 4028'],
 'B-P01':['🌙'],'B-P02':['대사 4029'],'B-P03':['대사 4030','대사 4031'],'B-P05':['대사 4032']};
const IG_FRIEND_WHO={A:['soobin_bin','yoxja.e','doxhu.n','minji.dal','hayeon__k'],B:['soobin_bin','hwan.n0']};
const IG_LOCAL_QUIET=['대사 4033','대사 4034','대사 4035','대사 4036','대사 4037','대사 4038'];
const IG_LOCAL_HOT=['대사 3865','대사 4039','대사 4040','대사 3867','대사 3849','대사 3868','대사 4041','대사 4042','대사 4043','대사 3887'];
const igRow=(alias,text,i,age)=>({alias,avatar:SS_DEF,age,text,likes:String((i*7)%5)});
{const baseAll3=igAllPosts;igAllPosts=function(){return baseAll3().map(p=>{if(p.author!=='me')return p;const id=String(p.id);
 if(IG_FRIEND[id]||id.startsWith('A-')||id.startsWith('B-')){const who=IG_FRIEND_WHO[id[0]]||IG_FRIEND_WHO.A,friends=(IG_FRIEND[id]||[]).map((t,i)=>igRow(who[(i+id.length)%who.length],t,i,igStoryDate?igStoryDate(p.day||0):'')),rows=[...(p.commentRows||[]),...friends];return {...p,commentRows:rows,comments:rows.length};}
 if(id.startsWith('local-')){const hot=!!flood.startedAt&&!(privOn('ig')&&floodPostTime(p.id)>=(flood.priv.ig.since||0));const n=Math.min(Number(p.comments)||0,hot?12:4);const pool=hot?IG_LOCAL_HOT:IG_LOCAL_QUIET;
  const rows=pickUnique(pool,n,seedOf(id)).map((t,i)=>igRow(floodHandle(i+(seedOf(id)%71),hot?73:75),t,i,tmAgo(i*2+1)));return {...p,commentRows:rows,comments:rows.length};}
 return p;});};}


const STORY_REP={
 g01:['대사 4044','대사 4045','대사 4046','대사 4047'],
 g02:['대사 4048','대사 4049','대사 4050'],
 g03:['대사 4051','대사 4052','대사 4053','대사 4054'],
 g04:['대사 4055','대사 4056','대사 4057'],
 g05:['대사 4058','대사 4059','대사 4060'],
 g06:['ㅋㅋㅋㅋ 나도','대사 4061','대사 4062'],
 g07:['대사 4063','대사 4064','대사 4065'],
 g08:['대사 4066','대사 4067','대사 4068'],
 g09:['대사 4069','대사 4070','대사 4071'],
 g10:['대사 4072','대사 4073','대사 4074'],
 g11:['대사 4075','대사 4076','대사 4077'],
 g12:['대사 4078','대사 4079','대사 4080'],
 'X-P001':['대사 4081','대사 4082','대사 4083','대사 4084','대사 4085'],
 'X-P002':['대사 4086','대사 4087','대사 4088','대사 4089'],
 'X-P003':['대사 4090','대사 4091','대사 4092','대사 4093','대사 4094'],
 'X-P004':['대사 4095','대사 4096','대사 4097','대사 4098','대사 4099'],
 'X-P005':['대사 4100','대사 4101','대사 4102','대사 4103'],
 'X-P006':['대사 4104','대사 4105','대사 4106','대사 4107'],
 'X-P006B':['대사 4108','대사 4109','대사 4110','대사 4111'],
 's1-01':['대사 4112','대사 4113','대사 4114','대사 4115'],
 's1-02':['대사 4116','대사 4117','대사 4118','대사 3102'],
 's1-03':['대사 4119','대사 4120','대사 4121','대사 4122'],
 's1-04':['대사 4123','대사 4124','대사 4125','대사 4126'],
 's1-05':['대사 4127','대사 4128','대사 4129','대사 4130'],
 's1-06':['대사 4131','대사 4106','대사 4132','동의'],
 's1-07':['대사 4133','대사 4134','대사 4135','대사 4136'],
 's1-08':['대사 4137','대사 4138','대사 4139','대사 4140'],
 's2-01':['대사 4141','대사 4142','대사 4143','대사 4144'],
 's2-02':['대사 4145','대사 4146','대사 4147','대사 4148'],
 's2-03':['대사 3822','대사 4149','대사 4150','대사 4151'],
 's2-04':['대사 4152','대사 4153','대사 4154','대사 4155'],
 's2-05':['대사 4156','대사 4157','대사 3102','대사 4158'],
 's2-06':['대사 4159','대사 4160','대사 4161','대사 4162'],
 's2-07':['대사 4163','대사 4164','대사 4165','대사 4166'],
 's2-08':['대사 4167','대사 4168','대사 4169','동의'],
 's2-09':['대사 4170','대사 4171','대사 4172','대사 4173'],
 's2-10':['대사 4174','대사 4175','대사 4176','대사 4177'],
 's2-11':['대사 4178','대사 4179','대사 4180','대사 4181'],
 's2-12':['대사 4182','대사 4183','대사 4184','대사 4185'],
 's2-13':['대사 4151','대사 4186','대사 4187','대사 4188'],
 's3-01':['대사 4189','대사 4190','대사 4191','대사 4192'],
 's3-02':['대사 4193','대사 4194','대사 4195','대사 4196'],
 's3-03':['대사 4197','대사 4198','대사 4199','대사 4200'],
 's3-04':['대사 4201','대사 4202','대사 3718','대사 4203'],
 's3-05':['대사 4204','대사 4205','대사 4206','대사 4207'],
 's3-06':['대사 4208','대사 4209','대사 4210','대사 4157'],
 's3-07':['대사 4211','대사 4212','대사 4213','대사 1572'],
 's3-08':['대사 4214','대사 4215','대사 4216','대사 4129'],
 's3-09':['대사 4217','대사 4218','대사 4219','대사 4220'],
 's3-10':['대사 4221','대사 4222','대사 2380','대사 4223'],
 's3-11':['대사 4224','대사 4225','대사 4226','대사 4227'],
 's3-12':['대사 4228','대사 4229','대사 4230','대사 4231'],
 'd2-x1':['대사 4232','대사 4233','대사 4234','대사 4235'],
 'd2-x2':['대사 4236','대사 4237','대사 4238','대사 3102'],
 'd3-x1':['대사 4239','대사 4240','대사 4241','대사 4242'],
 'd4-x1':['대사 4243','대사 4244','대사 4245','대사 4246'],
 'd4-x2':['대사 4247','대사 4248','대사 4249','대사 4250'],
 'd4-x3':['대사 4251','대사 4252','대사 4253','동의'],
 'd4-x4':['대사 4254','대사 4255','대사 4256','대사 4257'],
 'pv-ig1':['대사 4258','대사 4259','대사 4260','대사 4261'],
 'pv-ig2':['대사 4262','대사 4263','대사 4264','대사 4265'],
 'pv-ig3':['대사 4266','대사 4267','대사 4268','대사 1198'],
 'pv-ig4':['대사 4269','대사 4270','대사 4271','대사 4219'],
 'pv-ig5':['대사 3092','대사 4106','대사 4272','대사 4235'],
 'pv-ig6':['대사 4273','대사 4274','대사 4275','대사 4276'],
 sp0:['대사 4277','저는 hey hey','대사 4278'],sp1:['대사 4279','대사 4280'],
 sp2:['대사 4281','대사 4282'],sp3:['대사 4283','대사 4284','대사 4285'],
 sp4:['대사 4286','대사 4287','대사 4288'],sp5:['대사 4289','대사 4290','대사 4291'],sp6:['대사 4292','대사 4293','대사 4294']};
const REPLY_RULES=[
 [/신유가 누구|누구예요|누군데/,['대사 4295','대사 4296','대사 4297','대사 4298']],
 [/사생팬이 뭐|사생이 뭐/,['대사 4299','대사 4300','대사 4301']],
 [/리더래요|그룹$|부른 그룹/,['대사 4302','대사 4303','대사 4304']],
 [/비공|비계|잠갔|잠금/,['대사 4258','대사 4305','대사 4306','대사 1769']],
 [/일상계|캡처|신상|DM|디엠|신고|퍼나르|털/,['대사 4307','대사 4168','대사 4308','대사 4309']],
 [/정정|사과|철회|해명/,['대사 4310','대사 4311','대사 4312','대사 4313']],
 [/사생|입장문|공지|소속사|회사가|회사는|회사 입장|회사 대응|회사도/,['대사 4314','대사 4315','대사 4227','대사 4316','대사 4317']],
 [/열애|여친|제보|합성|뒷모습|원본|그 사진|저 사진|사진 퍼|사진 한 장|사진만/,['대사 4229','대사 4318','대사 4319','대사 4320']],
 [/괜찮을까|걱정된|걱정돼|상처받|속상/,['대사 4321','대사 4322','대사 4323','대사 4324']],
 [/기사|기자|뉴스|트렌드|실검/,['대사 4325','대사 4213','대사 4326','대사 4327']],
 [/뮤트|관심 없|패스|평화/,['대사 4328','대사 4329','대사 4330']],
 [/위버스|라이브|자컨|브이로그/,['대사 4331','대사 4332','대사 4333','대사 4334']],
 [/포카|교환|앨범깡|굿즈|재입고/,['대사 4335','대사 4336','대사 4337','대사 4338']],
 [/티켓팅|서버|팬싸|콘서트|팬미팅|사녹/,['대사 4053','대사 4339','대사 4340','대사 4341']],
 [/직캠|무대|음방|의상|안무|1위|고음|라이브 들을/,['대사 4342','대사 4343','대사 4344','대사 4345']],
 [/댓글창|난리|시끄|팬덤 분위기|타임라인/,['대사 4346','대사 4347','대사 4348','대사 4349']],
 [/(신유|멤버|투어스).*(못 |말 |없|힘들|괜찮|기다|언제|왜)/,['대사 4350','대사 4136','대사 4150','대사 4351']],
 [/와이파이|비번|콘센트/,['대사 4352','대사 4353','대사 4354']],
 [/신유|도훈|영재|투어스|tws/i,['대사 4355','대사 3827','대사 4356','대사 4357']],
 [/노래|플리|이어폰|플레이리스트|들음|듣게/,['대사 4358','대사 4359','대사 4360','대사 4361']],
 [/고양이|강아지/,['대사 4362','대사 4363','대사 4364']],
 [/고장|느려|망함|안 됨/,['대사 4365','대사 4366','대사 4367']],
 [/빵빵|운전|주차|연수/,['대사 4368','대사 4369','대사 4370']],
 [/주말에 뭐|뭐 하지|집에만/,['대사 4371','대사 4372','대사 4373']],
 [/출근|퇴근|회사 앞|야근|회의|월요일|주말/,['대사 4374','대사 4375','대사 3821','대사 4376']],
 [/점심|저녁|먹|배고|라면|치킨|떡볶이|엽떡|국밥|김밥|돈가스|마라탕|디저트|빵집|소금빵|붕어빵|호빵|귤|커피 세|커피가|아메리카노|디카페인|핫초코|토스트|팥|슈크림|시킴|끓였/,['대사 3815','대사 3816','대사 4377','대사 3817','대사 4378']],
 [/날씨|비 |비가|비 온|눈 온|눈이|첫눈|하늘|노을|무지개|추워|더워|바람|미세먼지|우산|빗소리|천둥/,['대사 4379','대사 4380','대사 3833','대사 4381']],
 [/졸|잠|새벽|알람|자야|늦잠|피곤/,['대사 4382','대사 4383','대사 4384','대사 4385']],
 [/과제|시험|발표|교수|조별|도서관|수능|휴강/,['대사 4386','대사 4387','대사 4388','대사 4389']],
 [/드라마|넷플|영화|유튜브|결말|스포/,['대사 4390','대사 4391','대사 4392','대사 4393']],
 [/택배|다이소|카드값|통장|택시비|지갑/,['대사 4394','대사 4395','대사 4396']],
 [/운동|헬스|산책|걸음|계단/,['대사 4397','대사 4398','대사 4399']],
 [/여행|제주|휴가|항공권/,['대사 4400','대사 4025','대사 4401']],
 [/결혼식|축가|부케|생일/,['대사 4402','대사 4403','대사 4404']]];
const REPLY_SHORT=['ㅋㅋㅋㅋ','ㅇㅈ','저도','대사 4405','ㄹㅇ'];
window.xReplyPool=function(p){if(!p)return null;if(STORY_REP[p.id])return STORY_REP[p.id];const t=String(p.text||'');
 const hits=REPLY_RULES.filter(([re])=>re.test(t)).slice(0,2).flatMap(([,pool])=>pool);if(hits.length)return [...new Set(hits)];if(t.replace(/\s/g,'').length<=8)return REPLY_SHORT;return (p.daily||!p.stage&&!String(p.id).startsWith('xl'))||p.band==='d'?['ㅋㅋㅋ 공감','ㅇㅈ','대사 3038','ㅋㅋㅋㅋ']:null;};


{const baseBuild=stBuildPhotos;stBuildPhotos=function(){  const kept=photoData.filter(p=>p&&!/^(PHOTO-|daily-)/.test(p.id)&&!shots.some(x=>x.id===p.id)&&!!MEDIA.photos?.[p.id]);const out=baseBuild.apply(this,arguments);kept.slice().reverse().forEach(p=>{if(photoData.some(x=>x.id===p.id))return;if(p.offset!==undefined&&!/^capture/.test(p.id)){const at=photoData.findIndex(x=>x.offset!==undefined&&x.offset<p.offset);at<0?photoData.push(p):photoData.splice(at,0,p);}else photoData.unshift(p);});shots.slice().reverse().forEach(x=>{if(!photoData.some(p=>p.id===x.id)){MEDIA.photos[x.id]='';photoData.unshift(shotPhoto(x));}});return out;};}


{const basePhotos=photos;photos=function(){const out=basePhotos.apply(this,arguments);const grid=[...S.querySelectorAll('.detail-photo-grid')].find(g=>!g.closest('.motion-outgoing'));
 if(grid){[...grid.children].reverse().forEach(c=>grid.append(c));const sc=grid.closest('.detail-photo-library')||grid.parentElement;requestAnimationFrame(()=>{sc.scrollTop=sc.scrollHeight;});setTimeout(()=>{sc.scrollTop=sc.scrollHeight;},60);}return out;};
 extraRoutes.photos=photos;}

{const baseVault=detailPhotoVaultPage;detailPhotoVaultPage=function(){const out=baseVault.apply(this,arguments);if(detailPhotoVaultKind!=='hidden'||!detailPhotoVault)return out;const grid=[...S.querySelectorAll('.detail-photo-grid')].find(g=>!g.closest('.motion-outgoing'));
 if(grid){[...grid.children].reverse().forEach(c=>grid.append(c));const sc=grid.closest('.content')||grid.parentElement;requestAnimationFrame(()=>{sc.scrollTop=sc.scrollHeight;});setTimeout(()=>{sc.scrollTop=sc.scrollHeight;},60);}return out;};}

{const basePhoto=photo;photo=function(id){if(!photoData.some(p=>p.id===id))return photos();return basePhoto.apply(this,arguments);};}



const B_REQ_TEXT=['대사 4406','대사 4407','대사 3538','대사 4408','대사 4409','대사 4410'];
window.igReqList=function(){if(ig.acct!=='B')return floodIgRequests();if(!ig.bExposed)return [];const mins=Math.floor((Date.now()-ig.bExposed)/60000);return B_REQ_TEXT.slice(0,Math.min(B_REQ_TEXT.length,2+Math.floor(mins/3))).map((t,i)=>({h:floodHandle(i,31),t})).reverse();};
extraActions['ig-message-requests']=()=>{const list=igReqList();igOverlay(`<header><h2>메시지 요청</h2></header>${list.length?`<div class="flood-req-list">${list.map(r=>`<div class="ig-account-row flood-req">${igAvatar('unknown')}<span><strong>${esc(r.h)}</strong><small>${esc(r.t)}</small></span></div>`).join('')}</div>`:'<p class="ig-empty">메시지 요청 없음</p>'}`);};



Object.assign(extraActions,{'ig-settings':()=>igSettings(),'ig-create-photo':id=>igCreatePhoto(id),'ig-activity':()=>igActivity(),'ig-post-menu':id=>igMenu(id)});


{const s=ST();let fixed=false;for(const log of Object.values(s.log||{}))log.forEach((l,i)=>{if(l.day===undefined||l.day===null){const n=log.slice(i+1).find(x=>x.day!=null)||log.slice(0,i).reverse().find(x=>x.day!=null);l.day=n?n.day:(s.day||0);if(!l.time)l.time=n?.time||'';fixed=true;}});if(fixed)save();}


{let pagingUntil=0,lastPage=null;setInterval(()=>{const f=document.querySelector('.launcher-footer');if(!f)return;const now=Date.now();
 if(typeof launcherDragging!=='undefined'&&launcherDragging)pagingUntil=now+700;if(lastPage!==null&&typeof launcherPage!=='undefined'&&launcherPage!==lastPage)pagingUntil=now+900;if(typeof launcherPage!=='undefined')lastPage=launcherPage;
 f.classList.toggle('paging',now<pagingUntil);document.querySelectorAll('#screen .homescreen').forEach(h=>{const d=h.querySelector(':scope>.page-dots'),s=h.querySelector(':scope>.home-search');if(d&&s){const w=document.createElement('div');w.className='home-pill';s.before(w);w.append(d,s);}h.querySelector(':scope>.home-pill')?.classList.toggle('paging',now<pagingUntil);});},90);}



const DND_MOON='<svg class="dnd-moon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.2 14.6A8.5 8.5 0 0 1 9.4 3.8a8.6 8.6 0 1 0 10.8 10.8z"/></svg>';
const dndOn=()=>typeof floodDndOn==='function'?floodDndOn():!!prefs['cc-focus'];
{const ccBase2=controlCenter;controlCenter=function(...a){const out=ccBase2.apply(this,a);const on=dndOn(),tile=O.querySelector('.control-focus');
 if(tile){tile.classList.toggle('dnd-on',on);const ico=tile.querySelector('span');if(ico&&on)ico.innerHTML=DND_MOON;}
 const right=O.querySelector('.control-carrier>span:last-child');if(right){right.querySelector('.dnd-moon')?.remove();if(on)right.insertAdjacentHTML('afterbegin',DND_MOON);}return out;};}
setInterval(()=>{const sig=document.querySelector('#status .signal');if(!sig)return;const has=sig.querySelector('.dnd-moon'),on=false ;if(on&&!has)sig.insertAdjacentHTML('afterbegin',DND_MOON);else if(!on&&has)has.remove();},500);



const SUM_QUEUE=[[202,'대사 4411'],[203,'대사 4412'],[204,'대사 4413'],[205,'대사 4414'],[206,'대사 4415'],[207,'대사 4416'],[208,'대사 4417'],[209,'대사 4418'],[210,'대사 4419'],[211,'대사 4420'],[212,'대사 2085'],[213,'대사 2087']];
window.SUM_QUEUE=SUM_QUEUE;
function sumState(){const s=state;s.sumAnswers=s.sumAnswers||{};s.sumAnsweredOn=s.sumAnsweredOn||{};const today=ST().day||0;
 for(const [n] of SUM_QUEUE)if(s.sumAnswers[n]&&s.sumAnsweredOn[n]==null)s.sumAnsweredOn[n]=today;
 let arrive=0,i=0;const past=[];
 while(i<SUM_QUEUE.length-1){const n=SUM_QUEUE[i][0],on=s.sumAnsweredOn[n];if(!s.sumAnswers[n]||on==null||on>=today)break;past.push([n,arrive]);arrive=Math.max(arrive,on+1);i++;}
 return {cur:SUM_QUEUE[i],arrive,past};}
function sumSync(){const {cur,arrive}=sumState();ST_SUM_TODAY.n=cur[0];ST_SUM_TODAY.q=cur[1];ST_SUM_TODAY.arrive=arrive;}
const sumQBase=sumQuestions,sumListBase=sumList,sumAnsBase=sumAnswer,sumHomeBase=sumone;
sumone=function(...a){sumSync();return sumHomeBase.apply(this,a);};
sumQuestions=function(...a){sumSync();const r=sumQBase.apply(this,a);const {past}=sumState(),c=S.querySelector('.sum-stats b');if(c)c.textContent=(ST_SUM.length+past.length+(state.sumAnswers[ST_SUM_TODAY.n]?1:0))+'개';return r;};
sumList=function(){sumSync();const {past}=sumState();current='sum-list';const rows=[[ST_SUM_TODAY.n,ST_SUM_TODAY.q],...past.slice().reverse().map(([n])=>[n,SUM_QUEUE.find(q=>q[0]===n)[1]]),...[...ST_SUM].reverse().map(q=>[q[0],q[2]])];
 render(`<div class="app-page sum-page">${toolbar('대사 210','sum-questions',B('sum-bookmarks',icon('bookmark'),'aria-label="책갈피"'))}<div class="content">${rows.map(([n,q])=>B('sum-answer',`<span>#${String(n).padStart(2,'0')}</span><p>${esc(q)}</p>`,`class="sum-question-row" data-id="${n}"`)).join('')}</div></div>`);};
sumAnswer=function(n){n=Number(n);sumSync();const {past}=sumState(),p=past.find(x=>x[0]===n);
 if(p){const q=SUM_QUEUE.find(x=>x[0]===n);sumQuestion=n;current='sum-answer';render(`<div class="app-page sum-page">${toolbar('<span class="sum-wordmark">SumOne</span>','sum-list')}<div class="content sum-answer-content"><div class="sum-answer-heading"><p>우리의 하루 일기</p>${sumHeart(true)}</div><h2>${esc(q[1])}</h2><small>#${n}번째 질문 - ${stDatePill(p[1]).replace(/ \S+요일$/,'')}</small><div class="sum-answer-text"><strong>${esc(state.name)}</strong><p>${esc(state.sumAnswers[n]).replaceAll('\n','<br>')}</p></div><div class="sum-answer-text"><strong>신유</strong>${n===202&&window.TUS_LAB?`<p>${esc("미안해...")}</p>`:"<p class=\"sum-empty\">대사 4421</p>"}</div></div></div>`);return;}
 const r=sumAnsBase(n);if(n===ST_SUM_TODAY.n){const sm=S.querySelector('.sum-answer-content>small');if(sm)sm.textContent=`#${n}번째 질문 - ${stDatePill(ST_SUM_TODAY.arrive).replace(/ \S+요일$/,'')}`;}return r;};
{const saveBase=extraActions['sum-save-answer'];extraActions['sum-save-answer']=()=>{const n=sumQuestion;state.sumAnsweredOn=state.sumAnsweredOn||{};const had=!!state.sumAnswers?.[n];saveBase();if(state.sumAnswers?.[n]){if(!had)state.sumAnsweredOn[n]=ST().day||0;}else delete state.sumAnsweredOn[n];save();};}
Object.assign(extraActions,{'sum-questions':()=>sumQuestions(),'sum-list':()=>sumList(),'sum-answer':id=>sumAnswer(id),sumone:()=>sumone()});
extraRoutes.sumone=()=>sumone();


function focusPanel(){const on=!!prefs['cc-focus'];O.querySelectorAll('.focus-panel').forEach(e=>e.remove());const p=document.createElement('div');p.className='focus-panel';
 p.innerHTML=`${B('focus-toggle',`<span class="focus-ico">${DND_MOON}</span><span class="focus-txt"><b>방해금지 모드</b><small>${on?'켬':'대사 4422'}</small></span><i class="focus-more">•••</i>`,`class="focus-pill ${on?'on':''}"`)}<div class="focus-new">${B('focus-noop','+','class="focus-add" aria-label="새로운 집중 모드"')}<small>새로운 집중 모드</small></div>`;
 p.addEventListener('click',e=>{if(e.target===p)controlCenter();});O.append(p);}
extraActions['control-focus']=()=>focusPanel();
extraActions['focus-toggle']=()=>{prefs['cc-focus']=!prefs['cc-focus'];savePrefs();focusPanel();};
extraActions['focus-noop']=()=>{};


{const igPostKey=p=>{if(String(p.id).startsWith('local-'))return 1e9+(typeof floodPostTime==='function'?floodPostTime(p.id):0);if(typeof p.day==='number')return p.day*1440+(p.min||0);
  const d=String(p.date||''),ago=d.match(/(\d+)일 전/),md=d.match(/(\d+)월 (\d+)일/);if(ago)return ((ST().day||0)-Number(ago[1]))*1440;
  if(md){const base=stDayDate(0),dt=new Date(base.getFullYear(),Number(md[1])-1,Number(md[2]));if(dt>base)dt.setFullYear(dt.getFullYear()-1);return Math.round((dt-base)/864e5)*1440;}return 0;};
 const allBase=igAllPosts;igAllPosts=function(){return allBase().map((p,i)=>[p,i]).sort((a,b)=>igPostKey(b[0])-igPostKey(a[0])||a[1]-b[1]).map(x=>x[0]);};}


{const listCount={};
 const grab=id=>{const f=S.querySelector(`[data-a="ig-followers"][data-id="${id}"] b`),g=S.querySelector(`[data-a="ig-following"][data-id="${id}"] b`);if(f)listCount[id]={f:f.textContent,g:g?.textContent||''};};
 function followView(id,which,keep){grab(id);if(!keep)igRemember();const own=id==='me',c=listCount[id]||{f:'',g:''};

  const followingIds=own?(ig.acct==='B'?['hwan','sb']:ig.following):id==='tws'?['sy','dh','yj']:['tws','sy','dh','yj'].filter(x=>x!==id);
  const total=which==='followers'?(own?(ig.acct==='B'?window.igBFollowers():floodFollowers().ig):Infinity):followingIds.length;let shown=0;const page=60;
  const tab=(k,label)=>B('ig-follow-tab',label,`data-id="${id}:${k}" class="${which===k?'on':''}"`);
  const rowF=(h,i)=>`<div class="ig-follow-row">${igAvatar('unknown')}<span><strong>${esc(h)}</strong>${ssPick(SS_NICK,i,77)?`<small>${esc(ssPick(SS_NICK,i,77))}</small>`:''}</span>${own?B('ss-noop','맞팔로우','class="ig-fbtn blue"')+B('ss-noop',igGlyph('close'),'class="ig-fx" aria-label="삭제"'):B('ss-noop','팔로우','class="ig-fbtn blue"')}</div>`;
  const rowG=x=>{const a=igAccount(x);return `<div class="ig-follow-row">${B('ig-profile',igAvatar(x),`data-id="${x}" class="ig-follow-av"`)}<span><strong>${esc(a.handle)}${igBadge(x)}</strong><small>${esc(a.name)}</small></span>${B('ss-noop',own||ig.following.includes(x)?'팔로잉':'팔로우',`class="ig-fbtn ${own||ig.following.includes(x)?'gray':'blue'}"`)}${own?B('ss-noop',igGlyph('more'),'class="ig-fx" aria-label="옵션"'):''}</div>`;};
  igRender(`<nav class="ig-follow-tabs2">${tab('followers',`${c.f?c.f+' ':''}팔로워`)}${tab('following',`${c.g?c.g+' ':''}팔로잉`)}</nav><div class="ig-list-search">${igGlyph('search')}<input id="ig-list-query" aria-label="검색" placeholder="검색"></div><div class="content ig-main-scroll" id="ig-account-list"></div>`,
   {route:'ig-follow-list',header:`<header class="ig-toolbar ig-follow-head">${igButton('ig-back','back','뒤로','class="ig-round"')}<h1>${esc(igAccount(id).handle)}</h1>${B('ss-noop','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="14" cy="8" r="3.6"/><path d="M7.5 20c.6-3.6 3.3-5.6 6.5-5.6s5.9 2 6.5 5.6M5 7v6M2 10h6"/></svg>','class="ig-round ig-addp" aria-label="사람 찾아보기"')}</header>`});
  const box=$('#ig-account-list');
  const more=()=>{if(which==='following'){box.innerHTML=followingIds.map(rowG).join('');shown=total;return;}const n=Math.min(total,shown+page);if(own&&ig.acct==='B'&&!shown){ box.insertAdjacentHTML('beforeend',['hwan','sb'].map(rowG).join(''));shown=Math.min(total,2);if(n<=2)return;}
   const hs=own&&ig.acct==='B'&&!ST().s?.B_EXPOSED_AT?[]:ssFollowerHandles(id,n);box.insertAdjacentHTML('beforeend',hs.slice(shown).map((h,i)=>rowF(h,shown+i)).join(''));shown=n;};
  more();box.addEventListener('scroll',()=>{if(box.scrollTop+box.clientHeight>box.scrollHeight-400&&shown<total)more();});
  $('#ig-list-query').addEventListener('input',e=>{const q=e.target.value.trim();box.querySelectorAll('.ig-follow-row').forEach(r=>r.hidden=!!q&&!r.textContent.includes(q));});}
 igListAccounts=followView;
 extraActions['ig-followers']=id=>followView(id,'followers');extraActions['ig-following']=id=>followView(id,'following');
 extraActions['ig-follow-tab']=v=>{const [id,k]=v.split(':');followView(id,k,true);};}



{const REPOST_ON='<svg class="ig-repost-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5V9.5a3 3 0 0 1 3-3h11"/><path d="m15 3.5 3 3-3 3"/><path d="M20 12.5v2a3 3 0 0 1-3 3H6"/><path d="m9 20.5-3-3 3-3"/><path d="m9.2 12 2 2 3.8-3.8"/></svg>';
 const REPOST_W='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11V9.5a3 3 0 0 1 3-3h10"/><path d="m15 3.5 3 3-3 3"/><path d="M19 13v1.5a3 3 0 0 1-3 3H6"/><path d="m9 20.5-3-3 3-3"/></svg>';
 const notes=()=>state.igRepostNote||(state.igRepostNote={});let rpEnter='';
 const base=(p,k)=>p.author==='me'&&String(p.id).startsWith('local-')?0:Math.round((p.likes||0)*(k==='r'?.04:.11));
 function igDecorate(){S.querySelectorAll('.ig-post-actions').forEach(row=>{const rb=row.querySelector('[data-a="ig-repost"]');if(!rb)return;const id=rb.dataset.id,p=igPostById(id);if(!p)return;const on=ig.reposted.includes(id);
   let rc=row.querySelector('[data-ig-repost-count]');if(!rc){rb.insertAdjacentHTML('afterend',`<span data-ig-repost-count="${id}"></span>`);rc=row.querySelector('[data-ig-repost-count]');}
   const sb=row.querySelector('[data-a="ig-share"]');if(sb&&!row.querySelector('[data-ig-share-count]'))sb.insertAdjacentHTML('afterend',`<span data-ig-share-count="${id}">${base(p,'s')?igCount(base(p,'s')):''}</span>`);
   const n=base(p,'r')+(on?1:0);rc.textContent=n?igCount(n):'';
   rb.classList.toggle('reposted',on);const hb=row.querySelector('[data-a="ig-heart"]');if(hb&&!hb.querySelector('.ig-fill'))hb.insertAdjacentHTML('beforeend','<svg class="ig-fill" viewBox="0 0 24 24"><path fill="#ff3040" d="M12 21.2s-7.6-4.7-9.7-9.5C.8 8 3 4.3 6.7 4.3c2.2 0 3.7 1.2 4.5 2.5l.8 1.2.8-1.2c.8-1.3 2.3-2.5 4.5-2.5 3.7 0 5.9 3.7 4.4 7.4-2.1 4.8-9.7 9.5-9.7 9.5z"/></svg>');const vb=row.querySelector('[data-a="ig-save-post"]');if(vb&&!vb.querySelector('.ig-fill'))vb.insertAdjacentHTML('beforeend','<svg class="ig-fill" viewBox="0 0 24 24"><path fill="currentColor" d="M5.5 2.8h13v18.6L12 15.9l-6.5 5.5z"/></svg>');if(!rb.querySelector('.ig-repost-on'))rb.insertAdjacentHTML('beforeend',REPOST_ON);
   const media=S.querySelector(`.ig-post-media[data-post-id="${id}"]`);if(!media)return;let me=media.querySelector('.ig-repost-me');
   if(!on){if(me&&!me.classList.contains('out')){me.classList.add('out');setTimeout(()=>me.remove(),230);}return;}
   if(me?.classList.contains('out')){me.remove();me=null;}
   if(!me){media.insertAdjacentHTML('beforeend',`<div class="ig-repost-me${rpEnter===id?' enter':''}">${B('ig-repost-note','',`data-id="${id}" class="ig-repost-bubble"`)}<span class="ig-repost-face">${igAvatar('me')}<i>${REPOST_W}</i></span></div>`);me=media.querySelector('.ig-repost-me');}
   if(rpEnter===id)rpEnter='';const t=notes()[id];const bub=me.querySelector('.ig-repost-bubble');if(!bub)return;bub.textContent=t||'대사 4423';bub.classList.toggle('empty',!t);});
  S.querySelectorAll('.ig-post-media').forEach(el=>{if(el.dataset.popBound)return;el.dataset.popBound='1';el.addEventListener('animationend',e=>{if(e.animationName==='ig-heart-pop2')el.classList.remove('heart-pop');});});}
 const bind0=igBindPosts;igBindPosts=function(...a){const r=bind0.apply(this,a);igDecorate();return r;};
 const tog0=igToggle;igToggle=function(key,id){const r=tog0(key,id);if(key==='reposted'||key==='liked')igDecorate();return r;};
 extraActions['ig-repost']=id=>{rpEnter=ig.reposted.includes(id)?'':id;igToggle('reposted',id);};

 extraActions['ig-repost-note']=id=>{const bub=S.querySelector(`.ig-post-media[data-post-id="${id}"] .ig-repost-bubble`);if(!bub||bub.classList.contains('editing'))return;
  const ed=document.createElement('div');ed.className='ig-repost-bubble editing';ed.contentEditable='true';ed.textContent=notes()[id]||'';ed.dataset.ph='대사 4423';bub.replaceWith(ed);ed.focus();
  const sel=getSelection();sel.selectAllChildren(ed);sel.collapseToEnd();
  ['click','dblclick','pointerdown'].forEach(t=>ed.addEventListener(t,e=>e.stopPropagation()));
  ed.addEventListener('input',()=>{if(ed.textContent.length>60)ed.textContent=ed.textContent.slice(0,60);});
  let done=false;const outside=e=>{if(!ed.contains(e.target))fin();};document.addEventListener('pointerdown',outside,true);
  ed.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();fin();}});
  ed.addEventListener('blur',()=>fin());
  function fin(){if(done)return;done=true;document.removeEventListener('pointerdown',outside,true);const v=ed.textContent.trim();if(v)notes()[id]=v;else delete notes()[id];save();const box=document.createElement('div');box.innerHTML=B('ig-repost-note','',`data-id="${id}" class="ig-repost-bubble"`);const b2=box.firstChild;b2.textContent=v||'대사 4423';b2.classList.toggle('empty',!v);b2.classList.add('settle');ed.replaceWith(b2);}};
 extraActions['ig-repost-note-save']=id=>{const v=($('#ig-note-text')?.value||'').trim();if(v)notes()[id]=v;else delete notes()[id];save();closeOverlay();igDecorate();};
 setInterval(()=>{if(uiAppKey?.()==='instagram'&&S.querySelector('.ig-post-actions [data-a="ig-repost"]')&&!S.querySelector('[data-ig-repost-count]'))igDecorate();},600);}



{const myIgFollowers=()=>ig.acct==='B'?window.igBFollowers():floodFollowers().ig;
 const paintMe=()=>S.querySelectorAll('[data-a="ig-followers"][data-id="me"]>b').forEach(el=>{const t=myIgFollowers().toLocaleString('ko-KR');if(el.textContent!==t)el.textContent=t;});
 const fp0=floodFollowerPaint;floodFollowerPaint=function(...a){const r=fp0.apply(this,a);paintMe();return r;};
 const prof0=igProfile;igProfile=function(...a){const r=prof0.apply(this,a);paintMe();return r;};
 setInterval(()=>{if(ig.acct!=='B'&&flood.priv?.ig&&!!flood.priv.ig.on!==!!ig.profile.private)privSet('ig',!!ig.profile.private);},1500);}


{const pp0=igProfilePosts;igProfilePosts=function(id,section){if(section!=='repost')return pp0(id,section);if(id!=='me')return [];const all=igAllPosts();return ig.reposted.slice().reverse().map(r=>all.find(p=>p.id===r)).filter(Boolean);};
 const prof1=igProfile;igProfile=function(id='me',section,...a){const r=prof1.call(this,id,section,...a);if(igProfileSection==='repost'){const e=S.querySelector('.ig-profile-empty');if(e)e.innerHTML=`${igGlyph('repost')}<h2>리포스트</h2><p>대사 4424</p>`;

   const nt=state.igRepostNote||{};S.querySelectorAll('.ig-profile-grid>button[data-id]').forEach(t=>{const v=nt[t.dataset.id];if(v)t.insertAdjacentHTML('beforeend',`<span class="ig-rp-note">${esc(v)}</span>`);});}return r;};
 const tog1=igToggle;igToggle=function(key,id){const r=tog1(key,id);if(key==='reposted'&&current==='igprofile'&&igProfileSection==='repost'&&igProfileId==='me')igProfile('me','repost');return r;};}

{const REAL_IG={sy:'https://www.instagram.com/sxiny.u?mdxt=MTg5YmxkcmNhZW42ag%3D%3D&utm_source=qr',dh:'https://www.instagram.com/doxhu.n?psln=MTEyM3Njb3pkOWFiNA%3D%3D&utm_source=qr',yj:'https://www.instagram.com/yoxja.e?obrf=MTNsZG94MG4xc3o4YQ%3D%3D&utm_source=qr'};const sh0=extraActions['ig-share-profile'];
 extraActions['ig-share-profile']=id=>{const who=id&&['sy','dh','yj','tws','me'].includes(id)?id:igProfileId;if(REAL_IG[who]){if(!O.hidden)closeOverlay();window.open(REAL_IG[who],'_blank','noopener');return;}return sh0(id);};}

{const prof2=igProfile;igProfile=function(id='me',...a){const r=prof2.call(this,id,...a);if(id!=='me'){const row=S.querySelector('.ig-profile-buttons');if(row){row.querySelector('[data-a="ig-suggest"]')?.remove();row.classList.add('ig-two');}}return r;};}


{let ncTimer=0;
 const ncItems=()=>{if(!ST().startedAt)return [];return ST_CONV_ORDER.flatMap(c=>{const u=stUnread(c);if(!u)return [];const last=stVisible(c).filter(l=>l.who==='them').at(-1);return last?[{c,u,last}]:[];}).sort((a,b)=>(b.last.showAt||0)-(a.last.showAt||0));};
 function ncClose(){clearInterval(ncTimer);const sh=O.querySelector('.nc-sheet');if(!sh){return;}sh.style.transition='transform .26s cubic-bezier(.3,.7,.3,1)';sh.style.transform='translateY(-100%)';setTimeout(()=>{if(O.classList.contains('nc-overlay')){O.hidden=true;O.className='overlay';O.innerHTML='';}},260);}
 notificationCenter=function(){if(!deviceUnlocked)return;const d=ST().startedAt?stDayDate(ST().day):new Date();
  O.hidden=false;O.className='overlay nc-overlay';
  O.innerHTML=`<div class="nc-sheet lockscreen"><div class="lock-clock"><div class="lock-date">${d.getMonth()+1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일</div><div class="lock-time">${statusTime()}</div></div><div class="notifications">${ncItems().map(({c,u,last})=>B('notification',`<span class="notification-app-icon">${appIcon('kakao')}</span><span class="notif-body"><strong>${STORY_CONVS[c]}</strong><small>${esc(last.time)}</small><br>${esc(last.text)}${u>1?`<em class="st-more">${u-1}개의 알림 더 보기</em>`:''}</span>`,`class="notification" data-id="${c}" data-real="${last.showAt||0}"`)).join('')}</div>${B('nc-close','<i></i>','class="nc-grab" aria-label="닫기"')}</div>`;
  const sh=O.querySelector('.nc-sheet'),wp=$('#wallpaper');if(wp){const cs=getComputedStyle(wp);sh.style.backgroundImage=cs.backgroundImage;sh.style.backgroundColor=cs.backgroundColor;}clearInterval(ncTimer);ncTimer=setInterval(()=>{const t=O.querySelector('.nc-sheet .lock-time');if(t)t.textContent=statusTime();else clearInterval(ncTimer);},1000);
  let g=null;sh.addEventListener('pointerdown',e=>{g={y:e.clientY,t:performance.now()};sh.style.transition='none';});
  sh.addEventListener('pointermove',e=>{if(!g)return;const dy=Math.min(0,e.clientY-g.y);if(dy<-6)sh.style.transform=`translateY(${dy}px)`;});
  const end=e=>{if(!g)return;const dy=e.clientY-g.y,fast=dy<-30&&performance.now()-g.t<250;g=null;if(dy<-90||fast)return ncClose();sh.style.transition='transform .2s ease';sh.style.transform='';};
  sh.addEventListener('pointerup',end);sh.addEventListener('pointercancel',end);};
 extraActions['nc-close']=()=>ncClose();
 const nt0=extraActions.notification;extraActions.notification=id=>{if(deviceUnlocked&&O.classList.contains('nc-overlay')){clearInterval(ncTimer);O.hidden=true;O.className='overlay';O.innerHTML='';chat(id);return;}return nt0(id);};}


{let lastAct=null,permBusy=false;
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-a]');if(b&&!/^perm-/.test(b.dataset.a)&&b.dataset.a!=='dismiss')lastAct=[b.dataset.a,b.dataset.id,b];},true);
 const PERM={camera:['카메라','대사 4425'],location:['위치','대사 4426'],video:['대사 4427','대사 4428']};
 const req0=requireExperienceFeature;
 requireExperienceFeature=function(key){if(experienceConsent.decided&&experienceConsent[key])return true;if(!experienceConsent.decided||!PERM[key])return req0(key);
  const [name,msg]=PERM[key];sheet(`<h2>'${name}' 접근 권한 필요</h2><p id="perm-msg">${msg}</p>${B('perm-allow','허용',`class="row" data-id="${key}"`)}${B('dismiss','허용 안 함','class="cancel"')}`);return false;};
 extraActions['perm-allow']=async key=>{if(permBusy)return;permBusy=true;const act=lastAct;
  const res=key==='camera'?await requestCameraAccess():key==='location'?await requestLocationAccess():{allowed:true,status:'granted'};permBusy=false;
  if(!res.allowed){const m=$('#perm-msg');if(m)m.textContent=res.status==='denied'?'대사 4429':'대사 4430';return;}
  experienceConsent[key]=true;experienceConsent[key+'Access']=res.status;if(key==='location'&&res.coords)grantedWeatherCoords=res.coords;persistExperienceConsent();closeOverlay();
  if(act)setTimeout(()=>dispatch(act[0],act[1],act[2]),120);};}


{
if(window.TUS_STORY!==2&&typeof PHOTO_Q!=='undefined'&&typeof ssReplies==='function'){
 const HEAT2=['대사 4431','대사 4432','대사 4433','대사 4434',
  '대사 4435','대사 4436','대사 4437','대사 4438',
  '대사 4439','대사 4440','대사 4441','대사 4442','대사 4443',
  '대사 4444','대사 4445','대사 4446','대사 4447','대사 4448',
  '대사 4449','대사 4450','대사 4451','대사 4452',
  '대사 4453','대사 4454','대사 4455','대사 4456','대사 4457',
  '대사 4458','대사 4459','대사 4460',
  '대사 4461','대사 4462','대사 4463','대사 4464','대사 4465',
  '대사 4466','대사 4467','대사 4468','대사 4469','대사 4470',
  '대사 4471','대사 4472','대사 4473','대사 4474','대사 4475',
  '대사 4476','대사 4477','대사 4478','대사 4479','대사 4480'];
 const GEN_Q=['대사 4481','대사 4482','대사 4483','대사 4484','대사 4485',
  '대사 4486','대사 4487','대사 4488','대사 4489','대사 4490',
  '대사 4491','대사 4492','대사 4493','대사 4494','대사 4495',
  '대사 4496','대사 4497','대사 4498','대사 4499','대사 4500',
  '대사 4501','대사 4502','대사 4503','대사 4504','대사 4505',
  '대사 4506','대사 4507','대사 4508','대사 4509','대사 4510',
  '대사 4511','대사 4512','대사 4513','대사 4514','대사 4515',
  '대사 4516','대사 4517','대사 4518','대사 4519','대사 4520'];
 const MORE={
  'PHOTO-007':['대사 4521','대사 4522','대사 4523','대사 4524'],
  'PHOTO-001':['대사 4525','대사 4526','대사 4527','대사 4528'],
  'PHOTO-002':['대사 4529','대사 4530','대사 4531','대사 4532'],
  'PHOTO-003':['대사 4533','대사 4534','대사 4535','대사 4536'],
  'PHOTO-004':['대사 4537','대사 4538','대사 4539','대사 4540'],
  'PHOTO-005':['대사 4541','대사 4542','대사 4543','대사 4544'],
  'PHOTO-006':['대사 4545','대사 4546','대사 4547','대사 4548'],
  'PHOTO-009':['대사 4549','대사 4550','대사 4551','대사 4552'],
  'daily-01':['대사 4553','대사 4554','대사 4555'],
  'daily-02':['대사 4556','대사 4557','대사 4558'],
  'daily-03':['대사 4559','대사 4560','대사 4561'],
  'daily-04':['대사 4562','대사 4563','대사 4564'],
  'daily-05':['대사 4565','대사 4566','대사 4567'],
  'daily-06':['대사 4568','대사 4569','대사 4570'],
  'daily-07':['대사 4571','대사 4572','대사 4573'],
  'daily-08':['대사 4574','대사 4575','대사 4576'],
  'daily-09':['대사 4577','대사 4578','대사 4579']};
 for(const [k,v] of Object.entries(MORE))if(PHOTO_Q[k])PHOTO_Q[k].push(...v.filter(t=>!PHOTO_Q[k].includes(t)));
 const live=()=>xStage()>=3&&!privOn('x');

 const r0=ssReplies;ssReplies=function(p){const m=p&&p.by==='me'&&xs.mine.find(x=>x.id===p.id);if(!m||!live())return r0.apply(this,arguments);
  const text=String(m.text||''),age=(Date.now()-(Number(String(p.id).replace(/\D/g,''))||Date.now()))/1000,seed=seedOf(p.id),n=Math.min(40,2+Math.floor(age/20));
  const ph=PHOTO_Q[m.photo]||[],topic=ME_TOPIC.filter(([re])=>re.test(text)).flatMap(t=>t[2]);
  const list=[...pickUnique(ph,Math.min(4,ph.length),seedOf('r'+p.id)),...pickUnique(topic,topic.length,seed),...pickUnique([...ME_HEAT,...HEAT2].filter(t=>privLineOk(t,false)),99,seed^0x5bd1)];
  const seen=new Set(),out=[];for(const t of list){if(seen.has(t))continue;seen.add(t);out.push(t);if(out.length>=n)break;}
  return out.map((t,i)=>({h:floodHandle(i+(seed%97),51),text:t,ago:tmAgo(i*2)}));};

 const q0=ssScheduleQuotes;ssScheduleQuotes=function(m,kind){const r=q0.apply(this,arguments);if(!m||!live())return r;
  xs.quotes=xs.quotes||[];const seed=seedOf('g'+m.id),now=stAbs(),have=xs.quotes.filter(q=>q.mine===m.id).map(q=>q.text);
  pickUnique(GEN_Q.filter(t=>!have.includes(t)),6+seed%5,seed).forEach((t,i)=>{const id='qg'+m.id+'-'+i;if(xs.quotes.some(q=>q.id===id))return;
   xs.quotes.push({id,mine:m.id,by:'ss'+((i*11+seed)%SS_NAMES.length),text:t,at:now+1.5+i*1.8+((seed>>i)&3),stats:[((seed>>i)&31)+3,((seed>>(i+2))&255)+12,((seed>>(i+4))&1023)+30,'0'],views:20000+((seed>>i)&0xffff)});});
  xSave();return r;};

 const pub0=extraActions['x-publish'];extraActions['x-publish']=(...a)=>{const mode=O.dataset.xMode,before=xs.mine[0]?.id;const r=pub0(...a);
  try{const m=xs.mine[0];if(mode==='post'&&m&&m.id!==before&&!(xs.quotes||[]).some(q=>q.mine===m.id))ssScheduleQuotes(m,'plain');}catch(e){}return r;};
}

if(typeof xStats==='function'){const st0=xStats;xStats=function(p){const r=st0.apply(this,arguments);
 try{if(p&&p.by==='me'&&xs.mine.some(m=>m.id===p.id)){const rows=(ssReplies(p)||[]).length+(xs.replies[p.id]||[]).length,now=stAbs(),qn=(xs.quotes||[]).filter(q=>q.mine===p.id&&q.at<=now).length;
  return {...r,reply:Math.max(r.reply,rows),repost:Math.max(r.repost,qn+(xs.reposts.includes(p.id)?1:0))};}}catch(e){}return r;};}
}
})();


{const nc0=notificationCenter;notificationCenter=function(){const r=nc0.apply(this,arguments);const sh=O.querySelector('.nc-sheet');if(sh&&!sh.querySelector('.lock-controls')){
  sh.insertAdjacentHTML('beforeend',`<div class="lock-controls nc-controls">${B('flash',`<i class="system-glyph" style="--system-glyph:url(assets/ui/system/flashlight.webp)" aria-hidden="true"></i>`,'class="round-control" aria-label="손전등"')}${B('nc-camera',`<i class="system-glyph" style="--system-glyph:url(assets/ui/system/camera.webp)" aria-hidden="true"></i>`,'class="round-control" aria-label="카메라"')}</div>`);}return r;};
 extraActions['nc-camera']=()=>{extraActions['nc-close']?.();setTimeout(()=>{if(typeof camera==='function')camera();},280);};}


(()=>{if(typeof screen==='undefined'||typeof matchMedia!=='function'||typeof addEventListener!=='function')return;const root=document.documentElement;
 const angle=()=>{const a=typeof window.orientation==='number'?window.orientation:(screen.orientation?.angle??0);return ((a%360)+360)%360;};

 const ytPlaying=()=>{const v=document.querySelector('#screen .yt-player video');return !!(v&&!v.paused&&!v.ended)||!!document.querySelector('#screen .nf-player.nf-real');};


 const hasAngle=typeof window.orientation==='number'||!!screen.orientation;
 const typing=()=>{const e=document.activeElement;return !!e&&(/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||e.isContentEditable);};
 let lastSide=false;
 function apply(){const a=angle(),phone=Math.min(screen.width||innerWidth,screen.height||innerHeight)<=500&&matchMedia('(pointer:coarse)').matches;
  let side=phone&&(hasAngle?a%180!==0:innerWidth>innerHeight);if(!hasAngle&&typing())side=lastSide;lastSide=side;
  const yt=side&&ytPlaying();root.classList.toggle('yt-land',yt);root.classList.toggle('rot-ccw',side&&!yt&&a!==270);root.classList.toggle('rot-cw',side&&!yt&&a===270);}
 addEventListener('orientationchange',()=>setTimeout(apply,60));addEventListener('resize',apply);document.addEventListener('play',apply,true);document.addEventListener('pause',apply,true);apply();})();


(()=>{const ST_=()=>typeof ST==='function'?ST():null;
 const fb0=floodBanner;floodBanner=function(app,title,text,kind){const r=fb0.apply(this,arguments);const s=ST_();if(s?.startedAt&&(app==='weverse'||app==='x')){(s.appNotifs=s.appNotifs||[]).push({app,title:String(title||''),text:String(text||''),real:Date.now(),time:typeof stLabel==='function'&&stMinutes()!=null?stLabel(stMinutes()):''});if(s.appNotifs.length>12)s.appNotifs.shift();save();}return r;};
 const sa0=showApp;showApp=function(id){const s=ST_();if(s&&(id==='weverse'||id==='x')){(s.appSeen=s.appSeen||{})[id]=Date.now();save();}return sa0.apply(this,arguments);};
 const cards=()=>{const s=ST_();if(!s?.appNotifs)return [];const seen=s.appSeen||{},by={};for(const n of s.appNotifs)if(n.real>(seen[n.app]||0))(by[n.app]=by[n.app]||[]).push(n);
  return Object.entries(by).map(([app,l])=>({app,last:l.at(-1),u:l.length})).sort((a,b)=>b.last.real-a.last.real);};
 const html=()=>cards().map(({app,last,u})=>B('st-app-notif',`<span class="notification-app-icon">${appIcon(app)}</span><span class="notif-body"><strong>${esc(last.title)}</strong><small>${esc(last.time)}</small><br>${esc(last.text)}${u>1?`<em class="st-more">${u-1}개의 알림 더 보기</em>`:''}</span>`,`class="notification" data-id="${app}" data-real="${last.real}"`)).join('');
 const merge=list=>{if(!list)return;list.querySelectorAll('[data-a="st-app-notif"]').forEach(n=>n.remove());const extra=html();if(!extra)return;list.insertAdjacentHTML('afterbegin',extra);};
 const nc0=notificationCenter;notificationCenter=function(){const r=nc0.apply(this,arguments);const list=O.querySelector('.nc-sheet .notifications');if(list){merge(list); [...list.querySelectorAll('.notification')].sort((a,b)=>(Number(b.dataset.real)||0)-(Number(a.dataset.real)||0)).forEach((n,i)=>{if(i>2)n.remove();else list.append(n);});}return r;};
 const lp0=stLockPaint;stLockPaint=function(){const r=lp0.apply(this,arguments);if(current==='lock')merge(S.querySelector('.notifications'));return r;};
 extraActions['st-app-notif']=app=>{extraActions['nc-close']?.();setTimeout(()=>showApp(app),deviceUnlocked?250:0);};})();

(()=>{let last='',raf=0;new MutationObserver(()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const ch=S.querySelector('.st-choices'),sc=S.querySelector('#chat-scroll');if(!ch||!sc)return;const sig=ch.textContent+'|'+ch.offsetHeight+'|'+sc.scrollHeight;if(sig===last)return;last=sig;if(ch.childElementCount)sc.scrollTop=sc.scrollHeight;});}).observe(S,{childList:true,subtree:true});})();


(()=>{const B_DM_PRIVATE=['대사 4580','대사 4581','대사 4582','대사 4583','대사 4584','대사 4585','대사 4586','대사 4587'];
 const since=()=>{const s=typeof ST==='function'?ST():null;if(!s?.startedAt||(s.day||0)<2||typeof stAbs!=='function')return -1;return stAbs()-(2*1440+10*60+50);};
 const done=()=>ig.bReqDone||(ig.bReqDone={});
 const bFollow=()=>{const m=since();if(m<0)return [];const n=Math.min(160,3+Math.floor(m*1.6));const d=done();return Array.from({length:n},(_,i)=>n-1-i).filter(i=>!d[i]);};
 const il0=window.igReqList;window.igReqList=function(){if(ig.acct!=='B'||ig.bExposed)return il0();const m=since();if(m<0)return [];return B_DM_PRIVATE.slice(0,Math.min(B_DM_PRIVATE.length,2+Math.floor(m/4))).map((t,i)=>({h:floodHandle(i,57),t})).reverse();};
 const act0=igActivity;igActivity=function(){const r=act0.apply(this,arguments);if(ig.acct!=='B')return r;const list=bFollow();if(!list.length)return r;S.querySelector('.ig-main-scroll')?.insertAdjacentHTML('afterbegin',B('b-reqs',`${igAvatar('unknown')}<span><b>팔로우 요청</b><small>${esc(floodHandle(list[0],61))}님${list.length>1?` 외 ${(list.length-1).toLocaleString('ko-KR')}명`:''}</small></span><i class="priv-dot"></i>`,'class="ig-account-row priv-entry"'));return r;};
 extraActions['ig-activity']=igActivity;
 const page=()=>{const list=bFollow();igRender(`<div class="content ig-main-scroll igr-page"><div class="igr-list">${list.length?list.map(i=>`<div class="igr-row" data-row="b-${i}">${igAvatar('unknown')}<span class="igr-who"><b>${esc(floodHandle(i,61))}</b><small>${esc(floodHandle(i,63))}</small></span>${B('b-req-do','확인',`data-id="${i}:1" class="igr-btn blue"`)}${B('b-req-do','삭제',`data-id="${i}:0" class="igr-btn grey"`)}</div>`).join(''):'<p class="igr-empty">팔로우 요청 없음</p>'}</div></div>`,
   {route:'ig-requests',tab:'activity',dock:false,header:`<header class="igr-head">${B('igr-back','<i class="igr-chev"></i>','aria-label="뒤로" class="igr-circle"')}<h1>팔로우 요청</h1>${B('ig-noop','관리','class="igr-manage"')}</header>`});};
 extraActions['b-reqs']=()=>{igRemember?.();page();};
 extraActions['b-req-do']=v=>{const [i]=v.split(':');done()[i]=1;if(typeof saveIG==='function')saveIG();S.querySelector(`[data-row="b-${i}"]`)?.remove();};})();


(()=>{if(typeof fetch!=='function'||typeof addEventListener!=='function')return;let sent=0;const seen=new Set();

 const bundle=()=>{try{return typeof TUS_BUILD_ID!=='undefined'?String(TUS_BUILD_ID):window.S3_BUILD||'dev';}catch(e){return '';}};
 const summary=()=>{const s=typeof ST==='function'?ST():null;if(!s)return {};const conv=typeof ST_CONV_ORDER!=='undefined'?[...ST_CONV_ORDER,'agency']:[];
  return {day:s.day,clock:typeof stMinutes==='function'&&stMinutes()!=null?Math.round(stMinutes()):null,stage:typeof state!=='undefined'?state.storyStage:null,
   fired:Object.entries(s.fired||{}).sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]),pending:Object.fromEntries(conv.map(c=>[c,typeof stPendingNode==='function'?stPendingNode(c):null]).filter(x=>x[1])),
   wait:Object.keys(s.clockWait||{}),gates:[!!s.s?.IG_PROFILE_SEEN,!!s.s?.B_UNLOCKED,!!s.s?.B_VISITED],suggested:Object.fromEntries(Object.entries(s.suggested||{}).filter(x=>x[0].startsWith('gate:')).map(([k,v])=>[k,v.n])),next:(s.next||[]).map(x=>x.node),ending:s.ending||s.endingId||null,dayDone:!!s.dayDoneAt,overnight:!!s.overnight,app:typeof current!=='undefined'?current:''};};
 const send=(kind,extra)=>{if(sent>=5)return;sent++;try{fetch('/api/report',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,bundle:bundle(),lang:typeof I18N==='undefined'?'':I18N.locale,...extra,state:window.S3Engine?window.S3Engine.at?.()||{}:summary()}).slice(0,3800)}).catch(()=>{});}catch(e){}};


 const NOISE=/^Script error\.?$|ethereum|webkit\.messageHandlers|__firefox__|Java object is gone|ResizeObserver loop|EmptyRanges|Can't find variable: CONFIG|response\.result|Failed to start the audio device|^Na$/;

 const where=err=>String(err?.stack||'').split('\n').map(x=>x.trim()).filter(x=>x&&!/^\w*Error\b/.test(x)).slice(0,4).map(x=>x.replace(/^at\s+/,'').replace(/https?:\/\/[^)\s]*\//g,'')).join(' < ').slice(0,400);
 addEventListener('error',e=>{const m=String(e.message||'').slice(0,200);if(!m||NOISE.test(m)||seen.has(m))return;seen.add(m);send('error',{msg:m,src:String(e.filename||'').split('/').pop(),line:e.lineno,col:e.colno,stack:where(e.error)});});
 addEventListener('unhandledrejection',e=>{const m=String(e.reason?.message||e.reason||'').slice(0,200);if(!m||NOISE.test(m)||seen.has(m))return;seen.add(m);send('rejection',{msg:m,stack:where(e.reason)});});


 addEventListener('error',e=>{const img=e.target;if(!(img instanceof HTMLImageElement))return;const src=img.getAttribute('src')||'';
  if(!/^(?:\.?\/?)(?:[\w-]+\/)?(?:assets|a)\//.test(src)&&!/\/a\/[\w.-]+$/.test(src)||src.startsWith('data:')||src.startsWith('blob:'))return;


  const n=+(img.dataset.retry||0);
  if(n<3){img.dataset.retry=String(n+1);const base=src.replace(/[?&]r=\w+$/,''),u=base+(base.includes('?')?'&':'?')+'r='+Date.now().toString(36);
   img.addEventListener('load',()=>{if(!seen.has('imgok:'+base)){seen.add('imgok:'+base);send('img',{msg:'ok after retry',tries:+img.dataset.retry,img:base.slice(0,160),ua:navigator.userAgent.slice(0,180)});}},{once:true});
   setTimeout(()=>{if(img.getAttribute('src')===src)img.setAttribute('src',u);},[0,1500,4000][n]);return;}
  const key='img:'+src.replace(/[?&]r=\w+$/,'');if(seen.has(key))return;seen.add(key);
  send('img',{msg:'failed',img:src.slice(0,160),ua:navigator.userAgent.slice(0,180),online:navigator.onLine,w:img.getBoundingClientRect().width|0});},true);
 let lastSig='',since=Date.now();setInterval(()=>{const s=typeof ST==='function'?ST():null;if(!s?.startedAt||s.overnight||document.hidden)return;
  const lastMsg=Math.max(0,...Object.values(s.log||{}).flatMap(l=>l.map(x=>x.showAt||0)));const sig=[s.day,Object.keys(s.fired||{}).length,lastMsg,s.ending,s.titleShown].join('|');
  if(sig!==lastSig){lastSig=sig;since=Date.now();return;}if(s.ending&&s.titleShown)return;
  const sm=summary();if(Object.keys(sm.pending||{}).length&&!s.ending)return;
  if(Date.now()-since>6*60*1000&&!seen.has('stall:'+sig)){seen.add('stall:'+sig);send('stall',{idleMin:Math.round((Date.now()-since)/60000)});}},30000);

 let at3='',idle3=0;setInterval(()=>{const a=window.S3Engine?.at?.();if(!a||a.ask||document.querySelector('#s3-cal')){at3='';return;}if(document.hidden)return;
  const sig=[a.mode,a.ch,a.i].join('|');if(sig!==at3){at3=sig;idle3=0;return;}if(++idle3>=12&&!seen.has('stall3:'+sig)){seen.add('stall3:'+sig);send('stall',{idleMin:6});}},30000);})();


(()=>{const SUGGEST_ICON='<span class="app-icon native-image st-suggest-icon" data-app-id="suggest"><svg viewBox="0 0 60 60" aria-hidden="true"><defs><radialGradient id="sgA" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ff9ad5"/><stop offset=".45" stop-color="#8f6bff"/><stop offset="1" stop-color="#2fb7ff"/></radialGradient></defs><rect width="60" height="60" rx="13" fill="#111"/><circle cx="30" cy="30" r="17" fill="url(#sgA)"/><circle cx="30" cy="30" r="17" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"/><path d="M22 31c3-6 6 6 9 0s5 4 7-1" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg></span>';
 const ai0=appIcon;appIcon=function(id){return id==='suggest'?SUGGEST_ICON:ai0.apply(this,arguments);};
 const text=c=>c==='agency'?'대사 4588':`${STORY_CONVS[c]||''}에게 답장하기`;
 const open=c=>{if(c==='agency'){showApp('messages');return;}if(typeof extraActions.notification==='function')extraActions.notification(c);};
 const viewing=c=>c==='agency'?(current==='sms'||!!S.querySelector('.sms2-page')):current==='chat'&&typeof person!=='undefined'&&person===c;
 setInterval(()=>{const s=typeof ST==='function'?ST():null;if(!s?.startedAt||s.ending||s.overnight||typeof stPendingNode!=='function')return;const req=STORY_DAYS?.[s.day]?.req||[];
  for(const c of [...ST_CONV_ORDER,'agency']){const id=stPendingNode(c);if(!id||STORY_NODES[id]?.small)continue;const need=req.includes(id)||!req.length;if(!need)continue;
   const lines=(s.log[c]||[]).filter(l=>l.node===id&&l.who==='them');const arrived=Math.max(0,...lines.map(l=>l.showAt||0));if(!arrived)continue;
   const sg=(s.suggested=s.suggested||{})[id]||{n:0,at:0};const due=sg.n===0?arrived+15000:sg.at+15000; if(sg.n>=3||Date.now()<due||viewing(c))continue;
   s.suggested[id]={n:sg.n+1,at:Date.now()};(s.appNotifs=s.appNotifs||[]).push({app:'suggest',title:'제안',text:text(c),conv:c,node:id,real:Date.now(),time:typeof stLabel==='function'&&stMinutes()!=null?stLabel(stMinutes()):''});if(s.appNotifs.length>12)s.appNotifs.shift();save();
   if(typeof floodBanner==='function'){floodBanner('suggest','제안',text(c));const b=document.getElementById('flood-banner');if(b){b.dataset.conv=c;delete b.dataset.gate;}}break;}},15000);

 document.addEventListener('click',e=>{const b=e.target.closest?.('#flood-banner');if(!b||b.dataset.app!=='suggest')return;e.stopImmediatePropagation();e.preventDefault();b.classList.remove('in');const c=b.dataset.conv,g=b.dataset.gate;if(g){if(!deviceUnlocked){pendingApp='instagram';passcode();setTimeout(()=>window.stGateOpen?.(g),900);}else window.stGateOpen?.(g);return;}if(!deviceUnlocked){pendingApp=c==='agency'?'messages':'chat:'+c;passcode();}else open(c);},true);

 const n0=extraActions['st-app-notif'];extraActions['st-app-notif']=app=>{if(app!=='suggest')return n0(app);const s=ST(),last=(s.appNotifs||[]).filter(n=>n.app==='suggest').at(-1);(s.appSeen=s.appSeen||{}).suggest=Date.now();save();extraActions['nc-close']?.();if(last)setTimeout(()=>last.gate?window.stGateOpen?.(last.gate):open(last.conv),deviceUnlocked?250:0);};
 setInterval(()=>{const s=typeof ST==='function'?ST():null;if(!s?.appNotifs)return;const live=s.appNotifs.filter(n=>n.app==='suggest'&&(n.gate?!s.s?.[n.gate]:!s.nodes?.[n.node]?.answeredAt)&&n.real>(s.appSeen?.suggest||0));if(!live.length&&s.appNotifs.some(n=>n.app==='suggest'&&n.real>(s.appSeen?.suggest||0))){(s.appSeen=s.appSeen||{}).suggest=Date.now();save();}},5000);})();


(()=>{if(typeof fetch!=='function'||typeof localStorage==='undefined'||typeof document==='undefined')return;

 if(typeof navigator!=='undefined'&&navigator.webdriver)return;const excluded=()=>window.tusErased||/(?:^|; )tus-nostat=1/.test(String(document.cookie||''));
 const started=()=>{try{return !!ST().startedAt;}catch(e){return false;}};
 const endings=()=>{try{return JSON.parse(localStorage.getItem('tus-endings')||'[]');}catch(e){return [];}};
 let lastE=null,asking=false;const post=b=>{try{return fetch('/api/beat',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(r=>r.json().then(j=>({ok:r.ok,status:r.status,j}))).catch(()=>null);}catch(e){return Promise.resolve(null);}};

 const hid08=()=>{try{return window.S2_HID08?.()||[];}catch(e){return [];}};const mark=()=>endings().join(',')+'|'+started()+'|'+hid08().join(',');

 const send=async(played=0)=>{if(excluded())return false;let id='',sig='';try{id=localStorage.getItem('tus-pid')||'';sig=localStorage.getItem('tus-psig')||'';}catch(e){return false;}
  if(!id){if(asking)return false;asking=true;const r=await post({new:true});asking=false;if(!r?.j?.id)return false;id=r.j.id;sig=r.j.sig;try{localStorage.setItem('tus-pid',id);localStorage.setItem('tus-psig',sig);}catch(e){return false;}}
  const e=endings(),st=started(),now=mark();const r=await post({id,sig,endings:e,started:st,played,story:window.TUS_STORY===2?2:1,...(window.TUS_STORY===2&&hid08().length?{hid08:hid08()}:{})});if(r?.j?.sig){try{localStorage.setItem('tus-psig',r.j.sig);}catch(e){}}if(r?.status===401&&r.j?.error==='bad_sig'){try{localStorage.removeItem('tus-pid');localStorage.removeItem('tus-psig');}catch(e){}}
  if(!r?.ok)return false;lastE=now;return true;};
 let shownAt=document.visibilityState==='visible'?Date.now():0,shown=0,fails=0,retryAt=0;
 const flush=()=>{if(shownAt){shown+=Date.now()-shownAt;shownAt=0;}const m=Math.round(shown/60000);if(m>0){shown=0;send(m).catch(()=>{});}};
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(!shownAt)shownAt=Date.now();}else flush();});
 window.addEventListener?.('pagehide',flush);

 setTimeout(()=>{setInterval(async()=>{if(document.visibilityState!=='visible'||mark()===lastE||fails>=4||Date.now()<retryAt)return;const ok=await send().catch(()=>false);if(ok)fails=0;else{fails++;retryAt=Date.now()+65000;}},5000);},1000);})();



(()=>{const GATES={IG_PROFILE_SEEN:{text:'대사 4589'},B_VISITED:{text:'대사 4590'}};
 window.stGateOpen=g=>{extraActions['nc-close']?.();setTimeout(()=>{showApp('instagram');setTimeout(()=>{if(g==='B_VISITED'&&ST().s.B_UNLOCKED){ig.acct='B';if(typeof saveIG==='function')saveIG();}igProfile('me');},350);},deviceUnlocked?200:0);};
 setInterval(()=>{const st=typeof ST==='function'?ST():null;if(!st?.startedAt||st.ending||st.overnight||st.ringing||!st.day)return;const day=STORY_DAYS?.[st.day];if(!day)return;
  for(const ev of day.events||[]){const g=ev.need;if(typeof g!=='string'||!GATES[g]||st.fired[ev.id]||st.s[g])continue;if(g==='B_VISITED'&&!st.s.B_UNLOCKED){if(st.day>=2){st.s.B_UNLOCKED=true;save();}else continue;}
   const a=stRef(ev.after[0]),o=ev.or?stRef(ev.or[0]):0,t=[a&&a+ev.after[1]*1000,o&&o+ev.or[1]*1000].filter(Boolean);if(!t.length)continue;const ready=Math.min(...t);
   const key='gate:'+st.day+':'+g,sg=(st.suggested=st.suggested||{})[key]||{n:0,at:0},due=sg.n===0?ready+15000:sg.at+15000;if(sg.n>=3||Date.now()<due)continue;
   if(current==='igprofile'||current==='instagram'&&S.querySelector('.ig-profile-summary'))continue;
   st.suggested[key]={n:sg.n+1,at:Date.now()};(st.appNotifs=st.appNotifs||[]).push({app:'suggest',title:'제안',text:GATES[g].text,gate:g,real:Date.now(),time:typeof stLabel==='function'&&stMinutes()!=null?stLabel(stMinutes()):''});if(st.appNotifs.length>12)st.appNotifs.shift();save();
   if(typeof floodBanner==='function'){floodBanner('suggest','제안',GATES[g].text);const el=document.getElementById('flood-banner');if(el){el.dataset.gate=g;delete el.dataset.conv;}}break;}},15000);

 const fb=floodBanner;floodBanner=function(app){const r=fb.apply(this,arguments);const el=document.getElementById('flood-banner');if(el&&app!=='suggest')delete el.dataset.gate;return r;};})();


(()=>{const GATE_TEXT={IG_PROFILE_SEEN:'대사 4589',B_VISITED:'대사 4590'};
 const chatText=c=>c==='agency'?'대사 4588':`${STORY_CONVS[c]||''}에게 답장하기`;
 const go=t=>{if(typeof deviceUnlocked!=='undefined'&&!deviceUnlocked){pendingApp=t.gate?'instagram':t.conv==='agency'?'messages':'chat:'+t.conv;passcode();if(t.gate)setTimeout(()=>window.stGateOpen?.(t.gate),900);return;}if(t.gate)return window.stGateOpen?.(t.gate);if(t.conv==='agency')return showApp('messages');extraActions.notification?.(t.conv);};
 function cover(t){if(document.querySelector('.st-suggest-cover'))return;const el=document.createElement('div');el.className='st-suggest-cover';
  el.innerHTML=`<div class="st-sc-card">${appIcon('suggest')}<b>제안</b><p>${esc(t.text)}</p></div><button type="button" class="st-sc-ok">확인</button>`;
  (document.querySelector('.glass')||document.body).append(el);requestAnimationFrame(()=>el.classList.add('on'));
  el.querySelector('.st-sc-ok').addEventListener('click',e=>{e.stopPropagation();el.classList.remove('on');setTimeout(()=>el.remove(),220);O.hidden=true;go(t);});}
 setInterval(()=>{const s=typeof ST==='function'?ST():null;if(!s?.startedAt||s.ending||s.overnight||s.ringing||!s.suggested||document.querySelector('.st-suggest-cover'))return;
  for(const [key,sg] of Object.entries(s.suggested)){if(sg.n<3||sg.covered||Date.now()<sg.at+15000)continue;let t=null;
   if(key.startsWith('gate:')){const [,d,g]=key.split(':');if(Number(d)!==(s.day||0)||s.s[g])continue;t={gate:g,text:GATE_TEXT[g]||'대사 4591'};}
   else{const n=s.nodes?.[key],node=STORY_NODES[key];if(!n||n.answeredAt||!node)continue;t={conv:node.conv,text:chatText(node.conv)};}
   sg.covered=Date.now();save();cover(t);break;}},15000);


 setInterval(()=>{const s=typeof ST==='function'?ST():null;if(!s?.startedAt||s.ending||s.overnight||!s.suggested)return;
  for(const [key,sg] of Object.entries(s.suggested)){if(!key.startsWith('gate:')||!sg.covered||Date.now()<sg.covered+60000)continue;const [,d,g]=key.split(':');
   if(Number(d)!==(s.day||0)||s.s[g])continue;if(g==='B_VISITED')s.s.B_UNLOCKED=true;s.s[g]=true;sg.rescued=Date.now();save();}},15000);


 const unlock=()=>{const s=typeof ST==='function'?ST():null;if(s?.startedAt&&(s.day||0)>=2&&!s.s.B_UNLOCKED){s.s.B_UNLOCKED=true;save();}};
 for(const k of ['ig-switch','ig-switch-to']){const f=extraActions[k];if(f)extraActions[k]=(...a)=>{unlock();return f(...a);};}
 setInterval(unlock,5000);})();

(()=>{let raf=0,last='';new MutationObserver(()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const sc=S.querySelector('#sms2-scroll'),ch=S.querySelector('.sms2-choices');if(!sc)return;
 const h=ch?ch.offsetHeight:0,sig=h+'|'+sc.scrollHeight;if(sig===last)return;last=sig;sc.style.paddingBottom=(86+h)+'px';if(h)sc.scrollTop=sc.scrollHeight;});}).observe(S,{childList:true,subtree:true});})();



window.igBFollowers=()=>{const t=typeof ST==='function'?ST().s?.B_EXPOSED_AT:0;if(!t)return 2;const sec=Math.max(0,(Date.now()-t)/1000);return 2+Math.floor(48000*(1-Math.exp(-sec/900)));};
setInterval(()=>{if(typeof ig==='undefined'||ig.acct!=='B'||!ST().s?.B_EXPOSED_AT)return;const t=window.igBFollowers().toLocaleString('ko-KR');S.querySelectorAll('[data-a="ig-followers"][data-id="me"]>b').forEach(el=>{if(el.textContent!==t)el.textContent=t;});},2000);
{const act=igActivity;igActivity=function(){const r=act.apply(this,arguments);if(ig.acct!=='B'||!ST().s?.B_EXPOSED_AT)return r;const n=window.igBFollowers()-2;if(n<1)return r;
 S.querySelector('.ig-main-scroll')?.insertAdjacentHTML('afterbegin',B('ig-followers',`${igAvatar('unknown')}<span><b>${esc(floodHandle(n,71))}님 외 ${(n-1).toLocaleString('ko-KR')}명</b><small>대사 4592</small></span>`,'data-id="me" class="ig-account-row priv-entry"'));return r;};extraActions['ig-activity']=igActivity;}


{const shots_=()=>window.stShots?.()||[],shotOf=id=>shots_().find(x=>x.id===id);
 const shotBox=(id,w)=>{const s=shotOf(id);return s?`<span class="st-sent-shot" style="width:${w};aspect-ratio:${s.w}/${s.h}"><span class="photo-fill shot-fill" data-shot="${esc(id)}"></span></span>`:'';};
 const pictureOf=id=>shotOf(id)?shotBox(id,'150px'):MEDIA.photos?.[id]?`<img class="st-gray-thumb big" src="${esc(MEDIA.photos[id])}" alt="">`:'';
 const sendable=()=>{const hidden=new Set(prefs.photoHidden||[]);return photoData.filter(p=>!state.deleted.includes(p.id)&&!hidden.has(p.id)&&(shotOf(p.id)||MEDIA.photos?.[p.id]));};
 const m0=stMsg;stMsg=function(l,conv,first,showTime){const h=m0(l,conv,first,showTime);if(!l.photo)return h;const pic=pictureOf(l.photo),gray='<span class="st-gray-thumb big"></span>';return pic&&h.includes(gray)?h.replace(gray,B('st-chat-photo',pic,`data-id="${esc(l.photo)}" class="st-chat-photo"`)):h;};
 extraActions['st-chat-photo']=id=>{if(!photoData.some(p=>p.id===id))return;showApp('photos');photo(id);};
 const kakaoSheet=id=>sheet(`<h2>공유</h2><p class="st-share-app">${appIcon('kakao')}카카오톡</p>${ST_CONV_ORDER.filter(c=>STORY_CONVS[c]).map(c=>B('st-share-to',avatar(c,'sm')+esc(STORY_CONVS[c]),`class="row" data-id="${c}" data-photo="${esc(id)}"`)).join('')}${B('dismiss','취소','class="cancel"')}`);
 extraActions['share-photo']=()=>{const p=photoData[photoIndex];if(!p)return;if(!ST().startedAt)return shareSheet();kakaoSheet(p.id);};
 extraActions.attach=()=>{if(current!=='chat'||!ST_CONV_ORDER.includes(person))return sheet(`<h2>보내기</h2>${B('photos',icon('image')+'앨범','class="row"')}${B('dismiss','취소','class="cancel"')}`);
  const list=sendable().slice(0,60);sheet(`<h2>사진</h2><div class="st-pick-grid">${list.map(p=>B('st-attach-pick',shotOf(p.id)?`<span class="photo-fill shot-fill" data-shot="${esc(p.id)}"></span>`:`<img src="${esc(MEDIA.photos[p.id])}" alt="" loading="lazy">`,`data-id="${esc(p.id)}" aria-label="사진 보내기"`)).join('')||'<p class="empty-native">사진 없음</p>'}</div>${B('dismiss','취소','class="cancel"')}`);};
 extraActions['st-attach-pick']=id=>extraActions['st-share-to'](person,{dataset:{photo:id}});

 const pk0=extraActions['ss-attach'];extraActions['ss-attach']=(...a)=>{pk0(...a);const g=O.querySelector('.ss-picker .ss-grid');if(g&&!g.dataset.shots){g.dataset.shots='1';g.insertAdjacentHTML('afterbegin',shots_().map(s=>B('ss-pick-shot',`<span class="photo-fill shot-fill" data-shot="${esc(s.id)}"></span>`,`data-id="${esc(s.id)}"`)).join(''));}};
 extraActions['ss-pick-shot']=id=>{if(!shotOf(id))return;ssAttach={src:'shot:'+id,photo:id};O.querySelector('.ss-picker')?.remove();ssPreview();};
 const pv0=ssPreview;ssPreview=function(){pv0();const att=ssAttach;if(!att||!String(att.src).startsWith('shot:'))return;const img=document.querySelector('#ss-attach-preview .ss-thumb img');if(img)img.outerHTML=shotBox(att.photo,'100%');};
 const xm0=xMedia;xMedia=function(p){const sh=String(p?.img||'').startsWith('shot:')?p.img.slice(5):'';let h=xm0(sh?{...p,img:''}:p);if(sh)h=`<div class="x-media x-photo x-shot">${shotBox(sh,'100%')}</div>`+h;return h.replace(/<img class="x-quote-img" src="shot:([^"]+)" alt="">/g,(m,id)=>shotBox(id,'100%'));};}


(()=>{const r0=stRing;const CONV=id=>{const c=STORY_CALLS[id];return c&&(c.from||c.conv||c.who)};
 const readyAt=conv=>{const L=ST().log?.[conv]||[];let t=0;for(const l of L)if(l.who==='them'&&(l.showAt||0)>t)t=l.showAt;return t+8000;};
 stRing=function(id){const s=ST(),conv=CONV(id);if(conv&&!s.ending&&readyAt(conv)>Date.now()){s.ringWait={id,at:readyAt(conv)};save();return;}if(s.ringWait?.id===id){delete s.ringWait;save();}return r0.apply(this,arguments);};
 setInterval(()=>{const s=ST(),w=s?.ringWait;if(!w||!s.startedAt||!state.birthday||s.ending||s.ringing)return;if(Date.now()>=readyAt(CONV(w.id))){delete s.ringWait;save();r0(w.id);}},1500);

 const dc=sdDayCheck;sdDayCheck=function(){const s=ST(),w=s.ringWait;if(w){if(!s.ending&&!s.ringing&&Date.now()>=readyAt(CONV(w.id))){delete s.ringWait;save();r0(w.id);}return;}return dc.apply(this,arguments);};})();


setInterval(()=>{try{const s=ST();if(!s?.startedAt||s.day!==4||s.ending||s.endingAt||s.overnight||s.ringing)return;const now=Date.now(),f=s.fired||{};
 if(!f['d4-decide']&&f['d4-yj']&&now-f['d4-yj']>180000){f['d4-decide']=now;save();sdDecide();return;}
 if(f['d4-decide']&&now-f['d4-decide']>120000&&!s.nodes['SY-110A']&&!s.nodes['SY-110B']&&!(s.next||[]).some(n=>/^SY-110/.test(n.node))&&!Object.keys(s.clockWait||{}).some(k=>/^SY-110/.test(k))){
  stDeliver(SV().W_N003&&SV().W_N003!=='none'?'SY-110A':'SY-110B');}}catch(e){}},5000);


{const decide0=sdDecide;sdDecide=function(){try{const s=ST(),sv=SV();let admitAt=0,hideAt=0;
 for(const [id,n] of Object.entries(s.nodes||{})){if(!n?.answeredAt||n.choice==null)continue;const fx=STORY_NODES[id]?.choices?.[n.choice]?.fx;if(!fx||typeof fx!=='object')continue;
  if(fx.REQUEST_SY_ADMIT)admitAt=Math.max(admitAt,n.answeredAt);if(fx.KEEP_PRIVATE_INTENT&&fx.REQUEST_CORRECTION)hideAt=Math.max(hideAt,n.answeredAt);}
 if(admitAt&&hideAt){if(hideAt>admitAt){sv.REQUEST_SY_ADMIT=false;sv.KEEP_PRIVATE_INTENT=true;sv.REQUEST_CORRECTION=true;}else{sv.KEEP_PRIVATE_INTENT=false;sv.REQUEST_SY_ADMIT=true;}save();}}catch(e){}
 return decide0.apply(this,arguments);};}
