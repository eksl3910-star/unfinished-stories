

(() => {
  const L = typeof I18N !== 'undefined' ? I18N.locale : 'ko';
  // 해외에서 접속해 언어가 저절로 바뀌었는데 휴대폰은 한국어인 사람: 한국어로 돌아가는 단추를 한 번 보여 준다(첫 언어 선택은 index.html 의 where)
  try {
    if (L !== 'ko' && /^ko/i.test(navigator.language) && localStorage.getItem('s3.autoLang') === L) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = '한국어로 보기'; b.translate = false;
      b.style.cssText = 'position:fixed;left:50%;bottom:calc(28px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483000;padding:12px 20px;border:0;border-radius:999px;background:#1c1c1e;color:#fff;font:600 15px -apple-system,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.3)';
      const off = () => { b.remove(); localStorage.removeItem('s3.autoLang'); };
      b.onclick = () => { off(); I18N.set('ko'); };
      document.body.append(b);
      setTimeout(off, 15000);
    }
  } catch { /* 저장이 막힌 브라우저 */ }
  const raw = Object.create(null);
  let name = null;
  const surface = () => document.querySelector('.glass');
  const me = () => String((typeof state !== 'undefined' && state.name) || '').trim() || '너';
  /** 이름이 들어가는 줄은 지금 이름을 넣은 모양으로 사전에 올린다(이름이 바뀌면 다시) */
  function put(map) {
    const n = me(), out = {};
    for (const [ko, tr] of Object.entries(map)) {
      if (/\{이름/.test(ko)) { const k = window.S3Script ? S3Script.fill(ko, n) : ko.replace(/\{이름[아이]?\}/g, n); if (k !== n) out[k] = tr.replace(/\{n\}/g, n === '너' ? '' : n); } else out[ko] = tr;
    }
    I18N.register(L, out);
  }
   
  const MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), pick = (en, ja, zh) => (L === 'en' ? en : L === 'ja' ? ja : zh), KO = /[가-힣]/;
  const part = (x) => (KO.test(x) ? I18N.t(x) : x);
  function shape(s) {
    let m;
    if ((m = /^([-+]?)\s?([\d,]+)원$/.exec(s))) return pick(`${m[1]}₩${m[2]}`, `${m[1]}${m[2]}ウォン`, `${m[1]}${m[2]}韩元`);
    if ((m = /^(\d{4})년 (\d+)월 (\d+)일 (오전|오후) (\d+:\d+)$/.exec(s))) return pick(`${MON[m[2] - 1]} ${m[3]}, ${m[1]} at ${m[5]} ${m[4] === '오전' ? 'AM' : 'PM'}`, `${m[1]}年${m[2]}月${m[3]}日 ${m[4] === '오전' ? '午前' : '午後'}${m[5]}`, `${m[1]}年${m[2]}月${m[3]}日 ${m[4] === '오전' ? '上午' : '下午'}${m[5]}`);
    if ((m = /^(\d{4})년 (\d+)월$/.exec(s))) return pick(`${MON[m[2] - 1]} ${m[1]}`, `${m[1]}年${m[2]}月`, `${m[1]}年${m[2]}月`);
    if ((m = /^(\d+)시간 (\d+)분$/.exec(s))) return pick(`${m[1]}h ${m[2]}m`, `${m[1]}時間${m[2]}分`, `${m[1]}小时${m[2]}分钟`);
    // X·유튜브·메시지에서 숫자나 이름이 끼는 말
    const ap = (w, t) => pick(t + (w === '오전' ? ' AM' : ' PM'), (w === '오전' ? '午前' : '午後') + t, (w === '오전' ? '上午' : '下午') + t), big = (n, man) => (man ? pick(new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n * 10000), n + '万', n + '万') : n);
    if ((m = /^(오전|오후) (\d+:\d+) · (\d{4}\. \d+\. \d+\.) · 조회$/.exec(s))) return ap(m[1], m[2]) + ' · ' + m[3] + pick(' · Views', ' · 表示', ' · 查看');
    if ((m = /^출처: (.+)$/.exec(s))) return pick('From ', '出典: ', '来源: ') + part(m[1]);
    if ((m = /^(\d+) · (.+ · .+)$/.exec(s))) return m[1] + ' · ' + part(m[2]);
    if ((m = /^조회수 ([\d.,]+)(만)?회$/.exec(s))) return pick(big(m[1], m[2]) + ' views', big(m[1], m[2]) + '回視聴', big(m[1], m[2]) + '次观看');
    if ((m = /^님(?: 외 ([\d,]+)명)?이 회원님(의 게시물을 마음에 들어 합니다|의 게시물을 재게시했습니다|의 게시물을 인용했습니다|을 팔로우했습니다)$/.exec(s))) {
      const n = m[1], v = { 음: ['liked your post', 'があなたのポストをいいねしました', '赞了你的帖子'], 재: ['reposted your post', 'があなたのポストをリポストしました', '转发了你的帖子'], 인: ['quoted your post', 'があなたのポストを引用しました', '引用了你的帖子'], 팔: ['followed you', 'があなたをフォローしました', '关注了你'] }[/팔로우/.test(m[2]) ? '팔' : /재게시/.test(m[2]) ? '재' : /인용/.test(m[2]) ? '인' : '음'];
      return pick((n ? ' and ' + n + (n === '1' ? ' other ' : ' others ') : ' ') + v[0], 'さん' + (n ? '他' + n + '人' : '') + v[1], (n ? '等' + n + '人' : '') + v[2]);
    }
    if ((m = /^(.+)님 외 ([\d,]+)명이 쪽지를 보냈습니다$/.exec(s))) return pick(part(m[1]) + ' and ' + m[2] + ' others sent you a message', part(m[1]) + 'さん他' + m[2] + '人からメッセージが届きました', part(m[1]) + '等' + m[2] + '人给你发了私信');
    if ((m = /^팔로워 ([\d.,]+)(만)?명$/.exec(s))) return pick(big(m[1], m[2]) + ' followers', 'フォロワー' + big(m[1], m[2]) + '人', big(m[1], m[2]) + '位粉丝');
    if ((m = /^(\d+)월 (\d+)일 (?:\((.)\) )?(오전|오후) (\d+:\d+)$/.exec(s))) { const w = m[3] ? '일월화수목금토'.indexOf(m[3]) : -1; return pick((w < 0 ? '' : 'Sun Mon Tue Wed Thu Fri Sat'.split(' ')[w] + ', ') + MON[m[1] - 1] + ' ' + m[2] + ', ', m[1] + '月' + m[2] + '日 ' + (w < 0 ? '' : '(' + '日月火水木金土'[w] + ') '), m[1] + '月' + m[2] + '日 ' + (w < 0 ? '' : '(周' + '日一二三四五六'[w] + ') ')) + ap(m[4], m[5]); }
    if ((m = /^(\d+)월 (\d+)일 (\d+:\d+)$/.exec(s))) return pick(MON[m[1] - 1] + ' ' + m[2] + ', ' + m[3], m[1] + '月' + m[2] + '日 ' + m[3], m[1] + '月' + m[2] + '日 ' + m[3]);
    if ((m = /^(\d\d\/\d\d \d\d:\d\d) (.+)$/.exec(s))) return m[1] + ' ' + part(m[2]);
    if ((m = /^([\d,]+)개$/.exec(s))) return pick(m[1], m[1] + '個', m[1] + '个');
    if ((m = /^(\d+)일 ~ (\d+)일$/.exec(s))) return pick(`${m[1]} – ${m[2]}`, `${m[1]}日〜${m[2]}日`, `${m[1]}日~${m[2]}日`);
    if ((m = /^(\d{4}\. ?\d{1,2}\. ?\d{1,2}\.?) (.+)$/s.exec(s))) return `${m[1]} ${part(m[2])}`;
    if ((m = /^([☑☐✓•‹›·]) ?(.+)$/s.exec(s)) || (m = /^(\[[^\]가-힣]+\]) (.+)$/s.exec(s))) return `${m[1]} ${part(m[2])}`;
    if ((m = /^(.+?) ?([🎄›·])$/su.exec(s))) return `${part(m[1])} ${m[2]}`;
    if ((m = /^(\D+) ([\d-]{8,})$/.exec(s))) return `${part(m[1])} ${m[2]}`;
    for (const cut of ['\n', ' · ']) if (s.includes(cut)) { const a = s.split(cut), b = a.map((x) => (x.trim() ? part(x) : x)); if (b.some((x, i) => x !== a[i])) return b.join(cut); }
  }
  // 숫자·이름이 끼는 문장: [정규식, 번역]. {0} 바로 뒤가 세는 말(원·번·월 …)이면 숫자만 맞춘다
  const pats = [];
  window.S3Tr = {
    locale: L,
    pattern(list) {
      for (const [ko, tr] of list) {
        if (!/\{\d\}/.test(ko)) { I18N.register(L, { [ko]: tr }); continue; }
        const re = ko.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\d\}(?=[원번년월일개주장분명표시])/g, '([\\d,.]+)').replace(/\{\d\}/g, '(.+?)');
        pats.push([new RegExp('^' + re + '$', 's'), tr, ko.replace(/\{\d\}/g, '').length]);
      }
      pats.sort((a, b) => b[2] - a[2]);
    },
    find(s) {
      const g = shape(s); if (g !== undefined) return g;
      for (const [re, tr] of pats) { const m = re.exec(s); if (m) return tr.replace(/\{(\d)\}/g, (_, i) => (/[가-힣]/.test(m[+i + 1]) ? I18N.t(m[+i + 1]) : m[+i + 1])); }
    },
    add(map) { Object.assign(raw, map); name = me(); put(map); if (surface()) I18N.apply(surface()); try { dispatchEvent(new Event('s3-tr')); } catch { /* 옛 브라우저 */ } }, // s3-tr: 번역보다 먼저 연 메모를 다시 그린다
    refresh() { if (L === 'ko' || name === me()) return; name = me(); put(Object.fromEntries(Object.entries(raw).filter(([k]) => /\{이름/.test(k)))); },
    t: (s) => (L === 'ko' ? s : (S3Tr.refresh(), I18N.t(s))),
     
    load: (path) => (L === 'ko' ? Promise.resolve() : new Promise((res) => { const s = document.createElement('script'); s.src = S3_BASE + path.replace('*', L) + '?t=' + Date.now(); s.onload = s.onerror = () => res(); document.head.append(s); })),
  };
  if (L === 'ko') return;
  const s = document.createElement('script');
  s.src = `s3-i18n.${L}.js?v=1`;
  document.head.append(s);
  S3Tr.load('/story/x.*.js').then(() => { try { window.S3X && S3X.redraw(); } catch { /* X 를 열지 않았다 */ } }); // 받기 전에 X 를 열어 둔 사람은 한 번 다시 그린다
  if (typeof render === 'function') { const r0 = render; render = function (...a) { S3Tr.refresh(); return r0.apply(this, a); }; }
})();
