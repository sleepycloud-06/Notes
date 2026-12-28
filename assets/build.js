/* From the text of a note to what stands on the page: cards, questions with answers, drawings, formulas.
   Notes use it for themselves; study.html uses it to show questions and key points of many notes together. */
window.noteBuild = (root) => {
  const { el, aria, button, inline, title: named, watch, hash, due } = window.reader;
  const text = (node) => node?.textContent.trim() ?? '';
  const gaps = (html) => html.replace(/ · /g, '<i class="gap"></i>'); // "Chem 220 · Chapter 3" is set with space instead of dots
  // ---------- the note's text becomes the page (AGENTS.md explains the format) ----------
  const large = (s) => s.replace(/\\\(/g, '\\(\\displaystyle '); // a formula on its own line has full-size fractions and integrals
  /* A red frame says by itself that its card is worth writing down. So a card called "In your notebook" shows no title: it is only there
     for the index, for screen readers and to be renamed. Words of its own beside it, such as "the five numbers to know by heart", become
     the title. The ones below say nothing more, and are left out. A number stays, because other cards refer to it. */
  const PLAIN = /^(in your notebook|review notes)$/i, SAID = /(^| · )(drawings first, then the why|what to write down by hand|the lecture in short|the steps|the record of this lab|the rules behind these questions)$/i;
  /** `said`: the Chinese of the note, by its English (see bilingual.js). What decides how the page is built is always the English.
      The Chinese of a word that all notes share, such as Example, may stand only in zh.js, with a # in front. */
  function compose(source, here, said) {
    const times = {}, tr = (s) => said?.get(s) ?? (said && window.CHINESE?.[`# ${s}`]) ?? s, put = (s) => inline(tr(s));
    const note = here.replace('/notebook-', '/'), book = note !== here; // a page of the notebook: each section is a sheet, with a question in the margin beside every card
    /** A heading the reader can rename. The rest of the page finds it by its original text. `shown` is what stands there instead. */
    const heading = (tag, className, src, key, shown = src) => {
      const n = (times[src] = (times[src] ?? 0) + 1); // "Common confusions" stands in every section: each one is renamed by itself
      return named(el(tag, { className }), key ?? `${tag === 'h2' ? note : here}|${src}${n > 1 ? `|${n}` : ''}`, shown, true, /^(kicker|sub|pk|sec-tag)$/.test(className) ? gaps : undefined); // a sheet has the title of its section in the note
    };
    const lines = source.split(/\r?\n/), make = (tag, className = '', html = '') => el(tag, { className, innerHTML: html });
    const cut = (s) => { const k = s.indexOf(' | '); return k < 0 ? [s, ''] : [s.slice(0, k).trim(), s.slice(k + 3).trim()]; };
    const page = [], info = {};
    const count = (tex) => source.split(new RegExp(`\\\\${tex}(?![a-z])`)).length;
    const greek = /\\[([]/.test(source) && (count('varphi') > count('phi') ? 'φ' : 'ϕ') + (count('varepsilon') > count('epsilon') ? 'ε' : 'ϵ'); // the forms this note writes in its formulas
    let i = lines.findIndex((l) => l.trim() === '---') + 1, sections = 0, cards = 0, questions = 0;
    for (; lines[i].trim() !== '---'; i++) { const m = /^(\w+):\s*(.+)$/.exec(lines[i]); if (m) info[m[1]] = m[2]; }
    page.push(el('header', { className: 'hero' }, heading('p', 'kicker', info.kicker ?? ''), heading('h1', '', info.title ?? '', `title:${note}`), heading('p', 'lead', info.lead ?? '')));
    const about = info.src ?? '';

    let section, shelf, card, kind, body, block, example, question, answer; // `body`: where the text of a card stands
    const place = (node) => {
      if (kind === 'copy' && !block) { block = make('div', 'rv wide'); card.lastChild.append(block); }
      const box = answer ?? question ?? example ?? block ?? body ?? section ?? page[0], before = box.lastElementChild;
      if (!book || !before) return box.append(node);
      // In the notebook a drawing stands beside all the lines before it, or else beside the first ones after it, if there is room.
      // A wide table needs the whole width, so only the lines below it go with the drawing.
      const drawing = node.matches('.fig'), text = [], words = (x) => x?.matches('ul, ol, p, dl, .copybox, .eq, .tablewrap');
      const width = (x) => +(x.matches('.tablewrap') ? x : x.querySelector('.tablewrap'))?.dataset.width || 0;
      if (drawing) for (let x = before; words(x) && !(text.length && width(x) > 560); x = width(x) > 560 ? null : x.previousElementSibling) text.unshift(x);
      else if (before.matches('.fig') && words(node)) text.push(node);
      if (!text.length) return box.append(node);
      const both = make('div', 'beside'), stack = text.length > 1 ? make('div', 'stack') : text[0], room = .85 * Math.max(...text.map(width));
      (drawing ? text[0] : before).replaceWith(both);
      if (text.length > 1) stack.append(...text);
      if (text.length > 1 && room > 300) stack.style.flexBasis = `${Math.round(room)}px`; // a table is not pressed together: the drawing then goes below
      both.append(stack, drawing ? node : before);
    };
    const special = /^(#{1,3} |=== |---$|\? |: |!\w|- |\d+\. |\||<|\S.* :: )/; // lines that end a paragraph
    const run = (test) => { const got = []; while (i < lines.length && test(lines[i])) got.push(lines[i++]); i--; return got; };

    const list = (rows, tag) => {
      const node = make(tag, answer || question ? '' : tag === 'ol' ? (block ? 'mini' : 'steps') : kind === 'traps' ? 'traps' : 'rules');
      const items = rows.reduce((got, row) => { if (got.length && !/^(\s*- |\d+\. )/.test(row)) got.push(`${got.pop()} ${row.trim()}`); else got.push(row); return got; }, []); // an item may go on in the next line
      for (const row of items) {
        if (/^\s+- /.test(row)) { // one level deeper
          const li = node.lastChild.querySelector('div') ?? node.lastChild;
          (li.querySelector('ul') ?? li.appendChild(make('ul'))).append(make('li', '', put(row.trim().slice(2))));
        } else {
          const html = put(row.replace(/^(- |\d+\. )/, ''));
          node.append(make('li', '', node.className === 'steps' ? `<div>${html}</div>` : html));
        }
      }
      return node;
    };
    const table = (rows) => {
      const cells = (row) => row.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => put(c.trim().replace(/\\\|/g, '|')));
      const [head, , ...body] = rows, n = cells(head).length;
      const group = (r) => `<tr><th colspan="${n}" scope="rowgroup">${put(r.replace(/^\|\s*# |\|\s*$/g, '').trim())}</th></tr>`;
      const html = body.map((r) => (/^\|\s*# /.test(r.trim()) ? group(r.trim()) : `<tr>${cells(r).map((c) => `<td>${c}</td>`).join('')}</tr>`)).join('');
      const chars = (html) => [...html.replace(/\\[()]|\\[a-z]+|[{}^]|<[^>]+>|&\w+;/gi, '')].reduce((sum, c) => sum + (c > '\u2e80' ? 2 : 1), 0);
      const node = make('div', `tablewrap ${n > 3 ? 'ttable' : 'dtable'}`, `<table><thead><tr>${cells(head).map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${html}</tbody></table>`);
      if (book) node.dataset.width = Math.round(cells(head).reduce((sum, _, k) => sum + 24 + 7.6 * Math.max(...[head, ...body].map((r) => (/^\|\s*# /.test(r.trim()) ? 0 : chars(cells(r)[k] ?? '')))), 0)); // about, in px
      return node;
    };
    const tableRows = () => run((l) => l.trim().startsWith('|'));
    const figure = (rows, drawn) => {
      const labels = rows.map((r) => (drawn ? /\s\/\/\s(.*)$/.exec(r)?.[1] : '')), grid = labels.some(Boolean);
      const node = make('figure', question ? 'qfig' : 'fig');
      const inner = question ? node : node.appendChild(make('div', grid ? 'figgrid' : 'rows'));
      rows.forEach((r, k) => {
        const cell = inner.appendChild(make('div', grid ? 'cell' : question ? 'row' : ''));
        const spot = cell.appendChild(make('div', 'draw', drawn ? '' : said ? window.bilingual.labels(r, tr) : r));
        if (!drawn && greek) spot.querySelectorAll('svg').forEach((svg) => { svg.dataset.greek = greek; });
        if (drawn) { const code = r.replace(/\s\/\/\s.*$/, ''); spot.dataset.draw = said ? window.bilingual.drawing(code, tr) : code; spot.style.cssText = 'max-width:100%;min-height:40px'; }
        if (labels[k]) cell.append(make('div', 'lab', put(labels[k])));
      });
      if (/^\s*!cap /.test(lines[i + 1] ?? '')) node.append(make('figcaption', '', put(lines[++i].trim().slice(5))));
      return node;
    };

    for (i++; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      const [, mark, rest = ''] = /^(#{1,3}|===|\?|:|!\w+)(?:\s+(.*))?$/.exec(line) ?? [];
      const [title, aside] = cut(rest);
      if (mark === '===') {
        page.push(el('div', { className: 'partdiv' }, heading('p', 'pk', title), heading('h2', '', aside)));
        section = card = body = undefined;
      } else if (mark === '#') {
        const parts = [el('div', { className: 'sechead' }, el('span', { className: 'part' }, String(++sections)), el('div', {}, heading('h2', '', title), aside ? heading('p', 'sub', aside) : '')), shelf = make('div', 'cards')];
        section = el('section', {}, ...(book ? [el('div', { className: 'sheet' }, ...parts)] : parts));
        section.id = `s${sections}`;
        page.push(section);
        cards = questions = 0;
        kind = card = body = block = example = question = answer = undefined;
      } else if (mark === '##') {
        kind = /^\[(copy|practice)\]/.exec(title)?.[1] ?? (/^(traps|don['’]t mix up|common (confusions|mistakes))/i.test(title) ? 'traps' : '');
        block = example = question = answer = undefined;
        const called = title.replace(/^\[\w+\]\s*/, ''), plain = kind === 'copy' && PLAIN.test(called);
        const [, number = '', words = ''] = plain ? /^([\d.]+(?= · |$))?(?: · )?(.*)$/.exec(aside.replace(SAID, '')) : [];
        const name = heading(section ? 'h3' : 'h2', plain && !words ? 'said' : '', called, undefined, words ? words[0].toUpperCase() + words.slice(1) : called);
        if (!section) { // before the first section: the box at the top
          const box = make('section', 'scope');
          box.append(body = card = el('div', { className: 'rulesbox' }, name));
          page.push(box);
          continue;
        }
        body = card = el('article', { className: kind === 'copy' ? 'rcard copy' : 'rcard' }, el('div', { className: 'rhead' }, name, aside ? heading('span', 'sec-tag', aside, undefined, plain ? number : aside) : ''));
        card.id = `s${sections}-c${++cards}`;
        shelf.append(card);
        if (book) card.append(body = make('div', 'lines'));
        if (kind === 'copy') card.append(make('div', 'rv-grid'));
        if (kind === 'practice') card.append(make('div', 'practice'));
      } else if (mark === '###' && kind === 'copy') {
        block = el('div', { className: / \(wide\)$/.test(title) ? 'rv wide' : 'rv' }, heading('h4', '', title.replace(/ \(wide\)$/, '')));
        card.lastChild.append(block);
      } else if (mark === '###') {
        const [, label = 'Example', name] = /^(?:([^:]+):\s+)?(.+)$/.exec(title);
        example = undefined;
        const zh = label.startsWith('讲解');
        const box = el('div', { className: zh ? 'ex zh' : 'ex' }, el('div', { className: 'ex-head' }, make('span', 'ex-n', inline(sayTitle(label))), heading('h3', '', name), aside ? make('span', 'ref', put(aside)) : ''));
        place(box);
        box.append(example = make('div', 'ex-body'));
        if (zh) {
          box.lang = 'zh-Hans';
          const shut = (on) => { box.classList.toggle('shut', on); fold.setAttribute('aria-expanded', !on); fold.textContent = on ? '展开' : '收起'; };
          const fold = button('', (e) => { e.stopPropagation(); shut(!box.classList.contains('shut')); }, 'fold');
          box.firstChild.append(fold);
          box.firstChild.addEventListener('click', () => !document.body.classList.contains('editing') && fold.click());
          shut(window.reader.folded());
          addEventListener('zh', (e) => shut(e.detail));
        }
      } else if (line === '---') {
        example = undefined;
      } else if (mark === '?') {
        answer = undefined;
        const q = make('div', 'q', `<span class="q-n">${sections}.${++questions}</span>`);
        q.append(question = make('div', 'q-body', `<div class="prose"><p>${put(title)}</p></div>`));
        question.dataset.source = aside;
        card.lastChild.append(q);
      } else if (mark === ':') {
        question.append(make('div', 'qfoot', `<button type="button" class="reveal"></button><span class="src-q">${put(question.dataset.source)}</span>`));
        question.append(answer = make('div', 'ans'));
        answer.hidden = true;
        lines[i--] = rest; // the rest of the line is read again, as the start of the answer
      } else if (mark === '!draw') place(figure(run((l) => /^\s*!draw /.test(l)).map((l) => l.trim().slice(6)), true));
      else if (line.startsWith('<svg')) place(figure([run((l) => l.trim() && !/^\s*!cap /.test(l)).join('\n')], false));
      else if (mark === '!sum') shelf.after(make('p', 'sum', put(rest))); // the last line of a sheet
      else if (mark === '!eq') place(make('p', 'eq', inline(large(tr(rest)))));
      else if (mark === '!copy' && rest) place(make('p', 'eq copy', inline(large(tr(rest)))));
      else if (mark === '!copy') { i++; const box = make('div', 'copybox copy'); box.append(table(tableRows())); place(box); }
      else if (line.startsWith('|')) place(table(tableRows()));
      else if (line.startsWith('- ')) place(list(run((l) => /^(\s*- |\s{2,}\S)/.test(l)), 'ul'));
      else if (/^\d+\. /.test(line)) place(list(run((l) => /^(\d+\. |\s{2,}\S)/.test(l)), 'ol'));
      else if (/^\S.*? :: /.test(line)) {
        const rows = run((l) => / :: /.test(l)).map((l) => { const k = l.indexOf(' :: '); return `<dt>${put(l.slice(0, k).trim())}</dt><dd>${put(l.slice(k + 4).trim())}</dd>`; });
        place(make('dl', '', rows.join('')));
      } else if (line.startsWith('<')) { const html = run((l) => l.trim()).join('\n'); place(make('div', '', said ? window.bilingual.labels(html, tr) : html)); }
      else {
        const start = i, words = run((l) => l.trim() && (i === start || !special.test(l.trim()))).map((l) => l.trim()).join(' ');
        place(make('p', example ? '' : 'prose', put(words)));
      }
    }
    if (info.sources) page.push(make('footer', '', `<p>${say('Sources:')}${say(' ')}${put(info.sources)}</p>`));
    return { page, about: tr(about), title: info.title ?? '' };
  }
  /** The page of a note in the language of the site. In Chinese it is built twice, because everything the reader adds is tied to the
      English words: every paragraph and every question of the Chinese page knows them from the English one. */
  async function pageOf(source, here) {
    const molecules = /^\s*!draw /m.test(source);
    if (molecules) bring('assets/draw.js').catch(() => {}); // asked for now, so it is there when the page stands
    if (/\\[([]/.test(source)) tex().catch(() => {});
    const said = await window.bilingual?.of(here), made = compose(source, here, said);
    if (molecules) made.page.forEach(sizes);
    if (!said) return made;
    const { BLOCKS, wordsOf } = window.reader, all = (page, what) => page.flatMap((n) => [...n.querySelectorAll(what)]), twin = compose(source, here).page;
    const [blocks, questions] = [BLOCKS, '.q'].map((what) => all(twin, what));
    all(made.page, BLOCKS).forEach((n, i) => { n.english = wordsOf(blocks[i]); });
    all(made.page, '.q').forEach((q, i) => Object.assign(q.dataset, { shown: text(q.querySelector('.prose')), asked: text(questions[i].querySelector('.prose')) }));
    return made;
  }
  // ---------- answers ----------
  const answers = (main, here) => {
    const asks = new Map(); // the questions of this note
    main.querySelectorAll('.q').forEach((q, n) => answerOf(q, n, here, asks));
    window.reader.follow(here, asks);
  };
  const answerOf = (q, n, here, asks) => {
    const reveal = q.querySelector('.reveal');
    const answer = q.querySelector('.ans');
    if (!reveal || !answer) return;
    q.dataset.page = here;
    answer.id ||= `answer-${here.replace(/\W/g, '')}-${n + 1}`;
    reveal.setAttribute('aria-controls', answer.id);
    const asked = q.dataset.asked ?? text(q.querySelector('.prose')), id = `q${hash(asked)}`;
    q.id ||= id;
    Object.assign(q.dataset, { try: id, asked, section: parseInt(text(q.querySelector('.q-n')), 10) || 0 });
    asks.set(id, { text: asked, section: +q.dataset.section });
    const rate = (ok) => button(ok ? say('I had it') : say('Not yet'), () => window.reader.rate(here, id, asked, ok, false, +q.dataset.section));
    const [had, missed] = [rate(1), rate(0)], row = aria(el('div', { className: 'rate', hidden: true }, el('span', {}, say('How did it go?')), missed, had), { role: 'group', label: say('How did it go?') });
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
      reveal.textContent = open ? say('Hide answer') : say('Show answer');
    };
    show(false);
    reveal.addEventListener('click', () => show(answer.hidden));
  };

  // ---------- drawings and formulas are finished in small steps, so that the page can be read and used meanwhile ----------
  const pause = () => new Promise((go) => { const { port1, port2 } = new MessageChannel(); port1.onmessage = go; port2.postMessage(0); }); // a timer would wait longer, above all in a tab at the back
  /** Does `work` for each of the nodes, beginning with `first` and what follows it. The first step is longer: it fills the screen. */
  const inSteps = async (nodes, work, first = null) => {
    const k = first ? nodes.findIndex((n) => n === first || first.contains(n) || first.compareDocumentPosition(n) & 4) : 0;
    let end = performance.now() + 50;
    for (const node of k > 0 ? [...nodes.slice(k), ...nodes.slice(0, k)] : nodes) {
      if (performance.now() > end) { await pause(); end = performance.now() + 12; }
      await work(node);
    }
  };

  // ---------- cards far from the screen are skipped at first (note.css) and have a guessed height ----------
  const laid = new WeakMap(), waiting = new Set();
  let near = null; // the cards of this moment; null when nothing is left to do
  const lay = (time) => {
    near.forEach((card) => card.classList.remove('near'));
    near = [];
    for (const card of waiting) {
      if (near.length && time.timeRemaining() < 8) break; // one at least
      waiting.delete(card);
      const wide = card.offsetWidth; // 0: it stands in another view, or a phone shows another section
      if (!wide || laid.get(card) === wide) continue;
      laid.set(card, wide);
      if (card.firstElementChild?.checkVisibility?.({ contentVisibilityAuto: true }) === false) { card.classList.add('near'); near.push(card); void card.offsetHeight; }
    }
    if (near.length || waiting.size) requestAnimationFrame(() => requestAnimationFrame(() => requestIdleCallback(lay))); else near = null; // two frames: `fits` below measures the formulas in the second
  };
  /** Lays the cards of a finished page out once, whenever the browser has nothing else to do. From then on the scrollbar and a printed page
      are exact, and scrolling has less to do. */
  const layAll = (node) => {
    if (!CSS.supports('overflow-anchor', 'auto') || !window.requestIdleCallback) return again(node); // Safari skips no cards
    const cards = [...node.querySelectorAll('.rcard')], next = cards.findIndex((card) => card.getBoundingClientRect().bottom > 0);
    for (const card of [...cards.splice(Math.max(0, next)), ...cards]) waiting.add(card); // first what comes next for the reader
    if (!near) { near = []; requestIdleCallback(lay); }
  };
  /** Safari measures the labels of a red card before their letters have arrived, and not again. So these lists are set up a second time, once. */
  const again = (node) => {
    const lists = [...node.querySelectorAll('.rv dl')].filter((dl) => !laid.has(dl)), show = (how) => lists.forEach((dl) => { dl.style.display = how; });
    lists.forEach((dl) => laid.set(dl, 0));
    if (lists.length) document.fonts.ready.then(() => { show('none'); void getComputedStyle(lists[0]).display; show(''); });
  };

  // ---------- drawings, from their descriptions ----------
  /** Draws what is not drawn yet. `spots` are the places, or a node that holds them. */
  async function draw(spots, first) {
    spots = [...(spots.querySelectorAll ? spots.querySelectorAll('[data-draw]') : spots)].filter((s) => !s.dataset.drawn);
    if (!spots.length) return;
    await bring('assets/draw.js');
    let figure = null, lines, before;
    await inSteps(spots, async (spot) => {
      if (spot.parentElement.parentElement !== figure) { figure = spot.parentElement.parentElement; lines = [...figure.querySelectorAll('[data-draw]')].map((s) => s.dataset.draw); before = []; }
      spot.dataset.drawn = 'yes';
      try { const { svg, placed } = await drawFigure(spot.dataset.draw, { lines, before }); spot.innerHTML = svg; sizes(spot); before = [...placed, ...before]; } catch (e) {
        spot.append(el('p', { className: 'copynote', textContent: say('This drawing did not work: {why}. ({code})', { why: e.message, code: spot.dataset.draw }) }));
      }
    }, first);
  }
  /** On a phone a wide drawing scrolls sideways instead of shrinking until its labels cannot be read. A note without molecules has larger
      labels: there it shrinks and stays whole. */
  const sizes = (node) => node.querySelectorAll(':is(.fig, .qfig) svg[width]').forEach((svg) => { svg.style.minWidth = `min(${Math.round(svg.getAttribute('width') * 0.84)}px, var(--fig, 0px))`; });

  // ---------- the labels in a drawing, in the letters of the formulas ----------
  // A drawing writes variables in italics and vectors in bold. In a note with formulas they get the same letters as there, and so do the
  // numbers and signs that belong to them. The words of a label stay as they are.
  const FUNCTION = /^(?:sin|cos|tan|cot|ln|log|exp|sinh|cosh|tanh|arctan)$/, ALONE = '∇∂∮∫∑√∝ℰ⋯≠⊥∥', RAISED = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺', LEVEL = '0123456789−+';
  const LEAN = { V: 0.22, Y: 0.22, '∮': 0.19, '∫': 0.19, F: 0.14, P: 0.14, T: 0.14, W: 0.14, M: 0.11, N: 0.11, U: 0.11, f: 0.11, J: 0.1, ℰ: 0.09, H: 0.08, I: 0.08, X: 0.08, C: 0.07, K: 0.07, Z: 0.07, E: 0.06, S: 0.06, B: 0.05 }; // how far a slanted letter reaches over the next one
  const relabel = (text, size, greek) => {
    const parts = [...text.childNodes];
    if (parts.some((n) => n.childElementCount || (n.nodeType === 1 && (n.hasAttribute('x') || n.hasAttribute('dx'))))) return;
    const chars = [], slanted = text.getAttribute('font-style') === 'italic' && text.textContent.length < 3; // every character: how it is written, how large, and how far below the line
    let low = 0;
    for (const n of parts) {
      const get = (name) => (n.nodeType === 1 && n.getAttribute(name)) || '', [, scale = '', percent] = /^([\d.]+)(%?)$/.exec(get('font-size')) ?? [], own = !scale ? 1 : percent ? scale / 100 : scale / size;
      low += parseFloat(get('dy') || 0) * (get('dy').endsWith('em') ? own * size : 1);
      const kind = get('font-style') === 'italic' || slanted ? 'i' : get('font-weight') === '700' ? 'b' : '';
      for (const word of n.textContent.match(/[A-Za-z]+|[^A-Za-z]/gu) ?? []) for (const c of word) chars.push({ c, kind, own, low, word });
    }
    // M: only a formula has it. m: belongs to a formula that stands next to it. w: a word, or its punctuation
    const code = chars.map(({ c, kind, own, word }) => (kind || ALONE.includes(c) ? (c === ' ' ? 's' : 'M') : c === ' ' ? 's' : '(),'.includes(c) ? c
      : own < 1 || FUNCTION.test(word) || /[\d.=+−±×·/|[\]<>≈≡≤≥≪≫½¼′°%→←↔∞⊙⊗\u0391-\u03f5⁰¹²³⁴-⁻]/.test(c) ? 'm' : 'w')).join('');
    const spans = [...code.matchAll(/(?:[Mm]|\((?:[Mms,]|\([Mms,]*\))*\))(?:s*(?:[Mm]|\((?:[Mms,]|\([Mms,]*\))*\)))*/g)].filter((m) => m[0].includes('M'));
    if (!spans.length) return;
    spans.forEach((m) => { for (let k = m.index; k < m.index + m[0].length; k++) chars[k].math = true; });
    const out = []; // { t, f: the font, own, low, dx }
    chars.forEach(({ c, kind, own, low: at, word, math: yes }, k) => {
      if (!yes) return out.push({ t: c, kind, own, low: at });
      if (c === ' ' && own < 1 && !(chars[k - 1]?.own < 1)) return; // a space that kept an exponent away from a slanted letter
      const em = 1.1 * size * (own < 1 ? 0.7 : 1), lean = kind !== 'b' && LEAN[c] && !(chars[k + 1]?.low > at) ? { then: LEAN[c] * em } : {};
      const put = (t, f, more = lean) => out.push({ t, f, own: em / size, low: at, ...more }), small = (t, f, up) => put(t, f, { own: (0.7 * em) / size, low: at - up * em });
      const up = RAISED.indexOf(c);
      if (up >= 0) small(LEVEL[up], 'r', 0.363);
      else if (c === '′') small(c, 'r', 0.363);
      else if (c === '½' || c === '¼') { small('1', 'r', 0.32); put('/', 'r'); small(c === '½' ? '2' : '4', 'r', -0.1); }
      else if (c === '≠') { put('=', 'r'); put('/', 'r', { dx: -0.639 * em, then: 0.139 * em }); }
      else if (c === 'ℰ') put('E', 'c');
      else if ('∮∫∑'.includes(c)) put(c, 's');
      else if (/[α-ωϕϵ]/.test(c)) put(/[φϕ]/.test(c) ? greek[0] : /[εϵ]/.test(c) ? greek[1] : c, 'i');
      else if (kind === 'b') put(c, 'b');
      else if (/[A-Za-z]/.test(c)) put(c, kind === 'i' || (own < 1 && word.length === 1) ? 'i' : 'r');
      else put(c === '·' ? '⋅' : c, 'r');
    });
    let last = 0, dx = 0, box, was = '';
    text.textContent = '';
    for (const { t, f, kind, own, low: at, dx: left = 0, then = 0 } of out) {
      const same = `${f ?? `-${kind}`} ${own.toFixed(3)} ${at.toFixed(2)}`;
      if (same !== was || left || dx) {
        box = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
        if (f) box.setAttribute('class', `f-${f}`); else if (kind) box.setAttribute(kind === 'i' ? 'font-style' : 'font-weight', kind === 'i' ? 'italic' : '700');
        if (own !== 1) box.setAttribute('font-size', +(own * size).toFixed(2));
        if (Math.abs(at - last) > 0.01) box.setAttribute('dy', +(at - last).toFixed(2));
        if (left + dx) box.setAttribute('dx', +(left + dx).toFixed(2));
        text.append(box);
      }
      box.textContent += t;
      [last, dx, was] = [at, then, left ? '' : same];
    }
  };
  const PLAINLY = 'svg[data-greek]:not([data-set])', relabelAll = (svg) => {
    svg.dataset.set = 'yes';
    svg.querySelectorAll('text').forEach((text) => relabel(text, parseFloat(text.closest('[font-size]')?.getAttribute('font-size') ?? 16), svg.dataset.greek));
  };

  // ---------- math: TeX between \( \) or \[ \], drawn by KaTeX (needs a connection) ----------
  const solid = (tex) => { // on a phone, a line of a long formula ends after = or + and not inside brackets or a product
    let depth = 0;
    return tex.replace(/\{[^{}]*\}|\\[a-zA-Z]+|\\.|[()[\]=+-]/g, (m) => {
      depth += /^[([]$/.test(m) - /^[)\]]$/.test(m);
      return m === '\\cdot' || m === '\\times' || (depth && /^[=+-]$/.test(m)) ? `${m}\\nobreak ` : m;
    });
  };
  const TEX = { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false, preProcess: solid };
  const settled = new WeakSet();
  const settle = (math) => {
    if (settled.has(math)) return;
    settled.add(math);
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
  /** Where a formula is wider than its column. In a notebook card the labels then go above their lines, as on a phone. A formula on a
      line of its own breaks after = or +, and its lines keep apart. */
  const wide = (node) => {
    const box = (x) => x.getBoundingClientRect();
    if (node.matches('dl')) return [...node.querySelectorAll('dd .katex')].some((x) => box(x).right > box(x.closest('dd')).right + 1);
    const parts = node.querySelectorAll('.katex-html > .katex-base');
    return parts.length > 1 && box(parts[parts.length - 1]).top > box(parts[0]).bottom - 2;
  };
  const FITS = '.rv dl:has(.katex), .katex-display';
  const fit = (nodes) => { nodes.forEach((node) => node.classList.remove('tight')); nodes.filter(wide).forEach((node) => node.classList.add('tight')); };
  const fits = new ResizeObserver((all) => requestAnimationFrame(() => fit(all.map((x) => x.target))));
  const tex = () => bring(...['katex.min.css', 'katex.min.js', 'contrib/auto-render.min.js'].map((name) => window.reader.KATEX + name));
  const typeset = (node, cards = true) => { // `cards`: also those inside
    const each = (what, work) => node.querySelectorAll(what).forEach((n) => (cards || !n.closest('.rcard')) && work(n));
    renderMathInElement(node, cards ? TEX : { ...TEX, ignoredClasses: ['rcard'] });
    each('span > .katex', settle);
    each(PLAINLY, relabelAll);
    each(FITS, (n) => fits.observe(n));
  };
  const formulas = (node) => /\\[([]/.test(node.textContent) || !!node.querySelector(PLAINLY);
  /** Draws the formulas in a node; in a whole page card by card, beginning with `first`. `after` is told what is done. What it returns can be waited for. */
  const math = async (node, after = () => {}, first) => {
    if (!formulas(node)) return;
    try { await tex(); } catch { return console.warn('KaTeX did not load, so formulas show as TeX.'); }
    const page = node === document.body, work = (n, all) => { typeset(n, all); after(n); };
    work(node, !page);
    if (page) await inSteps([...node.querySelectorAll('.rcard')].filter(formulas), (card) => work(card), first);
  };
  // ---------- the text of a whole note, from its page and its section files ----------
  const load = async (page) => {
    const base = `${root}courses/${page.split('/')[0]}/`, get = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(`${url} did not load`); return r.text(); };
    const [, parts = '', own = ''] = /<script type="text\/note"(?: data-parts="([^"]*)")?[^>]*>([\s\S]*?)<\/script>/.exec(await get(`${root}courses/${page}`)) ?? [];
    return [own, ...await Promise.all(parts.split(/\s+/).filter(Boolean).map((name) => get(base + name)))].join('\n');
  };
  /** A whole note, built but not shown: its key points and questions are taken from here. */
  const ready = new Map();
  const whole = (page, href) => {
    if (!ready.has(page)) {
      ready.set(page, load(page).then((text) => pageOf(text, page)).then((made) => {
        const box = el('div', {}, ...made.page);
        answers(box, page);
        box.querySelectorAll('a[href^="#"]').forEach((a) => { a.href = href + a.getAttribute('href'); });
        box.querySelectorAll('section, .rcard').forEach((n) => { n.dataset.spot = n.id; n.removeAttribute('id'); }); // the same ids stand in every note
        return box;
      }));
      ready.get(page).catch(() => ready.delete(page)); // the next click tries again
    }
    return ready.get(page);
  };
  return { pageOf, answers, draw, math, layAll, fit: (node) => fit([...node.querySelectorAll(FITS)]), load, whole };
};
