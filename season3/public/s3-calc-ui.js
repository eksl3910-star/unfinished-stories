

(() => {
  'use strict';
  const S = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  const ICON = {
    '⌫': `<svg viewBox="0 0 40 30" style="--w:34px;--sw:2.6" ${S}><path d="M12.5 3h22a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3h-22L2.5 15z"/><path d="m17.5 9.5 11 11m0-11-11 11"/></svg>`,
    '÷': `<svg viewBox="0 0 30 30" style="--w:30px;--sw:2.8" ${S}><path d="M4 15h22"/><circle cx="15" cy="6.5" r="1.9" fill="currentColor" stroke="none"/><circle cx="15" cy="23.5" r="1.9" fill="currentColor" stroke="none"/></svg>`,
    '×': `<svg viewBox="0 0 30 30" style="--w:27px;--sw:2.8" ${S}><path d="m5.5 5.5 19 19m0-19-19 19"/></svg>`,
    '−': `<svg viewBox="0 0 30 30" style="--w:30px;--sw:2.8" ${S}><path d="M4 15h22"/></svg>`,
    '+': `<svg viewBox="0 0 30 30" style="--w:30px;--sw:2.8" ${S}><path d="M4 15h22M15 4v22"/></svg>`,
    '=': `<svg viewBox="0 0 30 30" style="--w:30px;--sw:2.8" ${S}><path d="M4 10.5h22M4 19.5h22"/></svg>`,
    '±': `<svg viewBox="0 0 34 34" style="--w:34px;--sw:2.4" ${S}><path d="M4 8.5h9M8.5 4v9M24 5 10 29M21 25.5h9"/></svg>`,
  };
  const TOOL = {
    'detail-calc-history': `<svg viewBox="0 0 28 28" style="--w:26px;--sw:2.2" ${S}><circle cx="14" cy="14" r="11"/><path d="M14 7.5V14h-5"/></svg>`,
    'detail-calc-mode': `<svg viewBox="0 0 28 28" style="--w:24px;--sw:2" ${S}><rect x="6" y="2.5" width="16" height="23" rx="3.2"/><rect x="9" y="5.5" width="10" height="4" rx="1" fill="currentColor" stroke="none"/><g fill="currentColor" stroke="none"><circle cx="10" cy="13.5" r="1.25"/><circle cx="14" cy="13.5" r="1.25"/><circle cx="18" cy="13.5" r="1.25"/><circle cx="10" cy="17.5" r="1.25"/><circle cx="14" cy="17.5" r="1.25"/><circle cx="18" cy="17.5" r="1.25"/><circle cx="10" cy="21.5" r="1.25"/><circle cx="14" cy="21.5" r="1.25"/><circle cx="18" cy="21.5" r="1.25"/></g></svg>`,
  };

  const css = `
.calculator-page.detail-calculator{background:#000!important;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","Helvetica Neue","Pretendard Variable",Pretendard,"Segoe UI",sans-serif!important}
.calculator-page .detail-calculator-tools button{width:44px!important;height:44px!important;padding:0!important;border-radius:50%!important;display:grid!important;place-items:center!important;color:#fff!important;
 background:linear-gradient(180deg,rgba(60,60,64,.9),rgba(28,28,30,.95))!important;border:.5px solid rgba(255,255,255,.14)!important;
 box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 2px 8px rgba(0,0,0,.5)!important}
.calculator-page .detail-calculator-tools button img{display:none!important}
.calculator-page .calc-display{font-weight:300!important;letter-spacing:-1.5px!important;font-variant-numeric:tabular-nums}
.calculator-page .calc-keys button{position:relative;color:#fff!important;font-size:37px!important;font-weight:400!important;letter-spacing:-.5px;
 background:linear-gradient(180deg,#3a3a3c 0%,#2e2e30 100%)!important;border:0!important;
 box-shadow:inset 0 1.2px 0 rgba(255,255,255,.13),inset 0 -1px 0 rgba(0,0,0,.25),0 0 0 .5px rgba(255,255,255,.06)!important;
 display:grid!important;place-items:center!important;transition:filter .12s}
.calculator-page .calc-keys button.utility{background:linear-gradient(180deg,#6b6b6e 0%,#58585b 100%)!important;font-size:35px!important}
.calculator-page .calc-keys button.operator{background:linear-gradient(180deg,#f5a542 0%,#ee9631 100%)!important;box-shadow:inset 0 1.2px 0 rgba(255,255,255,.28),inset 0 -1px 0 rgba(0,0,0,.12)!important}
.calculator-page .calc-keys button.operator.s3-on{background:#fff!important;color:#f09a36!important}
.calculator-page .calc-keys button:active{filter:brightness(1.35)}
.calculator-page .calc-keys button svg,.calculator-page .detail-calculator-tools button svg{display:block;pointer-events:none;width:var(--w)!important;height:var(--w)!important;stroke-width:var(--sw)!important;max-width:none!important}`;

  function patch(page) {
    for (const b of page.querySelectorAll('.calc-keys button[data-id]')) {
      const k = b.dataset.id;
      if (ICON[k] && !b.querySelector('svg')) { b.innerHTML = ICON[k]; b.setAttribute('aria-label', k); }
    }
    for (const b of page.querySelectorAll('.detail-calculator-tools button[data-a]')) {
      const ic = TOOL[b.dataset.a];
      if (ic && !b.querySelector('svg')) b.insertAdjacentHTML('beforeend', ic);
    }
  }

  const st = document.createElement('style'); st.id = 's3-calc-ui'; st.textContent = css; document.head.append(st);
  const scan = () => { const p = document.querySelector('.calculator-page'); if (p) patch(p); };
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  scan();
})();
