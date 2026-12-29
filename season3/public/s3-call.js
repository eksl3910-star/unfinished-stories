

(() => {
  const svg = (body, attrs = 'fill="currentColor"') => `<svg viewBox="0 0 34 34" aria-hidden="true" ${attrs}>${body}</svg>`;
  const wave = (d) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>`;
  const ICON = {
    speaker: svg(`<path d="M2.2 12.6h4.6l7-5.7c.7-.6 1.7-.1 1.7.8v18.6c0 .9-1 1.4-1.7.8l-7-5.7H2.2c-1 0-1.7-.7-1.7-1.7v-5.4c0-1 .7-1.7 1.7-1.7z"/>${wave('M20 13.2c1.3 2.3 1.3 5.3 0 7.6')}${wave('M24.4 10.4c2.3 4 2.3 9.2 0 13.2')}${wave('M28.9 7.3c3.4 5.9 3.4 13.5 0 19.4')}`),
    facetime: svg('<path d="M6 7.5h13.5a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-11a4 4 0 0 1 4-4zm19.3 6.6 4.9-4c.7-.6 1.8-.1 1.8.8v12.2c0 .9-1.1 1.4-1.8.8l-4.9-4z"/><text x="12.7" y="22.3" text-anchor="middle" font-size="15" font-weight="700" fill="#5b5049">?</text>'),
    mute: svg(`<path d="M17 3a4.7 4.7 0 0 1 4.7 4.7v8.2L12.9 7a4.7 4.7 0 0 1 4.1-4zM12.3 11.5l8 8.1A4.7 4.7 0 0 1 12.3 16z"/>${wave('M8.3 14v2a8.7 8.7 0 0 0 13.7 7.1M25.7 14v2c0 1.3-.3 2.6-.8 3.7M17 24.9v4.6M11.7 29.7h10.6M6.2 5.6l22 22')}`),
    more: svg('<circle cx="7.7" cy="17" r="2.5"/><circle cx="17" cy="17" r="2.5"/><circle cx="26.3" cy="17" r="2.5"/>'),
    keypad: svg([8, 17, 26].flatMap((y) => [8, 17, 26].map((x) => `<circle cx="${x}" cy="${y}" r="3.6"/>`)).join('')),
    end: svg('<path d="M17 11.7c5.3 0 9.8 1.4 12.4 3.9 1.6 1.6 2.2 3.5 1.9 5.5-.2 1.2-1 1.8-2.3 1.6l-4.5-.8c-1.2-.2-1.7-.8-1.8-1.9l-.2-2c0-.5-.3-.8-.8-.9a24 24 0 0 0-9.4 0c-.5.1-.8.4-.8.9l-.2 2c-.1 1.1-.6 1.7-1.8 1.9l-4.5.8c-1.3.2-2.1-.4-2.3-1.6-.3-2 .3-3.9 1.9-5.5 2.6-2.5 7.1-3.9 12.4-3.9z"/>'),
  };
  const KEYS = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', '']];

  /** 아래쪽 단추들. at(k) = 그 단추에 달 속성, end = 종료 단추에 달 속성 */
  function grid(ui, at, end) {
    const b = (k, label, cls = '') => `<span class="cg-cell"><button type="button" ${at(k)} class="cg-btn cg-${k} ${cls}" aria-label="${label}">${ICON[k]}</button><small>${label}</small></span>`;
    const stop = `<button type="button" ${end} aria-label="통화 종료">${ICON.end}</button>`;
    if (ui.keypad) return `<div class="cg-pad"><p class="cg-digits">${esc(ui.digits)}</p><div class="cg-keys">${KEYS.map(([d, l]) => `<button type="button" ${at('digit')} data-id="${d}" class="cg-key ${/[*#]/.test(d) ? 'sym' : ''}"><b>${d === '*' ? '∗' : d}</b>${/\d/.test(d) ? `<i>${l}</i>` : ''}</button>`).join('')}</div><div class="cg-padfoot"><span></span>${stop}<button type="button" ${at('keypad')} class="cg-hide">키패드 가리기</button></div></div>`;
    return `<div class="cg-grid">${b('speaker', '스피커', ui.speaker ? 'on' : '')}${b('facetime', 'FaceTime', 'dim')}${b('mute', '소리 끔', ui.mute ? 'on' : '')}${b('more', '더 보기')}<span class="cg-cell">${stop}<small>종료</small></span>${b('keypad', '키패드')}</div>`;
  }

  /** 거는 전화 화면(.native-call)을 새 모양으로. endAttr = 종료 단추에 달 속성 */
  function dress(page, endAttr) {
    if (!page || page.classList.contains('s3c')) return;
    const name = page.querySelector('.call-name'), st = page.querySelector('.call-status'), ui = { mute: false, speaker: false, keypad: false, digits: '' };
    page.classList.add('s3c');
    name.before(st);
    st.textContent = '휴대전화 연결 중...';
    page.querySelectorAll('.call-grid,.native-call-end').forEach((x) => x.remove());
    const paint = () => {
      page.querySelector('.cg-grid,.cg-pad')?.remove();
      page.insertAdjacentHTML('beforeend', grid(ui, (k) => `data-c="${k}"`, `${endAttr} class="st-red native-call-end"`));
      page.classList.toggle('cg-padding', ui.keypad);
      page.classList.toggle('typed', ui.keypad && !!ui.digits);
      page.querySelectorAll('[data-c]').forEach((el) => {
        el.onclick = (e) => {
          e.stopPropagation();
          const k = el.dataset.c;
          if (k === 'digit') ui.digits = (ui.digits + el.dataset.id).slice(-14);
          else if (k in ui) ui[k] = !ui[k];
          else return;
          if (k === 'digit') { page.querySelector('.cg-digits').textContent = ui.digits; page.classList.add('typed'); } else paint();
        };
      });
    };
    paint();
  }

  // received: 받은 전화(통화 중)의 단추. story-actions.js 의 callGrid 가 부른다
  window.S3Call = { dress, received: (ui) => grid(ui, (k) => `data-a="cg-${k}"`, 'data-a="st-call-hangup" class="st-red"') };

  // 메인폰에서 거는 전화
  try {
    const c0 = callScreen;
    callScreen = function () {
      const r = c0.apply(this, arguments), page = S.querySelector('.native-call');
      try { dress(page, 'data-a="call-end"'); syncScreenSurface(S.firstElementChild); } catch { /* 예전 화면 그대로 */ }
      return r;
    };
    call = callScreen;
  } catch { /* 없으면 그대로 */ }

  extraActions['cg-more'] = () => {};
})();
