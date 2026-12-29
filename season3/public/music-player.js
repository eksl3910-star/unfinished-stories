/* Now Playing, iOS 26 style: big cover / queue view, shuffle·repeat·autoplay, AirPlay card, favourites. */
Object.assign(mu,{view:'art',shuffle:false,repeat:0,auto:true});
state.muFav=state.muFav||[];
const MPI={
 star:'<svg viewBox="0 0 24 24"><path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.1l-5.7 3.2 1.2-6.4-4.7-4.4 6.4-.8z" fill="currentColor"/></svg>',
 starO:'<svg viewBox="0 0 24 24"><path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.1l-5.7 3.2 1.2-6.4-4.7-4.4 6.4-.8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
 more:'<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="12" r="2" fill="currentColor"/></svg>',
 shuffle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h3.5c4.5 0 6.5 10 11 10H21M3 17h3.5c1.6 0 2.8-1.2 3.8-2.8M13.7 9.8C14.7 8.2 15.9 7 17.5 7H21"/><path d="m18.5 4.5 2.5 2.5-2.5 2.5M18.5 14.5l2.5 2.5-2.5 2.5"/></svg>',
 repeat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11V9.5A3.5 3.5 0 0 1 7.5 6H20m0 0-3-3m3 3-3 3M20 13v1.5a3.5 3.5 0 0 1-3.5 3.5H4m0 0 3 3m-3-3 3-3"/></svg>',
 inf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 12c-1.7-2.4-3.2-3.6-5-3.6a3.6 3.6 0 0 0 0 7.2c1.8 0 3.3-1.2 5-3.6s3.2-3.6 5-3.6a3.6 3.6 0 0 1 0 7.2c-1.8 0-3.3-1.2-5-3.6z"/></svg>',
 cross:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5" fill="currentColor" fill-opacity=".9"/></svg>',
 lyrics:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-5 4v-4h0A2 2 0 0 1 4 14z"/><path d="M8.5 8.5h2v2.4L9.4 12M13.5 8.5h2v2.4L14.4 12" stroke-width="1.6" stroke-linecap="round"/></svg>',
 air:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6.3 16.5a8 8 0 1 1 11.4 0M8.8 14a4.5 4.5 0 1 1 6.4 0"/><path d="M12 14.5 7.5 20.5h9z" fill="currentColor" stroke-linejoin="round"/></svg>',
 queue:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="1.3" fill="currentColor" stroke="none"/></svg>',
 volLo:'<svg viewBox="0 0 24 24"><path d="M4 9h3.5L12 5v14l-4.5-4H4z" fill="currentColor"/></svg>',
 volHi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M3 9h3.5L11 5v14l-4.5-4H3z" fill="currentColor" stroke="none"/><path d="M14.5 9.2a4 4 0 0 1 0 5.6M17.3 6.6a7.6 7.6 0 0 1 0 10.8"/></svg>',
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="6.5" y="2.5" width="11" height="19" rx="2.8"/><path d="M10.5 5h3" stroke-linecap="round"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 grip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8h16M4 12h16M4 16h16"/></svg>',
 bars:'<i class="mp-eq"><b></b><b></b><b></b></i>'
};
const mpKey=(a,t)=>a+'-'+t;
const mpFav=()=>state.muFav.includes(mpKey(mu.a,mu.t));
/* up next = rest of this album; autoplay = the following releases */
function mpUpNext(){return MU_ALBUMS[mu.a][4].map((x,i)=>[mu.a,i]).filter(([,i])=>i>mu.t);}
function mpAutoList(){const out=[];for(let k=1;out.length<8&&k<MU_ALBUMS.length;k++){const a=(mu.a+k)%MU_ALBUMS.length;MU_ALBUMS[a][4].forEach((x,i)=>{if(out.length<8)out.push([a,i]);});}return out;}
const mpRow=([a,t])=>`<div class="mp-qrow">${B('mu-play',`<img src="${muArt(a)}" alt=""><span><b>${esc(MU_ALBUMS[a][4][t][0])}</b><small>${esc(muArtist(a,t))}</small></span>`,`data-id="${a}-${t}"`)}<i class="mp-grip">${MPI.grip}</i></div>`;
function mpHead(big){const a=MU_ALBUMS[mu.a],t=a[4][mu.t];
 return big?`<div class="mp-art${mu.playing?'':' paused'}"><img src="${muArt(mu.a)}" alt=""></div><div class="mp-title"><span><strong>${esc(t[0])}</strong><small>${esc(muArtist(mu.a,mu.t))}</small></span>${B('mp-fav',mpFav()?MPI.star:MPI.starO,`class="mp-ib${mpFav()?' on':''}" aria-label="즐겨찾기"`)}${B('mp-more',MPI.more,'class="mp-ib" aria-label="더 보기"')}</div>`
 :`<div class="mp-mhead"><img src="${muArt(mu.a)}" alt="">${B('mp-view-art',`<strong>${esc(t[0])}</strong><small>${esc(muArtist(mu.a,mu.t))}</small>`,'class="mp-mt"')}${B('mp-fav',mpFav()?MPI.star:MPI.starO,`class="mp-ib${mpFav()?' on':''}" aria-label="즐겨찾기"`)}${B('mp-more',MPI.more,'class="mp-ib" aria-label="더 보기"')}</div>`;}
