/* The homepage. Without an address part it shows where reading stopped, what to review, and how far every course is.
   With one, such as #chem-201, it shows the contents of that course. */
(() => {
  const { el, aria, button, inline, title, seal, cover, tint, settings, watch, due, hash, toast } = window.reader;
  const { build, waiting, icon, tools, root } = window.shell;
  const courses = window.CATALOG?.courses ?? [], main = document.querySelector('main');
  const setCurrent = build(main);
  const maker = window.noteBuild(root), formulas = maker.math;
  window.reader.math = (node) => formulas(node); // in titles
  settings([say('Keep all notes for offline reading'), () => window.keepOffline('', courses, (words) => toast(words, [], true))]);
  const foot = el('footer', {}, el('a', { href: 'courses/_template/note.html' }, say('Note template')), el('a', { href: 'https://github.com/sleepycloud-06/Notes/blob/main/AGENTS.md' }, say('Instructions for AI')), el('a', { href: 'https://github.com/sleepycloud-06/Notes' }, say('Repo')));
  const tell = (head, message) => { setCurrent('home'); main.replaceChildren(el('div', { className: 'none' }, el('h1', {}, head), el('p', {}, message)), foot); };
  if (!window.CATALOG) return tell(say('The list of notes did not load'), say('catalog.js has a mistake in it. Ask an AI to run tools/check.py and fix it.'));
  if (!courses.length) return tell(say('No courses yet'), say('Give your course materials to an AI that can write to this repo, and ask it to follow AGENTS.md. It writes the note and adds the course here.'));

  // ---------- what is known about each note ----------
  const all = courses.flatMap((course) => course.notes.map((note) => {
    const page = `${course.id}/${note.file}`;
    return { course, note, page, href: `courses/${page}`, sections: (window.OUTLINE?.[page] ?? []).map(([name, questions]) => ({ name: sayTitle(name), questions, key: hash(name) })) };
  }));
  const byPage = new Map(all.map((x) => [x.page, x]));
  const number = (note) => { const [, kind, no] = /^(ch|chapter|unit|week|lecture|honors)-?0*(\d+)/i.exec(note.file) ?? []; return !no ? '' : kind === 'honors' ? `H${no}` : no; };
  const short = (html) => html.replace(/^(?:(?:Unit|Chapter|Week|Lecture|Honors) \d+: |第 \d+ (?:单元|章|周|讲)：|荣誉 \d+：)/, ''); // the number already stands beside it
  const newest = (mine) => Object.entries(mine.places).filter(([page, x]) => byPage.has(page) && x.at).sort(([, a], [, b]) => b.at - a.at)[0];
  /** How far a note is: its sections, which are done, and which have a question to ask again. */
  const state = (mine, x) => {
    const done = mine.done[x.page] ?? {}, seen = mine.places[x.page], again = new Set(Object.values(mine.tries[x.page] ?? {}).filter(due).map((q) => q.s));
    const known = x.sections.length ? x.sections.map((s, i) => ({ name: s.name, done: !!done[s.key], due: again.has(i + 1) })) : Array.from({ length: seen?.n ?? 0 }, (_, i) => ({ name: say('Section {n}', { n: i + 1 }), done: i < Object.keys(done).length }));
    const n = known.filter((s) => s.done).length;
    return { sections: known, done: n, finished: n > 0 && n >= known.length, here: seen?.at ? +/^s(\d+)/.exec(seen.id ?? '')?.[1] || 0 : 0, seen };
  };
  const plain = (s) => s.replace(/\\\(|\\\)|[*{}]/g, '').replace(/_|\^/g, '');
  /** With an address, every square is a link to its section. */
  const cells = (s, spot = true, href = '') => aria(el('span', { className: 'cells' }, ...s.sections.map((x, i) => {
    const node = el(href ? 'a' : 'i', { ...(href && { href: `${href}#s${i + 1}`, tabIndex: -1 }), className: [x.done && 'on', x.due && 'due', spot && i + 1 === s.here && 'here'].filter(Boolean).join(' '), title: `${i + 1}. ${plain(x.name)}${x.done ? say(', done') : ''}${x.due ? say(', has questions to review') : ''}` });
    if (href) aria(node, { label: say('Section {title}', { title: node.title }) });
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
  const go = el('section', { className: 'continue' }), start = el('h1'), picture = window.plate(courses[0]?.id);
  const front = el('div', { className: 'cover art' }, picture, el('div', { className: 'label' }, el('header', { className: 'top' }, start, title(el('p', { className: 'sub' }), 'site:subtitle', say('{courses}, {notes}', { courses: plural(courses.length, 'course'), notes: plural(all.length, 'note') }))), go));
  const jobs = el('div', { className: 'jobs' });
  const job = (name, head, words, href, act) => el('a', { className: 'job', href }, icon(name), el('span', {}, el('b', {}, head), el('span', {}, words)), el('span', { className: 'act' }, act));
  watch((mine) => {
    const last = newest(mine);
    start.textContent = last ? say('Continue where you stopped') : say('Where do you want to start?');
    go.hidden = !last;
    front.classList.toggle('low', !last);
    if (last) {
      const [page, at] = last, x = byPage.get(page), s = state(mine, x), done = s.finished;
      const mates = all.filter((o) => o.course === x.course), i = mates.indexOf(x), next = done ? [...mates.slice(i + 1), ...mates.slice(0, i)].find((o) => !state(mine, o).finished) : null; // a finished note leads to the next one that is not
      const y = next ?? x, now = next ? state(mine, next) : s, spot = next ? now.here && now.seen : done ? null : at, whole = done && !next, part = now.sections[now.here - 1];
      cover(front, y.course.id);
      picture.show(y.course.id);
      go.replaceChildren(
        el('div', { className: 'what' }, title(el('h2'), `title:${y.page}`, y.note.title, false),
          el('p', {}, title(el('span', { className: 'of' }), `name:${y.course.id}`, y.course.name, false), whole ? say('You finished every note of this course') : next && !spot ? say('Next, after the note you finished') : part ? el('span', { innerHTML: `${say('Section {n} of {all}:', { n: now.here, all: now.sections.length })}${say(' ')}${inline(part.name)}` }) : el('span', { innerHTML: inline(sayTitle(at.h ?? '')) }))),
        cells(now),
        el('div', { className: 'choices' }, whole ? el('a', { className: 'main', href: `study.html#exam/${y.course.id}` }, say('Practice for the exam')) : el('a', { className: 'main', href: y.href + (spot?.id ? `#${spot.id}` : '') }, next && !spot ? say('Start reading') : say('Continue reading')), el('a', { className: 'plain', href: `${y.href}?view=copy` }, say('Key points'))));
      window.reader.math?.(go);
    }
    const k = waiting(mine), pages = Object.entries(mine.tries).filter(([page, qs]) => byPage.has(page) && Object.values(qs).some(due)).length;
    jobs.replaceChildren(
      k ? job('review', say('{questions} to review', { questions: plural(k, 'question') }), say('From {notes}', { notes: plural(pages, 'note') }), 'study.html#review', say('Start'))
        : job('review', say('Nothing to review today'), say('Questions return when they are due'), 'study.html#review', ''),
      job('exam', say('Practice for an exam'), say('Mixed questions, against the clock'), 'study.html#exam', say('Set up')));
  });

  // ---------- tools ----------
  const mix = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let room;
  /** Five questions, first those that are due, then new ones, from up to three of the notes the reader has opened. */
  const quick = async () => {
    const { places, tries } = window.reader.mine, begun = all.filter((x) => places[x.page]?.at || tries[x.page]), waits = (x) => Object.values(tries[x.page] ?? {}).filter(due).length;
    const notes = mix(begun.length ? begun : all).sort((a, b) => waits(b) - waits(a)).slice(0, 3);
    const boxes = await Promise.all(notes.map((x) => maker.whole(x.page, x.href)));
    const questions = boxes.flatMap((box) => [...box.querySelectorAll('.q')]).filter((q) => q.querySelector('.ans')), tried = (q) => window.reader.mine.tries[q.dataset.page]?.[q.dataset.try];
    const rank = (q) => (tried(q) ? (due(tried(q)) ? 0 : 2) : 1);
    room ??= window.practiceRoom({ root, build: maker });
    room.start(mix(questions).sort((a, b) => rank(a) - rank(b)).slice(0, 5), { mixed: true });
  };
  const TOOLS = [['bolt', say('Quick five'), say('Mixed questions'), quick], ['timer', say('Focus timer'), say('With breaks'), async (b) => (await tools()).timer(b)], ['table', say('Periodic table'), say('And its trends'), async () => (await tools()).table()],
    ['scales', say('Molar mass'), say('From a formula'), async () => (await tools()).mass()], ['constant', say('Constants'), say('And conversions'), async () => (await tools()).constants()], ['map', say('Knowledge map'), say('How it all connects'), 'map.html']];
  const toolbox = aria(el('div', { className: 'toolbox' }, ...TOOLS.map(([name, label, words, open], i) => {
    const b = tint(typeof open === 'string' ? el('a', { className: 'tool', href: open }) : button('', async () => {
      if (b.getAttribute('aria-busy') === 'true') return;
      b.setAttribute('aria-busy', true);
      try { await open(b); } catch { toast(say('That did not load. Check your connection and try again.')); } finally { b.removeAttribute('aria-busy'); }
    }, 'tool'), `c${i + 1}`);
    b.append(icon(name), el('span', {}, el('b', {}, label), el('small', {}, words)));
    return b;
  })), { role: 'group', label: say('Tools') });

  const books = el('div', { className: 'books' });
  const home = el('div', { className: 'view' }, front, toolbox, jobs, el('h2', { className: 'books-head' }, say('Courses')), books);
  for (const course of courses) {
    const notes = all.filter((x) => x.course === course), sum = el('span', { className: 'sum' }), chart = aria(el('div', { className: 'chart' }), { role: 'group', label: say('Sections of {course}. Use the arrow keys', { course: course.name }) });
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
      sum.textContent = done ? say('{n} of {notes} finished', { n: done, notes: plural(notes.length, 'note') }) : some ? say('{n} of {all} sections done', { n: some, all: total }) : plural(notes.length, 'note');
      chart.replaceChildren(...notes.map((x, i) => el('div', { className: 'pile' }, aria(el('a', { className: 'no', href: x.href, tabIndex: i ? -1 : 0, title: plain(sayTitle(x.note.title)) }, number(x.note) || '–'), { label: plain(sayTitle(x.note.title)) }), cells(states[i], !states[i].finished && states[i].seen?.at === last, x.href))));
    });
    books.append(cover(el('section', { className: notes.length > 12 ? 'book wide' : 'book' }, el('a', { className: 'book-head', href: `#${course.id}` }, seal(el('span', { className: 'seal' }), course.id, course.seal), title(el('h2'), `name:${course.id}`, course.name, false), sum), chart), course.id));
  }
  home.append(aria(el('p', { className: 'legend' }, say('Each square is a section:'), el('span', {}, el('i'), say('not done')), el('span', {}, el('i', { className: 'on' }), say('done')), el('span', {}, el('i', { className: 'due' }), say('has a question to review')), el('span', {}, el('i', { className: 'here' }), say('you stopped here'))), { hidden: true }));

  // ---------- one course ----------
  const views = new Map([['', home]]);
  for (const course of courses) {
    const notes = all.filter((x) => x.course === course);
    const rows = notes.map((x) => {
      const progress = el('span', { className: 'far' });
      watch((mine) => {
        const s = state(mine, x), n = s.sections.length, fresh = s.seen?.at && new Date(`${x.note.updated}T00:00`) > new Date(s.seen.at);
        progress.replaceChildren(n ? cells(s, !s.finished) : '', el('span', {}, fresh ? say('Changed since you read it') : s.finished ? say('Finished') : s.done ? say('{n} of {all} done', { n: s.done, all: n }) : s.seen?.at ? say('Started') : n ? plural(n, 'section') : ''));
      });
      return el('li', {}, el('a', { className: 'entry', href: x.href }, el('span', { className: 'num' }, number(x.note)),
        el('span', { className: 'text' }, title(el('b'), `title:${x.page}`, x.note.title, true, short), title(el('span', { className: 'covers' }), `covers:${x.page}`, x.note.covers)), progress));
    });
    const sub = [course.code, course.term].filter(Boolean).join(' · ') || plural(notes.length, 'note');
    views.set(course.id, cover(el('div', { className: 'view' },
      cover(el('div', { className: 'cover low art' }, window.plate(course.id), el('div', { className: 'label' },
        el('header', { className: 'top' }, el('div', { className: 'name' }, seal(el('span', { className: 'seal' }), course.id, course.seal), title(el('h1'), `name:${course.id}`, course.name)), title(el('p', { className: 'sub' }), `sub:${course.id}`, sub, true, (html) => html.replace(/ · /g, '<i class="gap"></i>'))),
        el('div', { className: 'choices' }, el('a', { className: 'plain', href: `study.html#keys/${course.id}` }, say('All key points')), el('a', { className: 'plain', href: `study.html#exam/${course.id}` }, say('Exam practice')), el('a', { className: 'plain', href: `map.html#${course.id}` }, say('On the map'))))), course.id),
      el('ol', { className: 'contents' }, ...rows)), course.id));
  }
  main.replaceChildren(...views.values(), foot);
  formulas(document.body);
  let shown = null;
  const open = () => {
    const wanted = decodeURIComponent(location.hash.slice(1)), id = views.has(wanted) ? wanted : '';
    views.forEach((view, key) => { view.hidden = key !== id; });
    setCurrent(id || 'home');
    document.title = id ? `${courses.find((c) => c.id === id).name} | ${say('Notes')}` : say('Notes');
    if (shown !== null && shown !== id) { scrollTo(0, 0); Object.assign(views.get(id).querySelector('h1'), { tabIndex: -1 }).focus({ preventScroll: true }); } // the keyboard goes along
    shown = id;
  };
  addEventListener('hashchange', open);
  open();
})();
