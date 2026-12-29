/* Android tutorial: the first time an Android player reaches the home screen, the iPhone gestures this game uses are shown on
   the real screen, one at a time: the part of the screen is lit, a finger shows the motion, and a short line says what it does.
   건너뛰기 ends it at any step; the last step offers AssistiveTouch (on Galaxy and other phones the phone itself takes the swipe
   up from the bottom edge). Shown once per browser. While in testing it runs only with 테스터 모드 (lab.js); ?tutorial in the address
   shows it again on any phone. */
(()=>{if(!window.TUS_LAB)return;
const DONE='tus-tutorial-android-v1';
const android=/Android/i.test(navigator.userAgent||'');
let force=false;try{const u=new URL(location.href);if(u.searchParams.has('tutorial')){force=true;u.searchParams.delete('tutorial');history.replaceState(null,'',u.pathname+(u.search||'')+u.hash);}}catch(e){}
const done=()=>{try{return localStorage.getItem(DONE)==='1';}catch(e){return false;}};
const tr=k=>{try{return I18N.t(k);}catch(e){return k;}};
/* each step: where to light [x, y, w, h] in the phone's own px (a function of its size), the finger's path, and the lines */
const STEPS=[
 {hole:null,title:'안드로이드에서 플레이하시나요?',text:['이 게임은 아이폰 화면으로 진행돼요.','꼭 필요한 조작만 짧게 알려 드릴게요.'],next:'시작'},
 {hole:(w,h,bar)=>bar||[w/2-80,h-30,160,24],move:'up',title:'홈으로 가기',text:['화면 맨 아래 막대를','위로 쓸어 올리면 홈 화면으로 돌아가요.']},
 {hole:(w,h,bar)=>bar||[w/2-80,h-30,160,24],move:'up-hold',title:'최근 사용한 앱',text:['위로 쓸어 올린 채 잠깐 멈추면','최근에 쓴 앱이 모여 보여요.']},
 {hole:(w)=>[w*.6,0,w*.4,54],move:'down',title:'제어 센터',text:['오른쪽 위에서 아래로 쓸어 내리면 제어 센터가 열려요.','스크린샷과 방해금지 모드도 여기 있어요.']},
 {hole:(w)=>[0,0,w*.6,54],move:'down',title:'알림',text:['왼쪽 위에서 아래로 쓸어 내리면','받은 알림을 모아 볼 수 있어요.']},
 {hole:(w,h)=>[14,h*.2,w-28,h*.5],move:'side',title:'홈 화면 넘기기',text:['홈 화면을 옆으로 넘기면','다른 앱이 더 있어요.']},
 {hole:null,title:'홈으로 잘 안 가진다면',text:['갤럭시 등 일부 휴대폰은 아래에서 위로 쓸어 올리는 동작을 휴대폰이 먼저 가져가요.','화면 위에 떠 있는 버튼(AssistiveTouch)을 켜면 눌러서 홈·제어 센터·스크린샷을 쓸 수 있어요.'],assist:true}];


if(!android)STEPS.splice(0,1,{hole:null,title:'조작 안내를 볼까요?',text:['이 게임은 아이폰 화면으로 진행돼요.','꼭 필요한 조작만 짧게 알려 드릴게요.'],ask:true});
/* 시즌3: 설치한 앱에서는 아래에서 쓸어 올리면 앱이 꺼진다. 쓸어 올리라고 알려 줘서 게임이 자꾸 꺼졌다(2026-12-25) → 누르는 방법과 회색 버튼을 알려 준다 */
const TAP=new URLSearchParams(location.search).has('tapbar')||((window.S3_AS_APP?S3_AS_APP():window.S3_INSTALLED)&&matchMedia('(pointer: coarse)').matches);
if(TAP){STEPS.splice(1,2,{hole:(w,h,bar)=>bar||[w/2-80,h-32,160,32],move:'tap',title:'홈으로 가기',text:['화면 맨 아래를 톡 누르면 홈 화면으로 돌아가요.','위로 쓸어 올리면 게임이 꺼져요.']},
 {hole:(w,h)=>{const b=document.querySelector('.glass .at-btn');return b?[b.offsetLeft-4,b.offsetTop-4,60,60]:null;},move:'tap',title:'회색 버튼',text:['회색 버튼을 눌러도 홈으로 갈 수 있어요.','끌어서 옮길 수 있고, 설정 → 손쉬운 사용에서 끌 수 있어요.']});
 STEPS.pop();STEPS[STEPS.length-1].next='완료';STEPS[STEPS.length-1].last=true;}
let el=null,step=0;
/* behind the card the real screen does what the finger shows, again and again: 최근 앱, 제어 센터 and 알림 open and close,
   the home screen turns a page and back. Each round: the finger moves, the screen opens, stays a moment, closes. */
/* with nothing opened yet the switcher would stay empty: Settings is opened once (it changes nothing in the story) */
const seedRecent=()=>{try{if(typeof recentViews!=="undefined"&&!recentViews.size){showApp("settings");home();}}catch(e){}};
const DEMO={2:[()=>{seedRecent();recentApps();},()=>{closeOverlay();home();}],3:[()=>controlCenter(),()=>closeOverlay()],4:[()=>notificationCenter(),()=>closeOverlay()],
 5:[()=>launcherSwipe('next-page'),()=>launcherSwipe('prev-page')]};
let demoT=[],demoOn=null;
if(TAP)delete DEMO[2];
function stopDemo(){demoT.forEach(clearTimeout);demoT=[];if(demoOn!=null){try{DEMO[demoOn][1]();}catch(e){}demoOn=null;}}
function runDemo(){stopDemo();const d=DEMO[step];if(!d)return;const at=step;
 const round=()=>{if(!el||step!==at)return;const fg=el.querySelector('.tut-finger');if(fg){fg.classList.remove('go');void fg.offsetWidth;fg.classList.add('go');}
  demoT.push(setTimeout(()=>{try{d[0]();demoOn=at;}catch(e){}},1150));
  demoT.push(setTimeout(()=>{try{d[1]();}catch(e){}demoOn=null;},2900));
  demoT.push(setTimeout(round,3600));};
 demoT.push(setTimeout(round,400));}
function close(save=true){stopDemo();if(save)try{localStorage.setItem(DONE,'1');}catch(e){}el?.remove();el=null;}
function draw(){const host=document.querySelector('.glass');if(!host)return close(false);const W=host.clientWidth,H=host.clientHeight,s=STEPS[step];el.classList.toggle('demo',!!DEMO[step]);
 let bar=null;const hb=[...host.querySelectorAll('.home-indicator')].find(x=>x.offsetParent!==null);if(hb){const r=hb.getBoundingClientRect(),g=host.getBoundingClientRect();const cx=r.left-g.left+r.width/2,cy=r.top-g.top+r.height/2;bar=[cx-80,cy-16,160,32];}
 const hole=s.hole?s.hole(W,H,bar):null,low=hole&&hole[1]>H*.5;
 el.innerHTML=`${hole?`<div class="tut-hole" style="left:${hole[0]}px;top:${hole[1]}px;width:${hole[2]}px;height:${hole[3]}px"></div>`:'<div class="tut-dim"></div>'}
 ${hole&&s.move?`<i class="tut-finger ${s.move}${DEMO[step]?' once':''}" style="left:${hole[0]+hole[2]/2-22}px;top:${s.move==='down'?hole[1]+4:s.move==='side'||s.move==='tap'?hole[1]+hole[3]/2-22:hole[1]-6}px"></i>`:''}
 <div class="tut-card ${hole?(low?'top':'bottom'):'mid'}" role="dialog" aria-modal="true"><div class="tut-head"><small>${step+1} / ${STEPS.length}</small><button type="button" class="tut-skip" data-t="skip">${esc(tr('건너뛰기'))}</button></div><b>${esc(tr(s.title))}</b>${s.text.map(t=>`<p>${esc(tr(t))}</p>`).join('')}
  <div class="tut-btns">${s.ask?`<button type="button" data-t="no">${esc(tr('괜찮아요'))}</button><button type="button" class="pri" data-t="next">${esc(tr('볼게요'))}</button>`:s.assist?`<button type="button" data-t="no">${esc(tr('괜찮아요'))}</button><button type="button" class="pri" data-t="on">${esc(tr('켜고 시작하기'))}</button>`:`${step?`<button type="button" data-t="back">${esc(tr('이전'))}</button>`:''}<button type="button" class="pri" data-t="next">${esc(tr(s.next||'다음'))}</button>`}</div></div>`;}
function open(){if(el)return;const host=document.querySelector('.glass');if(!host)return;el=document.createElement('div');el.className='tut-layer';step=0;host.append(el);
 el.addEventListener('click',e=>{const b=e.target.closest('[data-t]');e.stopPropagation();if(!b)return;const t=b.dataset.t;
  if(t==='skip'||t==='no')return close();
  if(t==='on'){try{prefs.assistiveTouch=true;savePrefs();}catch(e){}return close();}
  if(t==='next'&&STEPS[step].last)return close();
  stopDemo();if(t==='back')step=Math.max(0,step-1);else step=Math.min(STEPS.length-1,step+1);draw();runDemo();});
 ['pointerdown','pointerup','touchstart','touchend'].forEach(ev=>el.addEventListener(ev,e=>e.stopPropagation()));
 draw();}
/* wait for the home screen after the first unlock (not over the start screen, notice, lock screen or an open sheet) */
const ready=()=>typeof current!=='undefined'&&current==='home'&&typeof deviceUnlocked!=='undefined'&&deviceUnlocked&&typeof noticeDone==='function'&&noticeDone()&&(typeof O==='undefined'||O.hidden)&&!document.querySelector('#s3-root .ov:not([hidden])')&&!(window.S3Cal&&S3Cal.open);/* 시즌3: 이야기 장면이나 캘린더가 떠 있을 때는 그 위를 덮지 않는다 */
const tick=setInterval(()=>{if(el){if(!document.body.contains(el))el=null;return;}if(done()&&!force)return clearInterval(tick);if(ready()){force=false;open();}},700);
window.addEventListener('resize',()=>{if(el&&!demoOn)draw();});
const css=document.createElement('style');css.textContent=`.tut-layer{position:absolute;inset:0;z-index:2147483000;font-family:-apple-system,'SF Pro Text','Apple SD Gothic Neo','Malgun Gothic',sans-serif;color:#111}
.tut-dim{position:absolute;inset:0;background:rgba(0,0,0,.72)}
.tut-layer.demo .tut-hole{box-shadow:0 0 0 2px rgba(255,255,255,.9),0 0 0 9999px rgba(0,0,0,.4)}
.tut-layer .tut-finger.once{animation:none;opacity:0}.tut-layer .tut-finger.once.go{animation-duration:1.15s;animation-iteration-count:1;animation-fill-mode:forwards}
.tut-layer .tut-finger.once.up-hold.go{animation-name:tut-uphold}.tut-layer .tut-finger.once.down.go{animation-name:tut-down}.tut-layer .tut-finger.once.side.go{animation-name:tut-side}
.tut-hole{position:absolute;border-radius:16px;box-shadow:0 0 0 2px rgba(255,255,255,.9),0 0 0 9999px rgba(0,0,0,.72);pointer-events:none;transition:all .25s ease}
.tut-head{display:flex;justify-content:space-between;align-items:center}.tut-skip{border:0;background:none;color:#8e8e93;font-size:13.5px;font-weight:600;padding:4px 0 4px 10px}
.tut-card{position:absolute;left:18px;right:18px;background:#fff;border-radius:20px;padding:18px 18px 14px;box-shadow:0 12px 30px rgba(0,0,0,.35)}
.tut-card.mid{top:50%;transform:translateY(-50%)}.tut-card.bottom{bottom:96px}.tut-card.top{top:120px}
.tut-card small{color:#8e8e93;font-size:12px}.tut-card b{display:block;font-size:18px;margin:4px 0 8px}.tut-card p{margin:0 0 2px;font-size:14.5px;line-height:1.5;color:#333}
.tut-btns{display:flex;gap:8px;margin-top:14px}.tut-btns button{flex:1;height:44px;border:0;border-radius:12px;background:#f2f2f7;color:#111;font-size:15px;font-weight:600}.tut-btns button.pri{background:#007aff;color:#fff}
.tut-finger{position:absolute;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 0 0 6px rgba(255,255,255,.25);pointer-events:none}
.tut-finger.up{animation:tut-up 1.6s ease-in-out infinite}.tut-finger.up-hold{animation:tut-uphold 2.2s ease-in-out infinite}.tut-finger.down{animation:tut-down 1.6s ease-in-out infinite}.tut-finger.side{animation:tut-side 1.8s ease-in-out infinite}
.tut-finger.tap{animation:tut-tap 1.2s ease-in-out infinite}@keyframes tut-tap{0%,100%{transform:scale(1.15);opacity:.35}45%{transform:scale(.8);opacity:1}}
@keyframes tut-up{0%{transform:translateY(0);opacity:0}15%{opacity:1}70%{transform:translateY(-150px);opacity:1}100%{transform:translateY(-150px);opacity:0}}
@keyframes tut-uphold{0%{transform:translateY(0);opacity:0}12%{opacity:1}45%,80%{transform:translateY(-110px) scale(.92);opacity:1}100%{transform:translateY(-110px);opacity:0}}
@keyframes tut-down{0%{transform:translateY(0);opacity:0}15%{opacity:1}70%{transform:translateY(150px);opacity:1}100%{transform:translateY(150px);opacity:0}}
@keyframes tut-side{0%{transform:translateX(90px);opacity:0}15%{opacity:1}70%{transform:translateX(-90px);opacity:1}100%{transform:translateX(-90px);opacity:0}}`;document.head.append(css);
if(typeof I18N!=='undefined'){const T=[['건너뛰기','スキップ','跳过','Skip'],['다음','次へ','下一步','Next'],['이전','戻る','上一步','Back'],['시작','はじめる','开始','Start'],['괜찮아요','大丈夫です','不用了','No thanks'],['볼게요','見る','看看','Show me'],['완료','完了','完成','Done'],['조작 안내를 볼까요?','操作ガイドを見ますか？','要看操作指南吗？','See how to play?'],['켜고 시작하기','オンにして始める','开启并开始','Turn on and start'],
 ['안드로이드에서 플레이하시나요?','Androidでプレイしていますか？','你在用安卓手机玩吗？','Playing on Android?'],['이 게임은 아이폰 화면으로 진행돼요.','このゲームはiPhoneの画面で進みます。','这个游戏以iPhone界面进行。','This game runs on an iPhone screen.'],['꼭 필요한 조작만 짧게 알려 드릴게요.','必要な操作だけ手短にご案内します。','只简单介绍必要的操作。','Here are the few moves you’ll need.'],
 ['홈으로 가기','ホームに戻る','回到主屏幕','Going home'],['화면 맨 아래 막대를','画面のいちばん下のバーを','把屏幕最下方的横条','Swipe the bar at the very bottom'],['위로 쓸어 올리면 홈 화면으로 돌아가요.','上にスワイプするとホーム画面に戻ります。','向上滑动即可回到主屏幕。','up to go back to the home screen.'],
 ['최근 사용한 앱','最近使ったアプリ','最近使用的应用','Recent apps'],['위로 쓸어 올린 채 잠깐 멈추면','上にスワイプしたまま少し止めると','向上滑动后稍作停留','Swipe up and pause for a moment'],['최근에 쓴 앱이 모여 보여요.','最近使ったアプリが並びます。','就能看到最近用过的应用。','to see the apps you used recently.'],
 ['제어 센터','コントロールセンター','控制中心','Control Center'],['오른쪽 위에서 아래로 쓸어 내리면 제어 센터가 열려요.','右上から下にスワイプするとコントロールセンターが開きます。','从右上角向下滑动可打开控制中心。','Swipe down from the top right to open Control Center.'],['스크린샷과 방해금지 모드도 여기 있어요.','スクリーンショットとおやすみモードもここにあります。','截屏和勿扰模式也在这里。','Screenshots and Do Not Disturb are here too.'],
 ['알림','通知','通知','Notifications'],['왼쪽 위에서 아래로 쓸어 내리면','左上から下にスワイプすると','从左上角向下滑动','Swipe down from the top left'],['받은 알림을 모아 볼 수 있어요.','届いた通知をまとめて見られます。','可以查看收到的通知。','to see all your notifications.'],
 ['홈 화면 넘기기','ホーム画面をめくる','翻动主屏幕','Home screen pages'],['홈 화면을 옆으로 넘기면','ホーム画面を横にめくると','左右滑动主屏幕','Swipe the home screen sideways'],['다른 앱이 더 있어요.','ほかのアプリもあります。','还有更多应用。','to find more apps.'],
 ['화면 맨 아래를 톡 누르면 홈 화면으로 돌아가요.','画面のいちばん下をタップするとホーム画面に戻ります。','轻点屏幕最下方即可回到主屏幕。','Tap the very bottom of the screen to go back to the home screen.'],['위로 쓸어 올리면 게임이 꺼져요.','上にスワイプするとゲームが閉じてしまいます。','向上滑动会关闭游戏。','Swiping up closes the game.'],
 ['회색 버튼','グレーのボタン','灰色按钮','The gray button'],['회색 버튼을 눌러도 홈으로 갈 수 있어요.','グレーのボタンからもホームに戻れます。','点灰色按钮也能回到主屏幕。','The gray button takes you home too.'],['끌어서 옮길 수 있고, 설정 → 손쉬운 사용에서 끌 수 있어요.','ドラッグで動かせます。設定 → アクセシビリティ でオフにできます。','可以拖动它，也可以在 设置 → 辅助功能 中关闭。','Drag it anywhere, or turn it off in Settings → Accessibility.'],
 ['홈으로 잘 안 가진다면','ホームに戻りにくいときは','如果回不到主屏幕','If going home doesn’t work'],['갤럭시 등 일부 휴대폰은 아래에서 위로 쓸어 올리는 동작을 휴대폰이 먼저 가져가요.','Galaxyなど一部のスマホでは、下から上へのスワイプをスマホ側が先に使ってしまいます。','三星Galaxy等部分手机会抢先响应从底部向上滑的手势。','On Galaxy and some other phones, the phone itself takes the swipe up from the bottom.'],
 ['화면 위에 떠 있는 버튼(AssistiveTouch)을 켜면 눌러서 홈·제어 센터·스크린샷을 쓸 수 있어요.','画面に浮かぶボタン（AssistiveTouch）をオンにすると、タップでホーム・コントロールセンター・スクリーンショットが使えます。','开启悬浮按钮（AssistiveTouch）后，点一下就能用主屏幕、控制中心和截屏。','Turn on the floating button (AssistiveTouch) to reach Home, Control Center and screenshots with a tap.']];
 const ja={},zh={},en={};for(const [k,j,z,e] of T){ja[k]=j;zh[k]=z;en[k]=e;}I18N.register('ja',ja);I18N.register('zh-CN',zh);I18N.register('en',en);}
})();
