/* From the text of a note to what stands on the page: cards, questions with answers, drawings, formulas.
   Notes use it for themselves; study.html uses it to show questions and key points of many notes together. */
window.noteBuild = (root) => {
  const { el, aria, button, inline, title: named, watch, hash, due } = window.reader;
  const text = (node) => node?.textContent.trim() ?? '';
  const gaps = (html) => html.replace(/ · /g, '<i class="gap"></i>'); // "Chem 220 · Chapter 3" is set with space instead of dots
  // ---------- the note's text becomes the page (AGENTS.md explains the format) ----------
  const large = (s) => s.replace(/\\\(/g, '\\(\\displaystyle '); // a formula on its own line has full-size fractions and integrals
  function compose(source, here) {
    const times = {};
    /** A heading the reader can rename. The rest of the page finds it by its original text. */
    const heading = (tag, className, src, key) => {
      const n = (times[src] = (times[src] ?? 0) + 1); // "Common confusions" stands in every section: each one is renamed by itself
      return named(el(tag, { className }), key ?? `${here}|${src}${n > 1 ? `|${n}` : ''}`, src, true, /^(kicker|sub|pk|sec-tag)$/.test(className) ? gaps : undefined);
    };
    const lines = source.split(/\r?\n/), make = (tag, className = '', html = '') => el(tag, { className, innerHTML: html });
    const cut = (s) => { const k = s.indexOf(' | '); return k < 0 ? [s, ''] : [s.slice(0, k).trim(), s.slice(k + 3).trim()]; };
    const page = [], info = {};
    let i = lines.findIndex((l) => l.trim() === '---') + 1, sections = 0, cards = 0, questions = 0;
    for (; lines[i].trim() !== '---'; i++) { const m = /^(\w+):\s*(.+)$/.exec(lines[i]); if (m) info[m[1]] = m[2]; }
    page.push(el('header', { className: 'hero' }, heading('p', 'kicker', info.kicker ?? ''), heading('h1', '', info.title ?? '', `title:${here}`), heading('p', 'lead', info.lead ?? '')));
    const about = info.src ?? '';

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
        const name = heading(section ? 'h3' : 'h2', '', title.replace(/^\[\w+\]\s*/, ''));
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
        const zh = label.startsWith('讲解');
        const box = el('div', { className: zh ? 'ex zh' : 'ex' }, el('div', { className: 'ex-head' }, make('span', 'ex-n', inline(label)), heading('h3', '', name), note ? make('span', 'ref', inline(note)) : ''));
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
    return { page, about, title: info.title ?? '' };
  }
  // ---------- answers ----------
  const answers = (main, here) => main.querySelectorAll('.q').forEach((q, n) => {
    const reveal = q.querySelector('.reveal');
    const answer = q.querySelector('.ans');
    if (!reveal || !answer) return;
    q.dataset.page = here;
    answer.id ||= `answer-${here.replace(/\W/g, '')}-${n + 1}`;
    reveal.setAttribute('aria-controls', answer.id);
    const asked = text(q.querySelector('.prose')), id = `q${hash(asked)}`;
    q.id ||= id;
    Object.assign(q.dataset, { try: id, asked, section: parseInt(text(q.querySelector('.q-n')), 10) || 0 });
    const rate = (ok) => button(ok ? 'I had it' : 'Not yet', () => window.reader.rate(here, id, asked, ok, false, +q.dataset.section));
    const [had, missed] = [rate(1), rate(0)], row = aria(el('div', { className: 'rate', hidden: true }, el('span', {}, 'How did it go?'), missed, had), { role: 'group', label: 'How did it go?' });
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

  // ---------- drawings, from their descriptions ----------
  let drawer;
  /** Draws what is not drawn yet. `spots` are the places, or a node that holds them. */
  async function draw(spots) {
    spots = [...(spots.querySelectorAll ? spots.querySelectorAll('[data-draw]') : spots)].filter((s) => !s.dataset.drawn);
    if (!spots.length) return;
    await (drawer ??= new Promise((ok, no) => document.head.append(Object.assign(document.createElement('script'), { src: `${root}assets/draw.js`, onload: ok, onerror: no }))));
    let count = 0;
    for (const spot of spots) {
      spot.dataset.drawn = 'yes';
      try { spot.innerHTML = await drawFigure(spot.dataset.draw); } catch (e) {
        spot.append(el('p', { className: 'copynote', textContent: `This drawing did not work: ${e.message}. (${spot.dataset.draw})` }));
      }
      if (++count % 8 === 0) await new Promise((next) => setTimeout(next)); // let the page breathe
    }
    drawFigure.save();
    sizes(document);
  }
  /** On a phone a wide drawing scrolls sideways instead of shrinking until its labels cannot be read. */
  const sizes = (node) => node.querySelectorAll('.fig svg[width], .qfig svg[width]').forEach((svg) => { svg.style.minWidth = `min(${Math.round(svg.getAttribute('width') * 0.84)}px, var(--fig, 0px))`; });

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
  const math = (node, after = () => {}) => {
    if (!/\\[([]/.test(node.textContent)) return;
    const cdn = window.reader.KATEX;
    const load = (src) => new Promise((ok, no) => document.head.append(el('script', { src: cdn + src, onload: ok, onerror: no })));
    if (!katex) {
      document.head.append(el('link', { rel: 'stylesheet', href: cdn + 'katex.min.css' }));
      katex = load('katex.min.js').then(() => load('contrib/auto-render.min.js'));
    }
    katex.then(() => { renderMathInElement(node, TEX); node.querySelectorAll('span > .katex').forEach(settle); after(); })
      .catch(() => console.warn('KaTeX did not load, so formulas show as TeX.'));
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
      ready.set(page, load(page).then((text) => {
        const box = el('div', {}, ...compose(text, page).page);
        answers(box, page);
        box.querySelectorAll('a[href^="#"]').forEach((a) => { a.href = href + a.getAttribute('href'); });
        box.querySelectorAll('section, .rcard').forEach((n) => { n.dataset.spot = n.id; n.removeAttribute('id'); }); // the same ids stand in every note
        return box;
      }));
      ready.get(page).catch(() => ready.delete(page)); // the next click tries again
    }
    return ready.get(page);
  };
  return { compose, answers, draw, sizes, math, load, whole };
};
