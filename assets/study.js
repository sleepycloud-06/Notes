/* Practice one question at a time, keyboard shortcuts, and copies for reading without a connection.
   note.js starts this file on a note, study-page.js on study.html; the homepage uses only the offline copies. */

/** Puts whole notes into the cache that sw.js reads when there is no connection. `tell` shows how far it is. */
window.keepOffline = async (root, courses, tell) => {
  if (!('caches' in window)) return tell(say('This browser cannot keep pages for offline reading.'));
  const cache = await caches.open('notes-1'), text = (url) => fetch(url).then((r) => (r.ok ? r.text() : ''));
  const list = ['', 'index.html', 'study.html', 'map.html', 'catalog.js', 'outline.js', 'points.js', 'links.js', 'titles.js', 'structures.json', 'icon.svg', 'manifest.webmanifest', ...[
    'theme.js', 'note.js', 'reader.js', 'home.js', 'search.js', 'study.js', 'draw.js', 'build.js', 'shell.js', 'study-page.js', 'tools.js', 'data.js', 'zh.js', 'bilingual.js', 'sync.js', 'help.js', 'connect.js', 'looks.js', 'why.js', 'map.js', 'paper.js',
    'notebook.js', 'note.css', 'notebook.css', 'reader.css', 'home.css', 'study.css', 'tools.css', 'map.css', 'moved.json',
  ].map((f) => `assets/${f}`)].map((f) => root + f);
  const styles = window.styleFiles();
  list.push(...styles.all);
  list.push(...performance.getEntriesByType('resource').map((r) => r.name).filter((u) => /jsdelivr|googleapis|gstatic/.test(u))); // fonts, formulas, structures
  tell(say('Collecting the pages…'));
  for (const course of courses) {
    for (const note of course.notes) {
      const page = `${root}courses/${course.id}/${note.file}`, chinese = `${root}courses/${course.id}/zh/${note.file.replace(/\.html$/, '.txt')}`, parts = /data-parts="([^"]*)"/.exec(await text(page))?.[1] ?? '';
      if (await text(chinese)) list.push(chinese);
      list.push(page, ...parts.split(/\s+/).filter(Boolean).map((p) => `${root}courses/${course.id}/${p}`));
      if (note.notebook) list.push(`${root}courses/${course.id}/notebook-${note.file}`, `${root}courses/${course.id}/zh/notebook-${note.file.replace(/\.html$/, '.txt')}`);
    }
  }
  // what draws formulas comes from another address, and a page only asks for it when it needs it
  const outside = async (sheet) => { try { const css = await text(sheet); return [sheet, ...[...css.matchAll(/url\(["']?([^"')]+)["']?\)\s*format\(["']?woff2/g)].map((m) => new URL(m[1], sheet).href)]; } catch { return [sheet]; } };
  const fonts = []; // of the pages, and of the style that is worn; the other styles have a font of the device to fall back on
  for (const sheet of [`${root}assets/note.css`, styles.worn]) for (const [, url] of (await text(sheet)).matchAll(/@import url\("([^"]+)"\)/g)) fonts.push(...await outside(url));
  const { KATEX } = window.reader;
  list.push(`${KATEX}katex.min.js`, `${KATEX}contrib/auto-render.min.js`, ...await outside(`${KATEX}katex.min.css`), ...fonts);
  let done = 0, failed = 0;
  const queue = [...new Set(list)], total = queue.length;
  const work = async () => { for (let url; (url = queue.shift());) { await cache.add(url).catch(() => { failed++; }); if (++done % 5 === 0) tell(say('Saving {n} of {all} files…', { n: done, all: total })); } };
  await Promise.all(Array.from({ length: 6 }, work));
  tell(failed ? say('Saved, except for {n} of {all} files. Try again with a better connection.', { n: failed, all: total }) : say('Saved. You can read this without a connection now.'));
};

/** A session: the questions leave the page for a while and stand alone on a stage, one at a time. They may come from many notes. */
window.practiceRoom = ({ root, build }) => {
  const { el, aria, button, inline, rate, due } = window.reader;
  const name = (page) => { const [id, file] = page.split('/'), c = window.CATALOG?.courses.find((x) => x.id === id), n = c?.notes.find((x) => x.file === file); return { course: c?.name ?? '', note: sayTitle(n?.title ?? '') }; };
  const stage = el('div', { className: 'stage', tabIndex: -1 }), count = el('p', { className: 'count' }), line = el('div', { className: 'line' }, el('i')), clock = aria(el('p', { className: 'clock', hidden: true }), { role: 'timer' });
  const from = el('p', { className: 'from' }), foot = el('div', { className: 'foot' });
  const session = aria(el('dialog', { className: 'session' }, el('div', { className: 'head' }, count, line, clock, button(say('Close'), () => leave(), 'plain')), stage, foot), { label: say('Practice') });
  let list = [], at = 0, went = new Map(), spot = null, open = false, mixed = false, ends = 0, ticking = 0, exam = false;
  const answer = (q) => q.querySelector('.ans');
  /** Closing in the middle asks first: the choice of questions and the clock would be lost. */
  let asking = false;
  const leave = () => {
    if (asking || at >= list.length || !(exam || went.size)) return session.close();
    asking = true;
    foot.replaceChildren(el('p', { className: 'ask' }, say('Stop here? Your ratings are kept.')), button(say('Stop'), () => session.close(), 'plain'), button(say('Keep going'), () => { buttons(); stage.focus(); }, 'main'));
    foot.lastChild.focus();
  };
  const putBack = () => { if (spot) { spot.replaceWith(stage.querySelector('.q')); spot = null; } };
  const turn = (q, show) => { if (answer(q).hidden === show) q.querySelector('.reveal').click(); open = show; };
  const tick = () => {
    const left = Math.round((ends - Date.now()) / 1000), t = Math.abs(left);
    const time = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
    clock.textContent = left < 0 ? say('Over by {time}', { time }) : time;
    clock.classList.toggle('over', left < 0);
  };
  function show() {
    putBack();
    count.textContent = say('{n} of {all}', { n: Math.min(at + 1, list.length), all: list.length });
    line.firstChild.style.transform = `scaleX(${at / list.length})`;
    const q = list[at];
    if (!q) return finish();
    spot = document.createComment('');
    q.before(spot);
    window.reader.cover(session, q.dataset.page.split('/')[0]); // in the color of its course
    const where = name(q.dataset.page);
    from.innerHTML = `${inline(where.note)}<span>${inline(where.course)}</span>`;
    stage.replaceChildren(...(mixed ? [from] : []), q);
    stage.scrollTop = 0;
    turn(q, false);
    build.draw(q);
    window.reader.math?.(q);
    buttons();
    stage.focus(); // not a button, so that no key presses one by accident
  }
  function buttons() {
    asking = false;
    const move = (by) => { at = Math.max(0, at + by); show(); };
    const mark = (ok) => { const q = list[at]; rate(q.dataset.page, q.dataset.try, q.dataset.asked, ok, true, +q.dataset.section); went.set(q, ok); move(1); };
    foot.replaceChildren(...(open
      ? [aria(button(say('Not yet'), () => mark(0), 'plain'), { keyshortcuts: '1' }), aria(button(say('I had it'), () => mark(1), 'main'), { keyshortcuts: '2' })]
      : [button(say('Back'), () => move(-1), 'plain'), button(say('Skip'), () => move(1), 'plain'), button(say('Show answer'), () => { turn(list[at], true); buttons(); stage.focus(); }, 'main')]));
    foot.firstChild.disabled = !open && at === 0;
  }
  function finish() {
    clearInterval(ticking);
    const missed = list.filter((q) => went.get(q) === 0), had = list.filter((q) => went.get(q) === 1).length;
    line.firstChild.style.transform = 'none';
    count.textContent = say('Done');
    open = false;
    const pages = new Map();
    for (const [q, ok] of went) { const p = pages.get(q.dataset.page) ?? { had: 0, all: 0 }; p.all++; p.had += ok; pages.set(q.dataset.page, p); }
    const here = new Set(list.map((q) => q.dataset.page));
    const others = exam ? [] : Object.entries(window.reader.mine.tries).map(([page, qs]) => [page, Object.values(qs).filter(due).length]).filter(([page, n]) => n && !here.has(page) && name(page).note);
    const link = (page, search = '') => el('a', { href: `${root}courses/${page}${search}`, innerHTML: inline(name(page).note) });
    stage.replaceChildren(el('div', { className: 'result' }, el('h2', {}, went.size ? say('{n} of {all} went well', { n: had, all: went.size }) : say('No question answered')),
      el('p', {}, went.size ? say('What went well comes back later, after 1, 3, 7, 16 and then 35 days. The rest stays on your review list.') : say('Skipped questions keep their place.')),
      mixed && pages.size > 1 ? el('div', {}, el('h3', {}, say('By chapter, weakest first')), el('ul', { className: 'scores' }, ...[...pages].sort(([, a], [, b]) => a.had / a.all - b.had / b.all).map(([page, p]) => el('li', {}, link(page), el('span', {}, say('{n} of {all}', { n: p.had, all: p.all })))))) : '',
      others.length ? el('p', {}, el('a', { href: `${root}study.html#review`, onclick: () => session.close() }, say('Review {n} more in other notes', { n: others.reduce((n, [, k]) => n + k, 0) }))) : ''));
    window.reader.math?.(stage);
    foot.replaceChildren(...(missed.length ? [button(missed.length > 1 ? say('Try the {n} again', { n: missed.length }) : say('Try it again'), () => start(missed, { mixed, exam }), 'plain')] : []), button(say('Close'), () => session.close(), 'main'));
    foot.lastChild.focus();
  }
  /** `mixed`: say where each question comes from. `minutes`: show a clock. */
  function start(questions, { shuffle = false, mixed: many = false, minutes = 0, exam: test = false } = {}) {
    if (!questions.length) return;
    putBack();
    list = [...questions];
    asking = false;
    if (shuffle) for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    at = 0;
    mixed = many;
    exam = test;
    went = new Map();
    clearInterval(ticking);
    clock.hidden = !minutes;
    if (minutes) { ends = Date.now() + minutes * 60000; tick(); ticking = setInterval(tick, 1000); }
    if (!session.open) session.showModal();
    show();
  }
  session.addEventListener('close', () => { clearInterval(ticking); putBack(); });
  session.addEventListener('cancel', (e) => { e.preventDefault(); leave(); });
  session.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); if (asking) { buttons(); stage.focus(); } else leave(); return; }
    if (asking) return;
    if (e.target.matches('button, a, summary') && (e.key === 'Enter' || e.key === ' ')) return;
    const ready = !open && foot.lastChild; // space shows an answer but never rates it
    const press = { ' ': ready, Enter: ready, 1: open && foot.firstChild, 2: open && foot.lastChild, ArrowRight: !open && foot.children[1], ArrowLeft: !open && foot.firstChild }[e.key];
    if (!press || press.disabled) return;
    e.preventDefault();
    press.click();
  });
  document.body.append(session);
  return { start, session };
};

window.noteStudy = ({ main, hero, here, root, course, build, setView, search, index, book }) => {
  const { el, button, due, popup, close, settings, watch, toast } = window.reader;
  const all = [...main.querySelectorAll('.q')].filter((q) => q.querySelector('.ans'));
  const entry = (q) => window.reader.mine.tries[here]?.[q.dataset.try];
  const sets = () => [
    ['review', all.filter((q) => entry(q) && due(entry(q))), (questions) => say('{questions} to review now', { questions })],
    ['new', all.filter((q) => !entry(q)), (questions) => say('{questions} not tried yet', { questions })],
    ['exam', all.filter((q) => /exam/i.test(q.closest('section')?.querySelector('h2')?.dataset.src ?? '')), (questions) => say('{questions} in the style of the exams', { questions })],
    ['all', all, (questions) => say('{questions} in this note', { questions })],
  ];
  const { start } = window.practiceRoom({ root, build });
  const chooser = (near) => {
    const mix = el('input', { type: 'checkbox' });
    popup(el('div', { className: 'sets' }, el('b', {}, say('One question at a time')), ...sets().filter(([id, qs]) => qs.length && (id === 'all' || qs.length < all.length || id === 'review')).map(([, qs, label]) => button(label(plural(qs.length, 'question')), () => { close(); start(qs, { shuffle: mix.checked }); })),
      el('label', {}, mix, ' ', say('In random order'))), near, say('Practice'));
  };
  if (all.length) {
    const go = button(say('Practice'), () => chooser(go), 'main practise');
    watch(() => { const n = sets()[0][1].length; go.textContent = n ? say('Practice one by one ({n} to review)', { n }) : say('Practice one by one'); });
    hero.querySelector('.desk').prepend(go);
    main.querySelectorAll('section').forEach((section) => { // the questions of one section, right where it ends
      const own = all.filter((q) => section.contains(q));
      if (own.length) section.querySelector('.sec-end > .tick')?.after(button(say('Practice these {n}', { n: own.length }), () => start(own), 'plain'));
    });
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
  const KEYS = [['/', say('Search every note'), search], ['j', say('Next card'), () => step(1)], ['k', say('Card before'), () => step(-1)],
    ...(book ? [] : [['p', say('Practice one by one'), () => all.length && chooser(hero.querySelector('.practise').getBoundingClientRect().bottom > 0 && hero.querySelector('.practise').offsetParent ? hero.querySelector('.practise') : document.querySelector('.views'))]]),
    ['m', say('Star, highlight or write next to a paragraph; arrows move on'), () => {}],
    book ? ['r', say('Cover the notes, or show them'), () => setView(main.dataset.view === 'recall' ? 'all' : 'recall')] : ['n', say('Only the key points, or everything'), () => setView(main.dataset.view === 'copy' ? 'all' : 'copy')], ['i', say('Show or hide the index'), () => index()], ['?', say('This list'), () => help()]];
  const help = () => popup(el('div', { className: 'keys' }, el('b', {}, say('Keyboard shortcuts')), el('dl', {}, ...KEYS.flatMap(([key, label]) => [el('dt', {}, el('kbd', {}, key)), el('dd', {}, label)])),
    book ? '' : el('p', {}, say('In a practice session: space shows the answer, 1 is “Not yet”, 2 is “I had it”.'))), document.querySelector('.gear'), say('Keyboard shortcuts'));
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.key === '/' || e.target.closest?.('input, textarea, select, dialog') || document.querySelector('dialog[open]')) return;
    const found = KEYS.find(([key]) => key === e.key);
    if (!found) return;
    e.preventDefault();
    found[2]();
  });

  // ---------- more lines in the settings ----------
  settings(...(course ? [[say('Keep this course for offline reading'), () => window.keepOffline(root, [course], (words) => toast(words, [], true))]] : []), [say('Print what is shown'), () => print()], [say('Keyboard shortcuts'), help, 'help']);
};
