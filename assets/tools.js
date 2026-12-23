/* The tools of the homepage: a focus timer, a periodic table, molar masses and constants. shell.js loads this file when a tool
   is opened, and on any page while the timer is running. What the tools look up stands in data.js. */
window.tools = (() => {
  const { el, aria, button, inline, popup, close, toast, day } = window.reader;
  const { icon, root } = window.shell;
  document.head.append(el('link', { rel: 'stylesheet', href: `${root}assets/tools.css` }));

  // ---------- windows ----------
  /** A window with a title. The same one is opened again next time. */
  const windows = new Map();
  const show = (name, make) => {
    if (!windows.has(name)) {
      const box = aria(el('dialog', { className: 'kit' }), { label: name });
      box.append(el('div', { className: 'kit-head' }, el('h2', {}, name), button(say('Close'), () => box.close(), 'plain')), ...make(box));
      box.addEventListener('click', (e) => e.target === box && box.close()); // beside the window
      document.body.append(box);
      windows.set(name, box);
    }
    document.querySelectorAll('dialog.kit[open]').forEach((other) => other.close());
    windows.get(name).showModal();
    return windows.get(name);
  };
  let data;
  const lookup = () => (data ??= new Promise((ok, no) => document.head.append(el('script', { src: `${root}assets/data.js`, onload: ok, onerror: () => { data = null; no(new Error('data.js')); } }))));

  // ---------- focus timer: it goes on while the reader moves from page to page ----------
  const KEY = 'notes-timer';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
  const write = (state) => { try { state ? localStorage.setItem(KEY, JSON.stringify(state)) : localStorage.removeItem(KEY); } catch { /* then it lasts for this page */ } };
  const left = (s) => (s.ends ? s.ends - Date.now() : s.left);
  const clock = (ms) => { const t = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const face = el('span', { className: 'timer-time' }), kind = el('span', { className: 'timer-kind' });
  const hold = button(icon('pause'), () => { const s = read(); if (!s) return paint(); write(s.ends ? { ...s, ends: 0, left: left(s) } : { ...s, ends: Date.now() + s.left }); paint(); });
  const end = aria(button(icon('stop'), () => { const s = read(); write(null); if (s) credit(s, s.len * 60000 - left(s)); paint(); }), { label: say('Stop the timer') });
  end.title = say('Stop');
  const pill = aria(el('div', { className: 'timer', hidden: true }, icon('timer'), kind, face, hold, end), { role: 'group', label: say('Focus timer') });
  document.body.append(pill);
  let beat = 0, sound = null;
  const title = document.title;
  /** The minutes of focus of today, also when the timer was stopped early. */
  const TODAY = 'notes-focus';
  const focused = () => { try { const x = JSON.parse(localStorage.getItem(TODAY)); return x?.day === day() ? +x.minutes || 0 : 0; } catch { return 0; } };
  const credit = (s, ms) => {
    const minutes = Math.floor(ms / 60000);
    if (s.kind !== 'focus' || minutes < 1) return;
    try { localStorage.setItem(TODAY, JSON.stringify({ day: day(), minutes: focused() + minutes })); } catch { /* not counted */ }
  };
  const chime = () => {
    try {
      sound ??= new AudioContext();
      [660, 880].forEach((pitch, i) => {
        const tone = sound.createOscillator(), loud = sound.createGain(), at = sound.currentTime + i * .28;
        tone.frequency.value = pitch;
        loud.gain.setValueAtTime(.0001, at); loud.gain.exponentialRampToValueAtTime(.18, at + .03); loud.gain.exponentialRampToValueAtTime(.0001, at + .7);
        tone.connect(loud).connect(sound.destination);
        tone.start(at); tone.stop(at + .75);
      });
    } catch { /* the message is enough */ }
  };
  const begin = (minutes, what = 'focus') => { try { sound ??= new AudioContext(); sound.resume(); } catch { /* silent */ } write({ kind: what, len: minutes, ends: Date.now() + minutes * 60000 }); paint(); };
  function paint() {
    const s = read();
    pill.hidden = !s;
    clearInterval(beat);
    if (!s) { if (document.title.startsWith('⏱')) document.title = title; return; }
    beat = setInterval(tick, 1000);
    kind.textContent = s.kind === 'break' ? say('Break') : say('Focus');
    hold.replaceChildren(icon(s.ends ? 'pause' : 'play'));
    aria(hold, { label: s.ends ? say('Pause the timer') : say('Go on with the timer') }).title = s.ends ? say('Pause') : say('Go on');
    tick();
  }
  function tick() {
    const s = read();
    if (!s) return paint(); // stopped in another tab
    face.textContent = clock(left(s));
    if (!s.ends || left(s) > 0) return;
    write(null); // first, so that only one tab counts it
    credit(s, s.len * 60000);
    paint();
    chime();
    const again = () => begin(s.kind === 'break' ? 25 : s.len);
    if (s.kind === 'break') toast(say('The break is over.'), [[say('Focus for 25 minutes'), again]], true);
    else toast(say('{n} minutes of focus done.', { n: s.len }), [[say('Take a {n}-minute break', { n: s.len >= 45 ? 10 : 5 }), () => begin(s.len >= 45 ? 10 : 5, 'break')], [say('Go on'), again]], true);
  }
  addEventListener('storage', (e) => (e.key === KEY || e.key === null) && paint());
  paint();
  const timer = (near) => {
    if (read()) { pill.classList.remove('nudge'); void pill.offsetWidth; pill.classList.add('nudge'); hold.focus(); return; }
    const own = aria(el('input', { type: 'number', min: 1, max: 180, value: 40 }), { label: say('Minutes') }), go = (n) => { close(); begin(n); };
    popup(el('form', { className: 'timer-pick', onsubmit: (e) => { e.preventDefault(); go(Math.min(180, Math.max(1, Math.round(+own.value) || 25))); } }, el('b', {}, say('Focus for how long?')),
      el('div', { className: 'choices' }, ...[15, 25, 50].map((n) => button(say('{n} min', { n }), () => go(n)))),
      el('label', {}, say('Or'), ' ', own, ' ', say('minutes'), ' ', el('button', { type: 'submit', className: 'main' }, say('Start'))),
      el('p', {}, say('The timer stays with you when you open a note.'), focused() ? say(' ') + say('Today so far: {minutes} of focus.', { minutes: plural(focused(), 'minute') }) : '')), near, say('Focus timer'));
  };

  // ---------- periodic table ----------
  const COLORS = { // what the color of a square says: [label, unit, place in ELEMENTS]
    block: [say('Block'), '', 0], negativity: [say('Electronegativity'), '', 5], ionization: [say('Ionization energy'), 'kJ/mol', 6], radius: [say('Radius'), 'pm', 7],
  };
  /** Row and column. The 14 lanthanides and actinides stand below, so Lu and Lr are in group 3. */
  const spot = (z) => {
    if (z >= 57 && z <= 70) return [9, z - 57 + 3];
    if (z >= 89 && z <= 102) return [10, z - 89 + 3];
    const row = [2, 10, 18, 36, 54, 86, 118].findIndex((last) => z <= last) + 1, first = [1, 3, 11, 19, 37, 55, 87][row - 1], n = z - first + 1;
    if (row === 1) return [1, z === 1 ? 1 : 18];
    if (row < 4) return [row, n <= 2 ? n : n + 10];
    return [row, n <= 2 || row < 6 ? n : n - 14];
  };
  const block = (z) => { const [row, col] = spot(z); return row > 8 ? 'f' : z === 2 || col < 3 ? 's' : col > 12 ? 'p' : 'd'; };
  const shells = (s) => inline(s.replace(/([spdf])(\d+)/g, '$1^{$2}'));
  const table = async () => {
    await lookup();
    show(say('Periodic table'), () => {
      const all = window.ELEMENTS, grid = aria(el('div', { className: 'pt' }), { role: 'group', label: say('Elements. Use the arrow keys') }), about = aria(el('div', { className: 'pt-about' }), { live: 'polite' }), scale = el('p', { className: 'pt-scale' });
      const cells = all.map(([symbol, english, chinese], i) => {
        const [row, col] = spot(i + 1), name = window.CHINESE ? chinese : english, b = button('', () => pick(i), `pt-el ${block(i + 1)}`);
        b.append(el('span', { className: 'pt-z' }, i + 1), el('b', {}, symbol), el('span', { className: 'pt-v' }));
        Object.assign(b, { title: name, tabIndex: i ? -1 : 0 });
        b.style.gridArea = `${row} / ${col}`;
        return aria(b, { label: `${i + 1}, ${name}` });
      });
      const pick = (i) => {
        const [symbol, english, chinese, weight, shell, en, ie, r] = all[i], z = i + 1, [row, col] = spot(z);
        cells.forEach((c, k) => { c.setAttribute('aria-pressed', k === i); c.tabIndex = k === i ? 0 : -1; });
        const facts = [[say('Atomic weight'), weight], [say('Electrons'), el('span', { innerHTML: shells(shell) })], [say('Place'), row > 8 ? say('period {n}, f block', { n: row - 3 }) : say('period {n}, group {group}', { n: row, group: col })], [say('Electronegativity'), en ? en.toFixed(2) : say('not known')], [say('First ionization energy'), ie ? `${ie} kJ/mol` : say('not known')], [say('Covalent radius'), r ? `${r} pm` : say('not known')]];
        const names = [el('span', { lang: 'en' }, english), el('span', { lang: 'zh' }, chinese)], [first, second] = window.CHINESE ? names.reverse() : names;
        about.replaceChildren(el('div', { className: `pt-big ${block(z)}` }, el('span', {}, z), el('b', {}, symbol)), el('div', {}, el('h3', {}, first, el('small', {}, second)), el('dl', {}, ...facts.map(([k, v]) => el('div', {}, el('dt', {}, k), el('dd', {}, v))))));
      };
      const paint = (how) => {
        const [, unit, at] = COLORS[how], known = at ? all.map((x) => x[at]).filter(Boolean) : [], low = Math.min(...known), high = Math.max(...known);
        grid.dataset.color = how;
        views.forEach((b) => b.setAttribute('aria-pressed', b.dataset.color === how));
        cells.forEach((c, i) => {
          const x = all[i][at];
          c.style.setProperty('--much', at && x ? `${Math.round(6 + 62 * (x - low) / (high - low))}%` : '0%');
          c.querySelector('.pt-v').textContent = at ? (x && how === 'negativity' ? x.toFixed(2) : x || '–') : all[i][3].replace(/^(\d+\.\d\d)\d+$/, (s) => (+s).toFixed(2));
        });
        scale.replaceChildren(...(at ? [`${low}${unit && ` ${unit}`}`, el('i'), `${high}${unit && ` ${unit}`}`] : [...'spdf'].map((b) => el('span', { className: b }, say('{b} block', { b })))));
      };
      const views = Object.entries(COLORS).map(([how, [label]]) => { const b = button(label, () => paint(how)); b.dataset.color = how; return b; });
      grid.append(...cells);
      grid.addEventListener('keydown', (e) => {
        const move = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[e.key], from = cells.indexOf(document.activeElement);
        if (!move || from < 0) return;
        e.preventDefault();
        let [row, col] = spot(from + 1);
        for (let n = 0; n < 18; n++) { // over the gaps
          row += move[0]; col += move[1];
          const to = all.findIndex((_, i) => { const [r, c] = spot(i + 1); return r === row && c === col; });
          if (to >= 0) { cells[to].focus(); pick(to); return; }
        }
      });
      paint('block');
      pick(5);
      return [el('div', { className: 'pt-bar' }, aria(el('div', { className: 'views' }, ...views), { role: 'group', label: say('What the colors show') }), scale), el('div', { className: 'pt-scroll' }, grid), about];
    });
  };

  // ---------- molar mass ----------
  /** Counts the atoms of a formula such as CuSO4·5H2O or Ca(OH)2. Throws a sentence that says what is wrong. */
  const atoms = (text) => {
    const known = new Set(window.ELEMENTS.map((x) => x[0])), total = new Map();
    const s = text.replace(/[₀-₉]/g, (c) => c.charCodeAt(0) - 0x2080).replace(/[（［｛[{]/g, '(').replace(/[）］｝\]}]/g, ')').replace(/[·•∙*⋅]/g, '.').replace(/\s+/g, '');
    if (/[+−^-]/.test(s)) throw new Error(say('Leave out the charge. It does not change the mass.'));
    for (const piece of s.split('.').filter(Boolean)) {
      const [, times, rest] = /^(\d*)(.*)$/.exec(piece), stack = [new Map()];
      for (let i = 0; i < rest.length;) {
        const part = /^(?:([A-Z][a-z]?)(\d*)|(\()|\)(\d*))/.exec(rest.slice(i));
        if (!part) throw new Error(say('“{sign}” does not fit here. Write symbols with a capital letter, as in NaCl.', { sign: rest[i] }));
        let [whole, symbol, n, opens, after] = part;
        if (symbol) {
          if (!known.has(symbol)) throw new Error(say('There is no element “{symbol}”.', { symbol }));
          stack.at(-1).set(symbol, (stack.at(-1).get(symbol) ?? 0) + (n === '' ? 1 : +n));
        } else if (opens) stack.push(new Map());
        else {
          if (stack.length < 2) throw new Error(say('A bracket is closed that was never opened.'));
          const inner = stack.pop();
          for (const [k, v] of inner) stack.at(-1).set(k, (stack.at(-1).get(k) ?? 0) + v * (after === '' ? 1 : +after));
        }
        i += whole.length;
      }
      if (stack.length > 1) throw new Error(say('A bracket is still open.'));
      for (const [k, v] of stack[0]) total.set(k, (total.get(k) ?? 0) + v * (times === '' ? 1 : +times));
    }
    return total;
  };
  const weigh = (text) => {
    const parts = [...atoms(text)].map(([symbol, n]) => ({ symbol, n, w: parseFloat(window.ELEMENTS.find((x) => x[0] === symbol)[3].replace('[', '')) }));
    return { parts, mass: parts.reduce((sum, p) => sum + p.n * p.w, 0) };
  };
  const mass = async () => {
    await lookup();
    const box = show(say('Molar mass'), () => {
      const field = aria(el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, placeholder: say('Such as CuSO4·5H2O or Ca(OH)2') }), { label: say('Formula') });
      const out = aria(el('div', { className: 'mass-out' }), { live: 'polite' }), grams = el('input', { type: 'number', min: 0, step: 'any' }), moles = el('input', { type: 'number', min: 0, step: 'any' }), swap = el('div', { className: 'mass-swap', hidden: true }, el('label', {}, grams, ' g'), ' = ', el('label', {}, moles, ' mol'));
      let now = 0;
      const short = (x) => String(+x.toPrecision(5));
      const fromGrams = () => { moles.value = grams.value === '' ? '' : short(grams.value / now); }, fromMoles = () => { grams.value = moles.value === '' ? '' : short(moles.value * now); };
      grams.oninput = fromGrams;
      moles.oninput = fromMoles;
      field.oninput = () => {
        now = 0;
        const text = field.value.trim();
        if (!text) { swap.hidden = true; return out.replaceChildren(); }
        try {
          const { parts, mass: m } = weigh(text);
          if (!m) throw new Error(say('Write a formula.'));
          now = m;
          const pretty = text /* only letters, digits, brackets and dots came this far */.replace(/[*.•∙⋅]/g, '·').replace(/(?<=[A-Za-z)\]}])(\d+)/g, '<sub>$1</sub>');
          out.replaceChildren(el('p', { className: 'mass-is' }, el('span', { innerHTML: pretty }), el('b', {}, `${m.toFixed(3)} g/mol`)),
            el('table', {}, el('tbody', {}, ...parts.map((p) => { const share = 100 * p.n * p.w / m, bar = el('i'); bar.style.width = `${share}%`; return el('tr', {}, el('th', { scope: 'row' }, p.symbol), el('td', {}, `${p.n} × ${p.w}`), el('td', { className: 'mass-bar' }, bar), el('td', {}, `${share.toFixed(2)}%`)); }))));
          if (grams.value === '' && moles.value === '') grams.value = 1;
          fromGrams();
        } catch (e) { out.replaceChildren(el('p', { className: 'mass-no' }, e.message)); }
        swap.hidden = !now;
      };
      return [field, out, swap];
    });
    box.querySelector('input').select();
  };

  // ---------- constants ----------
  const number = (s) => { // five digits are enough to read, unless there are only six; a click copies all of them
    const x = +s, long = s.replace(/e.*|\D/g, '').replace(/^0+|0+$/g, '').length, digits = long > 6 ? 5 : Math.max(1, long);
    if (x >= 1e-3 && x < 1e6) return String(+x.toPrecision(Math.max(digits, Math.floor(Math.log10(x)) + 1)));
    const [a, b] = x.toExponential(digits - 1).split('e');
    return a === '1' ? `10^{${+b}}` : `${a} × 10^{${+b}}`;
  };
  const constants = async () => {
    await lookup();
    show(say('Constants'), () => [el('p', { className: 'kit-tip' }, say('Click a line to copy the exact number. CODATA 2022.')), el('div', { className: 'consts' }, ...window.CONSTANTS.map(([group, rows]) => el('section', {}, el('h3', {}, say(group)), ...rows.map(([name, symbol, value, unit]) => {
      const said = el('span', { className: 'copied' }), row = button('', async () => { try { await navigator.clipboard.writeText(value); said.textContent = say('Copied'); } catch { said.textContent = value; } setTimeout(() => { said.textContent = ''; }, 1600); }, 'const');
      row.append(el('span', { innerHTML: `${inline(say(name))}${symbol && ` <span class="const-s">${inline(symbol)}</span>`}` }), el('span', { className: 'const-v', innerHTML: `${inline(number(value))} ${inline(unit)}` }), said);
      return row;
    }))))]);
  };

  return { timer, table, mass, constants, weigh, lookup };
})();
