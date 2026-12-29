/* Onboarding: clean start screen → fiction notice (typed confirmation) → device-feature consent → lock screen.
   The notice must be acknowledged by typing the exact sentence before the phone can be used. */
const NOTICE_PHRASE='위 내용을 이해했습니다';
/* (2026-12-25) 띄어쓰기·마침표·대소문자만 다른 것은 맞게 친 것으로 본다. 번역된 문장과 한국어 문장 둘 다 받는다 */
function noticeOk(v){const n=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[\s.。]/g,'');return n(v)===n(I18N.t(NOTICE_PHRASE))||n(v)===n(NOTICE_PHRASE);}
function noticeDone(){return state.noticeAck===NOTICE_PHRASE;}
setup=function(){
 current='setup';
 render(`<div class="app-page onb-page"><div class="onb-scroll"><div class="onb-hero"><h1>시작하기</h1><p>이 휴대폰에서 쓸 이름과 생일을 알려주세요.</p></div>
 <form id="setup-form" class="onb-form" autocomplete="off"><div class="onb-name-row"><label class="onb-field"><span>성</span><input id="player-family" maxlength="6" placeholder="성" required></label><label class="onb-field"><span>이름</span><input id="player-name" maxlength="12" placeholder="이름" required></label></div>
 <div class="onb-field"><span>생일</span><div class="onb-birth"><select id="player-birth-month" aria-label="생일 월" required><option value="">월</option>${Array.from({length:12},(_,i)=>`<option value="${i+1}">${i+1}월</option>`).join('')}</select><select id="player-birth-day" aria-label="생일 일" required disabled><option value="">일</option></select></div></div>
 <p class="onb-hint">생일의 월·일 네 자리(예: 3월 7일 → 0307)가 잠금 암호가 됩니다. 닉네임과 생일은 이 기기와 내 게임 계정에 저장됩니다.</p>
 <button type="submit" class="onb-primary" id="setup-next" disabled>계속</button></form></div></div>`);
 const month=$('#player-birth-month'),dayEl=$('#player-birth-day'),name=$('#player-name'),family=$('#player-family'),next=$('#setup-next');
 const check=()=>{next.disabled=!(family.value.trim()&&name.value.trim()&&birthdayFromParts(month.value,dayEl.value));};
 month.addEventListener('change',()=>{const m=Number(month.value),prev=dayEl.value;dayEl.disabled=!m;dayEl.innerHTML='<option value="">일</option>'+Array.from({length:m?new Date(2024,m,0).getDate():0},(_,i)=>`<option value="${i+1}">${i+1}일</option>`).join('');if(birthdayFromParts(m,prev))dayEl.value=prev;check();});
 dayEl.addEventListener('change',check);name.addEventListener('input',check);family.addEventListener('input',check);
 $('#setup-form').addEventListener('submit',e=>{e.preventDefault();const n=name.value.trim(),f=family.value.trim(),birth=birthdayFromParts(month.value,dayEl.value);if(!n||!f||!birth)return;state.familyName=f;state.name=n;state.birthday=birth;save();rebuildRecords();showNotice();});
};
function showNotice(){
 current='setup';
 render(`<div class="app-page onb-page"><div class="onb-scroll"><div class="onb-hero small"><h1>시작하기 전에</h1><p>아래 내용을 끝까지 읽어 주세요.</p></div>
 <ol class="onb-notice">
  <li><b>이 휴대폰 속 모든 것은 가상입니다.</b>등장인물의 대화, 연애, 공지, 기사, SNS 게시물, 계정, 문자와 사진 설명은 모두 팬이 만든 창작 이야기입니다. 실제 인물이나 소속사의 이름이 나오더라도 실제 사건·발언·관계가 아닙니다.</li>
  <li><b>나오는 내용을 사실로 믿거나 퍼뜨리지 마세요.</b>열애, 사생팬 지목, 공식 입장, 기사, 여론은 실제로 일어난 일이 아닙니다. 화면을 캡처해 공유할 때도 실제 일처럼 오해받지 않게 해 주세요.</li>
  <li><b>화면 속 연락처로 실제 연락하지 마세요.</b>전화번호, 계정 아이디, 이메일, 링크, 주소로 전화·문자·DM·방문을 하지 마세요. 일부는 실제로 존재하는 회사 번호나 주소일 수 있으며, 이야기와 아무 관계가 없습니다.</li>
  <li><b>게임 속 행동은 실제로 전송되지 않습니다.</b>게임 속 게시, 답장, 팔로우, 전화는 실제 SNS나 사람에게 보내지지 않습니다. 진행 기록은 이 브라우저에 저장되고, 서버에는 이름과 대화 없이 익명 통계(기기 번호, 접속 시각, 플레이 시간, 본 엔딩)와 오류 보고만 저장됩니다. 직접 입력한 답장과 검색어는 처리를 위해 서버를 거치지만 기기와 연결해 저장하지 않습니다. 설정 → 일반 → 정보 → 정보 삭제 및 탈퇴에서 내 정보를 삭제할 수 있습니다.</li>
 </ol>
 <label class="onb-type"><span>확인을 위해 아래 문장을 그대로 입력해 주세요.</span><em>${NOTICE_PHRASE}</em><input id="notice-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${NOTICE_PHRASE}"></label>
 <button class="onb-primary" id="notice-next" data-a="notice-accept" disabled>동의하고 계속</button></div></div>`);
 const input=$('#notice-input'),next=$('#notice-next');
 input.addEventListener('input',()=>{const ok=noticeOk(input.value);next.disabled=!ok;input.classList.toggle('ok',ok);});
 input.addEventListener('paste',e=>e.preventDefault());
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!next.disabled)extraActions['notice-accept']();});
}
extraActions['notice-accept']=()=>{if(!noticeOk($('#notice-input')?.value))return;state.noticeAck=NOTICE_PHRASE;save();lock();if(!experienceConsent.decided)openExperienceConsent();};
/* anyone who skipped the notice (older saves, reload mid-way) sees it before the lock screen */
const onbLock=lock;lock=function(){if(state.birthday&&!noticeDone())return showNotice();return onbLock();};
const onbPass=passcode;passcode=function(){if(state.birthday&&!noticeDone())return showNotice();return onbPass();};
 
