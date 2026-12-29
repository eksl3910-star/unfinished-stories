/* 큐브 팝: an 8×8 block-placement puzzle. Drag pieces from the tray onto the board; full rows/columns pop. */
appNames.cubepop='큐브 팝';
/* not on the phone at first: it is downloaded from the App Store (Apple ID password = the birthday, MMDD) */
function cpInstallIcon(){{const f=LAUNCH_FOLDERS.find(x=>x.id==='favorites');if(f&&!f.apps.includes('cubepop'))f.apps.push('cubepop');}
 {const g=LIBRARY_GROUPS['최근 추가된 항목'];if(g&&!g.includes('cubepop'))g.unshift('cubepop');const e=LIBRARY_GROUPS['엔터테인먼트'];if(e&&!e.includes('cubepop'))e.push('cubepop');}}
/* the save loader only restores its listed fields, so the install, the best score and the game in progress are read back here
   (the score and the game used to vanish whenever the page reloaded, which Safari on iPhone does on its own) */
/* the story save is written once on start-up before this file runs, so the score and the game also go to a key of their own */
const CP_KEY='unfinished-cubepop';const cpStore=()=>{try{localStorage.setItem(CP_KEY,JSON.stringify({cubeBest:Number(state.cubeBest)||0,cubeGame:state.cubeGame||null}));}catch{}};
try{const r0=JSON.parse(localStorage.getItem('iphone-story-v2')||'null'),own=JSON.parse(localStorage.getItem(CP_KEY)||'null'),r={...(r0||{}),...(own||{})};if(r0&&r0.cubeInstalled)state.cubeInstalled=true;
 if(r&&Number(r.cubeBest)>0)state.cubeBest=Math.max(Number(state.cubeBest)||0,Math.floor(Number(r.cubeBest)));
 const g=r&&r.cubeGame,okBoard=g&&Array.isArray(g.board)&&g.board.length===64&&g.board.every(v=>Number.isInteger(v)&&v>=0&&v<=9),
  okTray=g&&Array.isArray(g.tray)&&g.tray.length===3&&g.tray.every(p=>p===null||(p&&Array.isArray(p.cells)&&p.cells.length&&p.cells.every(c=>Array.isArray(c)&&c.length===2&&c.every(n=>Number.isInteger(n)&&n>=0&&n<5))&&Number.isInteger(p.color)));
 if(okBoard&&okTray&&!g.over)state.cubeGame={board:g.board,tray:g.tray,score:Math.max(0,Math.floor(Number(g.score)||0)),combo:Math.max(0,Math.floor(Number(g.combo)||0)),over:false};}catch{}
if(state.cubeInstalled)cpInstallIcon();
{const base=storeResults;storeResults=function(q=''){const out=base.apply(this,arguments);const k=String(q).toLowerCase();if(k&&!'큐브 팝 큐브팝 cube pop 블록 퍼즐 게임'.includes(k))return out;
 return `<div class="store-row">${B('store-detail',appIcon('cubepop'),'data-id="cubepop"')}<span><strong>큐브 팝</strong><small>블록 퍼즐 · 게임</small></span>${state.cubeInstalled?B('app','열기','class="open-pill" data-id="cubepop"'):B('cube-get','받기','class="open-pill" aria-label="큐브 팝 받기"')}</div>`+out;};}
{const base=extraActions['store-detail'];extraActions['store-detail']=id=>{if(id!=='cubepop')return base(id);sheet(`<div class="store-detail">${appIcon('cubepop')}<h2>큐브 팝</h2><p>퍼즐 · 게임</p>${state.cubeInstalled?B('app','열기','class="open-pill" data-id="cubepop"'):B('cube-get','받기','class="open-pill"')}<p>평가 및 리뷰　4.7 ★★★★★</p></div>`);};}
extraActions['cube-get']=()=>{sheet(`<div class="apple-signin">${appIcon('appstore')}<h2>로그인</h2><p>Apple ID 암호를 입력하십시오.</p><small>${playerEmail()}</small><form id="cube-form"><input id="cube-password" type="password" inputmode="numeric" autocomplete="off" aria-label="Apple ID 암호"><p id="cube-error"></p><button type="submit">설치</button></form>${B('dismiss','취소','class="cancel"')}</div>`);
 $('#cube-form').addEventListener('submit',e=>{e.preventDefault();if($('#cube-password').value!==String(state.birthday||'').replace('-','')){$('#cube-error').textContent='Apple ID 또는 암호가 올바르지 않습니다.';return;}closeOverlay();cpDownload();});};
