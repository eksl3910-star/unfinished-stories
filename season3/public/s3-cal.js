

(() => {
  'use strict';
  const EVENT = { y: 2026, m: 11, d: 24, title: '대사 7699', kind: 'ev' };
  const HOLI = [{ y: 2026, m: 11, d: 25, title: '크리스마스', kind: 'holi' }];
  const realNow = () => new Date(Math.round(performance.timeOrigin + performance.now()));

  const FONT = '-apple-system,BlinkMacSystemFont,"SF Pro Text","Apple SD Gothic Neo","Pretendard Variable",Pretendard,"Malgun Gothic",sans-serif';
  const css = `
#s3-cal{position:absolute;inset:0;z-index:9700;background:#fff;color:#000;font-family:${FONT};letter-spacing:-.3px;
 -webkit-font-smoothing:antialiased;-webkit-user-select:none;user-select:none;overflow:hidden}
#s3-cal.full{position:fixed}
#s3-cal *{box-sizing:border-box}
#s3-cal button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
#s3-cal svg{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}

#s3-cal .g{background:linear-gradient(180deg,rgba(255,255,255,.78),rgba(250,250,252,.6));-webkit-backdrop-filter:blur(14px) saturate(1.8);backdrop-filter:blur(14px) saturate(1.8);
 border:.5px solid rgba(0,0,0,.07);box-shadow:0 6px 22px rgba(0,0,0,.09),0 1px 3px rgba(0,0,0,.05),inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 1px rgba(0,0,0,.03);border-radius:999px}
#s3-cal .g:active{transform:scale(.96);transition:transform .12s}

#s3-cal .c-head{position:absolute;left:0;right:0;top:0;z-index:3;
 background:linear-gradient(180deg,rgba(255,255,255,.97) 0%,rgba(255,255,255,.93) 80%,rgba(255,255,255,.86) 100%);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
#s3-cal .c-sb{height:54px;display:flex;align-items:center;justify-content:space-between;padding:6px 30px 0 52px}
#s3-cal .c-sb time{font-size:17px;font-weight:600;letter-spacing:-.2px}
#s3-cal .c-sb .r{display:flex;align-items:center;gap:7px}
#s3-cal .c-sb .r svg{width:18px;height:12px}
#s3-cal .c-bat{position:relative;min-width:27px;height:13px;padding:0 3px;border-radius:4.5px;background:#000;color:#fff;font-size:11px;font-weight:700;line-height:13px;text-align:center;letter-spacing:-.3px}
#s3-cal .c-bat::after{content:"";position:absolute;right:-3px;top:4px;width:1.5px;height:5px;border-radius:0 1px 1px 0;background:rgba(0,0,0,.4)}
#s3-cal .c-bar1{display:flex;align-items:center;justify-content:space-between;padding:4px 15px 0}
#s3-cal .c-year{height:41px;display:flex;align-items:center;gap:5px;padding:0 17px 0 11px;font-size:17px;font-weight:500}
#s3-cal .c-year svg{width:22px;height:22px;stroke-width:2.3}
#s3-cal .c-tools{height:41px;display:flex;align-items:center;gap:0;padding:0 6px}
#s3-cal .c-tools span{width:51px;height:41px;display:grid;place-items:center}
#s3-cal .c-tools svg{width:23px;height:23px;stroke-width:2}
#s3-cal h1{margin:16px 19px 8px;font-size:34px;font-weight:700;letter-spacing:.4px;line-height:1.1}
#s3-cal .c-wk{display:grid;grid-template-columns:repeat(7,1fr);height:22px;align-items:center;text-align:center;font-size:11px;font-weight:500;border-bottom:.5px solid rgba(60,60,67,.29)}
#s3-cal .c-wk .we{color:#8e8e93}

#s3-cal .c-scroll{position:absolute;inset:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;scrollbar-width:none}
#s3-cal .c-scroll::-webkit-scrollbar{display:none}
#s3-cal .c-pad{height:var(--top,175px)}
#s3-cal .c-month{display:grid;grid-template-columns:repeat(7,1fr)}
#s3-cal .c-mname{grid-column:var(--c) / 8;height:44px;display:flex;align-items:flex-end;padding:0 0 7px 9px;font-size:20px;font-weight:700;border-bottom:.5px solid rgba(60,60,67,.2)}
#s3-cal .c-mname.cur{color:#ff3b30}
#s3-cal .c-cell{position:relative;height:104px;border-top:.5px solid rgba(60,60,67,.2);display:flex;flex-direction:column;align-items:center;padding-top:7px;min-width:0}
#s3-cal .c-cell.first{border-top:0}
#s3-cal .c-cell.blank{border-top:0}
#s3-cal .c-cell b{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:19.5px;font-weight:600;letter-spacing:-.2px;font-variant-numeric:tabular-nums}
#s3-cal .c-cell.we b{color:#8e8e93}
#s3-cal .c-cell.today b{width:37px;height:37px;margin-top:-1.5px;background:#ff3b30;color:#fff;font-weight:700}
#s3-cal .c-chip{display:flex;align-items:center;gap:2px;width:calc(100% - 4px);height:16px;margin-top:5px;padding:0 3px;border-radius:4px;overflow:hidden;white-space:nowrap;font-size:11px;font-weight:600;letter-spacing:-.4px;line-height:16px;
 -webkit-mask-image:linear-gradient(90deg,#000 78%,transparent);mask-image:linear-gradient(90deg,#000 78%,transparent)}
#s3-cal .c-chip.ev{background:rgba(255,59,48,.16);color:#d70015}
#s3-cal .c-chip.holi{background:rgba(175,82,222,.16);color:#8944ab}
#s3-cal .c-chip.holi i{flex:none;width:12px;height:12px;border-radius:50%;background:#af52de;color:#fff;font-style:normal;font-size:8px;line-height:12px;text-align:center}
#s3-cal .c-cell.ev{cursor:pointer}
#s3-cal .c-cell.ev:active{background:rgba(0,0,0,.04)}

#s3-cal .c-foot{position:absolute;left:0;right:0;bottom:0;z-index:3;height:118px;display:flex;align-items:flex-start;justify-content:space-between;padding:24px 22px 0;pointer-events:none;
 background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.75) 45%,rgba(255,255,255,.9))}
#s3-cal .c-foot>*{pointer-events:auto}
#s3-cal .c-today{height:44px;padding:0 21px;font-size:16px;font-weight:500}
#s3-cal .c-views{height:44px;display:flex;align-items:center;padding:0 6px}
#s3-cal .c-views span{width:52px;height:44px;display:grid;place-items:center}
#s3-cal .c-views svg{width:23px;height:23px;stroke-width:1.9}
#s3-cal .c-homebar{position:absolute;left:50%;bottom:8px;z-index:4;width:136px;height:5px;margin-left:-68px;border-radius:3px;background:#000}
#s3-cal.leaving{animation:s3c-out .75s cubic-bezier(.4,0,.6,1) forwards;transform-origin:var(--ox,50%) var(--oy,70%)}

html:has(#s3-cal) #pause-veil{display:none!important}
@keyframes s3c-out{0%{opacity:1;transform:scale(1)}55%{opacity:1;transform:scale(1.06)}100%{opacity:0;transform:scale(1.35)}}`;

  const I = {
    back: '<svg viewBox="0 0 24 24"><path d="m15 4.5-7.5 7.5 7.5 7.5"/></svg>',
    list: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="7" rx="2"/><rect x="3.5" y="13" width="17" height="7" rx="2"/><path d="M7 15.5h7M7 17.6h4"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.8"/><path d="m15.6 15.6 5 5"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 4.5v15M4.5 12h15"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15.5" rx="2.5"/><path d="M3.5 8.8h17" stroke-width="2.6"/><path d="M7.5 12.5h.01M10.5 12.5h.01M13.5 12.5h.01M16.5 12.5h.01M7.5 15.8h.01M10.5 15.8h.01M13.5 15.8h.01M16.5 15.8h.01" stroke-width="2"/></svg>',
    inbox: '<svg viewBox="0 0 24 24"><path d="M4 13.5 6.3 6.2c.2-.6.8-1 1.4-1h8.6c.6 0 1.2.4 1.4 1L20 13.5V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18z"/><path d="M4 13.5h4.5l1.2 2.2h4.6l1.2-2.2H20"/></svg>',
    signal: '<svg viewBox="0 0 18 12"><path d="M1.5 11V8.5M6 11V6.5M10.5 11V4M15 11V1.5" stroke-width="2.4"/></svg>',
    wifi: '<svg viewBox="0 0 17 12"><path d="M1.2 4.2a10.5 10.5 0 0 1 14.6 0M3.9 7a6.6 6.6 0 0 1 9.2 0" stroke-width="2"/><path d="M8.5 10.8 6.6 9a2.7 2.7 0 0 1 3.8 0z" fill="currentColor" stroke-width="1"/></svg>',
  };

  let el = null, onEnter = null, guard = null, asking = false, timer = null, battery = 80;

  const hm = (d) => `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`;

  const week = () => ({ en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ja: [...'대사 7701'], 'zh-CN': [...'대사 7702'] })[typeof I18N !== 'undefined' ? I18N.locale : 'ko'] || [...'일월화수목금토'];
  const chipsOf = (y, m, d) => [EVENT, ...HOLI].filter((e) => e.y === y && e.m === m && e.d === d);

  function monthHTML(y, m, now) {
    const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    const cur = now.getFullYear() === y && now.getMonth() === m;
    let h = `<section class="c-month" data-y="${y}" data-m="${m}" style="--c:${first + 1}">`;
    h += first ? `<span style="grid-column:1 / ${first + 1}"></span>` : '';
    h += `<div class="c-mname${cur ? ' cur' : ''}">${m + 1}월</div>`;
    for (let i = 0; i < first; i++) h += '<span class="c-cell blank"></span>';
    for (let d = 1; d <= days; d++) {
      const wd = (first + d - 1) % 7;
      const chips = chipsOf(y, m, d);
      const isEv = chips.some((c) => c === EVENT);
      const cls = ['c-cell', d <= 7 - first ? 'first' : '', wd === 0 || wd === 6 ? 'we' : '', cur && now.getDate() === d ? 'today' : '', isEv ? 'ev' : ''].join(' ');
      h += `<div class="${cls}"${isEv ? ' data-ev="1"' : ''}><b>${d}</b>${chips.map((c) => `<span class="c-chip ${c.kind}">${c.kind === 'holi' ? '<i>★</i>' : ''}${c.title}</span>`).join('')}</div>`;
    }
    return h + '</section>';
  }

  function build() {
    const now = realNow();

    const months = [];
    let t = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const end = new Date(Math.max(new Date(EVENT.y, EVENT.m + 1, 1), new Date(now.getFullYear(), now.getMonth() + 2, 1)));
    while (t <= end) { months.push([t.getFullYear(), t.getMonth()]); t = new Date(t.getFullYear(), t.getMonth() + 1, 1); }
    el.innerHTML = `
      <div class="c-scroll"><div class="c-pad"></div>${months.map(([y, m]) => monthHTML(y, m, now)).join('')}<div style="height:140px"></div></div>
      <header class="c-head">
        <div class="c-sb"><time>${hm(now)}</time><span class="r">${I.signal}${I.wifi}<span class="c-bat">${battery}</span></span></div>
        <div class="c-bar1">
          <button class="g c-year">${I.back}<span>${now.getFullYear()}년</span></button>
          <div class="g c-tools"><span>${I.list}</span><span>${I.search}</span><span>${I.plus}</span></div>
        </div>
        <h1>${now.getMonth() + 1}월</h1>
        <div class="c-wk">${week().map((w, i) => `<span class="${i === 0 || i === 6 ? 'we' : ''}">${w}</span>`).join('')}</div>
      </header>
      <footer class="c-foot"><button class="g c-today">오늘</button><div class="g c-views"><span>${I.grid}</span><span>${I.inbox}</span></div></footer>
      <i class="c-homebar"></i>`;
    const head = el.querySelector('.c-head'), sc = el.querySelector('.c-scroll'), title = el.querySelector('h1');
    el.style.setProperty('--top', head.offsetHeight + 'px');
    const yearLbl = el.querySelector('.c-year span');
    const toMonth = (y, m, smooth) => {
      const s = sc.querySelector(`.c-month[data-y="${y}"][data-m="${m}"]`);
      if (!s) return;
      let top = s.offsetTop - head.offsetHeight + 1;

      const ev = s.querySelector('[data-ev]');
      if (ev) top = Math.max(top, ev.getBoundingClientRect().bottom - sc.getBoundingClientRect().top + sc.scrollTop - (sc.clientHeight - 100));
      sc.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
    };
    toMonth(now.getFullYear(), now.getMonth(), false);

    sc.onscroll = () => {
      const line = sc.scrollTop + head.offsetHeight + 40;
      let cur = null;
      for (const s of sc.querySelectorAll('.c-month')) { if (s.offsetTop <= line) cur = s; else break; }
      if (cur) { title.textContent = `${+cur.dataset.m + 1}월`; yearLbl.textContent = `${cur.dataset.y}년`; }
    };
    el.querySelector('.c-today').onclick = () => toMonth(now.getFullYear(), now.getMonth(), true);

    el.querySelectorAll('.c-cell:not(.blank)').forEach((c) => (c.onclick = () => enter(c)));
  }

  async function enter(from) {
    if (!el || asking || el.classList.contains('leaving')) return;
    if (guard) {
      asking = true;
      const stay = await guard().catch(() => true);
      asking = false;
      if (stay || !el) return;
    }
    if (from) {
      const r = from.getBoundingClientRect(), b = el.getBoundingClientRect();
      el.style.setProperty('--ox', `${r.left - b.left + r.width / 2}px`);
      el.style.setProperty('--oy', `${r.top - b.top + r.height / 2}px`);
    }
    el.classList.add('leaving');
    document.getElementById('s3-news')?.remove();
    clearInterval(timer);
    setTimeout(() => { el.remove(); el = null; document.querySelector('#pause-veil button')?.click(); if (onEnter) onEnter(); }, 750);
  }

  function show(cb, { full = false, guard: g = null } = {}) {
    onEnter = cb; guard = g;
    if (!document.getElementById('s3-cal-css')) {
      const f = document.createElement('link');
      f.rel = 'stylesheet';
      f.href = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
      document.head.append(f);
      const st = document.createElement('style'); st.id = 's3-cal-css'; st.textContent = css; document.head.append(st);
    }
    el = document.getElementById('s3-cal') || Object.assign(document.createElement('div'), { id: 's3-cal' });
    el.classList.toggle('full', full);
    (document.querySelector('#phone .glass') || document.body).appendChild(el);
    build();
    try { navigator.getBattery?.().then((b) => { battery = Math.round(b.level * 100); const x = el && el.querySelector('.c-bat'); if (x) x.textContent = battery; }); } catch {   }
    clearInterval(timer);
    let day = realNow().getDate();
    timer = setInterval(() => {
      const t = el && el.querySelector('.c-sb time'), now = realNow();
      if (!t) return clearInterval(timer);
      if (now.getDate() !== day) { day = now.getDate(); build(); }
      else t.textContent = hm(now);
    }, 15000);
  }

  window.S3Cal = { show, enter, get open() { return !!el; } };
})();
