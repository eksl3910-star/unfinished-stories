

(() => {
  'use strict';
  const BF = '정환';

  /* ── 시작하기 ─────────────────────────────── */
  const css = document.createElement('style');
  css.textContent = '.nc-opt,[data-a="name-call-toggle"]{display:none!important}';
  document.head.append(css);
  // 등장인물 이름 질문(kk-custom.js)은 게임을 시작하기 전에만 묻는다. 이미 이야기를 시작한 사람은 설정 → 일반 → 정보 → 등장인물에서 바꾼다
  try { if (state.birthday && !state.castAsked && localStorage.getItem('s3.save')) { state.castAsked = 1; save(); } } catch { /* 아직 없음 */ }

  try {
    showNotice = function () {
      if (window.TUS_CAST?.need?.()) return window.TUS_CAST.ask(() => showNotice());
      current = 'setup';
      render(`<div class="app-page onb-page"><div class="onb-scroll"><div class="onb-hero small"><h1>시작하기 전에</h1><p>아래 내용을 끝까지 읽어 주세요.</p></div>
 <ol class="onb-notice">
  <li><b>이 휴대폰 속 모든 것은 가상입니다.</b>등장인물의 대화, 연애, 기사, SNS 게시물, 계정, 사진 설명은 모두 팬이 만든 창작 이야기입니다. 실제 인물이나 소속사의 이름이 나오더라도 실제 사건·발언·관계가 아닙니다.</li>
  <li><b>나오는 내용을 사실로 믿거나 퍼뜨리지 마세요.</b>열애, 바람, 공식 입장, 기사, 여론은 실제로 일어난 일이 아닙니다. 화면을 캡처해 공유할 때도 실제 일처럼 오해받지 않게 해 주세요.</li>
  <li><b>화면 속 연락처로 실제 연락하지 마세요.</b>전화번호, 계정 아이디, 링크로 전화·문자·DM을 하지 마세요.</li>
  <li><b>진짜 휴대폰에 알림이 옵니다.</b>이 게임은 실제 알림(푸시)을 보냅니다. 알림 내용이 잠금화면에 보일 수 있으니, 다른 사람이 볼 수 있는 상황이라면 조심하세요.</li>
  <li><b>게임 속 행동은 실제로 전송되지 않습니다.</b>게임 속 답장, 게시, 전화는 실제 사람이나 SNS에 보내지지 않습니다. 서버에는 알림을 보내는 데 필요한 알림 주소·시간대·다음 알림 시각과, 다른 기기에서 이어 하기 위해 게임 속 Apple 계정(아이디, 암호는 복원할 수 없는 해시)과 진행 기록(게임 속 이름·생일 포함)이 저장됩니다.</li>
 </ol>
 <label class="onb-type"><span>확인을 위해 아래 문장을 그대로 입력해 주세요.</span><em>${NOTICE_PHRASE}</em><input id="notice-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${NOTICE_PHRASE}"></label>
 <button class="onb-primary" id="notice-next" data-a="notice-accept" disabled>동의하고 계속</button></div></div>`);
      const input = document.querySelector('#notice-input'), next = document.querySelector('#notice-next');
      input.addEventListener('input', () => { const ok = noticeOk(input.value); next.disabled = !ok; input.classList.toggle('ok', ok); });
      input.addEventListener('paste', (e) => e.preventDefault());
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !next.disabled) extraActions['notice-accept'](); });
    };
  } catch { /* 고지 화면이 없는 판 */ }

  /* ── 사람 ─────────────────────────────── */
  try { people.sy.name = BF; } catch { /* 없음 */ }
  try { STORY_CONVS.sy = BF; } catch { /* 없음 */ }
  try { for (let i = ST_OLD_CALLS.length - 1; i >= 0; i--) if (ST_OLD_CALLS[i].who === 'dh') ST_OLD_CALLS.splice(i, 1); } catch { /* 없음 */ }

  /* ── 카톡: 시즌2 고정 '엄마' 줄 빼기 ─────────────── */
  try {
    const rows0 = chatRows;
    chatRows = function () {
      return String(rows0.apply(this, arguments)).replace(/<button data-a="mom-chat"[\s\S]*?<\/button>/g, '');
    };
  } catch { /* 없음 */ }

   
  const all = (root, sel) => [...(root.matches(sel) ? [root] : []), ...root.querySelectorAll(sel)];
  const fix = (root) => {
    for (const el of all(root, '.findmy-row[data-id="dh"]')) el.remove();
  };
  new MutationObserver((recs) => { for (const r of recs) for (const n of r.addedNodes) if (n.nodeType === 1) fix(n); })
    .observe(document.documentElement, { childList: true, subtree: true });
})();
