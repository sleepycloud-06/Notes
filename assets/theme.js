/* The look of every page: which style it wears, light or dark, and its language.
   To add a style, put its file in styles/ and add it here: its name, and the picture it wants from plates.js, if any.
   The first one is the default. */
const STYLES = {
  clear: ['Clear'],
  atlas: ['Atlas', 'map'],
  stars: ['Star chart', 'orbital'],
  cyanotype: ['Cyanotype', 'fern'],
  riso: ['Two inks', 'waves'],
  hills: ['Hills', 'hills'],
  plum: ['Plum', 'plum'],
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

  // ---------- the language: English stands in the scripts and in the notes. The Chinese only loads when it is chosen: zh.js for the
  // site itself, titles.js and bilingual.js for the notes ----------
  let lang = 'en';
  try { if (localStorage.getItem('notes-lang') === 'zh') lang = 'zh'; } catch { /* English */ }
  root.dataset.lang = lang;
  /** Words of the site in the chosen language. A {name} in them is filled in from `fill`. say(' ') is the space between two sentences, which Chinese does not have. */
  window.say = (words, fill) => { const said = window.CHINESE?.[words] ?? words; return fill ? said.replace(/\{(\w+)\}/g, (_, name) => fill[name]) : said; };
  /** A heading of a note. Those that all notes share, such as Check yourself, stand in zh.js with a # in front, the others in titles.js.
      The Chinese beside an English one, as in "Wave equation · 波动方程", shows only while the site is in Chinese. `aside` is what
      stands next to a heading, and may be nothing but Chinese. `page`: the note it stands in, whose own Chinese comes first. */
  window.sayTitle = (words, aside = false, page = '') => {
    if (window.CHINESE) return window.CHINESE[`# ${words}`] ?? window.bilingual?.heading(page, words) ?? window.TITLES?.[words] ?? words;
    const english = words.split(' · ').filter((part) => !/[\u3400-\u9fff]/.test(part)).join(' · ');
    return english || (aside ? '' : words);
  };
  /** How many of something: "1 question", "3 questions", "3 道题". */
  window.plural = (n, word) => (window.CHINESE ? say(`{n} ${word}`, { n }) : `${n} ${word}${n === 1 ? '' : 's'}`);

  // ---------- what is needed later: every script loads its files in this one way ----------
  const brought = new Map(), NUMBER = '?v=14'; // in December 2026 some browsers still had older scripts in their memory; it can stay as it is
  /** Loads scripts and stylesheets: files of the site, such as 'assets/search.js', or whole addresses. They come at the same time, and
      several scripts run in the order given. Each file loads only once, but one that failed can be asked for again. */
  window.bring = async (...files) => {
    const all = files.map((name) => {
      const url = name.startsWith('https:') ? name : new URL(`../${name}${NUMBER}`, file).href, sheet = /\.css\b/.test(url);
      if (!brought.has(url)) brought.set(url, new Promise((ok, no) => {
        const node = Object.assign(document.createElement(sheet ? 'link' : 'script'), sheet ? { rel: 'stylesheet', href: url } : { src: url, async: files.length === 1 }, { onload: ok, onerror: () => { node.remove(); brought.delete(url); no(new Error(name)); } });
        document.head.append(node);
      }));
      return brought.get(url);
    });
    const failed = (await Promise.allSettled(all)).find((x) => x.reason);
    if (failed) throw failed.reason;
  };

  // ---------- light and dark ----------
  const shade = () => {
    const dark = theme ? theme === 'dark' : system.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    document.querySelectorAll('.theme').forEach((button) => button.setAttribute('aria-checked', dark));
  };

  // ---------- styles: a stylesheet speaks only for the pages and pictures that wear its style, so those that were loaded stay ----------
  const beside = (name) => new URL(name, file).href;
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
  const plates = () => bring('assets/plates.js').then(() => window.plates);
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
  if (lang === 'zh') { root.lang = 'zh-CN'; for (const name of ['zh.js', '../titles.js', 'bilingual.js']) document.write(`<script src="${beside(name + NUMBER)}"><\/script>`); }

  const refresh = () => { recall(); shade(); fit(); wear(); };
  system.addEventListener('change', shade);
  addEventListener('storage', refresh); // changed in another tab
  addEventListener('pageshow', (e) => { // reached with the Back button, where browsers also refill menus with old values
    refresh();
    try { if (e.persisted && (localStorage.getItem('notes-lang') ?? 'en') !== lang) location.reload(); } catch { /* the language stays */ }
  });

  // ---------- controls: pages can place as many as they need, and all of them stay in step ----------
  /** An on/off switch for dark mode. */
  window.themeSwitch = () => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme';
    button.setAttribute('role', 'switch');
    button.setAttribute('aria-checked', root.dataset.theme === 'dark');
    button.append(say('Dark mode'), document.createElement('i'));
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
    box.setAttribute('aria-label', say('Style'));
    for (const [id, [name, picture]] of Object.entries(STYLES)) {
      const button = Object.assign(document.createElement('button'), { type: 'button', className: 'skin', onclick: () => pick(id) });
      const mini = Object.assign(document.createElement('span'), { className: 'skin-pic' }), words = Object.assign(document.createElement('span'), { className: 'skin-name', textContent: say(name) });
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
  /** A line with a few choices, one of which is on: [id, what it says, its name]. */
  const choices = (label, className, now, list, choose) => {
    const box = Object.assign(document.createElement('div'), { className });
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', label);
    box.append(label);
    for (const [id, words, name = words] of list) {
      const button = Object.assign(document.createElement('button'), { type: 'button', textContent: words, title: name, onclick: () => choose(id) });
      button.setAttribute('aria-label', name);
      button.setAttribute('aria-pressed', id === now);
      box.append(button);
    }
    return box;
  };
  /** Smaller or larger text in the notes. */
  window.textSize = () => {
    const sizes = [['small', 'A', say('Small')], ['', 'A', say('Normal')], ['large', 'A', say('Large')]];
    const box = choices(say('Text size'), 'sizes', size, sizes, (id) => { size = id; keep('notes-size', id); fit(); });
    box.querySelectorAll('button').forEach((button, i) => { button.dataset.size = sizes[i][0]; });
    return box;
  };
  /** English or Chinese. The page is built again in the other language; `before` lets it remember where the reader is. */
  window.languageSwitch = (before) => {
    const box = choices(say('Language'), 'languages', lang, [['en', 'English'], ['zh', '中文']], (id) => {
      if (id === lang) return;
      keep('notes-lang', id === 'en' ? null : id);
      before?.();
      location.reload();
    });
    box.querySelectorAll('button').forEach((button, i) => { button.lang = ['en', 'zh-CN'][i]; });
    return box;
  };

  // ---------- an icon for the tab and the home screen; reading without a connection (sw.js keeps what has been opened) ----------
  for (const [rel, name] of [['icon', 'icon.svg'], ['manifest', 'manifest.webmanifest']]) document.head.append(Object.assign(document.createElement('link'), { rel, href: new URL(`../${name}`, file) }));
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) addEventListener('load', () => navigator.serviceWorker.register(new URL('../sw.js', file)).catch(() => { /* the site works without it */ }));
})();
