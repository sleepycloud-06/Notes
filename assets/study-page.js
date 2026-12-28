/* study.html: what goes across many notes. The part of the address after # says which page it is:
   #keys/chem-201 (what to write down, chapter by chapter), #print/chem-201 (the same on paper), #review (questions that are due),
   #exam/chem-201, #marks. */
(() => {
  const { el, aria, button, inline, trim, title, seal, cover, settings, watch, due, next, change, toast } = window.reader;
  const { build: menu, root } = window.shell;
  const main = document.querySelector('main'), courses = window.CATALOG?.courses ?? [];
  const setCurrent = menu(main), build = window.noteBuild(root);
  window.reader.math = (node) => build.math(node);
  build.math(document.body); // titles in the menu
  settings([say('Print what is shown'), () => print()]);
  if (!courses.length) { main.replaceChildren(el('div', { className: 'none' }, el('h1', {}, say('No notes yet')), el('p', {}, say('Once the first note is in the catalog, its key points and questions stand here.')))); return; }

  const all = courses.flatMap((course) => course.notes.map((note) => ({ course, note, page: `${course.id}/${note.file}`, href: `${root}courses/${course.id}/${note.file}`, sections: window.OUTLINE?.[`${course.id}/${note.file}`] })));
  const byPage = new Map(all.map((x) => [x.page, x]));
  const name = (x, tag = 'span') => title(el(tag), `title:${x.page}`, x.note.title, false);
  const { start } = window.practiceRoom({ root, build });

  const get = (x) => build.whole(x.page, x.href);
  /** Fills a node with the beginning of a question or paragraph. The reader's data has it in English; in Chinese it follows in a moment. */
  const inTongue = (node, page, words, most) => {
    node.innerHTML = inline(trim(words, most));
    window.bilingual?.recall(page, words).then((chinese) => { if (chinese) { node.innerHTML = inline(trim(chinese, most)); build.math(node); } });
    return node;
  };
  /** While notes load, the button says so. */
  const busy = async (b, work) => {
    const was = b.textContent;
    b.disabled = true;
    b.textContent = say('Loading…');
    try { return await work(); } catch { toast(say('Some notes did not load. Check your connection and try again.')); return null; } finally { b.disabled = false; b.textContent = was; }
  };
  const latest = (course) => Object.entries(window.reader.mine.places).filter(([page, x]) => byPage.has(page) && x.at && (!course || byPage.get(page).course === course)).sort(([, a], [, b]) => b.at - a.at)[0]?.[0];
  /** Which course: the one in the address, else the one read last. */
  const chosen = (id) => courses.find((c) => c.id === id) ?? byPage.get(latest())?.course ?? courses[0];
  /** The title of a page. In a style with pictures it stands on the one of the course. */
  const top = (words, sub, course = chosen()) => el('div', { className: 'cover low slim art' }, window.plate(course?.id), el('div', { className: 'label' }, el('header', { className: 'top' }, el('h1', {}, words), sub ? el('p', { className: 'sub' }, sub) : '')));
  const choice = (place, course) => aria(el('nav', { className: 'picks' }, ...courses.map((c) => {
    const a = cover(el('a', { href: `#${place}/${c.id}` }, seal(el('span', { className: 'seal' }), c.id, c.seal), title(el('span'), `name:${c.id}`, c.name, false)), c.id);
    if (c === course) a.setAttribute('aria-current', 'true');
    return a;
  })), { label: say('Course') });

  // ---------- key points ----------
  const OPEN = 'notes-keys'; // the chapter that was open last
  function keys(id) {
    const course = chosen(id), view = cover(el('div', { className: 'view' }), course.id), notes = all.filter((x) => x.course === course);
    let last = '';
    try { last = localStorage.getItem(OPEN) ?? ''; } catch { /* then the chapter read last */ }
    if (byPage.get(last)?.course !== course) last = latest(course) ?? '';
    const folds = notes.map((x) => {
      const inside = el('div', { className: 'inside' }), fold = el('details', { className: 'chapter' }, el('summary', {}, name(x, 'h2')), inside);
      const fill = async () => {
        if (inside.childNodes.length) return;
        inside.append(aria(el('p', { className: 'wait' }, say('Loading…')), { role: 'status' }));
        try {
          const box = await get(x), parts = [...box.querySelectorAll('section:not(.scope)')].filter((s) => s.querySelector('.copy')).map((s) => {
            const part = s.cloneNode(true);
            part.querySelectorAll('[data-key]').forEach((n) => title(n, n.dataset.key, n.dataset.src, false));
            part.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
            const head = part.querySelector('.sechead h2');
            head.replaceWith(el('h3', {}, el('a', { href: `${x.href}#${s.dataset.spot}` }, ...head.childNodes)));
            return part;
          });
          inside.replaceChildren(...(parts.length ? parts : [el('p', { className: 'wait' }, say('This note has nothing marked to write down.'))]));
          shield();
          await build.draw(inside);
          await build.math(inside);
          build.layAll(inside);
        } catch { inside.replaceChildren(el('p', { className: 'wait' }, say('This chapter did not load.'), say(' '), button(say('Try again'), () => { inside.replaceChildren(); fill(); }, 'plain'))); }
      };
      fold.addEventListener('toggle', () => { if (!fold.open) return; fill(); if (!many) try { localStorage.setItem(OPEN, x.page); } catch { /* opens on the last note read */ } });
      if (x.page === last) fold.open = true;
      return fold;
    });
    let many = false;
    const every = button(say('Open all'), () => { many = folds.some((f) => !f.open); folds.forEach((f) => { f.open = many; }); every.textContent = many ? say('Close all') : say('Open all'); }, 'plain');
    // a quick test: the right-hand side of labelled lines and tables, and framed formulas, are covered until they are touched
    const hide = aria(button(say('Cover the answers'), () => { view.classList.toggle('covered'); hide.setAttribute('aria-pressed', view.classList.contains('covered')); shield(); }, 'plain'), { pressed: false });
    const shield = () => view.querySelectorAll('.rv dd, .copy td:not(:first-child), .eq.copy').forEach((dd) => {
      const on = view.classList.contains('covered');
      dd.classList.add('veil');
      dd.classList.remove('seen');
      if (on) aria(dd, { role: 'button', label: say('Show the answer') }).tabIndex = 0; else for (const k of ['role', 'aria-label', 'tabindex']) dd.removeAttribute(k);
    });
    const peek = (e) => {
      const dd = view.classList.contains('covered') && e.target.closest?.('.veil');
      if (!dd || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      if (dd.classList.toggle('seen')) dd.removeAttribute('aria-label'); else dd.setAttribute('aria-label', say('Show the answer'));
    };
    view.addEventListener('click', peek);
    view.addEventListener('keydown', peek);
    view.append(top(say('Key points'), say('What is worth writing down by hand, from every chapter')), choice('keys', course), el('div', { className: 'choices tools' }, hide, every, el('a', { className: 'plain', href: `#print/${course.id}` }, say('Print the whole course'))), el('div', { className: 'chapters' }, ...folds));
    return view;
  }

  // ---------- key points on paper: paper.js fills the pages ----------
  function paper(id) {
    const course = chosen(id), notes = all.filter((x) => x.course === course), view = cover(el('div', { className: 'view' }), course.id), blocks = new Map();
    const page = el('div', { className: 'paper' }), frame = el('div', { className: 'pages' }, page), go = button(say('Loading…'), () => print(), 'main');
    const boxes = notes.map((x) => ({ x, box: el('input', { type: 'checkbox', checked: true }) })), count = el('summary');
    const flip = button('', () => { const on = boxes.some((b) => !b.box.checked); boxes.forEach((b) => { b.box.checked = on; }); soon(); }, 'link');
    const which = el('details', { className: 'chapter which' }, count, flip, el('div', { className: 'checks' }, ...boxes.map(({ x, box }) => el('label', { className: 'opt' }, box, name(x)))));
    let sheets, wait;
    const label = () => {
      const n = boxes.filter((b) => b.box.checked).length;
      count.textContent = n === notes.length ? say('All {n} chapters', { n }) : say('{n} of {all} chapters', { n, all: notes.length });
      flip.textContent = n < notes.length ? say('Choose all') : say('Choose none');
    };
    /** On a small screen the pages show smaller. `zoom` would not do: Safari does not go below a certain size of letters. */
    const fit = () => {
      const scale = Math.min(1, frame.clientWidth / (page.querySelector('.leaf')?.offsetWidth || 1));
      page.style.transform = scale < 1 ? `scale(${scale})` : '';
      frame.style.height = scale < 1 ? `${page.offsetHeight * scale}px` : '';
    };
    const lay = () => {
      const picked = boxes.filter((b) => b.box.checked && blocks.get(b.x).length).map(({ x }) => ({ name: name(x).textContent, blocks: blocks.get(x) }));
      const called = title(el('h1'), `name:${course.id}`, course.name, false), places = picked.map(() => el('b', {}, '0'));
      const list = el('ol', {}, ...picked.map((x, i) => el('li', {}, el('a', { href: `#paper-${i + 1}`, onclick: (e) => { e.preventDefault(); x.head.scrollIntoView(); } }, el('span', {}, x.name), places[i]))));
      list.style.gridTemplateRows = `repeat(${Math.ceil(picked.length / 2)}, auto)`;
      const n = sheets.fill(page, called.textContent, el('header', {}, called, el('p', {}, ...[say('Key points'), course.code, course.term].filter(Boolean).map((words) => el('span', {}, words))), list), picked);
      picked.forEach((x, i) => { places[i].textContent = x.page; x.head.id = `paper-${i + 1}`; }); // in a PDF these are links
      fit();
      go.disabled = !n;
      go.textContent = n ? say('Print {pages}', { pages: plural(n, 'page') }) : say('Choose a chapter first');
      document.title = say('Key points of {course}', { course: called.textContent }); // the name of the PDF
    };
    const soon = () => { label(); go.disabled = true; clearTimeout(wait); wait = setTimeout(() => view.isConnected && lay(), 400); };
    const load = async () => {
      try {
        await bring('assets/paper.js');
        sheets ??= window.notePaper(build);
        view.append(sheets.probe);
        for (const x of notes) {
          go.textContent = say('Loading {n} of {all}…', { n: blocks.size + 1, all: notes.length });
          if (!blocks.has(x)) blocks.set(x, await sheets.chapter(await get(x)));
          if (!view.isConnected) return; // another page is open
        }
        which.hidden = false;
        lay();
      } catch { go.textContent = say('Try again'); go.disabled = false; go.onclick = () => open(); toast(say('Some notes did not load. Check your connection and try again.')); }
    };
    label();
    which.hidden = go.disabled = true;
    which.addEventListener('change', soon);
    new ResizeObserver(fit).observe(frame);
    view.append(top(say('Print the key points'), say('A whole course in two columns. In the print window you can also save it as a PDF.')), choice('print', course), el('div', { className: 'choices tools' }, go), which, frame);
    setTimeout(load); // once the page is there, because everything is measured
    return view;
  }

  // ---------- review ----------
  function review() {
    const view = el('div', { className: 'view' });
    const run = async (b, pages) => {
      const gone = [];
      const found = await busy(b, async () => (await Promise.all(pages.map(async (x) => {
        const box = await get(x), here = new Map([...box.querySelectorAll('.q')].map((q) => [q.dataset.try, q]));
        return Object.entries(window.reader.mine.tries[x.page] ?? {}).filter(([, t]) => due(t)).map(([id]) => here.get(id) ?? (gone.push([x.page, id]), null)).filter(Boolean);
      }))).flat());
      if (!found) return;
      if (gone.length) toast(say('No longer in the notes: {questions} on your list.', { questions: plural(gone.length, 'question') }), [[say('Remove from the list'), () => change((m) => gone.forEach(([page, id]) => { delete m.tries[page]?.[id]; if (m.tries[page] && !Object.keys(m.tries[page]).length) delete m.tries[page]; }))]], true);
      start(found, { shuffle: true, mixed: true });
    };
    const list = el('div', { className: 'groups' }), head = el('div', { className: 'choices' }), soon = el('p', { className: 'soon' });
    watch((mine) => {
      if (!view.isConnected && list.childNodes.length) return; // another page is open
      const groups = all.map((x) => [x, Object.entries(mine.tries[x.page] ?? {}).filter(([, t]) => due(t))]).filter(([, qs]) => qs.length), n = groups.reduce((k, [, qs]) => k + qs.length, 0);
      const go = button(say('Review all {n}', { n }), () => run(go, groups.map(([x]) => x)), 'main');
      if (n === 1) go.textContent = say('Review it now');
      head.hidden = !n;
      head.replaceChildren(go);
      const waits = all.flatMap((x) => Object.values(mine.tries[x.page] ?? {})).filter((t) => !due(t)).map((t) => Math.round((new Date(next(t)).setHours(12) - new Date().setHours(12)) / 864e5));
      const tomorrow = waits.filter((d) => d <= 1).length, week = waits.filter((d) => d > 1 && d <= 7).length, more = waits.length - tomorrow - week;
      soon.textContent = waits.length ? say('Coming back: {when}.', { when: [tomorrow && say('{n} tomorrow', { n: tomorrow }), week && say('{n} within a week', { n: week }), more && say('{n} later', { n: more })].filter(Boolean).join(say(', ')) }) : '';
      list.replaceChildren(...(n ? groups.map(([x, qs]) => {
        const only = button(say('Only these'), () => run(only, [x]), 'plain');
        return cover(el('section', { className: 'group' }, el('div', { className: 'group-head' }, el('h2', {}, el('a', { href: x.href }, name(x))), groups.length > 1 ? only : ''),
          el('ul', {}, ...qs.map(([id, t]) => el('li', {}, inTongue(el('a', { href: `${x.href}#${id}` }), x.page, t.t ?? '', 130))))), x.course.id);
      }) : [el('p', { className: 'empty' }, waits.length ? say('Nothing is due today.') : say('After you answer a question, say how it went. “Not yet” puts it here at once, and “I had it” brings it back after 1, 3, 7, 16 and 35 days.'))]));
      build.math(list);
    });
    view.append(top(say('Review'), say('Questions that did not work out yet, or that are due again')), head, list, soon);
    return view;
  }

  // ---------- exam practice ----------
  function exam(id) {
    const course = chosen(id), notes = all.filter((x) => x.course === course), view = cover(el('div', { className: 'view' }), course.id);
    const count = (x, only) => (x.sections ?? []).reduce((n, [, k, test]) => n + (only && !test ? 0 : k), 0);
    const styled = notes.some((x) => count(x, true));
    const begun = notes.filter((x) => window.reader.mine.done[x.page] || window.reader.mine.tries[x.page]); // what was studied so far, or everything
    const boxes = notes.map((x) => ({ x, box: el('input', { type: 'checkbox', checked: !begun.length || begun.includes(x) }), n: el('span', { className: 'n' }) }));
    const radio = (group, value, label, checked, kids = []) => el('label', { className: 'opt' }, el('input', { type: 'radio', name: group, value, checked }), el('span', {}, label), ...kids);
    const form = el('form', { className: 'exam' });
    const picked = (group) => form.elements[group]?.value;
    const go = el('button', { type: 'submit', className: 'main' });
    const flip = button('', () => { const on = boxes.some((b) => !b.box.checked); boxes.forEach((b) => { b.box.checked = on; }); paint(); }, 'link');
    const paint = () => {
      const only = picked('kind') === 'exam';
      let have = 0;
      for (const { x, box, n } of boxes) { const k = count(x, only); n.textContent = x.sections ? k || say('none') : ''; box.disabled = x.sections && !k; box.closest('label').classList.toggle('off', box.disabled); if (box.checked && !box.disabled) have += x.sections ? k : 1; }
      const want = Math.min(+picked('many'), have);
      flip.textContent = boxes.some((b) => !b.box.checked) ? say('Choose all') : say('Choose none');
      go.disabled = !have;
      go.textContent = have ? say('Start with {questions}', { questions: plural(want, 'question') }) : say('Choose a chapter first');
    };
    form.append(
      el('fieldset', {}, el('legend', {}, say('Chapters')), flip, el('div', { className: 'checks' }, ...boxes.map(({ x, box, n }) => el('label', { className: 'opt' }, box, name(x), n)))),
      el('div', { className: 'sides' },
        styled ? el('fieldset', {}, el('legend', {}, say('Which questions')), radio('kind', 'exam', say('Exam-style problems only'), true), radio('kind', 'all', say('Every question'))) : '',
        el('fieldset', {}, el('legend', {}, say('How many')), el('div', { className: 'seg' }, ...[5, 10, 15, 25].map((n) => radio('many', n, String(n), n === 10)))),
        el('fieldset', {}, el('legend', {}, say('Minutes')), el('div', { className: 'seg' }, ...[['0', say('No clock')], ['25', '25'], ['50', '50'], ['75', '75']].map(([v, label]) => radio('time', v, label, v === '0')))),
        el('p', { className: 'fine' }, say('Work on paper first. Then open the answer and say how it went. What you missed goes to your review list.')), go));
    form.addEventListener('change', paint);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const only = picked('kind') === 'exam', want = +picked('many'), minutes = +picked('time');
      const pools = await busy(go, () => Promise.all(boxes.filter((b) => b.box.checked && !b.box.disabled).map(async ({ x }) => {
        const box = await get(x), tries = window.reader.mine.tries[x.page] ?? {}, sure = (q) => { const t = tries[q.dataset.try]; return t && !due(t) ? 1 : 0; };
        const qs = [...box.querySelectorAll('.q')].filter((q) => q.querySelector('.ans') && (!only || /exam/i.test(q.closest('section').querySelector('h2').dataset.src)));
        return qs.map((q) => [sure(q) + Math.random(), q]).sort(([a], [b]) => a - b).map(([, q]) => q); // at random, but what already went well comes last
      })));
      paint();
      if (!pools) return;
      const test = [], order = pools.sort(() => Math.random() - 0.5);
      for (let i = 0; test.length < want && order.some((p) => p[i]); i++) for (const p of order) if (p[i] && test.length < want) test.push(p[i]); // every chapter gets its share
      if (test.length) start(test, { shuffle: true, mixed: true, minutes, exam: true });
    });
    view.append(top(say('Exam practice'), say('Questions from several chapters, mixed, as in a real exam')), choice('exam', course), form);
    paint();
    return view;
  }

  // ---------- marks ----------
  const filter = { course: '', kind: '' };
  function marks() {
    const view = el('div', { className: 'view' }), list = el('div', { className: 'groups' });
    const KINDS = [['', say('All marks')], ['s', say('Stars')], ['n', say('My notes')], ['yellow', say('Yellow')], ['green', say('Green')], ['blue', say('Blue')], ['pink', say('Pink')]];
    const select = (key, label, options) => { const s = aria(el('select', { onchange: () => { filter[key] = s.value; paint(); } }, ...options.map(([value, words]) => el('option', { value, selected: filter[key] === value }, words))), { label }); return s; };
    const has = (m, kind) => !kind || (kind.length === 1 ? m[kind] : m.c === kind || m.h?.some((p) => p.c === kind));
    const bar = el('div', { className: 'choices' }, select('course', say('Course'), [['', say('All courses')], ...courses.map((c) => [c.id, c.name])]), select('kind', say('Kind of mark'), KINDS));
    const pages = all.flatMap((x) => (x.note.notebook ? [x, { ...x, of: x, page: x.page.replace('/', '/notebook-'), href: x.href.replace(/[^/]+$/, 'notebook-$&') }] : [x])); // a note, and the short form of it
    const paint = () => {
      const { mine } = window.reader, any = pages.some((x) => mine.marks[x.page]);
      const groups = pages.filter((x) => !filter.course || x.course.id === filter.course).map((x) => [x, Object.entries(mine.marks[x.page] ?? {}).filter(([, m]) => has(m, filter.kind))]).filter(([, ms]) => ms.length);
      bar.hidden = !any;
      list.replaceChildren(...(groups.length ? groups.map(([x, ms]) => cover(el('section', { className: 'group' }, el('div', { className: 'group-head' }, el('h2', {}, el('a', { href: x.href }, name(x.of ?? x)), x.of ? el('span', { className: 'which' }, say('Notebook')) : ''), el('span', { className: 'sum' }, plural(ms.length, 'mark'))),
        el('ul', {}, ...ms.map(([id, m]) => {
          const words = !m.c && !m.s && m.h?.length ? m.h.map((p) => p.q).join(' … ') : m.t ?? '';
          const signs = aria(el('span', { className: 'signs' }, m.s ? '★' : '', ...[...new Set([m.c, ...(m.h ?? []).map((p) => p.c)])].filter(Boolean).map((c) => el('i', { className: `dot ${c}` }))), { hidden: true });
          return el('li', { className: 'marked' }, signs, el('a', { href: `${x.href}#${id}` }, inTongue(el('span'), x.page, words, 170), m.n ? el('span', { className: 'mine', innerHTML: inline(m.n) }) : ''));
        }))), x.course.id)) : [el('p', { className: 'empty' }, any ? say('No marks of this kind.') : say('Nothing marked yet. In a note, point at a paragraph (or tap it on a phone) to star it, highlight it or write next to it.'))]));
      build.math(list);
    };
    watch(() => (view.isConnected || !list.childNodes.length) && paint());
    view.append(top(say('My marks'), say('Your stars, highlights and notes from every chapter')), bar, list);
    return view;
  }

  // ---------- which page ----------
  const PAGES = { keys: [say('Key points'), keys], print: [say('Print the key points'), paper], review: [say('Review'), review], exam: [say('Exam practice'), exam], marks: [say('My marks'), marks] };
  let first = true;
  /** `still`: the same page once more, without a jump to its beginning. */
  const open = (still) => {
    const [place, id = ''] = decodeURIComponent(location.hash.slice(1)).split('/'), at = PAGES[place] ? place : 'review';
    const [label, make] = PAGES[at];
    main.dataset.view = { keys: 'copy', print: 'paper' }[at] ?? '';
    main.replaceChildren(make(id));
    setCurrent(at === 'print' ? 'keys' : at);
    document.title = `${label} | ${say('Notes')}`;
    if (still !== true) scrollTo(0, 0);
    if (!first && still !== true) Object.assign(main.querySelector('h1'), { tabIndex: -1 }).focus({ preventScroll: true }); // the keyboard goes along
    first = false;
    build.math(main);
  };
  addEventListener('hashchange', open);
  new MutationObserver(() => main.dataset.view === 'paper' && open(true)).observe(document.documentElement, { attributeFilter: ['data-style'] }); // other letters fill other pages
  open();
})();
