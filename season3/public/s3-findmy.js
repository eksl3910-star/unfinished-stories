

(() => {
  'use strict';
  if (typeof findmy !== 'function' || !window.S3Map) return;
  const M = window.S3Map, P = M.PLACE;
  let map = null, sel = '', tab = 'people', view = null;
  const name = () => state.name || '나';
  const pic = (id) => { const s = MEDIA.profiles[id]; return s ? `<img src="${esc(s)}" alt="">` : icon('person'); };
  const sharing = () => (M.flag('loc_off') ? false : prefs.findmySharing !== false);
  const viaPad = () => M.flag('loc_ipad');
  const devs = () => {
    const w = M.where(), n = name(), out = w.me !== P.home;
    return [
      { id: 'phone', name: n + '의 iPhone', img: 'device-phone', at: w.me, sub: w.me[3] === '집' ? '집 · 지금' : '이 iPhone · 지금', bat: 78 },
      { id: 'airpods', name: n + '의 AirPods Pro', img: 'device-airpods', at: w.me, sub: '사용자가 소지함', bat: 64 },
      { id: 'ipad', name: n + '의 iPad', img: 'device-ipad', at: P.home, sub: out ? '집 · 3분 전' : '집 · 지금', bat: 41 },
    ];
  };
  const items = () => [{ id: 'i0', name: '지갑', g: 'wallet', at: M.where().me }, { id: 'i1', name: '집 열쇠', g: 'key', at: M.where().me }, { id: 'i2', name: '캐리어', g: 'case', at: P.home }];
  const GL = { wallet: 'M4 7h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 7V6a1 1 0 0 1 1-1h11M16 13h.01', key: 'M8 11a4 4 0 1 1 3.5 4L9 17.5H7v2H4.5V17L8 13zM15 9h.01', case: 'M7 8h10v12H7zM10 8V4h4v4M10 11.5v5M14 11.5v5' };
  const sv = (d, x = '') => `<svg viewBox="0 0 24 24" class="fmsv" aria-hidden="true" ${x}><path d="${d}"/></svg>`;
  const act = (a, g, t, s = '', x = '') => B(a, `<i>${sv(g)}</i><b>${t}</b>${s ? `<small>${s}</small>` : ''}`, `class="fmact" ${x}`);

  function pins() {
    const w = M.where(), L = [];
    if (tab === 'items') return items().filter((x, i) => i !== 1).map((x) => ({ at: x.at, html: `<i class="dv it">${sv(GL[x.g])}</i>`, tap: 'fm-item', id: x.id, label: x.name, cls: sel === x.id ? 'on' : '' }));
    if (tab === 'devices') return devs().filter((d) => d.id !== 'airpods').map((d) => ({ at: d.at, html: `<i class="dv"><img src="assets/ui/interaction/${d.img}.webp" alt=""></i>`, tap: 'findmy-device', id: d.id, label: d.name, cls: sel === d.id ? 'on' : '' }));
    L.push({ at: w.me, html: '<i class="me"></i>', cls: 'dot' });
    if (tab === 'people' && w.jh) L.push({ at: w.jh, html: `<i class="pf">${pic('jh')}</i>`, tap: 'findmy-person', id: 'jh', label: '정환', cls: sel === 'jh' ? 'on' : '' });
    return L;
  }
  function frame() { // 사람 탭은 두 사람이 함께 보이게, 나머지는 내 위치로
    const w = M.where();
    if (sel === 'jh' && w.jh) return [w.jh, 420];
    if (tab === 'devices' && sel) return [devs().find((d) => d.id === sel).at, 420];
    if (tab === 'items' && sel) return [items().find((d) => d.id === sel).at, 420];
    if (tab === 'people' && w.jh) { const d = Math.hypot(w.me[0] - w.jh[0], w.me[1] - w.jh[1]); return [[(w.me[0] + w.jh[0]) / 2, (w.me[1] + w.jh[1]) / 2], Math.max(480, d * (innerHeight < 740 ? 2 : 1.55))]; }
    return [w.me, 560];
  }

  function people() {
    const w = M.where();
    return (w.jh ? B('findmy-person', `<span class="fmpic">${pic('jh')}</span><span><strong>정환</strong><small>서울특별시 ${w.jh[2]}${w.jh[3] ? ' · ' + (w.jh[3] === '정환이네' ? '집' : w.jh[3]) : ''}</small><small>지금</small></span><em>${M.km(w.me, w.jh)}</em>`, 'class="fmrow" data-id="jh"')
      : B('findmy-person', `<span class="fmpic">${pic('jh')}</span><span><strong>정환</strong><small>발견된 위치 없음</small></span>`, 'class="fmrow" data-id="jh"'))
      + `<p class="fmnote">${sharing() ? '정환과 서로 위치를 공유하고 있습니다.' : '정환은 회원님의 위치를 볼 수 없습니다.'}</p>${B('findmy-add', '나의 위치 공유', 'class="fmwide"')}`;
  }
  function person() {
    const w = M.where(), j = w.jh;
    const min = j ? Math.max(4, Math.round(Math.hypot(w.me[0] - j[0], w.me[1] - j[1]) * 6 / 1000 * 3.4 + 4)) : 0;
    return `<p class="fmaddr">${j ? `서울특별시 ${j[2]}${j[3] && j[3] !== '정환이네' ? '<br>' + j[3] : ''}<small>지금</small>` : '발견된 위치 없음'}</p>
<div class="fmacts">${act('fm-chat', 'M4 5h16v11h-9l-4 4v-4H4z', '연락', '정환')}${j ? act('findmy-directions', 'M12 3l7 17-7-4-7 4z', '경로', M.km(w.me, j) === '같은 곳' ? '같은 곳' : min + '분') : ''}</div>
<div class="fmset"><h3>알림</h3>${B('fm-notify', `<span>정환이 도착하면 나에게 알림</span>${toggleUI(!!prefs.fmNotify)}`)}</div>
<div class="fmset">${B('fm-label', `<span>위치 이름 편집</span><em>${j ? (j[3] === '정환이네' ? '집' : j[3] || '없음') : '없음'}</em>`)}</div>
<div class="fmset">${B('findmy-share', `<span class="${sharing() ? 'red' : 'blue'}">${sharing() ? '나의 위치 공유 중단' : '나의 위치 공유'}</span>`)}</div>`;
  }
  function devices() { return devs().map((d) => B('findmy-device', `<span class="fmpic dv"><img src="assets/ui/interaction/${d.img}.webp" alt=""></span><span><strong>${esc(d.name)}</strong><small>${d.sub}</small></span><u class="fmbat"><i style="width:${d.bat}%"></i></u>`, `class="fmrow" data-id="${d.id}"`)).join(''); }
  function device(d) {
    const lost = !!prefs.findmyLost?.[d.id];
    return `<p class="fmaddr">서울특별시 ${d.at[2]}<small>${d.sub}</small></p><div class="fmacts">${act('findmy-sound', 'M5 10v4h3l4 4V6L8 10zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11', '사운드 재생', '꺼짐', 'id="findmy-sound"')}${act('findmy-directions', 'M12 3l7 17-7-4-7 4z', '경로', M.km(M.where().me, d.at))}</div>
<div class="fmset"><h3>${esc(d.name)}</h3><div><span>배터리</span><em>${d.bat}%</em></div>${viaPad() && d.id === 'ipad' ? '<div><span>위치 공유</span><em>이 기기에서 공유됨</em></div>' : ''}</div>
<div class="fmset">${B('findmy-lost', `<span>${esc(d.name.split(' ').pop())} 분실</span><em>${lost ? '활성화됨' : '활성화'} ›</em>`)}</div>`;
  }
  function things() { return items().map((x) => B('fm-item', `<span class="fmpic it">${sv(GL[x.g])}</span><span><strong>${x.name}</strong><small>${x.at[3] || '이동 중'} · 지금</small></span><em>${x.id !== 'i2' ? '소지함' : M.km(M.where().me, x.at) === '같은 곳' ? '집' : M.km(M.where().me, x.at)}</em>`, `class="fmrow" data-id="${x.id}"`)).join('') + (prefs.findmyItems || []).map((n, i) => B('findmy-item', `<span class="fmpic it">${sv('M6 4h12v16l-6-4-6 4z')}</span><span><strong>${esc(n)}</strong><small>발견된 위치 없음</small></span>`, `class="fmrow" data-id="${i}"`)).join('') + B('findmy-add-item', '물품 추가', 'class="fmwide"'); }
  function thing(x) { return `<p class="fmaddr">서울특별시 ${x.at[2]}<small>지금</small></p><div class="fmacts">${act('findmy-sound', 'M5 10v4h3l4 4V6L8 10zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11', '사운드 재생', '꺼짐')}${act('findmy-directions', 'M12 3l7 17-7-4-7 4z', '찾기', M.km(M.where().me, x.at))}</div><div class="fmset"><h3>AirTag</h3><div><span>배터리</span><em>정상</em></div><div><span>공유 대상</span><em>없음</em></div></div>`; }
  function mine() {
    const w = M.where(), at = viaPad() ? P.home : w.me;
    return `<p class="fmaddr">서울특별시 ${at[2]}<small>${viaPad() ? name() + '의 iPad에서 공유됨' : '이 iPhone에서 공유됨'}</small></p>
<div class="fmset">${B('findmy-share', `<span>나의 위치 공유</span>${toggleUI(sharing())}`)}${B('findmy-label', `<span>위치 이름</span><em>${esc(prefs.findmyLabel || at[3] || '없음')}</em>`)}</div>
<div class="fmset"><h3>공유 대상</h3><div><span>정환</span><em>${sharing() ? '계속 공유' : '공유 안 함'}</em></div></div>
<div class="fmset">${B('findmy-requests', `<span>친구 요청 허용</span>${toggleUI(prefs.findmyRequests !== false)}`)}${B('findmy-notifications', '<span class="blue">‘나의 찾기’ 알림 사용자화</span>')}${B('findmy-tracking', '<span class="blue">추적 알림 사용자화</span>')}</div>`;
  }

  findmy = function () {
    current = 'findmy'; findmyTab = tab;
    const d = tab === 'devices' && devs().find((x) => x.id === sel), it = tab === 'items' && items().find((x) => x.id === sel), pr = tab === 'people' && sel === 'jh';
    const title = d ? d.name : it ? it.name : pr ? '정환' : { people: '사람', devices: '기기', items: '물품', me: '나' }[tab];
    const body = d ? device(d) : it ? thing(it) : pr ? person() : { people, devices, items: things, me: mine }[tab]();
    render(`<div class="app-page detail-findmy fm"><div class="findmy-map fmbox ${findmyMapMode === 'satellite' ? 'dim' : ''}"></div>
<div class="findmy-map-tools">${B('findmy-map-options', '<i class="findmy-tool-art" style="--findmy-symbol:url(assets/ui/interaction/findmy-map-symbol.webp)"></i>', 'aria-label="지도 옵션"')}${B('findmy-center', '<i class="findmy-tool-art" style="--findmy-symbol:url(assets/ui/interaction/findmy-location-symbol.webp)"></i>', 'aria-label="지도 중심"')}</div>
<section class="findmy-panel" style="top:${findmyPanelTop * 100}%"><div class="findmy-grabber" role="button" tabindex="0" aria-label="패널 높이 변경"><i></i></div><header><h1>${esc(title)}</h1>${d || it || pr ? B('fm-close', sv('M7 7l10 10M17 7 7 17'), 'class="fmx" aria-label="닫기"') : tab === 'me' ? '' : B('findmy-add', sv('M12 5v14M5 12h14'), 'class="fmx" aria-label="추가"')}</header><div class="findmy-panel-content">${body}</div>${d || it || pr ? '' : findmyTabs()}</section></div>`, 'white');
    findmyBindPanel();
    const [c, w] = frame(), from = view;
    map = M.mount(S.querySelector('.fmbox'), { pins: pins(), c: from ? from.c : c, w: from ? from.w : w, cy: .27, onmove: (cc, ww) => { view = { c: cc, w: ww }; } });
    if (from) map.go(c, w); view = { c, w };
  };
  extraRoutes.findmy = () => { view = null; sel = ''; findmyPanelTop = .48; findmy(); };
  Object.assign(extraActions, {
    findmy: extraRoutes.findmy, 'findmy-tab': (id) => { tab = id; sel = ''; findmy(); }, 'fm-close': () => { sel = ''; findmy(); },
    'findmy-person': (id) => { tab = 'people'; sel = id; findmy(); }, 'findmy-device': (id) => { tab = 'devices'; sel = id; findmy(); }, 'fm-item': (id) => { tab = 'items'; sel = id; findmy(); },
    'findmy-center': () => { const [c, w] = frame(); map.go(c, w); }, 'findmy-directions': () => { findmyPanelTop = .73; sel ? route() : findmy(); },
    'fm-chat': () => chat('jh'), 'fm-notify': () => { prefs.fmNotify = !prefs.fmNotify; savePrefs(); findmy(); },
    'fm-label': () => {}, 'findmy-share': () => { prefs.findmySharing = !sharing(); savePrefs(); findmy(); },
    'findmy-go-items': () => { closeOverlay(); tab = 'items'; sel = ''; extraActions['findmy-add-item'](); },
    'findmy-go-people': () => { closeOverlay(); tab = 'people'; sel = ''; findmy(); },
    'findmy-add': () => (tab === 'items' ? extraActions['findmy-add-item']() : sheet(`<h2>${tab === 'people' ? '위치 공유' : '추가'}</h2><p>${tab === 'people' ? '연락처를 골라 위치를 공유할 수 있습니다. 지금은 정환과 공유하고 있습니다.' : 'AirTag나 물품을 추가할 수 있습니다.'}</p>${tab === 'people' ? '' : B('findmy-go-items', '물품 추가', 'class="row"')}${B('dismiss', '확인', 'class="cancel"')}`)),
  });
  const save0 = extraActions['findmy-save-item']; extraActions['findmy-save-item'] = function () { tab = 'items'; return save0.apply(this, arguments); };
  /** 경로: 두 곳이 다 보이게 잡고 길을 긋는다 */
  function route() {
    const w = M.where(), to = sel === 'jh' ? w.jh : (devs().find((d) => d.id === sel) || items().find((d) => d.id === sel))?.at;
    findmy(); if (!to) return;
    const d = Math.hypot(w.me[0] - to[0], w.me[1] - to[1]); if (d < 10) return;
    const g = S.querySelector('.fmap'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', M.path(w.me, to)); p.setAttribute('class', 'route'); g.append(p);
    map.go([(w.me[0] + to[0]) / 2, (w.me[1] + to[1]) / 2], Math.max(420, d * 1.5));
  }
})();
