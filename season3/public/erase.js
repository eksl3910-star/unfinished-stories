/* 설정 → 일반 → 정보 → 정보 삭제 및 탈퇴: erases what this game keeps about this browser, here and on the server. There are no accounts, so
   the browser is what leaving means. Not the same as 처음부터 다시 하기 (reset), which keeps the endings and the stats id.
   example.com pages share this browser storage, so only the game's own keys go, never localStorage.clear(). */
(()=>{
const DBS=['unfinished-device-gallery','unfinished-shots'];
const base=extraActions['general-detail'];
extraActions['general-detail']=id=>{const r=base(id);if(id==='about')S.querySelector('.ios-settings-scroll')?.insertAdjacentHTML('beforeend',group(darkRow('privacy-policy-open','개인정보처리방침')+darkRow('erase-open','정보 삭제 및 탈퇴')));return r;};
extraActions['privacy-policy-open']=()=>{try{window.open('privacy-policy.html','_blank','noopener');}catch(e){}};
extraActions['erase-open']=()=>{
 darkPage('정보 삭제 및 탈퇴',`<div class="erase-page">
  <p class="erase-lead">게임을 다시 시작하는 기능이 아닙니다.</p>
  <p>이 게임에 남아 있는 내 정보를 삭제하고 탈퇴합니다. 삭제한 정보는 되돌릴 수 없습니다. 게임을 처음부터 다시 하고 싶다면 이 기능 대신 엔딩 모음의 처음부터 다시 하기를 이용해 주세요.</p>
  <h3>삭제되는 정보</h3>
  <ul><li>이 브라우저에 저장된 이름, 생일, 대화와 선택, 게임 진행, 모은 엔딩, 사진과 스크린샷, 배경화면, 언어 및 설정</li><li>서버에 저장된 이 기기의 익명 통계(기기 번호, 접속 시각, 플레이 시간, 본 엔딩)</li></ul>
  <h3>삭제되지 않는 정보</h3>
  <ul><li>오류 보고: 이름과 대화가 들어 있지 않고 기기와 연결되어 있지 않아 찾아서 지울 수 없습니다. 최근 1000건만 보관합니다.</li><li>최고 동시 접속자 수: 기기를 구분할 수 없는 숫자입니다.</li><li>다른 휴대폰이나 다른 브라우저의 정보: 회원 계정이 없어 그 브라우저에서 따로 삭제해야 합니다.</li></ul>
  <label class="onb-type"><span>확인을 위해 아래 문장을 그대로 입력해 주세요.</span><em>${NOTICE_PHRASE}</em><input id="erase-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${NOTICE_PHRASE}"></label>
  <p class="erase-error" id="erase-error" hidden>서버의 정보를 지우지 못했습니다. 아무것도 삭제되지 않았습니다. 연결을 확인한 뒤 다시 시도해 주세요.</p>
  ${B('erase-now','정보 삭제 및 탈퇴','class="erase-btn" id="erase-now" disabled')}
 </div>`,'general');
 const back=S.querySelector('.ios-dark header [data-a="general"]');if(back){back.dataset.a='general-detail';back.dataset.id='about';}
 const input=$('#erase-input'),next=$('#erase-now'),norm=v=>v.replace(/\s+/g,' ').trim().replace(/[.。]$/,'');
 input.addEventListener('input',()=>{const ok=norm(input.value)===I18N.t(NOTICE_PHRASE);next.disabled=!ok;input.classList.toggle('ok',ok);});
 input.addEventListener('paste',e=>e.preventDefault());
};
const wipe=async()=>{try{stopCamera();stopRealTorch();}catch(e){}try{window.stCloseShots?.();}catch(e){}try{if(typeof galleryDB!=='undefined'&&galleryDB)galleryDB.close();}catch(e){}
 try{for(const k of Object.keys(localStorage))if(GAME_STORAGE.test(k))localStorage.removeItem(k);GAME_SESSION.forEach(k=>sessionStorage.removeItem(k));}catch(e){}
 try{Storage.prototype.setItem=function(){};}catch(e){}/* the story's tickers must not write their state back */
 await Promise.race([new Promise(r=>setTimeout(r,1500)),Promise.all(DBS.map(n=>new Promise(r=>{try{const q=indexedDB.deleteDatabase(n);q.onsuccess=q.onerror=q.onblocked=r;}catch(e){r();}})))]);};
/* the server goes first: its id stays here until that worked, so a failure can be tried again with nothing lost */
extraActions['erase-now']=async()=>{const btn=$('#erase-now'),err=$('#erase-error');if(!btn||btn.disabled)return;btn.disabled=true;if(err)err.hidden=true;window.tusErased=true;
 let ja=false,id='',sig='';try{ja=localStorage.getItem('unfinished-language-v1')==='ja';id=localStorage.getItem('tus-pid')||'';sig=localStorage.getItem('tus-psig')||'';}catch(e){}
 if(id){let status=0;try{status=(await fetch('/api/beat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({delete:true,id,sig})})).status;}catch(e){}
  /* 400, 401 and 404 (시즌3 has no stats server): the server holds nothing under this id */
  if(status!==200&&status!==400&&status!==401&&status!==404){window.tusErased=false;btn.disabled=false;if(err)err.hidden=false;return;}}
 await wipe();location.replace('erased.html'+(ja?'?ja':''));};
})();
