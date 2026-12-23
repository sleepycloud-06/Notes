/* The homepage. Without an address part it shows where reading stopped, what to review, and how far every course is.
   With one, such as #chem-201, it shows the contents of that course. */
(() => {
  const { el, aria, inline, title, seal, cover, settings, watch, due, day, hash, toast } = window.reader;
  const { build, waiting, icon } = window.shell;
  const courses = window.CATALOG?.courses ?? [], main = document.querySelector('main');
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`, art = (course) => window.coverArt?.(course.seal) ?? '';
  const setCurrent = build(main);
  settings(['Keep all notes for offline reading', () => window.keepOffline('', courses, (words) => toast(words, [], true))]);
  const foot = el('footer', {}, el('a', { href: 'courses/_template/note.html' }, 'Note template'), el('a', { href: 'https://github.com/sleepycloud-06/Notes/blob/main/AGENTS.md' }, 'Instructions for AI'), el('a', { href: 'https://github.com/sleepycloud-06/Notes' }, 'Repo'));
  const tell = (head, message) => { setCurrent('home'); main.replaceChildren(el('div', { className: 'none' }, el('h1', {}, head), el('p', {}, message)), foot); };
  if (!window.CATALOG) return tell('The list of notes did not load', 'catalog.js has a mistake in it. Ask an AI to run tools/check.py and fix it.');
  if (!courses.length) return tell('No courses yet', 'Give your course materials to an AI that can write to this repo, and ask it to follow AGENTS.md. It writes the note and adds the course here.');

  // ---------- what is known about each note ----------
  const all = courses.flatMap((course) => course.notes.map((note) => {
    const page = `${course.id}/${note.file}`;
    return { course, note, page, href: `courses/${page}`, sections: (window.OUTLINE?.[page] ?? []).map(([name, questions]) => ({ name, questions, key: hash(name) })) };
  }));
  const byPage = new Map(all.map((x) => [x.page, x]));
  const number = (note) => /^(?:ch|chapter|unit|week|lecture)-?0*(\d+)/i.exec(note.file)?.[1] ?? '';
  const short = (html) => html.replace(/^(?:Unit|Chapter|Week|Lecture) \d+: /, ''); // the number already stands beside it
  const newest = (mine) => Object.entries(mine.places).filter(([page, x]) => byPage.has(page) && x.at).sort(([, a], [, b]) => b.at - a.at)[0];
  /** How far a note is: its sections, which are done, and which have a question to ask again. */
  const state = (mine, x) => {
    const done = mine.done[x.page] ?? {}, seen = mine.places[x.page], again = new Set(Object.values(mine.tries[x.page] ?? {}).filter(due).map((q) => q.s));
    const known = x.sections.length ? x.sections.map((s, i) => ({ name: s.name, done: !!done[s.key], due: again.has(i + 1) })) : Array.from({ length: seen?.n ?? 0 }, (_, i) => ({ name: `Section ${i + 1}`, done: i < Object.keys(done).length }));
    const n = known.filter((s) => s.done).length;
    return { sections: known, done: n, finished: n > 0 && n >= known.length, here: seen?.at ? +/^s(\d+)/.exec(seen.id ?? '')?.[1] || 0 : 0, seen };
  };
  const plain = (s) => s.replace(/\\\(|\\\)|[*{}]/g, '').replace(/_|\^/g, '');
  /** With an address, every square is a link to its section. */
  const cells = (s, spot = true, href = '') => aria(el('span', { className: 'cells' }, ...s.sections.map((x, i) => {
    const node = el(href ? 'a' : 'i', { ...(href && { href: `${href}#s${i + 1}`, tabIndex: -1 }), className: [x.done && 'on', x.due && 'due', spot && i + 1 === s.here && 'here'].filter(Boolean).join(' '), title: `${i + 1}. ${plain(x.name)}${x.done ? ', done' : ''}${x.due ? ', has questions to review' : ''}` });
    if (href) aria(node, { label: `Section ${node.title}` });
    node.dataset.s = i + 1;
    return node;
  })), href ? {} : { hidden: true });
  main.addEventListener('click', (e) => { // a cell opens its own section
    const cell = e.target.closest('.cells i[data-s]'), a = cell?.closest('a');
    if (!a || e.metaKey || e.ctrlKey || matchMedia('(pointer: coarse)').matches || document.body.classList.contains('editing')) return;
    e.preventDefault();
    location.href = `${a.getAttribute('href').split('#')[0]}#s${cell.dataset.s}`;
  });

  // ---------- home ----------
  const go = el('section', { className: 'continue' }), start = el('h1');
  const jobs = el('div', { className: 'jobs' });
  const home = el('div', { className: 'view' }, el('header', { className: 'top' }, start, title(el('p', { className: 'sub' }), 'site:subtitle', `${plural(courses.length, 'course')}, ${plural(all.length, 'note')}`)), go, jobs);
  const job = (name, head, words, href, act) => el('a', { className: 'job', href }, icon(name), el('span', {}, el('b', {}, head), el('span', {}, words)), el('span', { className: 'act' }, act));
  watch((mine) => {
    const last = newest(mine);
    start.textContent = last ? 'Continue where you stopped' : 'Where do you want to start?';
    go.hidden = !last;
    if (last) {
      const [page, at] = last, x = byPage.get(page), s = state(mine, x), done = s.finished;
      const mates = all.filter((o) => o.course === x.course), i = mates.indexOf(x), next = done ? [...mates.slice(i + 1), ...mates.slice(0, i)].find((o) => !state(mine, o).finished) : null; // a finished note leads to the next one that is not
      const y = next ?? x, now = next ? state(mine, next) : s, spot = next ? now.here && now.seen : done ? null : at, whole = done && !next, part = now.sections[now.here - 1];
      cover(go, y.course.id);
      go.replaceChildren(art(y.course),
        el('div', { className: 'what' }, title(el('h2'), `title:${y.page}`, y.note.title, false),
          el('p', {}, title(el('span', { className: 'of' }), `name:${y.course.id}`, y.course.name, false), whole ? 'You finished every note of this course' : next && !spot ? 'Next, after the note you finished' : part ? el('span', { innerHTML: `Section ${now.here} of ${now.sections.length}: ${inline(part.name)}` }) : el('span', { innerHTML: inline(at.h ?? '') }))),
        cells(now),
        el('div', { className: 'choices' }, whole ? el('a', { className: 'main', href: `study.html#exam/${y.course.id}` }, 'Practice for the exam') : el('a', { className: 'main', href: y.href + (spot?.id ? `#${spot.id}` : '') }, next && !spot ? 'Start reading' : 'Continue reading'), el('a', { className: 'plain', href: `${y.href}?view=copy` }, 'Key points')));
      window.reader.math?.(go);
    }
    const k = waiting(mine), pages = Object.entries(mine.tries).filter(([page, qs]) => byPage.has(page) && Object.values(qs).some(due)).length;
    jobs.replaceChildren(
      k ? job('review', `${plural(k, 'question')} to review`, `From ${plural(pages, 'note')}`, 'study.html#review', 'Start')
        : job('review', 'Nothing to review today', 'Questions return when they are due', 'study.html#review', ''),
      job('exam', 'Practice for an exam', 'Mixed questions, against the clock', 'study.html#exam', 'Set up'));
  });

  const books = el('div', { className: 'books' });
  home.append(books);
  // long courses take the whole width, and so does one that would stand alone beside a gap
  const wide = new Set();
  let row = [];
  for (const course of [...courses, null]) {
    const long = !course || course.notes.length > 12;
    if (long && row.length % 2) wide.add(row.at(-1));
    if (long) { row = []; wide.add(course); } else row.push(course);
  }
  for (const course of courses) {
    const notes = all.filter((x) => x.course === course), sum = el('span', { className: 'sum' }), chart = aria(el('div', { className: 'chart' }), { role: 'group', label: `Sections of ${course.name}. Use the arrow keys` });
    chart.addEventListener('keydown', (e) => { // one stop for the whole chart; the arrows move inside it
      const piles = [...chart.children].map((p) => [...p.querySelectorAll('a')]), x = piles.findIndex((p) => p.includes(document.activeElement)), y = piles[x]?.indexOf(document.activeElement);
      const [dx, dy] = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key] ?? [];
      const to = dx === undefined ? null : dx ? piles[x + dx]?.[Math.min(y, piles[x + dx].length - 1)] : piles[x]?.[y + dy];
      if (dx === undefined) return;
      e.preventDefault();
      if (!to) return;
      document.activeElement.tabIndex = -1;
      to.tabIndex = 0;
      to.focus();
    });
    watch((mine) => {
      const states = notes.map((x) => state(mine, x)), last = Math.max(...states.map((s) => (s.here && s.seen.at) || 0)), done = states.filter((s) => s.finished).length, total = states.reduce((n, s) => n + s.sections.length, 0), some = states.reduce((n, s) => n + s.done, 0);
      sum.textContent = done ? `${done} of ${plural(notes.length, 'note')} finished` : some ? `${some} of ${total} sections done` : plural(notes.length, 'note');
      chart.replaceChildren(...notes.map((x, i) => el('div', { className: 'pile' }, aria(el('a', { className: 'no', href: x.href, tabIndex: i ? -1 : 0, title: x.note.title }, number(x.note) || '–'), { label: plain(x.note.title) }), cells(states[i], !states[i].finished && states[i].seen?.at === last, x.href))));
    });
    books.append(cover(el('section', { className: `book${wide.has(course) ? ' wide' : ''}${notes.length > 12 ? ' long' : ''}` }, art(course), el('a', { className: 'book-head', href: `#${course.id}` }, seal(el('span', { className: 'seal' }), course.id, course.seal), title(el('h2'), `name:${course.id}`, course.name, false), sum), chart), course.id));
  }
  home.append(aria(el('p', { className: 'legend' }, 'Each square is a section:', el('span', {}, el('i'), 'not done'), el('span', {}, el('i', { className: 'on' }), 'done'), el('span', {}, el('i', { className: 'due' }), 'has a question to review'), el('span', {}, el('i', { className: 'here' }), 'you stopped here')), { hidden: true }));

  // four weeks of study, darker for days with more work
  const calendar = el('section', { className: 'calendar' });
  watch((mine) => {
    const today = new Date(), first = new Date(today);
    first.setDate(today.getDate() - 27);
    const days = Array.from({ length: 28 }, (_, i) => { const d = new Date(first); d.setDate(first.getDate() + i); return { d, n: mine.days[day(d)] ?? 0 }; });
    const active = days.filter((c) => c.n).length;
    calendar.hidden = !active;
    calendar.replaceChildren(el('p', {}, el('b', {}, `${plural(active, 'day')} of study`), ' in the last four weeks'), aria(el('div', { className: 'days' }, ...days.map(({ d, n }) => el('i', { className: n > 24 ? 'l3' : n > 8 ? 'l2' : n ? 'l1' : '', title: d.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }) }))), { hidden: true }));
  });
  home.append(calendar);

  // ---------- one course ----------
  const views = new Map([['', home]]);
  for (const course of courses) {
    const notes = all.filter((x) => x.course === course);
    const rows = notes.map((x) => {
      const progress = el('span', { className: 'far' });
      watch((mine) => {
        const s = state(mine, x), n = s.sections.length, fresh = s.seen?.at && new Date(`${x.note.updated}T00:00`) > new Date(s.seen.at);
        progress.replaceChildren(n ? cells(s, !s.finished) : '', el('span', {}, fresh ? 'Changed since you read it' : s.finished ? 'Finished' : s.done ? `${s.done} of ${n} done` : s.seen?.at ? 'Started' : n ? plural(n, 'section') : ''));
      });
      return el('li', {}, el('a', { className: 'entry', href: x.href }, el('span', { className: 'num' }, number(x.note)),
        el('span', { className: 'text' }, title(el('b'), `title:${x.page}`, x.note.title, true, short), title(el('span', { className: 'covers' }), `covers:${x.page}`, x.note.covers)), progress));
    });
    const sub = [course.code, course.term].filter(Boolean).join(' · ') || plural(notes.length, 'note');
    views.set(course.id, cover(el('div', { className: 'view' },
      el('header', { className: 'top plate' }, art(course), el('div', { className: 'name' }, seal(el('span', { className: 'seal' }), course.id, course.seal), title(el('h1'), `name:${course.id}`, course.name)), title(el('p', { className: 'sub' }), `sub:${course.id}`, sub, true, (html) => html.replace(/ · /g, '<i class="gap"></i>'))),
      el('div', { className: 'choices' }, el('a', { className: 'plain', href: `study.html#keys/${course.id}` }, 'All key points'), el('a', { className: 'plain', href: `study.html#exam/${course.id}` }, 'Exam practice')),
      el('ol', { className: 'contents' }, ...rows)), course.id));
  }
  main.replaceChildren(...views.values(), foot);
  let shown = null;
  const open = () => {
    const wanted = decodeURIComponent(location.hash.slice(1)), id = views.has(wanted) ? wanted : '';
    views.forEach((view, key) => { view.hidden = key !== id; });
    setCurrent(id || 'home');
    document.title = id ? `${courses.find((c) => c.id === id).name} | Notes` : 'Notes';
    if (shown !== null && shown !== id) { scrollTo(0, 0); Object.assign(views.get(id).querySelector('h1'), { tabIndex: -1 }).focus({ preventScroll: true }); } // the keyboard goes along
    shown = id;
  };
  addEventListener('hashchange', open);
  open();
})();