function muPlayer(){current='mu-player';visit?.('music:sy');const a=MU_ALBUMS[mu.a],q=mu.view==='queue';
 const up=mpUpNext(),auto=mpAutoList();
 render(`<div class="app-page mp${q?' q':''}" style="--mu-art:url('${muArt(mu.a)}')"><div class="mp-bg"></div><div class="mp-bg2"></div>
 ${B('mu-close','<i></i>','class="mp-grab" aria-label="닫기"')}
 ${q?`${mpHead(false)}<div class="mp-modes">${B('mp-shuffle',MPI.shuffle,`class="${mu.shuffle?'on':''}" aria-label="셔플"`)}${B('mp-repeat',MPI.repeat+(mu.repeat===2?'<em>1</em>':''),`class="${mu.repeat?'on':''}" aria-label="반복"`)}${B('mp-auto',MPI.inf,`class="${mu.auto?'on':''}" aria-label="자동 재생"`)}${B('mu-noop',MPI.cross,'class="dim" aria-label="크로스페이드"')}</div>
  <div class="mp-queue"><h3>계속 재생</h3><p>제공: ${esc(a[0])}</p>${up.map(mpRow).join('')||'<p class="mp-none">대기 중인 곡이 없습니다.</p>'}
  ${mu.auto?`<h3 class="mp-autoh">${MPI.inf}자동 재생</h3><p>비슷한 음악을 계속 재생합니다.</p>${auto.map(mpRow).join('')}`:''}</div>`:mpHead(true)}
 <div class="mp-bottom"><div class="mp-seek"><input id="mu-seek" type="range" min="0" max="1000" value="0" aria-label="재생 위치"></div><div class="mp-times"><span id="mu-cur">0:00</span><em>무손실</em><span id="mu-left">-0:00</span></div>
 <div class="mp-ctrls">${B('mu-prev',MSV.prev,'aria-label="이전 곡"')}${B('mu-toggle',mu.playing?MSV.pause:MSV.play,'class="mp-toggle" aria-label="재생"')}${B('mu-next',MSV.next,'aria-label="다음 곡"')}</div>
 <div class="mp-vol"><i>${MPI.volLo}</i><div class="mp-seek"><input type="range" min="0" max="100" value="${Math.round(musicVol*100)}" id="mu-vol" aria-label="음량"></div><i>${MPI.volHi}</i></div>
 <div class="mp-tools">${B('mu-noop',MPI.lyrics,'class="dim" aria-label="가사"')}${B('mp-air',MPI.air,'aria-label="AirPlay"')}${B('mp-view-q',MPI.queue,`class="${q?'on':''}" aria-label="재생 대기 목록"`)}</div></div></div>`,'white');
 $('#mu-seek').addEventListener('input',e=>{const p=muLen()*e.target.value/1000;if(MUSIC_FILES[mu.a+'-'+mu.t])audioObject.currentTime=p;mu.pos=p;mu.at=Date.now();mpFill();});
 $('#mu-vol').addEventListener('input',e=>{audioObject.volume=e.target.value/100;mpFill();});muPaint();}
