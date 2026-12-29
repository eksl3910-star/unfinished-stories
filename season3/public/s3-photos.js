

(() => {
  'use strict';
  if (typeof photoData === 'undefined' || typeof photo !== 'function') return;
  const PRE = 's3-';
  let list = [];

  /** 이야기 사진 목록(engine.js S.photos)과 맞춘다. 새 회차면 지난 회차 사진이 빠진다 */
  function sync(photos) {
    list = (photos || []).filter((p) => p.img);
    for (let i = photoData.length - 1; i >= 0; i--) if (photoData[i].id.startsWith(PRE)) photoData.splice(i, 1);
    for (const p of list) {
      const m = p.label.match(/^(\d+월 \d+일)\s*(.*)$/) || [null, p.label, ''];
      const time = (String(p.clock || '').match(/오[전후] \d{1,2}:\d{2}/) || [''])[0];
      MEDIA.photos[PRE + p.id] = `${S3_BASE}/s3img/${encodeURIComponent(p.img)}.webp`;
      photoData.unshift({ id: PRE + p.id, offset: 1, date: m[1], time, caption: m[2] }); // 최근 사진이 맨 앞
    }
    if (current === 'photos') photos_();
    else if (current === 'photo' && String(photoData[photoIndex]?.id || '').startsWith(PRE)) photo(photoData[photoIndex].id);
  }
  const photos_ = () => { try { extraRoutes.photos(); } catch { /* 잠겨 있으면 그대로 */ } };

  const photo0 = photo;
  photo = function (id) {
    const r = photo0.apply(this, arguments);
    const p = String(id).startsWith(PRE) && list.find((x) => PRE + x.id === id);
    const bar = p && p.erase && S.querySelector('.photo-view .photo-actions');
    if (bar && !bar.querySelector('[data-a="s3-photo-edit"]')) {
      bar.lastElementChild.insertAdjacentHTML('beforebegin', B('s3-photo-edit', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5"/></svg>', `aria-label="편집" data-id="${id}"`));
    }
    return r;
  };
  extraActions['s3-photo-edit'] = (id) => { if (window.S3Engine && window.S3Engine.editPhoto) window.S3Engine.editPhoto(String(id).slice(PRE.length)); };

  window.S3Photos = { sync };
})();
