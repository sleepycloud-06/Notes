/* What every note does: text to page, the index, views and progress, answers, search, drawings, math.
   The style menu and dark mode switch come from theme.js. Notes load both files and add no scripts of their own. */
(async () => {
  const home = new URL('../index.html', document.currentScript.src).href;
  const main = document.querySelector('main');
  const text = (node) => node?.textContent.trim() ?? '';
  const root = home.replace(/index\.html$/, '');
  const [folder, file] = location.pathname.split('/').slice(-2), here = `${folder}/${file}`;
  const need = (src) => new Promise((done, no) => document.head.append(Object.assign(document.createElement('script'), { src: root + src, onload: done, onerror: no })));

  // reader.js holds what this page shares with the homepage; catalog.js knows the course and its other notes
  for (const sheet of ['reader', 'study']) document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: `${root}assets/${sheet}.css` }));
  await Promise.all([need('assets/reader.js'), need('assets/study.js'), need('catalog.js').catch(() => {})]);
  const { el, aria, button, picture, inline, title: named, seal, change, watch, hash, due, study } = window.reader;
  const course = window.CATALOG?.courses.find((c) => c.id === folder);
  const times = {};
  const gaps = (html) => html.replace(/ · /g, '<i class="gap"></i>'); // "Chem 220 · Chapter 3" is set with space instead of dots
  /** A heading the reader can rename. The rest of the page finds it by its original text. */
  const heading = (tag, className, src, key) => {
    const n = (times[src] = (times[src] ?? 0) + 1); // "Common confusions" stands in every section: each one is renamed by itself
    return named(el(tag, { className }), key ?? `${here}|${src}${n > 1 ? `|${n}` : ''}`, src, true, /^(kicker|sub|pk|sec-tag)$/.test(className) ? gaps : undefined);
  };
  /** The same heading in another place, such as the index: it changes along. */
  const twin = (node, tag = 'span') => (node?.dataset.key ? named(el(tag), node.dataset.key, node.dataset.src, false, node.show) : el(tag, {}, ...(node ? [...node.cloneNode(true).childNodes] : [])));

  // ---------- the note's text becomes the page (AGENTS.md explains the format) ----------
  const large = (s) => s.replace(/\\\(/g, '\\(\\displaystyle '); // a formula on its own line has full-size fractions and integrals
  let about = '';
  function compose(source) {
    const lines = source.split(/\r?\n/), make = (tag, className = '', html = '') => el(tag, { className, innerHTML: html });
    const cut = (s) => { const k = s.indexOf(' | '); return k < 0 ? [s, ''] : [s.slice(0, k).trim(), s.slice(k + 3).trim()]; };
    const page = [], info = {};
    let i = lines.findIndex((l) => l.trim() === '---') + 1, sections = 0, cards = 0, questions = 0;
    for (; lines[i].trim() !== '---'; i++) { const m = /^(\w+):\s*(.+)$/.exec(lines[i]); if (m) info[m[1]] = m[2]; }
    page.push(el('header', { className: 'hero' }, heading('p', 'kicker', info.kicker ?? ''), heading('h1', '', info.title ?? '', `title:${here}`), heading('p', 'lead', info.lead ?? '')));
    about = info.src ?? '';

    let section, shelf, card, kind, block, example, question, answer;
    const place = (node) => {
      if (kind === 'copy' && !block) { block = make('div', 'rv wide'); card.lastChild.append(block); }
      (answer ?? question ?? example ?? block ?? card ?? section ?? page[0]).append(node);
    };
    const special = /^(#{1,3} |=== |---$|\? |: |!\w|- |\d+\. |\||<|\S.* :: )/; // lines that end a paragraph
    const run = (test) => { const got = []; while (i < lines.length && test(lines[i])) got.push(lines[i++]); i--; return got; };

    const list = (rows, tag) => {
      const node = make(tag, answer || question ? '' : tag === 'ol' ? (block ? 'mini' : 'steps') : kind === 'traps' ? 'traps' : 'rules');
      for (const row of rows) {
        if (/^\s+- /.test(row)) { // one level deeper
          const li = node.lastChild.querySelector('div') ?? node.lastChild;
          (li.querySelector('ul') ?? li.appendChild(make('ul'))).append(make('li', '', inline(row.trim().slice(2))));
        } else if (/^(- |\d+\. )/.test(row)) {
          const html = inline(row.replace(/^(- |\d+\. )/, ''));
          node.append(make('li', '', node.className === 'steps' ? `<div>${html}</div>` : html));
        } else node.lastChild.innerHTML += ' ' + inline(row.trim());
      }
      return node;
    };
    const table = (rows) => {
      const cells = (row) => row.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => inline(c.trim().replace(/\\\|/g, '|')));
      const [head, , ...body] = rows, n = cells(head).length;
      const group = (r) => `<tr><th colspan="${n}" scope="rowgroup">${inline(r.replace(/^\|\s*# |\|\s*$/g, '').trim())}</th></tr>`;
      const html = body.map((r) => (/^\|\s*# /.test(r.trim()) ? group(r.trim()) : `<tr>${cells(r).map((c) => `<td>${c}</td>`).join('')}</tr>`)).join('');
      return make('div', `tablewrap ${n > 3 ? 'ttable' : 'dtable'}`, `<table><thead><tr>${cells(head).map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${html}</tbody></table>`);
    };
    const tableRows = () => run((l) => l.trim().startsWith('|'));
    const figure = (rows, drawn) => {
      const labels = rows.map((r) => (drawn ? /\s\/\/\s(.*)$/.exec(r)?.[1] : '')), grid = labels.some(Boolean);
      const node = make('figure', question ? 'qfig' : 'fig');
      const inner = question ? node : node.appendChild(make('div', grid ? 'figgrid' : 'rows'));
      rows.forEach((r, k) => {
        const cell = inner.appendChild(make('div', grid ? 'cell' : question ? 'row' : ''));
        const spot = cell.appendChild(make('div', 'draw', drawn ? '' : r));
        if (drawn) { spot.dataset.draw = r.replace(/\s\/\/\s.*$/, ''); spot.style.cssText = 'max-width:100%;min-height:40px'; }
        if (labels[k]) cell.append(make('div', 'lab', inline(labels[k])));
      });
      if (/^\s*!cap /.test(lines[i + 1] ?? '')) node.append(make('figcaption', '', inline(lines[++i].trim().slice(5))));
      return node;
    };

    for (i++; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      const [, mark, rest = ''] = /^(#{1,3}|===|\?|:|!\w+)(?:\s+(.*))?$/.exec(line) ?? [];
      const [title, note] = cut(rest);
      if (mark === '===') {
        page.push(el('div', { className: 'partdiv' }, heading('p', 'pk', title), heading('h2', '', note)));
        section = card = undefined;
      } else if (mark === '#') {
        section = el('section', {}, el('div', { className: 'sechead' }, el('span', { className: 'part' }, String(++sections)), el('div', {}, heading('h2', '', title), note ? heading('p', 'sub', note) : '')));
        section.id = `s${sections}`;
        section.append(shelf = make('div', 'cards'));
        page.push(section);
        cards = questions = 0;
        kind = card = block = example = question = answer = undefined;
      } else if (mark === '##') {
        kind = /^\[(copy|practice)\]/.exec(title)?.[1] ?? (/^(traps|common (confusions|mistakes))/i.test(title) ? 'traps' : '');
        block = example = question = answer = undefined;
        const name = heading('h3', '', title.replace(/^\[\w+\]\s*/, ''));
        if (!section) { // before the first section: the box at the top
          const box = make('section', 'scope');
          box.append(card = el('div', { className: 'rulesbox' }, name));
          page.push(box);
          continue;
        }
        card = el('article', { className: kind === 'copy' ? 'rcard copy' : 'rcard' }, el('div', { className: 'rhead' }, name, note ? heading('span', 'sec-tag', note) : ''));
        card.id = `s${sections}-c${++cards}`;
        shelf.append(card);
        if (kind === 'copy') card.append(make('div', 'rv-grid'));
        if (kind === 'practice') card.append(make('div', 'practice'));
      } else if (mark === '###' && kind === 'copy') {
        block = el('div', { className: / \(wide\)$/.test(title) ? 'rv wide' : 'rv' }, heading('h4', '', title.replace(/ \(wide\)$/, '')));
        card.lastChild.append(block);
      } else if (mark === '###') {
        const [, label = 'Example', name] = /^(?:([^:]+):\s+)?(.+)$/.exec(title);
        example = undefined;
        const box = el('div', { className: 'ex' }, el('div', { className: 'ex-head' }, make('span', 'ex-n', inline(label)), heading('h3', '', name), note ? make('span', 'ref', inline(note)) : ''));
        place(box);
        box.append(example = make('div', 'ex-body'));
      } else if (line === '---') {
        example = undefined;
      } else if (mark === '?') {
        answer = undefined;
        const q = make('div', 'q', `<span class="q-n">${sections}.${++questions}</span>`);
        q.append(question = make('div', 'q-body', `<div class="prose"><p>${inline(title)}</p></div>`));
        question.dataset.source = note;
        card.lastChild.append(q);
      } else if (mark === ':') {
        question.append(make('div', 'qfoot', `<button type="button" class="reveal">Show answer</button><span class="src-q">${inline(question.dataset.source)}</span>`));
        question.append(answer = make('div', 'ans'));
        answer.hidden = true;
        lines[i--] = rest; // the rest of the line is read again, as the start of the answer
      } else if (mark === '!draw') place(figure(run((l) => /^\s*!draw /.test(l)).map((l) => l.trim().slice(6)), true));
      else if (line.startsWith('<svg')) place(figure([run((l) => l.trim() && !/^\s*!cap /.test(l)).join('\n')], false));
      else if (mark === '!eq') place(make('p', 'eq', inline(large(rest))));
      else if (mark === '!copy' && rest) place(make('p', 'eq copy', inline(large(rest))));
      else if (mark === '!copy') { i++; const box = make('div', 'copybox copy'); box.append(table(tableRows())); place(box); }
      else if (line.startsWith('|')) place(table(tableRows()));
      else if (line.startsWith('- ')) place(list(run((l) => /^(\s*- |\s{2,}\S)/.test(l)), 'ul'));
      else if (/^\d+\. /.test(line)) place(list(run((l) => /^(\d+\. |\s{2,}\S)/.test(l)), 'ol'));
      else if (/^\S.*? :: /.test(line)) {
        const rows = run((l) => / :: /.test(l)).map((l) => { const k = l.indexOf(' :: '); return `<dt>${inline(l.slice(0, k).trim())}</dt><dd>${inline(l.slice(k + 4).trim())}</dd>`; });
        place(make('dl', '', rows.join('')));
      } else if (line.startsWith('<')) place(make('div', '', run((l) => l.trim()).join('\n')));
      else {
        const start = i, words = run((l) => l.trim() && (i === start || !special.test(l.trim()))).map((l) => l.trim()).join(' ');
        place(make('p', example ? '' : 'prose', inline(words)));
      }
    }
    if (info.sources) page.push(make('footer', '', `<p>Sources: ${inline(info.sources)}</p>`));
    return page;
  }
  const written = main.querySelector('script[type="text/note"]');
  if (written) {
    // a long note keeps each section in a file of its own, listed in data-parts
    const files = (written.dataset.parts ?? '').split(/\s+/).filter(Boolean);
    const missing = (name, why) => `# ${name}\n## This section did not load\n${why}`;
    const parts = await Promise.all(files.map((name) => fetch(name)
      .then((r) => (r.ok ? r.text() : missing(name, `The file ${name} is missing.`)))
      .catch(() => missing(name, 'Long notes only work on the website, not when the file is opened directly.'))));
    main.replaceChildren(...compose([written.textContent, ...parts].join('\n')));
  }
  const hero = main.querySelector('.hero');

  // ---------- answers ----------
  main.querySelectorAll('.q').forEach((q, n) => {
    const reveal = q.querySelector('.reveal');
    const answer = q.querySelector('.ans');
    if (!reveal || !answer) return;
    answer.id ||= `answer-${n + 1}`;
    reveal.setAttribute('aria-controls', answer.id);
    const asked = text(q.querySelector('.prose')), id = `q${hash(asked)}`;
    q.id ||= id;
    Object.assign(q.dataset, { try: id, asked });
    const rate = (ok) => button(ok ? 'I had it' : 'Not yet', () => window.reader.rate(here, id, asked, ok));
    const [had, missed] = [rate(1), rate(0)], row = aria(el('div', { className: 'rate', hidden: true }, el('span', {}, 'How did it go?'), had, missed), { role: 'group', label: 'How did it go?' });
    answer.after(row);
    watch((mine) => {
      const x = mine.tries[here]?.[id], ok = x?.ok;
      had.setAttribute('aria-pressed', ok === 1);
      missed.setAttribute('aria-pressed', ok === 0);
      q.classList.toggle('had', ok === 1 && !due(x));
      q.classList.toggle('missed', !!x && due(x));
    });
    const show = (open) => {
      answer.hidden = row.hidden = !open;
      reveal.setAttribute('aria-expanded', open);
      reveal.textContent = open ? 'Hide answer' : 'Show answer';
    };
    show(false);
    reveal.addEventListener('click', () => show(answer.hidden));
  });

  // ---------- parts: number ranges and the tiles under the title ----------
  const parts = [...main.querySelectorAll(':scope > .partdiv')];
  const tiles = el('div', { className: 'fmt' });
  parts.forEach((part, n) => {
    part.id ||= `part${n + 1}`;
    const numbers = [];
    for (let s = part.nextElementSibling; s && !s.matches('.partdiv'); s = s.nextElementSibling) {
      if (s.matches('section')) numbers.push(text(s.querySelector('.part')));
    }
    const range = numbers.length > 1 ? `ections ${numbers[0]}–${numbers.at(-1)}` : `ection ${numbers[0]}`;
    const [label, ...covers] = (part.querySelector('.pk').dataset.now ?? '').split(' · ');
    if (!part.querySelector('.sub')) part.append(el('p', { className: 'sub', textContent: 'S' + range }));
    tiles.append(el('a', { className: 'tile', href: '#' + part.id },
      el('span', { className: 'tn', textContent: `${label}, s${range}` }),
      twin(part.querySelector('h2'), 'b'),
      el('span', { textContent: covers.join(', ') })));
  });
  if (parts.length > 1) hero.querySelector('.lead').after(tiles);

  // ---------- under the title: what to show, how far the reader is, how the page works ----------
  const sections = [...main.querySelectorAll('section:not(.scope)')];
  const doneKey = (section) => hash(section.querySelector('h2').dataset.src);
  const headline = (node) => node?.querySelector('h1, h2, h3')?.dataset.now ?? '';
  const VIEWS = { all: 'Everything', copy: 'Notebook', practice: 'Practice' };
  const viewers = [];
  const setView = (view) => {
    main.dataset.view = view;
    document.querySelector('.sidebar')?.setAttribute('data-view', view);
    viewers.forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === view));
  };
  const viewSwitch = () => aria(el('div', { className: 'views' }, ...Object.entries(VIEWS).map(([view, label]) => {
    const b = button(label, () => { const at = scrollY > hero.offsetHeight; setView(view); if (at) scrollTo(0, 0); });
    b.dataset.view = view;
    viewers.push(b);
    return b;
  })), { role: 'group', label: 'What to show' });
  addEventListener('show-everything', () => setView('all'));

  const drawn = [...main.querySelectorAll('[data-draw]')].some((d) => / \| \d+:/.test(d.dataset.draw)) || main.querySelector('svg [stroke="var(--arrow)"]');
  const ink = (color, label) => { const mark = el('span', { className: 'sw' }); mark.style.setProperty('--c', `var(--${color})`); return el('li', {}, mark, label); };
  const howto = el('details', { className: 'howto' }, el('summary', {}, 'How this page works'), el('ul', {},
    main.querySelector('.copy') ? ink('copy', 'Everything in a vermilion frame is worth writing down by hand, like the 朱批 notes in vermilion ink on old documents. “Notebook” shows only these.') : '',
    drawn ? ink('arrow', 'Curved arrows in this color show where a pair of electrons goes.') : '',
    ink('move', 'This color in a drawing marks the part to look at.'),
    el('li', {}, 'Point at a paragraph, or tap it on a phone, to star it, highlight it or write a note next to it. Select a few words to highlight only those.'),
    el('li', {}, 'Rate each answer. What went well comes back after 1, 3, 7, 16 and 35 days, and the homepage tells you when.'),
    el('li', {}, 'Press / to search every note, and ? for all shortcuts.'),
    about ? el('li', { innerHTML: inline(about) }) : ''));
  const progress = () => {
    const node = el('p', { className: 'progress' });
    watch((mine) => {
      const all = mine.done[here] ?? {}, n = sections.filter((s) => all[doneKey(s)]).length;
      node.replaceChildren(aria(el('span', { className: 'ticks' }, ...sections.map((s) => el('i', { className: all[doneKey(s)] ? 'on' : '' }))), { hidden: true }), n ? `${n} of ${sections.length} sections done` : `${sections.length} sections`);
    });
    return node;
  };
  hero.append(el('div', { className: 'desk' }, viewSwitch(), progress()), howto);

  // ---------- the end of a section: tick it off, go on ----------
  sections.forEach((section, i) => {
    const key = doneKey(section), next = sections[i + 1];
    const tick = button('', () => change((m) => {
      const all = (m.done[here] ??= {});
      if (all[key]) delete all[key]; else { all[key] = 1; study(m, 5); }
      if (!Object.keys(all).length) delete m.done[here];
    }), 'tick');
    watch((mine) => {
      const done = !!mine.done[here]?.[key];
      tick.setAttribute('aria-pressed', done);
      tick.textContent = done ? 'Section done' : 'Mark this section as done';
      section.classList.toggle('finished', done);
    });
    section.append(el('div', { className: 'sec-end' }, tick, next ? el('a', { href: `#${next.id}` }, 'Go on to ', twin(next.querySelector('h2'))) : ''));
  });

  // ---------- index ----------
  const LENS = '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>';
  const nav = el('nav');
  const marks = el('div', { className: 'tpart my-marks', hidden: true });
  const again = el('div', { className: 'tpart again', hidden: true });
  const kicker = (hero.querySelector('.kicker').dataset.now ?? '').split(' · ')[0];
  const side = el('aside', { className: 'sidebar', id: 'sidebar' },
    el('div', { className: 'side-top' },
      el('a', { className: 'side-head', href: home + (course ? `#${course.id}` : ''), title: 'All courses' },
        seal(el('span', { className: 'seal' }), folder, course?.seal ?? document.documentElement.dataset.seal ?? '学'),
        el('div', {}, named(el('b'), `name:${folder}`, course?.name || kicker || 'All courses'), named(el('span'), `sub:${folder}`, [course?.code, course?.term].filter(Boolean).join(' · ') || 'All courses'))),
      twin(hero.querySelector('h1'), 'span'), progress()),
    aria(el('button', { type: 'button', className: 'seek', onclick: () => search() }, picture(LENS), 'Search all notes', el('kbd', {}, '/')), { haspopup: 'dialog' }), el('div', { className: 'side-list' }, marks, again, nav));
  side.querySelector('.side-top').children[1].className = 'side-note';
  side.setAttribute('aria-label', 'Index');

  // the finished page as one file, for reading offline or importing into Benzene
  const saveFile = async () => {
    const sheets = [...document.querySelectorAll('link[rel="stylesheet"]')].filter((l) => l.href.startsWith(root));
    const css = (await Promise.all(sheets.map((l) => fetch(l.href).then((r) => r.text())))).join('\n').replace(/@import[^\n]*\n/g, '');
    const copy = document.documentElement.cloneNode(true);
    copy.querySelectorAll('script, link, dialog, .sidebar, .topbar, .gear, .pop, .editbar, .markbar, .toast, .reveal, .rate, .desk, .session, .sec-end, .howto, main > nav').forEach((n) => n.remove());
    copy.querySelectorAll('.my-note, .sec-tag').forEach((n) => n.removeAttribute('style'));
    copy.classList.remove('margins');
    copy.querySelector('main').removeAttribute('data-view');
    copy.querySelectorAll('.ans').forEach((n) => n.removeAttribute('hidden'));
    copy.querySelectorAll('.katex-html').forEach((drawn) => { // the file comes without KaTeX, so the browser draws the formulas from their MathML
      drawn.querySelectorAll('.sign').forEach((sign) => (sign.previousSibling ? drawn.after(sign) : drawn.parentNode.prepend(sign)));
      drawn.remove();
    });
    copy.removeAttribute('data-theme');
    copy.querySelector('head').append(el('style', { textContent: `${css}\n.shell { display: block; }` }));
    window.reader.download(`${folder}-${file}`, 'text/html', '<!doctype html>\n' + copy.outerHTML);
  };

  const links = new Map();
  const link = (target, props, ...kids) => {
    const a = el('a', { href: '#' + target.id, ...props }, ...kids);
    links.set(target, a);
    return a;
  };
  const group = (...kids) => nav.appendChild(el('div', { className: 'tpart' }, ...kids));
  let list = null;
  for (const block of main.children) {
    if (block.matches('.scope')) {
      block.id ||= 'scope';
      group(link(block, { className: 'tpart-h' }, 'Start here', twin(block.querySelector('h3'), 'b')));
    } else if (block.matches('.partdiv')) {
      list = el('ol', { className: 'toc' });
      group(link(block, { className: 'tpart-h' }, twin(block.querySelector('.pk')), twin(block.querySelector('h2'), 'b')), list);
    } else if (block.matches('section')) {
      if (!list) group(list = el('ol', { className: 'toc' }));
      const cards = el('ol');
      for (const card of block.querySelectorAll('.rcard')) {
        const item = link(card, {}, twin(card.querySelector('h3')));
        const row = el('li', { className: card.querySelector('.practice') ? 'drill' : '' }, item);
        if (card.matches('.copy') || card.querySelector('.copy')) { item.append(el('span', { className: 'cdot', title: 'something to write down' })); row.classList.add('jot'); }
        cards.append(row);
      }
      const row = el('li', { className: 'sec' },
        link(block, {}, el('span', { className: 'pnum', textContent: text(block.querySelector('.part')) }), twin(block.querySelector('h2'))), cards);
      watch((mine) => row.classList.toggle('finished', !!mine.done[here]?.[doneKey(block)]));
      list.append(row);
    }
  }

  // a bar for small screens: where you are, search, index. The settings button stands at its left end.
  const now = el('span', { className: 'now' });
  const index = aria(button('Index', () => toggle(!side.classList.contains('open')), 'idxbtn'), { controls: 'sidebar' });
  const topbar = el('div', { className: 'topbar' }, now, aria(button(picture(LENS), () => search(), 'lens'), { label: 'Search all notes' }), index);
  const toggle = (open) => {
    side.classList.toggle('open', open);
    index.setAttribute('aria-expanded', open);
    index.textContent = open ? 'Close' : 'Index';
  };
  toggle(false);
  main.addEventListener('click', () => toggle(false));
  main.before(side);
  side.addEventListener('click', (e) => e.target.closest('a[href^="#"]') && toggle(false));
  document.body.prepend(topbar);
  window.reader.settings(['Save this note as a file', saveFile]);
  const marking = window.reader.annotate(main, here, marks);
  setView('all');

  // questions that did not work out yet, or that are due again
  watch((mine) => {
    const open = Object.entries(mine.tries[here] ?? {}).filter(([, x]) => due(x)).map(([id, x]) => ({ node: document.getElementById(id), x })).filter(({ node }) => node);
    again.hidden = !open.length;
    again.replaceChildren(el('b', { className: 'tpart-h' }, `To review (${open.length})`), el('ol', { className: 'toc' }, ...open.map(({ node, x }) =>
      el('li', {}, el('a', { href: `#${node.id}` }, el('span', { className: 'qn' }, text(node.querySelector('.q-n'))), el('span', { innerHTML: inline(x.t.replace(/\\[([].*?\\[)\]]/g, '…')) }))))));
  });

  // ---------- search, from the index, the bar or the / key ----------
  const field = aria(el('input', { type: 'search', placeholder: 'A word, a reagent, a formula', autocomplete: 'off' }), { label: 'Search all notes' });
  const results = el('div', { className: 'results' });
  const finder = aria(el('dialog', { className: 'finder' }, el('div', { className: 'find' }, picture(LENS), field, button('Close', () => finder.close(), 'plain')), results), { label: 'Search all notes' });
  let engine;
  async function search() {
    toggle(false);
    window.reader.close();
    finder.showModal();
    field.select();
    engine ??= need('assets/search.js').then(() => window.noteSearch({ input: field, out: results, root, first: folder }));
    (await engine).show();
  }
  finder.addEventListener('click', (e) => (e.target === finder || e.target.closest('a')) && finder.close());
  document.body.append(finder);
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false);
    if (e.key !== '/' || e.metaKey || e.ctrlKey || e.target.closest?.('input, textarea, select') || finder.open) return;
    e.preventDefault();
    search();
  });

  window.noteStudy({ main, hero, here, root, course, setView, search });

  // ---------- where the reader is ----------
  window.reader.place(here, { n: sections.length, at: Date.now() });
  const stopped = window.reader.mine.places[here];
  let current = null;
  const activate = (target) => {
    const a = links.get(target), section = a.closest('.sec');
    side.querySelector('.active')?.classList.remove('active');
    a.classList.add('active');
    side.querySelectorAll('.cur').forEach((x) => x !== section && x.classList.remove('cur'));
    section?.classList.add('cur');
    now.replaceChildren(twin((target.closest('section:not(.scope)') ?? target).querySelector('h2, h3')));
    const r = a.getBoundingClientRect();
    const box = side.lastChild.getBoundingClientRect();
    if (r.top < box.top + 8 || r.bottom > box.bottom - 20) side.lastChild.scrollTop += r.top - box.top - box.height / 3;
    current = target;
  };
  const inView = new Set();
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) inView[e.isIntersecting ? 'add' : 'delete'](e.target);
    const deepest = [...inView].reduce((a, b) => (a && a.compareDocumentPosition(b) & 2 ? a : b), null); // a card counts more than its section
    if (deepest && deepest !== current) activate(deepest);
  }, { rootMargin: '-12% 0px -78% 0px' });
  links.forEach((a, target) => {
    seen.observe(target);
    a.addEventListener('click', () => { if (!target.offsetParent) setView('all'); activate(target); });
  });
  let resting = 0;
  addEventListener('scroll', () => { // remembered once the page rests
    clearTimeout(resting);
    resting = setTimeout(() => { if (current && scrollY > hero.offsetHeight) window.reader.place(here, { id: current.id, h: headline(current), at: Date.now() }); }, 600);
  }, { passive: true });
  const back = location.hash ? null : document.getElementById(stopped?.id ?? '');
  if (back && back.id !== 's1') {
    const toast = aria(el('div', { className: 'toast' }, el('span', {}, 'You stopped at ', el('b', { innerHTML: inline(stopped.h) })), button('Go there', () => { toast.remove(); back.scrollIntoView(); }, 'main'), button('Dismiss', () => toast.remove(), 'plain')), { role: 'status' });
    document.body.append(toast);
    addEventListener('scroll', () => scrollY > 900 && toast.remove(), { passive: true });
  }

  // ---------- the notes before and after this one in its course ----------
  const notes = course?.notes ?? [], at = notes.findIndex((n) => n.file === file);
  const turn = (note, word, side) => (note ? el('a', { className: side, href: note.file }, el('span', {}, word), named(el('b'), `title:${folder}/${note.file}`, note.title), named(el('small'), `covers:${folder}/${note.file}`, note.covers)) : '');
  if (at >= 0 && notes.length > 1) main.append(aria(el('nav', { className: 'turn' }, turn(notes[at - 1], 'Before this', 'prev'), turn(notes[at + 1], 'Next', 'next')), { label: 'More of this course' }));

  // ---------- drawings, from their descriptions ----------
  const goal = () => (location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null);
  // a page still grows while fonts, drawings and formulas arrive: the wanted line is held in place until the reader moves
  let hold = null;
  const stay = (go) => { hold = go; go(); };
  new ResizeObserver(() => hold?.()).observe(main);
  for (const move of ['wheel', 'touchmove', 'pointerdown', 'keydown']) addEventListener(move, () => { hold = null; }, { capture: true, passive: true });
  const jump = () => {
    const node = goal();
    if (!node) return;
    if (!node.offsetParent) setView('all');
    stay(() => node.scrollIntoView());
  };
  /** Coming from a search or a list: go on to the very line, and show it for a moment. */
  const arrive = () => {
    let words = '';
    try { words = sessionStorage.getItem('notes-find') ?? ''; sessionStorage.removeItem('notes-find'); } catch { /* the card is close enough */ }
    const node = goal();
    if (!node) return;
    const line = node.dataset.p || node.matches('.q') ? node : words && marking.find(node, words.toLowerCase().split(/\s+/).filter(Boolean));
    if (!line) return;
    marking.jump(line);
    stay(() => line.scrollIntoView({ block: 'center' }));
  };
  addEventListener('hashchange', () => { jump(); arrive(); });
  jump();
  const done = () => { arrive(); document.documentElement.dataset.drawn = 'yes'; };
  const spots = [...main.querySelectorAll('[data-draw]')];
  if (!spots.length) done();
  else {
    need('assets/draw.js').then(async () => {
      let count = 0;
      for (const spot of spots) {
        try { spot.innerHTML = await drawFigure(spot.dataset.draw); } catch (e) {
          spot.append(el('p', { className: 'copynote', textContent: `This drawing did not work: ${e.message}. (${spot.dataset.draw})` }));
        }
        if (++count % 8 === 0) await new Promise((next) => setTimeout(next)); // let the page breathe
      }
      drawFigure.save();
      done();
    });
  }

  // ---------- math: TeX between \( \) or \[ \], drawn by KaTeX (needs a connection) ----------
  const solid = (tex) => { // on a phone, a line of a long formula ends after = or + and not inside brackets or a product
    let depth = 0;
    return tex.replace(/\{[^{}]*\}|\\[a-zA-Z]+|\\.|[()[\]=+-]/g, (m) => {
      depth += /^[([]$/.test(m) - /^[)\]]$/.test(m);
      return m === '\\cdot' || m === '\\times' || (depth && /^[=+-]$/.test(m)) ? `${m}\\nobreak ` : m;
    });
  };
  const TEX = { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false, preProcess: solid };
  const settle = (math) => {
    const parts = math.querySelectorAll('.katex-html > .katex-base');
    if (!parts.length || math.closest('.katex-display')) return;
    math.classList.toggle('long', math.querySelector('.katex-html').textContent.length > 15); // only these may break on a phone
    const move = (from, pattern, put) => { // brackets and punctuation stay on the line of their formula
      const [sign] = pattern.exec(from?.nodeType === 3 ? from.data : '') ?? [];
      if (!sign) return;
      from.data = from.data.replace(pattern, '');
      put(el('span', { className: 'sign', textContent: sign }));
    };
    move(math.parentNode.previousSibling, /[(（“]+$/, (sign) => parts[0].prepend(sign));
    move(math.parentNode.nextSibling, /^[,.;:!?)，。；：、！？）”]+/, (sign) => parts[parts.length - 1].append(sign));
  };
  let katex;
  const math = (node) => {
    if (!/\\[([]/.test(node.textContent)) return;
    const cdn = 'https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/';
    const load = (src) => new Promise((ok, no) => document.head.append(el('script', { src: cdn + src, onload: ok, onerror: no })));
    if (!katex) {
      document.head.append(el('link', { rel: 'stylesheet', href: cdn + 'katex.min.css' }));
      katex = load('katex.min.js').then(() => load('contrib/auto-render.min.js'));
    }
    katex.then(() => { renderMathInElement(node, TEX); node.querySelectorAll('span > .katex').forEach(settle); marking.repaint(); })
      .catch(() => console.warn('KaTeX did not load, so formulas show as TeX.'));
  };
  math(document.body);
  window.reader.math = math; // for titles and notes the reader writes later
})();
