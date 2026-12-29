/* 맨 먼저 읽는 파일: 게임이 놓인 주소(/calendar)와, example.com 을 같이 쓰는 다른 게임과 저장이 섞이지 않게 하는 칸막이.
   example.com/X(시즌1·2)는 이 게임의 메인폰과 같은 이름(iphone-story-v2 등)으로 저장한다. 같은 주소에서는 저장소가 하나라
   그대로 두면 서로 덮어쓰므로, example.com 에서만 모든 저장 이름 앞에 's3c:' 를 붙인다. 게임 코드는 원래 이름을 그대로 쓴다. */
(() => {
  'use strict';
  const BASE = new URL('.', location.href).pathname.replace(/\/$/, '');
  window.S3_BASE = BASE;

  /* 아이폰의 '모든 쿠키 차단'처럼 저장이 막힌 브라우저에서는 localStorage 를 부르기만 해도 오류가 나서 게임이 시작되지 않았다(2026-12-28).
     앱을 닫을 때까지만 기억하는 임시 저장소로 바꿔 놓는다. 안내 창은 s3-app.js 의 noStore() 가 띄운다.
     말 바꾸기·로그인은 화면을 새로 여니, 그때는 window.name 으로 넘겨받는다(다른 사이트로 가면 브라우저가 지운다) */
  let mem = null;
  try { localStorage.getItem('x'); sessionStorage.getItem('x'); } catch {
    let kept = {};
    try { if (window.name.startsWith('s3c:')) kept = JSON.parse(window.name.slice(4)); } catch { /* 처음 연 것 */ }
    const box = { localStorage: new Map(kept.l), sessionStorage: new Map(kept.s) };
    const write = () => { window.name = 's3c:' + JSON.stringify({ l: [...box.localStorage], s: [...box.sessionStorage] }); };
    // 계정을 불러온 뒤에는 다시 열릴 때까지 적지 않는다(s3-signup.js 의 restore)
    const state = window.S3_NOSTORE = { frozen: false, freeze() { write(); state.frozen = true; } };
    // 떠날 때(pagehide) 적으면 사파리에서 사라지므로 바뀔 때마다 적는다
    let due = false;
    const carry = () => { if (due) return; due = true; queueMicrotask(() => { due = false; write(); }); };
    mem = (name) => { const m = box[name]; return {
      get length() { return m.size; }, key: (i) => [...m.keys()][i] ?? null, getItem: (k) => m.get(k) ?? null,
      setItem: (k, v) => { if (!state.frozen) { m.set(k, String(v)); carry(); } }, removeItem: (k) => { if (!state.frozen) { m.delete(k); carry(); } },
    }; };
  }
  // 구글 번역(…translate.goog)으로 열면 저장·가입·홈 화면 추가가 안 된다 → 진짜 주소로 보낸다(게임에 언어 설정이 있다)
  if (/\.translate\.goog$/.test(location.hostname)) location.replace('https://example.com' + BASE + '/');

   
  // 그 밖의 말(번체 중국어 포함)을 쓰는 사람은 브라우저 번역으로 읽을 수 있게 그대로 둔다
  if (/^(ko|en|ja|zh(?!-(TW|HK|MO|Hant)))\b/i.test(navigator.language || '')) {
    document.documentElement.setAttribute('translate', 'no');
    const m = document.createElement('meta'); m.name = 'google'; m.content = 'notranslate'; document.head.append(m);
  }

  window.TUS_PAST_SHIFT = -1514; // 시즌1 기록(2026-11-01 기준)을 2030-12-24 기준으로 옮기는 날수. 쿠팡이츠·s3-years.js 가 쓴다

  // '/api/…' 로 부르는 곳(시즌2 파일 포함)을 게임 주소 아래로
  const fetch0 = window.fetch;
  // 시즌2 통계 신호와 시즌2 채팅 해석은 시즌3 서버에 없다. 보내도 404 라 아예 보내지 않는다(부른 쪽은 404 와 똑같이 다룬다)
  const GONE = /^\/api\/(beat|understand)$/;
  window.fetch = (u, o) => typeof u === 'string' && GONE.test(u) ? Promise.resolve(new Response('{}', { status: 404 })) : fetch0.call(window, typeof u === 'string' && /^\/(api|media)\//.test(u) ? BASE + u : u, o);

  // 안드로이드의 '설치' 창은 화면이 다 그려지기 전에 올 수도 있어서 여기서 받아 둔다(s3-app.js 의 설치 화면이 쓴다)
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); window.S3_INSTALL = e; });

  /** 앱으로 열렸는지. iPhone 은 홈 화면에 추가해야 알림이 오지만 안드로이드는 브라우저에서도 오므로,
      설치 화면에서 '설치하지 않고 계속하기'를 고른 안드로이드 폰(s3.web)도 앱으로 연 것과 똑같이 다룬다. */
  window.S3_ANDROID = /Android/.test(navigator.userAgent);
  window.S3_INSTALLED = ['standalone', 'fullscreen', 'minimal-ui'].some((m) => matchMedia(`(display-mode: ${m})`).matches) || navigator.standalone === true;
  // PC 크롬은 설치하면 열려 있던 탭을 그대로 앱 창으로 옮긴다. 화면을 새로 읽지 않아 설치 안내가 남으므로, 앱 창이 되면 한 번 새로 연다
  if (!window.S3_INSTALLED) {
    const mine = ['standalone', 'minimal-ui'].map((m) => matchMedia(`(display-mode: ${m})`));
    let done = false;
    const moved = () => { if (done || !mine.some((q) => q.matches)) return; done = true; location.reload(); };
    mine.forEach((q) => q.addEventListener?.('change', moved));
    addEventListener('appinstalled', () => [300, 1000, 2500, 5000].forEach((t) => setTimeout(moved, t)));
    addEventListener('focus', moved);
  }
  window.S3_AS_APP = () => { try { return S3_INSTALLED || (S3_ANDROID && !!localStorage.getItem('s3.web')); } catch { return S3_INSTALLED; } };

  if (location.hostname !== 'example.com' && !mem) return;
  const P = 's3c:';
  const wrap = (real) => {
    const keys = () => { const a = []; for (let i = 0; i < real.length; i++) { const k = real.key(i); if (k.startsWith(P)) a.push(k.slice(P.length)); } return a; };
    const api = Object.assign(Object.create(null), {
      getItem: (k) => real.getItem(P + k),
      setItem: (k, v) => real.setItem(P + k, v),
      removeItem: (k) => real.removeItem(P + k),
      key: (i) => keys()[i] ?? null,
      clear: () => keys().forEach((k) => real.removeItem(P + k)),
    });
    const val = (k) => (typeof k === 'string' ? real.getItem(P + k) : null);
    return new Proxy({}, {
      get: (_, k) => (k === 'length' ? keys().length : k in api ? api[k] : val(k) ?? undefined),
      set: (_, k, v) => { real.setItem(P + String(k), v); return true; },
      has: (_, k) => k === 'length' || k in api || val(k) != null,
      deleteProperty: (_, k) => { real.removeItem(P + String(k)); return true; },
      ownKeys: keys,
      getOwnPropertyDescriptor: (_, k) => { const v = val(k); return v == null ? undefined : { value: v, writable: true, enumerable: true, configurable: true }; },
    });
  };
  for (const name of ['localStorage', 'sessionStorage']) {
    try { Object.defineProperty(window, name, { value: wrap(mem ? mem(name) : window[name]), configurable: true }); } catch { /* 바꿀 수 없으면 그대로 */ }
  }
  try { // 사진 보관함(IndexedDB)도 따로
    const F = IDBFactory.prototype, open = F.open, del = F.deleteDatabase;
    F.open = function (n, ...a) { return open.call(this, P + n, ...a); };
    F.deleteDatabase = function (n) { return del.call(this, P + n); };
  } catch { /* 없으면 그대로 */ }
})();
