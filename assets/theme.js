/* The look of every page: which style it wears, and light or dark.
   To add a style, put its file in styles/ and add it here: its name, and the picture it wants from plates.js, if any.
   The first one is the default. */
const STYLES = {
  clear: ['Clear'],
  atlas: ['Atlas', 'map'],
  stars: ['Star chart', 'orbital'],
  cyanotype: ['Cyanotype', 'fern'],
  riso: ['Two inks', 'waves'],
  hills: ['青绿 Hills', 'hills'],
  plum: ['梅 Plum', 'plum'],
  dusk: ['Dusk', 'sea'],
  bauhaus: ['Bauhaus', 'molecule'],
  planner: ['Planner', 'stickers'],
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

  // ---------- styles: a stylesheet speaks only for the pages and pictures that wear its style, so those that were loaded stay ----------
  const beside = (name) => new URL(name + new URL(file).search, file).href; // with the version of this file, if it has one
  const sheet = (id) => beside(`styles/${id}.css`);
  const loaded = new Map();
  const load = (id) => {
    if (!loaded.has(id)) loaded.set(id, new Promise((ok, no) => {
      const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', className: 'style-sheet', href: sheet(id), onload: ok, onerror: () => { link.remove(); loaded.delete(id); no(new Error(link.href)); } });
      [...document.querySelectorAll('link.style-sheet')].pop().after(link);
    }));
    return loaded.get(id);
  };
  const put = () => {
    root.dataset.style = style;
    if (STYLES[style][1]) root.dataset.plate = STYLES[style][1]; else delete root.dataset.plate;
  };
  const wear = () => {
    const id = style;
    document.querySelectorAll('.skin').forEach((button) => button.setAttribute('aria-pressed', button.dataset.style === id));
    if (root.dataset.style === id) return;
    // the old style stays on until the new one has loaded
    load(id).then(() => { if (id === style) { worn = id; put(); document.querySelectorAll('.plate').forEach(paint); } }, () => { if (id === style) pick(worn); });
  };
  const pick = (id) => {
    style = id;
    keep('notes-style', id === first ? null : id);
    wear();
  };

  // ---------- pictures ----------
  let drawing;
  const plates = () => (drawing ??= new Promise((ok, no) => document.head.append(Object.assign(document.createElement('script'), { src: beside('plates.js'), onload: () => ok(window.plates), onerror: () => { drawing = null; no(new Error('plates.js')); } }))));
  const paint = (node) => {
    const name = root.dataset.plate ?? '', now = `${name} ${node.dataset.course}`;
    if (node.dataset.now === now || !node.offsetParent) return; // what is hidden waits until it shows
    node.dataset.now = now;
    if (!name) return node.replaceChildren();
    plates().then(({ draw }) => { if (node.dataset.now === now) node.innerHTML = draw(name, node.dataset.course, { across: node.clientWidth, down: node.clientHeight, free: !node.nextElementSibling || node.clientHeight < node.parentElement.clientHeight }); }).catch(() => { node.dataset.now = ''; /* the page works without it */ });
  };
  const shows = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && paint(e.target)));
  /** A place for the picture of a style. Every course has its own version of it. */
  window.plate = (course = '') => {
    const node = Object.assign(document.createElement('div'), { className: 'plate' });
    node.show = (id) => { node.dataset.course = id; paint(node); };
    node.show(course);
    shows.observe(node);
    return node;
  };

  const fit = () => {
    root.dataset.size = size;
    document.querySelectorAll('.sizes button').forEach((button) => button.setAttribute('aria-pressed', button.dataset.size === size));
  };

  recall();
  let worn = style;
  shade();
  fit();
  put();
  document.write(`<link rel="stylesheet" class="style-sheet" href="${sheet(style)}">`); // written, not added, so the page waits for it
  loaded.set(style, Promise.resolve());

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
  /** The styles as small pictures. Each one wears its own style, so it looks the way the page will. */
  const minis = {};
  let turn = Promise.resolve();
  window.stylePicker = () => {
    const box = document.createElement('div');
    box.className = 'look';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Style');
    for (const [id, [name, picture]] of Object.entries(STYLES)) {
      const button = Object.assign(document.createElement('button'), { type: 'button', className: 'skin', onclick: () => pick(id) });
      const mini = Object.assign(document.createElement('span'), { className: 'skin-pic' }), words = Object.assign(document.createElement('span'), { className: 'skin-name', textContent: name });
      button.dataset.style = id;
      button.setAttribute('aria-pressed', id === style);
      button.append(mini, words);
      box.append(button);
      turn = Promise.allSettled([turn, load(id)]).then(async () => { // one after the other, so the window opens at once
        button.classList.add('ready');
        if (picture) mini.innerHTML = minis[id] ??= (await plates()).draw(picture, '', { small: true });
        await new Promise(requestAnimationFrame);
      }).catch(() => { /* the name is enough */ });
    }
    return box;
  };
  /** The files of all styles, for the copies that are kept for reading offline. */
  window.styleFiles = () => ({ all: [...Object.keys(STYLES).map(sheet), beside('plates.js')], worn: sheet(style) });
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
