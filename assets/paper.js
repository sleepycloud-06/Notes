/* The key points of a course on paper. study-page.js brings this file for study.html#print.
   A browser ends a printed page anywhere, also in the middle of a line or a drawing, unless a block has to stay whole. Safari keeps a
   block whole only where it stands in plain blocks, not in a grid, and it prints no CSS columns. So the pages are filled here. Each one
   is a block that stays whole; the text runs down its left column and then down the right one, and what is too wide goes across both.
   All is measured first, in a column that is not seen. The sizes and letters are in study.css, under .paper. */
window.notePaper = (build) => {
  const { el, aria, title } = window.reader;
  // The room on a page, in pixels: what Letter and A4 both have inside these margins. Older versions of Safari count 90 pixels to an inch
  // instead of 96, and its own header and footer take some more.
  const [WIDE, HIGH] = /Apple/.test(navigator.vendor) ? [672, 860] : [700, 944], SHEET = '@page { size: portrait; margin: 13mm 10mm 14mm; }';
  const COLUMN = (WIDE - 26) / 2, SMALL = 0.74; // the width of a column, and the size of a drawing against the screen: it shrinks like the letters
  const probe = aria(el('div', { className: 'paper probe' }), { hidden: true }), edges = (node) => node.getBoundingClientRect();
  probe.style.setProperty('--column', `${COLUMN}px`);

  /** The key points of a section as blocks, each with a title. A framed formula in the answer to a question is not one of them. */
  const points = (section) => {
    const blocks = [...section.querySelectorAll('.rcard')].flatMap((card) => {
      const own = card.matches('.copy'), head = card.querySelector('.rhead h3'), called = (tag) => title(el(tag), head.dataset.key, head.dataset.src, false);
      const found = [...card.querySelectorAll(own ? '.rv' : '.copy')].filter((n) => !n.closest('.q')).map((n) => n.cloneNode(true));
      if (found.length && !own) return [el('div', { className: 'rv' }, called('h4'), ...found)];
      if (found.length && !head.matches('.said:not([data-own])')) found[0].prepend(called('h3'));
      return found;
    });
    const { key, src } = section.querySelector('.sechead h2').dataset;
    if (!blocks.length) return blocks;
    blocks[0].classList.add('begins');
    blocks[0].prepend(el('h3', {}, el('b', {}, section.querySelector('.part').textContent), title(el('span'), key, src, false)));
    return blocks;
  };

  /** What a chapter puts on paper, drawn and ready to be measured. `box` is the whole note (see build.js). */
  const chapter = async (box) => {
    const blocks = [...box.querySelectorAll('section:not(.scope)')].flatMap(points), kids = blocks.flatMap((b) => [...b.children]);
    probe.classList.remove('across');
    probe.replaceChildren(el('div', {}, ...blocks));
    probe.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    await build.draw(probe);
    await build.math(probe);
    void probe.offsetHeight; // now the browser knows which fonts it needs
    await document.fonts.ready;
    const across = (n) => n.classList.add('across'), tables = kids.filter((n) => n.matches('.tablewrap, .copybox')).map((n) => [n, n.offsetHeight]);
    probe.querySelectorAll('svg[width]').forEach((svg) => {
      const width = svg.getAttribute('width') * SMALL;
      svg.style.cssText = `width: ${width.toFixed(1)}px`;
      if (width > COLUMN * 1.15) across(kids.find((n) => n.contains(svg)));
    });
    build.fit(probe);
    kids.forEach((n) => { if (n.scrollWidth > COLUMN + 3) across(n); });
    probe.classList.add('across');
    tables.forEach(([n, high]) => { if (n.offsetHeight * 2 < high) across(n); }); // a column would only make it long
    return blocks.map((b) => b.cloneNode(true)); // copies, because build.js goes on watching the size of the formulas it has drawn
  };

  /** Where a column can end: between two blocks, two lines of a list or two rows of a table, but not below a title. `again`: how high
      the head of the table is, which would have to stand above this row once more. */
  const stops = (col) => [...col.children].flatMap((block) => {
    const out = [];
    let below = false;
    for (const kid of block.children) {
      const rows = kid.matches('.tablewrap, .copybox') && kid.querySelector('tbody')?.rows, lines = [...(rows || (kid.matches('dl') ? kid.querySelectorAll('dt') : kid.matches('ol, ul') ? kid.children : [kid]))];
      lines.forEach((node, i) => {
        const [a, b] = [node, node.matches('dt') ? node.nextElementSibling : node].map(edges), whole = edges(kid);
        const top = rows && !i ? whole.top : Math.min(a.top, b.top), bottom = rows && i === lines.length - 1 ? whole.bottom : Math.max(a.bottom, b.bottom);
        if (below) out.at(-1).bottom = bottom; else out.push({ node: out.length ? node : block, inside: !!out.length, top, bottom, again: rows && i ? node.closest('table').tHead.offsetHeight : 0 });
        below = node.matches('h3, h4') || !!node.querySelector(':scope > th[colspan]');
      });
    }
    return out;
  });
  /** Everything from `node` on leaves the column. A numbered list counts on. A table keeps its columns, and its head stands there again. */
  const cut = (col, node) => {
    const list = node.parentElement, n = [...list.children].indexOf(node), head = node.matches('tr') && node.closest('table').tHead, range = document.createRange();
    if (head) {
      const cells = [...head.rows[0].cells], wide = cells.map((c) => edges(c).width);
      cells.forEach((c, i) => { c.style.cssText = `box-sizing: border-box; width: ${wide[i]}px`; });
      head.parentElement.style.tableLayout = 'fixed';
    }
    range.setStartBefore(node);
    range.setEndAfter(col.lastChild);
    const rest = el('div', {}, range.extractContents());
    if (list.matches('ol')) rest.querySelector('ol').start = list.start + n;
    if (head) rest.querySelector('table').prepend(head.cloneNode(true));
    return rest;
  };

  /** Fills `paper` with pages and says how many there are. `front` stands at the top of the first one, `name` at the top of the others.
      `chapters`: what each is called, and its blocks. The pages go into the document when all are full, because Safari would lay out all
      of them again after every step. So how much of a page is used is counted here, with the sizes of study.css. */
  const fill = (paper, name, front, chapters) => {
    const pages = [], heads = chapters.map((x) => el('h2', {}, x.name)), BETWEEN = 13, RUN = 24;
    probe.classList.add('across');
    probe.replaceChildren(front, ...heads);
    const tall = [front, ...heads].map((n) => edges(n).height);
    let body, now, used;
    const put = (node, high) => { body.append(node); used += high; pages.at(-1).style.setProperty('--used', `${Math.ceil(used)}px`); used += BETWEEN; };
    /** The next page. The title of a chapter does not stay behind alone. */
    const turn = () => {
      const n = pages.length + 1, last = body?.lastChild;
      pages.push(el('div', { className: 'leaf' }, n > 1 ? el('p', { className: 'run' }, el('span', {}, name), el('span', {}, now.name), el('b', {}, String(n))) : front, body = el('div')));
      used = n > 1 ? RUN : tall[0];
      if (heads.includes(last)) put(last, tall[heads.indexOf(last) + 1]);
    };
    const begun = () => body.childElementCount > (pages.length > 1 && heads.includes(body.firstChild) ? 1 : 0); // more than a title at the top
    /** Puts the blocks of `col` on the pages, in two columns or across both. */
    const flow = (col, wide) => {
      probe.classList.toggle('across', wide);
      while (col) {
        probe.replaceChildren(col);
        if (wide) build.fit(probe);
        const all = stops(col), last = all.length, space = HIGH - used, high = (a, b) => (b > a ? all[b - 1].bottom - all[a].top + all[a].again : 0);
        const most = (a) => { let b = a; while (b < last && high(a, b + 1) <= space) b++; return b; };
        /** A block that would be cut near its beginning goes on to the next column as a whole, and its last line never goes there alone. */
        const neat = (a, b) => {
          let k = b;
          while (k > a && all[k]?.inside) k--;
          if (k > a && high(k, b) < 110) return k;
          return all[b]?.inside && !all[b + 1]?.inside && b - 1 > Math.max(a, k) ? b - 1 : b;
        };
        let a = most(0), b = wide ? a : most(a);
        if (b < last && begun() && (!a || space < 90)) { turn(); continue; }
        a ||= 1; // higher than a page
        if (wide) b = a = neat(0, a);
        else if (b < last) { a = neat(0, a); b = neat(a, Math.max(a, most(a))); } else { // all of it fits: then both columns are about as high
          let least = Infinity;
          for (let k = 1; k <= last; k++) { const most = Math.max(high(0, k), high(k, last)), cost = most + (!all[k]?.inside ? 0 : all[k + 1]?.inside ? 36 : 90); if (most <= space && cost < least) [a, least] = [k, cost]; }
        }
        const rest = b < last ? cut(col, all[b].node) : null, right = a < b ? cut(col, all[a].node) : '';
        put(el('div', { className: wide ? 'one' : 'two' }, col, right), Math.max(high(0, a), high(a, b)));
        col = rest;
        if (col) turn();
      }
    };
    chapters.forEach((x, i) => {
      now = x;
      if (!body || HIGH - used < 170) turn();
      put(heads[i], tall[i + 1]);
      let col = null;
      for (const block of x.blocks.map((b) => b.cloneNode(true))) {
        const last = [...block.children].findLastIndex((k) => k.matches('.across'));
        if (last >= 0) {
          if (col) flow(col, false);
          flow(el('div', {}, el('div', { className: 'rv' }, ...[...block.children].slice(0, last + 1))), true);
          col = null;
        }
        if (block.childElementCount) (col ??= el('div')).append(block);
      }
      if (col) flow(col, false);
    });
    chapters.forEach((x, i) => { x.head = heads[i]; x.page = pages.indexOf(x.head.closest('.leaf')) + 1; });
    probe.replaceChildren();
    paper.style.setProperty('--wide', `${WIDE}px`);
    paper.style.setProperty('--high', `${HIGH}px`);
    paper.replaceChildren(el('style', { textContent: SHEET }), ...pages);
    return pages.length;
  };
  return { probe, chapter, fill };
};
