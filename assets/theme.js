/* The look of every page: which style it wears, and light or dark.
   To add a style, put its file in styles/ and add it here. The first one is the default. */
const STYLES = {
  zhihu: '知乎',
  paper: 'Warm paper',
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

  const recall = () => {
    try {
      theme = localStorage.getItem('notes-theme');
      style = localStorage.getItem('notes-style');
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
    document.querySelectorAll('.look select').forEach((select) => { select.value = style; });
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

  recall();
  let worn = style;
  shade();
  document.write(`<link rel="stylesheet" class="style-sheet" href="${sheet(style)}">`); // written, not added, so the page waits for it
  wear();

  const refresh = () => { recall(); shade(); wear(); };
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
  /** A menu of the styles (nothing, while there is only one). */
  window.stylePicker = () => {
    if (Object.keys(STYLES).length < 2) return '';
    const label = document.createElement('label');
    label.className = 'look';
    const select = Object.assign(document.createElement('select'), { autocomplete: 'off' });
    for (const [id, name] of Object.entries(STYLES)) select.append(new Option(name, id, false, id === style));
    select.addEventListener('change', () => pick(select.value));
    label.append('Style', select);
    return label;
  };
})();
