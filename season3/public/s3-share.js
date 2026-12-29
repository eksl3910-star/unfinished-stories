

(() => {
  'use strict';
  if (typeof extraActions === 'undefined' || typeof O === 'undefined') return;
  const P = {
    cloud: 'M7 18.500a4.300 4.300 0 0 1-.6-8.560 5.700 5.700 0 0 1 11-1.100 4.900 4.900 0 0 1-.6 9.660z', ud: 'M8 9.500 12 5.500l4 4M8 14.500l4 4 4-4', go: 'M9.500 5.500 16 12l-6.500 6.500', x: 'M5.500 5.500l13 13M18.500 5.500l-13 13',
    link: 'M10.200 13.800a3.900 3.900 0 0 0 5.500 0l3.600-3.600a3.900 3.900 0 0 0-5.500-5.500l-1.400 1.400M13.800 10.200a3.900 3.900 0 0 0-5.500 0l-3.600 3.600a3.900 3.900 0 0 0 5.500 5.500l1.400-1.400',
    copy: 'M9 8V5.200A1.700 1.700 0 0 1 10.700 3.500h4.600l4.200 4.200v7.600a1.700 1.700 0 0 1-1.700 1.700H15M15.200 3.700v4.100h4.100M6.200 8h4.600l4.200 4.200v6.600a1.700 1.700 0 0 1-1.700 1.700H6.200a1.700 1.700 0 0 1-1.700-1.700V9.700A1.700 1.700 0 0 1 6.200 8zM10.700 8.200v4.100h4.100',
    out: 'M8.500 9.500H7A2.500 2.500 0 0 0 4.500 12v4A2.500 2.500 0 0 0 7 18.500h7a2.500 2.500 0 0 0 2.500-2.500v-4A2.500 2.500 0 0 0 14 9.500h-1.500M10.500 14V3.500M7.500 6.300l3-2.800 3 2.800M8 21h9a2.500 2.500 0 0 0 2.500-2.500V12',
    down: 'M5 9l7 7 7-7', up: 'M5 15l7-7 7 7', folder: 'M3.500 7.200A1.700 1.700 0 0 1 5.200 5.500h4l1.800 2h7.800a1.700 1.700 0 0 1 1.700 1.700v8.100a1.700 1.700 0 0 1-1.700 1.700H5.200a1.700 1.700 0 0 1-1.700-1.700zM3.500 10.500h17',
    album: 'M7 4.500h10M5.500 7h13M8 20h9.500a2 2 0 0 0 2-2v-6.500a2 2 0 0 0-2-2h-11a2 2 0 0 0-2 2V13M6 15v5M3.500 17.500h5', clock: 'M12 3.500a8.500 8.500 0 1 1 0 17 8.500 8.500 0 0 1 0-17zM12 7v5H8.500',
    person: 'M10.500 11.500a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400zM3.500 19.500c.4-3.600 3.200-5.700 7-5.700 1.500 0 2.800.3 3.900.9', check: 'M15.300 18.300l1.700 1.700 3.200-3.600', add: 'M18 15.500v5M15.500 18h5',
    pen: 'M12 3.500a8.500 8.500 0 1 1 0 17 8.500 8.500 0 0 1 0-17zM9.300 18l2.700-9.500 2.700 9.500M10.300 14.500h3.400', print: 'M7 8V4h10v4M6 17H4.700a1.700 1.700 0 0 1-1.700-1.700V9.700A1.700 1.700 0 0 1 4.700 8h14.600A1.700 1.700 0 0 1 21 9.700v5.600a1.700 1.700 0 0 1-1.700 1.700H18M7 13.500h10V20H7z',
    play: 'M6 16.500H4.700A1.700 1.700 0 0 1 3 14.800V6.700A1.700 1.700 0 0 1 4.700 5h14.600A1.700 1.700 0 0 1 21 6.700v8.100a1.700 1.700 0 0 1-1.700 1.700H18M12 14.500l4.500 5h-9z', wall: 'M8 3.500h8a1.700 1.700 0 0 1 1.700 1.700v13.600A1.700 1.700 0 0 1 16 20.500H8a1.700 1.700 0 0 1-1.700-1.700V5.200A1.700 1.700 0 0 1 8 3.500zM8.500 16.500l3-4 2 2.500 1.500-1.500 1.500 3',
    hide: 'M4 4l16 16M9.900 5.800A9.600 9.600 0 0 1 12 5.500c5 0 8.500 4.500 9.500 6.500a14 14 0 0 1-3 3.700M6.500 7.600A14.500 14.500 0 0 0 2.500 12c1 2 4.500 6.500 9.500 6.500 1.400 0 2.700-.3 3.900-.9', dup: 'M8 8h11v11H8zM5 16V5h11',
  };
  const g = (k, x = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" ${x}><path d="${P[k]}"/></svg>`;
  const g2 = (a, b) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P[a]}"/><circle cx="18" cy="18" r="5" class="dot"/><path d="${P[b]}" class="on"/></svg>`;
  const AIR = '<span class="shs-ic"><svg viewBox="0 0 60 60" aria-hidden="true"><defs><linearGradient id="sh-a" x2="0" y2="1"><stop stop-color="#5cb0ff"/><stop offset="1" stop-color="#1f6bf2"/></linearGradient></defs><rect width="60" height="60" fill="url(#sh-a)"/><path d="M17.600 44.500a20 20 0 1 1 24.800 0L30 30z" fill="#fff" opacity=".3"/><path d="M21.600 40a13.200 13.200 0 1 1 16.800 0L30 30z" fill="#fff" opacity=".45"/><circle cx="30" cy="30" r="6" fill="#fff"/></svg></span>';
  const MAIL = '<span class="shs-ic"><svg viewBox="0 0 60 60" aria-hidden="true"><defs><linearGradient id="sh-m" x2="0" y2="1"><stop stop-color="#3fa9ff"/><stop offset="1" stop-color="#1768ee"/></linearGradient></defs><rect width="60" height="60" fill="url(#sh-m)"/><rect x="9" y="16" width="42" height="28.500" rx="4.500" fill="#dcebff"/><path d="M10.500 43 25 29.500h10L49.500 43z" fill="#eef5ff"/><path d="M10 18.300c.8-1.400 2-2.300 3.700-2.300h32.600c1.700 0 2.900.9 3.700 2.300L33.300 33.200a4.900 4.900 0 0 1-6.600 0z" fill="#fff"/></svg></span>';

  let st = null; // { kind:'note'|'photo', full, id, title, ids:Set, shared }
  const dark = () => S.classList.contains('detail-dark') || document.querySelector('.glass')?.classList.contains('detail-dark-surface');
  const people0 = () => { const L = ST_CONV_ORDER.filter((c) => STORY_CONVS[c] && c !== 'dh' && STORY_CONVS[c] !== '도훈'); return L.slice(0, 8); };
  const row = (cls, items) => `<div class="shs-row ${cls}">${items.join('')}</div>`;
  const cell = (a, inner, label, x = '') => B(a, `${inner}<b>${label}</b>`, `class="shs-cell" ${x}`);
  const circ = (a, svg, label, x = '') => cell(a, `<i class="shs-c">${svg}</i>`, label, x);
  const line = (a, svg, label, x = '') => B(a, `${svg}<span>${label}</span>`, `class="shs-li" ${x}`);
  const src = (id) => MEDIA.photos?.[id] || '';
  const lib = () => photoData.filter((p) => src(p.id) && !state.deleted.includes(p.id) && !(prefs.photoHidden || []).includes(p.id)).slice().reverse();
  const count = () => `${st.ids.size}장의 사진이 선택됨`;

  function body() {
    const who = row('', people0().map((c) => cell('shs-to', `<i class="shs-p">${avatar(c, 'circle')}${appIcon('kakao')}</i>`, esc(STORY_CONVS[c]), `data-id="${c}"`)));
    const apps = row('', [cell('shs-air', AIR, 'AirDrop'), cell('shs-mail', MAIL, 'Mail'), cell('shs-kakao', appIcon('kakao'), '카카오톡'), cell('shs-app', appIcon('messages'), '메시지', 'data-id="messages"'), cell('shs-app', appIcon('instagram'), 'Instagram', 'data-id="instagram"'), cell('shs-app', appIcon('x'), 'X', 'data-id="x"')]);
    if (st.kind === 'note') {
      return `<header class="shs-h">${appIcon('notes')}<div><strong>${esc(st.title)}</strong><span class="shs-pill">${g('cloud')}링크 공유${g('ud', 'class="ud"')}</span></div>${st.full ? B('dismiss', g('x'), 'class="shs-x" aria-label="닫기"') : ''}</header>
<div class="shs-perm">${g2('person', 'check')}<span>사용자가 선택한 사람은 편집할 수 있습니다.</span>${g('go', 'class="go"')}</div>${who}${apps}
${row('acts', [circ('shs-link', g('link'), '링크 복사'), circ('shs-copy', g('copy'), '복사'), circ('shs-md', g('out'), 'Markdown으로 내보내기'), circ('shs-more', g(st.full ? 'up' : 'down'), st.full ? '간략히 보기' : '더 보기')])}
${st.full ? `<div class="shs-list">${line('shs-perm', g2('person', 'add'), '접근 권한 추가')}${line('shs-markup', g('pen'), '마크업')}${line('shs-print', g('print'), '프린트')}${line('shs-tofile', g('folder'), '파일에 저장')}</div>` : ''}`;
    }
    const L = st.shared ? [] : lib();
    return `<header class="shs-h ph"><img src="${esc(src(st.id) || st.src || '')}" alt=""><div><strong id="shs-n">${count()}</strong><span class="shs-pill opt">옵션${g('go')}</span></div>${B('dismiss', g('x'), 'class="shs-x" aria-label="닫기"')}</header>
${L.length ? `<div class="shs-film">${L.map((p) => B('shs-pick', `<img src="${esc(src(p.id))}" alt="" loading="lazy"><i></i>`, `data-id="${esc(p.id)}" aria-label="${esc(p.date)}" class="${st.ids.has(p.id) ? 'on' : ''}"`)).join('')}</div>` : ''}${who}${apps}
${row('acts', [circ('shs-copy', g('copy'), '사진 복사'), circ('shs-tofile', g('folder'), '파일에 저장'), circ('shs-fav', g('album'), '즐겨찾기에 추가'), circ('shs-ours', g('clock'), '‘우리’에 추가')])}
<div class="shs-list">${line('shs-air', g('play'), 'AirPlay')}${line('shs-wall', g('wall'), '배경화면으로 사용')}${line('shs-dup', g('dup'), '복제')}${line('shs-hide', g('hide'), '가리기')}${line('shs-print', g('print'), '프린트')}</div>`;
  }
  function draw(anim = true) {
    O.hidden = false; O.className = 'overlay shs-host';
    O.innerHTML = `<div class="shs ${st.full ? 'full' : 'card'} ${st.kind} ${dark() ? 'dark' : ''} ${anim ? 'in' : ''}" role="dialog" aria-label="공유">${body()}</div>`;
    const on = O.querySelector('.shs-film .on'), film = on?.parentElement; if (film) film.scrollLeft = on.offsetLeft - (film.clientWidth - on.offsetWidth) / 2;
  }
  /** 아래에 잠깐 뜨는 확인 글(복사됨 등) */
  function done(t) { closeOverlay(); const h = document.createElement('div'); h.className = 'shs-done'; h.setAttribute('role', 'status'); h.textContent = t; document.querySelector('.glass').append(h); setTimeout(() => h.remove(), 1700); }
  const note = () => (st.id && state.notes[st.id]) || st.text || '';
  const clip = (t) => navigator.clipboard?.writeText(t).catch(() => {});

  /* 여는 곳 */
  const ni0 = extraActions['ni-share'];
  extraActions['ni-share'] = function () {
    ni0.apply(this, arguments); // 쓰던 글을 저장한다
    const ed = document.querySelector('#ni-ed'), text = (ed?.innerText || '').replace(/\u200b/g, '').trim();
    st = { kind: 'note', full: false, text, title: text.split('\n')[0] || '새로운 메모' }; draw();
  };
  extraActions['share-photo'] = () => { const p = photoData[photoIndex]; if (!p) return; st = { kind: 'photo', full: true, id: p.id, ids: new Set([p.id]) }; draw(); };
  if (extraActions['st-shared-share']) extraActions['st-shared-share'] = (id) => { st = { kind: 'photo', full: true, shared: true, id, src: document.querySelector('.st-shared-stage img')?.src || '', ids: new Set([id]) }; draw(); };

  Object.assign(extraActions, {
    'shs-more': () => { st.full = !st.full; draw(false); },
    'shs-pick': (id, el) => {
      if (st.ids.has(id)) { if (st.ids.size === 1) return; st.ids.delete(id); } else st.ids.add(id);
      el.classList.toggle('on', st.ids.has(id)); if (!st.ids.has(st.id)) st.id = [...st.ids].pop(); else if (st.ids.has(id)) st.id = id;
      O.querySelector('#shs-n').textContent = count(); O.querySelector('.shs-h.ph>img').src = src(st.id);
    },
    'shs-to': (c) => {
      if (st.kind === 'note') { closeOverlay(); stPush(c, 'me', note(), Date.now()); save(); showApp('kakao'); setTimeout(() => chat(c), 350); return; }
      const ids = [...st.ids]; for (const id of ids.slice(0, -1)) { stPush(c, 'me', '사진', Date.now()); ST().log[c].at(-1).photo = id; }
      extraActions['st-share-to'](c, { dataset: { photo: ids.at(-1) } });
    },
    'shs-kakao': () => { const k = O.querySelector('.shs'); k.innerHTML = `<header class="shs-t"><strong>카카오톡</strong>${B('dismiss', g('x'), 'class="shs-x" aria-label="닫기"')}</header><div class="shs-list">${people0().map((c) => B('shs-to', `${avatar(c, 'circle')}<span>${esc(STORY_CONVS[c])}</span>`, `class="shs-li" data-id="${c}"`)).join('')}</div>`; k.classList.add('full'); },
    'shs-app': (id) => { closeOverlay(); showApp(id); },
    'shs-air': () => sheet(`<h2>찾은 기기 없음</h2><p>가까이에 있는 사람이 AirDrop을 켜면 여기에 보입니다.</p>${B('dismiss', '확인', 'class="cancel"')}`),
    'shs-mail': () => sheet(`<h2>Mail 계정 없음</h2><p>이메일을 보내려면 계정을 추가하십시오.</p>${B('dismiss', '확인', 'class="cancel"')}`),
    'shs-print': () => sheet(`<h2>프린터를 찾을 수 없음</h2><p>같은 Wi-Fi에 연결된 프린터가 없습니다.</p>${B('dismiss', '확인', 'class="cancel"')}`),
    'shs-perm': () => done('선택한 사람만 편집할 수 있음'),
    'shs-link': () => { clip(st.title); done('링크가 복사됨'); },
    'shs-copy': () => { if (st.kind === 'note') clip(note()); done('복사됨'); },
    'shs-md': () => file('.md', '# ' + note().replace(/^([^\n]*)\n+/, '$1\n\n')),
    'shs-markup': () => { closeOverlay(); extraActions['ni-markup'](); },
    'shs-tofile': () => { if (st.kind === 'note') file('.txt', note()); else done('파일에 저장됨'); },
    'shs-fav': () => { for (const id of st.ids) if (!state.favorites.includes(id)) state.favorites.push(id); save(); done('즐겨찾기에 추가됨'); },
    'shs-ours': () => done('‘우리’에 추가됨'),
    'shs-wall': () => done('배경화면으로 설정됨'),
    'shs-dup': () => done('복제됨'),
    'shs-hide': () => { const ids = [...st.ids]; prefs.photoHidden = [...new Set([...(prefs.photoHidden || []), ...ids])]; savePrefs(); closeOverlay(); extraRoutes.photos(); },
  });
  function file(ext, text) { const name = st.title.replace(/[\\/:*?"<>|]/g, ' ').trim() + ext; if (!FILE_RECORDS.some((f) => f.name === name)) FILE_RECORDS.unshift({ id: 'share-' + Date.now(), folder: '다운로드', name, offset: 0, text }); done('파일에 저장됨'); }
})();