/* after the password: the 받기 button turns into a ring that fills (waiting, then downloading), then 열기 and the icon on the home screen */
function cpDownload(){appstore();const ring='<span class="cp-dl"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="cp-dl-bg"/><circle cx="18" cy="18" r="15" class="cp-dl-fg"/><rect x="13.5" y="13.5" width="9" height="9" rx="1.5" class="cp-dl-stop"/></svg></span>';
 const put=()=>{S.querySelectorAll('[data-a="cube-get"]').forEach(b=>{b.outerHTML=ring;});};put();
 const t0=Date.now(),dur=3200;const tick=()=>{if(state.cubeInstalled)return;if(current==='appstore'&&!S.querySelector('.cp-dl'))put();const p=Math.min(1,Math.max(0,(Date.now()-t0-600)/(dur-600)));S.querySelectorAll('.cp-dl').forEach(el=>{el.classList.toggle('wait',Date.now()-t0<600);el.style.setProperty('--p',p);});
  if(p<1)return requestAnimationFrame(tick);state.cubeInstalled=true;save();cpInstallIcon();if(typeof buildLauncher==='function')buildLauncher();if(current==='appstore')appstore();};requestAnimationFrame(tick);}
const cpBaseIcon=appIcon;appIcon=function(id){return id==='cubepop'?'<span class="app-icon native-image cp-icon"><svg viewBox="0 0 60 60" aria-hidden="true"><rect x="10" y="10" width="19" height="19" rx="5" fill="#ff7a8a"/><rect x="31" y="10" width="19" height="19" rx="5" fill="#ffd166"/><rect x="10" y="31" width="19" height="19" rx="5" fill="#5be3c0"/><rect x="31" y="31" width="19" height="19" rx="5" fill="#7c9cff" opacity=".35"/><path d="M14 14h11" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/><path d="M35 14h11M14 35h11" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/></svg></span>':cpBaseIcon(id);};

