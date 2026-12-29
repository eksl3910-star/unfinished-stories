/* AssistiveTouch: the iPhone's on-screen button (설정 → 손쉬운 사용 → AssistiveTouch). On Android phones (Galaxy and others)
   swiping up from the bottom edge is taken by the phone itself, so the home bar could not be used; this button reaches
   Home, the app switcher, Control Center, notifications, screenshots and the lock screen with a tap.
   It is offered once on the consent screen (off unless the player turns it on) and can be switched later in Settings. */
(()=>{
/* 시즌3(2026-12-25): 설치한 앱에서는 아래에서 쓸어 올리면 진짜 앱이 꺼진다. 고른 적이 없으면 켜 둔다(설정 → 손쉬운 사용에서 끈다) */
const on=()=>prefs.assistiveTouch===undefined?document.documentElement.classList.contains('s3-tapbar'):prefs.assistiveTouch===true;
/* 세컨폰이 앞에 떠 있으면 그 화면 */
const second=()=>{const r=document.getElementById('s3-root');return r&&r.firstElementChild&&!r.classList.contains('away')&&!r.classList.contains('ovonly')?r:null;};
const css=`.at-btn{position:absolute;z-index:65;width:52px;height:52px;border-radius:14px;background:rgba(30,30,30,.55);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);display:grid;place-items:center;touch-action:none;cursor:pointer;opacity:.62;transition:opacity .2s,left .22s,top .22s}
#s3-root:not(:empty):not(.away):not(.ovonly)~.at-btn{z-index:9100}#s3-root:not(:empty):not(.away):not(.ovonly)~.at-menu-veil{z-index:9101}
.at-btn.dragging{transition:opacity .2s}.at-btn:active,.at-btn.dragging{opacity:.95}
.at-btn i{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.28);display:grid;place-items:center}
.at-btn i::after{content:'';width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.55)}
.at-menu-veil{position:absolute;inset:0;z-index:66;background:rgba(0,0,0,.08)}
.at-menu{position:absolute;left:50%;top:50%;width:230px;height:230px;margin:-115px 0 0 -115px;border-radius:30px;background:rgba(28,28,30,.82);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);padding:10px;color:#fff;animation:at-pop .16s ease-out}
@keyframes at-pop{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}
.at-item{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border:0;background:none;color:#fff;font:500 11px/1.2 -apple-system,BlinkMacSystemFont,sans-serif;cursor:pointer;padding:0;text-align:center}
.at-item svg{width:30px;height:30px;stroke:#fff;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.at-item:active{opacity:.6}
.onb-at{margin:2px 0 12px;padding:10px 12px;border-radius:12px;background:rgba(120,120,128,.12)}
.onb-at label{display:flex;gap:10px;align-items:flex-start;cursor:pointer}
.onb-at input{position:absolute;opacity:0;pointer-events:none}
.onb-at .onb-perm-copy small{display:block}`;
const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
const ico={
 notif:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 9h8M8 13h5"/></svg>',
 control:'<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="3"/><circle cx="16" cy="16" r="3"/><path d="M14 8h6M4 16h6"/></svg>',
 home:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/></svg>',
 switcher:'<svg viewBox="0 0 24 24"><rect x="3" y="6" width="8" height="12" rx="2"/><rect x="13" y="6" width="8" height="12" rx="2"/></svg>',
 shot:'<svg viewBox="0 0 24 24"><path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"/><circle cx="12" cy="12" r="2.5"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'};
const ITEMS=[['notif','알림 센터',1,2],['control','제어 센터',3,2],['home','홈',2,3],['switcher','앱 전환',2,1],['shot','스크린샷',1,3],['lock','잠금 화면',3,3]];
const glass=()=>document.querySelector('.glass');
const ready=()=>typeof state!=='undefined'&&!!state.birthday&&(typeof noticeDone!=='function'||noticeDone());
function closeMenu(){glass()?.querySelector('.at-menu-veil')?.remove();}
function act(k){closeMenu();const r=second();
 if(r&&k!=='shot'){const ov=r.querySelector('.ov');if(ov&&!ov.hidden)return;/* 장면이 떠 있으면 그 장면이 먼저 */
  if(k==='home'){r.querySelector('.home-bar')?.click();return;}
  if(k==='control'&&r.querySelector('.status')){r.querySelector('.status').click();return;}
  if(!r.querySelector('.home-bar'))return;window.S3App?.closePhone();}
 if(k==='home'){if(typeof deviceUnlocked!=='undefined'&&!deviceUnlocked)return passcode();if(typeof routeHomeGesture==='function')routeHomeGesture();else home();}
 else if(k==='switcher'){if(typeof deviceUnlocked!=='undefined'&&!deviceUnlocked)return passcode();recentApps();}
 else if(k==='control')controlCenter();
 else if(k==='notif')notificationCenter();
 else if(k==='shot'){if(typeof extraActions['control-screenshot']==='function'){if(!O.hidden)closeOverlay();setTimeout(()=>extraActions['control-screenshot'](),120);}}
 else if(k==='lock')lock();}
function openMenu(){const g=glass();if(!g||g.querySelector('.at-menu-veil'))return;const veil=document.createElement('div');veil.className='at-menu-veil';
 veil.innerHTML=`<div class="at-menu" role="menu">${ITEMS.map(([k,t,c,r])=>`<button type="button" class="at-item" data-at="${k}" role="menuitem" style="grid-column:${c};grid-row:${r}">${ico[k]}<span>${t}</span></button>`).join('')}</div>`;
 veil.addEventListener('click',e=>{const b=e.target.closest('[data-at]');if(b){e.stopPropagation();act(b.dataset.at);return;}if(!e.target.closest('.at-menu'))closeMenu();});
 g.appendChild(veil);}
function place(btn){const g=glass();if(!g)return;const W=g.clientWidth,H=g.clientHeight,p=prefs.assistivePos||{side:'right',y:.36};/* 답장 선택지(화면 아래 절반)를 가리지 않게 위쪽(2026-12-25) */
 const y=Math.min(H-52-70,Math.max(60,p.y*H));btn.style.top=y+'px';btn.style.left=(p.side==='left'?8:W-52-8)+'px';}
function sync(){const g=glass();if(!g)return;let btn=g.querySelector('.at-btn');
 if(!on()||!ready()){btn?.remove();closeMenu();return;}
 if(!btn){btn=document.createElement('div');btn.className='at-btn';btn.setAttribute('role','button');btn.setAttribute('aria-label','AssistiveTouch');btn.innerHTML='<i></i>';g.appendChild(btn);place(btn);
  let d=null;
  btn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const r=btn.getBoundingClientRect(),gr=g.getBoundingClientRect(),k=gr.width/g.offsetWidth||1;d={id:e.pointerId,x:e.clientX,y:e.clientY,ox:(e.clientX-r.left)/k,oy:(e.clientY-r.top)/k,gr,k,moved:false};try{btn.setPointerCapture(e.pointerId);}catch{}});
  btn.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;e.stopPropagation();if(!d.moved&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return;d.moved=true;btn.classList.add('dragging');
   const x=(e.clientX-d.gr.left)/d.k-d.ox,y=(e.clientY-d.gr.top)/d.k-d.oy;btn.style.left=Math.max(0,Math.min(g.clientWidth-52,x))+'px';btn.style.top=Math.max(40,Math.min(g.clientHeight-52-40,y))+'px';});
  const up=e=>{if(!d||e.pointerId!==d.id)return;e.stopPropagation();const moved=d.moved;d=null;btn.classList.remove('dragging');
   if(!moved){openMenu();return;}const left=parseFloat(btn.style.left)+26<g.clientWidth/2;prefs.assistivePos={side:left?'left':'right',y:parseFloat(btn.style.top)/g.clientHeight};savePrefs();place(btn);};
  btn.addEventListener('pointerup',up);btn.addEventListener('pointercancel',up);
  ['click','touchstart','touchend'].forEach(t=>btn.addEventListener(t,e=>e.stopPropagation(),{passive:t!=='click'}));}
 else if(btn!==g.lastElementChild&&!g.querySelector('.at-menu-veil'))g.appendChild(btn);}
