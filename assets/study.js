/* Practice one question at a time, keyboard shortcuts, and copies for reading without a connection.
   note.js starts this file on a note; the homepage uses only the offline copies. */

/** Puts whole notes into the cache that sw.js reads when there is no connection. `say` shows how far it is. */
window.keepOffline = async (root, courses, say) => {
  if (!('caches' in window)) return say('This browser cannot keep pages for offline reading.');
  const cache = await caches.open('notes-1'), text = (url) => fetch(url).then((r) => (r.ok ? r.text() : ''));
  const list = ['', 'index.html', 'catalog.js', 'icon.svg', 'manifest.webmanifest', ...['theme', 'note', 'reader', 'home', 'search', 'study', 'draw'].map((f) => `assets/${f}.js`), ...['note', 'reader', 'home', 'study'].map((f) => `assets/${f}.css`)].map((f) => root + f);
  document.querySelectorAll('.skin').forEach((b) => list.push(`${root}assets/styles/${b.dataset.skin}.css`));
  list.push(...[...document.querySelectorAll('link.style-sheet')].map((l) => l.href));
  list.push(...performance.getEntriesByType('resource').map((r) => r.name).filter((u) => /jsdelivr|googleapis|gstatic/.test(u))); // fonts, formulas, structures
  say('Collecting the pages…');
  for (const course of courses) {
    for (const note of course.notes) {
      const page = `${root}courses/${course.id}/${note.file}`, parts = /data-parts="([^"]*)"/.exec(await text(page))?.[1] ?? '';
      list.push(page, ...parts.split(/\s+/).filter(Boolean).map((p) => `${root}courses/${course.id}/${p}`));
    }
  }
  let done = 0, failed = 0;
  const queue = [...new Set(list)], total = queue.length;
  const work = async () => { for (let url; (url = queue.shift());) { await cache.add(url).catch(() => { failed++; }); if (++done % 5 === 0) say(`Saving ${done} of ${total} files…`); } };
  await Promise.all(Array.from({ length: 6 }, work));
  say(failed ? `Saved, except for ${failed} of ${total} files. Try again with a better connection.` : 'Saved. You can read this without a connection now.');
};

