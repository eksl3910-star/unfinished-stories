

(() => {
  'use strict';

  /* 세컨폰 화면은 메인폰 유리(.glass) 안에 덮이는 #s3-root 에 그린다 */
  const root = document.getElementById('s3-root') || Object.assign(document.createElement('div'), { id: 's3-root' });
  (document.querySelector('#phone .glass') || document.body).appendChild(root);
  const $ = (s, r = root) => r.querySelector(s);
  const qs = new URLSearchParams(location.search);
  if (qs.has('dev')) qs.get('dev') === '0' ? localStorage.removeItem('s3.dev') : localStorage.setItem('s3.dev', '1');
  const DEV = !!localStorage.getItem('s3.dev');

  const LS = {
    get(k, d) { try { const v = localStorage.getItem('s3.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('s3.' + k, JSON.stringify(v)); } catch { /* 저장 공간이 꽉 차도 게임은 계속 */ } },
    del(k) { localStorage.removeItem('s3.' + k); },
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ── 환경 ─────────────────────────────────────────── */
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/.test(ua);
  const isSamsung = /SamsungBrowser/.test(ua);
  const isKakao = /KAKAOTALK/i.test(ua);
  const inApp = isKakao || (isIOS && !/Safari\//.test(ua)) || /Instagram|FBAN|FBAV|Line\/|NAVER|DaumApps|everytimeApp|Twitter|TikTok|musical_ly|BytedanceWebview|; wv\)/i.test(ua);
  const standalone = window.S3_AS_APP ? S3_AS_APP() : matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; // 설치한 앱, 또는 안드로이드에서 '설치하지 않고 계속하기'

  /* ── 서버 ─────────────────────────────────────────── */
  // 시즌2 폰의 pause.js 가 Date 를 '멈출 수 있는 가상 시계'로 바꿔 두므로, 0시 판정은 실제 시계(performance)로 한다
  const realNow = () => Math.round(performance.timeOrigin + performance.now());
  const Server = {
    skew: 0, state: null,
    async refresh() {
      try {
        // 답이 안 오는 연결(지하철 등)에서 끝없이 기다리지 않게 7초에 끊는다
        const cut = new AbortController(), late = setTimeout(() => cut.abort(), 7000);
        const s = await (await fetch('/api/state', { cache: 'no-store', signal: cut.signal })).json().finally(() => clearTimeout(late));
        this.skew = s.now - realNow();
        this.state = s;
      } catch { /* 오프라인: 마지막 값 유지 */ }
      return this.state;
    },
    now() { return realNow() + this.skew; },
    // 서버에 한 번도 못 닿았으면 열린 것으로 본다(이미 공개한 게임이다). 연결이 끊긴 사람이 캘린더에서 못 넘어갔다(2026-12-25)
    get open() { return this.state ? !!this.state.open : true; },
  };
  const post = (path, data) =>
    fetch(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })
      .then((r) => r.json()).catch(() => ({ error: 'net' }));
  const beacon = (path, data) => {
    path = S3_BASE + path;
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    if (!(navigator.sendBeacon && navigator.sendBeacon(path, blob))) post(path, data);
  };

  /* ── 접속 세기(관리자 집계) ──
     이 브라우저가 만든 무작위 번호와 '앱으로 열었는지·계정이 있는지'만 보낸다. 30분에 한 번, 또는 그 둘이 바뀌었을 때 */
  function seen() {
    try {
      if (DEV) return;
      const o = LS.get('seen') || {}, app = window.S3_INSTALLED ? 1 : 0, acct = localStorage.getItem('s3.acct') ? 1 : 0, at = Date.now();
      if (o.id && o.app === app && o.acct === acct && at - o.at < 1800e3) return;
      const id = o.id || [...crypto.getRandomValues(new Uint8Array(12))].map((x) => x.toString(16).padStart(2, '0')).join('');
      LS.set('seen', { id, app, acct, at });
      beacon('/api/visit', { id, app, acct });
    } catch { /* 저장이 막힌 브라우저는 세지 않는다 */ }
  }
  seen();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) seen(); });

  /* ── 서비스워커 / 푸시 ────────────────────────────── */
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register(S3_BASE + '/sw.js').catch(() => {});
    navigator.serviceWorker.addEventListener('message', (e) => {
      const m = e.data || {};
      if (m.type === 'push' && LS.get('nudged')?.e === m.e) LS.set('nudged', { e: m.e, at: 0 }); // 이미 온 연락
      if ((m.type === 'push' || m.type === 'notif') && /^open/.test(m.e)) { LS.set('gotOpen', true); onOpening(m.type === 'notif'); }
    });
  }
  if (/^open/.test(qs.get('from') || '')) LS.set('gotOpen', true);

  function u8(b64) {
    const s = atob(b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4));
    return Uint8Array.from(s, (c) => c.charCodeAt(0));
  }

  async function enablePush() {
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return { ok: false, why: 'unsupported' };
    const perm = await Notification.requestPermission(); // 반드시 탭 직후 첫 await
    if (perm !== 'granted') return { ok: false, why: 'denied' };
    try {
      const reg = await navigator.serviceWorker.ready;
      const { vapidPublicKey } = await (await fetch('/api/config')).json();
      if (!vapidPublicKey) return { ok: false, why: 'nokey' };
      let sub = await reg.pushManager.getSubscription();
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: u8(vapidPublicKey) });
      const id = await register(sub);
      if (!id) return { ok: false, why: 'server' };
      post('/api/test', { id });
      return { ok: true };
    } catch (e) {
      return { ok: false, why: 'error' };
    }
  }

  /** 구독을 서버에 올린다. 0시 전이면 서버가 0시 알림도 (다시) 예약한다. */
  async function register(sub) {
    const res = await post('/api/subscribe', {
      subscription: sub.toJSON(),
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
      lang: 'ko',
    });
    if (!res.id) return null;
    LS.set('subId', res.id);
    if (res.openingAt) LS.set('openingAt', res.openingAt);
    return res.id;
  }

  const pushMsg = (why) => why === 'denied'
    ? (window.S3_INSTALLED !== false ? '알림이 꺼져 있어요. 설정에서 캘린더 알림을 켜고 다시 눌러 주세요.' : '알림이 꺼져 있어요. 브라우저의 사이트 설정에서 알림을 켜고 다시 눌러 주세요.')
    : why === 'unsupported' ? '이 브라우저는 알림을 받을 수 없어요.' : '연결에 실패했어요. 다시 눌러 주세요.';

  /** 0시 연락이 이미 지나갔는지 */
  const texted = () => !!Server.state && Server.now() >= (LS.get('openingAt') || Server.state.launchAt);

  /* ── 가배포: 게임이 열리기 전에는 캘린더까지만 ─────── */
  const calGuard = async () => {
    if (!Server.open) await Server.refresh();
    if (Server.open) return false;
    window.S3Signup.event();
    return true;
  };
  /** 캘린더가 뜬 뒤: 0시 알림이 예약돼 있는지 확인하고, 아직 안 물어봤으면 알림을 묻는다 */
  async function calReady(fromPush) {
    await Server.refresh();
    if (Server.open) loadStory().catch(() => {}); // 못 받으면 세컨폰을 열 때 다시 받는다
    if (Server.open) { if (fromPush && mainCode()) { openPhone(); window.S3Cal.enter(); } return; }
    if (!Server.state || window.S3Signup.open) return;
    // 예전에 허용한 폰인데 0시 알림이 안 잡혀 있으면(시험 때 받은 구독 등) 다시 예약한다
    if (LS.get('push') && Server.now() < Server.state.launchAt && !(LS.get('openingAt') > Server.now())) {
      try {
        const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
        if (sub) await register(sub); else LS.del('push');
      } catch { /* 다음에 열 때 다시 */ }
    }
    if (LS.get('push') == null) window.S3Signup.alarm();
    else if (fromPush) window.S3Signup.event();
  }

  /* 앱을 열면 캘린더 위에 뜨는 안내. 글과 주소를 바꾸면(id 도 함께) 새 안내로 다시 뜬다.
     게시물을 열었거나 '다시 보지 않기'를 누른 폰에는 다시 안 뜨고, '닫기'는 이번만 닫는다 */
  const NEWS = {
    id: '', url: '', title: '', text: '', // url 을 채우면 안내 창이 뜬다
  };
  async function news() {
    if (!NEWS.url || LS.get('news') === NEWS.id) return;
    await sleep(600);
    while (window.S3Signup?.open) await sleep(400); // 처음 온 사람은 Apple 계정을 만든 뒤에
    const cal = document.querySelector('#s3-cal:not(.leaving)');
    if (!cal || document.getElementById('s3-news')) return;
    const el = Object.assign(document.createElement('div'), { id: 's3-news', className: 'overlay ios-alert-host' });
    el.innerHTML = `<div class="ios-alert" role="alertdialog" aria-modal="true" aria-labelledby="s3-news-t"><h2 id="s3-news-t">${NEWS.title}</h2><p>${NEWS.text}</p>
      <div class="s3-news-b"><button type="button" data-news="close">닫기</button><a href="${NEWS.url}" target="_blank" rel="noopener" data-news="open">게시물 보기</a></div>
      <button type="button" class="s3-news-n" data-news="never">다시 보지 않기</button></div>`;
    el.onclick = (e) => {
      const b = e.target.closest('[data-news]');
      if (!b) return;
      if (b.dataset.news !== 'close') LS.set('news', NEWS.id);
      setTimeout(() => el.remove(), 0); // 링크가 열린 뒤에 지운다
    };
    cal.parentNode.append(el);
  }

  /** 저장이 막힌 폰(s3-base.js 의 S3_NOSTORE): 닫으면 처음부터라는 것과 푸는 방법을 먼저 알린다. 앱을 켠 동안 한 번만 */
  function noStore() {
    if (sessionStorage.getItem('s3.noStoreOk') || document.getElementById('s3-news')) return;
    const el = Object.assign(document.createElement('div'), { id: 's3-news', className: 'overlay ios-alert-host no-store' });
    el.innerHTML = `<div class="ios-alert" role="alertdialog" aria-modal="true" aria-labelledby="s3-news-t"><h2 id="s3-news-t">진행 상황을 저장할 수 없습니다</h2>
      <p>쿠키가 차단되어 있어 앱을 닫으면 처음부터 다시 시작됩니다.</p>
      <p>${isIOS ? '설정 › 앱 › Safari › 고급에서 ‘모든 쿠키 차단’을 끄고 다시 열어 주세요.' : '브라우저 설정에서 쿠키 차단을 끄고 다시 열어 주세요.'}</p>
      <div class="s3-news-b"><button type="button">확인</button></div></div>`;
    el.querySelector('button').onclick = () => { sessionStorage.setItem('s3.noStoreOk', '1'); el.remove(); };
    (document.querySelector('#s3-cal')?.parentNode || document.body).append(el);
  }

  /** 등장인물 이름을 바꿨으면 알림에도 새 이름으로. 앱이 꺼져 있을 때 오는 알림은 서비스워커가 띄우므로, 바뀐 문구를 캐시에 적어 둔다(sw.js) */
  const named = (k) => { const e = self.S3_EVENTS && self.S3_EVENTS[k], s = window.TUS_CAST?.swap || ((x) => x); return e ? { title: s(e.title), body: s(e.body) } : null; };
  async function saveNamed() {
    try {
      if (!self.S3_EVENTS || !self.caches) return;
      const all = Object.fromEntries(Object.keys(self.S3_EVENTS).map((k) => [k, named(k)]));
      const c = await caches.open('s3-names');
      await c.put(S3_BASE + '/names.json', new Response(JSON.stringify(all)));
    } catch { /* 못 적으면 원래 이름으로 온다 */ }
  }
  addEventListener('s3-cast', saveNamed);

   
  async function localNotify(eventName) {
    try {
      if (Notification.permission !== 'granted') return;
      const reg = await navigator.serviceWorker.ready;
      const ev = named(eventName);
      if (!ev) return;
      reg.showNotification(ev.title, { body: ev.body, tag: eventName, icon: S3_BASE + '/icons/cal-192.png', badge: S3_BASE + '/icons/badge-cal-96.png', data: { e: eventName } });
    } catch { /* 무시 */ }
  }
  // 문구표를 폰에서도 쓰기 위해 불러 둔다
  { const s = document.createElement('script'); s.src = S3_BASE + '/events.js'; s.onload = () => { if (localStorage.getItem('unfinished-cast-v1')) saveNamed(); }; document.head.appendChild(s); }

  /* ── 동작 감지(폰 엎기) ────────────────────────────── */
  const Flip = {
    down: false, enabled: false, live: false, subs: new Set(), // live: 센서 값이 실제로 들어오는 중
    async request() {
      try {
        if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
          if ((await DeviceOrientationEvent.requestPermission()) !== 'granted') { this.denied = true; return false; }
        }
        if (!this.enabled) window.addEventListener('deviceorientation', this.onOrient);
        this.enabled = true;
        LS.set('flipOk', true);
        return true;
      } catch { return false; }
    },
    onOrient: (e) => {
      if (e.beta == null) return;
      Flip.live = true;
      // 화면이 바닥을 보면 beta 가 ±180 근처
      Flip.set(Math.abs(e.beta) > 140 && Math.abs(e.gamma || 0) < 50);
    },
    set(d) { if (d !== this.down) { this.down = d; this.subs.forEach((f) => f(d)); } },
    on(f) { this.subs.add(f); return () => this.subs.delete(f); },
  };
  // iOS 는 앱을 새로 열 때마다(처음부터 다시 하기 포함) 탭한 순간에 다시 허용을 받아야 한다.
  // (2026-12-25) 손가락을 대는 순간(pointerdown)에 한 번만 물었더니 iOS 가 '탭'으로 안 쳐서 늘 실패했고, 다시 시작한 회차에서 엎기가 안 먹혔다.
  // 탭이 끝날 때(click)마다, 받거나 거절할 때까지 묻는다
  if (!isIOS) Flip.request();
  else {
    const again = () => { if (Flip.enabled || Flip.denied) return removeEventListener('click', again, true); if (LS.get('flipOk') || LS.get('profile')) Flip.request(); };
    addEventListener('click', again, true);
  }
  if (DEV) addEventListener('keydown', (e) => { if (e.key === 'f' || e.key === 'F') Flip.set(!Flip.down); });

  /* ── 앱을 비우면 오는 연락 ─────────────────────────── */
  // (2026-12-25) 답을 안 한 채로 두면 앱을 나갈 때마다 같은 알림이 또 와서 '30분마다 전화 왜 안 받아가 온다'는 문의가 있었다 → 질문 하나에 한 번만.
  // nudged = { e: 알림 이름, at: 오기로 한 시각 }. 답을 하면 지운다
  const Nudge = {
    pending: null, // { event, delay }
    set(n) { this.pending = n; },
    clear() { this.pending = null; LS.del('nudged'); },
    came(e) { const n = LS.get('nudged'); return !!n && n.e === e && n.at <= realNow(); },
  };
  // 앱이 꺼졌다가 새로 열리면 '돌아왔다'는 신호가 안 가서, 하고 있는 중에 연락이 왔다 → 열자마자 예약을 지운다
  if (LS.get('subId') && LS.get('nudged')?.at > realNow()) { beacon('/api/disarm', { id: LS.get('subId') }); LS.del('nudged'); }
  document.addEventListener('visibilitychange', () => {
    const id = LS.get('subId');
    if (!id || !Server.open) return;
    if (document.hidden) {
      if (!LS.get('gotOpen') && LS.get('profile')) beacon('/api/arm', { id, event: 'open1' }); // 늦게 온 사람의 오프닝
      else if (Nudge.pending && !Nudge.came(Nudge.pending.event)) {
        beacon('/api/arm', { id, event: Nudge.pending.event, delay: Nudge.pending.delay });
        LS.set('nudged', { e: Nudge.pending.event, at: realNow() + Nudge.pending.delay * 1000 });
      }
    } else {
      beacon('/api/disarm', { id });
      if (LS.get('nudged')?.at > realNow()) LS.del('nudged');
    }
  });

  /* ── 화면: 개통 안내(브라우저 탭) ─────────────────── */
  addEventListener('beforeinstallprompt', () => root.querySelector('.install')?.classList.add('can')); // 이벤트는 s3-base.js 가 받아 둔다

  function screenInstall() {
    const url = location.origin + S3_BASE + '/';
    let how;
    if (inApp) {
      const ext = isKakao
        ? `kakaotalk://web/openExternal?url=${encodeURIComponent(url)}`
        : isAndroid ? `intent://${location.host}${S3_BASE}/#Intent;scheme=https;package=com.android.chrome;end` : '';
      how = `
        <p class="lead">이 화면에서는 설치할 수 없어요.</p>
        <p>${isIOS ? 'Safari' : 'Chrome'}에서 다시 열어 주세요.</p>
        ${ext ? `<a class="btn" href="${esc(ext)}">${isIOS ? 'Safari로' : 'Chrome으로'} 열기</a>` : ''}
        <button class="btn ghost" id="copy">링크 복사</button>
        ${isAndroid ? '<p class="hint">버튼이 안 되면 링크를 복사해서 Chrome 주소창에 붙여 넣으세요.</p>' : ''}`;
    } else if (isIOS) {
      how = `
        <ol class="steps">
          ${/CriOS|FxiOS|EdgiOS|Whale/.test(ua) ? '<li>주소창 옆 공유 버튼을 누르세요</li>' : '<li>주소창 옆 ··· 버튼을 누르세요 (없으면 다음으로)</li><li>공유 버튼을 누르세요</li>'}
          <li><b>홈 화면에 추가</b>를 누르세요</li>
          <li>홈 화면에 생긴 <b>캘린더</b>를 여세요</li>
        </ol>
        <p class="hint">홈 화면에 추가가 안 보이면 링크를 복사해서 Safari에서 열어 주세요.</p>
        <button class="btn ghost" id="copy">링크 복사</button>`;
    } else {
      how = `
        <button class="btn" id="install-btn">설치</button>
        ${isAndroid ? '<button class="btn ghost" id="go-web">설치하지 않고 계속하기</button>' : ''}
        <ol class="steps">
          ${isSamsung ? '<li>아래 <b>≡</b> 메뉴를 누르세요</li><li><b>현재 페이지 추가</b> › <b>홈 화면</b></li>'
            : '<li>오른쪽 위 <b>⋮</b> 메뉴를 누르세요</li><li><b>앱 설치</b> 또는 <b>홈 화면에 추가</b>를 누르세요</li>'}
          <li>홈 화면에 생긴 <b>캘린더</b>를 여세요</li>
        </ol>`;
    }
    root.innerHTML = `
      <main class="install${window.S3_INSTALL ? ' can' : ''}">
        <img class="install-icon" src="${S3_BASE}/icons/cal-192.png" alt="">
        <h1>캘린더 설치</h1>
        <p class="sub">홈 화면에 추가한 <b>캘린더</b>를 열고, <b>12월 24일</b> 일정을 누르세요.</p>
        ${how}
        ${langRow()}
      </main>`;
    const copy = $('#copy');
    if (copy) copy.onclick = async () => { try { await navigator.clipboard.writeText(url); copy.textContent = '복사했어요'; } catch { prompt('링크', url); } };
    const ib = $('#install-btn');
    if (ib) ib.onclick = async () => {
      const e = window.S3_INSTALL;
      if (!e) return;
      e.prompt(); await e.userChoice;
      window.S3_INSTALL = null; $('.install').classList.remove('can');
    };
    const web = $('#go-web');
    if (web) web.onclick = () => { localStorage.setItem('s3.web', '1'); location.reload(); };
  }

  /* ── 화면: 개통(처음 한 번) ────────────────────────── */
  const NOTICE = '위 내용을 이해했습니다';

  /* 메인폰 온보딩에서 받은 생일 → 계산기 암호(앞자리 0 없이: 6월 11일 → 611, 12월 5일 → 1205) */
  function mainBirthday() {
    try {
      const b = (typeof state !== 'undefined' && state && state.birthday) || '';
      const m = String(b).match(/(\d{1,2})\D*(\d{1,2})\s*$/) || String(b).match(/^(\d{2})(\d{2})$/);
      if (!m) return null;
      const mo = +m[1], d = +m[2];
      return mo >= 1 && mo <= 12 && d >= 1 && d <= 31 ? { m: mo, d } : null;
    } catch { return null; }
  }
  const mainCode = () => { const b = mainBirthday(); return b ? String(b.m) + String(b.d).padStart(2, '0') : null; };
  const mainName = () => { try { return (typeof state !== 'undefined' && state && state.name) || ''; } catch { return ''; } };

  /* 시즌2 시작 화면(onboarding.css 의 onb-*)과 같은 틀. 알림은 캘린더에서 묻고, 여기서는 묻지 않는다 */
  const onb = (html) => { root.innerHTML = `<div class="app-page onb-page"><div class="onb-scroll">${html}</div></div>`; };
  function screenSetup(step = 1) {
    if (step === 1) {
      const needAsk = isIOS && typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function';
      const agreed = typeof state !== 'undefined' && !!state.noticeAck; // 메인폰을 시작할 때 이미 같은 고지문을 읽고 적었다
      onb(`<div class="onb-hero small"><div class="s2-sim">${window.S3Second.app('계산기')}</div><h1>세컨폰 개통</h1><p>메인폰 계산기 안에 숨는 두 번째 휴대폰</p></div>
        <ol class="onb-notice">
          <li><b>연인을 속이는 이야기</b>연인을 속이는 장면이 나옵니다. 모든 인물·대화·게시물·계정은 가상이며 실제 인물이나 소속사와 관계없습니다.</li>
          <li><b>밖으로 나가지 않습니다</b>게임 속 답장·게시는 외부로 전송되지 않습니다.</li>
          <li><b>이어 하기</b>다른 기기에서 이어 할 수 있도록 게임 속 Apple 계정(아이디·암호 해시)과 진행 기록이 서버에 저장됩니다.</li>
          ${needAsk ? '<li><b>화면 숨기기</b>휴대폰을 엎어 화면을 숨기는 장면이 있습니다. 개통할 때 동작 및 방향 접근을 묻습니다.</li>' : ''}
        </ol>
        ${agreed ? '' : `<label class="onb-type"><span>아래 문장을 그대로 입력해 주세요</span><em>${NOTICE}</em><input id="agree" autocomplete="off"></label>`}
        <button class="onb-primary" id="next" ${agreed ? '' : 'disabled'}>개통하기</button>`);
      const a = $('#agree');
      if (a) {
        a.addEventListener('paste', (e) => e.preventDefault());
        a.addEventListener('input', () => { const ok = noticeOk(a.value); a.classList.toggle('ok', ok); $('#next').disabled = !ok; });
      }
      $('#next').onclick = async () => { $('#next').disabled = true; try { await Flip.request(); } catch { /* 거절해도 버튼으로 할 수 있다 */ } screenSetup(2); };
    } else {
      LS.set('profile', { nick: mainName(), code: mainCode(), createdAt: Date.now() });
      onb(`<div class="onb-hero small"><h1>개통 완료</h1><p>메인폰 계산기에 이 숫자를 치고 = 를 누르면<br>언제든 세컨폰으로 옵니다</p></div>
        <div class="s2-code"><output>${esc(mainCode() || '')}</output><div><span>내 생일</span><b>=</b></div></div>
        <button class="onb-primary" id="ok">세컨폰 열기</button>`);
      $('#ok').onclick = () => openPhone();
    }
  }

  

  function hookMainCalculator() {
    if (typeof extraActions === 'undefined' || typeof extraActions.calc !== 'function') return false;
    const base = extraActions.calc;
    extraActions.calc = function (key) {
      try {
        const code = mainCode();
        if (key === '=' && code && !calcOp && String(calcDisplay) === code) {
          base.call(this, 'AC');
          openPhone();
          return;
        }
      } catch { /* 계산기 내부 변수가 바뀌면 그냥 계산기로 둔다 */ }
      return base.apply(this, arguments);
    };
    return true;
  }

  /* ── 세컨폰: 공개 전 잠금화면 / 공개 후 이야기 ─────── */
  let pollTimer = null;
  let phoneOpen = false;

  async function openPhone() {
    // 시즌2처럼 게임을 시작하기 전에 등장인물 이름을 바꿀지 먼저 묻는다(kk-custom.js). 정하면 이어서 세컨폰
    if (window.TUS_CAST?.need?.() && !localStorage.getItem('s3.save') && !window.S3Engine?.running) {
      root.innerHTML = '';
      window.TUS_CAST.ask(() => { try { lock(); } catch { /* 메인폰 화면은 그대로 */ } openPhone(); });
      return;
    }
    phoneOpen = true;
    // 이야기가 이미 돌고 있으면(메인폰에 잠깐 나갔다 온 경우) 보던 화면 그대로 다시 보여 준다
    root.classList.remove('away', 'ovonly');
    if (window.S3Engine?.running) return;
    if (!LS.get('profile')) return screenSetup();
    root.innerHTML = '<div class="s2-lockpage"><div class="wallpaper"></div></div>';
    if (!Server.state) await Server.refresh();
    if (!Server.open) return screenLocked();
    startOrWait();
  }

  function clockText(t) {
    const d = new Date(t);
    return { time: `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`, date: `${d.getMonth() + 1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일` };
  }

  /** 잠금 화면(메인폰과 같은 모양) */
  function lockPage(c, notes = [], foot = '') {
    root.innerHTML = `<div class="s2-lockpage"><div class="wallpaper"></div>${window.S3Second.lock({ date: c.date, time: c.time, notes, foot })}<button class="home-bar home-indicator light" aria-label="닫기"><span></span></button></div>`;
    $('.home-bar').onclick = closePhone;
  }

  function screenLocked() {
    const draw = () => {
      const c = clockText(Server.now());
      const w = Server.state ? Server.state.waiting : 0;
      lockPage(c, [{ title: '계산기', body: '알림 1개 · 미리보기 숨김', at: '' }], `0시 대기 중 ${w.toLocaleString('ko-KR')}명`);
      const n = $('.lock-noti'); n.onclick = () => { n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); };
    };
    draw();
    clearInterval(pollTimer);
    pollTimer = setInterval(async () => {
      await Server.refresh();
      if (Server.open) { clearInterval(pollTimer); startOrWait(); } else if (phoneOpen) draw();
    }, 15000);
  }

  /** 공개 후: 알림이 왔는지 따지지 않고 바로 시작한다.
      (2026-12-24) 알림을 기다리면 0시 직후 몇 초, 해외에 있는 사람은 현지 0시까지 빈 잠금 화면에 갇혔다. */
  function startOrWait() {
    clearInterval(pollTimer);
    LS.set('gotOpen', true);
    return startStory();
  }

  function onOpening(tapped) {
    if (tapped && !Server.open && window.S3Cal?.open) { calGuard(); return; }
    if (phoneOpen && Server.open && !window.S3Engine?.running) startStory();
  }

  let storyFile = null;
  /** 이야기 파일. 게임이 열려 있으면 캘린더에 있는 동안 미리 받아 둔다(calReady) */
  const loadStory = () => (storyFile = storyFile || (async () => {
    await new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = S3_BASE + '/story/s3.js?t=' + Date.now();
      s.onload = res; s.onerror = rej;
      setTimeout(rej, 20000); // 받다가 멈춘 연결은 끊고 다시 받는다
      document.head.appendChild(s);
    });
    await window.S3Tr?.load('/story/s3.*.js'); // 다른 나라 말로 하는 사람만
  })().catch((e) => { storyFile = null; throw e; }));

  let starting = false;
  async function startStory() {
    clearInterval(pollTimer);
    if (starting) return;
    // 앱을 켜자마자 계산기로 세컨폰을 열면, 저절로 이어 돌린 이야기와 겹쳐 두 번 시작했다(폰 엎기 화면이 멈추고 세컨폰이 안 열림, 2026-12-25)
    if (window.S3Engine?.running) return;
    root.innerHTML = '<div class="s2-lockpage"><div class="wallpaper"></div></div>';
    if (!window.S3_STORY) {
      // (2026-12-25) 이야기 파일을 한 번 못 받으면 '--:--'만 있는 빈 화면에서 영영 못 나왔다 → 받을 때까지 다시 받고, 그동안 이유를 보여 준다
      starting = true;
      for (;;) {
        try { await loadStory(); break; } catch {
          if (phoneOpen) lockPage(clockText(Server.now()), [], '연결이 끊겼어요. 다시 연결하고 있어요.');
          await sleep(2500);
        }
      }
      starting = false;
      if (window.S3Engine?.running) return;
      root.classList.toggle('away', !phoneOpen); // 받는 사이에 열었거나 닫았으면 그대로 따른다
    }
    window.S3Engine.mount(root, {
      dev: DEV,
      profile: LS.get('profile'),
      flip: Flip,
      nudge: Nudge,
      notify: localNotify,
      close: endStory,
      leave: closePhone,
      toMain,
      back: watched,
      away: () => root.classList.contains('away') || root.classList.contains('ovonly'),
      ping: mainPing,
      main: window.S3Main || null,
      hadPush: !!LS.get('push'),
    }, window.S3_STORY);
  }

  /** 세컨폰을 닫고 메인폰으로. tid 가 있으면 그 카톡 대화방을 연다. 세컨폰은 메인폰 안에 있으므로 메인폰은 이미 풀려 있다 */
  function toMain(tid) {
    try { deviceUnlocked = true; locked = false; home(); } catch { /* 메인폰 화면을 못 바꾸면 그대로 */ }
    closePhone();
    if (tid) try { chat(tid); } catch { /* 홈 화면에 둔다 */ }
  }

  /** 캘린더 일정으로 들어왔을 때: 아직 한 번도 시작하지 않았으면 세컨폰 개통부터 저절로 연다.
      (2026-12-24) 0시 알림을 눌러야만 열려서, 앱을 그냥 연 사람은 계산기를 열기 전까지 아무 문자도 못 받았다 */
  async function begin() {
    await booted;
    if (!Server.open || phoneOpen || window.S3Engine?.running || !mainCode() || localStorage.getItem('s3.save')) return;
    let runs = 0; try { runs = JSON.parse(localStorage.getItem('s3.meta') || '{}').runs || 0; } catch { /* 처음 */ }
    if (!runs || LS.get('again')) { LS.del('again'); openPhone(); return; } // again: 메인폰에서 '처음부터 다시 하기'를 눌렀다
    // 엔딩을 본 뒤 앱을 다시 연 사람: 빈 홈 화면만 나와서 어떻게 다시 하는지 몰랐다(2026-12-25) → 다시 할지 묻는다
    try { await loadStory(); } catch { return; }
    if (phoneOpen || window.S3Engine?.running || document.querySelector('.st-end-card')) return;
    let got = []; try { got = JSON.parse(localStorage.getItem('s3.meta') || '{}').endings || []; } catch { /* 없음 */ }
    const all = window.S3_STORY.endings;
    endCard({ ask: '처음부터 다시 할까요?', color: '#7fb2e6', n: all.filter((e) => got.includes(e.id)).length, all: all.length }, () => {});
  }

  /** 세컨폰 닫기(홈 바). 이야기는 멈추지 않는다 — 메인폰으로 나가 있는 동안에도 메인폰 카톡으로 연락이 온다. */
  function closePhone() {
    phoneOpen = false;
    clearInterval(pollTimer);
    try { if (current === 'lock') { deviceUnlocked = true; locked = false; home(); } } catch { /* 그대로 */ }
    if (window.S3Engine?.running) { window.S3Engine.hide?.(); root.classList.add('away'); return; }
    root.innerHTML = ''; // 메인폰(계산기 화면)이 다시 보인다
  }

   
  function endStory() {
    phoneOpen = false;
    clearInterval(pollTimer);
    Nudge.clear();
    if (window.S3Engine) window.S3Engine.unmount();
    root.classList.remove('away');
    root.innerHTML = '';
  }

  /** 세컨폰이 닫혀 있을 때 메인폰에 뜨는 알림. 세컨폰 연락은 '계산기' 이름으로 내용 없이(누르면 메인폰 계산기) */
  function mainPing(kind, text) {
    try {
      if (typeof floodBanner !== 'function') return;
      if (kind === 'x') floodBanner('x', 'X', text);
      else {
        floodBanner('calculator', '계산기', '알림 1개');
        // 답을 기다리는 알림이라 2.6초 만에 사라지면 놓친다: 홈 화면에서는 7초, 다른 앱에서는 4.5초
        const el = document.getElementById('flood-banner');
        if (el) { clearTimeout(floodShowing); floodShowing = setTimeout(() => el.classList.remove('in'), current === 'home' ? 7000 : 4500); }
      }
    } catch { /* 배너 실패는 무시 */ }
  }

  // '계산기' 알림을 누르면 세컨폰이 열린다(잠겨 있으면 암호 → 세컨폰). 이야기를 시작하기 전이면 메인폰 계산기
  document.addEventListener('click', (e) => {
    const fb = e.target.closest('#flood-banner');
    if (!fb || fb.dataset.app !== 'calculator') return;
    e.stopImmediatePropagation(); e.preventDefault();
    fb.classList.remove('in');
    try {
      if (typeof deviceUnlocked !== 'undefined' && !deviceUnlocked) {
        // 시즌2 잠금 해제는 대화방만 이어서 열어 주므로, 풀리는 순간 계산기를 직접 연다(1분 안에)
        passcode();
        const until = Date.now() + 60000;
        const t = setInterval(() => {
          if (deviceUnlocked) { clearInterval(t); toSecond(); }
          else if (Date.now() > until || current === 'lock') clearInterval(t);
        }, 150);
      } else toSecond();
    } catch { /* 시즌2 함수가 바뀌면 무시 */ }
  }, true);
  // 이야기가 돌고 있으면 알림에서 바로 세컨폰의 그 대화방으로(알림을 누르면 대화방이 열리는 아이폰처럼). 아니면 계산기
  function toSecond() {
    if (!window.S3Engine?.running) { if (current !== 'calculator') extraRoutes.calculator(); return; }
    openPhone();
    window.S3Engine.toWaiting?.();
  }

  // 세컨폰을 보는 중에 메인폰 알림 배너(카톡 등)를 누르면 메인폰으로 나간다
  document.addEventListener('click', (e) => { if (phoneOpen && e.target.closest('#flood-banner')) closePhone(); }, true);

  /* ── 설치한 앱(터치폰): 게임 속 홈 바는 숨기고 '톡' 누르면 홈 ──────────
     웹앱은 진짜 홈 바(쓸어 올리면 앱이 닫힘)를 끌 수 없다. 게임 속 홈 바가 같은 자리에 보이면 쓸어 올리다 앱이 닫히므로,
     게임 속 바는 그리지 않고(진짜 바만 보임) 그 자리를 톡 누르면 게임 속 홈으로 간다. ?tapbar=1 로 브라우저에서도 시험 가능. */
  if ((standalone && matchMedia('(pointer: coarse)').matches) || qs.has('tapbar')) {
    document.documentElement.classList.add('s3-tapbar');
    let down = null;
    document.addEventListener('pointerdown', (e) => { down = e.target.closest('#home') ? { x: e.clientX, y: e.clientY, t: Date.now() } : null; }, true);
    document.addEventListener('pointerup', (e) => {
      if (!down) return;
      const tap = Math.hypot(e.clientX - down.x, e.clientY - down.y) < 12 && Date.now() - down.t < 600;
      down = null;
      if (!tap) return;
      try {
        // 잠금화면: 원래는 쓸어 올려 암호 화면을 여는데, 설치한 앱에선 쓸어 올리면 앱이 닫히므로 톡으로 연다
        if (current === 'lock') { if (typeof passcode === 'function') passcode(); return; }
        if (typeof deviceUnlocked !== 'undefined' && !deviceUnlocked) return; // 시작하기·암호 화면에서는 아무 일 없음
        if (current === 'home' || current === 'setup') return;
        if (typeof closeOverlay === 'function') closeOverlay();
        home();
      } catch { /* 시즌2 함수가 바뀌면 무시 */ }
    }, true);
  }

  /* ── 시작 ─────────────────────────────────────────── */
   
  if (typeof extraActions !== 'undefined') extraActions['endings-open'] = () => {
    document.querySelector('.ec-page')?.remove();
    // 이야기 파일이 아직 없으면(앱을 막 열었거나 연결이 느릴 때) 화면부터 열고, 받는 대로 다시 그린다
    const all = window.S3_STORY?.endings || Array(15).fill({});
    if (!window.S3_STORY) { const again = (n) => loadStory().then(() => document.querySelector('.ec-page') && extraActions['endings-open']()).catch(() => { if (n) setTimeout(() => again(n - 1), 2000); }); again(5); }
    let seen = []; try { seen = JSON.parse(localStorage.getItem('s3.meta') || '{}').endings || []; } catch { /* 없음 */ }
    const n = window.S3_STORY ? all.filter((e) => seen.includes(e.id)).length : seen.filter((id) => id !== 'gaiden').length, el = document.createElement('div');
    el.className = 'ec-page';
    el.innerHTML = `<header>${B('endings-close', '닫기', 'class="ec-close"')}<h2>엔딩 모음</h2><span>${n} / ${all.length}</span></header><ul>${window.S3_STORY && seen.includes('gaiden') ? `<li class="ec-row ec-gaiden" style="--end:#c99ad6"><span class="ec-kind">외전</span><b>${esc(S3_STORY.gaiden.title)}</b>${B('gaiden-replay', '다시 보기')}</li>` : ''}${[...all.filter((e) => seen.includes(e.id)), ...all.filter((e) => !seen.includes(e.id))].map((e) => (seen.includes(e.id) ? `<li class="ec-row" style="--end:${e.hidden ? '#c99ad6' : '#7fb2e6'}"><span class="ec-kind">${e.hidden ? '히든 엔딩' : '엔딩'}</span><b>${esc(e.title)}</b>${B('ending-watch', '다시 보기', `data-id="${esc(e.id)}"`)}</li>` : '<li class="ec-row ec-locked"><b>???</b></li>')).join('')}</ul><div class="ec-foot">${n ? B('support-open', '개발자의 서버비 1/N 해주기', 'class="ec-again"') : ''}${B('endings-again', '처음부터 다시 하기', 'class="ec-again"')}</div>`;
    document.querySelector('.glass').append(el);
  };

  /* 본 엔딩 다시 보기(시즌2의 '이 엔딩으로 돌아가기'). 마지막 장면부터 실제 화면에서 다시 흐르고, 하던 이야기는 엔진이 맡아 둔다(engine.js E.again) */
  let watching = 0;
  async function rewatch(id) {
    watching++;
    document.querySelectorAll('.ec-page, .st-end-card').forEach((x) => x.remove());
    Nudge.clear();
    await window.S3Engine.again(id);
    openPhone();
  }
  /** 다시 보기가 끝나면 엔딩 모음으로. 목록을 닫으면 하던 이야기가 메인폰에서 이어진다 */
  async function watched() {
    const mine = ++watching;
    toMain();
    extraActions['endings-open']();
    while (document.querySelector('.ec-page')) await sleep(300);
    if (mine !== watching || phoneOpen || window.S3Engine.running || !localStorage.getItem('s3.save')) return;
    root.classList.add('away');
    startStory();
  }
  if (typeof extraActions !== 'undefined') {
    extraActions['ending-watch'] = (id, el) => {
      if (!localStorage.getItem('s3.save') || !el) return rewatch(id);
      const box = Object.assign(document.createElement('div'), { className: 'er-box' });
      box.innerHTML = `<p class="er-warn">하던 이야기는 보관해 두었다가, 다시 보기가 끝나면 이어집니다.</p>${B('ending-watch-go', '다시 보기', `data-id="${esc(id)}" class="er-btn er-go"`)}${B('endings-open', '취소', 'class="er-btn er-cancel"')}`;
      el.replaceWith(box);
    };
    extraActions['ending-watch-go'] = (id) => rewatch(id);
  }

   
  function endCard(e, then) {
    document.querySelector('.st-end-card')?.remove();
    const el = document.createElement('div');
    el.className = 'st-end-card';
    el.style.setProperty('--end', e.color);
    el.innerHTML = `<div class="st-end-inner"><p class="st-end-game">${esc(window.S3_STORY?.title || '')}</p>${e.ask ? `<h2>${esc(e.ask)}</h2>` : `<p class="s3-end-kind">${esc(e.kind)}</p><h2>《<span>${esc(e.title)}</span>》</h2>`}${e.line ? `<p class="st-end-line">${esc(e.line)}</p>` : ''}<p class="st-end-count"><span>엔딩</span> <span>${e.n} / ${e.all}</span></p>
      <div class="st-end-actions">${B('end-again', '처음부터 다시 하기', 'class="st-end-primary"')}${B('endings-open', '엔딩 모음')}${B('support-open', '개발자의 서버비 1/N 해주기')}</div>${B('end-close', '닫기', 'class="st-end-close"')}</div>`;
    document.querySelector('.glass').append(el);
    requestAnimationFrame(() => el.classList.add('on'));
    if (typeof extraActions !== 'undefined') extraActions['end-close'] = () => {
      if (!el.isConnected || el.dataset.bye) return;
      el.dataset.bye = 1;
      el.classList.remove('on');
      setTimeout(() => { el.remove(); then(); }, 500);
    };
     
    if (typeof extraActions !== 'undefined') extraActions['end-again'] = () => {
      if (!el.isConnected || el.dataset.bye) return;
      el.dataset.bye = 1;
      openPhone();
      el.classList.remove('on');
      setTimeout(() => el.remove(), 500);
    };
  }

  /** 첫 화면(설치 안내·Apple 계정)의 언어 단추. 한국어를 못 읽으면 설정까지 가서 바꿀 수가 없다 */
  const langRow = () => `<div class="s3-lang" data-i18n-user>${[['ko', '한국어'], ['en', 'English'], ['ja', '日本語'], ['zh-CN', '中文']].map(([c, t]) => `<button type="button" data-lang="${c}"${c === (typeof I18N !== 'undefined' ? I18N.locale : 'ko') ? ' class="on"' : ''}>${t}</button>`).join('')}</div>`;
  document.addEventListener('click', (e) => { const b = e.target.closest?.('.s3-lang button:not(.on)'); if (b) I18N.set(b.dataset.lang); });

  window.S3App = { seen, endCard, langRow, LS, Server, Flip, Nudge, esc, sleep, DEV, openPhone, closePhone, mainCode, enablePush, pushMsg, texted };

  hookMainCalculator();
  // 앱을 열 때마다 먼저 캘린더 — 시작 날짜의 일정을 눌러야 게임 속 휴대폰으로 들어간다
  // (0시 알림으로 들어오면, 게임이 열려 있을 때만 캘린더가 저절로 걷히고 바로 세컨폰)
  const fromPush = /^open/.test(qs.get('from') || '');
  // 서버 답이 남은 스크립트(s3-second·engine …)보다 먼저 와도 멈추지 않게, 전부 실행된 뒤에 세컨폰을 연다
  const booted = document.readyState !== 'complete' ? new Promise((res) => document.addEventListener('DOMContentLoaded', res, { once: true })) : Promise.resolve();
  if ((standalone || DEV) && window.S3Cal) window.S3Cal.show(() => begin(), { guard: calGuard });
  // 처음 연 캘린더: 그 위로 'Apple 계정 생성' 시트(이름·생일)가 올라온다(s3-signup.js)
  if ((standalone || DEV) && window.S3Signup && typeof state !== "undefined" && !state.birthday) window.S3Signup.show();
  if (!standalone && !DEV) { root.classList.add('full'); screenInstall(); }
  else if (!fromPush && LS.get('profile') && localStorage.getItem('s3.save')) {
    // 하던 회차가 있으면 세컨폰은 닫힌 채로 이야기를 이어 돌린다(메인폰 카톡 답장이 엔진에 닿도록)
    Server.refresh().then(async () => {
      await booted;
      if (!Server.open || phoneOpen || window.S3Engine?.running) return;
      root.classList.add('away');
      await startStory();
    });
  }

  if (standalone || DEV) booted.then(() => calReady(fromPush));
  if (window.S3_NOSTORE) noStore();
  else if ((standalone || DEV) && !fromPush) news();

  // 앱을 켜 둔 사이 새 버전이 올라왔으면, 캘린더로 돌아왔을 때 새 버전으로 다시 연다
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', async () => {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (!window.S3_BUILD || Date.now() - hiddenAt < 30000 || !window.S3Cal?.open || window.S3Signup?.open) return;
    const m = (await fetch(S3_BASE + '/', { cache: 'no-store' }).then((r) => r.text()).catch(() => '')).match(/S3_BUILD='(\w+)'/);
    if (m && m[1] !== window.S3_BUILD && window.S3Cal?.open) location.reload();
  });

  if (DEV) {
    const bar = document.createElement('div');
    bar.className = 's3-devbar';
    bar.innerHTML = '<button data-d="flip">엎기(F)</button><button data-d="reset">초기화</button><button data-d="calc">메인폰</button><button data-d="open">세컨폰</button>';
    bar.onclick = (e) => {
      const a = e.target.dataset.d;
      if (a === 'flip') Flip.set(!Flip.down);
      if (a === 'reset') { Object.keys(localStorage).filter((k) => k.startsWith('s3.') && k !== 's3.dev').forEach((k) => localStorage.removeItem(k)); location.replace(S3_BASE + '/'); }
      if (a === 'calc') closePhone();
      if (a === 'open') openPhone();
    };
    document.body.appendChild(bar);
    Flip.on((d) => bar.querySelector('[data-d=flip]').classList.toggle('on', d));
  }
})();
