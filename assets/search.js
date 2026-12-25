/* Search through the text of every note. The notes are read from the site the first time somebody searches,
   the current course first, and results appear while the rest is still loading. */
window.noteSearch = ({ input, out, root = '', first = '', busy = () => {} }) => {
  const { el, inline } = window.reader;
  const notes = (window.CATALOG?.courses ?? []).flatMap((course) => course.notes.map((note) => ({ course, note, page: `${course.id}/${note.file}`, cards: null })))
    .sort((a, b) => (b.course.id === first) - (a.course.id === first));
  /** Letters as they are compared: small, without accents and apostrophes, one kind of epsilon and dash. (Of a Σ at the end of a word toLowerCase would make a ς.) */
  const lower = (s) => s.replace(/Σ/g, 'σ').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f'’‘`´]/g, '').replace(/[–—−]/g, '-');
  /** The same letter by letter: `map` leads back to the original. */
  const fold = (s) => {
    let low = '';
    const map = [];
    for (let i = 0; i < s.length; i++) for (const c of lower(s[i])) { low += c; map.push(i); }
    return { low, map };
  };
  const SIGNS = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', eta: 'η', theta: 'θ', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω', Gamma: 'Γ', Delta: 'Δ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω', nabla: '∇', partial: '∂', int: '∫', oint: '∮', sum: 'Σ', cdot: '·', times: '×', infty: '∞', approx: '≈', pm: '±', to: '→', le: '≤', ge: '≥', hbar: 'ħ', ell: 'ℓ' };
  const tex = (s) => s.replace(/\\(?:text|mathrm|mathbf|operatorname|vec|hat|bar)\{([^{}]*)\}/g, '$1').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2').replace(/\\([a-zA-Z]+) ?/g, (_, name) => SIGNS[name] ?? ' ').replace(/[\\{}]/g, '');
  /** What a line says, without its markup: S_N2 is found as SN2, {H2O} as H2O. */
  const plain = (s) => s.replace(/\\[([](.*?)\\[)\]]/g, (_, t) => tex(t)).replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<-?=?>/g, '↔').replace(/->/g, '→').replace(/\*\*?|[`{}]/g, '').replace(/[_^](?=\S)/g, '').replace(/\s+/g, ' ').trim();

  /** Cuts a note into lines, each with the card it stands in. Sections and cards are counted the way note.js counts them.
      `said`: its Chinese. Then a line shows that, and is found by the words of both languages. */
  function cut(source, said) {
    const found = [], tr = (s) => (said ? said.get(s) ?? sayTitle(s) : s);
    let sec = 0, card = 0, section = '', name = '', dashes = 0, markup = false;
    /** `join` puts the texts of a line together, such as the cells of a table. */
    const add = (texts, head = 0, join = '') => {
      const english = plain(texts.join(join)), p = said ? plain(texts.map(tr).join(join)) : english;
      if (p) found.push({ id: card ? `s${sec}-c${card}` : sec ? `s${sec}` : '', section, name, text: p, low: lower(p === english ? p : `${p} ${english}`), head });
    };
    for (const raw of said?.size ? window.bilingual.lines(source) : source.split(/\r?\n/)) {
      const line = raw.trim();
      if (dashes < 2) { if (line === '---') dashes++; continue; }
      markup = line !== '' && (markup || line.startsWith('<')); // a drawing or a program runs to the next empty line
      if (markup) continue;
      const [, mark, rest = ''] = /^(#{1,3}|===|\?|:|!\w+)(?:\s+(.*))?$/.exec(line) ?? [];
      const title = rest.split(' | ')[0].trim();
      if (mark === '#') { sec++; card = 0; section = plain(tr(title)); name = ''; add([title], 2); }
      else if (mark === '##') { if (sec) card++; const called = title.replace(/^\[\w+\]\s*/, ''); name = plain(tr(called)); add([called], 1); }
      else if (mark === '!draw' || mark === '===' || /^\|?\s*:?-{3}/.test(line)) continue;
      else if (line.startsWith('|')) add(line.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/^# /, '').replace(/\\\|/g, '|')), 0, '   ');
      else if (!mark && / :: /.test(line)) { const k = line.indexOf(' :: '); add([line.slice(0, k).trim(), line.slice(k + 4).trim()], 0, ': '); }
      else if (mark === '###') add(title.replace(/ \(wide\)$/, '').split(/(?<=^[^:]+): +/), 0, ': '); // "Worked example" and its title
      else add([mark ? (mark === '?' ? title : rest) : line.replace(/^(- |\d+\. )/, '')]);
    }
    const cards = new Map();
    for (const line of found) { if (!cards.has(line.id)) cards.set(line.id, []); cards.get(line.id).push(line); }
    return [...cards.values()].map((lines) => ({ lines, low: lower(`${lines[0].section} `) + lines.map((l) => l.low).join(' ') }));
  }

  let started = false, loaded = 0, timer = 0, all = false;
  const text = (url) => fetch(url).then((r) => (r.ok ? r.text() : ''));
  async function read(item) {
    try {
      const base = `${root}courses/${item.course.id}/`, said = window.bilingual?.of(item.page), page = await text(base + item.note.file);
      const [, parts = '', own = ''] = /<script type="text\/note"(?: data-parts="([^"]*)")?[^>]*>([\s\S]*?)<\/script>/.exec(page) ?? [];
      const files = await Promise.all(parts.split(/\s+/).filter(Boolean).map((name) => text(base + name)));
      item.cards = cut([own, ...files].join('\n'), await said);
    } catch { item.cards = []; }
    loaded++;
    clearTimeout(timer);
    timer = setTimeout(show, loaded === notes.length ? 0 : 200);
  }
  function start() {
    if (started) return;
    started = true;
    const queue = [...notes];
    const next = async () => { for (let item; (item = queue.shift());) await read(item); };
    for (let i = 0; i < 12; i++) next();
  }

  /** The part of a line around the first hit, with every hit marked. */
  function snippet({ text: t }, words) {
    const { low, map } = fold(t), hits = [];
    for (const w of words) for (let k = low.indexOf(w); k >= 0; k = low.indexOf(w, k + w.length)) hits.push([map[k], map[k + w.length - 1] + 1]);
    hits.sort((a, b) => a[0] - b[0]);
    const at = hits[0]?.[0] ?? 0, gap = t.indexOf(' ', at - 60), from = at > 70 ? (gap >= 0 && gap < at ? gap + 1 : at - 40) : 0, end = Math.min(t.length, from + 190), node = el('span', { className: 'bit' }, from ? '… ' : '');
    let last = from;
    for (const [x, y] of hits) { if (x < last || y > end) continue; node.append(t.slice(last, x), el('mark', {}, t.slice(x, y))); last = y; }
    node.append(t.slice(last, end), end < t.length ? ' …' : '');
    return node;
  }

  // ---------- when nothing has every word: a word spelled almost like it, then the cards that have most of the words ----------
  const SMALL = new Set(['vs', 'vs.', 'versus', 'and', 'or', 'the', 'of', 'a', 'an', 'in', 'on', 'to', 'is', 'for', 'with', 'what', 'how', '和', '与', '的']);
  let vocabulary = null;
  const near = (a, b, most) => { // the number of letters to change, if it is at most `most`
    if (Math.abs(a.length - b.length) > most) return 99;
    let row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
      if (Math.min(...next) > most) return 99;
      row = next;
    }
    return row.at(-1);
  };
  function respell(words) {
    if (!vocabulary) { vocabulary = new Map(); for (const { cards } of notes) for (const { low } of cards ?? []) for (const w of low.match(/[a-z]{4,}/g) ?? []) vocabulary.set(w, (vocabulary.get(w) ?? 0) + 1); }
    return words.map((w) => {
      if (!/^[a-z]{5,}$/.test(w) || [...vocabulary.keys()].some((v) => v.includes(w))) return w;
      let best = w, top = [w.length > 7 ? 3 : 2, Infinity];
      for (const [v, n] of vocabulary) { const d = near(w, v, top[0] === 3 ? 2 : Math.min(top[0], 2)); if (d < top[0] || (d === top[0] && n > top[1])) { best = v; top = [d, n]; } }
      return best;
    });
  }

  /** The notes and cards that have at least `least` of the words. */
  function gather(words, least) {
    const mine = window.reader.mine, groups = [], count = (text) => words.filter((w) => text.includes(w)).length;
    for (const item of notes) {
      const name = mine.titles[`title:${item.page}`] ?? sayTitle(item.note.title);
      const about = lower([plain(name), plain(item.note.title), plain(item.note.covers), ...(item.note.topics ?? []), item.course.name, item.course.english, item.course.code].join(' '));
      const inTitle = count(lower(`${plain(name)} ${item.note.title}`)) >= least, inAbout = count(about) >= least;
      // a card counts if it has enough of the words somewhere, and it is shown by the line that has most of them
      const best = (item.cards ?? []).map((card) => ({ card, all: count(card.low) })).filter(({ all }) => all >= least).map(({ card, all }) => card.lines
        .map((line) => { const own = count(line.low); return { line, score: all * 40 + own * 30 + (own && line.head * 20) + (line.low.includes(words.join(' ')) ? 25 : 0) - Math.min(line.text.length / 100, 5) }; })
        .reduce((a, b) => (b.score > a.score ? b : a))).sort((a, b) => b.score - a.score);
      if (best.length || inAbout) groups.push({ item, name, best, score: (inTitle ? 1000 : 0) + (inAbout ? 200 : 0) + (best[0]?.score ?? 0) + Math.min(best.length, 20) });
    }
    return groups;
  }

  function show() {
    const typed = lower(input.value).split(/[\s,;?!]+/).filter(Boolean), big = typed.filter((w) => !SMALL.has(w)), mine = window.reader.mine;
    let words = big.length ? big : typed, hint = '';
    busy(words.length > 0);
    if (!words.length) { out.replaceChildren(); return; }
    start();
    let groups = gather(words, words.length);
    if (!groups.length && loaded === notes.length) {
      const other = respell(words);
      if (other.join() !== words.join() && (groups = gather(other, other.length)).length) { words = other; hint = say('Nothing has “{typed}”. Showing “{other}” instead.', { typed: input.value.trim(), other: words.join(' ') }); }
      if (!groups.length && words.length > 1 && (groups = gather(words, Math.ceil(words.length / 2))).length) hint = say('No card has all of these words. These have some of them.');
    }
    groups.sort((a, b) => b.score - a.score);
    const total = groups.reduce((n, g) => n + g.best.length, 0), few = all ? Infinity : 3;
    out.replaceChildren(
      el('p', { className: 'found-count', role: 'status' }, hint && hint + say(' '), total ? say('{places} in {notes}', { places: plural(total, 'place'), notes: plural(groups.length, 'note') }) : groups.length ? say('{notes} about this', { notes: plural(groups.length, 'note') }) : '', loaded < notes.length ? say('. Still reading: {n} of {all} notes', { n: loaded, all: notes.length }).replace(hint || groups.length ? '' : /^[.。]\s*/, '') : ''),
      ...groups.slice(0, all ? 60 : 10).map(({ item, name, best }) => el('section', { className: 'hit-note' },
        el('a', { className: 'hit-title', href: `${root}courses/${item.page}` }, el('b', { innerHTML: inline(name) }), el('span', {}, mine.titles[`name:${item.course.id}`] ?? item.course.name)),
        el('ul', {}, best.length ? '' : el('li', {}, el('span', { className: 'more' }, say('Found in the title or topics of this note.'))), ...best.slice(0, few).map(({ line }) => el('li', {}, el('a', { className: 'hit', href: `${root}courses/${item.page}#${line.id}`, onclick: () => { try { sessionStorage.setItem('notes-find', input.value); } catch { /* the card still opens */ } } },
          el('span', { className: 'where' }, [line.section, line.name !== line.text && line.name].filter(Boolean).map((words) => sayTitle(words)).join(say(', ')) || say('At the start')), snippet(line, words)))),
        best.length > few ? el('li', {}, el('span', { className: 'more' }, say('and {n} more', { n: best.length - few }))) : ''))),
      !all && (groups.length > 10 || groups.some((g) => g.best.length > few)) ? el('button', { type: 'button', className: 'plain', onclick: () => { all = true; show(); } }, say('Show every place')) : '',
      !groups.length && loaded === notes.length ? el('p', {}, say('Nothing found, not even with a similar spelling. Try one shorter word, or its name in the other language.')) : '');
  }
  input.addEventListener('focus', start);
  input.addEventListener('input', () => { all = false; clearTimeout(timer); timer = setTimeout(show, 90); });
  // the arrow keys walk through the results
  const walk = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const stops = [input, ...out.querySelectorAll('a')], at = stops.indexOf(document.activeElement);
    if (at < 0 || !stops[at + (e.key === 'ArrowDown' ? 1 : -1)]) return;
    e.preventDefault();
    stops[at + (e.key === 'ArrowDown' ? 1 : -1)].focus();
  };
  input.addEventListener('keydown', (e) => { walk(e); if (e.key === 'Enter') out.querySelector('.hit, .hit-title')?.click(); });
  out.addEventListener('keydown', walk);
  if (input.value) show();
  return { show };
};
