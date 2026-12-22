/* What every note does: text to page, the index, part tiles, legends, answer buttons, drawings, math.
   The style menu and dark mode switch come from theme.js. Notes load both files and add no scripts of their own. */
(async () => {
  const home = new URL('../index.html', document.currentScript.src).href;
  const main = document.querySelector('main');
  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };
  const text = (node) => node?.textContent.trim() ?? '';
  const root = home.replace(/index\.html$/, '');
  const [folder, file] = location.pathname.split('/').slice(-2), here = `${folder}/${file}`;
  const need = (src) => new Promise((done, no) => document.head.append(el('script', { src: root + src, onload: done, onerror: no })));

  // reader.js holds what this page shares with the homepage; catalog.js knows the course and its other notes
  document.head.append(el('link', { rel: 'stylesheet', href: root + 'assets/reader.css' }));
  await Promise.all([need('assets/reader.js'), need('catalog.js').catch(() => {})]);
  const { inline, title: named, seal } = window.reader;
  const course = window.CATALOG?.courses.find((c) => c.id === folder);
  const times = {};
  /** A heading the reader can rename. The rest of the page finds it by its original text. */
  const heading = (tag, className, src, key) => {
    const n = (times[src] = (times[src] ?? 0) + 1); // "Common confusions" stands in every section: each one is renamed by itself
    return named(el(tag, { className }), key ?? `${here}|${src}${n > 1 ? `|${n}` : ''}`, src);
  };
  /** The same heading in another place, such as the index: it changes along. */
  const twin = (node, tag = 'span') => (node?.dataset.key ? named(el(tag), node.dataset.key, node.dataset.src, false) : el(tag, {}, ...(node ? [...node.cloneNode(true).childNodes] : [])));

  // ---------- the note's text becomes the page (AGENTS.md explains the format) ----------
  const large = (s) => s.replace(/\\\(/g, '\\(\\displaystyle '); // a formula on its own line has full-size fractions and integrals
  function compose(source) {
    const lines = source.split(/\r?\n/), make = (tag, className = '', html = '') => el(tag, { className, innerHTML: html });
    const cut = (s) => { const k = s.indexOf(' | '); return k < 0 ? [s, ''] : [s.slice(0, k).trim(), s.slice(k + 3).trim()]; };
    const page = [], info = {};
    let i = lines.findIndex((l) => l.trim() === '---') + 1, sections = 0, cards = 0, questions = 0;
    for (; lines[i].trim() !== '---'; i++) { const m = /^(\w+):\s*(.+)$/.exec(lines[i]); if (m) info[m[1]] = m[2]; }
    page.push(el('header', { className: 'hero' }, heading('p', 'kicker', info.kicker ?? ''), heading('h1', '', info.title ?? '', `title:${here}`), heading('p', 'lead', info.lead ?? ''), info.src ? make('p', 'src', inline(info.src)) : ''));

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
    const button = q.querySelector('.reveal');
    const answer = q.querySelector('.ans');
    if (!button || !answer) return;
    answer.id ||= `answer-${n + 1}`;
    button.setAttribute('aria-controls', answer.id);
    const show = (open) => {
      answer.hidden = !open;
      button.setAttribute('aria-expanded', open);
      button.textContent = open ? 'Hide answer' : 'Show answer';
    };
    show(false);
    button.addEventListener('click', () => show(answer.hidden));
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
    const [label, ...covers] = text(part.querySelector('.pk')).split(' · ');
    if (!part.querySelector('.sub')) part.append(el('p', { className: 'sub', textContent: 'S' + range }));
    tiles.append(el('a', { className: 'tile', href: '#' + part.id },
      el('span', { className: 'tn', textContent: `${label} · s${range}` }),
      twin(part.querySelector('h2'), 'b'),
      el('span', { textContent: covers.join(' · ') })));
  });
  if (parts.length > 1) hero.querySelector('.lead').after(tiles);

  // ---------- legends at the end of the title block ----------
  if ([...main.querySelectorAll('[data-draw]')].some((d) => / \| \d+:/.test(d.dataset.draw)) || main.querySelector('svg [stroke="var(--arrow)"]')) {
    const key = (color, label) => {
      const mark = el('span', { className: 'sw' });
      mark.style.setProperty('--c', `var(--${color})`);
      return el('span', {}, mark, label);
    };
    hero.append(el('div', { className: 'keyrow' },
      key('arrow', 'curved arrows (electron pairs)'), key('move', 'the part to look at'), key('copy', 'copy into your notes')));
  }
  if (main.querySelector('.copy')) {
    hero.append(el('p', { className: 'copynote' }, el('i', { textContent: '抄 Copy into notes' }),
      ' Everything in a vermilion frame is what to write down. Each section has such a card, with the key drawings next to what they mean and why; formula boxes and key tables are framed the same way, like the 朱批 vermilion annotations that marked what mattered on old documents. The vermilion squares in the index show where they are.'));
  }

  // ---------- index ----------
  const nav = el('nav');
  const marks = el('div', { className: 'tpart my-marks', hidden: true });
  const kicker = text(hero.querySelector('.kicker')).split(' · ')[0];
  const side = el('aside', { className: 'sidebar', id: 'sidebar' },
    el('div', { className: 'side-top' },
      el('a', { className: 'side-head', href: home + (course ? `#${course.id}` : ''), title: 'All courses' },
        seal(el('span', { className: 'seal' }), folder, course?.seal ?? document.documentElement.dataset.seal ?? '学'),
        el('div', {}, named(el('b'), `name:${folder}`, course?.name || kicker || 'All courses'), named(el('span'), `sub:${folder}`, [course?.code, course?.term].filter(Boolean).join(' · ') || 'All courses'))),
      twin(hero.querySelector('h1'), 'span')),
    el('div', { className: 'side-key' }, el('b', { textContent: 'Vermilion square' }), ' = this card has notes to copy.'), marks, nav);
  side.querySelector('.side-top').lastChild.className = 'side-note';
  side.setAttribute('aria-label', 'Index');

  // the finished page as one file, for reading offline or importing into Benzene
  const saveFile = async () => {
    const sheets = [...document.querySelectorAll('link[rel="stylesheet"]')].filter((l) => l.href.startsWith(root));
    const css = (await Promise.all(sheets.map((l) => fetch(l.href).then((r) => r.text())))).join('\n').replace(/@import[^\n]*\n/g, '');
    const copy = document.documentElement.cloneNode(true);
    copy.querySelectorAll('script, link, .sidebar, .idxbtn, .gear, .pop, .editbar, .markbar, .reveal, main > nav').forEach((n) => n.remove());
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
        if (card.matches('.copy') || card.querySelector('.copy')) item.append(el('span', { className: 'cdot', title: 'has notes to copy' }));
        cards.append(el('li', {}, item));
      }
      list.append(el('li', { className: 'sec' },
        link(block, {}, el('span', { className: 'pnum', textContent: text(block.querySelector('.part')) }), twin(block.querySelector('h2'))), cards));
    }
  }

  const button = el('button', { type: 'button', className: 'idxbtn', textContent: 'Index' });
  button.setAttribute('aria-controls', 'sidebar');
  const toggle = (open) => {
    side.classList.toggle('open', open);
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? 'Close' : 'Index';
  };
  toggle(false);
  button.addEventListener('click', () => toggle(!side.classList.contains('open')));
  main.addEventListener('click', () => toggle(false));
  addEventListener('keydown', (e) => e.key === 'Escape' && toggle(false));
  main.before(side);
  side.addEventListener('click', (e) => e.target.closest('a[href^="#"]') && toggle(false));
  document.body.prepend(button);
  window.reader.settings(['Save this note as a file', saveFile]);
  window.reader.annotate(main, here, marks);

  const activate = (a) => {
    side.querySelector('.active')?.classList.remove('active');
    a.classList.add('active');
    const section = a.closest('.sec');
    side.querySelectorAll('.cur').forEach((x) => x !== section && x.classList.remove('cur'));
    section?.classList.add('cur');
    const r = a.getBoundingClientRect();
    if (r.top < 60 || r.bottom > innerHeight - 20) side.scrollTop += r.top - innerHeight / 3;
  };
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) activate(links.get(e.target));
  }, { rootMargin: '-12% 0px -78% 0px' });
  links.forEach((a, target) => {
    seen.observe(target);
    a.addEventListener('click', () => activate(a));
  });

  // ---------- the notes before and after this one in its course ----------
  const notes = course?.notes ?? [], at = notes.findIndex((n) => n.file === file);
  const tile = (note, word) => (note ? el('a', { className: 'tile', href: note.file }, el('span', { className: 'tn', textContent: word }),
    named(el('b'), `title:${folder}/${note.file}`, note.title), named(el('span'), `covers:${folder}/${note.file}`, note.covers)) : '');
  if (at >= 0 && notes.length > 1) main.append(el('nav', { className: 'fmt', ariaLabel: 'More of this course' }, tile(notes[at - 1], 'Before this'), tile(notes[at + 1], 'Next')));

  // ---------- drawings, from their descriptions ----------
  const jump = () => location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  jump();
  const done = () => { document.documentElement.dataset.drawn = 'yes'; };
  const spots = [...main.querySelectorAll('[data-draw]')];
  if (!spots.length) done();
  else {
    need('assets/draw.js').then(async () => {
      const before = scrollY;
      let count = 0;
      for (const spot of spots) {
        try { spot.innerHTML = await drawFigure(spot.dataset.draw); } catch (e) {
          spot.append(el('p', { className: 'copynote', textContent: `This drawing did not work: ${e.message}. (${spot.dataset.draw})` }));
        }
        if (++count % 8 === 0) await new Promise((next) => setTimeout(next)); // let the page breathe
      }
      drawFigure.save();
      if (scrollY === before) jump(); // drawings moved the text, so go to the linked place again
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
    katex.then(() => { renderMathInElement(node, TEX); node.querySelectorAll('span > .katex').forEach(settle); })
      .catch(() => console.warn('KaTeX did not load, so formulas show as TeX.'));
  };
  math(document.body);
  window.reader.math = math; // for titles and notes the reader writes later
})();
