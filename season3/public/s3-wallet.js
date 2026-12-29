/* 시즌3: 지갑(Apple 지갑 모양). 카드가 겹쳐 있고 누르면 앞으로 나와 최근 거래가 보인다.
   모임통장 체크카드 거래는 카카오뱅크 앱(s3-bank.js)과 같은 장부를 쓴다. 4장 42,000원을 다른 카드로 내면 신한카드에 찍힌다. */
(() => {
  'use strict';
  if (typeof appNames === 'undefined' || !window.S3Bank) return;
  const ID = 'wallet', K = window.S3Bank;
  appNames[ID] = '지갑';
  const icon0 = appIcon;
  appIcon = function (id) {
    if (id !== ID) return icon0.apply(this, arguments);
    return '<span class="app-icon native-image s3-ic" data-app-id="wallet"><svg viewBox="0 0 60 60" aria-hidden="true"><defs><linearGradient id="wl-b" x2="0" y2="1"><stop stop-color="#3a3a3d"/><stop offset="1" stop-color="#121214"/></linearGradient><linearGradient id="wl-p" x2="0" y2="1"><stop stop-color="#e9e5dc"/><stop offset="1" stop-color="#cfcabf"/></linearGradient></defs><rect width="60" height="60" fill="url(#wl-b)"/><rect x="9" y="12.500" width="42" height="22" rx="4.500" fill="#4aa8de"/><rect x="9" y="18.200" width="42" height="22" rx="4.500" fill="#fdbd1b"/><rect x="9" y="23.900" width="42" height="22" rx="4.500" fill="#5fc45f"/><rect x="9" y="29.600" width="42" height="18" rx="4.500" fill="#f4675c"/><path d="M9 35.300h12.700c1.300 0 2 .7 2.500 1.800 1 2.300 3.100 3.900 5.800 3.900s4.800-1.600 5.800-3.900c.5-1.100 1.200-1.800 2.500-1.800H51V43a4.500 4.500 0 0 1-4.500 4.500h-33A4.500 4.500 0 0 1 9 43z" fill="url(#wl-p)"/></svg></span>';
  };
  try { const f = LAUNCH_FOLDERS.find((x) => x.id === 'essentials'); if (f && !f.apps.includes(ID)) f.apps.push(ID); } catch { /* 없음 */ }
  const won = K.won, pad = (n) => String(n).padStart(2, '0');
  const flag = (k) => !!window.S3Engine?.debug?.()?.S?.flags?.includes(k);
  const T = (y, m, d, t, name, amt, sub = '') => ({ y, m, d, t, name, amt, sub });
  const shinhan = () => [...(flag('pay_own') ? [T(2030, 12, 25, '11:02', '스몰커피 한남점', 42000, '서울 용산구')] : []), T(2030, 12, 19, '20:31', '하얀세탁소', 14000, '서울 용산구'), T(2030, 12, 7, '15:26', '백화점 본점 4층', 189000, '서울 중구'), T(2030, 11, 23, '20:48', '떡볶이 골목', 37000, '서울 마포구'), T(2030, 11, 7, '21:31', '한남면옥', 86000, '서울 용산구'), T(2030, 10, 26, '11:20', '원조 국밥', 11000, '서울 중구'), T(2030, 10, 25, '18:02', '핸드크림 온유', 24000, '서울 강남구')];
  const tmoney = () => [T(2030, 12, 24, '08:21', '효창공원앞역 → 강남역', 1550, '지하철'), T(2030, 12, 23, '19:12', '강남역 → 효창공원앞역', 1550, '지하철'), T(2030, 12, 23, '08:19', '효창공원앞역 → 강남역', 1550, '지하철'), T(2030, 12, 21, '15:40', '용산 03', 1200, '버스'), T(2030, 12, 20, '18:44', '강남역 → 효창공원앞역', 1550, '지하철')];
  const bank = (id) => K.book(id).list.filter((x) => x.amt < 0 && !/적금|통장|세이프|이정희|프리미엄|충전|한수빈|신정환|최영재/.test(x.name)).slice(0, 12).map((x) => T(x.y, x.m, x.d, x.t, x.name, -x.amt));
  const CARDS = [
    { id: 'shinhan', name: '신한카드', kind: '신용카드', no: '5820', html: () => `<div class="wc sh"><b>신한카드</b><i class="chip"></i><em>**** 5820</em><small>${esc(K.me())}</small><u>VISA</u></div>`, list: shinhan },
    { id: 'joint', name: '모임통장 체크카드', kind: '카카오뱅크 데이트 통장', no: '0024', html: () => `<div class="wc jt"><svg viewBox="0 0 128 160"><path fill-rule="evenodd" d="${K.MARK}" fill="#16233f"/></svg><b>데이트 통장</b><i class="chip"></i><em>**** 0024</em><small>모임통장 체크카드</small></div>`, list: () => bank('joint') },
    { id: 'mine', name: '카카오뱅크 체크카드', kind: '입출금통장', no: '0611', html: () => `<div class="wc kk"><svg viewBox="0 0 128 160"><path fill-rule="evenodd" d="${K.MARK}" fill="#1b1b1b"/></svg><b>check</b><i class="chip"></i><em>**** 0611</em><small>${esc(K.me())}</small></div>`, list: () => bank('mine') },
    { id: 'tmoney', name: '티머니', kind: '교통 카드', no: '7724', html: () => '<div class="wc tm"><b>티머니</b><strong>23,450원</strong><em>교통 카드</em></div>', list: tmoney },
    { id: 'pass', name: '사원증', kind: '(주)온결', html: () => `<div class="wc ps"><b>(주)온결</b><strong>${esc(K.me())}</strong><em>사원증 · 대리</em><small>본사 7층 · 1층 게이트</small></div>`, info: [['이름', () => K.me()], ['소속', () => '기획팀 · 대리'], ['발급일', () => '2030. 1. 2.'], ['마지막 출입', () => '12월 24일 오전 8:52']] },
    { id: 'stamp', name: '오븐 스물넷', kind: '스탬프 카드', html: () => `<div class="wc st"><b>오븐 스물넷</b><p>${Array.from({ length: 10 }, (_, i) => `<i class="${i < 7 ? 'on' : ''}"></i>`).join('')}</p><em>3개 더 모으면 소금빵 1개</em></div>`, info: [['모은 스탬프', () => '7개'], ['마지막 적립', () => '12월 15일 오후 12:21'], ['매장', () => '오븐 스물넷 효창점']] },
  ];
  const OLD = [['다이닝 온 예약', '2030. 2. 15.', '오후 8:00 · 2명'], ['강릉선 KTX', '2029. 7. 20.', '서울 08:01 · 5호차 7A, 7B'], ['TWS CONCERT 초대석', '2029. 5. 19.', '1매'], ['TWS CONCERT', '2027. 5. 22.', '2층 14구역 7열'], ['제주행 항공권', '2027. 7. 16.', '김포 07:05']];
  let open = '';
  const day = (x) => { const c = K.clock(); return x.y === 2030 && x.m === c.m && x.d === c.d ? x.t.replace(/^(\d+):(\d+)$/, (_, h, m) => `${+h < 12 ? '오전' : '오후'} ${(+h % 12) || 12}:${m}`) : x.y === 2030 && x.m === c.m && x.d === c.d - 1 ? '어제' : `${x.y === 2030 ? '' : x.y + '. '}${x.m}. ${x.d}.`; };
  const mark = (n) => { const h = [...n].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7); return `<i style="background:hsl(${h} 42% 46%)">${esc(n.replace(/^\(주\)/, '')[0])}</i>`; };

  function wallet() {
    current = ID; const c = CARDS.find((x) => x.id === open), w = c ? 0 : 1;
    render(`<div class="app-page wl ${c ? 'one' : ''}"><header>${c ? B('wl-close', '완료', 'class="wl-done"') : '<h1>지갑</h1>'}<span>${c ? B('wl-more', '<svg viewBox="0 0 24 24"><path d="M5 12h.01M12 12h.01M19 12h.01"/></svg>', `aria-label="카드 정보" data-id="${c.id}"`) : B('wl-old', '<svg viewBox="0 0 24 24"><path d="M12 7v5l3.5 2M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17z"/></svg>', 'aria-label="만료된 패스"')}</span></header>
<div class="wl-scroll">${c ? `<div class="wl-front">${c.html()}</div>${c.list ? `<p class="wl-pay"><svg viewBox="0 0 24 24"><path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM21 8v5"/></svg>${c.id === 'tmoney' ? '리더기에 대면 바로 찍혀요' : '측면 버튼을 두 번 눌러 결제'}</p><h2>최근 ${c.id === 'tmoney' ? '이용' : '거래'}</h2><div class="wl-list">${c.list().map((x) => `<div>${mark(x.name)}<span><b>${esc(x.name)}</b><small>${x.sub ? esc(x.sub) + ' · ' : ''}${day(x)}</small></span><strong>${won(x.amt)}</strong></div>`).join('')}</div>` : `<div class="wl-info">${c.info.map(([k, v]) => `<div><small>${k}</small><b>${esc(v())}</b></div>`).join('')}</div>`}` : `<div class="wl-stack">${CARDS.map((x, i) => B('wl-open', x.html(), `data-id="${x.id}" style="--i:${i}" aria-label="${x.name}"`)).join('')}</div>`}</div></div>`, 'white');
    if (w && open === '') S.querySelector('.wl-stack').classList.add('in');
  }
  extraRoutes[ID] = () => { open = ''; wallet(); };
  Object.assign(extraActions, {
    [ID]: extraRoutes[ID],
    'wl-open': (id, el) => {
      const all = [...S.querySelectorAll('.wl-stack>button')], top = S.querySelector('.wl-stack').getBoundingClientRect().top, k = (S.getBoundingClientRect().width / S.offsetWidth) || 1;
      open = id;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return wallet();
      for (const b of all) { b.style.transition = 'transform .32s cubic-bezier(.3,.8,.3,1),opacity .28s'; if (b === el) b.style.transform = `translateY(${-(b.getBoundingClientRect().top - top) / k}px)`; else { b.style.transform = 'translateY(420px)'; b.style.opacity = '0'; } }
      setTimeout(() => { if (current === ID && open === id) wallet(); }, 280);
    },
    'wl-close': () => { open = ''; wallet(); },
    'wl-more': (id) => { const c = CARDS.find((x) => x.id === id); sheet(`<h2>${c.name}</h2><p>${c.kind}${c.no ? ' · **** ' + c.no : ''}</p>${id === 'joint' || id === 'mine' ? B('wl-bank', '카카오뱅크에서 보기', `class="row" data-id="${id}"`) : ''}${B('dismiss', '확인', 'class="cancel"')}`); },
    'wl-bank': (id) => { closeOverlay(); open = ''; extraActions['kb-acc'](id); },
    'wl-old': () => { current = ID; render(`<div class="app-page wl"><header>${B('wl-close', '완료', 'class="wl-done"')}<span></span></header><div class="wl-scroll"><h1 class="wl-h">만료된 패스</h1><div class="wl-olds">${OLD.map(([a, b, c]) => `<div><b>${a}</b><small>${c}</small><time>${b}</time></div>`).join('')}</div></div></div>`, 'white'); },
  });
  window.S3Wallet = { card: (id) => CARDS.find((c) => c.id === id) };
})();
