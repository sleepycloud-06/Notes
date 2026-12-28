/* What the homepage and every note share: the text markup, the settings button, and everything the reader adds:
   own titles, icons and book covers, stars, highlights and notes, connections and points of the map, finished sections,
   the review of questions, the days of study, and the place where reading stopped.
   What the reader adds is kept in this browser (localStorage), and sync.js can keep it the same on other devices. It never
   changes the files of the site. */
window.reader = (() => {
  const el = (tag, props = {}, ...kids) => { const node = Object.assign(document.createElement(tag), props); node.append(...kids); return node; };
  const aria = (node, roles) => { for (const [k, v] of Object.entries(roles)) node.setAttribute(k === 'role' ? k : `aria-${k}`, v); return node; };
  const KATEX = 'https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/'; // draws the formulas
  const MOVED = new URL('moved.json', document.currentScript.src); // see annotate()
  const button = (label, onclick, className = '') => el('button', { type: 'button', className, onclick }, label);
  const picture = (shape) => el('span', { className: 'ico', innerHTML: `<svg viewBox="0 0 24 24" aria-hidden="true">${shape}</svg>` });

  // ---------- text markup: **bold**, *italic*, S_N2, x^2, {H2O}, arrows, links; TeX and code are left alone ----------
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const script = (how, s) => (how === '_' ? `<sub>${s}</sub>` : `<sup>${s.replace('-', '−')}</sup>`);
  const whole = (s) => s.replace(/(\d) × (?=\d)/g, '$1\u00a0×\u00a0').replace(/(\d) (?=(?:[kMGcdmμnpf]?(?:[VAWJNCFHTGΩKLMDgms]|Hz|Pa|eV)|°[CF]|Å|k?cal|m?mol|min|h)(?!\w))/g, '$1\u00a0'); // no line ends between a number and its unit
  const formula = (s) => s.replace(/(?<=[A-Za-z)\]])(\d+)/g, '<sub>$1</sub>').replace(/(?<=[A-Za-z0-9)\]>])([+−-])(?=$|[\s,;/)·=–≡])/g, (_, c) => script('^', c))
    .replace(/SN<sub>([12])<\/sub>/g, 'S<sub>N</sub>$1');
  function inline(s) {
    const kept = [], keep = (html) => `\u0001${kept.push(html) - 1}\u0001`;
    return whole(esc(s.replace(/\\\(.*?\\\)|\\\[.*?\\\]/g, (m) => keep(esc(m))).replace(/`([^`]+)`/g, (_, c) => keep(`<code>${esc(c)}</code>`))))
      .replace(/&lt;-&gt;/g, '↔').replace(/&lt;=&gt;/g, '⇌').replace(/=&gt;/g, '⇒').replace(/-&gt;/g, '→')
      .replace(/([_^])\{([^}]*)\}/g, (_, how, x) => script(how, x))
      .replace(/\{([^}]+)\}/g, (_, x) => formula(x))
      .replace(/([_^])(\d+[+−-]|[+−-]?\d+|[+−‡°]|[A-Za-z])/g, (_, how, x) => script(how, x))
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(?=\S)(.+?)\*/g, '<i>$1</i>')
      .replace(/\[([^\]]+)\]\((#[\w-]+|https?:[^)\s]+)\)/g, '<a href="$2">$1</a>')
      .replace(/\u0001(\d+)\u0001/g, (_, k) => kept[k]);
  }

  /** Shortens a text without cutting a formula in two. */
  const trim = (s, n) => {
    if (s.length <= n) return s;
    let end = n;
    for (const m of s.matchAll(/\\\(.*?\\\)|\\\[.*?\\\]/g)) if (m.index < n && m.index + m[0].length > n) end = m.index < 12 ? m.index + m[0].length : m.index;
    return s.slice(0, end).trimEnd() + (end < s.length ? '…' : '');
  };
  /** A short message at the bottom, with buttons: [label, action]. It leaves by itself unless it asks something. */
  const toast = (words, actions = [], stay = false) => {
    document.querySelector('.toast')?.remove();
    const node = aria(el('div', { className: 'toast' }, el('span', {}, words), el('div', { className: 'choices' },
      ...actions.map(([label, go]) => button(label, () => { node.remove(); go(); }, 'main')), button(say('Dismiss'), () => node.remove(), 'plain'))), { role: 'status' });
    document.body.append(node);
    if (!stay) setTimeout(() => node.matches(':hover, :focus-within') || node.remove(), 12000);
    return node;
  };

  // ---------- storage ----------
  const KEY = 'notes-mine', INKS = ['yellow', 'green', 'blue', 'pink'];
  const empty = () => ({ titles: {}, icons: {}, covers: {}, marks: {}, done: {}, tries: {}, places: {}, days: {}, links: {}, points: {} });
  let mine = empty();
  const load = () => { try { mine = { ...empty(), ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }; } catch { /* blocked: keep what this page has */ } };
  const store = () => localStorage.setItem(KEY, JSON.stringify(mine));
  const tell = (what) => dispatchEvent(new CustomEvent('mine', { detail: what })); // sync.js wants to know
  let asked = false;
  const change = (edit, what = 'change') => {
    load(); // another tab may have written since
    edit(mine);
    if (!asked) { asked = true; navigator.storage?.persist?.().catch(() => {}); } // asks the browser not to clean this up by itself
    try { store(); } catch { alert(say('This browser did not let the page save your change. It will be gone when you close the page.')); }
    repaint();
    tell(what);
  };
  /** Remembers where the reader is. It happens while scrolling, so nothing is redrawn and a full storage is no reason to interrupt. */
  const place = (page, at) => { load(); mine.places[page] = { ...mine.places[page], ...at }; if (at.id) study(mine, 0); try { store(); } catch { /* not worth a message */ } if (at.id) tell('place'); };
  /** What comes from another device. `join` is given what is here, and whether this browser has lost it. It returns what is new, or nothing. */
  const take = (join) => {
    load();
    const news = join(mine, localStorage.getItem(KEY) === null);
    if (!news) return;
    Object.assign(mine, news);
    store(); // if there is no room, sync.js has to know
    repaint();
    dispatchEvent(new Event('synced'));
  };
  /** What a backup or another device sends, in the form it has here. Whatever else it holds is left out. */
  const clean = (got) => {
    const m = empty(), all = (x) => Object.entries(x && typeof x === 'object' ? x : {}), put = (part, page, id, x) => { (m[part][page] ??= {})[id] = x; };
    for (const part of ['titles', 'icons', 'covers']) for (const [key, words] of all(got[part])) if (typeof words === 'string') m[part][key] = words;
    for (const [d, n] of all(got.days)) if (/^\d{4}-\d\d-\d\d$/.test(d)) m.days[d] = +n || 0;
    for (const [page, marks] of all(got.marks)) for (const [id, x] of all(marks)) {
      const h = (Array.isArray(x?.h) ? x.h : []).filter((p) => typeof p?.q === 'string' && INKS.includes(p.c)).map((p) => ({ q: p.q, k: +p.k || 0, c: p.c }));
      put('marks', page, id, { t: String(x?.t ?? ''), ...(+x?.u && { u: +x.u }), ...(x?.s && { s: 1 }), ...(INKS.includes(x?.c) && { c: x.c }), ...(x?.n && { n: String(x.n) }), ...(h.length && { h }) });
    }
    for (const [page, keys] of all(got.done)) for (const [key] of all(keys)) put('done', page, key, 1);
    for (const [page, tries] of all(got.tries)) for (const [id, x] of all(tries)) put('tries', page, id, { t: String(x?.t ?? ''), ok: x?.ok ? 1 : 0, n: +x?.n || 0, at: +x?.at || 0, ...(+x?.s && { s: +x.s }) });
    for (const [page, x] of all(got.places)) if (+x?.at) m.places[page] = { id: String(x.id ?? ''), h: String(x.h ?? ''), n: +x.n || 0, at: +x.at };
    for (const [ends, x] of all(got.links)) if (/^\S+ \S+$/.test(ends) && x?.t?.length === 2) m.links[ends] = { t: [...x.t].map(String), ...(x.n && { n: String(x.n) }), ...(+x.u && { u: +x.u }) }; // see connect.js
    for (const [id, x] of all(got.points)) if (/^\w+$/.test(id) && typeof x?.t === 'string') m.points[id] = { t: x.t, ...(x.n && { n: String(x.n) }), ...(+x.u && { u: +x.u }) };
    return m;
  };
  /** Two versions of a note the reader wrote: both stay, unless one holds the other. */
  const both = (a, b) => (!b || a?.includes(b) ? a : !a || b.includes(a) ? b : `${a}\n\n${b}`);
  load();

  // ---------- review: a question that went well comes back after 1, 3, 7, 16 and 35 days, one that did not comes back at once ----------
  const WAITS = [1, 3, 7, 16, 35];
  const day = (time = Date.now()) => new Date(time).toLocaleDateString('sv'); // 2026-12-23, in local time
  /** Counts a day as a day of study. */
  const study = (m, points) => { m.days[day()] = (m.days[day()] ?? 0) + points || 1; };
  const rate = (page, id, text, ok, sure = false, section = 0) => change((m) => {
    const all = (m.tries[page] ??= {}), was = all[id];
    if (!sure && was?.ok === ok && was.at && day(was.at) === day()) { // the same button again takes it back
      delete all[id];
      if (!Object.keys(all).length) delete m.tries[page];
      return;
    }
    const again = was?.at && day(was.at) === day() ? was.n ?? 0 : (was?.n ?? 0) + 1; // practicing twice on one day is one step
    all[id] = { t: trim(text, 160), ok, n: ok ? Math.max(1, Math.min(again, WAITS.length)) : 0, at: Date.now(), ...(section && { s: section }) };
    study(m, 1);
  });
  const next = (x) => (x.ok && x.at ? new Date(new Date(x.at).setHours(0, 0, 0, 0)).setDate(new Date(x.at).getDate() + WAITS[(x.n || 1) - 1]) : 0);
  const due = (x) => !x.ok || (x.at > 0 && Date.now() >= next(x));

  // ---------- a text that was corrected keeps what the reader added to it ----------
  const bag = (s) => new Set(s.replace(/\\[A-Za-z]+|\\[()[\]]|[{}_^]/g, '').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []); // its words, however a formula was written
  /** The one of `texts` (id → words) that is most like `was`, if any is. `length`: how much of a text was kept in `was`. */
  const likest = (was, texts, length) => {
    const a = bag(was), plain = was.toLowerCase();
    for (const [id, words] of texts) if (words.toLowerCase() === plain) return id; // only a capital letter has changed
    let best = null, top = 0.5;
    for (const [id, words] of texts) { const b = bag(words.slice(0, length)), same = [...a].filter((w) => b.has(w)).length, score = same / (a.size + b.size - same || 1); if (score > top) [best, top] = [id, score]; }
    return best;
  };
  /** Ratings of questions that are no longer in a note go to the question of the same section that is most like them. `asked`: id → { text, section }. */
  const follow = (page, asked) => {
    const moves = Object.entries(mine.tries[page] ?? {}).filter(([id]) => !asked.has(id))
      .map(([id, x]) => [id, likest(x.t, [...asked].filter(([, q]) => !x.s || q.section === x.s).map(([to, q]) => [to, q.text]), 160)]).filter(([, to]) => to);
    if (moves.length) change((m) => {
      const all = m.tries[page] ?? {};
      for (const [id, to] of moves) if (all[id]) { if (!(all[to]?.at > all[id].at)) all[to] = { ...all[id], t: trim(asked.get(to).text, 160) }; delete all[id]; }
    });
  };

  // ---------- titles and icons ----------
  const ICONS = { // .tone is an area in a paler shade of the color of the lines
    benzene: '<path class="tone" d="M12 2.4l8.4 4.8v9.6L12 21.6l-8.4-4.8V7.2z"/><path d="M12 2.4l8.4 4.8v9.6L12 21.6l-8.4-4.8V7.2z"/><path d="M12.2 6.3l4.7 2.7M16.9 15l-4.7 2.7M7 9.3v5.4"/>',
    crystal: '<path class="tone" d="M12 2L9.6 14.6L20.6 12.4zM9.6 14.6L12 22L3.4 11.6z"/><path d="M12 2l8.6 10.4L12 22L3.4 11.6zM3.4 11.6l6.2 3l11-2.2M12 2L9.6 14.6L12 22"/>',
    magnet: '<path class="tone" d="M4 3.4h5v8.8a3 3 0 0 0 6 0V3.4h5v8.8a8 8 0 0 1-16 0z"/><path d="M4 3.4h5v8.8a3 3 0 0 0 6 0V3.4h5v8.8a8 8 0 0 1-16 0z"/><path fill="currentColor" d="M4 3.4h5v4.2H4zM15 3.4h5v4.2h-5z"/>',
    integral: '<path stroke-width="3" d="M17.2 5.6c-.4-2.6-4.3-3.2-5.1.8l-2.2 11.2c-.8 4-4.7 3.4-5.1.8"/>',
    computer: '<path class="tone" d="M2.8 3.6h18.4v13H2.8z"/><path d="M4.2 3.6h15.6a1.4 1.4 0 0 1 1.4 1.4v10.2a1.4 1.4 0 0 1-1.4 1.4H4.2a1.4 1.4 0 0 1-1.4-1.4V5a1.4 1.4 0 0 1 1.4-1.4zM8 20.6h8M12 16.6v4"/><path d="M12 6l3.5 2v4.1L12 14.1l-3.5-2V8z"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.6 15h8.8"/>',
    atom: '<circle cx="12" cy="12" r="1.4"/><ellipse cx="12" cy="12" rx="9.5" ry="3.7"/><ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)"/>',
    bolt: '<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',
    wave: '<path d="M2 12c2.5-9 5-9 7.5 0s5 9 7.5 0 3-7 5-7"/>',
    planet: '<circle cx="12" cy="12" r="5"/><path d="M7.5 14.5C4 17 2.5 19 3.3 19.8c1.2 1.1 6-2 10.5-6.2s7.5-8.6 6.4-9.6c-.8-.7-2.9.6-5.4 2.7"/>',
    dna: '<path d="M7 2c0 7 10 7 10 13v7M17 2c0 7-10 7-10 13v7M8.5 5h7M10 9h4M8 16h8M7.5 20h9"/>',
    microscope: '<path d="M9 3l4 4-4 5-4-4zM11.5 10a6 6 0 0 1 3 10.5M5 21h14M7 16h6"/>',
    leaf: '<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM4 21l9-10"/>',
    heart: '<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1.5A4 4 0 0 1 20 9c0 6-8 11-8 11z"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c1 1 1 1.5 1 2.5h6c0-1 0-1.5 1-2.5A6 6 0 0 0 12 3z"/>',
    pi: '<path d="M5 7h14M9 7v11M15 7v9a2 2 0 0 0 3 1.5"/>',
    sum: '<path d="M17 5H7l6 7-6 7h10"/>',
    triangle: '<path d="M4 20L20 4v16zM14 16h2v-2"/>',
    bell: '<path d="M3 18c5 0 5-12 9-12s4 12 9 12M3 21h18"/>',
    chart: '<path d="M4 4v16h16M8 16v-4M12 16V8M16 16v-6"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    chip: '<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
    book: '<path d="M12 6c-3-2-6-2-8-1v14c2-1 5-1 8 1 3-2 6-2 8-1V5c-2-1-5-1-8 1zM12 6v14"/>',
    pen: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.5 3 3.5 15 0 18M12 3c-3.5 3-3.5 15 0 18"/>',
    column: '<path d="M4 9l8-5 8 5zM6 9v8M10 9v8M14 9v8M18 9v8M5 17h14M4 20h16"/>',
    scales: '<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M12 6v12M15 9c-1-1.5-6-1.5-6 .7s6 1.4 6 3.9-5 2.2-6 .6"/>',
    music: '<circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/><path d="M9 18V5l10-2v13"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c2 0 2-2 1-3s0-3 2-3h3c2 0 3-1 3-3 0-5-4-9-9-9zM8 9h.01M12 7h.01M16 9h.01M7 13.5h.01"/>',
    star: '<path d="M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17l-5.6 3.2 1.2-6.3L3 9.6l6.3-.8z"/>',
  };
  /** The picture for the character of a course. A picture is easier to see than a character; a course without one keeps its character. */
  const PICTURES = { 化: 'benzene', 晶: 'crystal', 物: 'magnet', 数: 'integral', 计: 'computer', 生: 'dna', 统: 'bell', 心: 'heart', 经: 'coin', 史: 'column', 文: 'book', 语: 'globe', 哲: 'bulb', 医: 'heart', 药: 'flask', 法: 'scales', 地: 'globe', 天: 'planet', 学: 'book', 书: 'book', 艺: 'palette', 美: 'palette', 乐: 'music', 理: 'atom', 工: 'chip', 机: 'chip', 电: 'bolt', 农: 'leaf', 政: 'column' };
  const basic = (src) => (PICTURES[src] ? `:${PICTURES[src]}` : src);
  const COVERS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7']; // the colors a course can have, in every style
  const OLDER = { move: 'c1', arrow: 'c3', plum: 'c6', kaki: 'c4', move2: 'c4', copy: 'c2', ink: 'c7' }; // names from before
  const own = (course) => COVERS[Math.max(0, window.CATALOG?.courses.findIndex((c) => c.id === course) ?? 0) % COVERS.length];
  const colorOf = (course) => { const c = mine.covers[course]; return COVERS.includes(c) ? c : OLDER[c] ?? own(course); };
  const CHARACTERS = [...'化生物数统计心经史文语哲医药法地天学书艺乐理工机电农政美'];

  /** The key under which the reader's own title is kept, also if a small letter of the original has since become a capital. */
  const kept = (key) => (key in mine.titles ? key : Object.keys(mine.titles).find((k) => k.toLowerCase() === key.toLowerCase()) ?? key);
  const paintTitle = (node) => {
    const { key, src } = node.dataset, own = mine.titles[kept(key)], now = own ?? sayTitle(src, node.matches('.sub, .sec-tag'), key.split('|')[0]);
    node.toggleAttribute('data-own', own !== undefined);
    if (node.dataset.now === now) return;
    node.dataset.now = now;
    node.innerHTML = node.show ? node.show(inline(now)) : inline(now);
    api.math?.(node);
  };
  /** Fills a node with a title the reader can change. The same key anywhere on the site shows the same title.
      `show` can adjust how it looks in one place, such as "Unit 3: " left out next to a large 3. */
  const title = (node, key, src, edit = true, show) => {
    node.show = show;
    Object.assign(node.dataset, { key, src }, edit ? { edit: '' } : {});
    paintTitle(node);
    return node;
  };
  const shapeOf = (value) => (value[0] === ':' && ICONS[value.slice(1)]) || '';
  const draw = (node, value) => { const shape = shapeOf(value); if (node.matches('.stamp')) node.innerHTML = sign(value, shape); else node.replaceChildren(shape ? picture(shape) : value); };
  const first = (node) => (node.matches('.stamp') ? node.dataset.src : basic(node.dataset.src)); // what stands there until the reader changes it
  const paintIcon = (node) => {
    const now = mine.icons[node.dataset.icon] ?? first(node);
    if (node.dataset.now !== now) draw(node, node.dataset.now = now);
  };
  /** The same for the icon of a course. */
  const seal = (node, course, src) => { Object.assign(node.dataset, { icon: course, src }); paintIcon(node); return node; };
  /** The seal that signs the landscape of a course (Hills in plates.js), as SVG, 44 wide and high. It has the character of the course,
      not the picture that stands for it elsewhere, and the reader can change it apart from the icon. Two characters stand side by side. */
  const sign = (value, shape = shapeOf(value)) => '<path d="M4 1L41 0l3 4-1 38-3 2L3 43 0 40 1 3z" style="fill:var(--p5)"/><rect class="edge" x="-4" y="-4" width="52" height="52" rx="3"/>'
    + (shape ? `<g transform="translate(7 7) scale(1.25)">${shape}</g>` : `<text x="22" text-anchor="middle" ${[...value].length > 1 ? 'y="32" style="fill:var(--p6);font-size:28px" textLength="38" lengthAdjust="spacingAndGlyphs"' : 'y="34" style="fill:var(--p6)"'}>${esc(value)}</text>`);
  const stamp = ({ id, seal: src }, sample) => (sample ? `<g class="stamp">${sign(src)}</g>` : `<g class="stamp" data-icon="stamp:${id}" data-src="${src}">${sign(mine.icons[`stamp:${id}`] ?? src)}</g>`);
  /** Gives a node one of the seven colors: for words and lines, for full areas, and for what stands on them. */
  const tint = (node, c) => { node.style.setProperty('--hue', `var(--${c})`); node.style.setProperty('--hue-fill', `var(--${c}-fill, var(--${c}))`); node.style.setProperty('--hue-on', `var(--${c}-on, var(--surface))`); return node; };
  const paintCover = (node) => tint(node, colorOf(node.dataset.book));
  /** And for its color. */
  const cover = (node, course) => { node.dataset.book = course; paintCover(node); return node; };

  const painters = []; // what else a page redraws when something changes, here or in another tab
  const repaint = () => {
    document.querySelectorAll('[data-key]').forEach(paintTitle);
    document.querySelectorAll('[data-icon]').forEach(paintIcon);
    document.querySelectorAll('[data-book]').forEach(paintCover);
    painters.forEach((look) => look());
  };
  /** Paints something now, and again after every change. `from` names the parts of `mine` it is made of: while they are the same, it stays as it is. */
  const watch = (paint, from) => {
    let was = null;
    const look = () => { const now = from && JSON.stringify(from(mine)); if (from && now === was) return; was = now; paint(mine); };
    painters.push(look);
    look();
  };
  const refresh = () => { load(); repaint(); };
  addEventListener('storage', (e) => (e.key === KEY || e.key === null) && refresh());
  addEventListener('pageshow', (e) => e.persisted && refresh());

  // ---------- one small window at a time ----------
  let pop = null;
  const close = () => { const old = pop, inside = old?.contains(document.activeElement); pop = null; old?.remove(); gear.setAttribute('aria-expanded', false); if (inside && opener?.isConnected) opener.focus({ preventScroll: true }); };
  let opener = null; // what had the focus before the window opened
  function open(node, near, label) {
    close();
    opener = document.activeElement;
    pop = aria(node, { role: 'dialog', label });
    node.classList.add('pop');
    document.body.append(node);
    const r = near.getBoundingClientRect(), w = node.offsetWidth, h = node.offsetHeight, below = r.bottom + 8;
    node.style.left = `${Math.max(12, Math.min(r.left, innerWidth - w - 12))}px`;
    node.style.top = `${below + h <= innerHeight - 12 ? below : Math.max(12, Math.min(r.top - h - 8, innerHeight - h - 12))}px`;
    node.querySelector('textarea, select, input, button')?.focus({ preventScroll: true });
  }
  addEventListener('pointerdown', (e) => { if (pop && !pop.contains(e.target) && !gear.contains(e.target)) { pop.keep?.(); close(); } }, true);
  // on a Chinese keyboard, Enter, Escape and the arrows first belong to the word that is being written: browsers mark such a key with 229, and the page leaves it alone
  addEventListener('keydown', (e) => { if (e.keyCode === 229 && e.target.matches?.('input, textarea')) e.stopImmediatePropagation(); }, true);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (pop) close(); else if (document.body.classList.contains('editing')) editing(false); } });

  /** A small text box. Clicking elsewhere saves. Escape does not, but what was written is there again next time. */
  const drafts = new Map(); // what was written but not saved, until the page is closed
  function ask({ near, label, value, rows = 1, hint, save, reset, draft }) {
    const box = aria(el('textarea', { value: drafts.get(draft) ?? value, rows }), { label });
    const node = el('div', {}, el('b', {}, label), box, hint ? el('p', {}, hint) : '', el('div', { className: 'choices' },
      button(say('Save'), () => { node.keep(); close(); }, 'main'), button(say('Cancel'), () => { drafts.delete(draft); close(); }), reset ? button(reset.label, () => { close(); reset.go(); }) : ''));
    node.keep = () => { drafts.delete(draft); if (box.value.trim() !== value.trim()) save(box.value.trim()); };
    if (draft) box.addEventListener('input', () => drafts.set(draft, box.value));
    box.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (rows === 1 || e.metaKey || e.ctrlKey)) { e.preventDefault(); node.keep(); close(); } });
    open(node, near, label);
    box.select();
  }

  // ---------- editing titles and icons ----------
  function editTitle(node) {
    const { src } = node.dataset, key = kept(node.dataset.key), said = sayTitle(src, false, key.split('|')[0]), put = (text) => change((m) => { if (text && text !== src && text !== said) m.titles[key] = text; else delete m.titles[key]; });
    ask({
      near: node, label: say('Change this title'), value: mine.titles[key] ?? said, rows: src.length > 60 ? 4 : 1,
      hint: /[_^{\\*]/.test(src) ? say('S_N2 lowers the N, x^2 raises the 2, *word* is italic.') : '', save: put,
      reset: key in mine.titles && { label: say('Use the original'), go: () => put('') },
    });
  }
  function editIcon(node) {
    const { icon: key, src } = node.dataset, stamped = node.matches('.stamp'), original = first(node), now = mine.icons[key] ?? original;
    const put = (value) => { close(); change((m) => { if (value && value !== original) m.icons[key] = value; else delete m.icons[key]; }); };
    const choice = (value, name) => { const b = aria(button('', () => put(value), 'seal'), { label: name, pressed: value === now }); b.title = name; draw(b, value); return b; };
    const typed = aria(el('input', { maxLength: 2, value: now[0] === ':' ? '' : now }), { label: say('Your own character') });
    typed.addEventListener('keydown', (e) => e.key === 'Enter' && put(typed.value.trim()));
    const colors = stamped ? [] : [el('b', {}, say('Color of the course')), el('div', { className: 'choices' }, ...COVERS.map((c) => tint(aria(button('', () => { close(); change((m) => { if (c === own(key)) delete m.covers[key]; else m.covers[key] = c; }); }, 'cloth'), { label: say('Color {n}', { n: COVERS.indexOf(c) + 1 }), pressed: colorOf(key) === c }), c)))];
    const pictures = [el('b', {}, say('Pictures')), el('div', { className: 'grid' }, ...Object.keys(ICONS).map((name) => choice(`:${name}`, say(name))))];
    const characters = [el('b', {}, say('Characters')), el('div', { className: 'grid' }, ...[...new Set([src, ...CHARACTERS])].map((c) => choice(c, c)))];
    open(el('div', { className: 'gallery' }, ...colors, ...(stamped ? [...characters, ...pictures] : [...pictures, ...characters]),
      el('div', { className: 'choices' }, el('label', {}, say('Your own'), ' ', typed), button(say('Use it'), () => put(typed.value.trim()), 'main'), button(say('Use the original'), () => put('')))), node, say('Choose an icon'));
  }
  const editbar = el('div', { className: 'editbar', hidden: true }, el('span', {}, say('Click a title, subtitle or icon to change it.')), button(say('Done'), () => editing(false), 'main'));
  function editing(on) {
    document.body.classList.toggle('editing', on);
    editbar.hidden = !on;
    document.querySelectorAll('[data-edit], [data-icon]').forEach((node) => { if (on) node.tabIndex = 0; else node.removeAttribute('tabindex'); node.ownerSVGElement?.setAttribute('aria-hidden', !on); });
  }
  const pick = (e) => {
    if (!document.body.classList.contains('editing')) return;
    const node = e.target.closest?.('[data-edit], [data-icon]');
    if (!node && !e.target.closest?.('main a, .sidebar a, .menu a')) return;
    e.preventDefault();
    e.stopPropagation();
    if (node) (node.dataset.icon ? editIcon : editTitle)(node);
  };
  addEventListener('click', pick, true);
  addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-edit], [data-icon]') && pick(e), true);

  // ---------- backup ----------
  const download = (name, type, content) => el('a', { href: URL.createObjectURL(new Blob([content], { type })), download: name }).click();
  const SAVED = 'notes-backup'; // when the last backup was made
  const saved = () => { try { return +localStorage.getItem(SAVED) || 0; } catch { return 0; } };
  const backup = () => { load(); try { localStorage.setItem(SAVED, Date.now()); } catch { /* only the reminder is lost */ } download(`my-notes-${new Date().toLocaleDateString('sv')}.json`, 'application/json', JSON.stringify(mine, null, 1)); };
  /** Adds what a file has. Where both have something, the newer one stays; if nobody knows which is newer, what is here stays
      and a different written note is added below it. So a backup never takes anything away. */
  const join = (now, got) => {
    if (!now) return got;
    if (now.u && got.u) return got.u > now.u ? got : now;
    const words = [...(now.h ?? []), ...(got.h ?? []).filter((p) => !(now.h ?? []).some((q) => q.q === p.q && q.k === p.k))];
    return { ...got, ...now, ...(got.n && now.n && got.n !== now.n && !now.n.includes(got.n) && { n: `${now.n}\n\n${say('From the backup:')}${say(' ')}${got.n}` }), ...(words.length && { h: words }) };
  };
  async function restore(file) {
    try {
      const read = JSON.parse(await file.text());
      if (!Object.keys(empty()).some((part) => read[part])) throw new Error();
      const got = clean(read);
      load();
      const before = JSON.stringify(mine), size = () => [Object.values(mine.marks).reduce((n, m) => n + Object.keys(m).length, 0), Object.keys(mine.links).length, Object.keys(mine.points).length], had = size();
      change((m) => {
        for (const part of ['titles', 'icons', 'covers']) m[part] = { ...got[part], ...m[part] };
        for (const [d, n] of Object.entries(got.days)) m.days[d] = Math.max(m.days[d] ?? 0, n);
        for (const [page, marks] of Object.entries(got.marks)) for (const [id, x] of Object.entries(marks)) { const all = (m.marks[page] ??= {}); all[id] = join(all[id], x); }
        for (const part of ['links', 'points']) for (const [id, x] of Object.entries(got[part])) m[part][id] = join(m[part][id], x);
        for (const [page, keys] of Object.entries(got.done)) m.done[page] = { ...m.done[page], ...keys };
        for (const [page, all] of Object.entries(got.tries)) for (const [id, x] of Object.entries(all)) if (x.at >= (m.tries[page]?.[id]?.at ?? 0)) (m.tries[page] ??= {})[id] = x;
        for (const [page, x] of Object.entries(got.places)) if (x.at > (m.places[page]?.at ?? 0)) m.places[page] = x;
      });
      close();
      const [marks, links, points] = size().map((n, i) => n - had[i]), more = [marks && plural(marks, 'mark'), links && plural(links, 'connection'), points && plural(points, 'point')].filter(Boolean).join(say(', '));
      toast(more ? say('Backup loaded. {marks} added, and nothing you had was removed.', { marks: more }) : say('Backup loaded. Nothing new was in it, and nothing you had was removed.'), [[say('Undo'), () => change((m) => { for (const part of Object.keys(m)) delete m[part]; Object.assign(m, JSON.parse(before)); }, 'undo')]], true);
    } catch { alert(say('This file is not a backup of your notes.')); }
  }

  // ---------- settings ----------
  const gear = aria(button(picture('<circle cx="12" cy="12" r="3.2"/><path d="M10.1 5L10.3 2.2L13.7 2.2L13.9 5L15.6 5.6L17.7 3.9L20.1 6.3L18.4 8.4L19 10.1L21.8 10.3L21.8 13.7L19 13.9L18.4 15.6L20.1 17.7L17.7 20.1L15.6 18.4L13.9 19L13.7 21.8L10.3 21.8L10.1 19L8.4 18.4L6.3 20.1L3.9 17.7L5.6 15.6L5 13.9L2.2 13.7L2.2 10.3L5 10.1L5.6 8.4L3.9 6.3L6.3 3.9L8.4 5.6z"/>'), () => (pop?.classList.contains('settings') ? close() : panel()), 'gear'), { label: say('Settings'), expanded: false });
  gear.title = say('Settings');
  gear.append(el('span', {}, say('Settings')));
  const extras = [];
  /** The Chinese explanations in the notes: open, or folded to one line. */
  const folded = () => { try { return localStorage.getItem('notes-zh') === 'fold'; } catch { return false; } };
  const chinese = () => {
    const node = aria(button(say('Open the Chinese explanations'), () => {
      const fold = !folded();
      try { localStorage.setItem('notes-zh', fold ? 'fold' : 'open'); } catch { /* for this page only */ }
      node.setAttribute('aria-checked', !fold);
      dispatchEvent(new CustomEvent('zh', { detail: fold }));
    }, 'theme'), { role: 'switch', checked: !folded() });
    node.append(el('i'));
    return node;
  };
  function panel() {
    const file = el('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: () => file.files[0] && restore(file.files[0]) });
    const row = ([label, go]) => button(label, () => { close(); go(); }), help = ([, , where]) => where === 'help';
    const shut = aria(button(picture('<path d="M6 6L18 18M18 6L6 18"/>'), close, 'shut'), { label: say('Close') });
    shut.title = say('Close');
    open(el('div', { className: 'settings' }, el('div', { className: 'pop-head' }, el('b', {}, say('Settings')), shut), el('b', {}, say('Style')), window.stylePicker?.() ?? '', window.themeSwitch?.() ?? '', window.textSize?.() ?? '', window.languageSwitch?.(leave) ?? '', chinese(),
      row([say('Edit titles and icons'), () => editing(true)]), ...extras.filter((x) => !help(x)).map(row),
      el('b', {}, say('Your marks, notes and progress')), syncing(),
      row([say('Back up my changes'), backup]), button(say('Load a backup'), () => file.click()), file,
      el('p', {}, saved() ? say('Last backup: {day}.', { day: date(saved()) }) : say('You have not made a backup yet.')),
      el('b', {}, say('Help')), row([say('How this study base works'), () => guide()]), ...extras.filter(help).map(row)), gear, say('Settings'));
    gear.setAttribute('aria-expanded', true);
  }
  /** A day, such as December 23 or 12月23日, and a time of the day. */
  const date = (time) => new Date(time).toLocaleDateString(document.documentElement.lang, { day: 'numeric', month: 'long' });
  const clock = (time) => new Date(time).toLocaleTimeString(document.documentElement.lang, { hour: 'numeric', minute: '2-digit' });

  // ---------- the same on every device: sync.js does the work. It only loads when that is set up, or about to be ----------
  const SYNC = 'notes-sync', SYNCED = 'notes-synced', sync = () => bring('assets/sync.js').then(() => window.notesSync);
  const linked = () => { try { return !!JSON.parse(localStorage.getItem(SYNC))?.key; } catch { return false; } };
  /** Whether the other devices have what is here, so that a backup can wait. */
  const synced = () => { try { return linked() && Date.now() - localStorage.getItem(SYNCED) < 7 * 864e5; } catch { return false; } };
  const failed = () => toast(say('That did not load. Check your connection and try again.'));
  const syncing = () => {
    const box = el('div', { className: 'sync' }, el('p', {}, linked() ? say('Syncing…') : say('They are kept in this browser only. With sync, they are the same on all your devices.')));
    if (linked()) sync().then((s) => s.show(box)).catch(() => { box.textContent = say('That did not load. Check your connection and try again.'); }); else box.append(el('div', { className: 'choices' }, button(say('Set up sync'), () => { close(); sync().then((s) => s.setup()).catch(failed); }, 'main')));
    return box;
  };
  /** A link from another device ends in #sync= and the key. The key leaves the address at once. */
  const invited = () => {
    if (!location.hash.startsWith('#sync=')) return;
    const words = location.hash;
    history.replaceState(null, '', location.pathname + location.search);
    sync().then((s) => s.invite(words)).catch(failed);
  };
  invited();
  addEventListener('hashchange', invited);
  if (linked()) sync().catch(() => { /* what is new here waits for the next page */ });

  // ---------- the intro of the study base: help.js ----------
  const guide = (switched = false) => bring('assets/help.js').then(() => window.notesHelp.open(() => leave(true), switched)).catch(failed);

  // ---------- another language: the page is built again, and comes back where it was, with the settings or the intro open ----------
  const STAY = 'notes-stay';
  let again = null; // what the page remembered before it was built again
  try { again = JSON.parse(sessionStorage.getItem(STAY)); sessionStorage.removeItem(STAY); if (again?.page !== location.pathname) again = null; } catch { /* starts at the top */ }
  const leave = (help = false) => { try { sessionStorage.setItem(STAY, JSON.stringify({ page: location.pathname, help, ...api.spot?.() })); } catch { /* as above */ } };
  if (again) { const show = () => { if (!gear.isConnected) return setTimeout(show, 50); if (again.help) return guide(true); panel(); pop.querySelector('.languages [aria-pressed="true"]')?.focus(); }; setTimeout(show); }
  /** What a page adds to the settings: [label, action], and 'help' if it belongs there. shell.js puts the button itself where it belongs. */
  const settings = (...more) => { extras.push(...more); if (editbar.isConnected) return; document.body.append(editbar); };

  // ---------- stars, highlights and notes on paragraphs ----------
  const BLOCKS = '.rcard p, .rcard li, .rcard dd, .rcard figure, .rcard .tablewrap, .rulesbox p, .rulesbox li, .sum';
  const tidy = (s) => s.replace(/\s+/g, ' ').trim();
  /** The words by which a paragraph is known. A drawing is known by its description, without the places of its atoms. */
  const wordsOf = (node) => tidy((node.matches('figure') && [...node.querySelectorAll('[data-draw]')].map((d) => d.dataset.draw.replace(/(?:;\s*)?\bat(?:\s+-?[\d.]+(?:,-?[\d.]+)+)+/g, '').replace('{}', '')).join(' ')) || node.textContent || node.querySelector('svg')?.getAttribute('aria-label') || '');
  const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return (h >>> 0).toString(36); };
  /** Lets the reader mark the paragraphs of a page. `list` is the place in the index that shows all marks. `more` is one more thing
      to do with a paragraph: [picture, words, action]. */
  function annotate(main, here, list, more = null) {
    const blocks = new Map(), texts = new Map(), labels = new Map(), owner = new Map(), times = {};
    for (const node of main.querySelectorAll(BLOCKS)) {
      const words = node.english ?? wordsOf(node); // on a Chinese page build.js has left the English here, so a mark stands on both pages
      if (!words) continue;
      const h = 'p' + hash(words), id = (times[h] = (times[h] ?? 0) + 1) > 1 ? `${h}-${times[h]}` : h;
      node.dataset.p = id;
      node.id ||= id;
      blocks.set(id, node);
      texts.set(id, words);
      const title = () => tidy(node.closest('.ex, .rv, .rcard').querySelector('h3, h4')?.textContent ?? '');
      labels.set(id, node.matches('figure') ? say('Drawing in “{title}”', { title: title() }) : node.matches('.tablewrap') ? say('Table in “{title}”', { title: title() }) : tidy(node.textContent));
    }
    const jump = (node) => {
      dispatchEvent(new CustomEvent('show-node', { detail: node }));
      if (!node.offsetParent) dispatchEvent(new Event('show-everything')); // it may be filtered out
      node.closest('.ans[hidden]')?.closest('.q').querySelector('.reveal').click();
      node.scrollIntoView({ block: 'center' });
      node.classList.remove('flash'); void node.offsetWidth; node.classList.add('flash');
    };
    const update = (id, edit) => change((m) => {
      const all = (m.marks[here] ??= {}), old = owner.get(id) ?? id, x = { ...all[old], t: trim(texts.get(id), 200), u: Date.now() };
      fresh = blocks.get(id);
      edit(x);
      delete all[old];
      if (x.s || x.c || x.n || x.h?.length) all[id] = x;
      if (!Object.keys(all).length) delete m.marks[here];
    });
    const get = (id) => mine.marks[here]?.[owner.get(id) ?? id] ?? {};
    const write = (id) => {
      const x = get(id), put = (text) => update(id, (m) => { // it may have changed on another device while the box was open
        const n = (m.n ?? '') === (x.n ?? '') ? text : both(m.n, text);
        if (n) m.n = n; else delete m.n;
      });
      hide();
      ask({ near: blocks.get(id), label: say('My note'), value: x.n ?? '', rows: 4, draft: `${here}#${id}`, save: put, reset: x.n && { label: say('Delete'), go: () => { put(''); toast(say('Your note was deleted.'), [[say('Undo'), () => put(x.n)]]); } } });
    };

    // Highlighted words are painted with the browser's own highlights, so the text itself stays untouched. They are kept as the
    // words and their count in the paragraph: the second "carbon", say.
    const inked = window.CSS?.highlights && window.Highlight ? Object.fromEntries(INKS.map((c) => { const h = new Highlight(); CSS.highlights.set(`ink-${c}`, h); return [c, h]; })) : null;
    let phrases = []; // { id, k, range, x }
    const letters = (node) => {
      const list = [], walk = document.createTreeWalker(node, 4, (t) => (t.parentElement.closest('.my-note') ? 2 : 1));
      let text = '';
      while (walk.nextNode()) { list.push([text.length, walk.currentNode]); text += walk.currentNode.data; }
      const at = (k) => { let i = list.length - 1; while (i > 0 && list[i][0] > k) i--; return [list[i][1], k - list[i][0]]; };
      return { text, list, at };
    };
    const paintPhrases = () => {
      if (!inked) return;
      Object.values(inked).forEach((h) => h.clear());
      phrases = [];
      for (const [at, id] of owner) for (const x of mine.marks[here]?.[id]?.h ?? []) {
        const { text, at: spot } = letters(blocks.get(at));
        const place = (all, words) => { let k = -1; for (let n = 0; n <= x.k; n++) { const found = all.indexOf(words, k + 1); if (found < 0) break; k = found; } return k; };
        const exact = place(text, x.q), k = exact < 0 ? place(text.toLowerCase(), x.q.toLowerCase()) : exact; // a small letter may have become a capital
        if (k < 0) continue; // the words are gone
        const range = new Range();
        range.setStart(...spot(k));
        const [last, end] = spot(k + x.q.length - 1);
        range.setEnd(last, end + 1);
        inked[x.c].add(range);
        phrases.push({ id: at, range, x });
      }
    };
    /** What is selected, cut at the borders of the paragraphs. */
    const chosen = () => {
      const s = getSelection();
      if (!inked || s.isCollapsed || !s.rangeCount || !main.contains(s.anchorNode) || !main.contains(s.focusNode)) return [];
      const r = s.getRangeAt(0), found = [];
      for (const [id, node] of blocks) {
        if (!r.intersectsNode(node) || [...node.querySelectorAll('[data-p]')].some((inner) => r.intersectsNode(inner)) || node.matches('figure')) continue;
        const { text, list } = letters(node);
        let from = -1, to = -1;
        for (const [start, t] of list) {
          if (!r.intersectsNode(t)) continue;
          const a = t === r.startContainer ? r.startOffset : 0, b = t === r.endContainer ? r.endOffset : t.data.length;
          if (b <= a) continue;
          if (from < 0) from = start + a;
          to = start + b;
        }
        const raw = text.slice(from, to), q = raw.trim();
        if (from < 0 || q.length < 2) continue;
        from += raw.indexOf(q);
        let k = 0;
        for (let at = text.indexOf(q); at >= 0 && at < from; at = text.indexOf(q, at + 1)) k++;
        found.push({ id, q, k });
      }
      return found;
    };
    const inkWords = (c) => {
      for (const { id, q, k } of picked) update(id, (x) => {
        const same = (x.h ?? []).find((p) => p.q === q && p.k === k);
        x.h = (x.h ?? []).filter((p) => p !== same);
        if (same?.c !== c) x.h.push({ q, k, c });
        if (!x.h.length) delete x.h;
      });
      getSelection().removeAllRanges();
      hide();
    };

    // On a wide screen the reader's notes stand beside the text, next to what they belong to. Only a section that has some gives
    // them room. The handle at the edge folds them: then they stand below their paragraphs, as on a small screen.
    const roomy = matchMedia('(min-width: 1340px)'), MARGIN = 'notes-margin';
    const beside = new Map(); // a note, and the paragraph it belongs to
    let waiting = 0, shut = false, fresh = null; // `fresh` is the paragraph that was marked last
    try { shut = localStorage.getItem(MARGIN) === 'fold'; } catch { /* open */ }
    const handle = button(el('span', {}, say('My notes')), () => { shut = !shut; try { localStorage.setItem(MARGIN, shut ? 'fold' : 'open'); } catch { /* for this page only */ } arrange(); }, 'drawer');
    handle.append(picture('<path d="M9 5l7 7-7 7"/>'));
    document.body.append(handle);
    /** Does something that changes the height of the text, and keeps what the reader looks at in its place. */
    const steady = (work) => {
      const top = (n) => n.getBoundingClientRect().top, seen = (n) => n?.offsetParent && top(n) >= 0 && top(n) < innerHeight, busy = document.activeElement;
      const node = [fresh, main.contains(busy) && busy, ...beside.values()].find(seen) ?? [...blocks.values()].find((n) => seen(n) && top(n) > innerHeight * 0.2), was = node && top(node);
      fresh = null;
      work();
      if (node && Math.abs(top(node) - was) > 1) scrollBy({ top: top(node) - was, behavior: 'instant' });
    };
    const arrange = () => {
      waiting = 0;
      const rooms = new Map(); // a section, and its notes that can be seen
      if (roomy.matches && !shut) for (const [n, node] of beside) if (n.offsetParent) { const s = n.closest('main > section'); rooms.set(s, [...(rooms.get(s) ?? []), { n, node }]); }
      handle.hidden = !roomy.matches || !beside.size;
      aria(handle, { expanded: !shut }).title = shut ? say('Show my notes beside the text') : say('Fold: my notes go below their paragraphs');
      const turned = [...main.querySelectorAll(':scope > section')].filter((s) => s.matches('.noted') !== rooms.has(s));
      if (turned.length) steady(() => turned.forEach((s) => { s.classList.toggle('noted'); s.style.paddingBottom = ''; }));
      for (const [section, notes] of rooms) {
        const box = section.getBoundingClientRect(), edge = box.right - 228;
        let low = -Infinity;
        for (const { n, y, h, host } of notes.map(({ n, node }) => ({ n, y: node.getBoundingClientRect().top, h: n.offsetHeight, host: n.offsetParent.getBoundingClientRect() })).sort((a, b) => a.y - b.y)) {
          const top = Math.max(y, low);
          n.style.top = `${top - host.top}px`;
          n.style.left = `${edge - host.left}px`;
          low = top + h + 12;
        }
        const spare = low - 40 - (box.bottom - (parseFloat(section.style.paddingBottom) || 0)); // a long last note must not reach the next section
        section.style.paddingBottom = spare > 0 ? `${Math.ceil(spare)}px` : '';
      }
    };
    const tidyUp = () => { waiting ||= requestAnimationFrame(arrange); };
    roomy.addEventListener('change', tidyUp);
    new ResizeObserver(tidyUp).observe(main);

    // Drawings that were pasted pictures until December 2026 were known by the words in the picture. moved.json says which drawing each of them is now.
    const old = Object.keys(mine.marks[here] ?? {}).filter((id) => !blocks.has(id));
    if (old.length) fetch(MOVED).then((r) => r.json()).then((all) => {
      const moves = old.map((id) => [id, all[here]?.[id]]).filter(([, to]) => blocks.has(to));
      if (moves.length) change((m) => { for (const [id, to] of moves) if (m.marks[here]?.[id]) { m.marks[here][to] ??= { ...m.marks[here][id], t: trim(texts.get(to), 200) }; delete m.marks[here][id]; } });
    }).catch(() => {}); // without a connection they wait for the next time
    const paintMarks = () => {
      beside.clear();
      main.querySelectorAll('.my-note').forEach((n) => n.remove());
      main.querySelectorAll('.starred, [data-ink]').forEach((n) => { n.classList.remove('starred'); delete n.dataset.ink; });
      owner.clear();
      const rows = Object.entries(mine.marks[here] ?? {}).map(([id, x]) => {
        const near = blocks.has(id) ? id : likest(x.t ?? '', texts, 200), twin = near?.split('-')[0] + (/-\d+$/.exec(id)?.[0] ?? ''); // the second of two equal lines stays the second
        const at = blocks.has(twin) ? twin : near, node = blocks.get(at);
        if (node) {
          owner.set(at, id);
          node.classList.toggle('starred', !!x.s);
          if (x.c) node.dataset.ink = x.c;
          if (x.n) {
            const note = aria(button('', () => write(at), 'my-note'), { label: say('My note: {note}. Edit', { note: x.n }) });
            note.innerHTML = inline(x.n);
            if (node.matches('li, dd')) (node.querySelector(':scope > div') ?? node).append(note); else node.after(note);
            beside.set(note, node);
            api.math?.(note);
          }
        }
        return { id, x, node, words: node ? labels.get(at) : x.t };
      }).sort((a, b) => (!a.node || !b.node ? !!b.node - !!a.node : a.node.compareDocumentPosition(b.node) & 4 ? -1 : 1));
      list.hidden = !rows.length;
      list.replaceChildren(el('summary', {}, say('My marks ({n})', { n: rows.length })), el('ol', { className: 'toc' }, ...rows.map(({ id, x, node, words }) => {
        const label = el('span', { innerHTML: inline(trim(x.n || (!x.c && !x.s && x.h?.map((p) => p.q).join(' … ')) || words || '', 80)) });
        const signs = el('span', { className: 'signs' }, x.s ? '★' : '', ...[...new Set([x.c, ...(x.h ?? []).map((p) => p.c)])].filter(Boolean).map((c) => el('i', { className: `dot ${c}` })), x.n ? '✎' : '');
        if (node) return el('li', {}, el('a', { href: `#${node.id}`, onclick: (e) => { e.preventDefault(); jump(node); } }, signs, label));
        label.prepend(say('No longer in the text:'), say(' '));
        return el('li', { className: 'lost' }, signs, label, button(say('Delete'), () => change((m) => { delete m.marks[here][id]; })));
      })));
      api.math?.(list);
      paintPhrases();
      if (current) press();
      tidyUp();
    };

    // the little bar next to a paragraph: on a computer when the mouse is over it, on a phone after a tap
    let current = null, timer = 0, touch = false, picked = []; // `picked` are selected words
    const star = aria(button('★', () => update(current, (x) => { if (x.s) delete x.s; else x.s = 1; }), 'star whole'), { label: say('Star') });
    const COLORS = { yellow: say('Highlight in yellow'), green: say('Highlight in green'), blue: say('Highlight in blue'), pink: say('Highlight in pink') };
    const inks = INKS.map((c) => aria(button(el('i', { className: `dot ${c}` }), () => (picked.length ? inkWords(c) : update(current, (x) => { if (x.c === c) delete x.c; else x.c = c; }))), { label: COLORS[c] }));
    const pen = aria(button('✎', () => write(current), 'whole'), { label: say('Write a note') });
    const extra = more ? [aria(button(more[0], () => { const node = blocks.get(current); hide(); more[2](node); }, 'whole'), { label: more[1] })] : [];
    const bar = aria(el('div', { className: 'markbar', hidden: true }, star, ...inks, pen, ...extra), { role: 'toolbar', label: say('Mark this paragraph') });
    for (const b of bar.children) b.title = b.getAttribute('aria-label');
    const press = () => { const x = get(current); star.setAttribute('aria-pressed', !!x.s); const c = picked.length ? mine.marks[here]?.[owner.get(picked[0].id) ?? picked[0].id]?.h?.find((p) => p.q === picked[0].q && p.k === picked[0].k)?.c : x.c; inks.forEach((b, i) => b.setAttribute('aria-pressed', c === INKS[i])); bar.classList.toggle('words', picked.length > 0); };
    const hide = () => { main.querySelectorAll('.aimed').forEach((n) => n.classList.remove('aimed')); bar.hidden = true; current = null; picked = []; };
    /** The bar for selected words stands right above them. */
    let clicked = false; // the bar was called by a click on highlighted words, not by a selection
    const showWords = (words, r, click = false) => {
      clearTimeout(timer);
      picked = words;
      clicked = click;
      current = words[0].id;
      press();
      bar.hidden = false;
      bar.classList.remove('upright');
      const w = bar.offsetWidth, h = bar.offsetHeight, over = r.top - h - (touch ? 56 : 8); // a phone puts its own menu directly above
      bar.style.left = `${Math.max(8, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 8))}px`;
      bar.style.top = `${touch ? Math.min(r.bottom + 28, innerHeight - h - 8) : over >= 8 ? over : r.bottom + 8}px`;
    };
    let choosing = 0;
    document.addEventListener('selectionchange', () => {
      clearTimeout(choosing);
      choosing = setTimeout(() => {
        if (pop || document.body.classList.contains('editing')) return;
        const words = chosen();
        if (words.length) showWords(words, getSelection().getRangeAt(0).getBoundingClientRect()); else if (picked.length && !clicked && getSelection().isCollapsed) hide();
      }, 180);
    });
    /** `keys`: called from the keyboard, where the arrows expect the buttons side by side. */
    const show = (node, keys = false) => {
      clearTimeout(timer);
      main.querySelectorAll('.aimed').forEach((n) => n.classList.remove('aimed'));
      if (pop || document.body.classList.contains('editing')) return;
      if (picked.length || (current === node.dataset.p && !bar.hidden)) return;
      current = node.dataset.p;
      press();
      bar.hidden = false;
      const r = node.getBoundingClientRect(), section = node.closest('section'), edge = section.getBoundingClientRect().right;
      const slim = !touch && !keys && !section.matches('.noted') && document.documentElement.clientWidth - edge >= 46; // upright, in the narrow strip beside the text
      bar.classList.toggle('upright', slim);
      const w = bar.offsetWidth, h = bar.offsetHeight, right = !touch && r.right + 12 + w <= innerWidth - 8, over = r.top - h - 4;
      bar.style.left = `${slim ? edge + 3 : right ? r.right + 24 : Math.max(8, Math.min(r.right, innerWidth - 8) - w)}px`;
      bar.style.top = `${Math.max(8, slim ? Math.min(r.top - 4, innerHeight - h - 8) : right ? r.top - 4 : over >= 8 ? over : Math.min(r.bottom + 4, innerHeight - h - 8))}px`;
    };
    const later = () => { clearTimeout(timer); if (!picked.length) timer = setTimeout(hide, 450); };
    addEventListener('pointerdown', (e) => { if (clicked && picked.length && !bar.contains(e.target) && !main.contains(e.target)) hide(); touch = e.pointerType !== 'mouse'; if (touch && !bar.hidden && !bar.contains(e.target) && !e.target.closest?.('[data-p]')) hide(); }, true);
    main.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; touch = false; const node = e.target.closest('[data-p]'); if (node) show(node); else later(); });
    main.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && later());
    bar.addEventListener('pointerenter', () => clearTimeout(timer));
    bar.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && later());
    main.addEventListener('click', (e) => { // a click on highlighted words brings their colors back
      if (!getSelection().isCollapsed || e.target.closest('a, button')) return;
      const hit = phrases.find(({ range }) => [...range.getClientRects()].some((r) => e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom));
      if (!hit) { if (picked.length) hide(); return; }
      e.stopImmediatePropagation();
      showWords([{ id: hit.id, q: hit.x.q, k: hit.x.k }], hit.range.getBoundingClientRect(), true);
    });
    main.addEventListener('click', (e) => {
      if (!touch || e.target.closest('a, button, input, select') || !getSelection().isCollapsed) return;
      const node = e.target.closest('[data-p]');
      if (node && node.dataset.p !== current) show(node); else hide();
    });
    addEventListener('scroll', hide, { passive: true });
    bar.addEventListener('pointerdown', (e) => e.preventDefault()); // the selection stays
    bar.addEventListener('mousedown', (e) => e.preventDefault());
    document.body.append(bar);
    addEventListener('keydown', (e) => { // m: the bar for the paragraph nearest to the middle, then the arrow keys
      if (!bar.hidden && bar.contains(document.activeElement)) {
        const stops = [...bar.children], at = stops.indexOf(document.activeElement), step = { ArrowRight: 1, ArrowLeft: -1 }[e.key], move = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (e.key === 'Escape') { hide(); return; }
        if (!step && !move) return;
        e.preventDefault();
        if (step) return stops[(at + step + stops.length) % stops.length].focus();
        const all = [...blocks.values()].filter((n) => n.offsetParent), node = all[all.findIndex((n) => n.dataset.p === current) + move];
        if (node) { const x = at; node.scrollIntoView({ block: 'center' }); setTimeout(() => { show(node, true); stops[x].focus({ preventScroll: true }); node.classList.add('aimed'); }, 60); }
        return;
      }
      if (e.key !== 'm' || e.metaKey || e.ctrlKey || e.altKey || pop || e.target.closest?.('input, textarea, select, dialog')) return;
      const middle = innerHeight * 0.4, near = [...blocks.values()].filter((n) => n.offsetParent).map((n) => ({ n, d: Math.abs(n.getBoundingClientRect().top - middle) })).reduce((a, b) => (b.d < a.d ? b : a), { d: Infinity }).n;
      if (!near) return;
      e.preventDefault();
      show(near, true);
      star.focus({ preventScroll: true });
      near.classList.add('aimed');
    });
    watch(paintMarks, (mine) => mine.marks[here]);
    return {
      jump,
      /** Where a mark stands whose line was corrected since: the page of all marks still calls it by its old id. */
      where: (id) => blocks.get([...owner].find(([, was]) => was === id)?.[0]),
      /** Once formulas are drawn in a part of the page, the letters of its paragraphs have moved, and what is highlighted has to be found again. */
      repaint: (part) => { if ([...owner].some(([at, id]) => mine.marks[here]?.[id]?.h && part.contains(blocks.get(at)))) paintPhrases(); },
      /** The paragraph inside a card that has most of the words. */
      find: (card, words) => [...blocks.values()].filter((node) => card.contains(node)).map((node) => ({ node, n: words.filter((w) => node.textContent.toLowerCase().includes(w)).length })).reduce((a, b) => (b.n > a.n ? b : a), { node: null, n: 0 }).node };
  }

  const api = { KATEX, BLOCKS, wordsOf, toast, trim, el, aria, button, picture, inline, title, seal, stamp, cover, tint, settings, ask, likest, annotate, download, change, place, take, clean, both, watch, saved, backup, synced, date, clock, folded, gear, hash, close, popup: open, rate, follow, due, next, day, study, again, get mine() { return mine; } };
  return api;
})();
