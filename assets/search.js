/* Search through the text of every note. The notes are read from the site the first time somebody searches,
   the current course first, and results appear while the rest is still loading. */
window.noteSearch = ({ input, out, root = '', first = '', busy = () => {} }) => {
  const { el, inline } = window.reader;
  const notes = (window.CATALOG?.courses ?? []).flatMap((course) => course.notes.map((note) => ({ course, note, page: `${course.id}/${note.file}`, cards: null })))
    .sort((a, b) => (b.course.id === first) - (a.course.id === first));
  const lower = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  const tex = (s) => s.replace(/\\(?:text|mathrm|mathbf|operatorname|vec|hat|bar)\{([^{}]*)\}/g, '$1').replace(/\\[a-zA-Z]+/g, ' ').replace(/[\\{}]/g, '');
  /** What a line says, without its markup: S_N2 is found as SN2, {H2O} as H2O. */
  const plain = (s) => s.replace(/\\[([](.*?)\\[)\]]/g, (_, t) => tex(t)).replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<-?=?>/g, '↔').replace(/->/g, '→').replace(/\*\*?|[`{}]/g, '').replace(/[_^](?=\S)/g, '').replace(/\s+/g, ' ').trim();

  /** Cuts a note into lines, each with the card it stands in. Sections and cards are counted the way note.js counts them. */
  function cut(source) {
    const found = [];
    let sec = 0, card = 0, section = '', name = '', dashes = 0, drawing = false;
    const add = (text, head = 0) => { const p = plain(text); if (p) found.push({ id: card ? `s${sec}-c${card}` : sec ? `s${sec}` : '', section, name, text: p, low: lower(p), head }); };
    for (const raw of source.split(/\r?\n/)) {
      const line = raw.trim();
      if (dashes < 2) { if (line === '---') dashes++; continue; }
      if (line.startsWith('<svg')) drawing = true;
      if (drawing) { if (!line) drawing = false; continue; }
      const [, mark, rest = ''] = /^(#{1,3}|===|\?|:|!\w+)(?:\s+(.*))?$/.exec(line) ?? [];
      const title = plain(rest.split(' | ')[0]);
      if (mark === '#') { sec++; card = 0; section = title; name = ''; add(rest.split(' | ')[0], 2); }
      else if (mark === '##') { if (sec) card++; name = title.replace(/^\[\w+\]\s*/, ''); add(name, 1); }
      else if (mark === '!draw' || mark === '===' || /^\|?\s*:?-{3}/.test(line)) continue;
      else if (line.startsWith('|')) add(line.replace(/^\||\|$/g, '').replace(/\\\|/g, '¦').split('|').map((c) => c.trim().replace(/^# /, '')).join('   '));
      else add(mark ? rest.split(' | ')[0] : line.replace(/^(- |\d+\. )/, '').replace(' :: ', ': '));
    }
    const cards = new Map();
    for (const line of found) { if (!cards.has(line.id)) cards.set(line.id, []); cards.get(line.id).push(line); }
    return [...cards.values()].map((lines) => ({ lines, low: lower(`${lines[0].section} `) + lines.map((l) => l.low).join(' ') }));
  }

  let started = false, loaded = 0, timer = 0, all = false;
  const text = (url) => fetch(url).then((r) => (r.ok ? r.text() : ''));
  async function read(item) {
    try {
      const base = `${root}courses/${item.course.id}/`, page = await text(base + item.note.file);
      const [, parts = '', own = ''] = /<script type="text\/note"(?: data-parts="([^"]*)")?[^>]*>([\s\S]*?)<\/script>/.exec(page) ?? [];
      const files = await Promise.all(parts.split(/\s+/).filter(Boolean).map((name) => text(base + name)));
      item.cards = cut([own, ...files].join('\n'));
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
    for (let i = 0; i < 6; i++) next();
  }

  /** The part of a line around the first hit, with every hit marked. */
  function snippet({ text: t, low }, words) {
    const found = words.map((w) => low.indexOf(w)).filter((k) => k >= 0), at = low.length === t.length && found.length ? Math.min(...found) : 0;
    const from = at > 70 ? t.indexOf(' ', at - 60) + 1 : 0, piece = t.slice(from, from + 190), node = el('span', { className: 'bit' }, from ? '… ' : '');
    const hits = new RegExp(words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'gi');
    let last = 0;
    for (const m of piece.matchAll(hits)) { node.append(piece.slice(last, m.index), el('mark', {}, m[0])); last = m.index + m[0].length; }
    node.append(piece.slice(last), from + 190 < t.length ? ' …' : '');
    return node;
  }

  function show() {
    const words = lower(input.value).split(/\s+/).filter(Boolean), mine = window.reader.mine;
    busy(words.length > 0);
    if (!words.length) { out.replaceChildren(); return; }
    start();
    const groups = [];
    for (const item of notes) {
      const name = mine.titles[`title:${item.page}`] ?? item.note.title;
      const about = lower([plain(name), item.note.title, item.note.covers, ...(item.note.topics ?? []), item.course.name, item.course.code].join(' '));
      const inTitle = words.every((w) => lower(`${plain(name)} ${item.note.title}`).includes(w)), inAbout = words.every((w) => about.includes(w));
      // a card counts if it has every word somewhere, and it is shown by the line that has most of them
      const best = (item.cards ?? []).filter((card) => words.every((w) => card.low.includes(w))).map((card) => card.lines
        .map((line) => { const own = words.filter((w) => line.low.includes(w)).length; return { line, score: own * 30 + (own && line.head * 20) + (line.low.includes(words.join(' ')) ? 25 : 0) - Math.min(line.text.length / 100, 5) }; })
        .reduce((a, b) => (b.score > a.score ? b : a))).sort((a, b) => b.score - a.score);
      if (best.length || inAbout) groups.push({ item, name, best, score: (inTitle ? 1000 : 0) + (inAbout ? 200 : 0) + (best[0]?.score ?? 0) + Math.min(best.length, 20) });
    }
    groups.sort((a, b) => b.score - a.score);
    const total = groups.reduce((n, g) => n + g.best.length, 0), few = all ? Infinity : 3;
    out.replaceChildren(
      el('p', { className: 'found-count', role: 'status' }, `${total} ${total === 1 ? 'place' : 'places'} in ${groups.length} ${groups.length === 1 ? 'note' : 'notes'}`, loaded < notes.length ? `. Still reading: ${loaded} of ${notes.length} notes` : ''),
      ...groups.slice(0, all ? 60 : 10).map(({ item, name, best }) => el('section', { className: 'hit-note' },
        el('a', { className: 'hit-title', href: `${root}courses/${item.page}` }, el('b', { innerHTML: inline(name) }), el('span', {}, mine.titles[`name:${item.course.id}`] ?? item.course.name)),
        el('ul', {}, ...best.slice(0, few).map(({ line }) => el('li', {}, el('a', { className: 'hit', href: `${root}courses/${item.page}#${line.id}`, onclick: () => { try { sessionStorage.setItem('notes-find', input.value); } catch { /* the card still opens */ } } },
          el('span', { className: 'where' }, line.name && line.name !== line.text ? `${line.section}, ${line.name}` : line.section), snippet(line, words)))),
        best.length > few ? el('li', {}, el('span', { className: 'more' }, `and ${best.length - few} more`)) : ''))),
      !all && (groups.length > 10 || groups.some((g) => g.best.length > few)) ? el('button', { type: 'button', className: 'plain', onclick: () => { all = true; show(); } }, 'Show every place') : '',
      !groups.length && loaded === notes.length ? el('p', {}, 'Nothing found. Try fewer or shorter words: a card has to contain all of them.') : '');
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
