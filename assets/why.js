/* The panel beside the knowledge map: what a point belongs to, and why. map.js tells it what the reader has chosen, and gets back
   what the reader points at here, so that the map can light it. */
window.why = ({ web, panel, go, partsOf, wanted, state, redraw, glow, found }) => {
  const { el, aria, button, inline, title, seal, cover } = window.reader, { icon, root, small, search } = window.shell, { courses } = web;
  const field = aria(el('input', { type: 'search', placeholder: say('Find a point'), autocomplete: 'off' }), { label: say('Find a point') });
  const grip = aria(el('button', { type: 'button', className: 'grip' }), { label: say('Show more or less of this list') }), pages = el('div', { className: 'pages' });
  panel.append(grip, el('div', { className: 'find' }, icon('find'), field), pages);
  let view = {};

  // ---------- pieces ----------
  const text = (tag, words, props = {}) => el(tag, { innerHTML: inline(words), ...props });
  /** While the reader points at a node, the map lights what it stands for. */
  const lights = (node, what) => { for (const [type, on] of [['pointerenter', true], ['focusin', true], ['pointerleave', false], ['focusout', false]]) node.addEventListener(type, (e) => e.pointerType !== 'touch' && glow(on ? what() : null)); return node; };
  /** A point as a row to choose. At its end may stand how many connections it has. */
  const row = (id, n = 0) => { const b = web.line(id, 'button', { type: 'button', onclick: () => go(id) }); if (n) b.append(aria(el('span', { className: 'n' }, n), { label: plural(n, 'connection') })); return b; };
  /** A course in the same way. */
  const book = (course, onclick, ...more) => cover(el(onclick ? 'button' : 'div', { className: 'book', ...(onclick && { type: 'button', onclick }) }, seal(el('span', { className: 'seal' }), course.id, course.seal), title(el('span'), `name:${course.id}`, course.name, false), ...more), course.id);
  /** A connection: its two ends on one line, or only the other one if this end is the chosen point itself, and the reason. */
  const tie = (x, id) => {
    const node = el('div', { className: `tie${x.own ? ' own' : ''}` }, ...(x.here === id ? [] : [row(x.here)]), row(x.there));
    if (x.why) node.append(text('p', x.why));
    if (x.own) node.append(...(x.n ? [el('p', { className: 'mine' }, x.n)] : []), button(say('Change'), () => web.tie(x.here, x.there, x.own), 'plain'));
    node.classList.toggle('two', x.here !== id);
    node.dataset.there = x.there;
    return lights(node, () => ({ keys: [x.key], there: x.there }));
  };
  const rank = (id) => { const c = web.courseOf(id), at = web.spots.get(id); return c ? courses.indexOf(c) * 1e6 + c.notes.findIndex((n) => `${c.id}/${n.file}` === web.pageOf(id)) * 1e4 + (at?.s ?? 0) * 100 + (at?.c ?? 0) : -1; };
  const bunch = (list, by) => { const m = new Map(); for (const x of list) m.set(by(x), [...(m.get(by(x)) ?? []), x]); return m; };
  const order = (list) => [...list].sort((a, b) => rank(a.there) - rank(b.there) || rank(a.here) - rank(b.here));
  /** What belongs under one heading. A long list of the same course stays closed. */
  const part = (head, list, closed = false) => {
    if (!list.length) return [];
    if (!closed) return [el('section', {}, el('h2', {}, head), ...list)];
    return [el('details', {}, el('summary', {}, el('h2', {}, head)), ...list)];
  };

  // ---------- the start: how close the courses are to each other, like the distances in a road atlas ----------
  const pairOf = (x) => x.ends.map((id) => web.courseOf(id)?.id);
  const roads = (list) => {
    const n = bunch(list.filter((x) => { const [a, b] = pairOf(x); return a && b && a !== b; }), (x) => web.pair(...pairOf(x))), most = Math.max(1, ...[...n.values()].map((some) => some.length)), box = aria(el('div', { className: 'roads' }), { role: 'group', label: say('How many connections two courses have') });
    box.style.setProperty('--n', courses.length);
    courses.forEach((a, i) => {
      courses.slice(0, i).forEach((b, j) => {
        const keys = (n.get(web.pair(a.id, b.id)) ?? []).map((x) => x.key), cell = aria(button(keys.length || '', () => go(`${b.id}+${a.id}`)), { label: say('{a} and {b}: {n}', { a: web.courseName(a), b: web.courseName(b), n: plural(keys.length, 'connection') }) });
        cell.disabled = !keys.length;
        cell.style.cssText = `grid-area:${i + 1}/${j + 1};--w:${keys.length / most}`;
        box.append(lights(cell, () => ({ keys })));
      });
      const name = book(a, () => go(a.id));
      name.style.gridArea = `${i + 1}/${i + 1}/auto/-1`;
      box.append(lights(name, () => ({ keys: list.filter((x) => { const two = pairOf(x); return two.includes(a.id) && two[0] !== two[1]; }).map((x) => x.key) })));
    });
    return box;
  };
  const wires = (list) => {
    const kind = (x) => { const [a, b] = pairOf(x); return x.own ? 'mine' : a === b ? 'inside' : 'abroad'; };
    return el('div', { className: 'wires' }, ...[['abroad', say('Between the courses')], ['inside', say('Inside the courses')], ['mine', say('My own')]].map(([name, words]) => {
      const b = aria(el('button', { type: 'button', className: `wire ${name === 'mine' ? 'own' : name}`, onclick: () => { wanted[name] = !wanted[name]; aria(b, { checked: wanted[name] }); redraw(); } }, el('i', { className: 'sample' }), el('span', {}, words), el('small', {}, list.filter((x) => kind(x) === name).length), el('i', { className: 'knob' })), { role: 'switch', checked: wanted[name] });
      return b;
    }));
  };
  const own = (list) => {
    const points = Object.entries(window.reader.mine.points).sort(([, a], [, b]) => b.u - a.u).map(([id]) => `mine~${id}`), ties = list.filter((x) => x.own && !x.ends.some(web.isMine));
    return el('section', {}, el('h2', {}, say('My own')), ...points.map((id) => lights(row(id, web.of(id, web.list()).length), () => ({ ids: [id] }))), ...ties.map((x) => tie({ ...x, here: x.ends[0], there: x.ends[1] })),
      ...(ties.length || points.length ? [] : [el('p', { className: 'quiet' }, say('Choose a point and press “Connect” to add a connection of your own.'))]),
      el('div', { className: 'choices' }, button(say('Add a point of my own'), () => web.point(null, (id) => id && go(id)), 'plain')));
  };
  const start = () => { const list = [...web.list().values()]; return [el('h1', {}, say('Knowledge map')), el('p', { className: 'quiet' }, say('Choose a point to see what it belongs to, and why.')), roads(list), el('section', {}, el('h2', {}, say('Lines on the map')), wires(list)), own(list)]; };

  // ---------- a course, and two courses ----------
  const course = (id) => {
    const c = courses.find((x) => x.id === id), list = [...web.list().values()].filter((x) => { const two = pairOf(x); return two.includes(id) && two[0] !== two[1]; });
    const others = courses.map((o) => [o, list.filter((x) => pairOf(x).includes(o.id)).map((x) => x.key)]).filter(([o, keys]) => o !== c && keys.length).sort((a, b) => b[1].length - a[1].length);
    return [el('h1', {}, book(c)), el('div', { className: 'choices' }, el('a', { className: 'plain', href: `${root}index.html#${id}` }, say('Open the course'))),
      ...part(say('Connected with'), others.map(([o, keys]) => lights(book(o, () => go(`${id}+${o.id}`), el('span', { className: 'n' }, keys.length)), () => ({ keys })))),
      ...part(say('Notes'), c.notes.map((note) => { const page = `${id}/${note.file}`; return lights(row(page, web.of(page).length), () => ({ ids: [page], keys: web.of(page).map((x) => x.key) })); }))];
  };
  const pair = (a, b) => {
    const list = [...web.list().values()].filter((x) => { const two = pairOf(x); return two.includes(a) && two.includes(b); }).map((x) => { const i = web.courseOf(x.ends[0])?.id === a ? 0 : 1; return { ...x, here: x.ends[i], there: x.ends[1 - i] }; }).sort((x, y) => rank(x.here) - rank(y.here) || rank(x.there) - rank(y.there));
    return [el('h1', {}, ...[a, b].map((id) => book(courses.find((c) => c.id === id), () => go(id)))), el('section', {}, el('h2', {}, plural(list.length, 'connection')), ...list.map((x) => tie(x)))];
  };

  // ---------- one point ----------
  const point = (id) => {
    const mine = web.isMine(id), c = web.courseOf(id), page = web.pageOf(id), note = id === page, over = web.up(id), all = web.of(id), parts = partsOf(id);
    const crumbs = mine ? [] : [[c.id, web.courseName(c)], ...(note ? [] : [[page, web.title(page)]]), ...(over && over !== page ? [[over, web.title(over)]] : [])];
    const far = all.filter((x) => !x.own && web.courseOf(x.there) !== c), inside = all.filter((x) => !x.own && web.courseOf(x.there) === c);
    /** Around a note, what leads to the same note stands together. */
    const together = (list) => (note ? [...bunch(order(list), (x) => (web.isMine(x.there) ? x.there : web.pageOf(x.there)))].map(([other, some]) => { const group = el('section', { className: 'group' }, row(other), ...some.map((x) => tie(x, id))); group.dataset.there = other; return lights(group, () => ({ there: other, keys: some.map((x) => x.key) })); }) : order(list).map((x) => tie(x, id)));
    const { n, all: total } = note ? state.progress(id) : { n: 0, all: 0 }, how = [n ? say('{n} of {all} sections done', { n, all: total }) : '', state.done(id) && say('Done'), state.waits(id) && say('Has a question to review')].filter(Boolean).join(say(', '));
    const text = mine ? window.reader.mine.points[id.slice(5)]?.n : '';
    return [...(crumbs.length ? [aria(el('nav', { className: 'crumbs' }, ...crumbs.flatMap(([to, words], i) => [i ? ' ' : '', el('a', { href: `#${to}`, innerHTML: inline(words) })])), { label: say('Where this stands') })] : []),
      el('h1', { innerHTML: inline(web.title(id)) }), ...(how ? [el('p', { className: 'quiet' }, how)] : []), ...(text ? [el('p', { className: 'mine' }, text)] : []),
      el('div', { className: 'choices' }, mine ? button(say('Change'), () => web.point(id), 'plain') : el('a', { className: 'main', href: web.href(id) }, note ? say('Open the note') : say('Open in the note')), button(say('Connect'), () => web.tie(id), 'plain')),
      ...part(say('My own'), order(all.filter((x) => x.own)).map((x) => tie(x, id))),
      ...part(say('In other courses'), together(far)),
      ...part(say('In this course'), together(inside), far.length > 0 && inside.length > 5),
      ...(all.length ? [] : [el('p', { className: 'quiet' }, say('Nothing is connected with this yet. Press “Connect” to add something.')), ...(over ? part(say('Around it'), [row(over, web.of(over).length)]) : [])]),
      ...part(note ? say('Sections') : say('Cards'), parts.map((p) => lights(row(p, web.of(p).length), () => ({ there: p, ids: [p] })))).map((node) => { node.classList.add('parts'); return node; })];
  };

  // ---------- finding ----------
  const results = () => {
    const ids = web.find(field.value, 60);
    found(ids);
    return [el('p', { className: 'quiet' }, ids.length ? plural(ids.length, 'point') : say('No title has these words.')), ...ids.map((id) => lights(row(id), () => ({ ids: [id] }))), el('div', { className: 'choices' }, button(say('Search the text of all notes'), () => search('', field.value.trim()), 'plain'))];
  };
  field.addEventListener('input', () => { if (field.value.trim()) { pages.replaceChildren(...results()); pages.scrollTop = 0; window.reader.math?.(pages); } else api.show(view); });
  field.addEventListener('focus', () => small.matches && panel.classList.add('tall'));
  field.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (field.value) { e.preventDefault(); field.value = ''; api.show(view); } else field.blur(); }
    if (e.key === 'Enter') { e.preventDefault(); pages.querySelector('.spot')?.click(); }
    if (e.key === 'ArrowDown') { e.preventDefault(); pages.querySelector('button, a')?.focus(); }
  });
  pages.addEventListener('keydown', (e) => { // the arrows go through the list
    if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    const all = [...pages.querySelectorAll('button:not(:disabled), a, summary')].filter((n) => n.offsetParent), i = all.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1);
    e.preventDefault();
    if (i < 0) field.focus(); else all[i]?.focus();
  });

  // ---------- on a phone the panel lies over the lower half of the map, and can be pulled up ----------
  let from = null; // where a pull began: { y, h, d }, and how far it went
  grip.addEventListener('pointerdown', (e) => { from = { y: e.clientY, h: panel.offsetHeight, d: 0 }; grip.setPointerCapture(e.pointerId); });
  grip.addEventListener('pointermove', (e) => {
    if (!from) return;
    from.d = from.y - e.clientY;
    if (Math.abs(from.d) < 6) return;
    panel.classList.add('pulled');
    panel.style.height = `${Math.max(120, Math.min(from.h + from.d, panel.parentElement.offsetHeight - 8))}px`;
  });
  const drop = () => { if (!from) return; const { d } = from; from = null; panel.classList.remove('pulled'); panel.style.height = ''; if (Math.abs(d) < 6) panel.classList.toggle('tall'); else if (Math.abs(d) > 30) panel.classList.toggle('tall', d > 0); }; // a touch opens or closes it, a pull goes where it was pulled
  grip.addEventListener('pointerup', drop);
  grip.addEventListener('pointercancel', drop);
  grip.addEventListener('keydown', (e) => { if (['Enter', ' '].includes(e.key)) { e.preventDefault(); panel.classList.toggle('tall'); } });

  const api = {
    /** Fills the panel. `again`: only the reader's data changed, so it stays where it is. */
    show(now, again = false) {
      view = now;
      if (again && field.value.trim()) return;
      const top = again ? pages.scrollTop : 0, opened = [...pages.querySelectorAll('details')].map((d) => d.open), inside = pages.contains(document.activeElement) || document.activeElement === field;
      field.value = '';
      found(null);
      glow(null);
      pages.dataset.of = view.other ? 'pair' : view.course ? 'course' : view.point ? 'point' : 'start';
      pages.replaceChildren(...(view.other ? pair(view.course, view.other) : view.course ? course(view.course) : view.point ? point(view.point) : start()));
      window.reader.math?.(pages);
      if (again) pages.querySelectorAll('details').forEach((d, i) => { d.open = !!opened[i]; });
      pages.scrollTop = top;
      if (again) return;
      panel.classList.remove('tall');
      if (inside) { const h = pages.querySelector('h1'); h.tabIndex = -1; h.focus({ preventScroll: true }); } // what had the focus is gone
    },
    /** Marks what the reader points at on the map. */
    lit(id) { for (const n of pages.querySelectorAll('[data-there]')) n.classList.toggle('lit', !!id && (n.dataset.there === id)); },
    /** Brings the list of connections into view. */
    reveal() { if (small.matches) panel.classList.add('tall'); pages.querySelector('section, details')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); },
  };
  return api;
};
