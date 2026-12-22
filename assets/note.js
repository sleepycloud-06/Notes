/* What every note does: contents list, toolbar, answer buttons, math.
   Notes load this file and add no scripts of their own. */
(() => {
  const home = new URL('../index.html', document.currentScript.src).href;
  const main = document.querySelector('main');
  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };

  // ---------- answers ----------
  const reveals = [...main.querySelectorAll('.reveal')];
  const show = (button, open) => {
    button.closest('.q').querySelector('.ans').hidden = !open;
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? 'Hide answer' : 'Show answer';
  };
  for (const button of reveals) {
    show(button, false);
    button.addEventListener('click', () => show(button, button.getAttribute('aria-expanded') !== 'true'));
  }

  // ---------- toolbar under the title ----------
  const bar = el('div', { className: 'fmt' }, el('a', { href: home, textContent: 'All notes' }));
  if (reveals.length) {
    const all = el('button', { type: 'button', textContent: 'Show all answers' });
    all.setAttribute('aria-pressed', 'false');
    all.addEventListener('click', () => {
      const open = all.getAttribute('aria-pressed') !== 'true';
      reveals.forEach((button) => show(button, open));
      all.setAttribute('aria-pressed', open);
      all.textContent = open ? 'Hide all answers' : 'Show all answers';
    });
    bar.append(all);
  }
  bar.append(el('button', { type: 'button', textContent: 'Print', onclick: () => print() }));
  main.querySelector('.hero')?.append(bar);

  // ---------- contents list, from the parts and numbered sections ----------
  const toc = el('nav', { className: 'sidebar', id: 'contents' });
  toc.setAttribute('aria-label', 'Contents');
  const links = new Map();
  for (const block of main.children) {
    if (block.matches('.partdiv')) {
      toc.append(el('b', { textContent: block.querySelector('h2').textContent }));
    } else if (block.matches('section[id]')) {
      const link = el('a', { href: '#' + block.id },
        el('span', { textContent: block.querySelector('.part')?.textContent ?? '' }),
        el('span', { textContent: block.querySelector('h2').textContent }));
      links.set(block, link);
      toc.append(link);
    }
  }
  if (links.size > 1) {
    const button = el('button', { type: 'button', className: 'idxbtn', textContent: 'Contents' });
    const toggle = (open) => {
      toc.classList.toggle('open', open);
      button.setAttribute('aria-expanded', open);
      button.textContent = open ? 'Close' : 'Contents';
    };
    toggle(false);
    button.setAttribute('aria-controls', 'contents');
    button.addEventListener('click', () => toggle(!toc.classList.contains('open')));
    toc.addEventListener('click', (e) => e.target.closest('a') && toggle(false));
    main.addEventListener('click', () => toggle(false));
    addEventListener('keydown', (e) => e.key === 'Escape' && toggle(false));
    document.body.prepend(toc, button);

    const seen = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        links.forEach((link) => link.removeAttribute('aria-current'));
        links.get(target).setAttribute('aria-current', 'true');
      }
    }, { rootMargin: '-10% 0px -80% 0px' });
    links.forEach((_, section) => seen.observe(section));
  }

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
