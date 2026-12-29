

(()=>{if(typeof igSettings!=='function')return;
const A='assets/story2/';
const IMG=n=>/^cloud/.test(n)?`assets/icloud/${n}.webp`:`assets/story3/${n}.webp`;

const NEW=[
 ['p03','2028-12-31','23:41','대사 7703'],
 ['cloud-04','2029-02-15','18:40','대사 7704'],
 ['p01','2029-07-20','08:24','대사 7705'],
 ['p09','2029-07-21','14:05','대사 7706'],
 ['cloud-08','2029-11-07','20:12','대사 7707'],
 ['p11','2030-02-15','23:41','대사 7708'],
 ['p10','2030-05-19','00:20','대사 7709'],
 ['u-window','2030-09-28','17:10','대사 7710'],
 ['p07','2030-11-07','22:47','대사 7711'],
].map(([n,d,t,cap])=>({n,d,t,cap,m:'',thumb:IMG(n),poster:IMG(n)}));
const ARC0=[
 [7,'2026-12-24','01:12','kyra · Benefits (Slowed)'],
 [3,'2027-02-09','15:20','대사 778'],
 [1,'2027-06-14','23:42','대사 779'],
 [2,'2027-08-23','19:31','Kamal. · blue'],
 [5,'2027-11-06','21:08','대사 780'],

 [8,'2027-12-04','16:40','David Bruno · #fdn2'],
 [4,'2028-03-18','16:05','대사 781'],
 [6,'2028-05-02','14:47','prod.jk8 · interlude']

].map(([n,d,t,m])=>({n,d,t,m,thumb:`${A}igarc-${n}-t.webp?v=${n===8?4:3}`,poster:`${A}igarc-${n}.webp?v=${n===8?4:3}`,audio:`${A}igarc-${n}.m4a?v=${n===8?2:1}`,video:`${A}igarc-${n}.mp4?v=2`})).concat(NEW);

const DUR=20,LEN=s=>s.audio?DUR:7;

const BDAY_STORY=5;
const dated=()=>{let bd='';try{bd=String(state.birthday||'');}catch(e){}const m=bd.match(/^(\d{1,2})-(\d{1,2})$/);if(!m)return ARC0;
 const mo=+m[1],da=+m[2],y=(mo<11||(mo===11&&da<3))?2028:2027,d=`${y}-${String(mo).padStart(2,'0')}-${String(da).padStart(2,'0')}`;
 return ARC0.map(s=>s.n===BDAY_STORY?{...s,d}:s).sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:0);};
let ARC=ARC0;

const warmed=new Set();const warm=u=>{if(!u||warmed.has(u))return;warmed.add(u);try{fetch(u,{priority:'low'}).then(r=>r.arrayBuffer()).catch(()=>warmed.delete(u));}catch(e){}};
const css=document.createElement('style');css.textContent=`
.iga-top{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;padding:4px 16px 2px;gap:6px}
.iga-round{width:44px;height:44px;border-radius:50%;background:#2a2d33cc;box-shadow:inset 0 0 0 .5px #ffffff2e;display:grid;place-items:center;color:#fff}
.iga-round svg{width:22px;height:22px}
.iga-title{justify-self:center;display:flex;align-items:center;gap:6px;font-size:15px;font-weight:700;letter-spacing:-.2px;color:#fff;background:none}
.iga-title svg{width:11px;height:11px}
.iga-tabs{display:grid;grid-template-columns:repeat(4,1fr);margin-top:6px}
.iga-tabs button{height:46px;display:grid;place-items:center;color:#a2a9b4;position:relative;background:none}
.iga-tabs button svg{width:23px;height:23px}.iga-tabs button.on{color:#fff}
.iga-tabs button.on::after{content:'';position:absolute;left:11%;right:12.5%;bottom:0;height:2px;background:#fff}
.iga-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5px;container-type:inline-size}
.iga-tile{position:relative;aspect-ratio:9/16;overflow:hidden;background:#1c1c1e;padding:0}
.iga-tile img{width:100%;height:100%;object-fit:cover;display:block}
.iga-tile .iga-dur{position:absolute;left:1.55cqw;bottom:2cqw;color:#fff;font-size:3.1cqw;line-height:1;font-weight:600;letter-spacing:-.01em;text-shadow:0 0 3px #0006}
.iga-tile .iga-day{position:absolute;left:2.3cqw;top:1.9cqw;width:9.95cqw;height:9.7cqw;background:#0c0f14;color:#fff;border-radius:1.3cqw;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.9cqw;line-height:1}
.iga-day b{display:block;font-size:3.6cqw;font-weight:700;letter-spacing:-.01em}.iga-day small{font-size:2.8cqw;font-weight:400}
.iga-note{color:#a2a9b4;font-size:12px;text-align:center;padding:15px 16px 34px;line-height:1.14}
.iga-note button{display:inline;color:#85a1f9;background:none;padding:0;font:inherit}
.iga-view video,.iga-view .iga-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.iga-view .iga-poster{z-index:1}
.iga-head-date{font-weight:600}
.iga-x{flex:none;width:40px;height:40px;display:grid;place-items:center;color:#fff;background:none;position:relative;z-index:4}.iga-x svg{width:26px;height:26px}
.iga-view .igs-head{z-index:4}
.iga-foot{display:grid;grid-template-columns:repeat(5,1fr);padding:10px 6px 34px;color:#fff}
.iga-foot button{display:flex;flex-direction:column;align-items:center;gap:4px;color:#fff;background:none;font-size:11px}
.iga-foot button svg{width:24px;height:24px}
.iga-foot .iga-faces{display:flex;height:24px}.iga-faces i{width:22px;height:22px;border-radius:50%;background:#8e8e93;border:1.5px solid #000;margin-left:-7px}.iga-faces i:first-child{margin-left:0}
.iga-cap{position:absolute;z-index:2;left:50%;top:62%;transform:translateX(-50%);background:#fff;color:#111;font-style:normal;font-weight:600;font-size:17px;line-height:1.35;padding:6px 12px;border-radius:9px;white-space:nowrap;letter-spacing:-.3px}
.iga-cap.small{font-size:2.5cqw;padding:.8cqw 1.5cqw;border-radius:1.2cqw;max-width:92%;box-sizing:border-box;white-space:normal;text-align:center;width:max-content}
.iga-foot .dim{color:#ffffff80}`;document.head.appendChild(css);
const SV={back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
 down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
 ring:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="3.2 2.6"><circle cx="12" cy="12" r="9"/></svg>',
 heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="4 2.4"/><path d="M12 16.4s-4-2.4-4-5.1c0-1.4 1-2.4 2.2-2.4.8 0 1.4.4 1.8 1 .4-.6 1-1 1.8-1 1.2 0 2.2 1 2.2 2.4 0 2.7-4 5.1-4 5.1z"/></svg>',
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><text x="12" y="18.2" font-size="7.4" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none" font-family="-apple-system,system-ui,sans-serif">11</text></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/><path d="M8 21h8"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
 fb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9.5"/><path d="M13.2 21.4v-7.6h2.6l.4-3h-3v-1.9c0-.9.3-1.5 1.5-1.5h1.6V4.8c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.2H7.6v3h2.6v7.6"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M8 11H5.5v9.5h13V11H16"/></svg>',
 hl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="4 2.4"/><path d="M12 16.4s-4-2.4-4-5.1c0-1.4 1-2.4 2.2-2.4.8 0 1.4.4 1.8 1 .4-.6 1-1 1.8-1 1.2 0 2.2 1 2.2 2.4 0 2.7-4 5.1-4 5.1z"/></svg>'};
const curYear=()=>2030;
const md=d=>{const [y,m,dd]=d.split('-').map(Number);return {y,m,d:dd};};
const ampm=t=>{let [h,mi]=t.split(':').map(Number);const am=h<12;h=h%12||12;return `${am?'오전':'오후'} ${h}:${String(mi).padStart(2,'0')}`;};
const dateLabel=d=>{const x=md(d);return (x.y!==curYear()?x.y+'년 ':'')+`${x.m}월 ${x.d}일`;};
const B_ON=()=>ig.acct==='B';

const snd=new Audio();snd.preload='auto';let vid=null,run=0,unlocked=false;

const blobs=new Map();
const trimBlobs=()=>{if(blobs.size<=4)return;const old=[...blobs.entries()].filter(([,e])=>e.u&&e.u!==snd.src).sort((a,b)=>a[1].at-b[1].at);
 while(blobs.size>4&&old.length){const [k,e]=old.shift();try{URL.revokeObjectURL(e.u);}catch(x){}blobs.delete(k);}};
const getBlob=u=>{if(!u)return {u:null,p:Promise.resolve(null),at:0};let e=blobs.get(u);if(e){e.at=performance.now();return e;}e={u:null,at:performance.now()};blobs.set(u,e);
 e.p=fetch(u).then(r=>{if(!r.ok)throw 0;return r.blob();}).then(b=>{if(blobs.get(u)!==e)return null;e.u=URL.createObjectURL(b);trimBlobs();return e.u;})
  .catch(()=>{if(blobs.get(u)===e)blobs.delete(u);return null;});return e;};
const stopVid=()=>{run++;if(vid){try{snd.pause();}catch(e){}vid=null;}};

function arcPage(){stopVid();igRemember();ARC=dated();
 const tiles=ARC.map((s,i)=>{const x=md(s.d),first=!i||ARC[i-1].d!==s.d;return B('iga-open',`<img src="${s.thumb}" alt="" loading="eager" decoding="async" fetchpriority="high">${first?`<span class="iga-day"><b>${x.d}</b><small>${x.m}월</small></span>`:''}${s.audio?'<span class="iga-dur">0:20</span>':s.cap?`<em class="iga-cap small">${esc(s.cap)}</em>`:''}`,`class="iga-tile" data-id="${i}" aria-label="${dateLabel(s.d)} 스토리"`);}).join('');
 igRender(`<header class="iga-top">${B('ig-back',SV.back,'class="iga-round" aria-label="뒤로"')}${B('iga-kind',`스토리 보관함${SV.down}`,'class="iga-title"')}${B('ss-noop',SV.more,'class="iga-round" aria-label="더 보기"')}</header>
  <nav class="iga-tabs">${B('ss-noop',SV.ring,'class="on" aria-label="스토리"')}${B('ss-noop',SV.heart,'aria-label="하이라이트"')}${B('ss-noop',SV.cal,'aria-label="캘린더"')}${B('ss-noop',SV.pin,'aria-label="지도"')}</nav>
  <div class="content ig-main-scroll iga-scroll"><div class="iga-grid">${tiles}</div><p class="iga-note">대사 782 ${B('ss-noop','더 알아보기')}</p></div>`,{route:'ig-story-archive',dock:false});
 const sc=S.querySelector('.iga-scroll');if(sc)requestAnimationFrame(()=>{sc.scrollTop=sc.scrollHeight;});

 setTimeout(()=>{for(let k=ARC.length-1;k>=0;k--)warm(ARC[k].poster);for(let k=ARC.length-1;k>=Math.max(0,ARC.length-3);k--)getBlob(ARC[k].audio);},150);}

document.addEventListener('pointerdown',ev=>{const t=ev.target.closest?.('.iga-tile');if(t){const s=ARC[+t.dataset.id];if(s){getBlob(s.audio);warm(s.poster);}}},true);

function arcView(i){i=Number(i);const s=ARC[i];if(!s)return arcPage();stopVid();igRemember();
 igRender(`<div class="igs-view iga-view"><div class="igs-card"><div class="igs-media"><img class="iga-poster" src="${s.thumb}" alt="" loading="eager"><img class="iga-poster" src="${s.poster}" alt="" loading="eager" decoding="async" fetchpriority="high">${s.cap?`<em class="iga-cap">${esc(s.cap)}</em>`:''}</div>
  <div class="igs-bars">${ARC.map((_,k)=>`<i class="${k<i?'done':k===i?'on':''}"><b></b></i>`).join('')}</div>
  <header class="igs-head">${igAvatar('me')}<div><p><strong class="iga-head-date">${dateLabel(s.d)}</strong><small>${ampm(s.t)}</small></p>${s.m?`<p class="igs-music"><span class="igs-eq"><i></i><i></i><i></i></span>${esc(s.m)} ›</p>`:''}</div>${B('iga-close',SV.x,'class="iga-x" aria-label="닫기"')}</header>
  ${B('iga-prev','','style="position:absolute;left:0;top:70px;bottom:0;width:32%;background:none;z-index:2" aria-label="이전"')}${B('iga-next','','style="position:absolute;right:0;top:70px;bottom:0;width:68%;background:none;z-index:2" aria-label="다음"')}</div>
  <footer class="iga-foot">${B('ss-noop','<span class="iga-faces"><i></i><i></i><i></i></span>활동')}${B('ss-noop',SV.fb+'Facebook')}${B('ss-noop',SV.share+'공유','class="dim"')}${B('ss-noop',SV.hl+'하이라이트')}${B('ss-noop',SV.more+'더 보기')}</footer></div>`,{route:'ig-story-archive-view',dock:false});

 const bar=S.querySelector('.igs-bars i.on b'),me=++run;vid=snd;if(bar)bar.style.animation='none';
 let t=0,last=performance.now(),joined=false;
 const join=()=>{if(me!==run||joined)return;joined=true;try{if(t>.4&&t<DUR-.5)snd.currentTime=t;}catch(e){}};
 snd.oncanplay=join;snd.onerror=()=>{if(me===run&&!snd.src.includes('.mp4')){joined=false;snd.src=s.video;snd.play().catch(()=>{});}};
 snd.onended=null;snd.muted=false;
 const go=src=>{if(me!==run)return;snd.src=src;try{snd.currentTime=0;}catch(e){}snd.play().then(()=>{unlocked=true;}).catch(()=>{snd.muted=true;snd.play().catch(()=>{});});};

 const e=getBlob(s.audio);if(!s.audio){try{snd.pause();}catch(x){}}else if(e.u)go(e.u);else if(unlocked)e.p.then(u=>go(u||s.audio));else go(s.audio);

 const iv=setInterval(()=>{const now=performance.now();if(me!==run||!bar?.isConnected){clearInterval(iv);return;}t+=Math.min(.25,(now-last)/1000);last=now;
  bar.style.width=Math.min(100,t/LEN(s)*100)+'%';if(t>=LEN(s)){clearInterval(iv);i+1<ARC.length?arcView(i+1):(stopVid(),arcPage());}},50);
 V_I=i;const nx=ARC[i+1];if(nx)setTimeout(()=>{if(me===run){warm(nx.poster);getBlob(nx.audio);}},800);}
let V_I=0;
extraActions['iga-open']=arcView;
extraActions['iga-prev']=()=>V_I>0?arcView(V_I-1):arcView(0);
extraActions['iga-next']=()=>V_I+1<ARC.length?arcView(V_I+1):arcPage();
extraActions['iga-close']=()=>{stopVid();arcPage();};

extraActions['iga-kind']=()=>igOverlay(`<div class="ig-menu-actions">${B('iga-stories','스토리 보관함')}${B('ig-archive-list','게시물 보관함')}${B('dismiss','취소')}</div>`);
extraActions['iga-stories']=()=>{closeOverlay();S.inert=false;arcPage();};

const oldList=extraActions['ig-archive-list'];extraActions['ig-archive-list']=(...a)=>{if(B_ON()&&current!=='ig-story-archive')return arcPage();return oldList?.(...a);};

const r0=render;render=function(){if(vid&&!String(arguments[0]||'').includes('iga-view'))stopVid();return r0.apply(this,arguments);};
document.addEventListener('visibilitychange',()=>{if(!vid)return;try{document.hidden?vid.pause():vid.play().catch(()=>{});}catch(e){}});
})();
