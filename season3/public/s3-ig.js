

(() => {
  'use strict';
  const o = (y, m, d) => Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2030, 11, 24)) / 864e5), P3 = '../../story3/', IC = '../../icloud/';
  try { const s = ST().s; if (s && !s.B_UNLOCKED) { s.B_UNLOCKED = true; save(); } } catch {   }
  try { const f = igProfile; igProfile = function () { const s = ST().s; if (s && !s.B_UNLOCKED) { s.B_UNLOCKED = true; save(); } return f.apply(this, arguments); }; const g = extraActions['ig-switch']; extraActions['ig-switch'] = (...a) => { ST().s.B_UNLOCKED = true; return g(...a); }; } catch {   }

  try { IG_MEMBERS.sy.photo = '../../story2/s2ph-10.webp'; IG_MEMBERS.dh.photo = P3 + 'u-river.webp'; IG_MEMBERS.yj.photo = P3 + 'u-croissant.webp'; if (IG_MEMBERS.hwan) IG_MEMBERS.hwan.photo = '../../story2/s2ph-10.webp'; if (IG_MEMBERS.sb) IG_MEMBERS.sb.photo = '../../story/ph-05.webp'; } catch {   }
  const post = (id, y, m, d, photo, caption, likes, comments = 0) => ({ id, acct: id[0], day: o(y, m, d), caption, likes, comments, photo });
  try {
    IG_STORY_POSTS.push(
      post('A-S3-3', 2030, 5, 25, P3 + 'u-rain.webp', '대사 7712', 52, 0), post('A-S3-2', 2029, 9, 15, P3 + 'n-book.webp', '대사 7713', 47, 0), post('A-S3-1', 2029, 1, 13, P3 + 'n-walk.webp', '대사 7714', 39, 0),
      post('B-S3-5', 2030, 7, 13, P3 + 'u-pan.webp', '대사 7715', 2), post('B-S3-4', 2030, 2, 15, P3 + 'p11.webp', '5주년', 2),
      post('B-S3-3', 2029, 11, 7, IC + 'cloud-08.webp', '대사 1257', 2), post('B-S3-2', 2029, 7, 21, P3 + 'p09.webp', '대사 7716', 2), post('B-S3-1', 2029, 2, 15, IC + 'cloud-04.webp', '4주년', 2),
    );

    const C = (who, text, y, m, d) => ({ alias: who === 'hwan' ? 'hwan.n0' : 'soobin_bin', avatar: who === 'hwan' ? 'assets/story2/s2ph-10.webp' : 'assets/story3/pf-sb.webp', text, age: Math.max(1, Math.floor(-o(y, m, d) / 7)) + '주', likes: 0 });
    const ROWS = {
      'B-S3-1': [C('hwan', '대사 7717', 2029, 2, 15), C('sb', '대사 7718', 2029, 2, 16)],
      'B-S3-2': [C('hwan', '대사 7719', 2029, 7, 21), C('sb', '대사 7720', 2029, 7, 22)],
      'B-S3-3': [C('hwan', '대사 7721', 2029, 11, 7)],
      'B-S3-4': [C('hwan', '대사 7722', 2030, 2, 15), C('sb', '대사 7723', 2030, 2, 16)],
      'B-S3-5': [C('sb', '대사 7724', 2030, 7, 14)],
    };
    for (const p of IG_STORY_POSTS) if (ROWS[p.id]) { p.commentRows = ROWS[p.id]; p.comments = ROWS[p.id].length; }
    IG_STORY_POSTS.sort((a, b) => b.day - a.day);
  } catch {   }

  const clock = () => { const m = String(window.S3Engine?.debug?.()?.S?.clock || '12월 24일 오후 5:52').match(/(\d+)월 (\d+)일 (오전|오후) (\d+):(\d+)/); return m ? +m[2] * 1440 + ((+m[4] % 12) + (m[3] === '오후' ? 12 : 0)) * 60 + +m[5] : 24 * 1440 + 1072; };
  const at = (d, h, mi) => d * 1440 + h * 60 + mi, A3 = 'assets/story3/';
  const S = [
    { by: 'yj', at: at(23, 20, 50), src: A3 + 'n-lib.webp', text: '대사 7725' },
    { by: 'sy', at: at(24, 13, 5), src: A3 + 'n-cvs.webp', text: '대사 7726' },
    { by: 'dh', at: at(23, 23, 52), src: A3 + 'u-river.webp', text: '' },
    { by: 'yj', at: at(25, 9, 12), src: A3 + 'n-roof.webp', text: '대사 7727' },
    { by: 'sy', at: at(25, 14, 30), src: A3 + 'g-stage.webp', text: '대사 7728' },
  ];
  window.IG_OTHER_STORIES = (id) => { const now = clock(); return S.filter((s) => s.by === id && s.at <= now && now - s.at < 1440).map((s) => ({ ...s, min: now - s.at })); };
  window.IG_STORY_TRAY = () => ['sy', 'dh', 'yj'].filter((id) => ig.following.includes(id));
})();
