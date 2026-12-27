/* What every note does: text to page, the index, views and progress, answers, search, drawings, math.
   The style menu and dark mode switch come from theme.js. Notes load both files and add no scripts of their own. */
(async () => {
  const root = new URL('../', document.currentScript.src).href, home = `${root}index.html`;
  const main = document.querySelector('main');
  const text = (node) => node?.textContent.trim() ?? '';
  const [folder, file] = location.pathname.split('/').slice(-2), here = `${folder}/${file}`;
  const book = file.startsWith('notebook-') && file.slice(9); // a page of the notebook: the note it belongs to

  // A reload and the Back button come back to the line that stood at the top. A browser would remember pixels, but the page grows while it is built.
  const SPOTS = 'notes-spots', spots = () => { try { return JSON.parse(sessionStorage.getItem(SPOTS)) ?? {}; } catch { return {}; } };
  const stood = performance.getEntriesByType('navigation')[0]?.type === 'navigate' ? null : spots()[here];
  history.scrollRestoration = 'manual';

  // Everything is asked for at once. A long note keeps each section in a file of its own, listed in data-parts.
  const written = main.querySelector('script[type="text/note"]'), files = (written?.dataset.parts ?? '').split(/\s+/).filter(Boolean);
  const missing = (name, why) => `# ${name}\n## ${say('This section did not load')}\n${why}`;
  const texts = Promise.all(files.map((name) => fetch(name)
    .then((r) => (r.ok ? r.text() : missing(name, say('The file {name} is missing.', { name }))))
    .catch(() => missing(name, say('Long notes only work on the website, not when the file is opened directly.')))));
  window.bilingual?.of(here);
  // reader.js holds what this page shares with the homepage; catalog.js knows the course and its other notes
  await bring('assets/reader.css', 'assets/study.css', 'catalog.js', 'links.js', ...['reader', 'study', 'connect', 'build', 'shell'].map((name) => `assets/${name}.js`), ...(book ? ['assets/notebook.css', 'assets/notebook.js'] : [])).catch(() => { /* a note also stands without the catalog */ });
  const { el, aria, button, inline, title: named, seal, cover, change, watch, hash, due, study, trim } = window.reader;
  const { search: find, seek, seat, icon, small } = window.shell;
  cover(document.documentElement, folder); // the whole page wears the color of its course
  const course = window.CATALOG?.courses.find((c) => c.id === folder), entry = course?.notes.find((note) => note.file === (book || file));
  const listed = !!entry && !book; // only what the catalog has is on the map
  /** The same heading in another place, such as the index: it changes along. */
  const twin = (node, tag = 'span') => (node?.dataset.key ? named(el(tag), node.dataset.key, node.dataset.src, false, node.show) : el(tag, {}, ...(node ? [...node.cloneNode(true).childNodes] : [])));

  const build = window.noteBuild(root);
  let about = '', source = '';
  if (written) {
    source = [written.textContent, ...await texts].join('\n');
    const made = await build.pageOf(source, here);
    about = made.about;
    main.replaceChildren(...made.page);
    if (window.CHINESE || book) document.title = sayTitle(made.title) + (book ? ` | ${say('Notebook')}` : '');
  }
  const hero = main.querySelector('.hero');
  build.answers(main, here);

  // ---------- parts: number ranges and the tiles under the title ----------
  const parts = [...main.querySelectorAll(':scope > .partdiv')];
  const tiles = el('div', { className: 'fmt' });
  parts.forEach((part, n) => {
    part.id ||= `part${n + 1}`;
    const numbers = [];
    for (let s = part.nextElementSibling; s && !s.matches('.partdiv'); s = s.nextElementSibling) {
      if (s.matches('section')) numbers.push(text(s.querySelector('.part')));
    }
    const many = numbers.length > 1, range = { from: numbers[0], to: numbers.at(-1) };
    const [label, ...covers] = (part.querySelector('.pk').dataset.now ?? '').split(' · ');
    if (!part.querySelector('.sub')) part.append(el('p', { className: 'sub' }, many ? say('Sections {from}–{to}', range) : say('Section {from}', range)));
    tiles.append(el('a', { className: 'tile', href: '#' + part.id },
      el('span', { className: 'tn' }, label, say(', '), many ? say('sections {from}–{to}', range) : say('section {from}', range)),
      twin(part.querySelector('h2'), 'b'),
      el('span', { textContent: covers.join(', ') })));
  });
  if (parts.length > 1) hero.querySelector('.lead').after(tiles);

  // ---------- under the title: what to show, how far the reader is, how the page works ----------
  const sections = [...main.querySelectorAll('section:not(.scope)')];
  const doneKey = (section) => hash(section.querySelector('h2').dataset.src);
  /** Its heading, as it is stored: the reader's own, or the one of the note. */
  const headline = (node) => { const h = node?.querySelector('h1, h2, h3'); return h ? window.reader.mine.titles[h.dataset.key] ?? h.dataset.src ?? '' : ''; };
  const VIEWS = book ? { all: say('Read'), recall: say('Recall') } : { all: say('Read'), copy: say('Key points'), practice: say('Questions') };
  const viewers = [];
  const setView = (view) => {
    main.dataset.view = view;
    document.querySelector('.sidebar')?.setAttribute('data-view', view);
    viewers.forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === view));
    try { sessionStorage.setItem('notes-view', view); } catch { /* the next note opens in full */ }
  };
  const viewSwitch = () => aria(el('div', { className: 'views' }, ...Object.entries(VIEWS).map(([view, label]) => {
    const b = button(label, () => { const at = scrollY > hero.offsetHeight; setView(view); if (at) { scrollTo(0, 0); where(); } });
    b.dataset.view = view;
    viewers.push(b);
    return b;
  })), { role: 'group', label: say('What to show') });
  addEventListener('show-everything', () => setView('all'));

  const drawn = [...main.querySelectorAll('[data-draw]')].some((d) => / \| \d+:/.test(d.dataset.draw)) || main.querySelector('svg [stroke="var(--arrow)"]');
  const ink = (color, label) => { const mark = el('span', { className: 'sw' }); mark.style.setProperty('--c', `var(--${color})`); return el('li', {}, mark, label); };
  const howto = el('details', { className: 'howto' }, el('summary', {}, say('How this page works')), el('ul', {},
    ...(book ? [
      el('li', {}, say('One sheet for each section of the course note, with the same number. Copy it by hand after you have read that section.')),
      el('li', {}, say('The questions stand in the margin and the notes beside them. “Recall” covers the notes: answer first, then click the lines to look.'))] : []),
    listed && entry.notebook ? el('li', {}, say('“Notebook” has this whole note in short form, to copy by hand.')) : '',
    main.querySelector('.copy') ? ink('copy', book ? say('What stands in a red frame is worth knowing by heart.') : say('Everything in a red frame is worth writing down by hand. “Key points” shows only these.')) : '',
    drawn ? ink('arrow', say('Curved arrows in this color show where a pair of electrons goes.')) : '',
    ink('move', say('This color in a drawing marks the part to look at.')),
    el('li', {}, say('Point at a paragraph, or tap it on a phone, to star it, highlight it or write a note next to it. Select a few words to highlight only those.')),
    el('li', {}, say('On a wide screen, the handle beside the index hides it. The same handle at the left edge pulls it out when you need it, and it goes back once you have chosen a section.')),
    el('li', {}, say('On a wide screen your notes stand beside the text. The handle at the right edge folds them, and then they stand below their paragraphs.')),
    book ? '' : el('li', {}, say('Rate each answer. What went well comes back after 1, 3, 7, 16 and 35 days, and the homepage tells you when.')),
    el('li', {}, say('Press / to search every note, and ? for all shortcuts.')),
    about ? el('li', { innerHTML: inline(about) }) : ''));
  const progress = () => {
    const node = el('p', { className: 'progress' });
    watch((mine) => {
      const all = mine.done[here] ?? {}, n = sections.filter((s) => all[doneKey(s)]).length;
      node.replaceChildren(aria(el('span', { className: 'ticks' }, ...sections.map((s) => el('i', { className: all[doneKey(s)] ? 'on' : '' }))), { hidden: true }), n ? say('{n} of {all} done', { n, all: sections.length }) : plural(sections.length, 'section'));
    });
    return node;
  };
  const notebook = (section) => el('a', { className: 'plain', href: `notebook-${file}${section ? `#${section.id}` : ''}` }, icon('notebook'), say('Notebook'));
  hero.append(el('div', { className: 'desk' }, listed ? el('a', { className: 'plain', href: `${root}map.html#${here}` }, icon('map'), say('On the map')) : '',
    book ? el('a', { className: 'plain', href: book }, icon('read'), say('Course note')) : entry?.notebook ? notebook() : ''), howto);

  // ---------- the end of a section: tick it off, go on ----------
  sections.forEach((section, i) => {
    const key = doneKey(section), next = sections[i + 1];
    const tick = button('', () => change((m) => {
      const all = (m.done[here] ??= {});
      if (all[key]) delete all[key]; else { all[key] = 1; study(m, 5); }
      if (!Object.keys(all).length) delete m.done[here];
    }), 'tick');
    watch((mine) => {
      const done = !!mine.done[here]?.[key];
      tick.setAttribute('aria-pressed', done);
      tick.textContent = book ? (done ? say('Written down') : say('Mark as written down')) : done ? say('Section done') : say('Mark this section as done');
      section.classList.toggle('finished', done);
    });
    section.append(el('div', { className: 'sec-end' }, tick, listed && entry.notebook && !/^(exam-style|honors) problems$/i.test(section.querySelector('h2').dataset.src) ? notebook(section) : '', next ? el('a', { href: `#${next.id}` }, say('Go on to'), say(' '), twin(next.querySelector('h2'))) : ''));
  });

  // ---------- index ----------
  const nav = el('nav');
  const marks = el('details', { className: 'side-fold my-marks', hidden: true });
  const again = el('details', { className: 'side-fold again', hidden: true });
  const corner = el('span', { className: 'corner' });
  const kicker = (hero.querySelector('.kicker').dataset.now ?? '').split(' · ')[0];
  const lane = el('div', { className: 'side-list' }, marks, again, nav);
  const handle = aria(button(icon('back'), (e) => { slide(!e.detail); if (e.detail) handle.blur(); }, 'drawer'), { controls: 'sidebar' }); // after a click, the space bar scrolls the note again
  handle.prepend(el('span', {}, say('Index')));
  const side = el('aside', { className: 'sidebar', id: 'sidebar' }, handle,
    el('div', { className: 'side-top' },
      el('div', { className: 'side-bar' }, el('a', { className: 'side-head', href: home + (course ? `#${course.id}` : ''), title: say('All courses') },
        seal(el('span', { className: 'seal' }), folder, course?.seal ?? document.documentElement.dataset.seal ?? '学'),
        el('div', {}, named(el('b'), `name:${folder}`, course?.name || kicker || say('All courses')), named(el('span'), `sub:${folder}`, [course?.code, course?.term].filter(Boolean).join(' · ') || say('All courses'), true, (html) => html.replace(/ · /g, '<i class="gap"></i>')))), corner),
      twin(hero.querySelector('h1'), 'span'), progress()),
    viewSwitch(), seek(), lane, el('button', { type: 'button', className: 'menu-row keep', onclick: () => tuck(false) }, icon('dock'), say('Keep the index open')));
  side.querySelector('.side-top').children[1].className = 'side-note';
  side.setAttribute('aria-label', say('Index'));

  // the finished page as one file, for reading offline or importing into Benzene
  const saveFile = async () => {
    const sheets = [`${root}assets/styles/clear.css`, ...[...document.querySelectorAll('link[rel="stylesheet"]:not(.style-sheet)')].map((l) => l.href).filter((url) => url.startsWith(root))]; // always in Clear: a file has no fonts and no pictures
    const css = (await Promise.all(sheets.map((url) => fetch(url).then((r) => r.text())))).join('\n').replace(/@import[^\n]*\n/g, '');
    const copy = document.documentElement.cloneNode(true);
    copy.querySelectorAll('script, link, dialog, .sidebar, .topbar, .tabs, .fold, .skip, .gear, .pop, .editbar, .markbar, .drawer, .toast, .reveal, .rate, .desk, .session, .sec-end, .ties, .howto, .frieze, .veil, .full, main > nav').forEach((n) => n.remove());
    copy.querySelectorAll('.my-note, .noted').forEach((n) => { n.removeAttribute('style'); n.classList.remove('noted'); });
    copy.classList.remove('paged');
    copy.querySelectorAll('.zh.shut').forEach((n) => n.classList.remove('shut'));
    copy.querySelector('main').removeAttribute('data-view');
    copy.querySelectorAll('.ans').forEach((n) => n.removeAttribute('hidden'));
    copy.querySelectorAll('.katex-html').forEach((drawn) => { // the file comes without KaTeX, so the browser draws the formulas from their MathML
      drawn.querySelectorAll('.sign').forEach((sign) => (sign.previousSibling ? drawn.after(sign) : drawn.parentNode.prepend(sign)));
      drawn.remove();
    });
    copy.querySelectorAll('svg .f-c').forEach((n) => { n.textContent = 'ℰ'; });
    for (const look of ['data-theme', 'data-plate']) copy.removeAttribute(look);
    copy.dataset.style = 'clear';
    copy.querySelector('head').append(el('style', { textContent: `${css}\n.shell { display: block; } .rcard { content-visibility: visible; }` }));
    window.reader.download(`${folder}-${file}`, 'text/html', '<!doctype html>\n' + copy.outerHTML);
  };

  const links = new Map();
  const link = (target, props, ...kids) => {
    const a = el('a', { href: '#' + target.id, ...props }, ...kids);
    links.set(target, a);
    return a;
  };
  const group = (...kids) => nav.appendChild(el('div', { className: 'tpart' }, ...kids));
  let list = null;
  for (const block of main.children) {
    if (block.matches('.scope')) {
      block.id ||= 'scope';
      group(link(block, { className: 'tpart-h' }, say('Start here'), twin(block.querySelector('h2, h3'), 'b')));
    } else if (block.matches('.partdiv')) {
      list = el('ol', { className: 'toc' });
      group(link(block, { className: 'tpart-h' }, twin(block.querySelector('.pk')), twin(block.querySelector('h2'), 'b')), list);
    } else if (block.matches('section')) {
      if (!list) group(list = el('ol', { className: 'toc' }));
      const cards = el('ol');
      for (const card of block.querySelectorAll('.rcard')) {
        const item = link(card, {}, twin(card.querySelector('h3')));
        const row = el('li', { className: card.querySelector('.practice') ? 'drill' : '' }, item);
        if (card.matches('.copy') || card.querySelector('.copy')) { item.append(el('span', { className: 'cdot', title: say('something to write down') })); row.classList.add('jot'); }
        cards.append(row);
      }
      const row = el('li', { className: 'sec' },
        link(block, {}, el('span', { className: 'pnum', textContent: text(block.querySelector('.part')) }), twin(block.querySelector('h2'))), cards);
      watch((mine) => row.classList.toggle('finished', !!mine.done[here]?.[doneKey(block)]));
      list.append(row);
    }
  }

  // a phone: at the top where you are and the way back, at the bottom what to show
  const now = el('span', { className: 'now' }, twin(hero.querySelector('h1')));
  const topbar = el('div', { className: 'topbar' }, aria(el('a', { className: 'lens', href: home + (course ? `#${course.id}` : '') }, icon('back')), { label: say('Back to the course') }), now, aria(button(icon('find'), () => search(), 'lens'), { label: say('Search every note') }));
  const tab = (name, label, view) => { const b = button(icon(name), () => { toggle(false); setView(view); scrollTo(0, 0); where(); }, 'tab'); b.append(label); b.dataset.view = view; viewers.push(b); return b; };
  let current = null; // the card or section being read
  const index = aria(button(icon('list'), () => toggle(!side.classList.contains('open')), 'tab'), { controls: 'sidebar' });
  index.append(say('Contents'));
  const tabs = aria(el('nav', { className: 'tabs' }, index, tab('read', VIEWS.all, 'all'), ...(book ? [tab('recall', VIEWS.recall, 'recall')] : [tab('keys', VIEWS.copy, 'copy'), tab('exam', VIEWS.practice, 'practice')])), { label: say('What to show') });
  /** After a change of view: the bar names what stands at the top now. */
  const inFull = () => !!book || main.dataset.view === 'all'; // the covers of a notebook hide the notes, not the page
  const where = () => {
    const leaf = inFull() && document.documentElement.matches('.paged') && hero.matches('.past') && main.querySelector(':scope > section.shown');
    now.replaceChildren(twin((leaf || hero).querySelector('h1, h2')));
    current = null;
  };
  // On a phone the index covers the note. On a wide screen it stands beside it. There the reader can tuck it away, so that the note has
  // the whole screen: then it comes out over the page when it is wanted, and goes back as soon as something is chosen.
  const frame = main.parentElement, INDEX = 'notes-index';
  const tucked = () => { try { return localStorage.getItem(INDEX) === 'fold'; } catch { return false; } };
  let from = null; // what had the focus before the index came out
  /** `keys`: from the keyboard, which goes on in the index, and later where it was before. */
  const toggle = (open, keys = false) => {
    const busy = document.activeElement, shown = open || !frame.matches('.tucked');
    side.classList.toggle('open', open);
    index.setAttribute('aria-expanded', open);
    aria(handle, { expanded: shown, label: handle.title = shown ? say('Hide the index') : say('Show the index') });
    if (open) from = busy;
    if (open && keys) (side.querySelector('.active') ?? nav.querySelector('a')).focus({ preventScroll: true });
    else if (!shown && busy !== handle && side.contains(busy)) { busy.blur(); if (keys) from?.focus({ preventScroll: true }); }
  };
  const tuck = (away) => {
    const at = spot();
    frame.classList.toggle('tucked', away);
    toggle(false);
    try { if (away) localStorage.setItem(INDEX, 'fold'); else localStorage.removeItem(INDEX); } catch { /* for this page only */ }
    back(at); // the text may be wider or narrower now
  };
  /** The handle, and the key i: beside the note it goes away, away it comes out, and out it goes back. */
  const slide = (keys = true) => (small.matches || frame.matches('.tucked') ? toggle(!side.matches('.open'), keys) : tuck(true));
  frame.classList.toggle('tucked', tucked());
  toggle(false);
  frame.addEventListener('click', (e) => side.contains(e.target) || toggle(false));
  main.before(cover(el('div', { className: 'frieze art' }, window.plate?.(folder) ?? ''), folder), side);
  for (const node of [side, topbar, tabs]) cover(node, folder); // a style may give them other colors than the page
  side.addEventListener('click', (e) => e.target.closest('a[href^="#"], .seek') && toggle(false));
  document.body.prepend(window.shell.skip(main), topbar);
  document.body.append(tabs);
  seat(corner, topbar);
  window.reader.settings([say('Save this note as a file'), saveFile]);

  // ---------- what a card has to do with other courses, and what the reader connected it with: it hangs from the card on a thread ----------
  const src = (node, tag) => node.querySelector(tag)?.dataset.src ?? '', cardsOf = (section) => [...section.querySelectorAll('.rcard')];
  const web = window.connect(root, { [here]: sections.map((section) => [src(section, 'h2'), 0, cardsOf(section).map((card) => src(card, 'h3'))]) });
  /** The card or section that a point of this note stands for. */
  const standing = (id) => { const { s, c } = web.spots.get(id) ?? {}; return s ? document.getElementById(c ? `s${s}-c${c}` : `s${s}`) : null; };
  const connect = (node) => {
    const section = node.closest('main > section:not(.scope)'), card = node.closest('.rcard'), titles = [section && src(section, 'h2'), card && src(card, 'h3')].filter(Boolean);
    web.tie(titles.map((_, i) => web.address([here, ...titles.slice(0, titles.length - i)].join(' | '))).concat(here));
  };
  const marking = window.reader.annotate(main, here, marks, listed && [icon('link'), say('Connect with another point'), connect]);
  const tied = (x) => {
    const own = web.isMine(x.there), course = web.courseOf(x.there), page = web.pageOf(x.there), name = own ? '' : web.courseName(course);
    const bead = own ? aria(el('span', { className: 'bead' }), { hidden: true }) : aria(seal(el('span', { className: 'seal', title: name }), course.id, course.seal), { role: 'img', label: name });
    const where = own ? [say('My own point')] : page === here ? [say('In this note')] : [...(page === x.there ? [] : [el('span', { innerHTML: inline(web.noteName(page)) })]), ...(course.id === folder ? [] : [aria(el('span', {}, name), { hidden: true })])];
    const row = el('div', { className: x.own ? 'tied own' : 'tied' }, bead, el('div', {}, el('a', { href: web.href(x.there), innerHTML: inline(web.title(x.there)) }), el('small', {}, ...where),
      x.why ? el('p', { innerHTML: inline(x.why) }) : '', x.n ? el('p', { className: 'mine' }, x.n) : '', x.own ? button(say('Change'), () => web.tie(x.here, x.there, x.own)) : ''));
    return own ? row : cover(row, course.id); // it wears the color of the course it leads to
  };
  if (listed) watch(() => {
    main.querySelectorAll('.ties').forEach((node) => node.remove());
    const groups = new Map(), rank = (x) => (x.own ? 0 : 100) + web.courses.indexOf(web.courseOf(x.there));
    for (const x of web.list().values()) if (x.own || x.kind === 'written') x.ends.forEach((id, i) => {
      const there = x.ends[1 - i];
      if (web.pageOf(id) === here && (web.isMine(there) || web.courseOf(there))) groups.set(id, [...(groups.get(id) ?? []), { ...x, here: id, there }]);
    });
    for (const [id, list] of groups) {
      const node = standing(id), way = aria(el('a', { className: 'to-map', href: web.chart(id), title: say('On the map') }, icon('map')), { label: say('On the map') });
      const box = aria(el('div', { className: 'ties' }, ...list.sort((a, b) => rank(a) - rank(b)).map(tied), way), { role: 'group', label: say('Related points') });
      if (node) (node.matches('section') ? node.querySelector('.sec-end').before(box) : node.append(box)); else if (id === here) hero.querySelector('.desk').after(box);
      window.reader.math?.(box);
    }
  }, ({ links, points, titles }) => [links, points, titles]);
  let view = new URLSearchParams(location.search).get('view') ?? '';
  try { if (!view && document.referrer.includes(`/courses/${folder}/`)) view = sessionStorage.getItem('notes-view') ?? ''; } catch { /* in full */ }
  let before = window.reader.again ?? stood; // the page was just built in the other language, or it was here before
  setView(before ? before.view : VIEWS[view] && !location.hash ? view : 'all'); // going through the key points of a course, the next note opens on them too

  // questions that did not work out yet, or that are due again
  watch((mine) => {
    const open = Object.entries(mine.tries[here] ?? {}).filter(([, x]) => due(x)).map(([id, x]) => ({ node: document.getElementById(id), x })).filter(({ node }) => node);
    again.hidden = !open.length;
    again.replaceChildren(el('summary', {}, say('To review ({n})', { n: open.length })), el('ol', { className: 'toc' }, ...open.map(({ node, x }) =>
      el('li', {}, el('a', { href: `#${node.id}` }, el('span', { className: 'qn' }, text(node.querySelector('.q-n'))), el('span', { innerHTML: inline(trim(node.dataset.shown ?? x.t, 90)) }))))));
    window.reader.math?.(again);
  });

  const search = () => { toggle(false); find(folder); };
  addEventListener('keydown', (e) => e.key === 'Escape' && !document.querySelector('.pop, dialog[open]') && toggle(false, true), true); // a window that stands over it goes first

  if (book) window.noteBook({ main, book, icon });
  window.noteStudy({ main, hero, here, root, course, build, setView, search, index: slide, book });

  // ---------- a phone shows one section at a time ----------
  const leaves = [...main.children].filter((n) => n.matches('section, .partdiv, footer, .turn'));
  const page = (section) => {
    const at = leaves.indexOf(section), first = leaves[at - 1]?.matches('.partdiv, .scope') ? at - 1 : at;
    leaves.forEach((n, i) => n.classList.toggle('shown', (i >= first && i <= at) || (section === sections[0] && n.matches('.scope')) || (section === sections.at(-1) && i > at)));
    hero.classList.toggle('past', section !== sections[0]);
  };
  const ensure = (node) => {
    let leaf = leaves.find((n) => n.contains(node));
    if (leaf?.matches('.partdiv')) leaf = leaves[leaves.indexOf(leaf) + 1];
    if (leaf?.matches('.scope')) leaf = sections[0];
    if (leaf && sections.includes(leaf) && !leaf.classList.contains('shown')) page(leaf);
  };
  const paging = () => { document.documentElement.classList.toggle('paged', small.matches && sections.length > 1); if (current) ensure(current); };
  page(sections[0]);
  addEventListener('show-node', (e) => ensure(e.detail));
  document.addEventListener('click', (e) => { // before the browser jumps
    const a = e.target.closest?.('a[href*="#"]');
    if (!a?.hash || a.href.split('#')[0] !== location.href.split('#')[0]) return; // to another page
    if (a.hash !== location.hash) history.replaceState({ spot: spot() }, ''); // the Back button comes back to this line
    const node = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (node && main.contains(node)) { ensure(node); if (location.hash === a.hash) setTimeout(() => node.scrollIntoView()); }
  }, true);
  small.addEventListener('change', paging);
  paging();

  // ---------- where the reader is ----------
  window.reader.place(here, { n: sections.length });
  const stopped = window.reader.mine.places[here];
  const activate = (target) => {
    const a = links.get(target), section = a.closest('.sec');
    side.querySelector('.active')?.classList.remove('active');
    a.classList.add('active');
    side.querySelectorAll('.cur').forEach((x) => x !== section && x.classList.remove('cur'));
    section?.classList.add('cur');
    now.replaceChildren(twin((target.closest('section:not(.scope)') ?? target).querySelector('h2, h3')));
    const r = a.getBoundingClientRect();
    const box = lane.getBoundingClientRect();
    if (r.top < box.top + 8 || r.bottom > box.bottom - 20) lane.scrollTop += r.top - box.top - box.height / 3;
    current = target;
  };
  const inView = new Set();
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) inView[e.isIntersecting ? 'add' : 'delete'](e.target);
    const deepest = [...inView].reduce((a, b) => (a && a.compareDocumentPosition(b) & 2 ? a : b), null); // a card counts more than its section
    if (deepest && deepest !== current) activate(deepest);
  }, { rootMargin: '-12% 0px -78% 0px' });
  links.forEach((a, target) => {
    seen.observe(target);
    a.addEventListener('click', () => { ensure(target); if (!target.offsetParent) setView('all'); activate(target); });
  });
  let resting = 0, own = stopped?.at ?? 0; // when this device wrote down its place last
  const opened = Date.now(); // a glance at a note does not count as reading it
  addEventListener('scroll', () => { // remembered once the page rests
    clearTimeout(resting);
    resting = setTimeout(() => { if (current && inFull() && (scrollY > hero.offsetHeight || hero.matches('.past')) && Date.now() - opened > 8000) window.reader.place(here, { id: current.id, h: headline(current), at: own = Date.now() }); }, 600);
  }, { passive: true });
  const offer = (place, lead) => {
    const back = document.getElementById(place?.id ?? '');
    if (!back || back.id === 's1') return;
    const words = el('span', {}, lead, say(' '), el('b', { innerHTML: inline(sayTitle(place.h)) }));
    const toast = window.reader.toast(words, [[say('Go there'), () => { ensure(back); if (!back.offsetParent) setView('all'); back.scrollIntoView(); }]], true), from = scrollY;
    window.reader.math?.(toast);
    addEventListener('scroll', () => Math.abs(scrollY - from) > 900 && toast.remove(), { passive: true });
  };
  if (!location.hash && !before) offer(stopped, say('You stopped at'));
  addEventListener('synced', () => { // reading went on somewhere else
    const place = window.reader.mine.places[here];
    if (!(place?.at > own)) return;
    own = place.at;
    if (location.hash !== `#${place.id}` && current?.id !== place.id) offer(place, say('On another device you stopped at'));
  });

  // ---------- the notes before and after this one in its course ----------
  const notes = (course?.notes ?? []).filter((n) => !book || n.notebook), at = notes.findIndex((n) => n.file === (book || file));
  const turn = (note, word, side) => (note ? el('a', { className: side, href: (book ? 'notebook-' : '') + note.file }, el('span', {}, word), named(el('b'), `title:${folder}/${note.file}`, note.title), named(el('small'), `covers:${folder}/${note.file}`, note.covers)) : '');
  if (at >= 0 && notes.length > 1) main.append(aria(el('nav', { className: 'turn' }, turn(notes[at - 1], say('Before this'), 'prev'), turn(notes[at + 1], say('Next'), 'next')), { label: say('More of this course') }));

  // ---------- drawings, from their descriptions ----------
  /** The map and other notes call a card by its titles, as `#~…`: that finds it also after others were added before it. */
  const goal = () => {
    const name = decodeURIComponent(location.hash.slice(1)), node = name[0] === '~' && standing(web.now(here + name));
    if (node) history.replaceState(null, '', `#${node.id}`);
    return node || (name ? document.getElementById(name) ?? marking.where(name) ?? null : null);
  };
  // a page still grows while fonts, drawings and formulas arrive: the wanted line is held in place until the reader moves
  let hold = null, whole = false;
  const stay = (go) => { hold = go; go(); };
  new ResizeObserver(() => { hold?.(); if (whole) build.layAll(main); }).observe(main); // another width, or another section on a phone
  for (const move of ['wheel', 'touchmove', 'pointerdown', 'keydown']) addEventListener(move, () => { hold = null; }, { capture: true, passive: true });
  addEventListener('keydown', (e) => { // the end moves as well, while the last cards are laid out
    if ((e.key === 'End' || (e.key === 'ArrowDown' && e.metaKey)) && !e.target.closest?.('input, textarea, select, dialog, .pop, .sidebar')) stay(() => scrollTo(0, document.documentElement.scrollHeight));
  });
  const jump = () => {
    const node = goal();
    if (!node) { if (!location.hash && opened < Date.now() - 1000) { page(sections[0]); scrollTo(0, 0); } return; } // back to the start of the note
    ensure(node);
    if (!node.offsetParent) setView('all');
    stay(() => node.scrollIntoView());
  };
  /** Coming from a search or a list: go on to the very line, and show it for a moment. */
  const arrive = () => {
    if (before) return; // it is where it was
    let words = '';
    try { words = sessionStorage.getItem('notes-find') ?? ''; sessionStorage.removeItem('notes-find'); } catch { /* the card is close enough */ }
    const node = goal();
    if (!node) return;
    const line = node.dataset.p || node.matches('.q') ? node : words && marking.find(node, words.toLowerCase().split(/\s+/).filter(Boolean));
    if (!line) return;
    marking.jump(line);
    stay(() => line.scrollIntoView({ block: 'center' }));
  };
  addEventListener('hashchange', () => { toggle(false); before = null; if (!back(history.state?.spot)) { jump(); arrive(); } });
  /** What stands at the top of the screen, for the page that comes back. */
  const spot = window.reader.spot = () => {
    const low = (n) => n.offsetParent && n.getBoundingClientRect().bottom > 80;
    let node;
    for (const part of [...main.querySelectorAll('.hero, .sechead, .rulesbox, .rcard')].filter(low)) if ((node = part.matches('.rulesbox, .rcard') ? [...part.querySelectorAll('[data-p]')].find(low) : part)) break;
    node = node?.closest('[id]');
    return { view: main.dataset.view, ...(node && { id: node.id, y: node.getBoundingClientRect().top }) };
  };
  const keepSpot = () => { try { sessionStorage.setItem(SPOTS, JSON.stringify({ ...spots(), [here]: spot() })); } catch { /* then it starts at the top */ } };
  addEventListener('pagehide', keepSpot);
  document.addEventListener('visibilitychange', () => document.hidden && keepSpot()); // a phone may drop the tab
  const back = (to) => { // that line comes back to where it stood
    const node = document.getElementById(to?.id ?? '');
    if (!node) return null;
    if (main.dataset.view !== to.view) setView(to.view);
    if (node === main) page(sections[0]); else ensure(node);
    stay(() => scrollBy({ top: node.getBoundingClientRect().top - to.y, behavior: 'instant' }));
    return node;
  };
  const same = back(before);
  if (!same) jump();
  addEventListener('pageshow', (e) => { // Safari shows the page as it was left, but from the top
    if (!e.persisted) return;
    if (frame.matches('.tucked') !== tucked()) { frame.classList.toggle('tucked'); toggle(false); } // changed in the note the reader comes back from
    back(spots()[here]);
  });
  const aim = same ?? goal(), first = aim?.closest('.rcard') ?? aim; // what stands on the screen is finished first
  const pictures = build.draw(main, first).then(() => { arrive(); document.documentElement.dataset.drawn = 'yes'; });
  const formulas = (/\\[([]/.test(source) ? Promise.resolve() : pictures).finally(() => build.math(document.body, marking.repaint, first)); // where only a connection has a formula, KaTeX waits for the drawings
  Promise.allSettled([pictures, formulas]).then(() => { whole = true; build.layAll(main); });
  window.reader.math = (node) => build.math(node, marking.repaint); // for titles and notes the reader writes later
})();