function mpFill(){S.querySelectorAll('.mp input[type=range]').forEach(r=>r.style.setProperty('--p',(r.value-r.min)/(r.max-r.min)*100+'%'));}
{const base=muPaint;muPaint=function(){base();if(current==='mu-player'){mpFill();const art=S.querySelector('.mp-art');if(art)art.classList.toggle('paused',!mu.playing);}};}
/* next/previous honour shuffle and repeat; with autoplay off the queue stops at the end of the album */
{const base=muStep;muStep=function(d){if(d>0&&mu.repeat===2&&mu.playing&&muPos()>=muLen()){mu.pos=0;mu.at=Date.now();if(MUSIC_FILES[mpKey(mu.a,mu.t)])audioObject.currentTime=0;return muPaint();}
 if(d>0&&mu.shuffle){const all=[];MU_ALBUMS.forEach((x,a)=>x[4].forEach((y,t)=>all.push([a,t])));const [a,t]=all[Math.floor(Math.random()*all.length)];const was=mu.playing;mu.playing=false;muLoad(a,t);muSetPlaying(was!==false);return current==='mu-player'?muPlayer():void(S.querySelector('.mu-mini')&&(S.querySelector('.mu-mini').outerHTML=muMini()));}
 if(d>0&&!mu.auto&&mu.repeat===0&&mu.t>=MU_ALBUMS[mu.a][4].length-1&&muPos()>=muLen()){muSetPlaying(false);mu.pos=0;return muPaint();}
 if(d>0&&mu.repeat===1&&mu.t>=MU_ALBUMS[mu.a][4].length-1){const was=mu.playing;mu.playing=false;muLoad(mu.a,0);muSetPlaying(was!==false);return current==='mu-player'?muPlayer():void 0;}
 return base(d);};}
function mpAirPlay(){const t=MU_ALBUMS[mu.a][4][mu.t],v=Math.round(musicVol*100);const p=S.querySelector('.mp');if(!p||p.querySelector('.mp-airsheet'))return;
 p.insertAdjacentHTML('beforeend',`<div class="mp-airveil" data-a="mp-air-close"></div><div class="mp-airsheet"><div class="mp-airnow"><img src="${muArt(mu.a)}" alt=""><span><b>${esc(t[0])}</b><small>${esc(muArtist(mu.a,mu.t))}</small></span>${mu.playing?MPI.bars:''}</div><div class="mp-airdev" style="--p:${v}%"><i>${MPI.phone}</i><b>iPhone 스피커</b><i class="ck">${MPI.check}</i></div></div>`);}
function mpMore(){const p=S.querySelector('.mp');if(!p||p.querySelector('.mp-menu'))return;const a=MU_ALBUMS[mu.a];
 p.insertAdjacentHTML('beforeend',`<div class="mp-airveil" data-a="mp-air-close"></div><div class="mp-menu">${B('mp-go-album',`<span>앨범으로 이동</span><small>${esc(a[0])}</small>`)}${B('mp-fav',`<span>${mpFav()?'즐겨찾기 해제':'즐겨찾기'}</span>`)}${B('mp-air-close','<span>다음 재생</span>')}${B('mp-air-close','<span>공유하기…</span>')}</div>`);}
Object.assign(extraActions,{'mu-player':muPlayer,'music-now':muPlayer,'music-track':muPlayer,
 'mp-view-q':()=>{mu.view=mu.view==='queue'?'art':'queue';muPlayer();},'mp-view-art':()=>{mu.view='art';muPlayer();},
 'mp-shuffle':()=>{mu.shuffle=!mu.shuffle;muPlayer();},'mp-repeat':()=>{mu.repeat=(mu.repeat+1)%3;muPlayer();},'mp-auto':()=>{mu.auto=!mu.auto;muPlayer();},
 'mp-fav':()=>{const k=mpKey(mu.a,mu.t),f=state.muFav;f.includes(k)?f.splice(f.indexOf(k),1):f.push(k);save();muPlayer();},
 'mp-air':mpAirPlay,'mp-more':mpMore,'mp-air-close':()=>S.querySelectorAll('.mp-airveil,.mp-airsheet,.mp-menu').forEach(e=>e.remove()),
 'mp-go-album':()=>muAlbum(mu.a)});
