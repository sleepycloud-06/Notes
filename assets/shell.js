/* What stands around every page: the side menu, and on a phone the bar at the top and the tabs at the bottom.
   The homepage and study.html use all of it. A note has its own index at the side and takes only the pieces it needs. */
window.shell = (() => {
  const { el, aria, button, picture, seal, cover, title, watch, due, saved, backup, synced, gear } = window.reader;
  const root = new URL('../', document.currentScript.src).href;
  if (window.CHINESE) for (const c of window.CATALOG?.courses ?? []) {
    if (c.zh) Object.assign(c, { name: c.zh, english: c.name, term: c.termZh ?? c.term }); // a course has a Chinese name as well
    for (const note of c.notes) if (note.zh) (window.TITLES ??= {})[note.covers] = note.zh; // and a note says in Chinese what it covers
  }
  const ICONS = {
    home: '<path d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-6h4v6"/>',
    keys: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
    review: '<path d="M20 11.5A8 8 0 1 0 18 17M20 5v6.5h-6.5"/>',
    exam: '<path d="M6 3h12v18H6zM9.5 8h5M9.5 12h5M9.5 16h2.5"/>',
    marks: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',
    find: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    map: '<circle cx="12" cy="11.5" r="2.7"/><circle cx="4.6" cy="6" r="1.9"/><circle cx="19.2" cy="5.4" r="1.9"/><circle cx="5.4" cy="19" r="1.9"/><circle cx="18.6" cy="18.4" r="1.9"/><path d="M6.2 7.2l3.6 2.6M17.7 6.6l-3.5 3M6.8 17.7l3.3-4M17 17.3l-3-3.7"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3.6-3.6a4 4 0 0 0-5.7-5.7l-1.2 1.2M14 10a4 4 0 0 0-5.7 0l-3.6 3.6a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    whole: '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    read: '<path d="M12 6c-3-2-6-2-8-1v14c2-1 5-1 8 1 3-2 6-2 8-1V5c-2-1-5-1-8 1zM12 6v14"/>',
    back: '<path d="M14.5 5l-7 7 7 7"/>',
    save: '<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M4 20h16"/>',
    // for the tools of the homepage
    bolt: '<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',
    timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.6 1.8M9.5 2.8h5M12 2.8V6"/>',
    table: '<path d="M3 5v14h18V5h-4.5v4.5h-9V5zM3 9.5h18M3 14.2h18M7.5 9.5V19M12 9.5V19M16.5 9.5V19"/>',
    scales: '<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z"/>',
    constant: '<path d="M8.5 3.5V20M8.5 14c0-5 8-5 8 0v6M5 7.5l8-2.5"/>',
    pause: '<path d="M8.5 6v12M15.5 6v12" stroke-width="2.6"/>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="1"/>',
  };
  const icon = (name) => picture(ICONS[name]);
  const PLACES = [['home', say('Home'), 'index.html'], ['keys', say('Key points'), 'study.html#keys'], ['review', say('Review'), 'study.html#review'], ['exam', say('Exam practice'), 'study.html#exam'], ['map', say('Knowledge map'), 'map.html'], ['marks', say('My marks'), 'study.html#marks']];
  /** How many questions wait to be asked again, on the pages of the catalog. */
  const waiting = (mine) => {
    const known = new Set((window.CATALOG?.courses ?? []).flatMap((c) => c.notes.map((n) => `${c.id}/${n.file}`)));
    return Object.entries(mine.tries).reduce((n, [page, all]) => n + (known.has(page) ? Object.values(all).filter(due).length : 0), 0);
  };
  const counter = () => { const n = el('span', { className: 'n' }); watch((mine) => { const k = waiting(mine); n.textContent = k; n.hidden = !k; }); return n; };

  // ---------- search: one window for every page ----------
  const field = aria(el('input', { type: 'search', placeholder: say('A word, a reagent, a formula'), autocomplete: 'off' }), { label: say('Search every note') });
  const results = el('div', { className: 'results' });
  const finder = aria(el('dialog', { className: 'finder' }, el('div', { className: 'find' }, icon('find'), field, button(say('Close'), () => finder.close(), 'plain')), results), { label: say('Search every note') });
  let engine;
  /** `first`: the course whose notes come first. `words`: what to look for. */
  async function search(first = '', words = '') {
    window.reader.close();
    if (!finder.isConnected) document.body.append(finder);
    finder.showModal();
    if (words) field.value = words;
    field.select();
    engine ??= new Promise((ok, no) => document.head.append(Object.assign(document.createElement('script'), { src: `${root}assets/search.js`, onload: ok, onerror: no })))
      .then(() => window.noteSearch({ input: field, out: results, root, first: typeof first === 'string' ? first : '' }));
    (await engine).show();
  }
  finder.addEventListener('click', (e) => (e.target === finder || e.target.closest('a')) && finder.close());
  addEventListener('keydown', (e) => {
    if (e.key !== '/' || e.metaKey || e.ctrlKey || e.target.closest?.('input, textarea, select') || document.querySelector('dialog[open]')) return;
    e.preventDefault();
    search(document.documentElement.dataset.book);
  });
  const seek = () => aria(el('button', { type: 'button', className: 'seek', onclick: () => search(document.documentElement.dataset.book) }, icon('find'), say('Search every note'), el('kbd', {}, '/')), { haspopup: 'dialog' });

  /** Puts the settings button where the screen has room for it: in the menu, or in the bar of a phone. */
  const small = matchMedia('(max-width: 980px)');
  const seat = (wide, narrow) => { const put = () => { window.reader.close(); (small.matches ? narrow : wide).append(gear); }; small.addEventListener('change', put); put(); };

  /** For the keyboard: past the menu, straight to the text. */
  const skip = (main) => { main.id ||= 'content'; main.tabIndex = -1; return el('a', { className: 'skip', href: `#${main.id}`, onclick: (e) => { e.preventDefault(); main.focus(); } }, say('Skip to content')); };

  // ---------- menu, bar and tabs of the homepage and the study pages ----------
  function build(main) {
    const courses = window.CATALOG?.courses ?? [];
    const rows = PLACES.map(([id, label, href]) => { const a = el('a', { className: 'menu-row', href: root + href }, icon(id), label, id === 'review' ? counter() : ''); a.dataset.place = id; return a; });
    const books = courses.map((c) => { const a = cover(el('a', { className: 'menu-row', href: `${root}index.html#${c.id}` }, seal(el('span', { className: 'seal' }), c.id, c.seal), title(el('span'), `name:${c.id}`, c.name)), c.id); a.dataset.place = c.id; return a; });
    const keep = el('button', { type: 'button', className: 'menu-row', onclick: () => { backup(); window.reader.toast(say('Your backup was saved to your downloads.')); remind(); } }, icon('save'), el('span'));
    const remind = () => { // only when there is something to lose, and no other device has it
      const { marks, tries, done, links, points } = window.reader.mine, last = saved(), days = Math.floor((Date.now() - last) / 864e5);
      keep.hidden = synced() || ![marks, tries, done, links, points].some((part) => Object.keys(part).length) || (last && days < 14);
      keep.lastChild.textContent = last ? say('Back up: last time {days} days ago', { days }) : say('Back up your marks');
    };
    watch(remind);
    for (const change of ['storage', 'insync']) addEventListener(change, remind);
    const end = el('div', { className: 'menu-end' }, keep);
    const menu = aria(el('nav', { className: 'menu' }, el('a', { className: 'brand', href: `${root}index.html` }, title(el('span'), 'site:title', say('Notes'))), seek(), ...rows, el('h2', {}, say('Courses')), ...books, end), { label: say('Main menu') });
    const now = el('a', { className: 'now', href: `${root}index.html` }, title(el('span'), 'site:title', say('Notes'), false));
    const bar = el('div', { className: 'topbar' }, now, aria(button(icon('find'), () => search(), 'lens'), { label: say('Search every note') }));
    const tabs = aria(el('nav', { className: 'tabs' }, ...PLACES.filter(([id]) => id !== 'map').map(([id, label, href]) => { const a = el('a', { className: 'tab', href: root + href }, icon(id), { exam: say('Exam'), marks: say('Marks') }[id] ?? label, id === 'review' ? counter() : ''); a.dataset.place = id; return a; })), { label: say('Main menu') });
    main.before(menu);
    document.body.prepend(skip(main), bar);
    document.body.append(tabs);
    seat(end, bar);
    /** Marks where the reader is. */
    return (...places) => document.querySelectorAll('[data-place]').forEach((a) => (places.includes(a.dataset.place) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  }
  // ---------- the timer, the periodic table and the other tools: loaded when one is opened, or while the timer runs ----------
  let kit;
  const tools = () => (kit ??= new Promise((ok, no) => document.head.append(el('script', { src: `${root}assets/tools.js`, onload: () => ok(window.tools), onerror: () => { kit = null; no(new Error('tools.js')); } }))));
  const api = { build, skip, search, seek, seat, icon, waiting, small, root, tools };
  setTimeout(() => { try { if (localStorage.getItem('notes-timer')) tools().catch(() => {}); } catch { /* no storage, no timer */ } }); // once window.shell is there
  return api;
})();
