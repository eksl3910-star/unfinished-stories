

(() => {
  'use strict';
  const sv = (d, c = '') => `<svg viewBox="0 0 24 24" class="${c}" aria-hidden="true"><path d="${d}"/></svg>`;
  const face = (n) => { const s = (window.S3Faces || {})[n]; return s ? `<img src="${s}" alt="">` : sv('M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4.5 20c.8-4 3.7-6 7.5-6s6.7 2 7.5 6z', 'fill'); };

  function findmy(b, opts, h) {
    const M = window.S3Map; if (!M) return null;
    const G = ['M6 6l12 12M12 3l7 17-7-4-7 4z', 'M6 3.5h12a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1zM11 17.5h2', 'M13 5l7 7-7 7M20 12H4'], C = ['#ff453a', '#0a84ff', '#5b6470'];
    return {
      html: `<div class="tl tl-map"><div class="tl-mapbox"></div><section><header><span class="tl-face">${face('정환')}</span><div><h1>${h.esc(b.title)}</h1><p>${h.esc(h.F(b.text || ''))}</p></div></header>
<div class="tl-rows">${opts.map((o, i) => `<button data-v="${i}"><i style="background:${C[i] || C[2]}">${sv(G[i] || G[2])}</i><span>${h.esc(h.F(o.text))}</span></button>`).join('')}</div></section></div>`,
      mount(ov) {
        const w = M.where(), a = w.me, j = w.jh || M.PLACE.show, d = Math.hypot(a[0] - j[0], a[1] - j[1]);
        const m = M.mount(ov.querySelector('.tl-mapbox'), { c: a, w: 460, cy: .36, pins: [{ at: a, html: '<i class="me"></i>', cls: 'dot' }, { at: j, html: `<i class="pf">${face('정환')}</i>` }] });
        setTimeout(() => m.go([(a[0] + j[0]) / 2, (a[1] + j[1]) / 2], Math.max(500, d * 2.1), 1100), 500);
      },
      after: (i) => (i === 2 ? null : { html: `<div class="tl-toast">${sv('m5 12.5 4.5 4.5L19 7.5')}<b>${i === 0 ? '위치 공유를 껐습니다' : '이제 iPad 위치가 공유됩니다'}</b></div>`, ms: 1100 }),
    };
  }

  function wallet(b, opts, h) {
    const card = (id) => (window.S3Wallet ? window.S3Wallet.card(id).html() : '');
    return {
      html: `<div class="tl tl-pay"><section><header><b>Apple Pay</b></header><div class="tl-card">${card('joint')}</div>
<dl><dt>카드</dt><dd>${h.esc(b.text || '')}</dd><dt>받는 곳</dt><dd>스몰커피 한남점</dd></dl><p class="tl-sum"><span>결제 금액</span><strong>${h.esc(b.title)}</strong></p>
${opts.map((o, i) => `<button data-v="${i}" class="${i ? 'sub' : 'main'}">${i ? '' : sv('M7 4H5a1 1 0 0 0-1 1v2M17 4h2a1 1 0 0 1 1 1v2M7 20H5a1 1 0 0 1-1-1v-2M17 20h2a1 1 0 0 0 1-1v-2M9 9.5v1M15 9.5v1M12 9.5v3.5h-1M9 15.5c1.7 1.3 4.3 1.3 6 0')}${h.esc(h.F(o.text))}</button>`).join('')}</section></div>`,
      after: (i) => ({ html: `<div class="tl tl-pay done"><section><header><b>Apple Pay</b></header><div class="tl-card swap">${card(i ? 'shinhan' : 'joint')}</div><div class="tl-ok"><i>${sv('m5 12.5 4.5 4.5L19 7.5')}</i><b>완료</b><small>스몰커피 한남점 ${h.esc(b.title)}</small></div></section></div>`, ms: 2000 }),
    };
  }

  /* 가상 톡 만들기: 위에 만들어지는 캡처, 아래에 고를 것. 눌러 보면 미리보기가 바뀌고 '다음' 으로 정한다 */
  function faketalk(b, opts, h) {
    const first = !!h.fakeLines(h.F(opts[0].text)), who = first ? b.title : (h.fake && h.fake.name) || '';
    const pic = (i) => { const o = h.F(opts[i].text), f = first && h.fakeLines(o); return window.S3Attach.capture(first ? { name: who, lines: [{ me: true, t: f[0] }, { t: f[1] }] } : { ...h.fake, at: o }); };
    return {
      html: `<div class="tl tl-ftk"><header><span></span><h1>가상 톡 만들기</h1><em>${first ? 1 : 2}/2</em></header><div class="tl-shot"><img src="${pic(0)}" alt="만들고 있는 대화"></div>
<section><h2>${first ? '대화 내용' : '보낸 시간'}</h2><div class="${first ? 'tl-talks' : 'tl-times'}" role="radiogroup">${opts.map((o, i) => { const t = h.F(o.text), f = first && h.fakeLines(t); return `<button data-p="${i}" role="radio" aria-checked="${!i}">${f ? `<span class="me">${h.esc(f[0])}</span><span>${h.esc(f[1])}</span>` : h.esc(t)}</button>`; }).join('')}</div><button class="tl-next" data-v="0">${first ? '다음' : '캡처 저장'}</button></section></div>`,
      mount(ov) {
        ov.querySelectorAll('[data-p]').forEach((el) => el.addEventListener('click', () => {
          ov.querySelectorAll('[data-p]').forEach((x) => x.setAttribute('aria-checked', String(x === el)));
          ov.querySelector('.tl-shot img').src = pic(+el.dataset.p); ov.querySelector('.tl-next').dataset.v = el.dataset.p;
        }));
      },
      after: (i) => (first ? null : { html: `<div class="tl tl-ftk saved"><div class="tl-shot"><img src="${pic(i)}" alt="저장한 캡처"></div><p>${sv('m5 12.5 4.5 4.5L19 7.5')}사진에 저장했어요</p></div>`, ms: 1900 }),
    };
  }

  const myHandle = () => { try { return xAccount('me').handle || 'me'; } catch { return 'me'; } };
  /* X 프로필에 원래 있던 글 (고르는 글 아래에 흐리게). 메인폰 X 앱의 내 프로필과 같은 글이다 */
  const oldPosts = (h, nm, hd) => `<div class="tl-old">${(window.S3X && window.S3X.old ? window.S3X.old(3) : []).map((p) => `<article><span class="tl-face">${face('')}</span><div><p class="n"><b>${h.esc(nm)}</b> @${h.esc(hd)} · ${h.esc(p.day)}</p><p>${h.esc(p.text)}</p>${p.img ? `<img class="tl-pic" src="${h.esc(p.img)}" alt="">` : ''}<p class="m"><span>${sv('M20.5 12a8.5 8.5 0 1 1-3.6-6.9A8.5 8.5 0 0 1 19.7 16l1 4.2-4.2-1')}${p.reply}</span><span>${sv('M12 20.5s-7.8-4.7-9.3-9.400C1.5 7.300 3.700 4.300 7 4.300c2.200 0 3.900 1.200 5 3 1.100-1.800 2.800-3 5-3 3.300 0 5.500 3 4.300 6.800-1.500 4.700-9.300 9.400-9.300 9.400z')}${p.like}</span></p></div></article>`).join('')}</div>`;

   
  function popup(b, opts, h) {
    const G = ['M12 19V5M6 11l6-6 6 6', 'M5 12h14M13 6l6 6-6 6', 'M8 5v14M16 5v14'], base = window.S3_BASE || '';
    const noti = `<div class="noti"><i>TALK</i><div><b>${h.esc(b.title)}</b><p>${h.esc(h.F(b.text || ''))}</p></div><small>지금</small></div>`;
    const pad = (cls, img, n) => `<div class="tl tl-pop ${cls}"><img class="bgp" src="${base}/s3img/ipad.webp" alt=""><div class="pad"><div class="scr"><img src="${base}/assets/story3/${img}.webp" alt=""><span class="ph1">12월 25일 오후 4:12</span>${n ? noti : ''}</div></div>`;
    return {
      html: `${pad('', 'g-stage', 1)}<footer>${opts.map((o, i) => `<button data-v="${i}">${sv(G[i] || G[2])}<span>${h.esc(h.F(o.text).replace(/^\(|\)$/g, ''))}</span></button>`).join('')}</footer></div>`,
      after: (i) => (i === 0 ? { html: pad('gone', 'g-stage', 1) + '</div>', ms: 1000 } : i === 1 ? { html: pad('next', 'g-stage2', 1) + '</div>', ms: 1200 } : null),
    };
  }

   
  function draft(b, opts, h) {
    if (!opts.every((o) => ((o.then || [])[0] || {}).me)) return popup(b, opts, h);
    const id = Object.keys(typeof STORY_CONVS === 'object' ? STORY_CONVS : {}).find((k) => STORY_CONVS[k] === b.title) || 'jh';
    const log = ((typeof ST === 'function' && ST().log && ST().log[id]) || []).filter((l) => l.text && !/^\[/.test(l.text)).slice(-5);
    const row = (t, me, at, un) => `<div class="r${me ? ' me' : ''}">${me ? '' : `<span class="tl-face">${face(b.title)}</span>`}<p>${h.esc(t)}</p><small>${un ? '<i>1</i>' : ''}${h.esc(at || '')}</small></div>`;
    const past = log.map((l) => row(l.text, l.who === 'me', l.time)).join('');
    const page = (more, foot) => `<div class="tl tl-kt"><header><span>${sv('m15 5-7 7 7 7')}</span><h1>${h.esc(b.title)}</h1><span></span></header><main>${past}${more}</main>${foot}</div>`;
    return {
      html: page('', `<footer><h2>쓰다 만 말</h2>${opts.map((o, i) => `<button data-v="${i}"><span>${h.esc(h.F(o.text))}</span>${sv('M12 19V5M6 11l6-6 6 6')}</button>`).join('')}</footer>`),
      after: (i) => ({ html: page(`<time>2030년 12월 26일 목요일</time>${row(h.F(opts[i].text), true, '오전 3:00', true)}`, '<div class="in">메시지 입력</div>'), ms: 2200 }),
    };
  }

  function x(b, opts, h) {
    const mine = !/^@/.test(b.title), nm = mine ? h.name || '나' : 'ㅇㅇ', hd = mine ? myHandle() : b.title.slice(1);
    const draft = (o) => { const m = h.F(o.text).match(/^(.+)\n“(.+)”$/); if (!m) return ''; const im = ((o.then || [])[0] || {}).x?.img, src = im && h.src(im); return `<small>${h.esc(m[1])}</small><div class="tl-tw"><span class="tl-face">${face('')}</span><div><b>${h.esc(nm)}</b><p>${h.esc(m[2])}</p>${src ? `<img src="${src}" alt="">` : ''}</div></div>`; };
    return {
      html: `<div class="tl tl-x"><div class="tl-ban"></div><span class="tl-face big">${face('')}</span><h1>${h.esc(nm)}</h1><p class="hd">@${h.esc(hd)}</p>${mine ? `<p class="fl">${h.esc(b.text).replace(/([\d,]+명)/, '<b>$1</b>')}</p>` : `<p class="bio">${h.esc(b.text)}</p><p class="fl">2030년 10월 가입　<b>0</b> 팔로잉　<b>3</b> 팔로워</p>`}<nav><b>게시물</b><span>답글</span><span>미디어</span><span>마음에 들어요</span></nav>
<div class="tl-xs">${opts.map((o, i) => { const d = draft(o); return `<button data-v="${i}" class="${d ? 'post' : ''}">${d || h.esc(h.F(o.text))}</button>`; }).join('')}</div>${mine ? oldPosts(h, nm, hd) : ''}</div>`,
    };
  }

  /* 위 상태 막대: 이 화면은 메인폰 위에 통째로 덮이므로 같은 시각을 다시 그린다(진짜 막대가 보이는 설치판에서는 그리지 않는다) */
  function bar(html) {
    const s = document.querySelector('#status'), t = (s && s.textContent.match(/\d{1,2}:\d{2}/) || [])[0];
    if (!t || !s.offsetHeight || s.offsetHeight < 30 || getComputedStyle(s).visibility === 'hidden') return html;
    const ic = '<svg viewBox="0 0 76 14"><rect x="0" y="8.5" width="3.2" height="4.5" rx="1"/><rect x="4.8" y="6" width="3.2" height="7" rx="1"/><rect x="9.6" y="3.5" width="3.2" height="9.5" rx="1"/><rect x="14.4" y="1" width="3.2" height="12" rx="1"/><path d="M32 2.6a11 11 0 0 1 7.8 3.2l1.6-1.7a13.4 13.4 0 0 0-18.8 0l1.6 1.7A11 11 0 0 1 32 2.6zm0 3.9a7 7 0 0 1 5 2l1.6-1.7a9.4 9.4 0 0 0-13.2 0L27 8.5a7 7 0 0 1 5-2zm0 3.8a3 3 0 0 0-2.200.9l2.200 2.200 2.200-2.200a3 3 0 0 0-2.200-.9z"/><rect x="47.5" y="1.5" width="23" height="11.5" rx="3.6" fill="none" stroke="currentColor" opacity=".4"/><rect x="49.5" y="3.500" width="17" height="7.5" rx="2"/></svg>';
    return html.replace(/(<div class="tl [^"]*">)/, `$1<div class="tl-st"><b>${t}</b>${ic}</div>`);
  }

  const V = { '나의 찾기': findmy, 지갑: wallet, '가상 톡 만들기': faketalk, X: x, 카카오톡: draft };
  window.S3Tools = { view: (b, opts, h) => { try { const v = V[b.app] ? V[b.app](b, opts, h) : null; if (v) { v.html = bar(v.html); const af = v.after; if (af) v.after = (i) => { const a = af(i); return a && { ...a, html: bar(a.html) }; }; } return v; } catch (e) { console.warn('도구 화면', e); return null; } } };
})();
