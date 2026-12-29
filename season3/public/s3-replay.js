

(() => {
  'use strict';
  if (typeof extraActions === 'undefined') return;
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const list = (x) => [].concat(x ?? []);
  const kept = () => { try { return JSON.parse(localStorage.getItem('s3.meta')) || {}; } catch { return {}; } };

  extraActions['gaiden-replay'] = () => {
    const g = window.S3_STORY?.gaiden;
    if (!g || !window.S3Script) return;
    const meta = kept(), run = meta.lastRun || {}, flags = run.flags || [], clues = run.clues || [], picks = meta.gaiden || [];
    const q = { v: { ...window.S3_STORY.vars, ...run.vars }, flag: (f) => flags.includes(f), has: (c) => clues.includes(c), count: (l) => l.filter((c) => clues.includes(c)).length, seen: (h) => (meta.hidden || []).includes(h), app: () => false, meta };
    const F = (t) => S3Script.fill(t, typeof state !== 'undefined' ? state.name : '');
    const cut = typeof I18N === 'undefined' || I18N.locale === 'ko';
    const them = (t) => `<p class="sms2-bubble">${esc(F(t))}</p>`, me = (t) => `<p class="sms2-bubble mine">${esc(F(t))}</p>`;
    const chosen = new Map();

    const scene = (beats, asks, at = { who: '' }) => list(beats).map((b) => {
      const room = (id, name, how) => { if (at.who === id) return ''; at.who = id; return `<p class="sms2-time gr-who"><b>${esc(F(name))}</b> <span>${esc(how)}</span></p>`; };
      const th = (tid) => room(tid, g.threads[tid].name, g.threads[tid].app);
      const answer = (key, opts, say) => {
        opts = opts.filter((o) => !o.if || o.if(q));
        if (!opts.length) return '';
        if (!chosen.has(key)) chosen.set(key, Math.max(0, opts.findIndex((o) => picks.includes(o.text))));
        const i = chosen.get(key) % opts.length, o = opts[i], n = asks.push([key, opts.length]) - 1;
        return (o.silent ? '' : say(o).map(me).join('')) + (opts.length > 1 ? `<button class="gr-other" data-n="${n}">다른 답 보기</button>` : '') + list(o.reply).map(them).join('') + scene(o.then, asks, at);
      };
      if (b.when) return scene(b.when(q) ? b.then : b.else, asks, at);
      if (b.msg) return th(b.msg) + list(b.lines).map(them).join('');
      if (b.me) return th(b.me) + list(b.lines).map(me).join('');
      if (b.ask) return th(b.ask) + answer(b, b.options, (o) => list(o.say || o.text));
      if (b.talk) return room('talk:' + b.talk, b.talk, '대사 7729') + list(b.lines).map(them).join('') + (b.options ? answer(b, b.options, (o) => (o.cut && cut ? o.cut : [o.text])) : '');
      return '';
    }).join('');

    const past = S3Script.parseLog(g.past, q).map((x) => (x.f === 'sys' ? `<p class="sms2-time"><b>${esc(x.date)}</b> <span>${esc(x.at)}</span></p>` : x.f === 'me' ? me(x.t) : them(x.t))).join('');
    const head = (title, pov, clock) => `<h3><b>${esc(title)}</b><span>${esc(g.pov[pov])}의 폰</span>${clock ? `<span>${esc(clock)}</span>` : ''}</h3>`;

    document.querySelector('.gr-page')?.remove();
    const el = document.createElement('div');
    el.className = 'ec-page gr-page';
    el.innerHTML = `<header><button class="ec-close">닫기</button><h2>${esc(g.title)}</h2><span></span></header><div class="gr-log"><section>${head('대사 7730', 'dh')}${past}</section>${g.chapters.map((c) => `<section data-c="${esc(c.id)}"></section>`).join('')}</div>`;
    const draw = (c) => {
      const box = el.querySelector(`[data-c="${c.id}"]`), asks = [];
      box.innerHTML = head(c.title, c.pov, c.clock) + scene(c.beats, asks);
      box.querySelectorAll('.gr-other').forEach((b) => (b.onclick = () => { const [key, n] = asks[+b.dataset.n]; chosen.set(key, (chosen.get(key) + 1) % n); draw(c); }));
    };
    g.chapters.forEach(draw);
    el.querySelector('.ec-close').onclick = () => el.remove();
    document.querySelector('.glass').append(el);
  };
})();