const CP_N=8,CP_COLORS=7;
/* base shapes as [x,y]; every rotation is generated and de-duplicated */
const CP_BASE=[[[0,0]],[[0,0],[1,0]],[[0,0],[1,0],[2,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0],[4,0]],
 [[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]],[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],
 [[0,0],[0,1],[1,1]],[[0,0],[0,1],[0,2],[1,2]],[[0,0],[0,1],[0,2],[1,2],[2,2]],[[0,0],[1,0],[2,0],[1,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[2,1]]];
const CP_SHAPES=(()=>{const out=[],seen=new Set();const norm=c=>{const mx=Math.min(...c.map(p=>p[0])),my=Math.min(...c.map(p=>p[1]));return c.map(([x,y])=>[x-mx,y-my]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);};
 CP_BASE.forEach(s=>{let c=s;for(let r=0;r<4;r++){c=norm(c.map(([x,y])=>[-y,x]));const k=JSON.stringify(c);if(!seen.has(k)){seen.add(k);out.push(c);}}});return out;})();
const cpW=c=>Math.max(...c.map(p=>p[0]))+1,cpH=c=>Math.max(...c.map(p=>p[1]))+1;

let cp=null,cpDrag=null;
const cpBest=()=>Number(state.cubeBest)||0;
function cpNew(){cp={board:cpStartBoard(),tray:[null,null,null],score:0,combo:0,over:false};cpRefill();state.cubeGame=cp;save();cpStore();}
/* a fresh game starts with a few leftover pieces in one colour, never a full line */
function cpStartBoard(){for(let t=0;t<40;t++){const b=Array(CP_N*CP_N).fill(0),col=[4,5,6][Math.floor(Math.random()*3)],goal=16+Math.floor(Math.random()*9);let n=0,tries=0;
 while(n<goal&&tries++<200){const c=CP_SHAPES[Math.floor(Math.random()*CP_SHAPES.length)];if(c.length<3)continue;const x=Math.floor(Math.random()*(CP_N-cpW(c)+1)),y=Math.floor(Math.random()*(CP_N-cpH(c)+1));if(!cpFits(c,x,y,b))continue;
  const nb=b.slice();c.forEach(([dx,dy])=>nb[(y+dy)*CP_N+x+dx]=col);const l=cpLines(nb);if(l.rows.length||l.cols.length)continue;c.forEach(([dx,dy])=>b[(y+dy)*CP_N+x+dx]=col);n+=c.length;}
 if(n>=14)return b;}return Array(CP_N*CP_N).fill(0);}
/* bigger / awkward pieces are worth more */
const cpPts=c=>c.length*(c.length>=6?3:c.length>=4?2:1)+(cpW(c)>1&&cpH(c)>1&&c.length<cpW(c)*cpH(c)?2:0);
/* the best spot for a piece: most lines cleared, then the snuggest fit against blocks and walls */
function cpBestSpot(c){let best=null,bs=-1;for(let y=0;y<CP_N;y++)for(let x=0;x<CP_N;x++){if(!cpFits(c,x,y))continue;const b=cp.board.slice();c.forEach(([dx,dy])=>b[(y+dy)*CP_N+x+dx]=9);const l=cpLines(b);
 let touch=0;c.forEach(([dx,dy])=>{const X=x+dx,Y=y+dy;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,bb])=>{const nx=X+a,ny=Y+bb;if(nx<0||ny<0||nx>=CP_N||ny>=CP_N||(cp.board[ny*CP_N+nx]))touch++;});});
 const sc=(l.rows.length+l.cols.length)*100+touch;if(sc>bs){bs=sc;best=x+','+y;}}return best;}
const cpFits=(cells,cx,cy,b=cp.board)=>cells.every(([x,y])=>{const X=cx+x,Y=cy+y;return X>=0&&Y>=0&&X<CP_N&&Y<CP_N&&!b[Y*CP_N+X];});
const cpAnyFit=cells=>{for(let y=0;y<CP_N;y++)for(let x=0;x<CP_N;x++)if(cpFits(cells,x,y))return true;return false;};
/* a new set of three is always playable to the end: there is an order and spots where all three fit (counting the lines they clear) */
function cpAllFit(board,pieces){if(!pieces.length)return true;for(let k=0;k<pieces.length;k++){const c=pieces[k],rest=pieces.filter((_,i)=>i!==k);for(let y=0;y<CP_N;y++)for(let x=0;x<CP_N;x++){if(!cpFits(c,x,y,board))continue;const b=board.slice();c.forEach(([dx,dy])=>b[(y+dy)*CP_N+x+dx]=9);const l=cpLines(b);l.rows.forEach(r=>{for(let j=0;j<CP_N;j++)b[r*CP_N+j]=0;});l.cols.forEach(q=>{for(let j=0;j<CP_N;j++)b[j*CP_N+q]=0;});if(cpAllFit(b,rest))return true;}}return false;}
function cpRefill(){const pick=list=>({cells:list[Math.floor(Math.random()*list.length)],color:1+Math.floor(Math.random()*CP_COLORS)});const small=CP_SHAPES.filter(c=>c.length<=3);
 for(let t=0;t<60;t++){const tray=[0,1,2].map(()=>pick(t<40?CP_SHAPES:small));if(cpAllFit(cp.board,tray.map(p=>p.cells))){cp.tray=tray;return;}}
 const one=CP_SHAPES.reduce((a,c)=>c.length<a.length?c:a);cp.tray=[0,1,2].map(()=>({cells:one,color:1+Math.floor(Math.random()*CP_COLORS)}));}
