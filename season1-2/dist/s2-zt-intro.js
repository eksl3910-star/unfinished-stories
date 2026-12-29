

(()=>{if(window.TUS_STORY!==2)return;
const Y2=window.S2_YEAR||2028,Y1=window.S1_YEAR||2026,WD='일월화수목금토';
const today=()=>{try{return stDayDate(ST().day||0);}catch(e){return new Date(Y2,10,3);}};

const yearOf=(m,d,w)=>{const t=today(),y0=t.getFullYear();for(let y=y0;y>=y0-6;y--){const dt=new Date(y,m-1,d);if(dt>t)continue;if(WD[dt.getDay()]===w)return y;}return y0;};
const fixText=s=>s.replace(/(^|[^\d.])(\d{1,2})월 (\d{1,2})일 (\(([일월화수목금토])\)|([일월화수목금토])요일)/g,(x,p,m,d,tail,w1,w2,at,all)=>{
 if(/\d{4}년 ?$/.test(all.slice(0,at)+p))return x;
 const y=yearOf(+m,+d,w1||w2);return y<today().getFullYear()?`${p}${y}년 ${m}월 ${d}일 ${tail}`:x;});
const HAS=/\d{1,2}월 \d{1,2}일 (\([일월화수목금토]\)|[일월화수목금토]요일)/;

const NO_YEAR='.s2i,.cal-page';
const fixNode=n=>{if(n.nodeType===3){if(HAS.test(n.data)&&!n.parentElement?.closest(NO_YEAR)){const v=fixText(n.data);if(v!==n.data)n.data=v;}return;}
 if(n.nodeType!==1||n.closest?.(NO_YEAR))return;const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let t;while((t=w.nextNode()))if(HAS.test(t.data)&&!t.parentElement?.closest(NO_YEAR)){const v=fixText(t.data);if(v!==t.data)t.data=v;}};
new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')fixNode(m.target);else m.addedNodes.forEach(fixNode);}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
fixNode(document.body);

const repaint=()=>{const el=document.querySelector('.lock-date');if(!el)return;const d=today();el.textContent=`${d.getMonth()+1}월 ${d.getDate()}일 ${WD[d.getDay()]}요일`;};
repaint();setTimeout(repaint,600);

let seen=false;try{seen=!!state.s2Intro||!!ST().startedAt||!!localStorage.getItem('tus-s2intro');}catch(e){}
if(seen)return;

const custom=(()=>{try{return String(window.TUS_CAST?.name('sy')||'').trim();}catch(e){return '';}})();
const SY=custom||'신유';
const jong=s=>{const c=s.charCodeAt(s.length-1)-0xAC00;return c>=0&&c<11172&&c%28!==0;};
const ui=(s,a,b)=>s+(jong(s)?a:b);
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const d0=new Date(Y1,10,1),dNow=new Date(Y2,10,3),bday=new Date(Y2,10,7),left=Math.round((bday-dNow)/864e5);
const dateLine=d=>`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 ${WD[d.getDay()]}요일`;
const css=`
.s2i{position:fixed;inset:0;z-index:2147483646;background:#000;color:#f2f2f4;display:flex;align-items:center;justify-content:center;overflow:hidden;
 font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Apple SD Gothic Neo","Pretendard","Malgun Gothic",sans-serif;-webkit-font-smoothing:antialiased;
 cursor:default;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;transition:opacity 1.4s ease}
.s2i.out{opacity:0;pointer-events:none}
.s2i-skip{position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(22px,env(safe-area-inset-bottom));z-index:2;padding:9px 16px;border:1px solid rgba(255,255,255,.18);border-radius:999px;background:rgba(255,255,255,.06);color:#c7c7cc;font:500 14px -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",sans-serif;letter-spacing:.02em;cursor:pointer;-webkit-tap-highlight-color:transparent}
.s2i::before{content:"";position:absolute;inset:-20%;background:radial-gradient(60% 45% at 50% 46%,var(--glow,rgba(201,154,214,0)) 0%,rgba(0,0,0,0) 70%);transition:background 2.4s ease}
.s2i::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.07;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.s2i-stage{position:relative;width:min(100%,420px);padding:0 28px;box-sizing:border-box;text-align:center}
.s2i-beat{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);padding:0 28px;opacity:0;transition:opacity 1.1s ease,filter 1.1s ease;filter:blur(6px)}
.s2i-beat.on{opacity:1;filter:blur(0)}
.s2i-beat.off{opacity:0;filter:blur(4px);transition-duration:.8s}
.s2i-l{opacity:0;transform:translateY(8px);transition:opacity 1s ease,transform 1.2s cubic-bezier(.2,.7,.2,1)}
.s2i-beat.on .s2i-l{opacity:1;transform:none}
.s2i-big{font-size:34px;font-weight:600;letter-spacing:.32em;text-indent:.32em;color:#fff}
.s2i-kick{font-size:12px;letter-spacing:.42em;text-indent:.42em;color:#8e8e93;margin-bottom:26px}
.s2i-p{font-size:17px;line-height:1.75;color:#e5e5ea;margin:0 0 14px;word-break:keep-all}
.s2i-p.dim{color:#8e8e93}
.s2i-p.strong{color:#fff;font-weight:600}
.s2i-date{font-size:13px;letter-spacing:.18em;color:#8e8e93;margin-bottom:22px;font-variant-numeric:tabular-nums}
.s2i-notice{margin:0 auto;max-width:300px;text-align:left;background:#111113;border:1px solid #2c2c2e;border-radius:14px;padding:16px 16px 14px;box-shadow:0 20px 60px rgba(0,0,0,.6)}
.s2i-notice small{display:block;font-size:11px;color:#8e8e93;letter-spacing:.04em;margin-bottom:8px}
.s2i-notice b{display:block;font-size:15px;line-height:1.45;color:#fff;margin-bottom:8px;word-break:keep-all}
.s2i-notice p{font-size:13px;line-height:1.6;color:#aeaeb2;margin:0;word-break:keep-all}
.s2i-notice s{color:#636366;text-decoration-thickness:1.5px}
.s2i-chat{max-width:300px;margin:0 auto;text-align:left}
.s2i-who{display:flex;align-items:center;gap:8px;font-size:13px;color:#aeaeb2;margin:0 0 8px}
.s2i-who i{width:30px;height:30px;border-radius:11px;background:linear-gradient(145deg,#3a3a3c,#1c1c1e);display:inline-block}
.s2i-b{display:table;max-width:78%;font-size:15px;line-height:1.42;padding:8px 12px;border-radius:4px 16px 16px 16px;background:#2c2c2e;color:#f2f2f7;margin:0 0 5px 38px;word-break:keep-all}
.s2i-b.me{margin:10px 0 5px auto;border-radius:16px 4px 16px 16px;background:#fee500;color:#191919}
.s2i-t{font-size:11px;color:#636366;margin:6px 0 0 38px}
.s2i-card{margin:0 auto;max-width:300px;padding:30px 22px 26px;border-radius:24px;background:linear-gradient(180deg,#151517,#08080a);border:1px solid rgba(201,154,214,.22);box-shadow:0 0 80px rgba(201,154,214,.16)}
.s2i-card .g{font-size:11px;color:#8e8e93;letter-spacing:.06em;margin-bottom:18px}
.s2i-card .k{display:inline-block;font-size:12px;font-weight:600;color:#c99ad6;background:rgba(201,154,214,.14);border-radius:999px;padding:5px 12px;margin-bottom:16px}
.s2i-card h2{font-size:23px;line-height:1.35;margin:0 0 14px;font-weight:700;color:#fff;word-break:keep-all}
.s2i-card p{font-size:14px;line-height:1.6;color:#c7c7cc;margin:0;word-break:keep-all}
.s2i-now{font-size:15px;letter-spacing:.06em;color:#fff;font-weight:600;font-variant-numeric:tabular-nums}
.s2i-time{font-size:64px;font-weight:200;letter-spacing:-.02em;color:#fff;margin:6px 0 18px;font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){.s2i-beat,.s2i-l{transition-duration:.01s}}`;

const L=(h,i)=>`<div class="s2i-l" style="transition-delay:${(i||0)*0.9}s">${h}</div>`;
const beats=[
 {hold:4200,html:L(`<div class="s2i-big">2년 후</div>`)},
 {hold:7600,html:L(`<div class="s2i-date">${e(dateLine(d0))}</div>`,0)+L(`<p class="s2i-p" data-s2-intro-agency>${e(SY)}대사 2989</p>`,1)+
  L(`<div class="s2i-notice"><small>대사 2990</small><b>대사 2991</b><p>대사 2992</p></div>`,2)},
 {hold:7400,html:L(`<p class="s2i-p">대사 2993</p>`,0)+L(`<p class="s2i-p">대사 2994</p>`,1)+L(`<p class="s2i-p strong">대사 2995</p>`,2)},
 {hold:7000,html:L(`<p class="s2i-p">대사 2996</p>`,0)+L(`<p class="s2i-p">대사 2997</p>`,1)+L(`<p class="s2i-p dim">나흘을 버텼다.</p>`,2.2)},
 {hold:7600,glow:'rgba(201,154,214,.10)',html:L(`<div class="s2i-notice"><small>대사 2998</small><b><s>대사 2999</s></b><p>대사 3000</p></div>`,0)+L(`<p class="s2i-p" style="margin-top:24px">대사 3001</p>`,1.4)},
 {hold:9400,glow:'rgba(201,154,214,.12)',html:`<div class="s2i-chat">${L(`<div class="s2i-who"><i></i>${e(SY)}</div><div class="s2i-b">예시 문장</div>`,0)}${L(`<div class="s2i-b">대사 668</div>`,.9)}${L(`<div class="s2i-b">대사 3002</div>`,1.8)}${L(`<div class="s2i-b me">응 기다릴게</div>`,3)}${L(`<div class="s2i-b">…다행이다</div><div class="s2i-b">대사 3003</div>`,4.2)}</div>`},
 {hold:7800,glow:'rgba(201,154,214,.22)',html:L(`<div class="s2i-card"><div class="g">대사 3004</div><span class="k">재회 · 비밀 연애</span><h2>대사 3005</h2><p>대사 3006</p></div>`)},
 {hold:7600,glow:'rgba(201,154,214,.08)',html:L(`<p class="s2i-p">그 뒤로 2년.</p>`,0)+L(`<p class="s2i-p">대사 3007</p>`,1)+L(`<p class="s2i-p dim">대사 3008</p>`,2.2)+L(`<p class="s2i-p dim">대사 3009</p>`,3.2)},
 {hold:6000,html:L(`<div class="s2i-now">${e(dateLine(dNow))}</div>`,0)+L(`<p class="s2i-p dim" style="margin-top:18px" data-s2-intro-birthday>${e(SY)}의 생일까지, ${['','하루','이틀','사흘','나흘','닷새','엿새','이레'][left]||left+'일'}.</p>`,1.2)}];
const root=document.createElement('div');root.className='s2i';root.setAttribute('role','presentation');
const SKIP=(()=>{let l='ko';try{l=localStorage.getItem('unfinished-language-v1')||'ko';}catch(e){}return l.startsWith('ja')?'대사 3010':l.startsWith('zh')?'跳过':l==='en'?'Skip':'건너뛰기';})();
root.innerHTML=`<style>${css}</style><div class="s2i-stage">${beats.map(b=>`<div class="s2i-beat">${b.html}</div>`).join('')}</div><button type="button" class="s2i-skip">${SKIP}</button>`;

const fullIn=beats.map(b=>Math.max(0,...[...b.html.matchAll(/transition-delay:([\d.]+)s/g)].map(m=>+m[1]))*1000+1300);
window.S2_TRANSLATE_INTRO=()=>{
 if(I18N.locale==='ko')return;
 const artist=custom||I18N.t('신유');
 const speaker=root.querySelector('.s2i-who');
 if(custom&&speaker)speaker.setAttribute('data-i18n-user','');
 I18N.apply(root);
 const format=key=>I18N.t(key).replace('{artist}',()=>artist).replace('{days}',String(left));
 root.querySelector('[data-s2-intro-agency]').textContent=format('대사 3011');
 root.querySelector('[data-s2-intro-birthday]').textContent=format('대사 3012');
};
const mount=()=>{try{window.tusHold?.on();}catch(e){}(document.body||document.documentElement).append(root);run();};
let i=-1,timer=0,shownAt=0,done=false;
const els=()=>root.querySelectorAll('.s2i-beat');
function show(n){const list=els();list.forEach((b,k)=>{if(k===n){b.classList.remove('off');b.classList.add('on');}else if(b.classList.contains('on')){b.classList.remove('on');b.classList.add('off');}});root.style.setProperty('--glow',beats[n].glow||'rgba(201,154,214,0)');shownAt=performance.now();clearTimeout(timer);timer=setTimeout(next,beats[n].hold);}

const veiled=()=>{const v=document.getElementById('pause-veil');return !!v&&!v.hidden&&getComputedStyle(v).display!=='none'&&getComputedStyle(v).visibility!=='hidden';};
function next(){if(done)return;if(veiled()){clearTimeout(timer);timer=setTimeout(next,400);return;}try{window.tusHold?.on();}catch(e){}i++;if(i>=beats.length)return finish();show(i);}
function finish(){if(done)return;done=true;clearTimeout(timer);try{window.tusHold?.off();}catch(e){}try{localStorage.setItem('tus-s2intro','1');}catch(e){}try{state.s2Intro=Date.now();save();}catch(e){}root.classList.add('out');setTimeout(()=>root.remove(),1500);}

root.addEventListener('click',ev=>{if(ev.target.closest('.s2i-skip')){finish();return;}if(i<0||performance.now()-shownAt<fullIn[i])return;next();});
function run(){setTimeout(next,700);}

const ready=()=>{try{return !!String(state.name||'').trim()&&(typeof noticeDone!=='function'||noticeDone())&&(typeof experienceConsent==='undefined'||experienceConsent.decided)&&!document.querySelector('.experience-consent:not([hidden]),#setup-form,.cast-page');}catch(e){return false;}};

let mounted=false,mo=null;
const tryMount=()=>{if(mounted||state.s2Intro)return true;if(!ready())return false;mounted=true;mo?.disconnect();mount();return true;};
const wait=()=>{if(tryMount())return;
 if(!mo){mo=new MutationObserver(tryMount);mo.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class','style']});}
 setTimeout(wait,400);};
if(document.body)wait();else addEventListener('DOMContentLoaded',wait,{once:true});
})();
