/* Game speed, in Settings › 일반 › 날짜 및 시간: a slider (1–2×, dragged like iOS's own sliders) and the preset
   speeds as a checkmark list. The clock itself is sped up in pause.js (window.tusSpeed): everything timed by
   Date — status bar, story clock, message arrivals, read pauses, scene gaps, the endings' waits — follows it. */
(()=>{
const SP=window.tusSpeed;if(!SP||typeof extraActions==='undefined'||!extraActions['general-detail'])return;
const PRESETS=[1,1.25,1.5,1.75,2];
const fmt=v=>String(Math.round(v*100)/100)+'×';
const css=document.createElement('style');css.textContent=`
.gs-range{display:flex;align-items:center;gap:12px;padding:16px;font-size:15px;color:#8e8e93}
.gs-range input{flex:1;width:100%;height:28px;margin:0;background:transparent;-webkit-appearance:none;appearance:none;touch-action:pan-x;--p:0%}
.gs-range input::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:linear-gradient(90deg,#0a84ff var(--p),#48484a var(--p))}
.gs-range input::-moz-range-track{height:4px;border-radius:2px;background:linear-gradient(90deg,#0a84ff var(--p),#48484a var(--p))}
.gs-range input::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;margin-top:-12px;border-radius:50%;background:#fff;box-shadow:0 1px 4px #0006,0 0 1px #0004}
.gs-range input::-moz-range-thumb{width:28px;height:28px;border:0;border-radius:50%;background:#fff;box-shadow:0 1px 4px #0006}
.gs-row .blue-check{visibility:hidden}.gs-row.on .blue-check{visibility:visible}`;
document.head.append(css);
function page(){
 const v=SP.get();
 darkPage('날짜 및 시간',
  group(B('general-toggle',`<span>자동으로 설정</span>`+toggleUI(prefs['general-datetime']!==false),'class="ios-row" data-id="datetime"')+darkRow('network-static','시간대','','서울'))
  +`<h3 class="network-section-label">속도</h3>`
  +group(`<div class="gs-range"><span>1×</span><input id="gs-speed" type="range" min="1" max="2" step="0.05" value="${v}" aria-label="속도"><span>2×</span></div>`)
  +group(PRESETS.map(p=>B('gs-speed',`<span>${fmt(p)}</span><span class="blue-check">✓</span>`,`class="ios-row gs-row" data-id="${p}"`)).join('')),'general');
 mark();
 S.querySelector('#gs-speed')?.addEventListener('input',e=>{SP.set(e.target.value);mark();});}
function mark(){const v=SP.get();S.querySelectorAll('.gs-row').forEach(r=>r.classList.toggle('on',Math.abs(Number(r.dataset.id)-v)<.001));const i=S.querySelector('#gs-speed');if(!i)return;if(Number(i.value)!==v)i.value=v;i.style.setProperty('--p',(v-1)*100+'%');}
const base=extraActions['general-detail'];extraActions['general-detail']=function(id){if(id==='datetime')return page();return base.apply(this,arguments);};
extraActions['gs-speed']=id=>{SP.set(Number(id));mark();};
})();
