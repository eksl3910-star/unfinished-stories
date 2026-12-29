

(() => {
  const G = typeof window !== 'undefined' ? window : globalThis;

  function compile(list, ctx) {
    const out = [];
    for (const b of list || []) {
      if (b == null) continue;
      if (b.when) {
        const id = ++ctx.n, E = `~e${id}`, W = `~w${id}`;
        out.push({ if: (q) => !b.when(q), goto: E });
        out.push(...compile(b.then, ctx));
        if (b.else) out.push({ goto: W });
        out.push({ label: E });
        if (b.else) { out.push(...compile(b.else, ctx)); out.push({ label: W }); }
        continue;
      }
      if ((b.msg || b.me) && Array.isArray(b.lines)) {
        const k = b.msg ? 'msg' : 'me';
        b.lines.forEach((t, i) => {
          if (typeof t !== 'string') return out.push(...compile([t], ctx));
          out.push({ [k]: b[k], text: t, ...(b.from ? { from: b.from } : {}), ...(i === 0 && b.fx ? { fx: b.fx } : {}) });
        });
        continue;
      }
      if (b.narr && b.bg) ctx.bg = b.bg;
      if (b.talk) {
        // 마주 앉아 하는 대화 → 한 줄씩 say, 고르는 자리는 pick(마지막 말을 같이 보여 준다)
        if (b.bg) ctx.bg = b.bg;
        const bg = ctx.bg, who = b.talk, lines = b.lines || [];
        const say = (t, fx) => ({ say: { who, text: t, bg }, ...(fx ? { fx } : {}) });
        const talkLines = b.options ? lines.slice(0, -1) : lines;
        talkLines.forEach((t, i) => out.push(say(t, i === 0 ? b.fx : null)));
        if (!b.options) continue;
        const id = ++ctx.n, END = `~a${id}x`, blocks = [];
        const options = b.options.map((o, i) => {
          const { reply, then, ...rest } = o;
          if (!(reply && reply.length) && !(then && then.length)) return { ...rest, goto: o.goto || END };
          const L = `~a${id}o${i}`;
          blocks.push({ label: L });
          for (const r of reply || []) blocks.push(...(typeof r === 'string' ? [say(r)] : compile([r], ctx)));
          blocks.push(...compile(then, ctx), { goto: o.goto || END });
          ctx.bg = bg; // 갈래 안에서 배경이 바뀌어도 다음 갈래는 원래 자리에서
          return { ...rest, goto: L };
        });
        out.push({ pick: { who, text: lines.length ? lines.at(-1) : null, bg, options } });
        out.push(...blocks, { label: END });
        continue;
      }
      if (b.ask || b.tool) {
        const id = ++ctx.n, END = `~a${id}x`, tid = b.ask;
        const src = b.ask ? b.options : b.tool.options;
        const blocks = [];
        const opts = src.map((o, i) => {
          const says = Array.isArray(o.say) ? o.say : null;
          const extra = (says && says.length > 1) || (o.reply && o.reply.length) || (o.then && o.then.length);
          const { reply, then, ...rest } = o;
          const c = { ...rest };
          if (says) c.say = says[0];
          if (!extra) { c.goto = o.goto || END; return c; }
          const L = `~a${id}o${i}`;
          c.goto = L;
          const blk = [{ label: L }];
          if (says) for (const t of says.slice(1)) blk.push({ me: tid, text: t });
          for (const r of reply || []) {
            if (typeof r === 'string') blk.push({ msg: tid, text: r });
            else blk.push(...compile([r], ctx));
          }
          blk.push(...compile(then, ctx));
          blk.push({ goto: o.goto || END });
          blocks.push(...blk);
          return c;
        });
        out.push(b.ask ? { ...b, options: opts } : { ...b, tool: { ...b.tool, options: opts } });
        out.push(...blocks);
        out.push({ label: END });
        continue;
      }
      out.push(b);
    }
    return out;
  }

  /** 말(say) 바로 뒤에 말 없이 고르는 자리(pick)가 오면 하나로 합친다 — 같은 말이 두 번 뜨지 않게.
      같은 사람이 이어서 한 말은 prev 로 넘겨 화면 위쪽에 남겨 둔다(마지막 두 줄까지) */
  function merge(list) {
    const out = [];
    for (const b of list) {
      const prev = out[out.length - 1];
      const said = (k) => prev && prev.say && prev.say.who === b[k].who;
      const before = () => [...(prev.say.prev || []), prev.say.text].slice(-2);
      if (b.pick && b.pick.text == null && said('pick') && !prev.fx) {
        out.pop();
        out.push({ ...b, pick: { ...b.pick, text: prev.say.text, prev: prev.say.prev } });
      } else if (b.pick && said('pick')) out.push({ ...b, pick: { ...b.pick, prev: before() } });
      else if (b.say && said('say')) out.push({ ...b, say: { ...b.say, prev: before() } });
      else out.push(b);
    }
    return out;
  }

  /** 이야기 전체를 엔진이 도는 모양으로(원본은 그대로 둔다) */
  function prepare(story) {
    if (story.__prepared) return story.__prepared;
    const ctx = { n: 0 };
    const p = {
      ...story,
      chapters: story.chapters.map((ch) => { ctx.bg = null; return { ...ch, beats: merge(compile(ch.beats, ctx)) }; }),
      endings: story.endings.map((e) => { ctx.bg = null; return { ...e, last: merge(compile(e.last || [], ctx)) }; }),
      ...(story.gaiden ? { gaiden: { ...story.gaiden, chapters: story.gaiden.chapters.map((ch) => { ctx.bg = null; return { ...ch, beats: merge(compile(ch.beats, ctx)) }; }) } } : {}),
    };
    Object.defineProperty(story, '__prepared', { value: p, enumerable: false });
    return p;
  }

  // 받침이 있으면 '아', 없으면 '야' (한글이 아니면 그냥 이름)
  const callName = (n) => {
    const c = n.charCodeAt(n.length - 1);
    if (c < 0xac00 || c > 0xd7a3) return n;
    return n + ((c - 0xac00) % 28 ? '아' : '야');
  };
  // 이름을 말할 때: 지민이 / 유나
  const sayName = (n) => {
    const c = n.charCodeAt(n.length - 1);
    return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 ? n + '이' : n;
  };

   
  function parseLog(lines, q) {
    const out = [];
    let date = '', time = '';
    for (const x of lines || []) {
      if (typeof x !== 'string' && x.if && !x.if(q)) continue;
      const t = typeof x === 'string' ? x : x.t;
      if (t.startsWith('# ')) {
        const m = t.slice(2).match(/^(.*?)\s*(오[전후]\s*\d{1,2}:\d{2})?$/);
        date = m[1]; time = m[2] || '';
        out.push({ f: 'sys', t: date, date, at: time });
      } else out.push({ f: t.startsWith('> ') ? 'me' : 'them', t: t.slice(2), date, at: time });
    }
    return out;
  }
  function fill(text, name) {
    if (typeof text !== 'string') return text;
    const n = String(name || '').trim() || '너';
    return text.replace(/\{이름아\}/g, n === '너' ? '야' : callName(n)).replace(/\{이름이\}/g, sayName(n)).replace(/\{이름\}/g, n);
  }

  

  function walk(story, S, q, choose, act) {
    const erase = {}, clue = (c) => [{}, { fx: { clue: c } }];
    const asks = (b) => (b.ask ? b.options : b.tool ? b.tool.options : b.pick ? b.pick.options : b.flip ? [{ fx: b.flip.ok }, { fx: b.flip.fail }]
      : b.sendPhoto ? [{ fx: b.raw }, ...(erase[b.sendPhoto] || [])] : b.ipad ? [{}, { fx: b.ipad.unlockFx }, { fx: b.ipad.letterFx }]
      : b.flash ? [{}, { fx: b.flash.fx }] : b.peek ? clue(b.peek.clue) : b.music ? clue(b.music.clue) : b.profile ? clue(b.profile.clue) : null);
    story.chapters.forEach((ch, c) => {
      S.ch = c; if (ch.clock) S.clock = ch.clock;
      for (S.i = 0; S.i < ch.beats.length;) {
        const b = ch.beats[S.i];
        if (b.ending) return;
        if (b.clock) S.clock = b.clock;
        let next = b.if ? b.if(q) && b.goto : b.goto;
        if (!b.if && !b.goto && !b.label) {
          if (b.photo) erase[b.photo.id] = (b.photo.erase || {}).options;
          const l = asks(b), o = l && choose(b, l);
          act(b, o);
          next = o && o.goto;
        }
        S.i = next ? ch.beats.findIndex((x) => x.label === next) : S.i + 1;
      }
    });
  }

  G.S3Script = { compile, prepare, fill, callName, parseLog, walk };
})();
