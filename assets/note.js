/* What every note does: the index, the part tiles, the copy legend, answer buttons, math.
   The style menu and dark mode switch come from theme.js. Notes load both files and add no scripts of their own. */
(() => {
  const home = new URL('../index.html', document.currentScript.src).href;
  const main = document.querySelector('main');
  const hero = main.querySelector('.hero');
  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };
  const copyOf = (node) => (node ? [...node.cloneNode(true).childNodes] : []);
  const text = (node) => node?.textContent.trim() ?? '';
  const { themeSwitch = () => '', stylePicker = () => '' } = window;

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
  if (main.querySelector('svg [class^="bond-"]') && main.querySelector('svg [stroke="var(--arrow)"]')) {
    const key = (color, label) => {
      const mark = el('span', { className: 'sw' });
      mark.style.setProperty('--c', `var(--${color})`);
      return el('span', {}, mark, label);
    };
    hero.append(el('div', { className: 'keyrow' },
      key('arrow', 'curved arrows (electron pairs)'), key('move', 'structure and labels'), key('copy', 'copy into your notes')));
  }
  if (main.querySelector('.copy')) {
    hero.append(el('p', { className: 'copynote' }, el('i', { textContent: '抄 Copy into notes' }),
      ' Everything in a vermilion frame is what to write down. Each section has a ', el('b', { textContent: 'Review notes' }),
      ' card that puts the key drawings next to notes on what they mean and why; formula boxes and key tables are framed the same way, like the 朱批 vermilion annotations that marked what mattered on old documents. The vermilion squares in the index show where they are.'));
  }

  // ---------- index ----------
  const kicker = text(hero.querySelector('.kicker')).split(' · ');
  const title = text(hero.querySelector('h1'));
  const nav = el('nav');
  const side = el('aside', { className: 'sidebar', id: 'sidebar' },
    el('div', { className: 'side-head' },
      el('span', { className: 'seal', textContent: document.documentElement.dataset.seal || '学' }),
      el('div', {}, el('b', { textContent: title }), el('span', { textContent: kicker.filter((k) => k.toLowerCase() !== title.toLowerCase()).join(' · ') }))),
    el('div', { className: 'side-tools' }, el('a', { href: home, textContent: 'All courses' }), stylePicker(), themeSwitch()),
    el('div', { className: 'side-key' }, el('b', { textContent: 'Vermilion square' }), ' = this card has notes to copy.'), nav);
  side.setAttribute('aria-label', 'Index');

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

  // ---------- math: TeX between \( \) or \[ \], drawn by KaTeX (needs a connection) ----------
  if (/\\[([]/.test(main.textContent)) {
    const cdn = 'https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/';
    const load = (src) => new Promise((done, fail) => document.head.append(el('script', { src: cdn + src, onload: done, onerror: fail })));
    document.head.append(el('link', { rel: 'stylesheet', href: cdn + 'katex.min.css' }));
    load('katex.min.js')
      .then(() => load('contrib/auto-render.min.js'))
      .then(() => renderMathInElement(document.body, {
        delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
        throwOnError: false,
      }))
      .catch(() => console.warn('KaTeX did not load, so formulas show as TeX.'));
  }
})();