/* volume: iPhone Safari ignores audio.volume, so the song goes through a gain node and the sliders move that */
let musicGain=null,musicVol=(typeof prefs!=='undefined'&&prefs.mediaVolume!=null?prefs.mediaVolume:100)/100;
function setMusicVolume(v){musicVol=Math.max(0,Math.min(1,v));try{audioObject.volume=musicVol;}catch{}if(musicGain)musicGain.gain.value=musicVol;}
document.addEventListener('input',e=>{if(e.target?.id==='mu-vol'||e.target?.id==='control-volume')setMusicVolume(Number(e.target.value)/100);},true);
/* Dynamic Island bars follow the real audio: an analyser on the player element, six bands, redrawn every 60 ms while the island is live */
{let ctx=null,an=null,buf=null;
 const hook=()=>{if(an)return true;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;ctx=new AC();const src=ctx.createMediaElementSource(audioObject);an=ctx.createAnalyser();an.fftSize=256;an.smoothingTimeConstant=.72;src.connect(an);musicGain=ctx.createGain();musicGain.gain.value=musicVol;an.connect(musicGain);musicGain.connect(ctx.destination);buf=new Uint8Array(an.frequencyBinCount);return true;}catch{an=null;return false;}};
 const base=muSetPlaying;muSetPlaying=function(on){if(on&&MUSIC_FILES[mpKey(mu.a,mu.t)]&&hook())ctx.resume?.();return base(on);};
 const BANDS=[[1,3],[3,6],[6,10],[10,16],[16,26],[26,42]];
 const draw=()=>{const bars=document.querySelector('#mu-island .mu-bars');if(!bars)return;
  const real=!!(an&&mu.playing&&MUSIC_FILES[mpKey(mu.a,mu.t)]&&!audioObject.paused);bars.classList.toggle('real',real);
  const is=bars.children;if(!real){if(bars.dataset.lv){for(const i of is)i.style.height='';delete bars.dataset.lv;}return;}
  if(!document.querySelector('#mu-island.live'))return;an.getByteFrequencyData(buf);bars.dataset.lv='1';
  BANDS.forEach(([a,b],k)=>{let s=0;for(let j=a;j<b;j++)s+=buf[j];const v=Math.pow(Math.min(1,Math.max(0,(s/(b-a)/255-.5)/.45)),1.3);is[k].style.height=(3+v*13).toFixed(1)+'px';});};
 setInterval(draw,60);}



const mqKey=([a,t])=>a+'-'+t;
const mqShuffle=list=>{const l=list.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]];}return l;};
function mqAlbumRest(a,t){return MU_ALBUMS[a][4].map((x,i)=>[a,i]).filter(([,i])=>i>t);}
/* the same song sits on a single and an album: keep one of each title (and never the song that is playing) */
const mqTitle=([a,t])=>MU_ALBUMS[a][4][t][0];
const mqUnique=list=>{const seen=new Set([mqTitle([mu.a,mu.t])]);return list.filter(k=>{const n=mqTitle(k);if(seen.has(n))return false;seen.add(n);return true;});};
function mqNewAuto(){const all=[];MU_ALBUMS.forEach((x,a)=>{if(a!==mu.a)x[4].forEach((y,t)=>all.push([a,t]));});mu.autoQ=mqUnique(mqShuffle(all));}
function mqEnsure(){const cur=mqKey([mu.a,mu.t]);if(!mu.autoQ)mqNewAuto();if(mu.qCur===cur&&mu.q)return;
 const iq=(mu.q||[]).findIndex(x=>mqKey(x)===cur),ia=mu.autoQ.findIndex(x=>mqKey(x)===cur);
 if(iq>=0)mu.q=mu.q.slice(iq+1);else if(ia>=0){mu.autoQ=mu.autoQ.slice(ia+1);mu.q=[];}
 else{const rest=mqAlbumRest(mu.a,mu.t);mu.q=mu.shuffle?mqShuffle(rest):rest;}
 mu.qCur=cur;}
