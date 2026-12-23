/* The look of every page: which style it wears, and light or dark.
   To add a style, put its file in styles/ and add it here. The first one is the default. */
const STYLES = {
  zhihu: '知乎',
  paper: 'Warm paper',
  qinghua: '青花 Porcelain',
  shuimo: '水墨 Ink wash',
  mei: '梅 Plum',
  graph: 'Graph paper',
};

/* Pages load this first in <head>, without defer, so they never flash in the wrong colors. Notes know nothing
   about styles: they only load this file. Choices are remembered in this browser. */
(() => {
  const root = document.documentElement;
  const file = document.currentScript.src;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const first = Object.keys(STYLES)[0];
  let theme = null; // 'dark', 'light', or null to follow the device
  let style = first;
  let size = ''; // of the text: 'small', 'large', or normal

  const recall = () => {
    try {
      theme = localStorage.getItem('notes-theme');
      style = localStorage.getItem('notes-style');
      size = localStorage.getItem('notes-size') ?? '';
    } catch { /* storage is blocked: choices last for this page only */ }
    if (!Object.keys(STYLES).includes(style)) style = first;
  };
  const keep = (key, value) => {
    try { value ? localStorage.setItem(key, value) : localStorage.removeItem(key); } catch { /* as above */ }
  };

  // ---------- light and dark ----------
  const shade = () => {
    const dark = theme ? theme === 'dark' : system.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    document.querySelectorAll('.theme').forEach((button) => button.setAttribute('aria-checked', dark));
  };

  // ---------- styles: one stylesheet at a time ----------
  const sheet = (id) => new URL(`styles/${id}.css`, file).href;
  const sheets = () => [...document.querySelectorAll('link.style-sheet')];
  const wear = () => {
    root.dataset.style = style;
    document.querySelectorAll('.skin').forEach((button) => button.setAttribute('aria-pressed', button.dataset.skin === style));
    const id = style;
    if (sheets().some((link) => link.href === sheet(id))) return;
    // the old style stays on until the new one has loaded
    const next = Object.assign(document.createElement('link'), { rel: 'stylesheet', className: 'style-sheet', href: sheet(id) });
    next.onload = () => {
      if (id !== style) return next.remove(); // another style was picked meanwhile
      worn = id;
      sheets().forEach((link) => link !== next && link.remove());
    };
    next.onerror = () => { next.remove(); if (id === style) pick(worn); };
    (sheets().pop() ?? document.currentScript ?? document.head.lastChild).after(next);
  };
  const pick = (id) => {
    style = id;
    keep('notes-style', id === first ? null : id);
    wear();
  };

  const fit = () => {
    root.dataset.size = size;
    document.querySelectorAll('.sizes button').forEach((button) => button.setAttribute('aria-pressed', button.dataset.size === size));
  };

  recall();
  let worn = style;
  shade();
  fit();
  document.write(`<link rel="stylesheet" class="style-sheet" href="${sheet(style)}">`); // written, not added, so the page waits for it
  wear();

  const refresh = () => { recall(); shade(); fit(); wear(); };
  system.addEventListener('change', shade);
  addEventListener('storage', refresh); // changed in another tab
  addEventListener('pageshow', refresh); // reached with the Back button, where browsers also refill menus with old values

  // ---------- controls: pages can place as many as they need, and all of them stay in step ----------
  /** An on/off switch for dark mode. */
  window.themeSwitch = () => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme';
    button.setAttribute('role', 'switch');
    button.setAttribute('aria-checked', root.dataset.theme === 'dark');
    button.append('Dark mode', document.createElement('i'));
    button.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      theme = next === (system.matches ? 'dark' : 'light') ? null : next;
      keep('notes-theme', theme);
      shade();
    });
    return button;
  };
  /** The styles as small pictures, painted with the colors in their files. */
  window.stylePicker = () => {
    const box = document.createElement('div');
    box.className = 'look';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Style');
    for (const [id, name] of Object.entries(STYLES)) {
      const button = Object.assign(document.createElement('button'), { type: 'button', className: 'skin', onclick: () => pick(id) });
      button.dataset.skin = id;
      button.setAttribute('aria-pressed', id === style);
      button.append(document.createElement('i'), name);
      box.append(button);
      fetch(sheet(id)).then((r) => r.text()).then((css) => {
        for (const color of ['page', 'bg', 'surface', 'move', 'copy']) button.style.setProperty(`--s-${color}`, new RegExp(`--${color}:\\s*([^;]+);`).exec(css)?.[1].replace('var(--bg)', 'var(--s-bg)') ?? '');
      }).catch(() => { /* the name is enough */ });
    }
    return box;
  };
  /** Smaller or larger text in the notes. */
  window.textSize = () => {
    const box = document.createElement('div');
    box.className = 'sizes';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Text size');
    box.append('Text size');
    for (const [id, name] of [['small', 'Small'], ['', 'Normal'], ['large', 'Large']]) {
      const button = Object.assign(document.createElement('button'), { type: 'button', textContent: 'A', title: name, onclick: () => { size = id; keep('notes-size', id); fit(); } });
      button.dataset.size = id;
      button.setAttribute('aria-label', name);
      button.setAttribute('aria-pressed', id === size);
      box.append(button);
    }
    return box;
  };

  // ---------- an icon for the tab and the home screen; reading without a connection (sw.js keeps what has been opened) ----------
  for (const [rel, name] of [['icon', 'icon.svg'], ['manifest', 'manifest.webmanifest']]) document.head.append(Object.assign(document.createElement('link'), { rel, href: new URL(`../${name}`, file) }));
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) addEventListener('load', () => navigator.serviceWorker.register(new URL('../sw.js', file)).catch(() => { /* the site works without it */ }));
})();