window.stAssistiveSync=sync;setInterval(sync,800);addEventListener('resize',()=>{const b=glass()?.querySelector('.at-btn');if(b)place(b);});
/* Settings → 손쉬운 사용: an AssistiveTouch row under the existing ones */
if(typeof simpleSetting==='function'){const ss0=simpleSetting;simpleSetting=function(id,title){const r=ss0.apply(this,arguments);if(id!=='accessibility')return r;
 const grp=S.querySelector('.ios-row[data-id="accessibility-0"]')?.parentElement;
 grp?.insertAdjacentHTML('beforeend',B('at-toggle',`<span>AssistiveTouch</span>${toggleUI(on())}`,'class="ios-row"'));return r;};}
extraActions['at-toggle']=(id,el)=>{prefs.assistiveTouch=!on();savePrefs();el?.querySelector('.toggle')?.classList.toggle('on',on());sync();};
/* the consent screen at the start: offered, off unless chosen */
if(typeof openExperienceConsent==='function'){const oc0=openExperienceConsent;openExperienceConsent=function(){const r=oc0.apply(this,arguments);const det=O.querySelector('.consent-details');
 if(det&&!O.querySelector('#consent-assist')){det.insertAdjacentHTML('afterend',`<div class="onb-perm onb-at"><label><input type="checkbox" id="consent-assist" ${on()?'checked':''}><span class="onb-check" aria-hidden="true"></span><span class="onb-perm-copy"><b>가상 홈 버튼 (AssistiveTouch)</b><small>화면에 떠 있는 회색 버튼을 눌러 홈 화면으로 갈 수 있어요. 나중에 설정 → 손쉬운 사용에서 바꿀 수 있어요.</small></span></label></div>`);
  O.querySelector('#consent-assist')?.addEventListener('change',e=>{prefs.assistiveTouch=!!e.target.checked;savePrefs();});}return r;};}
})();
