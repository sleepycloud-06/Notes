/* The homepage: every course is a book on a shelf, and the open book shows its contents page.
   Above the shelf stands what the reader was doing: the last note, questions to try again, marks. */
(() => {
  const { el, aria, inline, title, seal, settings, watch } = window.reader;
  const courses = window.CATALOG?.courses ?? [];
  const pick = (selector) => document.querySelector(selector);
  const none = pick('.none'), shelf = pick('.shelf'), library = pick('.library'), count = pick('#count');
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const say = (head, message) => { none.replaceChildren(el('h2', {}, head), el('p', {}, message)); none.hidden = false; };
  title(pick('h1'), 'site:title', 'Notes');
  title(count, 'site:subtitle', count.textContent);
  settings();
  if (!window.CATALOG) return say('The list of notes did not load', 'catalog.js has a mistake in it. Ask an AI to run tools/check.py and fix it.');
  if (!courses.length) return say('No courses yet', 'Give your course materials to an AI that can write to this repo, and ask it to follow AGENTS.md. It writes the note and adds the course here.');

  // ---------- books and contents pages ----------
  const all = courses.flatMap((course) => course.notes.map((note) => ({ course, note, page: `${course.id}/${note.file}`, href: `courses/${course.id}/${note.file}` })));
  const byPage = new Map(all.map((x) => [x.page, x]));
  title(count, 'site:subtitle', `${plural(courses.length, 'course')}, ${plural(all.length, 'note')}`);
  const number = (note) => /^(?:ch|chapter|unit|week|lecture)-?0*(\d+)/i.exec(note.file)?.[1] ?? '';
  const short = (html) => html.replace(/^(?:Unit|Chapter|Week|Lecture) \d+: /, ''); // the number already stands beside it
  const finished = (mine, { page }) => { const n = mine.places[page]?.n ?? 0; return n > 0 && Object.keys(mine.done[page] ?? {}).length >= n; };

  for (const course of courses) {
    const notes = all.filter((x) => x.course === course), sub = [course.code, course.term].filter(Boolean).join(' · ') || plural(notes.length, 'note');
    const state = el('span', { className: 'state' });
    watch((mine) => { const n = notes.filter((x) => finished(mine, x)).length; state.textContent = n ? `${n} of ${notes.length} finished` : plural(notes.length, 'note'); });
    shelf.append(el('a', { className: 'book', href: `#${course.id}` },
      el('span', { className: 'slip' }, title(el('b'), `name:${course.id}`, course.name), el('span', {}, course.code)),
      seal(el('span', { className: 'seal' }), course.id, course.seal), state));

    const rows = notes.map((x) => {
      const progress = el('span', { className: 'progress' });
      watch((mine) => {
        const seen = mine.places[x.page], done = Object.keys(mine.done[x.page] ?? {}).length, n = seen?.n ?? 0;
        const fresh = seen && new Date(`${x.note.updated}T00:00`) > new Date(seen.at);
        progress.replaceChildren(...(!seen ? [] : [
          n ? aria(el('span', { className: 'ticks' }, ...Array.from({ length: n }, (_, i) => el('i', { className: i < done ? 'on' : '' }))), { hidden: true }) : '',
          fresh ? 'Changed since you read it' : done && done >= n ? 'Finished' : done ? `${done} of ${n} sections` : 'Started']));
      });
      return el('li', {}, el('a', { className: 'row', href: x.href }, el('span', { className: 'num' }, number(x.note)),
        title(el('b'), `title:${x.page}`, x.note.title, true, short), title(el('span', { className: 'covers' }), `covers:${x.page}`, x.note.covers), progress));
    });
    none.before(el('section', { className: 'course', id: course.id },
      el('div', { className: 'opened' }, title(el('h2'), `name:${course.id}`, course.name), title(el('p', { className: 'sub' }), `sub:${course.id}`, sub, true, (html) => html.replace(/ · /g, '<i class="gap"></i>'))),
      el('ol', { className: 'contents' }, ...rows)));
  }

  /** Opens a book: the one in the address, else the last one read, else the first. */
  const newest = (mine) => Object.entries(mine.places).filter(([page]) => byPage.has(page)).sort(([, a], [, b]) => b.at - a.at)[0];
  const open = () => {
    const wanted = decodeURIComponent(location.hash.slice(1)), last = newest(window.reader.mine)?.[0];
    const id = courses.some((c) => c.id === wanted) ? wanted : last ? byPage.get(last).course.id : courses[0].id;
    for (const book of shelf.children) { const on = book.hash === `#${id}`; book.classList.toggle('open', on); if (on) book.setAttribute('aria-current', 'true'); else book.removeAttribute('aria-current'); }
    document.querySelectorAll('.course').forEach((section) => { section.hidden = section.id !== id; });
    const book = shelf.querySelector('.open');
    shelf.scrollLeft = book.offsetLeft - (shelf.clientWidth - book.offsetWidth) / 2;
  };
  shelf.addEventListener('click', (e) => { // no jump down the page when a book is opened
    const book = e.target.closest('.book');
    if (!book || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    history.replaceState(null, '', book.hash);
    open();
  });
  addEventListener('hashchange', open);
  open();

  // ---------- pick up where you left off ----------
  const pickup = pick('.pickup');
  const clean = (s) => inline((s ?? '').replace(/\\[([].*?\\[)\]]/g, '…').slice(0, 130));
  const drawer = (label, groups) => el('details', {}, el('summary', {}, label), el('div', { className: 'drawer' }, ...groups.map(([page, items]) => {
    const x = byPage.get(page);
    return el('section', {}, title(el('h3'), `title:${page}`, x.note.title, false), el('ul', {}, ...items.map(([id, html]) => el('li', {}, el('a', { href: `${x.href}#${id}`, innerHTML: html })))));
  })));
  const kept = new Set(); // drawers stay open when something changes in another tab
  watch((mine) => {
    pickup.querySelectorAll('details').forEach((d) => kept[d.open ? 'add' : 'delete'](d.dataset.kind));
    const last = newest(mine), parts = [];
    if (last) {
      const [page, at] = last, x = byPage.get(page);
      parts.push(el('a', { className: 'resume', href: x.href + (at.id ? `#${at.id}` : '') }, el('span', {}, 'Continue reading'), title(el('b'), `title:${page}`, x.note.title, false), at.h ? el('span', { className: 'spot', innerHTML: `at ${clean(at.h)}` }) : ''));
    }
    const tries = Object.entries(mine.tries).filter(([page]) => byPage.has(page)).map(([page, qs]) => [page, Object.entries(qs).filter(([, q]) => !q.ok).map(([id, q]) => [id, clean(q.t)])]).filter(([, qs]) => qs.length);
    const marks = Object.entries(mine.marks).filter(([page]) => byPage.has(page)).map(([page, ms]) => [page, Object.entries(ms).map(([id, m]) => [id, `${m.s ? '★ ' : ''}${m.n ? '✎ ' : ''}${clean(m.n || m.t)}`])]);
    const sum = (groups) => groups.reduce((n, [, items]) => n + items.length, 0);
    for (const [kind, groups, label] of [['tries', tries, `${plural(sum(tries), 'question')} to try again`], ['marks', marks, plural(sum(marks), 'mark')]]) {
      if (!groups.length) continue;
      const d = drawer(label, groups);
      d.dataset.kind = kind;
      d.open = kept.has(kind);
      parts.push(d);
    }
    pickup.hidden = !parts.length;
    pickup.replaceChildren(...parts);
  });

  // ---------- search ----------
  const find = pick('.find'), input = find.querySelector('input');
  find.hidden = false;
  window.noteSearch({ input, out: pick('.results'), first: pick('.book.open')?.hash.slice(1), busy: (on) => { library.hidden = on; } });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.activeElement === input && input.value) { input.value = ''; input.dispatchEvent(new Event('input')); }
    if (e.key !== '/' || e.metaKey || e.ctrlKey || e.target.closest?.('input, textarea, select')) return;
    e.preventDefault();
    input.focus();
  });
})();
