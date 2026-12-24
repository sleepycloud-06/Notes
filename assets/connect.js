/* What belongs to what. A point is a note, a section, a card, or something the reader added. Two points are connected because a note
   says so (points.js), because the connection was written down for the map (links.js), or because the reader made it.
   The map uses all of it. A note shows what its cards have to do with other courses, and what the reader connected; it needs only
   links.js, and loads points.js when the reader looks for the other end of a new connection. Until then `local` has the points of
   this one note, in the form of POINTS. */
window.connect = (root = '', local = {}) => {
  const { el, aria, button, inline, hash, change, toast, trim, both, watch } = window.reader;
  const courses = window.CATALOG?.courses ?? [];

  // ---------- points: the address of a note is its file, that of a section or card adds a number made from its titles ----------
  const address = (name) => { const [page, ...titles] = name.split(' | '); return titles.length ? `${page}~${hash(titles.join(' | '))}` : page; };
  const names = new Map(); // address → "page | section | card", as in links.js
  const spots = new Map(); // address → where it stands now: { page, s, c, exam }, once points.js is there
  const file = new Map(courses.flatMap((course) => course.notes.map((note) => [`${course.id}/${note.file}`, { course, note }])));
  const know = (name) => { const id = address(name); names.set(id, name); return id; };
  let all = null; // every connection that is not the reader's, by the addresses of its ends
  const pair = (a, b) => (a < b ? `${a} ${b}` : `${b} ${a}`);
  const read = () => {
    all = new Map();
    spots.clear();
    const add = (from, to, why, kind) => {
      if (from === to) return;
      const key = pair(from, to), old = all.get(key);
      if (!old) all.set(key, { key, ends: [from, to], why, kind });
      else if (!old.why || (why && kind === 'written')) Object.assign(old, { ends: [from, to], why, kind: old.kind === 'written' ? old.kind : kind });
    };
    for (const [page, sections] of Object.entries(window.POINTS ?? local)) {
      if (!file.has(page)) continue;
      spots.set(know(page), { page });
      sections.forEach(([title, exam, cards], s) => {
        spots.set(know(`${page} | ${title}`), { page, s: s + 1, exam });
        cards.forEach((card, c) => { if (card) spots.set(know(`${page} | ${title} | ${card}`), { page, s: s + 1, c: c + 1, exam }); });
      });
    }
    const said = new Set(); // where a connection leads to one card, a sentence that only names the whole note adds nothing
    for (const { from, to, why, zh } of window.LINKS ?? []) {
      const ends = [know(from), know(to)];
      if (window.POINTS && !ends.every((id) => spots.has(id))) continue;
      add(...ends, (window.CHINESE && zh) || why, 'written');
      for (const [a, b] of [[from, to], [to, from]]) b.split(' | ').forEach((_, i, parts) => i && said.add(pair(address(a), address(parts.slice(0, i).join(' | ')))));
    }
    const at = (page, s, c) => { const [title, exam, cards] = window.POINTS[page]?.[s - 1] ?? []; return exam ? null : !s ? page : title === undefined ? null : address([page, title, ...(cards[c - 1] ? [cards[c - 1]] : [])].join(' | ')); };
    for (const [page, list] of Object.entries(window.REFERENCES ?? {})) for (const [s, c, other, s2, c2, words = '', zh = ''] of list) {
      const from = at(page, s, c), to = file.has(other) && at(other, s2, c2);
      if (from && to && !said.has(pair(from, to))) add(from, to, (window.CHINESE && zh) || words, 'named');
    }
  };

  // ---------- the reader's own: mine.links is "address address" → { t: names of both ends, n: why, u: when }, mine.points is id → { t: title, n: note, u } ----------
  const mine = () => window.reader.mine;
  const isMine = (id) => id.startsWith('mine~');
  const nameOf = (id) => (isMine(id) ? mine().points[id.slice(5)]?.t : names.get(id)) ?? null;
  /** An end that is no longer there under its title, but one with nearly the same title is. */
  const found = new Map();
  const settle = (id, name) => {
    if (isMine(id) ? mine().points[id.slice(5)] : spots.has(id) || !(window.POINTS || pageOf(id) in local)) return id;
    if (!found.has(id)) {
      const [page, ...titles] = name.split(' | '), depth = titles.length;
      const near = !depth ? null : window.reader.likest(titles.join(' '), [...spots.keys()].filter((o) => spots.get(o).page === page && !!spots.get(o).c === depth > 1 && spots.get(o).s).map((o) => [o, names.get(o).split(' | ').slice(1).join(' ')]), 400);
      found.set(id, near ?? (spots.has(page) ? page : null));
    }
    return found.get(id);
  };
  /** All connections, with those of the reader: { key, ends, why, kind, own, n }. `own` is where the reader's words are kept. */
  const list = () => {
    if (!all) read();
    const joined = new Map(all);
    for (const [own, x] of Object.entries(mine().links)) {
      const ids = own.split(' '), ends = ids.map((id, i) => { if (!isMine(id) && !names.has(id)) names.set(id, x.t[i]); return settle(id, x.t[i]); });
      if (!ends[0] || !ends[1] || ends[0] === ends[1]) continue;
      const key = pair(...ends), old = joined.get(key);
      joined.set(key, { ...(old ?? { key, ends, why: '', kind: 'mine' }), own, n: x.n ?? '' });
    }
    return joined;
  };
  /** Where a point of an address stands now. */
  const now = (id) => { list(); return settle(id, nameOf(id) ?? id); };
  /** The section of a card, the note of a section. */
  const over = new Map();
  const up = (id) => { if (!over.has(id)) { const parts = names.get(id)?.split(' | ') ?? []; over.set(id, parts.length > 1 ? address(parts.slice(0, -1).join(' | ')) : null); } return over.get(id); };
  /** Whether a point is `id` or a part of it. */
  const within = (point, id) => { for (let p = point; p; p = up(p)) if (p === id) return true; return false; };
  /** The connections of a point and of its parts, seen from there: `here` is its own end, `there` the other one. */
  const of = (id, from = list()) => [...from.values()].flatMap((x) => {
    const [a, b] = x.ends.map((end) => within(end, id));
    return a === b ? [] : [{ ...x, here: x.ends[a ? 0 : 1], there: x.ends[a ? 1 : 0] }];
  });

  // ---------- how a point is called, and where it is ----------
  const title = (id) => { const name = nameOf(id); if (name === null) return ''; const [page, ...titles] = name.split(' | '); return isMine(id) ? name : titles.length ? mine().titles[`${page}|${titles.at(-1)}`] ?? sayTitle(titles.at(-1)) : noteName(page); };
  const noteName = (page) => { const own = mine().titles[`title:${page}`]; return own ?? sayTitle(file.get(page)?.note.title ?? page); };
  /** The same without the number in front, where it already stands in a disc beside it. */
  const bare = (html) => html.replace(/^(?:(?:Unit|Chapter|Week|Lecture|Honors) \d+: |第 \d+ (?:单元|章|周|讲)：|荣誉 \d+：)/, ''), short = (id) => (id.includes('~') ? title(id) : bare(title(id)));
  const courseOf = (id) => (isMine(id) ? null : file.get(id.split('~')[0])?.course ?? null);
  const courseName = (course) => mine().titles[`name:${course.id}`] ?? course.name;
  const pageOf = (id) => id.split('~')[0];
  /** The address of the point in its note. Without points.js the note itself finds the place (see note.js). A point of the reader is only on the map. */
  const href = (id) => { if (isMine(id)) return chart(id); const page = pageOf(id), spot = spots.get(id), part = id.slice(page.length); return `${root}courses/${page}${spot?.s ? `#s${spot.s}${spot.c ? `-c${spot.c}` : ''}` : part ? `#${part}` : ''}`; };
  const chart = (id) => `${root}map.html#${id}`; // and on the map
  const number = (page) => { const [, kind, no] = /\/(ch|chapter|unit|week|lecture|honors)-?0*(\d+)/i.exec(page) ?? []; return !no ? '' : kind === 'honors' ? `H${no}` : no; };

  // ---------- finding a point by its title ----------
  const fold = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f'’‘`´*{}_^\\()[\]]/g, '').replace(/[–—−-]/g, ' ');
  let table = null;
  /** The points whose titles have all of the words, the best first. A title counts more than the note around it. */
  const find = (typed, most = 40) => {
    const words = fold(typed).split(/[\s,;?!]+/).filter(Boolean);
    if (!words.length) return [];
    if (!table) { list(); table = [...spots.keys()].filter((id) => !spots.get(id).exam).map((id) => { const c = courseOf(id), own = names.get(id).split(' | '), page = own[0]; return { id, low: fold([...new Set([title(id), own.length > 1 ? own.at(-1) : file.get(page).note.title])].join(' ')), about: fold([...own.slice(1), file.get(page).note.title, c.name, c.english ?? '', c.code ?? ''].join(' ')), deep: own.length + (number(page) ? 0 : 2) }; }); } // reviews and formula sheets come after the notes themselves
    const more = Object.entries(mine().points).map(([id, x]) => ({ id: `mine~${id}`, low: fold(x.t), about: fold(x.t), deep: 0 }));
    return [...more, ...table].map((x) => ({ ...x, own: words.filter((w) => x.low.includes(w)).length, all: words.every((w) => x.low.includes(w) || x.about.includes(w)) })).filter((x) => x.all && x.own)
      .map((x) => ({ id: x.id, score: x.own * 100 + (x.low.startsWith(words.join(' ')) ? 60 : 0) + (x.low.includes(words.join(' ')) ? 30 : 0) - x.deep * 6 - x.low.length / 10 })).sort((a, b) => b.score - a.score).slice(0, most).map((x) => x.id);
  };

  // ---------- the reader connects two points, or adds one: a small window that first asks for the other end, then for the reason ----------
  const later = () => (window.POINTS ? Promise.resolve() : new Promise((ok, no) => document.head.append(el('script', { src: `${root}points.js`, onload: ok, onerror: () => no(new Error('points.js')) }))).then(() => { all = null; found.clear(); }));
  const undo = (words, before) => toast(words, [[say('Undo'), () => change((m) => { for (const [part, key, x] of before) if (x) m[part][key] = x; else delete m[part][key]; })]]);
  const keep = (a, b, why, was) => {
    const key = pair(a, b), before = [['links', key, mine().links[key]], ...(was && was !== key ? [['links', was, mine().links[was]]] : [])];
    change((m) => { if (was) delete m.links[was]; m.links[key] = { t: key.split(' ').map(nameOf), ...(why && { n: why }), u: Date.now() }; });
    undo(was ? say('Your connection was changed.') : say('Connected.'), before);
  };
  const cut = (key) => { const before = [['links', key, mine().links[key]]]; change((m) => { delete m.links[key]; }); undo(say('Your connection was removed.'), before); };
  const invent = (words) => { const id = Date.now().toString(36); change((m) => { m.points[id] = { t: words, u: Date.now() }; }); return `mine~${id}`; };
  const forget = (id) => {
    const own = id.slice(5), ties = Object.keys(mine().links).filter((key) => key.split(' ').includes(id)), before = [['points', own, mine().points[own]], ...ties.map((key) => ['links', key, mine().links[key]])];
    change((m) => { delete m.points[own]; for (const key of ties) delete m.links[key]; });
    undo(say('Your point was removed.'), before);
  };
  const place = (id) => (isMine(id) ? say('My own point') : id.includes('~') ? noteName(pageOf(id)) : courseName(courseOf(id)));
  /** A point as a line of a list: its title, and where it stands. */
  const line = (id, tag = 'span', props = {}) => { const node = el(tag, { className: 'spot', ...props }, el('b', { innerHTML: inline(short(id)) }), el('small', { innerHTML: inline(place(id)) })), at = id.includes('~') ? '' : number(id) || '–'; if (at) node.dataset.no = at; if (isMine(id)) node.classList.add('own'); else window.reader.cover(node, courseOf(id).id); window.reader.math?.(node); return node; };
  const dialog = (head, ...kids) => {
    const box = aria(el('dialog', { className: 'kit tying' }, el('div', { className: 'kit-head' }, el('h2', {}, head), button(say('Close'), () => box.close(), 'plain')), ...kids), { label: head });
    box.addEventListener('close', () => box.remove());
    box.addEventListener('click', (e) => e.target === box && box.close());
    document.body.append(box);
    box.showModal();
    return box;
  };
  /** Connects a point with another one. With `was`, the key of a connection of the reader, it changes that one. A note does not know
      which of its cards are points, so `from` may also be a list: a card, its section, the note. The first that is one counts. */
  async function tie(from, to = null, was = null) {
    try { await later(); } catch { return toast(say('That did not load. Check your connection and try again.')); }
    list();
    if (Array.isArray(from)) from = from.find((id) => spots.has(id) && !spots.get(id).exam) ?? from.at(-1);
    const body = el('div', { className: 'tie-body' }), box = dialog(was ? say('Your connection') : say('Connect'), body);
    const choose = () => {
      const input = aria(el('input', { type: 'search', placeholder: say('A note, a section or a card'), autocomplete: 'off' }), { label: say('Connect with') }), out = el('div', { className: 'spots' });
      const fill = () => {
        const words = input.value.trim(), hits = find(words, 12).filter((id) => !within(id, from) && !within(from, id));
        out.replaceChildren(...hits.map((id) => line(id, 'button', { type: 'button', onclick: () => reason(id) })), words ? el('button', { type: 'button', className: 'spot own new', onclick: () => reason(null, words) }, el('b', {}, words), el('small', {}, say('Add this as my own point'))) : '');
      };
      input.addEventListener('input', fill);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); out.querySelector('button')?.click(); } });
      body.replaceChildren(line(from), input, out);
      input.focus();
    };
    const reason = (id, words = '') => {
      const text = aria(el('textarea', { rows: 4, value: (was && mine().links[was]?.n) || '' }), { label: say('Why do they belong together?') });
      const save = () => { const end = id ?? invent(words); keep(from, end, text.value.trim(), was); box.close(); };
      text.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); save(); } });
      const other = id ? line(id) : el('span', { className: 'spot' }, el('b', {}, words), el('small', {}, say('My own point')));
      body.replaceChildren(line(from), other, el('label', {}, say('Why do they belong together?'), text), el('div', { className: 'choices' }, button(say('Save'), save, 'main'), was ? button(say('Remove'), () => { box.close(); cut(was); }, 'plain') : button(say('Another point'), choose, 'plain')));
      text.focus();
    };
    if (to) reason(to); else choose();
  }
  /** A point of the reader: something that stands in no note. */
  function point(id = null, after = () => {}) {
    const x = id ? mine().points[id.slice(5)] : { t: '', n: '' };
    const name = el('input', { value: x.t, autocomplete: 'off' }), text = el('textarea', { rows: 5, value: x.n ?? '' });
    const save = () => {
      const t = name.value.trim(), n = text.value.trim();
      if (!t) return name.focus();
      const own = id?.slice(5) ?? Date.now().toString(36);
      change((m) => { m.points[own] = { t, ...(n && { n }), u: Date.now() }; for (const [key, l] of Object.entries(m.links)) { const i = key.split(' ').indexOf(`mine~${own}`); if (i >= 0) l.t[i] = t; } });
      box.close();
      after(`mine~${own}`);
    };
    name.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } });
    const box = dialog(id ? say('My own point') : say('Add a point of my own'), el('label', {}, say('Title'), name), el('label', {}, say('Note'), text), el('div', { className: 'choices' }, button(say('Save'), save, 'main'), id ? button(say('Remove'), () => { box.close(); forget(id); after(''); }, 'plain') : ''));
    name.focus();
  }

  const api = { address, pair, list, now, of, up, within, title, short, bare, noteName, courseOf, courseName, pageOf, href, chart, number, find, nameOf, isMine, spots, file, courses, place, line, tie, point, cut };
  return api;
};
