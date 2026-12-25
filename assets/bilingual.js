/* The notes in Chinese. theme.js loads this file together with zh.js and titles.js while the site is in Chinese.
   The Chinese of a note stands in courses/<course>/zh/<note>.txt, in pairs: a text exactly as the note has it, and on the line below
   it "= " and the Chinese. A text is what stands between the marks of the format: a title, the remark beside it, a paragraph, an item
   of a list, a cell of a table, a label of a drawing. So the Chinese knows nothing about how a page is built, and a text that has none
   yet stays English. tools/zh.py cuts the notes in the same way and finds what is missing. */
window.bilingual = (() => {
  const root = new URL('../', document.currentScript.src).href, notes = new Map(), here = new Map(); // what was asked for, and what is there
  /** The pairs of a file, English → Chinese. A line that starts with // is a remark. */
  const read = (text) => {
    const pairs = new Map();
    let english = '';
    for (const line of text.split(/\r?\n/)) {
      if (english && line.startsWith('= ')) { pairs.set(english, line.slice(2).trim()); english = ''; } else english = line.startsWith('//') ? '' : line.trim();
    }
    return pairs;
  };
  /** The Chinese of a note, such as chem-220/ch3-acids.html. Its headings are also known to sayTitle from then on. */
  const of = (page) => {
    if (!notes.has(page)) {
      const [course, file] = page.split('/'), own = location.pathname.endsWith(`/courses/${page}`);
      notes.set(page, fetch(`${root}courses/${course}/zh/${file.replace(/\.html$/, '.txt')}`).then((r) => (r.ok ? r.text() : ''), () => '').then((text) => {
        const pairs = read(text), titles = (window.TITLES ??= {});
        for (const [english, chinese] of pairs) if (own || !(english in titles)) titles[english] = chinese;
        here.set(page, pairs);
        return pairs;
      }));
    }
    return notes.get(page);
  };

  /** The Chinese of a heading in its own note. In another note the same English may mean something else: Polarization is 偏振 or 极化强度. */
  const heading = (page, words) => here.get(page)?.get(words);

  // ---------- the words in a drawing ----------
  /** In one that is written as SVG or HTML: its labels, and what stands below it. */
  const labels = (html, tr) => html.replace(/(<text\b[^>]*>|<div class="lab">|<figcaption>)([\s\S]*?)(?=<\/(?:text|div|figcaption)>)/g, (all, tag, words) => {
    const english = words.replace(/\s+/g, ' ').trim(), chinese = tr(english);
    return chinese === english ? all : tag + chinese;
  });
  const OPTION = /^(lp|tag|mark|show|new|flip|rot|all|ts|at(?=\s+-?[\d.]))(?:\s+(.*))?$/;
  /** In one that is described in a line: captions, what stands on arrows, the labels of a curve or a spectrum. See draw.js. */
  const drawing = (code, tr) => {
    const kind = /^(newman|chair|energy|ir|orbital)\b/.exec(code)?.[1];
    if (kind) {
      const [, body, caption] = /^(.*?)(?:\{([^{}]*)\}\s*)?$/.exec(code), end = caption === undefined ? '' : `{${tr(caption.trim())}}`;
      if (kind === 'energy') return body.replace(/(?<=\s(?:-?[\d.]+|\d>\d):)\S+/g, (label) => tr(label.replace(/~/g, ' ')).replace(/ /g, '~')) + end;
      if (kind === 'ir') return body.replace(/(?<=\d(?:\s+(?:broad|sharp|strong|medium|weak))*\s+)(?!(?:broad|sharp|strong|medium|weak)\b)[^\s;][^;]*?(?=\s*(?:;|$))/g, (label) => tr(label)) + (end && ` ${end}`);
      return body + end;
    }
    let curved = false;
    return code.replace(/(?<=\s)\|(?=\s)|([^\s{}]*)\{([^{}]*)\}/g, (all, head, inner) => {
      if (all === '|') curved = true;
      if (all === '|' || curved) return all;
      if (/^(<->|<=>|->|=>)$/.test(head)) return `${head}{${inner.split('|').map((half) => half.split(/(\s+\/\s+)/).map((s) => (s.trim() && s.trim() !== '/' ? s.replace(s.trim(), () => tr(s.trim())) : s)).join('')).join('|')}}`;
      const parts = inner.split(';').map((s) => s.trim()).filter(Boolean), caption = parts.filter((s) => !OPTION.test(s)).join('; ');
      const rest = parts.filter((s) => OPTION.test(s)).map((s) => (s.startsWith('tag ') ? s.replace(/(?<=:)[^,]+/g, (word) => tr(word.trim())) : s));
      return `${head}{${[...rest, caption && tr(caption)].filter(Boolean).join('; ')}}`;
    });
  };

  // ---------- for what does not build a page ----------
  const SPECIAL = /^(#{1,3} |=== |---$|\? |: |!\w|- |\d+\. |\||<|\S.* :: )/; // as in build.js
  /** The lines of a note, with a paragraph or an item that goes on in the next line made one. */
  const lines = (source) => source.split(/\r?\n/).reduce((got, line) => {
    const before = got.at(-1)?.trim() ?? '', next = line.trim();
    const more = before && next && (/^(- |\d+\. )/.test(before) ? /^\s{2,}(?!- )/.test(line) : (!SPECIAL.test(before) || before.startsWith(': ')) && !SPECIAL.test(next));
    if (more) got.push(`${got.pop().trimEnd()} ${next}`); else got.push(line);
    return got;
  }, []);
  const spoken = new Map();
  /** The Chinese of a question or a paragraph that the reader's data knows by the beginning of its English, or nothing. */
  const recall = async (page, words) => {
    const { el, inline } = window.reader, say = (s) => el('div', { innerHTML: inline(s) }).textContent.replace(/\s+/g, ' ').trim(), start = words.replace(/\s+/g, ' ').replace(/…$/, '').trim().toLowerCase();
    if (!spoken.has(page)) spoken.set(page, [...await of(page)].map(([english, chinese]) => [say(english).toLowerCase(), chinese]));
    return start.length > 1 ? spoken.get(page).find(([english]) => english.startsWith(start))?.[1] ?? '' : '';
  };
  return { of, heading, labels, drawing, lines, recall };
})();
