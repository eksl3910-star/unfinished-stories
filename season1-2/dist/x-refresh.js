

let xShownIds=new Set(),xPillTimer=0;
function xFeedIds(){return (xFeed==='for'?xPosts():xPosts().filter(p=>['me','a42log','sodapop','plotlog'].includes(p.by))).map(p=>p.id);}
const xrBaseHome=xHome;xHome=function(){xrBaseHome();xShownIds=new Set(xFeedIds());xBindPull();};
function xReloadHome(){const sc=S.querySelector('.x-scroll');xHome();const n=S.querySelector('.x-scroll');if(n){n.scrollTop=0;}if(sc)sc.scrollTop=0;}
/* pill */
function xCheckNew(){if(current!=='x'||xTab!=='home'||!S.querySelector('.x-page .x-feedtabs')||S.querySelector('.x-detail,.x-dm-scroll')){S.querySelector('.x-new-pill')?.remove();return;}const fresh=xFeedIds().filter(id=>!xShownIds.has(id));let pill=S.querySelector('.x-new-pill');if(!fresh.length){pill?.remove();return;}if(!pill){const page=S.querySelector('.x-page');if(!page)return;page.insertAdjacentHTML('beforeend',B('x-new-posts',`${xi('back')}<span class="x-pill-faces">${fresh.slice(0,3).map(id=>{const p=xFind(id);return p?xAvatar(p.by,'sm'):'';}).join('')}</span>게시물`,'class="x-new-pill" aria-label="새 게시물 보기"'));}}
extraActions['x-new-posts']=()=>xReloadHome();
const xrBaseTab=extraActions['x-tab'];extraActions['x-tab']=id=>{if(id==='home'&&xTab==='home'&&current==='x'&&S.querySelector('.x-page')){const sc=S.querySelector('.x-scroll');if(sc&&sc.scrollTop>10&&!S.querySelector('.x-new-pill')){sc.scrollTo({top:0,behavior:'smooth'});return;}return xReloadHome();}return xrBaseTab(id);};
/* pull to refresh (touch and mouse) */
function xBindPull(){const sc=S.querySelector('.x-scroll');if(!sc||sc.dataset.pull)return;sc.dataset.pull='1';const page=sc.closest('.x-page');let startY=null,dist=0,spinner=null;
 const ensure=()=>{if(!spinner){spinner=document.createElement('div');spinner.className='x-pull';spinner.innerHTML='<i></i>';page.insertBefore(spinner,sc);}return spinner;};
 const down=e=>{if(sc.scrollTop>0)return;startY=e.touches?e.touches[0].clientY:e.clientY;dist=0;};
 const move=e=>{if(startY===null)return;const y=e.touches?e.touches[0].clientY:e.clientY;dist=Math.max(0,y-startY);if(dist<=0||sc.scrollTop>0)return;const d=Math.min(90,dist*.5);ensure().style.height=d+'px';spinner.classList.toggle('ready',d>=58);spinner.querySelector('i').style.transform=`rotate(${d*5}deg)`;if(e.cancelable&&dist>6)e.preventDefault();};
 const up=()=>{if(startY===null)return;startY=null;if(!spinner)return;const go=spinner.classList.contains('ready');if(!go){spinner.style.height='0px';setTimeout(()=>{spinner?.remove();spinner=null;},200);return;}spinner.classList.add('loading');spinner.style.height='54px';setTimeout(()=>{if(current==='x'&&xTab==='home')xReloadHome();},750);};
 sc.addEventListener('touchstart',down,{passive:true});sc.addEventListener('touchmove',move,{passive:false});sc.addEventListener('touchend',up);
 sc.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down(e);if(startY!==null)try{sc.setPointerCapture(e.pointerId);}catch{}});sc.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')move(e);});sc.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')up();});sc.addEventListener('pointercancel',()=>up());}
setInterval(xCheckNew,2000);