window.noteStudy = ({ main, hero, here, root, course, setView, search }) => {
  const { el, aria, button, inline, rate, due, popup, close, settings, watch } = window.reader;
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const all = [...main.querySelectorAll('.q')].filter((q) => q.querySelector('.ans'));
  const entry = (q) => window.reader.mine.tries[here]?.[q.dataset.try];
  const sets = () => [
    ['review', all.filter((q) => entry(q) && due(entry(q))), 'to review now'],
    ['new', all.filter((q) => !entry(q)), 'not tried yet'],
    ['exam', all.filter((q) => /exam/i.test(q.closest('section')?.querySelector('h2')?.dataset.src ?? '')), 'in the style of the exams'],
    ['all', all, 'in this note'],
  ];

  // ---------- a session: the questions leave the page for a while and stand alone on a stage ----------
  const stage = el('div', { className: 'stage', tabIndex: -1 }), count = el('p', { className: 'count' }), line = el('div', { className: 'line' }, el('i'));
  const foot = el('div', { className: 'foot' });
  const session = aria(el('dialog', { className: 'session' }, el('div', { className: 'head' }, count, line, button('Close', () => session.close(), 'plain')), stage, foot), { label: 'Practice' });
  let list = [], at = 0, went = new Map(), spot = null, open = false;
  const answer = (q) => q.querySelector('.ans');
  const putBack = () => { if (spot) { spot.replaceWith(stage.firstChild); spot = null; } };
  const turn = (q, show) => { if (answer(q).hidden === show) q.querySelector('.reveal').click(); open = show; };
  function show() {
    putBack();
    count.textContent = `${Math.min(at + 1, list.length)} of ${list.length}`;
    line.firstChild.style.width = `${(at / list.length) * 100}%`;
    const q = list[at];
    if (!q) return finish();
    spot = document.createComment('');
    q.before(spot);
    stage.replaceChildren(q);
    stage.scrollTop = 0;
    turn(q, false);
    buttons();
    stage.focus(); // not a button, so that no key presses one by accident
  }
  function buttons() {
    const move = (by) => { at = Math.max(0, at + by); show(); };
    const mark = (ok) => { const q = list[at]; rate(here, q.dataset.try, q.dataset.asked, ok, true); went.set(q, ok); move(1); };
    foot.replaceChildren(...(open
      ? [aria(button('Not yet', () => mark(0), 'plain'), { keyshortcuts: '1' }), aria(button('I had it', () => mark(1), 'main'), { keyshortcuts: '2' })]
      : [button('Back', () => move(-1), 'plain'), button('Skip', () => move(1), 'plain'), button('Show answer', () => { turn(list[at], true); buttons(); stage.focus(); }, 'main')]));
    foot.firstChild.disabled = !open && at === 0;
  }
  function finish() {
    const missed = list.filter((q) => went.get(q) === 0), had = list.filter((q) => went.get(q) === 1).length;
    line.firstChild.style.width = '100%';
    count.textContent = 'Done';
    open = false;
    const others = Object.entries(window.reader.mine.tries).map(([page, qs]) => [page, Object.values(qs).filter(due).length]).filter(([page, n]) => n && page !== here);
    const title = (page) => { const [id, file] = page.split('/'); return window.CATALOG?.courses.find((c) => c.id === id)?.notes.find((n) => n.file === file)?.title; };
    const more = others.filter(([page]) => title(page));
    stage.replaceChildren(el('div', { className: 'result' }, el('h2', {}, went.size ? `${had} of ${went.size} went well` : 'No question answered'),
      el('p', {}, went.size ? 'What went well comes back later, after 1, 3, 7, 16 and then 35 days. The rest stays on your review list.' : 'Skipped questions keep their place.'),
      more.length ? el('div', {}, el('h3', {}, 'More to review'), el('ul', {}, ...more.slice(0, 5).map(([page, n]) => el('li', {}, el('a', { href: `${root}courses/${page}?practice=review` }, el('span', { innerHTML: inline(title(page)) }), ` (${n})`))))) : ''));
    foot.replaceChildren(...(missed.length ? [button(`Try the ${missed.length} again`, () => start(missed), 'plain')] : []), button('Back to the note', () => session.close(), 'main'));
    foot.lastChild.focus();
  }
  function start(questions, mix = false) {
    if (!questions.length) return;
    putBack();
    list = [...questions];
    if (mix) for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    at = 0;
    went = new Map();
    if (!session.open) session.showModal();
    show();
  }
  session.addEventListener('close', putBack);
  session.addEventListener('keydown', (e) => {
    if (e.target.matches('button, a, summary') && (e.key === 'Enter' || e.key === ' ')) return;
    const ready = !open && foot.lastChild; // space shows an answer but never rates it
    const press = { ' ': ready, Enter: ready, 1: open && foot.firstChild, 2: open && foot.lastChild, ArrowRight: !open && foot.children[1], ArrowLeft: !open && foot.firstChild }[e.key];
    if (!press || press.disabled) return;
    e.preventDefault();
    press.click();
  });
  document.body.append(session);

  const chooser = (near) => {
    const mix = el('input', { type: 'checkbox' });
    popup(el('div', { className: 'sets' }, el('b', {}, 'One question at a time'), ...sets().filter(([id, qs]) => qs.length && (id === 'all' || qs.length < all.length || id === 'review')).map(([, qs, label]) => button(`${plural(qs.length, 'question')} ${label}`, () => { close(); start(qs, mix.checked); })),
      el('label', {}, mix, ' In random order')), near, 'Practice');
  };
  if (all.length) {
    const go = button('Practice', () => chooser(go), 'plain practise');
    watch(() => { const n = sets()[0][1].length; go.textContent = n ? `Practice one by one (${n} to review)` : 'Practice one by one'; });
    hero.querySelector('.desk').append(go);
    if (new URLSearchParams(location.search).get('practice') === 'review') { // coming from the homepage or from another note
      history.replaceState(null, '', location.pathname + location.hash);
      const [[, qs]] = sets();
      if (qs.length) start(qs);
    }
  }

  // ---------- keyboard shortcuts ----------
  const cards = [...main.querySelectorAll('.rcard')];
  const step = (by) => {
    const shown = cards.filter((c) => c.offsetParent), line2 = 90;
    const target = by > 0 ? shown.find((c) => c.getBoundingClientRect().top > line2) : shown.findLast((c) => c.getBoundingClientRect().top < 10);
    target?.scrollIntoView();
  };
  const KEYS = [['/', 'Search every note', search], ['j', 'Next card', () => step(1)], ['k', 'Card before', () => step(-1)],
    ['p', 'Practice one by one', () => all.length && chooser(hero.querySelector('.practise').getBoundingClientRect().bottom > 0 ? hero.querySelector('.practise') : document.querySelector('.gear'))],
    ['n', 'Only the notebook pages, or everything', () => setView(main.dataset.view === 'copy' ? 'all' : 'copy')], ['?', 'This list', () => help()]];
  const help = () => popup(el('div', { className: 'keys' }, el('b', {}, 'Keyboard shortcuts'), el('dl', {}, ...KEYS.flatMap(([key, label]) => [el('dt', {}, el('kbd', {}, key)), el('dd', {}, label)])),
    el('p', {}, 'In a practice session: space shows the answer, 1 is “Not yet”, 2 is “I had it”.')), document.querySelector('.gear'), 'Keyboard shortcuts');
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.key === '/' || e.target.closest?.('input, textarea, select, dialog') || document.querySelector('dialog[open]')) return;
    const found = KEYS.find(([key]) => key === e.key);
    if (!found) return;
    e.preventDefault();
    found[2]();
  });

  // ---------- more lines in the settings ----------
  const say = (words) => { document.querySelector('.toast')?.remove(); document.body.append(aria(el('div', { className: 'toast' }, el('span', {}, words), button('Dismiss', (e) => e.target.closest('.toast').remove(), 'plain')), { role: 'status' })); };
  settings(...(course ? [['Keep this course for offline reading', () => window.keepOffline(root, [course], say)]] : []), ['Print what is shown', () => print()], ['Keyboard shortcuts', help]);
};
