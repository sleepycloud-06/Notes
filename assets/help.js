/* The intro of the study base, under Help in the settings: what it is, how to study a chapter with it, and what is where. reader.js
   loads this file when it is opened. When something it speaks of changes on the site, change the words here (and in zh.js) as well. */
window.notesHelp = (() => {
  const { el, aria, button, picture, cover, gear } = window.reader;
  const { icon, root, search } = window.shell;

  // ---------- a page of a note in small, cut into four pieces: each stands beside the step it belongs to ----------
  const piece = (name, ...inside) => aria(el('div', { className: `piece ${name}` }, ...inside), { hidden: true });
  const lines = (...widths) => widths.map((w) => { const line = el('i'); line.style.width = `${w}%`; return line; });
  /** A wave of light. From crest to crest it is one wavelength. */
  const L = 48, wave = Array.from({ length: 95 }, (_, i) => `${i * 2} ${(31 - 11 * Math.sin((i * 4 * Math.PI) / L)).toFixed(1)}`).join('L');
  const light = `<svg viewBox="0 0 190 44"><path d="M${wave}" stroke="var(--move)" stroke-width="2"/><path d="M${L / 4} 10h${L}M${L / 4} 6v8M${L * 1.25} 6v8" stroke="var(--ink)"/><text x="${L * 1.25 + 8}" y="14">λ</text></svg>`;
  const squares = (n, all) => el('span', { className: 'ticks' }, ...Array.from({ length: all }, (_, i) => el('i', { className: i < n ? 'on' : '' })));
  /** Across the top goes the picture of the style, if it has one, as in a real note. */
  const sky = () => { const course = document.documentElement.dataset.book || window.CATALOG?.courses[0]?.id; return cover(el('div', { className: 'art' }, window.plate?.(course) ?? ''), course); };
  const PIECES = [
    () => piece('reading', sky(), el('b'), ...lines(100, 62), el('div', { innerHTML: light })),
    () => piece('copying', el('div', { className: 'leaf', innerHTML: '<b><i>E</i>(<i>λ</i>) = ?</b><span><i>E</i> = <i>hν</i></span><span><i>c</i> = <i>λν</i></span>' })),
    () => piece('asking', el('p', { innerHTML: '<i>λ</i> = 500 nm, <i>E</i> = ?' }), el('p', { className: 'answer', innerHTML: '3.97 × 10<sup>−19</sup> J' }), el('p', {}, el('span', { className: 'key-off' }, say('Not yet')), el('span', { className: 'key-on' }, say('I had it')))),
    () => piece('finishing', el('span', { className: 'key-on' }, say('Section done')), squares(4, 6)),
  ];

  // ---------- the words ----------
  const STAR = '<path d="M12 3.5l2.6 5.6 6 .8-4.4 4.1 1.1 6L12 17l-5.3 3 1.1-6L3.4 9.9l6-.8z"/>', DEVICES = '<path d="M12.5 17H3.5V5.5h15V8M2 20h10.5M15 11h6v9.5h-6z"/>';
  const steps = () => [
    [say('Read one section'), say('Take a pen and work through the examples on paper as you go.')],
    [say('Write it into your notebook'), say('“Notebook”, at the top of a note, has the whole chapter in short form, ready to copy by hand. There, “Recall” covers the notes, and the questions in the margin test you.')],
    [say('Answer the questions'), say('Work on paper first, then open the answer and say how it went. “Not yet” keeps a question on your review list. “I had it” brings it back after 1, 3, 7, 16 and 35 days.')],
    [say('Mark the section as done'), say('Its square on the homepage fills in. Next time, “Continue reading” takes you back to where you stopped.')],
  ];
  const places = () => [
    ['home', say('Home'), 'index.html', say('Where you stopped, how far you are in each course, and tools such as the focus timer and the periodic table.')],
    ['keys', say('Key points'), 'study.html#keys', say('The red frames of a course, all on one page. Cover the answers to test yourself, or print the whole course.')],
    ['review', say('Review'), 'study.html#review', say('The questions that are due today.')],
    ['exam', say('Exam practice'), 'study.html#exam', say('Mixed questions from chapters you choose, with or without a clock.')],
    ['map', say('Knowledge map'), 'map.html', say('Which ideas belong together, also between courses, and why.')],
    ['marks', say('My marks'), 'study.html#marks', say('Everything you starred, highlighted or wrote.')],
    ['find', say('Search every note'), search, say('Press / on a keyboard, or the magnifying glass on a phone.')],
  ];
  const own = () => [
    [picture(STAR), say('Marks'), say('In a note, point at a paragraph, or tap it on a phone. You can star it, highlight it, write next to it, or connect it with another point.')],
    [gear.querySelector('.ico').cloneNode(true), say('Settings'), say('Choose a style, the text size and the language, change titles and icons, or keep notes for offline reading.')],
    [picture(DEVICES), say('Sync'), say('Your marks, notes and progress stay in this browser. With sync, they are the same on all your devices.')],
  ];

  // ---------- the window ----------
  let box = null;
  const row = (sign, name, words) => el('li', {}, sign, name, el('span', {}, words));
  const way = (name, to) => (typeof to === 'string' ? el('a', { href: root + to, onclick: () => box.close() }, name) : button(name, () => { box.close(); to(); }));
  /** `leave` remembers this page before it is built again in the other language, and that this window was open. */
  function open(leave, switched = false) {
    box?.remove();
    const { courses } = window.CATALOG ?? { courses: [] }, name = say('How this study base works'), tongue = window.languageSwitch(leave);
    tongue.firstChild.remove(); // the two names say it all
    tongue.querySelectorAll('button').forEach((b) => b.classList.add('plain'));
    box = aria(el('dialog', { className: 'kit guide' },
      el('div', { className: 'kit-head' }, el('h2', {}, name), tongue, Object.assign(button(say('Close'), () => box.close(), 'plain'), { autofocus: true })),
      el('p', { className: 'about' }, say('This study base has {notes} in {courses}. A note usually covers one chapter. It explains every idea from the beginning, in plain words, with drawings and worked examples. Use the notes to learn a course from the ground up, and come back before an exam to review and practice.', { notes: plural(courses.reduce((n, c) => n + c.notes.length, 0), 'note'), courses: plural(courses.length, 'course') })),
      el('h3', {}, say('One chapter, step by step')),
      el('ol', { className: 'steps' }, ...steps().map(([what, words], i) => el('li', {}, el('div', {}, el('b', {}, what), el('p', {}, words)), PIECES[i]()))),
      el('h3', {}, say('Where to find what')),
      el('ul', { className: 'ways' }, ...places().map(([sign, what, to, words]) => row(icon(sign), way(what, to), words))),
      el('h3', {}, say('Make it yours')),
      el('ul', { className: 'ways' }, ...own().map(([sign, what, words]) => row(sign, el('b', {}, what), words)))), { label: name });
    box.addEventListener('click', (e) => e.target === box && box.close()); // beside the window
    document.body.append(box);
    if (switched) gear.focus({ preventScroll: true }); // where closing this window leads back to
    box.showModal();
    if (switched) tongue.querySelector('[aria-pressed="true"]').focus();
  }
  return { open };
})();
