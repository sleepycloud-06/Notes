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
  const copyOf = (node) => (node ? [...node.cloneNode(true).childNodes] : []);
  const text = (node) => node?.textContent.trim() ?? '';
  const { themeSwitch = () => '', stylePicker = () => '' } = window;

  // ---------- the note's text becomes the page (AGENTS.md explains the format) ----------
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const script = (how, s) => (how === '_' ? `<sub>${s}</sub>` : `<sup>${s.replace('-', '−')}</sup>`);
  const large = (s) => s.replace(/\\\(/g, '\\(\\displaystyle '); // a formula on its own line has full-size fractions and integrals
  const whole = (s) => s.replace(/(\d) × (?=\d)/g, '$1\u00a0×\u00a0').replace(/(\d) (?=(?:[kMGcdmμnpf]?(?:[VAWJNCFHTGΩKLMDgms]|Hz|Pa|eV)|°[CF]|Å|k?cal|m?mol|min|h)(?!\w))/g, '$1\u00a0'); // no line ends between a number and its unit
  const formula = (s) => s.replace(/(?<=[A-Za-z)\]])(\d+)/g, '<sub>$1</sub>').replace(/(?<=[A-Za-z0-9)\]>])([+−-])(?=$|[\s,;/)·=–≡])/g, (_, c) => script('^', c))
    .replace(/SN<sub>([12])<\/sub>/g, 'S<sub>N</sub>$1');
  function inline(s) {
    const kept = [], keep = (html) => `\u0001${kept.push(html) - 1}\u0001`; // TeX and code are left alone
    return whole(esc(s.replace(/\\\(.*?\\\)|\\\[.*?\\\]/g, (m) => keep(esc(m))).replace(/`([^`]+)`/g, (_, c) => keep(`<code>${esc(c)}</code>`))))
      .replace(/&lt;-&gt;/g, '↔').replace(/&lt;=&gt;/g, '⇌').replace(/=&gt;/g, '⇒').replace(/-&gt;/g, '→')
      .replace(/([_^])\{([^}]*)\}/g, (_, how, x) => script(how, x))
      .replace(/\{([^}]+)\}/g, (_, x) => formula(x))
      .replace(/([_^])(\d+[+−-]|[+−-]?\d+|[+−‡°]|[A-Za-z])/g, (_, how, x) => script(how, x))
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(?=\S)(.+?)\*/g, '<i>$1</i>')
      .replace(/\[([^\]]+)\]\((#[\w-]+|https?:[^)\s]+)\)/g, '<a href="$2">$1</a>')
      .replace(/\u0001(\d+)\u0001/g, (_, k) => kept[k]);
  }

  function compose(source) {
    const lines = source.split(/\r?\n/), make = (tag, className = '', html = '') => el(tag, { className, innerHTML: html });
    const cut = (s) => { const k = s.indexOf(' | '); return k < 0 ? [s, ''] : [s.slice(0, k).trim(), s.slice(k + 3).trim()]; };
    const page = [], info = {};
    let i = lines.findIndex((l) => l.trim() === '---') + 1, sections = 0, cards = 0, questions = 0;
    for (; lines[i].trim() !== '---'; i++) { const m = /^(\w+):\s*(.+)$/.exec(lines[i]); if (m) info[m[1]] = m[2]; }
    page.push(make('header', 'hero', `<p class="kicker">${inline(info.kicker ?? '')}</p><h1>${inline(info.title ?? '')}</h1><p class="lead">${inline(info.lead ?? '')}</p>${info.src ? `<p class="src">${inline(info.src)}</p>` : ''}`));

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
        page.push(make('div', 'partdiv', `<p class="pk">${inline(title)}</p><h2>${inline(note)}</h2>`));
        section = card = undefined;
      } else if (mark === '#') {
        section = make('section', '', `<div class="sechead"><span class="part">${++sections}</span><div><h2>${inline(title)}</h2>${note ? `<p class="sub">${inline(note)}</p>` : ''}</div></div>`);
        section.id = `s${sections}`;
        section.append(shelf = make('div', 'cards'));
        page.push(section);
        cards = questions = 0;
        kind = card = block = example = question = answer = undefined;
      } else if (mark === '##') {
        kind = /^\[(copy|practice)\]/.exec(title)?.[1] ?? (/^(traps|common (confusions|mistakes))/i.test(title) ? 'traps' : '');
        block = example = question = answer = undefined;
        const name = inline(title.replace(/^\[\w+\]\s*/, ''));
        if (!section) { // before the first section: the box at the top
          const box = make('section', 'scope');
          box.append(card = make('div', 'rulesbox', `<h3>${name}</h3>`));
          page.push(box);
          continue;
        }
        card = make('article', kind === 'copy' ? 'rcard copy' : 'rcard', `<div class="rhead"><h3>${name}</h3>${note ? `<span class="sec-tag">${inline(note)}</span>` : ''}</div>`);
        card.id = `s${sections}-c${++cards}`;
        shelf.append(card);
        if (kind === 'copy') card.append(make('div', 'rv-grid'));
        if (kind === 'practice') card.append(make('div', 'practice'));
      } else if (mark === '###' && kind === 'copy') {
        block = make('div', / \(wide\)$/.test(title) ? 'rv wide' : 'rv', `<h4>${inline(title.replace(/ \(wide\)$/, ''))}</h4>`);
        card.lastChild.append(block);
      } else if (mark === '###') {
        const [, label = 'Example', name] = /^(?:([^:]+):\s+)?(.+)$/.exec(title);
        example = undefined;
        const box = make('div', 'ex', `<div class="ex-head"><span class="ex-n">${inline(label)}</span><h3>${inline(name)}</h3>${note ? `<span class="ref">${inline(note)}</span>` : ''}</div>`);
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
      el('b', {}, ...copyOf(part.querySelector('h2'))),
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
  const kicker = text(hero.querySelector('.kicker')).split(' · ');
  const title = text(hero.querySelector('h1'));
  const nav = el('nav');
  const saver = el('button', { type: 'button', className: 'saver', textContent: 'Save as a file' });
  const side = el('aside', { className: 'sidebar', id: 'sidebar' },
    el('div', { className: 'side-head' },
      el('span', { className: 'seal', textContent: document.documentElement.dataset.seal || '学' }),
      el('div', {}, el('b', { textContent: title }), el('span', { textContent: kicker.filter((k) => k.toLowerCase() !== title.toLowerCase()).join(' · ') }))),
    el('div', { className: 'side-tools' }, el('a', { href: home, textContent: 'All courses' }), stylePicker(), themeSwitch(), saver),
    el('div', { className: 'side-key' }, el('b', { textContent: 'Vermilion square' }), ' = this card has notes to copy.'), nav);
  side.setAttribute('aria-label', 'Index');

  // the finished page as one file, for reading offline or importing into Benzene
  saver.style.cssText = 'justify-self:start;padding:2px 0;font:13px/1.35 var(--body);color:var(--move);background:none;border:0;cursor:pointer';
  saver.addEventListener('click', async () => {
    const sheets = [...document.querySelectorAll('link[rel="stylesheet"]')].filter((l) => l.href.startsWith(home.replace(/index\.html$/, '')));
    const css = (await Promise.all(sheets.map((l) => fetch(l.href).then((r) => r.text())))).join('\n').replace(/@import[^\n]*\n/g, '');
    const copy = document.documentElement.cloneNode(true);
    copy.querySelectorAll('script, link, .sidebar, .idxbtn, .page-theme, .reveal, main > nav').forEach((n) => n.remove());
    copy.querySelectorAll('.ans').forEach((n) => n.removeAttribute('hidden'));
    copy.querySelectorAll('.katex-html').forEach((drawn) => { // the file comes without KaTeX, so the browser draws the formulas from their MathML
      drawn.querySelectorAll('.sign').forEach((sign) => (sign.previousSibling ? drawn.after(sign) : drawn.parentNode.prepend(sign)));
      drawn.remove();
    });
    copy.removeAttribute('data-theme');
    copy.querySelector('head').append(el('style', { textContent: `${css}\n.shell { display: block; }` }));
    const file = new Blob(['<!doctype html>\n' + copy.outerHTML], { type: 'text/html' });
    el('a', { href: URL.createObjectURL(file), download: location.pathname.split('/').slice(-2).join('-') }).click();
  });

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
      group(link(block, { className: 'tpart-h' }, 'Start here', el('b', {}, ...copyOf(block.querySelector('h3')))));
    } else if (block.matches('.partdiv')) {
      list = el('ol', { className: 'toc' });
      group(link(block, { className: 'tpart-h' }, text(block.querySelector('.pk')), el('b', {}, ...copyOf(block.querySelector('h2')))), list);
    } else if (block.matches('section')) {
      if (!list) group(list = el('ol', { className: 'toc' }));
      const cards = el('ol');
      for (const card of block.querySelectorAll('.rcard')) {
        const item = link(card, {}, el('span', {}, ...copyOf(card.querySelector('h3'))));
        if (card.matches('.copy') || card.querySelector('.copy')) item.append(el('span', { className: 'cdot', title: 'has notes to copy' }));
        cards.append(el('li', {}, item));
      }
      list.append(el('li', { className: 'sec' },
        link(block, {}, el('span', { className: 'pnum', textContent: text(block.querySelector('.part')) }), el('span', {}, ...copyOf(block.querySelector('h2')))), cards));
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
  document.body.prepend(button, el('div', { className: 'page-theme' }, themeSwitch())); // small screens hide the index, so the page gets its own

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
    a.addEventListener('click', () => { activate(a); toggle(false); });
  });

  // ---------- the notes before and after this one in its course ----------
  const [folder, file] = location.pathname.split('/').slice(-2);
  const catalog = el('script', { src: home.replace(/index\.html$/, 'catalog.js') });
  catalog.onload = () => {
    const notes = window.CATALOG?.courses.find((c) => c.id === folder)?.notes ?? [], at = notes.findIndex((n) => n.file === file);
    const tile = (note, word) => (note ? el('a', { className: 'tile', href: note.file }, el('span', { className: 'tn', textContent: word }), el('b', { textContent: note.title }), el('span', { textContent: note.covers })) : '');
    if (at >= 0 && notes.length > 1) main.append(el('nav', { className: 'fmt', ariaLabel: 'More of this course' }, tile(notes[at - 1], 'Before this'), tile(notes[at + 1], 'Next')));
  };
  document.head.append(catalog);

  // ---------- drawings, from their descriptions ----------
  const jump = () => location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  jump();
  const done = () => { document.documentElement.dataset.drawn = 'yes'; };
  const spots = [...main.querySelectorAll('[data-draw]')];
  if (!spots.length) done();
  else {
    const engine = el('script', { src: home.replace(/index\.html$/, 'assets/draw.js') });
    engine.onload = async () => {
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
    };
    document.head.append(engine);
  }

  // ---------- math: TeX between \( \) or \[ \], drawn by KaTeX (needs a connection) ----------
  if (/\\[([]/.test(main.textContent)) {
    const cdn = 'https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/';
    const load = (src) => new Promise((ok, no) => document.head.append(el('script', { src: cdn + src, onload: ok, onerror: no })));
    document.head.append(el('link', { rel: 'stylesheet', href: cdn + 'katex.min.css' }));
    const solid = (tex) => { // on a phone, a line of a long formula ends after = or + and not inside brackets or a product
      let depth = 0;
      return tex.replace(/\{[^{}]*\}|\\[a-zA-Z]+|\\.|[()[\]=+-]/g, (m) => {
        depth += /^[([]$/.test(m) - /^[)\]]$/.test(m);
        return m === '\\cdot' || m === '\\times' || (depth && /^[=+-]$/.test(m)) ? `${m}\\nobreak ` : m;
      });
    };
    load('katex.min.js')
      .then(() => load('contrib/auto-render.min.js'))
      .then(() => renderMathInElement(document.body, {
        delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
        throwOnError: false,
        preProcess: solid,
      }))
      .then(() => main.querySelectorAll('span > .katex').forEach((math) => {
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
      }))
      .catch(() => console.warn('KaTeX did not load, so formulas show as TeX.'));
  }
})();
