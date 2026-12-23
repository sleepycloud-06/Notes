/* The reader's desk on the homepage: the row of tools, and the cards for today, tasks, exams, a key point to remember, the notes
   read last and a quick note. home.js puts them on the page. What the reader writes here is kept with the marks, under "desk",
   so a backup has it too. */
window.makeDesk = ({ courses, all, byPage, state, newest, short }) => {
  const { el, aria, button, inline, trim, title, seal, cover, change, watch, due, day, popup, close, toast } = window.reader;
  const { icon, tools, root } = window.shell;
  const build = window.noteBuild(root), plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const blank = { goal: 10, todo: [], exams: [], hide: [], note: '', focus: {} };
  const desk = () => ({ ...blank, ...window.reader.mine.desk });
  const save = (edit) => change((m) => { m.desk = { ...structuredClone(blank), ...m.desk }; edit(m.desk); });
  const fresh = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const mix = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /** The notes the reader has opened, or all of them before the first. */
  const begun = () => { const { places, tries } = window.reader.mine, some = all.filter((x) => places[x.page]?.at || tries[x.page]); return some.length ? some : all; };
  const small = (name, label, go) => { const b = aria(button(icon(name), go, 'mini'), { label }); b.title = label; return b; };

  // ---------- tools ----------
  let room;
  /** Five questions, first those that are due, then new ones, from up to three notes that were begun. */
  const quick = async () => {
    const waits = (x) => Object.values(window.reader.mine.tries[x.page] ?? {}).filter(due).length;
    const notes = mix(begun()).sort((a, b) => waits(b) - waits(a)).slice(0, 3);
    const boxes = await Promise.all(notes.map((x) => build.whole(x.page, x.href)));
    const questions = boxes.flatMap((box) => [...box.querySelectorAll('.q')]).filter((q) => q.querySelector('.ans')), tried = (q) => window.reader.mine.tries[q.dataset.page]?.[q.dataset.try];
    const rank = (q) => (tried(q) ? (due(tried(q)) ? 0 : 2) : 1);
    room ??= window.practiceRoom({ root, build });
    room.start(mix(questions).sort((a, b) => rank(a) - rank(b)).slice(0, 5), { mixed: true });
  };
  const wander = () => { const last = newest(window.reader.mine)?.[0], from = all.filter((x) => x.page !== last); location.href = from[Math.floor(Math.random() * from.length)].href; };
  const TOOLS = [['bolt', 'Quick five', 'Mixed questions', quick], ['timer', 'Focus timer', 'With breaks', async (b) => (await tools()).timer(b)], ['table', 'Periodic table', 'And its trends', async () => (await tools()).table()],
    ['scales', 'Molar mass', 'From a formula', async () => (await tools()).mass()], ['constant', 'Constants', 'And conversions', async () => (await tools()).constants()], ['dice', 'Random note', 'Open any page', wander]];
  const row = aria(el('div', { className: 'tools' }, ...TOOLS.map(([name, label, words, go], i) => {
    const b = button('', async () => {
      if (b.getAttribute('aria-busy') === 'true') return;
      b.setAttribute('aria-busy', true);
      try { await go(b); } catch { toast('That did not load. Check your connection and try again.'); } finally { b.removeAttribute('aria-busy'); }
    }, 'tool');
    b.style.setProperty('--hue', `var(--c${i + 1})`);
    b.append(icon(name), el('span', {}, el('b', {}, label), el('small', {}, words)));
    return b;
  })), { role: 'group', label: 'Tools' });

  // ---------- cards ----------
  const card = (id, name, picture, act, ...kids) => { const node = el('section', { className: `card card-${id}` }, el('header', {}, icon(picture), el('h2', {}, name), act), ...kids); node.dataset.card = id; return node; };

  /** Today: questions against the goal, minutes of focus, days in a row, and four weeks of study. */
  const today = () => {
    const ring = el('div', { className: 'ring' }), facts = el('ul', { className: 'facts-today' }), weeks = el('div', { className: 'weeks' });
    const goal = small('marks', 'Change the goal', () => popup(el('div', { className: 'goal-pick' }, el('b', {}, 'Questions a day'), el('div', { className: 'choices' }, ...[5, 10, 15, 20, 30].map((n) => aria(button(n, () => { close(); save((d) => { d.goal = n; }); }), { pressed: n === desk().goal })))), goal, 'Goal'));
    watch((mine) => {
      const d = desk(), now = day(), n = Object.values(mine.tries).flatMap((qs) => Object.values(qs)).filter((x) => x.at && day(x.at) === now).length, part = Math.min(1, n / d.goal), minutes = d.focus[now] ?? 0;
      const date = new Date();
      let run = 0;
      if (!mine.days[now]) date.setDate(date.getDate() - 1); // today is not lost yet
      while (mine.days[day(date)]) { run++; date.setDate(date.getDate() - 1); }
      ring.innerHTML = `<svg viewBox="0 0 88 88" aria-hidden="true"><circle cx="44" cy="44" r="37"/>${n ? `<circle class="full" cx="44" cy="44" r="37" pathLength="100" stroke-dasharray="${part * 100} 100"/>` : ''}</svg>`;
      ring.append(el('b', {}, n), el('span', {}, `of ${d.goal}`));
      facts.replaceChildren(el('li', {}, icon('check'), n >= d.goal ? 'Goal reached' : `${d.goal - n} to go`), el('li', {}, icon('timer'), minutes ? `${minutes} min of focus` : 'No focus yet'), el('li', {}, icon('flame'), run > 1 ? `${run} days in a row` : run ? '1 day in a row' : 'No streak yet'));
      const first = new Date();
      first.setDate(first.getDate() - 27);
      const days = Array.from({ length: 28 }, (_, i) => { const x = new Date(first); x.setDate(first.getDate() + i); return { x, n: mine.days[day(x)] ?? 0 }; }), active = days.filter((x) => x.n).length;
      weeks.replaceChildren(aria(el('div', { className: 'days' }, ...days.map((c) => el('i', { className: c.n > 24 ? 'l3' : c.n > 8 ? 'l2' : c.n ? 'l1' : '', title: c.x.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }) }))), { hidden: true }), el('p', {}, active ? `${plural(active, 'day')} of study in four weeks` : 'Each day you study gets a color'));
    });
    return card('today', 'Today', 'target', goal, el('div', { className: 'today' }, ring, facts), weeks);
  };

  const todo = () => {
    const list = el('ul', { className: 'todo' }), field = aria(el('input', { type: 'text', maxLength: 200, placeholder: 'Read Unit 3, problem set 5 …' }), { label: 'New task' });
    const clear = button('Clear done', () => { const was = desk().todo; save((d) => { d.todo = d.todo.filter((t) => !t.ok); }); toast('Finished tasks were removed.', [['Undo', () => save((d) => { d.todo = was; })]]); }, 'link');
    const add = el('form', { className: 'add', onsubmit: (e) => { e.preventDefault(); const t = field.value.trim(); if (!t) return field.focus(); field.value = ''; save((d) => d.todo.push({ id: fresh(), t, u: Date.now() })); } }, field, aria(el('button', { type: 'submit', className: 'mini', title: 'Add' }, icon('plus')), { label: 'Add the task' }));
    watch(() => {
      const tasks = desk().todo, at = document.activeElement?.closest?.('[data-id]')?.dataset.id;
      clear.hidden = !tasks.some((t) => t.ok);
      list.replaceChildren(...tasks.map((t) => { // ticked tasks stay in place, so that a second click does not hit the next one
        const box = el('input', { type: 'checkbox', checked: !!t.ok, onchange: () => save((d) => { const x = d.todo.find((o) => o.id === t.id); if (x) { x.ok = box.checked ? 1 : 0; x.u = Date.now(); } }) });
        const line = el('li', {}, el('label', {}, box, el('span', {}, t.t)), small('close', `Remove “${trim(t.t, 40)}”`, () => save((d) => { d.todo = d.todo.filter((o) => o.id !== t.id); })));
        line.dataset.id = t.id;
        return line;
      }));
      if (!tasks.length) list.append(el('li', { className: 'quiet' }, 'What do you want to get done?'));
      if (at) list.querySelector(`[data-id="${CSS.escape(at)}"] input`)?.focus(); // the list was drawn again
    });
    return card('todo', 'To do', 'todo', clear, add, list);
  };

  const exams = () => {
    const list = el('ul', { className: 'exams' }), noon = (d) => new Date(`${d}T12:00`), days = (d) => Math.round((noon(d) - noon(day())) / 864e5);
    const plus = small('plus', 'Add an exam', () => {
      const which = aria(el('select', {}, ...courses.map((c) => el('option', { value: c.id }, window.reader.mine.titles[`name:${c.id}`] ?? c.name))), { label: 'Course' }), name = aria(el('input', { type: 'text', maxLength: 60, placeholder: 'Midterm, final …' }), { label: 'Name' }), date = aria(el('input', { type: 'date', min: day(), required: true }), { label: 'Date' });
      const last = newest(window.reader.mine)?.[0];
      if (last) which.value = last.split('/')[0];
      popup(el('form', { className: 'exam-add', onsubmit: (e) => { e.preventDefault(); if (!date.value) return; const x = { id: fresh(), c: which.value, n: name.value.trim(), d: date.value, u: Date.now() }; close(); save((d) => { d.exams = [...d.exams.filter((o) => days(o.d) >= 0), x]; }); } },
        el('b', {}, 'Add an exam'), which, name, date, el('button', { type: 'submit', className: 'main' }, 'Add')), plus, 'Add an exam');
    });
    watch((mine) => {
      const next = desk().exams.filter((x) => days(x.d) >= 0 && courses.some((c) => c.id === x.c)).sort((a, b) => a.d.localeCompare(b.d));
      list.replaceChildren(...(next.length ? next.map((x) => {
        const course = courses.find((c) => c.id === x.c), n = days(x.d), open = all.filter((o) => o.course === course).map((o) => state(mine, o)).reduce((k, s) => k + s.sections.length - s.done, 0);
        const pace = !open ? 'Every section is done' : n < 1 ? `${plural(open, 'section')} not done` : `${plural(open, 'section')} left: ${Math.ceil(open / n)} a day`;
        return cover(el('li', {}, el('div', { className: 'until' }, el('b', {}, n || 'Today'), n ? el('span', {}, n === 1 ? 'day' : 'days') : ''),
          el('a', { href: `study.html#exam/${x.c}`, title: 'Practice for this exam' }, el('b', {}, x.n || 'Exam'), title(el('span'), `name:${x.c}`, course.name, false), el('span', {}, noon(x.d).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'long' })), el('span', {}, pace)),
          small('close', `Remove the exam in ${course.name}`, () => { const was = desk().exams; save((d) => { d.exams = d.exams.filter((o) => o.id !== x.id); }); toast('The exam was removed.', [['Undo', () => save((d) => { d.exams = was; })]]); })), x.c);
      }) : [el('li', { className: 'quiet' }, el('p', {}, 'See how many days are left, and how many sections to do each day.'), button('Add an exam', () => plus.click(), 'plain'))]));
    });
    return card('exams', 'Exams', 'calendar', plus, list);
  };

  /** One labelled line of a "write this down" card: first the label, then, when asked, what belongs to it. */
  const remember = () => {
    const body = el('div', { className: 'recall' }), texts = new Map();
    const read = (url) => { if (!texts.has(url)) { texts.set(url, fetch(url).then((r) => { if (!r.ok) throw new Error(url); return r.text(); })); texts.get(url).catch(() => texts.delete(url)); } return texts.get(url); };
    const find = async () => {
      for (const x of mix(begun()).slice(0, 6)) {
        const page = await read(x.href), files = (/data-parts="([^"]*)"/.exec(page)?.[1] ?? '').split(/\s+/).filter(Boolean);
        for (const file of files.length ? mix(files).slice(0, 3) : ['']) {
          const text = file ? await read(`${x.href.slice(0, x.href.lastIndexOf('/'))}/${file}`) : page, found = [];
          let inside = false, head = '';
          for (const line of text.split('\n')) {
            if (/^#{1,2} /.test(line)) { inside = line.startsWith('## [copy]'); head = ''; }
            else if (line.startsWith('### ')) head = line.slice(4).split(' | ')[0].replace(/ \(wide\)$/, '');
            else if (inside && / :: /.test(line)) { const k = line.indexOf(' :: '), label = line.slice(0, k).trim(); if (head && !/^why$/i.test(label)) found.push([head, label, line.slice(k + 4).trim()]); }
          }
          if (found.length) return { x, line: found[Math.floor(Math.random() * found.length)] };
        }
      }
      return null;
    };
    const next = async () => {
      another.disabled = true;
      try {
        const got = await find();
        if (!got) return body.replaceChildren(el('p', { className: 'quiet' }, 'The key points of your notes show up here.'));
        const { x, line: [head, label, said] } = got, answer = el('p', { className: 'recall-a', hidden: true, innerHTML: inline(said) });
        const show = button('Show', () => { answer.hidden = false; show.remove(); build.math(answer); }, 'plain');
        cover(body, x.course.id);
        body.replaceChildren(el('p', { className: 'recall-q' }, el('span', { innerHTML: inline(head) }), el('b', { innerHTML: inline(label) })), answer, el('div', { className: 'recall-end' }, show, el('a', { href: `${x.href}?view=copy`, innerHTML: inline(short(window.reader.mine.titles[`title:${x.page}`] ?? x.note.title)) })));
        build.math(body);
      } catch { body.replaceChildren(el('p', { className: 'quiet' }, 'This did not load. Check your connection.')); } finally { another.disabled = false; }
    };
    const another = small('next', 'Another one', next), node = card('remember', 'Do you remember?', 'bulb', another, body);
    new IntersectionObserver((entries, eye) => { if (entries.some((e) => e.isIntersecting)) { eye.disconnect(); next(); } }, { rootMargin: '200px' }).observe(node);
    return node;
  };

  const recent = () => {
    const list = el('ul', { className: 'recent' }), ago = new Intl.RelativeTimeFormat('en', { numeric: 'auto' }), noon = (t) => new Date(t).setHours(12, 0, 0, 0);
    watch((mine) => {
      const read = Object.entries(mine.places).filter(([page, x]) => byPage.has(page) && x.at).sort(([, a], [, b]) => b.at - a.at).slice(0, 4);
      list.replaceChildren(...(read.length ? read.map(([page, at]) => {
        const x = byPage.get(page), s = state(mine, x), when = ago.format(Math.round((noon(at.at) - noon(Date.now())) / 864e5), 'day');
        return cover(el('li', {}, el('a', { href: x.href + (at.id ? `#${at.id}` : '') }, seal(el('span', { className: 'seal' }), x.course.id, x.course.seal), el('span', {}, title(el('b'), `title:${page}`, x.note.title, false), el('small', {}, `${when[0].toUpperCase()}${when.slice(1)}, ${s.finished ? 'finished' : `${s.done} of ${s.sections.length} done`}`)))), x.course.id);
      }) : [el('li', { className: 'quiet' }, 'The notes you read are listed here, so you can go back to them.')]));
      build.math(list);
    });
    return card('recent', 'Read lately', 'history', '', list);
  };

  const scribble = () => {
    const field = aria(el('textarea', { rows: 5, maxLength: 5000, placeholder: 'A question for class, a page number, an idea …' }), { label: 'Quick note' }), said = aria(el('span', { className: 'said' }), { live: 'polite' });
    let timer = 0;
    const keep = () => { clearTimeout(timer); timer = 0; if (field.value === desk().note) return; save((d) => { d.note = field.value; d.noteAt = Date.now(); }); said.textContent = 'Saved'; };
    field.oninput = () => { said.textContent = ''; clearTimeout(timer); timer = setTimeout(keep, 700); };
    field.onblur = keep;
    addEventListener('pagehide', () => timer && keep());
    watch(() => { if (document.activeElement !== field && !timer) field.value = desk().note; });
    return card('note', 'Quick note', 'note', said, field);
  };

  const CARDS = [['tools', 'Tools', row], ['today', 'Today', today()], ['todo', 'To do', todo()], ['exams', 'Exams', exams()], ['remember', 'Do you remember?', remember()], ['recent', 'Read lately', recent()], ['note', 'Quick note', scribble()]];
  const choose = button(icon('sliders'), () => popup(el('div', { className: 'card-pick' }, el('b', {}, 'Show on the homepage'), ...CARDS.map(([id, name]) => {
    const box = el('input', { type: 'checkbox', checked: !desk().hide.includes(id), onchange: () => save((d) => { d.hide = d.hide.filter((x) => x !== id); if (!box.checked) d.hide.push(id); }) });
    return el('label', {}, box, name);
  })), choose, 'Cards'), 'plain choose');
  choose.append('Choose cards');
  const cards = el('div', { className: 'cards-desk' }, ...CARDS.slice(1).map(([, , node]) => node));
  watch(() => { const { hide } = desk(); CARDS.forEach(([id, , node]) => { node.hidden = hide.includes(id); }); cards.hidden = CARDS.slice(1).every(([, , node]) => node.hidden); });
  return { tools: row, cards: el('div', { className: 'desk-home' }, el('div', { className: 'desk-head' }, el('h2', {}, 'Your desk'), choose), cards) };
};
