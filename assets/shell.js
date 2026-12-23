/* What stands around every page: the side menu, and on a phone the bar at the top and the tabs at the bottom.
   The homepage and study.html use all of it. A note has its own index at the side and takes only the pieces it needs. */
window.shell = (() => {
  const { el, aria, button, picture, seal, cover, title, watch, due, saved, backup, gear } = window.reader;
  const root = new URL('../', document.currentScript.src).href;
  const ICONS = {
    home: '<path d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-6h4v6"/>',
    keys: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
    review: '<path d="M20 11.5A8 8 0 1 0 18 17M20 5v6.5h-6.5"/>',
    exam: '<path d="M6 3h12v18H6zM9.5 8h5M9.5 12h5M9.5 16h2.5"/>',
    marks: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',
    find: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    read: '<path d="M12 6c-3-2-6-2-8-1v14c2-1 5-1 8 1 3-2 6-2 8-1V5c-2-1-5-1-8 1zM12 6v14"/>',
    back: '<path d="M14.5 5l-7 7 7 7"/>',
    save: '<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M4 20h16"/>',
    // for the tools and cards of the homepage
    bolt: '<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',
    timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.6 1.8M9.5 2.8h5M12 2.8V6"/>',
    table: '<path d="M3 5v14h18V5h-4.5v4.5h-9V5zM3 9.5h18M3 14.2h18M7.5 9.5V19M12 9.5V19M16.5 9.5V19"/>',
    scales: '<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z"/>',
    constant: '<path d="M8.5 3.5V20M8.5 14c0-5 8-5 8 0v6M5 7.5l8-2.5"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01" stroke-width="2.6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    todo: '<path d="M3.5 6.5L5.5 8.5L9 5M3.5 15.5l2 2L9 14M12.5 7H21M12.5 16H21"/>',
    calendar: '<path d="M4 6h16v14H4zM4 10.5h16M8.5 3.5V7M15.5 3.5V7M8 14.5h.01M12 14.5h.01M16 14.5h.01"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c1 1 1 1.5 1 2.5h6c0-1 0-1.5 1-2.5A6 6 0 0 0 12 3z"/>',
    history: '<path d="M4.2 9A8.3 8.3 0 1 1 3.8 13M4 4v5h5M12 8v4.5l3 2"/>',
    note: '<path d="M5 4h14v10l-5.5 6H5zM13.5 20v-6H19M8.5 8.5h7"/>',
    sliders: '<path d="M4 7h8M17 7h3M4 17h3M12 17h8"/><circle cx="14.5" cy="7" r="2.5"/><circle cx="9.5" cy="17" r="2.5"/>',
    flame: '<path d="M12 21a6 6 0 0 1-6-6c0-3 2-4.5 2.8-6.5.7 1.2 1.2 2 2.2 2.5C11.5 8 11 5.5 13.5 3c.5 4 4.5 6.5 4.5 12a6 6 0 0 1-6 6z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    next: '<path d="M4 7h3c5 0 5 10 10 10h3M4 17h3c1.8 0 3-1.3 4-3M13 10c1-1.7 2.2-3 4-3h3M17.5 4.5L20 7l-2.5 2.5M17.5 14.5L20 17l-2.5 2.5"/>',
    pause: '<path d="M8.5 6v12M15.5 6v12" stroke-width="2.6"/>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="1"/>',
  };
  const icon = (name) => picture(ICONS[name]);
  const PLACES = [['home', 'Home', 'index.html'], ['keys', 'Key points', 'study.html#keys'], ['review', 'Review', 'study.html#review'], ['exam', 'Exam practice', 'study.html#exam'], ['marks', 'My marks', 'study.html#marks']];
  /** How many questions wait to be asked again, on the pages of the catalog. */
  const waiting = (mine) => {
    const known = new Set((window.CATALOG?.courses ?? []).flatMap((c) => c.notes.map((n) => `${c.id}/${n.file}`)));
    return Object.entries(mine.tries).reduce((n, [page, all]) => n + (known.has(page) ? Object.values(all).filter(due).length : 0), 0);
  };
  const counter = () => { const n = el('span', { className: 'n' }); watch((mine) => { const k = waiting(mine); n.textContent = k; n.hidden = !k; }); return n; };

  // ---------- search: one window for every page ----------
  const field = aria(el('input', { type: 'search', placeholder: 'A word, a reagent, a formula', autocomplete: 'off' }), { label: 'Search every note' });
  const results = el('div', { className: 'results' });
  const finder = aria(el('dialog', { className: 'finder' }, el('div', { className: 'find' }, icon('find'), field, button('Close', () => finder.close(), 'plain')), results), { label: 'Search every note' });
  let engine;
  async function search(first = '') {
    window.reader.close();
    if (!finder.isConnected) document.body.append(finder);
    finder.showModal();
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
  const seek = () => aria(el('button', { type: 'button', className: 'seek', onclick: () => search(document.documentElement.dataset.book) }, icon('find'), 'Search every note', el('kbd', {}, '/')), { haspopup: 'dialog' });

  /** Puts the settings button where the screen has room for it: in the menu, or in the bar of a phone. */
  const small = matchMedia('(max-width: 980px)');
  const seat = (wide, narrow) => { const put = () => { window.reader.close(); (small.matches ? narrow : wide).append(gear); }; small.addEventListener('change', put); put(); };

  /** For the keyboard: past the menu, straight to the text. */
  const skip = (main) => { main.id ||= 'content'; main.tabIndex = -1; return el('a', { className: 'skip', href: `#${main.id}`, onclick: (e) => { e.preventDefault(); main.focus(); } }, 'Skip to content'); };

  // ---------- menu, bar and tabs of the homepage and the study pages ----------
  function build(main) {
    const courses = window.CATALOG?.courses ?? [];
    const rows = PLACES.map(([id, label, href]) => { const a = el('a', { className: 'menu-row', href: root + href }, icon(id), label, id === 'review' ? counter() : ''); a.dataset.place = id; return a; });
    const books = courses.map((c) => { const a = cover(el('a', { className: 'menu-row', href: `${root}index.html#${c.id}` }, seal(el('span', { className: 'seal' }), c.id, c.seal), title(el('span'), `name:${c.id}`, c.name)), c.id); a.dataset.place = c.id; return a; });
    const keep = el('button', { type: 'button', className: 'menu-row', onclick: () => { backup(); window.reader.toast('Your backup was saved to your downloads.'); remind(); } }, icon('save'), el('span'));
    const remind = () => { // only when there is something to lose
      const { marks, tries, done } = window.reader.mine, last = saved(), days = Math.floor((Date.now() - last) / 864e5);
      keep.hidden = Object.keys(marks).length + Object.keys(tries).length + Object.keys(done).length === 0 || (last && days < 14);
      keep.lastChild.textContent = last ? `Back up: last time ${days} days ago` : 'Back up your marks';
    };
    watch(remind);
    const end = el('div', { className: 'menu-end' }, keep);
    const menu = aria(el('nav', { className: 'menu' }, el('a', { className: 'brand', href: `${root}index.html` }, title(el('span'), 'site:title', 'Notes')), seek(), ...rows, el('h2', {}, 'Courses'), ...books, end), { label: 'Main menu' });
    const now = el('a', { className: 'now', href: `${root}index.html` }, title(el('span'), 'site:title', 'Notes', false));
    const bar = el('div', { className: 'topbar' }, now, aria(button(icon('find'), () => search(), 'lens'), { label: 'Search every note' }));
    const tabs = aria(el('nav', { className: 'tabs' }, ...PLACES.map(([id, label, href]) => { const a = el('a', { className: 'tab', href: root + href }, icon(id), { exam: 'Exam', marks: 'Marks' }[id] ?? label, id === 'review' ? counter() : ''); a.dataset.place = id; return a; })), { label: 'Main menu' });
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