openExperienceConsent=function(){
 if(consentBusy)return;stopCamera();stopRealTorch();if(typeof buildLauncher==='function')buildLauncher();S.inert=true;O.hidden=false;O.className='overlay experience-consent';
 const item=(id,title,short,detail,on)=>`<div class="onb-perm"><label><input type="checkbox" id="consent-${id}" ${on?'checked':''}><span class="onb-check" aria-hidden="true"></span><span class="onb-perm-copy"><b>${title}</b><small>${short}</small></span></label><details><summary>자세히</summary><p>${detail}</p></details></div>`;
 O.innerHTML=`<section class="consent-card onb-consent" role="dialog" aria-modal="true" aria-labelledby="consent-heading"><h2 id="consent-heading">기능 접근 허용</h2><p class="onb-sub">켜면 브라우저의 실제 권한 요청이 뜹니다. 허용하지 않은 기능은 이용할 수 없어요.</p>
 <div class="consent-details">${item('camera','카메라 · 손전등','카메라 화면과 후면 LED 사용','카메라 화면을 보여 주고 후면 LED를 켜는 데 사용합니다. 영상은 서버로 전송하거나 저장하지 않습니다. 촬영 버튼을 누른 사진만 이 브라우저의 기기 저장소(IndexedDB)에 남습니다. 마이크는 사용하지 않습니다.',experienceConsent.camera)}
 ${item('location','현재 위치 날씨','실제 지역 날씨 표시','날씨 조회를 위해 위도·경도를 소수 둘째 자리로 반올림하여 Open-Meteo에 전송합니다. 날씨 지도를 열면 같은 좌표가 OpenStreetMap에도 전송됩니다. 나의 찾기를 열면 현재 위치 주변 지도를 불러오기 위해 그 지역의 지도 이미지를 Esri(ArcGIS)에 요청합니다. 실제 기기나 사람의 위치를 조회·공유하지 않으며, 좌표는 저장하지 않습니다.',experienceConsent.location)}
 ${item('video','YouTube 영상','공식 영상 재생','영상을 열면 YouTube에 연결되며 IP 주소·기기 정보 등이 해당 서비스에 전달될 수 있습니다. 닉네임·생일·촬영 사진은 보내지 않습니다.',experienceConsent.video)}
 <p class="consent-storage">닉네임·생일 월일·진행 기록·동의 선택은 이 기기와 내 게임 계정에 저장됩니다. 서버에는 게임 계정에 저장된 내용과 접속 통계, 오류 보고가 저장됩니다. 직접 입력한 답장과 검색어는 처리를 위해 서버를 거치지만 기기와 연결해 저장하지 않습니다. 페이지와 글꼴을 불러올 때 호스팅 서비스와 Google Fonts가 IP 등 접속 정보를 처리할 수 있습니다.</p><p class="consent-policy"><a href="privacy-policy.html" target="_blank" rel="noopener">개인정보처리방침</a></p></div>
 <p id="consent-access-status" class="consent-access-status" role="status" aria-live="polite"></p>
 <div class="consent-actions">${B('consent-all','전체 동의','class="onb-primary"')}${B('consent-save','선택한 기능만 허용','class="onb-secondary"')}${B('consent-decline','동의하지 않고 계속','class="consent-decline"')}</div></section>`;
};
extraActions['consent-all']=()=>{['camera','location','video'].forEach(k=>{const el=$('#consent-'+k);if(el)el.checked=true;});O.querySelector('[data-a="consent-all"]')?.remove();saveExperienceConsent(true);};
extraActions['consent-open']=openExperienceConsent;