mpUpNext=function(){mqEnsure();return mu.q;};
mpAutoList=function(){mqEnsure();if(mu.autoQ.length<8)mu.autoQ=mqUnique([...mu.autoQ,...mqShuffle(MU_ALBUMS.flatMap((x,a)=>x[4].map((y,t)=>[a,t])))]);return mu.autoQ.slice(0,8);};
{const prevStep=muStep;muStep=function(d){if(d<=0)return prevStep(d);
 if(mu.repeat===2&&mu.playing&&muPos()>=muLen()){mu.pos=0;mu.at=Date.now();if(MUSIC_FILES[mpKey(mu.a,mu.t)])audioObject.currentTime=0;return muPaint();}
 mqEnsure();let nx=mu.q.shift();
 if(!nx&&mu.repeat===1){const all=MU_ALBUMS[mu.a][4].map((x,i)=>[mu.a,i]);const order=mu.shuffle?mqShuffle(all):all;nx=order[0];mu.q=order.slice(1);}
 if(!nx&&mu.auto){if(!mu.autoQ.length)mqNewAuto();nx=mu.autoQ.shift();}
 if(!nx){muSetPlaying(false);mu.pos=0;return muPaint();}
 const was=mu.playing;mu.playing=false;muLoad(nx[0],nx[1]);mu.qCur=mqKey(nx);muSetPlaying(was!==false);
 return current==='mu-player'?muPlayer():void(S.querySelector('.mu-mini')&&typeof muMini==='function'&&(S.querySelector('.mu-mini').outerHTML=muMini()));};}
Object.assign(extraActions,{
 'mp-shuffle':()=>{mu.shuffle=!mu.shuffle;mqEnsure();const rest=mqAlbumRest(mu.a,mu.t).filter(k=>mu.q.some(x=>mqKey(x)===mqKey(k)));mu.q=mu.shuffle?mqShuffle(mu.q):rest;mqNewAuto();muPlayer();},
 'mp-auto':()=>{mu.auto=!mu.auto;if(mu.auto)mqNewAuto();muPlayer();}});
mqNewAuto();
/* ── close Now Playing by dragging it down (the grabber is only a handle, not a button) */
{const basePlayer=muPlayer;muPlayer=function(){const out=basePlayer.apply(this,arguments);const page=S.querySelector('.mp');if(!page)return out;
 const grab=page.querySelector('.mp-grab');if(grab){grab.removeAttribute('data-a');grab.setAttribute('aria-hidden','true');grab.tabIndex=-1;}
 let y0=null,dy=0,t0=0,moved=false;
 const start=e=>{if(e.target.closest('input,.mp-airsheet,.mp-menu'))return;const q=e.target.closest('.mp-queue');if(q&&q.scrollTop>0)return;const p=e.touches?e.touches[0]:e;y0=p.clientY;dy=0;t0=Date.now();moved=false;page.style.transition='none';};
 const move=e=>{if(y0===null)return;const p=e.touches?e.touches[0]:e;dy=Math.max(0,p.clientY-y0);if(dy>8)moved=true;if(!moved)return;page.style.transform=`translateY(${dy}px)`;page.style.borderRadius=Math.min(38,dy/4)+'px';if(e.cancelable)e.preventDefault();};
 const end=()=>{if(y0===null)return;y0=null;const fast=dy>60&&Date.now()-t0<260;page.style.transition='transform .32s cubic-bezier(.2,.9,.3,1),border-radius .32s';
  if(dy>140||fast){page.style.transform=`translateY(${page.offsetHeight}px)`;setTimeout(()=>extraActions['mu-close']?.(),300);}else{page.style.transform='';page.style.borderRadius='';}};
 page.addEventListener('touchstart',start,{passive:true});page.addEventListener('touchmove',move,{passive:false});page.addEventListener('touchend',end);
 page.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;start(e);if(y0!==null)try{page.setPointerCapture(e.pointerId);}catch{}});page.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')move(e);});page.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')end();});page.addEventListener('pointercancel',()=>end());
 page.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false;}},true);
 return out;};
 for(const k of ['mu-player','music-now','music-track'])extraActions[k]=()=>muPlayer();}