function cpLines(b){const rows=[],cols=[];for(let i=0;i<CP_N;i++){let r=true,c=true;for(let j=0;j<CP_N;j++){if(!b[i*CP_N+j])r=false;if(!b[j*CP_N+i])c=false;}if(r)rows.push(i);if(c)cols.push(i);}return {rows,cols};}

/* ── screens ── */
function cubepop(){current='cubepop';if(!cp)cp=state.cubeGame&&!state.cubeGame.over?state.cubeGame:null;
 render(`<div class="app-page cp-page cp-title"><div class="cp-float" aria-hidden="true">${[['8%','14%',1,'-12'],['78%','10%',3,'18'],['14%','62%',5,'24'],['80%','58%',2,'-20'],['46%','80%',6,'8']].map(([l,t,c,r])=>`<i class="cp-j c${c}" style="left:${l};top:${t};transform:rotate(${r}deg)"></i>`).join('')}</div>
 <div class="cp-logo"><span>${[...'CUBE'].map((ch,i)=>`<em class="c${i+1}">${ch}</em>`).join('')}</span><b>POP</b></div>
 ${cpBest()?`<p class="cp-tbest"><svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z" fill="currentColor"/></svg>${cpBest().toLocaleString()}</p>`:''}
 ${B('cp-start','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 12c0-2.2 1.6-3.8 3.6-3.8 3.4 0 4.4 7.6 7.8 7.6 2 0 3.6-1.6 3.6-3.8s-1.6-3.8-3.6-3.8c-3.4 0-4.4 7.6-7.8 7.6-2 0-3.6-1.6-3.6-3.8z" transform="translate(-3.5 0)" fill="none" stroke="currentColor" stroke-width="2.4"/></svg><span>Classic</span>','class="cp-mint"')}</div>`,'white');}
function cpGame(){current='cubepop';
 render(`<div class="app-page cp-page cp-game"><header class="cp-head"><span class="cp-best"><svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z" fill="currentColor"/></svg>${Math.max(cpBest(),cp.score).toLocaleString()}</span>${B('cp-menu','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 7h14M5 12h14M5 17h14"/></svg>','aria-label="메뉴"')}</header>
 <div class="cp-score" id="cp-score">${cp.score.toLocaleString()}</div>
 <div class="cp-board" id="cp-board">${cp.board.map((v,i)=>`<i data-i="${i}" class="cp-c${v?' c'+v:''}"></i>`).join('')}</div>
 <div class="cp-tray">${cp.tray.map((p,s)=>`<div class="cp-slot" data-s="${s}">${p?cpPieceHtml(p,'cp-mini')+`<em class="cp-pts">+${cpPts(p.cells)}</em>`:''}</div>`).join('')}</div><div class="cp-fx" id="cp-fx"></div></div>`,'white');
 S.querySelectorAll('.cp-slot').forEach(el=>el.addEventListener('pointerdown',cpDown));}
const cpPieceHtml=(p,cls)=>`<div class="cp-piece ${cls}" style="--w:${cpW(p.cells)};--h:${cpH(p.cells)}">${p.cells.map(([x,y])=>`<i class="cp-c c${p.color}" style="grid-column:${x+1};grid-row:${y+1}"></i>`).join('')}</div>`;

/* ── dragging ── */
function cpGeo(){const root=S.querySelector('.cp-game'),rr=root.getBoundingClientRect(),k=rr.width/root.offsetWidth;const c0=S.querySelector('.cp-board [data-i="0"]').getBoundingClientRect(),c1=S.querySelector('.cp-board [data-i="1"]').getBoundingClientRect();
 return {root,rr,k,bx:(c0.left-rr.left)/k,by:(c0.top-rr.top)/k,size:c0.width/k,pitch:(c1.left-c0.left)/k};}
function cpDown(e){const s=Number(e.currentTarget.dataset.s),p=cp.tray[s];if(!p||cp.over||cpDrag)return;e.preventDefault();e.stopPropagation();
 const g=cpGeo(),el=document.createElement('div');el.className='cp-dragwrap';el.style.setProperty('--cs',g.size+'px');el.style.setProperty('--gap',(g.pitch-g.size)+'px');el.innerHTML=cpPieceHtml(p,'cp-big');g.root.appendChild(el);
 e.currentTarget.classList.add('lift');const tip=cpBestSpot(p.cells);cpTip(tip,p);
 cpDrag={s,p,el,g,slot:e.currentTarget,at:null,pid:e.pointerId,tip};
 try{e.currentTarget.setPointerCapture(e.pointerId);}catch{}cpMove(e);
 e.currentTarget.addEventListener('pointermove',cpMove);e.currentTarget.addEventListener('pointerup',cpUp);e.currentTarget.addEventListener('pointercancel',cpUp);}
function cpMove(e){const d=cpDrag;if(!d)return;e.preventDefault();const {g,p}=d,w=cpW(p.cells)*g.pitch,h=cpH(p.cells)*g.pitch;
 const lx=(e.clientX-g.rr.left)/g.k-w/2,ly=(e.clientY-g.rr.top)/g.k-h-56;d.el.style.transform=`translate(${lx}px,${ly}px)`;
 const cx=Math.round((lx-g.bx)/g.pitch),cy=Math.round((ly-g.by)/g.pitch),ok=cpFits(p.cells,cx,cy);const key=ok?cx+','+cy:null;if(key===d.at)return;d.at=key;
 S.querySelectorAll('.cp-board .ghost').forEach(c=>c.className='cp-c');S.querySelectorAll('.cp-board .hot').forEach(c=>c.classList.remove('hot'));cpTip(d.tip,p);
 if(!ok)return;const b=cp.board.slice();p.cells.forEach(([x,y])=>{const i=(cy+y)*CP_N+cx+x;b[i]=p.color;const c=S.querySelector(`.cp-board [data-i="${i}"]`);c.className='cp-c ghost c'+p.color;});
 const {rows,cols}=cpLines(b);rows.forEach(r=>{for(let j=0;j<CP_N;j++)S.querySelector(`.cp-board [data-i="${r*CP_N+j}"]`).classList.add('hot');});cols.forEach(c=>{for(let j=0;j<CP_N;j++)S.querySelector(`.cp-board [data-i="${j*CP_N+c}"]`).classList.add('hot');});
 }
/* the predicted spot stays hidden; it only decides the bonus on drop */
function cpTip(){}
function cpUp(){const d=cpDrag;if(!d)return;cpDrag=null;['pointermove','pointerup','pointercancel'].forEach(t=>d.slot.removeEventListener(t,t==='pointermove'?cpMove:cpUp));d.el.remove();d.slot.classList.remove('lift');S.querySelectorAll('.cp-board .tip').forEach(c=>c.classList.remove('tip'));
 if(!d.at){S.querySelectorAll('.cp-board .ghost').forEach(c=>c.className='cp-c');S.querySelectorAll('.cp-board .hot').forEach(c=>c.classList.remove('hot'));return;}const [cx,cy]=d.at.split(',').map(Number);cpPlace(d.s,cx,cy,d.at===d.tip);}
function cpPlace(s,cx,cy,onTip=false){const p=cp.tray[s];p.cells.forEach(([x,y])=>cp.board[(cy+y)*CP_N+cx+x]=p.color);cp.tray[s]=null;const base=cpPts(p.cells),tipBonus=onTip?base:0;cp.score+=base+tipBonus;let gained=base+tipBonus;
 const {rows,cols}=cpLines(cp.board),n=rows.length+cols.length,clear=new Set();rows.forEach(r=>{for(let j=0;j<CP_N;j++)clear.add(r*CP_N+j);});cols.forEach(c=>{for(let j=0;j<CP_N;j++)clear.add(j*CP_N+c);});
 let fx='';if(n){cp.combo++;const gain=n*10*n+(cp.combo>1?(cp.combo-1)*10:0);cp.score+=gain;gained+=gain;clear.forEach(i=>cp.board[i]=0);fx=n>1?`${n}줄!`:cp.combo>1?`콤보 ${cp.combo}`:'';if(cp.board.every(v=>!v)){cp.score+=300;gained+=300;fx='올클리어!';}}else cp.combo=0;
 if(onTip)fx=fx||'굿 플레이!';
 if(cp.tray.every(x=>!x))cpRefill();cp.over=!cp.tray.some(x=>x&&cpAnyFit(x.cells));if(cp.score>cpBest())state.cubeBest=cp.score;state.cubeGame=cp;save();cpStore();
 const cleared=[...clear];cpGame();cleared.forEach(i=>{const c=S.querySelector(`.cp-board [data-i="${i}"]`);c.classList.add('pop','c'+(p.color));const done=()=>{if(c.classList.contains('pop'))c.className='cp-c';};c.addEventListener('animationend',done,{once:true});setTimeout(done,480);});
 {const f=$('#cp-fx');f.innerHTML=(fx?`<b>${fx}</b>`:'')+`<span>+${gained}</span>`;f.className='cp-fx show'+(fx?'':' small');}
 if(cp.over)setTimeout(cpOver,cleared.length?500:250);}
function cpOver(){if(current!=='cubepop'||!S.querySelector('.cp-game'))return;const g=S.querySelector('.cp-game');g.classList.add('done');
 g.insertAdjacentHTML('beforeend','<div class="cp-nospace"><i></i><b>놓을 자리가 없어요</b></div>');
 setTimeout(()=>{if(!S.querySelector('.cp-game.done'))return;const best=cpBest(),isBest=cp.score>=best&&cp.score>0;
  g.insertAdjacentHTML('beforeend',`<div class="cp-result"><p>${isBest?'최고 기록!':'점수'}</p><b>${cp.score.toLocaleString()}</b><span>최고 점수 ${best.toLocaleString()}</span>${B('cp-again','다시 하기','class="cp-mint"')}${B('cp-home','메인으로','class="cp-ghostbtn"')}</div>`);},1300);}
function cpMenu(){const g=S.querySelector('.cp-game');if(!g||g.querySelector('.cp-result'))return;g.insertAdjacentHTML('beforeend',`<div class="cp-result menu"><p>일시 정지</p>${B('cp-resume','계속하기','class="cp-mint"')}${B('cp-again','다시 시작','class="cp-ghostbtn"')}${B('cp-home','메인으로','class="cp-ghostbtn"')}</div>`);}
Object.assign(extraActions,{cubepop,'cp-start':()=>{if(!cp||cp.over)cpNew();cpGame();},'cp-again':()=>{cpNew();cpGame();},'cp-home':()=>{if(cp?.over)cp=null;cubepop();},'cp-menu':cpMenu,'cp-resume':()=>S.querySelector('.cp-result')?.remove()});
extraRoutes.cubepop=cubepop;
/* App Store: the two promo cards live on 투데이 only; 게임 lists 큐브 팝 alone */
{const base=appstore;appstore=function(){const r=base.apply(this,arguments);const tab=typeof detailStoreTab==='string'?detailStoreTab:'';
 if(tab&&tab!=='today')S.querySelectorAll('.detail-store-promos').forEach(p=>p.remove());
 if(tab==='games')S.querySelectorAll('.detail-store-content .store-row').forEach(row=>{if(!row.querySelector('[data-id="cubepop"]'))row.remove();});
 return r;};}
