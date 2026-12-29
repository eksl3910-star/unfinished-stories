

(() => {
  'use strict';
  if (typeof appNames === 'undefined' || typeof storeResults !== 'function' || typeof extraActions === 'undefined') return;
  const ID = 'faketalk', NAME = '가상 톡 만들기', KEY = 's3.apps', DOC = 's3.faketalk';
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const apps = read(KEY, {});
  const has = (id) => !!apps[id];

  appNames[ID] = NAME;

  const icon0 = appIcon;
  appIcon = function (id) {
    if (id !== ID) return icon0.apply(this, arguments);
    return '<span class="app-icon native-image s3-ic" style="background:#fee500"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 15h24a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H26l-7 6v-6h-5a6 6 0 0 1-6-6v-8a6 6 0 0 1 6-6z" fill="#3c1e1e"/><path d="M47 28h1a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-2v5l-6-5H31a5 5 0 0 1-4-2" fill="none" stroke="#3c1e1e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg></span>';
  };

  function putIcon() {
    try { const f = LAUNCH_FOLDERS.find((x) => x.id === 'tools'); if (f && !f.apps.includes(ID)) f.apps.push(ID); } catch { /* 홈 화면 구성이 다르면 앱 보관함에서만 */ }
    try { const g = LIBRARY_GROUPS['최근 추가된 항목']; if (g && !g.includes(ID)) g.unshift(ID); } catch { /* 없음 */ }
  }
  if (has(ID)) putIcon();

  /* ── App Store ─────────────────────────────── */
  const pill = () => (has(ID) ? B('app', '열기', `class="open-pill" data-id="${ID}"`) : B('ftk-get', '받기', `class="open-pill" aria-label="${NAME} 받기"`));
  const rowHTML = () => `<div class="store-row">${B('store-detail', appIcon(ID), `data-id="${ID}"`)}<span><strong>${NAME}</strong><small>가짜 대화 만들기</small></span>${pill()}</div>`;
  const WORDS = '가상 톡 만들기 가상톡만들기 카톡 대화 캡처 만들기 fake chat'; // '카카오톡' 을 넣으면 추천 목록에 두 번 나온다
  const results0 = storeResults;
  storeResults = function (q = '') {
    const out = results0.apply(this, arguments), k = String(q).toLowerCase().trim();
    return !k || WORDS.includes(k) ? rowHTML() + out : out;
  };
  if (typeof detailStoreRows === 'function') {
    const rows0 = detailStoreRows;
    detailStoreRows = function (q) { return (q ? '' : rowHTML()) + rows0.apply(this, arguments); }; // 검색어가 있으면 storeResults 쪽에서 이미 넣는다
  }
  const detail0 = extraActions['store-detail'];
  extraActions['store-detail'] = function (id) {
    if (id !== ID) return detail0.apply(this, arguments);
    sheet(`<div class="store-detail">${appIcon(ID)}<h2>${NAME}</h2><p>대화 만들기 · 엔터테인먼트</p>${pill()}<p>상대 이름과 보낸 시간까지 정해서 대화를 만들 수 있어요.</p><p>평가 및 리뷰　4.2 ★★★★☆</p></div>`);
  };
  extraActions['ftk-get'] = () => S3AppleSign('설치', () => { closeOverlay(); download(); });
  function download() {
    appstore();
    const ring = '<span class="cp-dl"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="cp-dl-bg"/><circle cx="18" cy="18" r="15" class="cp-dl-fg"/><rect x="13.5" y="13.5" width="9" height="9" rx="1.5" class="cp-dl-stop"/></svg></span>';
    const t0 = Date.now(), dur = 3200;
    const tick = () => {
      if (has(ID)) return;
      S.querySelectorAll('[data-a="ftk-get"]').forEach((b) => { b.outerHTML = ring; });
      const p = Math.min(1, Math.max(0, (Date.now() - t0 - 600) / (dur - 600)));
      S.querySelectorAll('.cp-dl').forEach((el) => { el.classList.toggle('wait', Date.now() - t0 < 600); el.style.setProperty('--p', p); });
      if (p < 1) return void setTimeout(tick, 60);
      apps[ID] = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(apps)); } catch { /* 저장 공간이 꽉 참 */ }
      putIcon();
      if (typeof buildLauncher === 'function') buildLauncher();
      if (current === 'appstore') appstore();
      if (window.S3Engine && window.S3Engine.refreshAsk) window.S3Engine.refreshAsk(); // 답을 고르던 중이었으면 새 선택지가 바로 보이게
    };
    tick();
  }

  

  const PEOPLE = ['정환', '엄마', '수빈', '영재'], SHOTS = 's3.faketalk.shots';
  const old = read(DOC, null);
  let docs = Array.isArray(old) ? old : [];
  if (old && !Array.isArray(old) && old.items && old.items.length) docs = [{ id: 1, name: old.name || '상대', face: '', day: '', items: old.items.map((x) => ({ me: x.me, t: x.t, at: '' })) }]; // 예전 판에서 만든 것
  let cur = null, side = true, at = '오후 9:41';
  const keep = () => { try { localStorage.setItem(DOC, JSON.stringify(docs)); } catch { /* 저장 공간이 꽉 참 */ } };
  const face = (d) => { const f = (window.S3Faces || {})[d.face]; return `<i class="ft-face">${f ? `<img src="${f}" alt="">` : '<svg viewBox="0 0 24 24"><path d="M12 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4.5 21c.8-4 3.7-6 7.5-6s6.7 2 7.5 6z"/></svg>'}</i>`; };
  /* 상대 이름: 직접 고쳐 쓰지 않았으면(이름 = 고른 사람) 카톡에서 바꾼 별명·등장인물 이름을 따라간다 */
  const nick = (n) => (window.S3Nick ? window.S3Nick(n) : n);
  const nm = (d) => (d.face && d.name === d.face ? nick(d.face) : d.name);
  const setNm = (d, v, f = d.face) => { d.face = f; d.name = f && v === nick(f) ? f : v; };
  const sv = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const page = (html, cls = '') => { current = ID; render(`<div class="app-page ft ${cls}">${html}</div>`, 'white'); };
  const bs = (html) => { O.hidden = false; O.className = 'overlay'; O.innerHTML = `<div class="kb-bs ft-bs"><s></s>${html}</div>`; O.onclick = (e) => { if (e.target === O) { O.onclick = null; closeOverlay(); } }; };

  function open() {
    if (!has(ID)) return appstore();
    cur = null;
    page(`<header class="ft-top"><h1>가상 톡 만들기</h1></header><div class="ft-scroll">${docs.length ? docs.map((d) => B('ftk-open', `${face(d)}<span><b>${esc(nm(d))}</b><small>${esc((d.items.filter((x) => !x.day).slice(-1)[0] || {}).t || '아직 말이 없어요')}</small></span><em>${d.items.filter((x) => !x.day).length}개</em>`, `class="ft-row" data-id="${d.id}"`)).join('') : `<div class="ft-none"><div class="ft-demo"><p class="me">오늘 몇 시에 만나?</p><p>7시!</p></div><b>아직 만든 대화가 없어요</b><small>상대를 고르고 말풍선을 넣으면 카톡 화면이 돼요</small></div>`}</div>${B('ftk-new', '새 대화 만들기', 'class="ft-go"')}`);
  }
  function pickWho() {
    bs(`<h2>누구와 나눈 대화예요?</h2><div class="ft-who">${PEOPLE.map((n) => B('ftk-who', `${face({ face: n })}<b>${esc(nick(n))}</b>`, `data-id="${n}"`)).join('')}${B('ftk-who', `${face({})}<b>직접 쓰기</b>`, 'data-id=""')}</div>${B('dismiss', '닫기', 'class="cancel"')}`);
  }
  function lines(d) {
    let out = '';
    d.items.forEach((x, i) => {
      if (x.day) { out += B('ftk-edit', esc(x.day), `class="ft-day" data-id="${i}"`); return; }
      const p = d.items[i - 1], n = d.items[i + 1], first = !p || p.day || !!p.me !== !!x.me || p.at !== x.at, last = !n || n.day || !!n.me !== !!x.me || n.at !== x.at;
      out += `<div class="ft-l ${x.me ? 'me' : ''} ${first ? 'first' : ''}">${x.me ? '' : first ? face(d) : '<i class="ft-gap"></i>'}<div>${!x.me && first ? `<small>${esc(nm(d))}</small>` : ''}<p>${B('ftk-edit', esc(x.t), `data-id="${i}"`)}<time>${x.un ? '<b>1</b>' : ''}${last ? esc(x.at) : ''}</time></p></div></div>`;
    });
    return out || '<p class="ft-hint">아래에 말을 적고 넣어 보세요</p>';
  }
  function edit(id, focus) {
    if (id != null) cur = docs.find((d) => String(d.id) === String(id));
    if (!cur) return open();
    const lastAt = cur.items.filter((x) => !x.day && x.at).slice(-1)[0]; if (id != null && lastAt) at = lastAt.at;
    page(`<header class="ft-bar">${B('ftk-list', sv('m15 5-7 7 7 7'), 'aria-label="목록"')}${B('ftk-rename', esc(nm(cur)) + sv('m6 9 6 6 6-6'), 'class="ft-name"')}${B('ftk-shot', '캡처', 'class="ft-shot"')}</header>
<div class="ft-log">${lines(cur)}</div>
<div class="ft-tools">${B('ftk-side', side ? '나' : esc(nm(cur)), `class="${side ? 'me' : ''}" aria-label="보내는 사람 바꾸기"`)}${B('ftk-at', sv('M12 7v5l3 2M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17z') + at, 'aria-label="보낸 시간"')}${B('ftk-day', sv('M4 6h16v14H4zM4 10h16M8 3.5V7M16 3.5V7') + '날짜 줄')}${B('ftk-more', sv('M5 12h.01M12 12h.01M19 12h.01'), 'aria-label="더 보기" class="dot"')}</div>
<form class="ft-in" id="ftk-bar"><input id="ftk-text" maxlength="200" autocomplete="off" placeholder="${side ? '내가 보낸 말' : esc(nm(cur)) + '의 말'}" aria-label="말풍선 내용"><button type="submit" aria-label="넣기">${sv('M12 19V5M6 11l6-6 6 6')}</button></form>`, 'edit');
    const log = S.querySelector('.ft-log'); log.scrollTop = log.scrollHeight;
    $('#ftk-bar').addEventListener('submit', (e) => { e.preventDefault(); const t = $('#ftk-text').value.trim(); if (!t) return; cur.items.push({ me: side, t, at }); keep(); edit(null, true); });
    if (focus) $('#ftk-text').focus();
  }
  const timeForm = (v) => { const m = v.match(/(오전|오후) (\d+):(\d+)/) || [0, '오후', 9, '41']; return `<div class="ft-time"><select id="ft-ap" aria-label="오전 오후">${['오전', '오후'].map((x) => `<option ${x === m[1] ? 'selected' : ''}>${x}</option>`).join('')}</select><select id="ft-h" aria-label="시">${Array.from({ length: 12 }, (_, i) => `<option ${i + 1 === +m[2] ? 'selected' : ''}>${i + 1}</option>`).join('')}</select><b>:</b><select id="ft-m" aria-label="분">${Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0')).map((x) => `<option ${x === m[3] ? 'selected' : ''}>${x}</option>`).join('')}</select></div>`; };
  const timeVal = () => `${$('#ft-ap').value} ${$('#ft-h').value}:${$('#ft-m').value}`;

  /* 캡처를 사진 앱에: 내용만 저장해 두고 그림은 열 때마다 다시 그린다 */
  let shots = read(SHOTS, []);
  const draw = (d) => window.S3Attach.capture({ name: nm(d), face: d.face || '', date: d.items[0] && d.items[0].day ? '' : d.day || '2030년 12월 24일 화요일', lines: d.items.map((x) => (x.day ? { day: x.day } : { me: x.me, t: x.t, at: x.at, un: x.un })) });
  function putShots() {
    try {
      for (let i = photoData.length - 1; i >= 0; i--) if (photoData[i].id.startsWith('ftk-')) photoData.splice(i, 1);
      for (const s of shots) { MEDIA.photos[s.id] = draw(s.d); photoData.push({ id: s.id, offset: 1, date: '12월 24일', time: s.at || '', caption: '가상 톡' }); }
    } catch { /* 사진 앱이 없으면 그대로 */ }
  }
  extraRoutes[ID] = open;
  const again = () => { keep(); closeOverlay(); edit(); };
  Object.assign(extraActions, {
    [ID]: open, 'ftk-list': open, 'ftk-new': pickWho, 'ftk-open': (id) => edit(id),
    'ftk-who': (n) => {
      if (!n) { bs(`<h2>상대 이름</h2><input id="ftk-name" class="ft-input" maxlength="20" autocomplete="off" placeholder="이름" aria-label="상대 이름">${B('ftk-who-ok', '만들기', 'class="kb-go"')}`); $('#ftk-name').focus(); return; }
      docs.unshift({ id: Date.now(), name: n, face: n, day: '', items: [] }); keep(); closeOverlay(); edit(docs[0].id);
    },
    'ftk-who-ok': () => { const n = $('#ftk-name').value.trim(); if (!n) return; if (cur) { setNm(cur, n); return again(); } docs.unshift({ id: Date.now(), name: n, face: '', day: '', items: [] }); keep(); closeOverlay(); edit(docs[0].id); },
    'ftk-rename': () => { bs(`<h2>상대 이름</h2><input id="ftk-name" class="ft-input" maxlength="20" autocomplete="off" value="${esc(nm(cur))}" aria-label="상대 이름"><div class="ft-who small">${['', ...PEOPLE].map((n) => B('ftk-face', `${face({ face: n })}<b>${esc(nick(n) || '기본')}</b>`, `data-id="${n}"`)).join('')}</div>${B('ftk-who-ok', '저장', 'class="kb-go"')}`); },
    'ftk-face': (n) => { setNm(cur, $('#ftk-name').value.trim() || nm(cur), n); again(); },
    'ftk-side': () => { const v = $('#ftk-text').value; side = !side; edit(null, true); $('#ftk-text').value = v; },
    'ftk-at': () => { bs(`<h2>보낸 시간</h2>${timeForm(at)}${B('ftk-at-ok', '확인', 'class="kb-go"')}`); }, 'ftk-at-ok': () => { at = timeVal(); again(); },
    'ftk-day': () => { bs(`<h2>날짜 줄 넣기</h2>${['2030년 12월 24일 화요일', '2030년 12월 25일 수요일', '2030년 12월 23일 월요일'].map((d) => B('ftk-day-ok', d, `class="row" data-id="${d}"`)).join('')}${B('dismiss', '닫기', 'class="cancel"')}`); },
    'ftk-day-ok': (d) => { cur.items.push({ day: d }); again(); },
    'ftk-edit': (i) => {
      const x = cur.items[+i]; if (!x) return;
      bs(x.day ? `<h2>${esc(x.day)}</h2>${B('ftk-del', '지우기', `class="row red" data-id="${i}"`)}${B('dismiss', '닫기', 'class="cancel"')}`
        : `<h2>말풍선 고치기</h2><textarea id="ft-t" class="ft-input" rows="2" maxlength="200" aria-label="말풍선 내용">${esc(x.t)}</textarea>${timeForm(x.at || at)}<div class="ft-ops">${B('ftk-swap', x.me ? '상대가 보낸 말로' : '내가 보낸 말로', `data-id="${i}"`)}${B('ftk-un', x.un ? '읽음으로' : '안 읽음 1', `data-id="${i}"`)}${B('ftk-up', '위로', `data-id="${i}"`)}${B('ftk-del', '지우기', `class="red" data-id="${i}"`)}</div>${B('ftk-ok', '저장', `class="kb-go" data-id="${i}"`)}`);
    },
    'ftk-ok': (i) => { const t = $('#ft-t').value.trim(); if (!t) return; Object.assign(cur.items[+i], { t, at: timeVal() }); again(); },
    'ftk-swap': (i) => { cur.items[+i].me = !cur.items[+i].me; again(); }, 'ftk-un': (i) => { cur.items[+i].un = !cur.items[+i].un; again(); },
    'ftk-up': (i) => { i = +i; if (i > 0) { const [x] = cur.items.splice(i, 1); cur.items.splice(i - 1, 0, x); } again(); },
    'ftk-del': (i) => { cur.items.splice(+i, 1); again(); },
    'ftk-more': () => bs(`<h2>${esc(nm(cur))}</h2>${B('ftk-clear', '말풍선 모두 지우기', 'class="row"')}${B('ftk-drop', '이 대화 지우기', 'class="row red"')}${B('dismiss', '닫기', 'class="cancel"')}`),
    'ftk-clear': () => { cur.items = []; again(); }, 'ftk-drop': () => { docs = docs.filter((d) => d !== cur); keep(); closeOverlay(); open(); },
    'ftk-shot': () => { if (!cur.items.some((x) => !x.day)) return; bs(`<h2>캡처</h2><div class="ft-prev"><img src="${draw(cur)}" alt="${esc(nm(cur))}와의 대화 캡처"></div>${B('ftk-save', '사진에 저장', 'class="kb-go"')}`); },
    'ftk-save': (_, el) => {
      const d = JSON.parse(JSON.stringify(cur)), t = document.querySelector('#status')?.textContent.match(/\d+:\d+/)?.[0] || '';
      shots = [...shots, { id: 'ftk-' + Date.now(), d, at: t }].slice(-30); try { localStorage.setItem(SHOTS, JSON.stringify(shots)); } catch { /* 저장 공간이 꽉 참 */ } putShots();
      el.textContent = '저장했어요'; el.disabled = true; setTimeout(closeOverlay, 900);
    },
  });
  try { const rb = stBuildPhotos; stBuildPhotos = function () { const r = rb.apply(this, arguments); putShots(); return r; }; } catch { /* 없음 */ }
  addEventListener('load', putShots); // 그림을 그리는 s3-attach.js 가 뒤에 읽힌다

  window.S3Apps = { has };
})();
