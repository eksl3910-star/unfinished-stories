

(() => {
  'use strict';
  const FONT = '-apple-system,BlinkMacSystemFont,"SF Pro Text","Apple SD Gothic Neo","Pretendard Variable",Pretendard,"Malgun Gothic",sans-serif';
  const css = `
#s3-signup{position:absolute;inset:0;z-index:9800;font-family:${FONT};letter-spacing:-.3px;color:#000;-webkit-font-smoothing:antialiased}
#s3-signup *{box-sizing:border-box}
#s3-signup .su-dim{position:absolute;inset:0;background:rgba(0,0,0,.28);animation:su-fade .35s ease-out both}
#s3-signup .su-sheet{position:absolute;left:0;right:0;top:56px;bottom:0;display:flex;flex-direction:column;background:#f2f2f7;border-radius:38px 38px 0 0;overflow:hidden;
 box-shadow:0 -8px 30px rgba(0,0,0,.12);animation:su-up .45s cubic-bezier(.2,.9,.25,1) both}
#s3-signup.out .su-sheet{animation:su-down .38s cubic-bezier(.4,0,.8,.4) forwards}
#s3-signup.out .su-dim{animation:su-fade .38s reverse forwards}
@keyframes su-up{from{transform:translateY(100%)}}
@keyframes su-down{to{transform:translateY(105%)}}
@keyframes su-fade{from{opacity:0}}
#s3-signup .su-grab{width:36px;height:5px;border-radius:3px;background:rgba(60,60,67,.3);margin:7px auto 0;flex:none}
#s3-signup .su-body{flex:1;overflow-y:auto;padding:26px 20px 20px;scrollbar-width:none}
#s3-signup .su-body::-webkit-scrollbar{display:none}
#s3-signup .su-icon *{stroke:none}
#s3-signup img.su-icon{border-radius:18px;box-shadow:0 1px 5px rgba(0,0,0,.16)}
#s3-signup .su-row output{flex:1}
#s3-signup .su-sub,#s3-signup .su-note,#s3-signup .su-err{word-break:keep-all}
#s3-signup .su-icon{display:block;width:76px;height:76px;margin:6px auto 16px}
#s3-signup h1{margin:0;text-align:center;font-size:28px;font-weight:700;letter-spacing:.2px;line-height:1.2}
#s3-signup .su-sub{margin:8px 12px 26px;text-align:center;font-size:15px;line-height:1.45;color:#3c3c43}
#s3-signup .su-group{background:#fff;border-radius:26px;overflow:hidden}
#s3-signup .su-group+.su-group{margin-top:22px}
#s3-signup .su-row{position:relative;display:flex;align-items:center;min-height:52px;padding:0 20px;font-size:17px}
#s3-signup .su-row+.su-row::before{content:"";position:absolute;top:0;left:20px;right:0;border-top:.5px solid rgba(60,60,67,.29)}
#s3-signup .su-row label{width:74px;flex:none;font-weight:400}
#s3-signup .su-row input[type=text]{flex:1;min-width:0;height:52px;border:0;outline:0;background:none;font:inherit;font-size:17px;color:#000;padding:0;-webkit-user-select:text;user-select:text}
#s3-signup .su-row input::placeholder{color:#c4c4c7}
#s3-signup .su-note{margin:8px 20px 0;font-size:13px;line-height:1.45;color:#6d6d72}
#s3-signup .su-foot{flex:none;padding:12px 20px calc(16px + env(safe-area-inset-bottom,0px));background:linear-gradient(180deg,rgba(242,242,247,0),#f2f2f7 30%)}
#s3-signup .su-go{display:block;width:100%;height:52px;border:0;border-radius:26px;font:inherit;font-size:17px;font-weight:600;color:#fff;cursor:pointer;
 background:linear-gradient(180deg,#1a8cff,#0071f0);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 4px 14px rgba(0,113,240,.25);transition:background .2s,color .2s,box-shadow .2s}
#s3-signup .su-view,#s3-signup .su-view>form{flex:1;display:flex;flex-direction:column;min-height:0}
#s3-signup .su-sub b{font-weight:600;color:#000}
#s3-signup .su-row input[type=password]{flex:1;min-width:0;height:52px;border:0;outline:0;background:none;font:inherit;font-size:17px;color:#000;padding:0}
#s3-signup .su-mail{cursor:text}
#s3-signup .su-mw{position:relative;flex:1;min-width:0;display:flex;align-items:center;overflow:hidden;white-space:nowrap}
#s3-signup .su-mw input[type=text]{flex:none;max-width:60%}
#s3-signup .su-mw em{font-style:normal;color:#8e8e93;font-size:17px}
#s3-signup .su-mirror{position:absolute;visibility:hidden;white-space:pre;font-size:17px;font-style:normal}
#s3-signup .su-err{min-height:18px;margin:10px 20px 0;font-size:13px;color:#ff3b30}
#s3-signup .su-pick{border:0;background:none;padding:0;font:inherit;font-weight:600;color:#007aff;cursor:pointer}
#s3-signup .su-link{display:block;margin:14px auto 0;border:0;background:none;font:inherit;font-size:15px;color:#007aff;cursor:pointer}
#s3-signup .su-link b{font-weight:600}
#s3-signup .su-go.busy{color:transparent;background:#e3e3e8 radial-gradient(circle,#8e8e93 2.5px,transparent 3px) center/14px 14px no-repeat}
#s3-signup .su-go.off,#s3-signup .su-go:disabled{background:#e3e3e8;color:#a1a1a6;box-shadow:none;cursor:default}
#s3-signup .su-go:not(:disabled):active{transform:scale(.98)}`;

  // Apple 계정 아이콘(파란 원 + 사람)
  const ICON = `<svg class="su-icon" viewBox="0 0 76 76"><defs><linearGradient id="su-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5eb4ff"/><stop offset="1" stop-color="#0a6cf0"/></linearGradient></defs>
    <circle cx="38" cy="38" r="38" fill="url(#su-g)"/><circle cx="38" cy="29" r="11.5" fill="#fff"/><path d="M17.5 59.5c3.2-9.6 11.4-14.5 20.5-14.5s17.3 4.9 20.5 14.5A29.8 29.8 0 0 1 38 68a29.8 29.8 0 0 1-20.5-8.5z" fill="#fff"/></svg>`;

  let el = null;
  const DOMAIN = '@icloud.com';
  const ID_RE = /^[a-z0-9][a-z0-9._]{2,19}$/;

  async function api(path, payload) {
    try {
      const res = await fetch('/api/account/' + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
      let data = null; try { data = await res.json(); } catch { /* 빈 응답 */ }
      return { ok: res.ok, status: res.status, data };
    } catch { return { ok: false, status: 0, data: null }; }
  }

  /* 계정 + 진행 기록 올리기.
     올리는 것: 이 폰의 게임 저장값 전부(localStorage) — 단, 기기마다 다른 값(푸시 구독·흔들기 권한·개발 모드·계정 자체)은 뺀다.
     언제: 앱을 내려놓을 때(화면이 가려질 때)와 켜져 있는 동안 3분마다, 바뀐 게 있을 때만. 서버 쓰기를 아끼려고 매 선택마다 올리지 않는다. */
  const DEVICE = new Set(['s3.dev', 's3.web', 's3.push', 's3.subId', 's3.openingAt', 's3.flipOk', 's3.acct', 's3.acctSent', 's3.seen']);
  const Acct = {
    get() { try { return JSON.parse(localStorage.getItem('s3.acct')) || null; } catch { return null; } },
    set(a) { try { localStorage.setItem('s3.acct', JSON.stringify(a)); } catch { /* 저장 공간이 꽉 차도 가입은 끝까지 */ } localStorage.removeItem('s3.acctSent'); window.S3App?.seen?.(); },
    collect() {
      const o = {};
      for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!DEVICE.has(k)) o[k] = localStorage.getItem(k); }
      return o;
    },
    async push(force) {
      const a = Acct.get();
      if (!a || a.off) return;
      if (typeof save === 'function') try { save(); } catch { /* 무시 */ }
      const data = Acct.collect(), text = JSON.stringify(data);
      let h = 0; for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0;
      if (!force && String(h) === localStorage.getItem('s3.acctSent')) return;
      const body = JSON.stringify({ id: a.id, token: a.token, data });
      try {
        const res = await fetch('/api/account/save', { method: 'POST', headers: { 'content-type': 'application/json' }, body, keepalive: body.length < 60000 });
        if (res.ok) localStorage.setItem('s3.acctSent', String(h));
        else if (res.status === 401) localStorage.setItem('s3.acct', JSON.stringify({ ...a, off: 1 })); // 다른 기기에서 로그인함 → 이 기기는 그만 올린다
      } catch { /* 오프라인이면 다음 기회에 */ }
    },
    restore(data) {
      for (const k of Object.keys(localStorage)) if (!DEVICE.has(k)) localStorage.removeItem(k);
      for (const [k, v] of Object.entries(data)) if (!DEVICE.has(k) && typeof v === 'string') localStorage.setItem(k, v);
      localStorage.setItem('s3.acctSent', '');
      // 이 페이지가 닫히면서 지금(빈) 상태를 다시 저장해 덮어쓰지 않게, 다시 열릴 때까지 저장을 막는다
      const noop = () => {}; Storage.prototype.setItem = noop; Storage.prototype.removeItem = noop; Storage.prototype.clear = noop;
      window.S3_NOSTORE?.freeze();
      location.replace(location.pathname + (localStorage.getItem('s3.dev') ? '?dev=1' : ''));
    },
  };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') Acct.push(); });
  addEventListener('pagehide', () => Acct.push());
  setInterval(() => Acct.push(), 180000);

  /** 빈 시트를 올린다. 이미 떠 있으면 null */
  function sheet(done) {
    if (document.getElementById('s3-signup')) return null;
    if (!document.getElementById('s3-signup-css')) {
      if (!document.querySelector('link[href*="pretendard"]')) {
        const f = document.createElement('link'); f.rel = 'stylesheet';
        f.href = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
        document.head.append(f);
      }
      const st = document.createElement('style'); st.id = 's3-signup-css'; st.textContent = css; document.head.append(st);
    }
    el = document.createElement('div');
    el.id = 's3-signup';
    el.innerHTML = `<div class="su-dim"></div><div class="su-sheet"><i class="su-grab"></i><div class="su-view"></div></div>`;
    (document.querySelector('#phone .glass') || document.body).appendChild(el);
    // 키보드가 올라오면 그만큼 시트를 줄여 '계속' 이 늘 보이게 한다
    const vv = window.visualViewport, box = el, card = el.querySelector('.su-sheet');
    const lift = () => { if (!box.isConnected) { vv.removeEventListener('resize', lift); vv.removeEventListener('scroll', lift); return; } if (vv.scale > 1.01) return; const k = Math.round(box.getBoundingClientRect().bottom - vv.offsetTop - vv.height); card.style.bottom = (k > 60 ? k : 0) + 'px'; };
    if (vv) { vv.addEventListener('resize', lift); vv.addEventListener('scroll', lift); }
    // 닫는 단추를 빠르게 두 번 눌러도 한 번만 닫는다(두 번째에서 오류가 났다, 2026-12-28)
    const close = () => { if (box.classList.contains('out')) return; box.classList.add('out'); setTimeout(() => { box.remove(); if (el === box) el = null; if (done) done(); }, 400); };
    return { view: el.querySelector('.su-view'), close };
  }

  /* 게임이 열리기 전(가배포)에는 캘린더까지만 쓴다. 0시 연락을 받을 알림 허용도 여기서 받는다 */
  const CAL = `<img class="su-icon" src="${S3_BASE}/icons/cal-192.png" alt="">`;
  function stepAlarm(view, next) {
    const A = window.S3App;
    view.innerHTML = `<div class="su-body">${CAL}
        <h1>알림</h1>
        <p class="su-sub">${A.texted() ? '알림을 허용해야 연락을 받을 수 있습니다.' : '12월 25일 0시에 연락이 옵니다.<br>알림을 허용해야 받을 수 있습니다.'}</p>
        <p class="su-note">이 이야기의 모든 인물·대화·게시물·계정은 가상이며 실제 인물이나 소속사와 관계없습니다. 서버에는 알림을 위한 푸시 구독 정보·시간대와, 게임 속 Apple 계정(아이디·암호 해시)과 진행 기록이 저장됩니다.</p>
        <p class="su-err" role="alert"></p>
      </div><div class="su-foot"><button class="su-go" type="button">알림 허용</button><button type="button" class="su-link">나중에</button></div>`;
    const go = view.querySelector('.su-go');
    go.onclick = async () => {
      go.disabled = true; go.classList.add('busy');
      const r = await A.enablePush();
      go.disabled = false; go.classList.remove('busy');
      if (r.ok) { A.LS.set('push', true); return next(); }
      view.querySelector('.su-err').textContent = A.pushMsg(r.why);
    };
    view.querySelector('.su-link').onclick = () => { A.LS.set('push', false); next(); };
  }
  function stepEvent(view, close) {
    view.innerHTML = `<div class="su-body">${CAL}
        <h1>정환이랑 크리스마스 이브</h1>
        <p class="su-sub">${window.S3App.texted() ? '아직 열리지 않았습니다.<br>열리면 이 일정을 눌러 시작합니다.' : '12월 25일 0시에 연락이 옵니다.'}</p>
        <div class="su-group">
          <div class="su-row"><label>날짜</label><output>2026년 12월 24일 목요일</output></div>
          <div class="su-row"><label>시간</label><output>오후 6:00</output></div>
        </div>
      </div><div class="su-foot"><button class="su-go" type="button">확인</button></div>`;
    view.querySelector('.su-go').onclick = close;
  }
  /** 잠긴 일정을 눌렀을 때. 알림이 꺼져 있으면 알림부터 묻는다 */
  function event() {
    const s = sheet();
    if (!s) return;
    if (window.S3App.LS.get('push')) stepEvent(s.view, s.close);
    else stepAlarm(s.view, () => stepEvent(s.view, s.close));
  }
  function alarm() { const s = sheet(); if (s) stepAlarm(s.view, s.close); }

  function show(done) {
    const s = sheet(done);
    if (!s) return;
    const { view, close } = s;
    const today = new Date(Math.round(performance.timeOrigin + performance.now()));
    const max = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    // 아이디 칸: 쓰는 글자 바로 뒤에 회색 @icloud.com 이 따라붙는다
    const mailRow = (lbl) => `<div class="su-row su-mail"><label for="su-id">${lbl}</label><span class="su-mw"><i class="su-mirror"></i><input type="text" id="su-id" name="username" autocomplete="username" inputmode="email" placeholder="아이디" maxlength="20" spellcheck="false" autocapitalize="off" autocorrect="off"><em>${DOMAIN}</em></span></div>`;
    const wireMail = () => {
      const i = view.querySelector('#su-id'), m = view.querySelector('.su-mirror');
      const fit = () => { const raw = i.value.replace(/@.*$/, ''); i.dataset.bad = /[^a-z0-9._]/i.test(raw) ? '1' : ''; i.value = i.value.toLowerCase().replace(/@.*$/, '').replace(/[^a-z0-9._]/g, ''); m.textContent = i.value || i.placeholder; i.style.width = (m.offsetWidth + 2) + 'px'; };
      i.addEventListener('input', fit); fit();
      view.querySelector('.su-mail').addEventListener('click', () => i.focus());
      return i;
    };
    const err = (t) => { const e = view.querySelector('.su-err'); e.textContent = t || ''; if (t) e.scrollIntoView({ block: 'nearest' }); };
    // 아이디·암호에서 모자란 것: [알려 줄 말, 고칠 칸]. 없으면 null
    const lack = (id, pw, pw2) => (!id.value ? ['아이디를 영문으로 입력하십시오.', id]
      : id.value.length < 3 ? ['아이디는 3자 이상이어야 합니다.', id]
      : !ID_RE.test(id.value) ? ['아이디는 영문이나 숫자로 시작해야 합니다.', id]
      : pw.value.length < 8 ? [pw.value ? `암호는 8자 이상이어야 합니다(지금 ${pw.value.length}자).` : '암호를 8자 이상 입력하십시오.', pw]
      : pw2 && !pw2.value ? ['확인 칸에 암호를 한 번 더 입력하십시오.', pw2]
      : pw2 && pw.value !== pw2.value ? ['암호가 일치하지 않습니다. 두 칸에 똑같이 입력하십시오.', pw2] : null);
    const HANGUL = '아이디는 영문과 숫자로만 입력할 수 있습니다. 키보드를 영문으로 바꾸십시오.';
    const busy = (b, on) => { b.disabled = on; b.classList.toggle('busy', on); };

    // '암호'는 다른 화면에서 잠금 암호로, '확인'은 확인 버튼으로 옮겨지므로 이 두 칸만 따로 적는다
    const lang = typeof I18N !== 'undefined' ? I18N.locale : 'ko', PW = { ja: 'パスワード', en: 'Password' }[lang] || '암호', AGAIN = { en: 'Confirm' }[lang] || '확인';
    /* 1) 아이디·암호 */
    function stepId() {
      view.innerHTML = `<form novalidate><div class="su-body">${window.S3App.langRow()}${ICON}
          <h1>Apple 계정 생성</h1>
          <p class="su-sub">Apple 계정으로 사용할 이메일 주소와 암호를 만드십시오.</p>
          <div class="su-group">${mailRow('이메일')}</div>
          <div class="su-group">
            <div class="su-row"><label for="su-pw">${PW}</label><input type="password" id="su-pw" name="new-password" autocomplete="new-password" placeholder="8자 이상" maxlength="64"></div>
            <div class="su-row"><label for="su-pw2">${AGAIN}</label><input type="password" id="su-pw2" autocomplete="new-password" placeholder="암호 다시 입력" maxlength="64"></div>
          </div>
          <p class="su-note">실제 Apple 계정이 아니라 이 게임에서만 쓰는 계정입니다. 아이디는 영문·숫자 3~20자, 암호는 8자 이상입니다. 다른 기기에서 이 계정으로 로그인하면 진행 기록을 불러올 수 있습니다. 실제로 쓰는 암호는 넣지 마십시오.</p>
          <p class="su-err" role="alert"></p>
          <button type="button" class="su-link" data-go="login">다른 기기에서 만든 계정이 있으신가요?</button>
        </div><div class="su-foot"><button class="su-go off" type="submit">계속</button></div></form>`;
      const id = wireMail(), pw = view.querySelector('#su-pw'), pw2 = view.querySelector('#su-pw2'), go = view.querySelector('.su-go');
      const check = (e) => { go.classList.toggle('off', !!lack(id, pw, pw2)); if (e.type === 'input') err(id.dataset.bad ? HANGUL : ''); };
      for (const i of [id, pw, pw2]) { i.addEventListener('input', check); i.addEventListener('change', check); }
      view.querySelector('[data-go=login]').onclick = stepLogin;
      view.querySelector('form').onsubmit = async (e) => {
        e.preventDefault();
        const no = lack(id, pw, pw2);
        if (no) { err(no[0]); no[1].focus(); return; }
        busy(go, true);
        const r = await api('signup', { id: id.value, pw: pw.value });
        busy(go, false);
        if (r.status === 409) { // 바로 쓸 수 있는 다른 아이디를 하나 권한다
          const other = id.value.slice(0, 16) + Math.floor(100 + Math.random() * 900);
          err('이미 사용 중인 아이디입니다. 다른 아이디를 입력하십시오. ');
          const b = document.createElement('button'); b.type = 'button'; b.className = 'su-pick'; b.innerHTML = `<span>${other}</span> <span>사용</span>`;
          b.onclick = () => { id.value = other; id.dispatchEvent(new Event('input')); };
          view.querySelector('.su-err').append(b);
          return;
        }
        if (r.status === 400) return err('아이디와 암호를 다시 확인하십시오. 아이디는 영문·숫자 3~20자, 암호는 8자 이상입니다.');
        if (!r.ok) return err(r.status === 429 ? '잠시 후 다시 시도하십시오.' : '계정을 만들 수 없습니다. 연결을 확인하십시오.');
        Acct.set({ id: r.data.id, token: r.data.token });
        stepProfile();
      };
    }

    /* 2) 이름·생년월일 */
    function stepProfile() {
      const a = Acct.get();
      view.innerHTML = `<form novalidate><div class="su-body">${ICON}
          <h1>이름 및 생년월일</h1>
          <p class="su-sub">${a ? `<b>${a.id}${DOMAIN}</b><br>` : ''}이름과 생년월일을 입력하십시오.</p>
          <div class="su-group">
            <div class="su-row"><label for="su-f">성</label><input type="text" id="su-f" name="family-name" autocomplete="family-name" placeholder="필수 사항" maxlength="10" spellcheck="false" autocapitalize="off"></div>
            <div class="su-row"><label for="su-n">이름</label><input type="text" id="su-n" name="given-name" autocomplete="given-name" placeholder="필수 사항" maxlength="10" spellcheck="false" autocapitalize="off"></div>
          </div>
          <div class="su-group">
            <div class="su-row"><label for="su-b">생년월일</label><input type="text" id="su-b" inputmode="numeric" autocomplete="off" placeholder="예: 20010611" maxlength="14"></div>
          </div>
          <p class="su-err" role="alert"></p>
          <p class="su-note">생일의 월·일 네 자리가 이 iPhone의 잠금 암호가 됩니다(예: 6월 11일 → 0611).</p>
        </div><div class="su-foot"><button class="su-go off" type="submit">계속</button></div></form>`;
      const f = view.querySelector('#su-f'), n = view.querySelector('#su-n'), b = view.querySelector('#su-b'), bad = view.querySelector('.su-err'), go = view.querySelector('.su-go');
      // 날짜 선택 창(type=date)은 안 뜨는 폰이 있어서 숫자 8자리를 직접 쓴다
      const digits = () => b.value.replace(/\D/g, '').slice(0, 8);
      const parts = () => {
        const m = digits().match(/^(\d{4})(\d{2})(\d{2})$/);
        if (!m) return null;
        const [y, mo, d] = [+m[1], +m[2], +m[3]], t = new Date(Date.UTC(y, mo - 1, d));
        return y >= 1920 && t.getUTCMonth() === mo - 1 && t.getUTCDate() === d && `${m[1]}-${m[2]}-${m[3]}` <= max ? { y, m: mo, d } : null;
      };
      const check = () => {
        const v = digits(), p = parts();
        if (b.selectionStart === b.value.length || document.activeElement !== b) { // 2001. 06. 11 처럼 띄워 보여 준다
          const shown = [v.slice(0, 4), v.slice(4, 6), v.slice(6)].filter(Boolean).join('. ');
          if (b.value !== shown) b.value = shown;
        }
        bad.textContent = v.length === 8 && !p ? '생년월일을 다시 확인하십시오. 예: 20010611' : '';
        go.classList.toggle('off', !(f.value.trim() && n.value.trim() && p));
      };
      for (const i of [f, n, b]) { i.addEventListener('input', check); i.addEventListener('change', check); }
      view.querySelector('form').onsubmit = (e) => {
        e.preventDefault();
        const p = parts();
        const no = !f.value.trim() ? ['성을 입력하십시오.', f] : !n.value.trim() ? ['이름을 입력하십시오.', n] : !p ? ['생년월일 8자리를 숫자로 입력하십시오. 예: 20010611', b] : null;
        if (no) { err(no[0]); no[1].focus(); return; }
        const birth = p && typeof birthdayFromParts === 'function' ? birthdayFromParts(p.m, p.d) : '';
        if (!f.value.trim() || !n.value.trim() || !birth) return;
        try {
          state.familyName = f.value.trim();
          state.name = n.value.trim();
          state.birthday = birth;
          state.birthYear = p.y;
          save();
          if (typeof rebuildRecords === 'function') rebuildRecords();
          if (typeof showNotice === 'function') showNotice(); // 시즌2 순서: 시작하기 → 고지문 → 잠금화면
        } catch (er) { console.error(er); return; }
        Acct.push(true);
        if (window.S3App.Server.open) close(); else stepAlarm(view, close); // 열린 뒤에는 세컨폰 개통에서 알림을 묻는다
      };
    }

    /* 로그인: 다른 기기에서 만든 계정의 기록을 불러온다 */
    function stepLogin() {
      view.innerHTML = `<form novalidate><div class="su-body">${ICON}
          <h1>Apple 계정으로 로그인</h1>
          <p class="su-sub">이 게임에서 만든 계정으로 로그인합니다.<br>실제 Apple 계정으로는 로그인할 수 없습니다.</p>
          <div class="su-group">${mailRow('이메일')}
            <div class="su-row"><label for="su-pw">${PW}</label><input type="password" id="su-pw" name="password" autocomplete="current-password" placeholder="필수 사항" maxlength="64"></div>
          </div>
          <p class="su-err" role="alert"></p>
          <button type="button" class="su-link" data-go="new">처음이거나 암호를 잊으셨나요? <b>새로 만들기</b></button>
        </div><div class="su-foot"><button class="su-go off" type="submit">로그인</button></div></form>`;
      const id = wireMail(), pw = view.querySelector('#su-pw'), go = view.querySelector('.su-go');
      const check = (e) => { go.classList.toggle('off', !!lack(id, pw)); if (e.type === 'input') err(id.dataset.bad ? HANGUL : ''); };
      for (const i of [id, pw]) { i.addEventListener('input', check); i.addEventListener('change', check); }
      view.querySelector('[data-go=new]').onclick = stepId;
      view.querySelector('form').onsubmit = async (e) => {
        e.preventDefault();
        const no = lack(id, pw);
        if (no) { err(no[0]); no[1].focus(); return; }
        busy(go, true);
        const r = await api('login', { id: id.value, pw: pw.value });
        busy(go, false);
        if (r.status === 401) return err('아이디 또는 암호가 올바르지 않습니다. 암호를 잊었으면 아래의 ‘새로 만들기’에서 다른 아이디로 만드십시오.');
        if (!r.ok) return err(r.status === 429 ? '잠시 후 다시 시도하십시오.' : '로그인할 수 없습니다. 연결을 확인하십시오.');
        Acct.set({ id: r.data.id, token: r.data.token });
        if (r.data.data) { Acct.restore(r.data.data); return; } // 기록을 덮어쓰고 다시 시작
        stepProfile(); // 계정만 있고 기록이 없으면 이름·생일부터
      };
    }

    if (Acct.get()) stepProfile(); else stepId();
  }

  // 시즌2가 나중에 '시작하기'를 부르면(초기화 뒤 등) 이 시트를 띄운다
  // (브라우저 탭에서는 설치 안내가 덮고 있으므로 시즌2 원래 화면 그대로)
  const app = (window.S3_AS_APP ? S3_AS_APP() : matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) || !!localStorage.getItem('s3.dev');
  try { const base = setup; setup = function () { if (!app) return base.apply(this, arguments); current = 'setup'; show(); }; } catch { /* 없으면 그대로 */ }

  window.S3Acct = Acct;
  /** 앱스토어 로그인: 가입할 때 만든 Apple 계정과 암호. 맞는지는 서버가 확인하고 휴대폰에는 암호를 남기지 않는다.
      암호를 잊었으면 진짜 아이폰처럼 이 iPhone의 잠금 암호(생일 네 자리)로 대신할 수 있다. */
  window.S3AppleSign = (label, done) => {
    const pin = String(state.birthday || '').replace(/\D/g, ''), a = Acct.get();
    let byPin = !a; // 계정 없이 시작한 기록(개발 모드·예전 기록)은 잠금 암호로만
    const draw = () => {
      window.sheet(`<div class="apple-signin s3-apple">${appIcon('appstore')}<h2>${byPin ? 'iPhone 암호 입력' : '로그인'}</h2><p>${byPin ? '이 iPhone의 잠금 암호 네 자리를 입력하십시오.' : 'Apple ID 암호를 입력하십시오.'}</p><small>${playerEmail()}</small>
        <form id="s3-apple"><input id="s3-apple-pw" type="password" autocomplete="off" ${byPin ? 'inputmode="numeric" maxlength="4" placeholder="잠금 암호"' : 'maxlength="64" placeholder="암호"'} aria-label="${byPin ? 'iPhone 암호' : 'Apple ID 암호'}"><p id="s3-apple-err" role="alert"></p><button type="submit" class="s3-apple-go">${label}</button></form>
        ${a && !byPin ? B('s3-apple-forgot', '암호를 잊으셨습니까?', 'class="s3-apple-forgot"') : ''}${B('dismiss', '취소', 'class="cancel"')}</div>`);
      const f = document.getElementById('s3-apple'), i = document.getElementById('s3-apple-pw'), e = document.getElementById('s3-apple-err'), go = f.querySelector('button');
      f.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        if (!i.value || go.disabled) return;
        const no = (t) => { e.textContent = t; i.value = ''; };
        if (byPin) { if (i.value === pin) done(); else no('암호가 올바르지 않습니다.'); return; }
        go.disabled = true; go.textContent = '확인 중…';
        const r = await api('check', { id: a.id, pw: i.value });
        if (!f.isConnected) return; // 그 사이 창을 닫았다
        go.disabled = false; go.textContent = label;
        if (r.ok) return done();
        no(r.status === 401 ? 'Apple ID 또는 암호가 올바르지 않습니다.' : r.status === 429 ? '잠시 후 다시 시도하십시오.' : '확인할 수 없습니다. 연결을 확인하십시오.');
      });
    };
    extraActions['s3-apple-forgot'] = () => { byPin = true; draw(); };
    draw();
  };

  window.S3Signup = { show, event, alarm, get open() { return !!document.getElementById('s3-signup'); } };
})();
