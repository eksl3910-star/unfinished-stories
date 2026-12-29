/* 잠금 화면 → 긴급 상황: players who forgot the passcode (their birthday, MMDD) can enter their birthday again there,
   which sets a new passcode. Loaded after system-polish.js, whose 긴급 상황 sheet it replaces. */
(()=>{
const css=`.bd-reset{margin:14px 0 4px;padding-top:12px;border-top:1px solid rgba(120,120,128,.25);text-align:left}
.bd-reset b{display:block;font-size:15px;margin-bottom:4px}.bd-reset p{margin:0 0 10px;font-size:13px;color:#8e8e93}
.bd-reset .bd-row{display:flex;gap:8px}.bd-reset select{flex:1;height:40px;border-radius:10px;border:1px solid rgba(120,120,128,.35);background:transparent;color:inherit;font-size:15px;padding:0 8px}
.bd-reset button.bd-save{margin-top:10px;width:100%;height:42px;border:0;border-radius:12px;background:#007aff;color:#fff;font-size:15px;font-weight:600}
.bd-reset button.bd-save:disabled{opacity:.4}.bd-done{color:#34c759;font-size:13px;margin-top:8px}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const days=m=>new Date(2024,Number(m),0).getDate();
extraActions['pin-emergency']=()=>{
 sheet(`<h2>긴급 상황</h2><p>실제 긴급 통화는 휴대폰의 전화 앱에서 이용할 수 있습니다.</p>
 <div class="bd-reset"><b>암호를 잊으셨나요?</b><p>생일을 다시 입력하면 생일의 월·일 네 자리가 새 암호가 됩니다.</p>
 <div class="bd-row"><select id="bd-month" aria-label="생일 월"><option value="">월</option>${Array.from({length:12},(_,i)=>`<option value="${i+1}">${i+1}월</option>`).join('')}</select><select id="bd-day" aria-label="생일 일" disabled><option value="">일</option></select></div>
 <button type="button" class="bd-save" id="bd-save" disabled>생일 변경</button></div>${B('dismiss','닫기','class="cancel"')}`);
 const month=O.querySelector('#bd-month'),day=O.querySelector('#bd-day'),save_=O.querySelector('#bd-save');
 const check=()=>{save_.disabled=!birthdayFromParts(month.value,day.value);};
 month.addEventListener('change',()=>{const keep=day.value;day.innerHTML='<option value="">일</option>'+Array.from({length:month.value?days(month.value):0},(_,i)=>`<option value="${i+1}">${i+1}일</option>`).join('');day.disabled=!month.value;if(keep&&Number(keep)<=days(month.value))day.value=keep;check();});
 day.addEventListener('change',check);
 save_.addEventListener('click',()=>{const b=birthdayFromParts(month.value,day.value);if(!b)return;state.birthday=b;save();
  try{if(typeof stBuildCalendar==='function')stBuildCalendar();}catch(e){}
  if(typeof pin!=='undefined')pin='';
  const code=b.replace('-','');save_.insertAdjacentHTML('afterend',`<p class="bd-done">새 암호: ${code}</p>`);save_.disabled=true;
  setTimeout(()=>{closeOverlay();if(typeof passcode==='function')passcode();},1400);});
};
})();

/* 설정 → Face ID 및 암호 → 암호 끄기 (players asked to skip the passcode): with it off, opening the phone goes straight in, as on an iPhone
   with no passcode. The choice stays through 처음부터 다시 하기 (kept in story-timing.js) and goes with 정보 삭제 및 탈퇴. */
(()=>{
const KEY='unfinished-nopass',off=()=>{try{return localStorage.getItem(KEY)==='1';}catch(e){return false;}};
const set=v=>{try{v?localStorage.setItem(KEY,'1'):localStorage.removeItem(KEY);}catch(e){}};
/* passcode screen: with the passcode off it is passed at once, through the same keys as typing it, so whatever follows unlocking still runs */
const pass=()=>{if(off()&&current==='passcode'&&state.birthday&&$('#pin-dots')){const code=String(state.birthday).replace('-','');if(/^\d{4}$/.test(code))for(const d of code)extraActions.pin(d);}};
/* passcode() is also kept by reference (the lock screen's unlock action), so both are wrapped */
if(typeof passcode==='function'){const p0=passcode;passcode=function(){const r=p0.apply(this,arguments);pass();return r;};}
if(extraActions.unlock){const u0=extraActions.unlock;extraActions.unlock=function(){const r=u0.apply(this,arguments);pass();return r;};}
const page=()=>darkPage('Face ID 및 암호',group(B('simple-pref',`<span>iPhone 잠금 해제</span>${toggleUI(prefs['setting-faceid-0']===true)}`,'class="ios-row" data-id="faceid-0"'))
 +group(B(off()?'pass-on':'pass-off-ask',off()?'암호 켜기':'암호 끄기','class="ios-row row-blue"')));
if(typeof simpleSetting==='function'){const s0=simpleSetting;simpleSetting=function(id,title){if(id==='faceid')return page();return s0.apply(this,arguments);};}
extraActions['pass-off-ask']=()=>sheet(`<h2>암호를 끄겠습니까?</h2>${B('pass-off','끄기','class="row" style="color:#ff3b30"')}${B('dismiss','취소','class="cancel"')}`);
extraActions['pass-off']=()=>{set(true);closeOverlay();page();};
extraActions['pass-on']=()=>{set(false);page();};
if(typeof I18N!=='undefined'){const T=[['암호 끄기','パスコードをオフにする','关闭密码','Turn Passcode Off'],['암호 켜기','パスコードをオンにする','打开密码','Turn Passcode On'],
 ['암호를 끄겠습니까?','パスコードをオフにしますか？','要关闭密码吗？','Turn off passcode?'],['끄기','オフにする','关闭','Turn Off'],['iPhone 잠금 해제','iPhoneのロック解除','iPhone解锁','iPhone Unlock']];
 const ja={},zh={},en={};for(const [k,j,z,e] of T){ja[k]=j;zh[k]=z;en[k]=e;}I18N.register('ja',ja);I18N.register('zh-CN',zh);I18N.register('en',en);}
})();
