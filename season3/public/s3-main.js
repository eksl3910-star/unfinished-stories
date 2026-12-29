

(() => {
  'use strict';
  if (typeof ST !== 'function' || typeof STORY_CONVS === 'undefined') return;

  const ASK = 's3ask:';
  const pending = {};
  let convs = [];
  let today = 0;
  const clockNow = () => { if (window.S3Clock) { today = window.S3Clock.day(); lastTime = window.S3Clock.time(); } };
  let lastTime = '';

  const s = () => ST();
  const refresh = () => { try { save(); stRefresh(true); } catch {   } };

  function setup(story) {
    convs = Object.entries(story.threads).filter(([id, t]) => t.phone === 'main' && id !== 'bank').map(([id]) => id);
    for (const id of convs) STORY_CONVS[id] = story.threads[id].name;

    ST_CONV_ORDER.length = 0;
    ST_CONV_ORDER.push(...convs);
    for (const k of Object.keys(STORY_PAST)) delete STORY_PAST[k];
    Object.assign(STORY_PAST, window.S3_PAST || {});
    const st = s();
    st.startDate = '2030-12-24';
    for (const id of convs) { st.log[id] = st.log[id] || []; st.read[id] = st.read[id] || 0; st.banners[id] = st.banners[id] || 0; }
    today = Math.max(0, ...convs.flatMap((id) => st.log[id].map((l) => Number(l.day) || 0)));
  }

  const dayOf = (text, d) => { const m = String(text || '').match(/(\d+)월\s*(\d+)일/); return m ? Math.round((new Date(2030, m[1] - 1, +m[2]) - new Date(2030, 11, 24)) / 864e5) : d; };

  function reset(past = {}, keep = false) {
    if (window.S3Bank) window.S3Bank.reset(past.bank || [], keep);
    const st = s();
    today = 0;
    for (const id of convs) {
      const old = (past[id] || []).map((l, i, all) => ({ who: l.f === 'me' ? 'me' : 'them', text: l.t, day: dayOf(l.date, 0), time: l.at, showAt: l.showAt || Date.now() - 1e9 + (dayOf(l.date, 0) * 1e5) + i, ...(l.img ? { img: l.img } : {}) }));
      st.log[id] = old;
      st.read[id] = st.banners[id] = old.filter((l) => l.who === 'them').length;
    }
    for (const id of Object.keys(st.nodes)) if (id.startsWith(ASK)) delete st.nodes[id];
    if (!keep) try { for (const k of Object.keys(state.kkReact || {})) if (convs.some((id) => k.startsWith(id + '|'))) delete state.kkReact[k]; } catch {   }
    for (const id of Object.keys(STORY_NODES)) if (id.startsWith(ASK)) delete STORY_NODES[id];
    refresh();
  }

  function heal(past = {}) {
    const st = s(), lost = convs.filter((id) => (past[id] || []).length && !(st.log[id] || []).some((l) => Number(l.day) < 0));
    if (!lost.length) return '';
    if (convs.every((id) => !(st.log[id] || []).length)) return 'new';
    for (const id of lost) {
      const old = past[id].map((l, i) => ({ who: l.f === 'me' ? 'me' : 'them', text: l.t, day: dayOf(l.date, 0), time: l.at, showAt: Date.now() - 1e9 + (dayOf(l.date, 0) * 1e5) + i })).filter((l) => l.day < 0);
      const n = old.filter((l) => l.who === 'them').length;
      st.log[id] = [...old, ...st.log[id]]; st.read[id] = (st.read[id] || 0) + n; st.banners[id] = (st.banners[id] || 0) + n;
    }
    refresh();
    return 'filled';
  }

  const timeOf = (clock) => (String(clock || '').match(/오[전후]\s*\d{1,2}:\d{2}/) || [''])[0];

  function push(tid, msg, clock) {
    if (tid === 'bank' && window.S3Bank) { window.S3Bank.push(msg.t, clock); return true; }
    if (!convs.includes(tid)) return false;
    const st = s();
    const who = msg.f === 'me' ? 'me' : 'them';
    const text = msg.f === 'sys' ? `(${msg.t})` : msg.t;
    lastTime = msg.at || timeOf(clock) || lastTime;
    today = dayOf(clock, today);
    st.log[tid].push({ who, text, day: today, time: lastTime, showAt: Date.now(), ...(msg.img ? { img: msg.img } : {}) });
    if (who === 'me') st.read[tid] = st.log[tid].filter((l) => l.who === 'them').length;
    refresh();
    return true;
  }

  const choicesOf = (options) => options.map((o) => ({ t: o.silent ? o.text : o.say || o.text, ...(o.say && o.say !== o.text ? { label: o.text } : {}), r: [], fx: {}, s3silent: !!o.silent, s3img: o.img || '' }));

  function update(tid, options) {
    const id = Object.keys(pending).find((k) => k.startsWith(ASK + tid + ':'));
    if (!id || !STORY_NODES[id]) return;
    STORY_NODES[id].choices = choicesOf(options);
    refresh();
  }

  function ask(tid, options, clock) {
    const st = s();
    lastTime = timeOf(clock) || lastTime;
    today = dayOf(clock, today);

    for (const [id, n] of Object.entries(st.nodes)) {
      if (id.startsWith(ASK + tid + ':') && !n.answeredAt) n.answeredAt = Date.now();
    }
    const id = ASK + tid + ':' + Date.now();

    STORY_NODES[id] = { conv: tid, lines: [], choices: choicesOf(options) };
    st.nodes[id] = { deliveredAt: Date.now() };
    refresh();

    const last = st.log[tid][st.log[tid].length - 1];
    try { if (last && last.who === 'them' && Date.now() - last.showAt > 4000 && typeof floodBanner === 'function' && !(current === 'chat' && person === tid)) floodBanner('kakao', STORY_CONVS[tid], last.text); } catch {   }
    return new Promise((resolve) => { pending[id] = resolve; });
  }

  try { stDayDate = (off) => new Date(2030, 11, 24 + (Number(off) || 0)); } catch {   }

  try { stTimeLabel = (l) => { clockNow(); const off = Number(l.day) || 0; if (off === today) return l.time; if (off === today - 1) return '어제'; const d = stDayDate(off); return `${d.getMonth() + 1}월 ${d.getDate()}일`; }; } catch {   }

  if (typeof lock === 'function') {
    const lock0 = lock;
    const paint = () => { const d = document.querySelector('.lockscreen .lock-date'); if (d && !s().startedAt && window.s3Now) d.textContent = window.s3Now().toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' }); };
    lock = function () { const r = lock0.apply(this, arguments); paint(); return r; };
    document.addEventListener('DOMContentLoaded', paint); paint();
  }

  const baseChoose = stChoose;
  stChoose = function (id, idx) {
    const r = baseChoose.apply(this, arguments);
    if (String(id).startsWith(ASK)) {

      const log = s().log[STORY_NODES[id]?.conv] || [];
      const mine = [...log].reverse().find((l) => l.who === 'me');
      const img = STORY_NODES[id]?.choices[Number(idx)]?.s3img;
      if (mine && img) mine.img = img;
      clockNow();
      if (mine && lastTime) { mine.time = lastTime; mine.day = today; refresh(); }
      if (pending[id]) { const f = pending[id]; delete pending[id]; f(Number(idx)); }
    }
    return r;
  };

  if (typeof extraActions === 'object' && extraActions) {
    const baseAct = extraActions['st-choose'];
    extraActions['st-choose'] = (id, el) => {
      const node = STORY_NODES[id], i = Number(el && el.dataset ? el.dataset.i : 0);
      const now3 = String(id).startsWith(ASK) && node && node.choices[i] && (node.choices[i].s3silent || node.choices[i].s3img);
      if (now3) {
        const inp = document.querySelector('#message-input');
        if (window.stStopTyping) window.stStopTyping();
        if (inp) inp.value = '';
        document.querySelectorAll('.st-choices .picked').forEach((b) => b.classList.remove('picked'));
      }
      if (String(id).startsWith(ASK) && node && node.choices[i] && node.choices[i].s3silent) {
        const st = s();
        if (st.nodes[id]) { st.nodes[id].answeredAt = Date.now(); st.nodes[id].choice = i; }
        st.read[node.conv] = (st.log[node.conv] || []).filter((l) => l.who === 'them').length;
        refresh();
        if (pending[id]) { const f = pending[id]; delete pending[id]; f(i); }
        return;
      }
      if (String(id).startsWith(ASK) && node && node.choices[i] && node.choices[i].s3img) return stChoose(id, i);
      return baseAct ? baseAct(id, el) : stChoose(id, i);
    };
  }

  if (typeof chat === 'function') {
    const chat0 = chat;
    chat = function () {
      const r = chat0.apply(this, arguments);
      try {
        document.querySelectorAll('.st-choices [data-a="st-choose"]').forEach((b) => {
          const c = STORY_NODES[b.dataset.id]?.choices[Number(b.dataset.i)];
          if (c && c.label) b.textContent = c.label;
        });
      } catch {   }
      return r;
    };
  }

  function react(tid, emo = '❤️') {
    const st = s(), log = st.log[tid] || [];
    let at = -1;
    for (let i = log.length - 1; i >= 0; i--) if (log[i].who === 'me') { at = i; break; }
    if (at < 0) return false;
    const text = log[at].text, n = log.slice(0, at + 1).filter((l) => l.who === 'me' && l.text === text).length;
    try { (state.kkReact || (state.kkReact = {}))[`${tid}|me|${text}|${n}`] = emo; } catch { return false; }
    refresh();
    return true;
  }

  function ring(from, lines) {
    STORY_CALLS.s3ring = { from, lines, choices: [] };
    if (!ST().startedAt) ST().startedAt = Date.now();

    ST().ringing = { id: 's3ring', at: Date.now() }; save(); stCallScreen();
    const t0 = Date.now();
    return new Promise((done) => { const i = setInterval(() => { const r = ST().ringing; if (r?.id === 's3ring' && ((!r.answered && Date.now() - t0 > 30000) || (r.answered && Date.now() - r.answered > 9000))) stEndCall(!r.answered); if (ST().ringing?.id !== 's3ring') { clearInterval(i); done(); } }, 300); });
  }
  if (ST().ringing?.id === 's3ring') { ST().ringing = null; save(); }

  function remind(tid) {
    const last = [...(s().log[tid] || [])].reverse().find((l) => l.who === 'them');
    try { if (last && !(current === 'chat' && person === tid) && deviceUnlocked) floodBanner('kakao', STORY_CONVS[tid], last.text); } catch {   }
  }

  window.S3Main = { setup, reset, heal, push, ask, update, react, ring, remind, owns: (tid) => convs.includes(tid) || tid === 'bank' };

  setup({ threads: {
    jh: { name: '정환', phone: 'main' }, sb: { name: '수빈', phone: 'main' },
    mom: { name: '엄마', phone: 'main' }, yj: { name: '영재', phone: 'main' },
  } });
})();

(() => {
  'use strict';
  const up = new WeakSet();
  document.addEventListener('scroll', (e) => { const s = e.target; if (s.id === 'chat-scroll') up[s.scrollHeight - s.scrollTop - s.clientHeight > 60 ? 'add' : 'delete'](s); }, { capture: true, passive: true });
  const keep = () => { const s = document.getElementById('chat-scroll'); if (s && !up.has(s)) s.scrollTop = s.scrollHeight; };
  addEventListener('resize', () => { keep(); requestAnimationFrame(keep); });
})();

if (typeof extraActions !== 'undefined') extraActions['chat-menu'] = () => {
  const name = esc(STORY_CONVS[person] || people[person]?.name || '');
  sheet(`<h2>${name}</h2>${B('profile', avatar(person, 'sm') + name, `class="row" data-id="${esc(person)}"`)}${B('kakao-files', icon('image') + '대사 48', 'class="row"')}${B('dismiss', '닫기', 'class="cancel"')}`);
};
