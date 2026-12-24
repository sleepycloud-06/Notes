/* Drawings from one line of text: structures and mechanisms, Newman projections, chairs, energy diagrams,
   IR spectra and orbitals. AGENTS.md explains how to write them. note.js loads this file when a note has drawings.
   Layouts come from RDKit (downloaded once, then remembered); everything is drawn here, in the style's colors. */
(() => {
  const RDKIT = 'https://cdn.jsdelivr.net/npm/@rdkit/rdkit@2026.9.3/dist/';
  const BOND = 28, GAP = 14, TEXT = 12.3, LINE = 14.5, SMALL = 11.5, LABEL = 14;
  const { PI, cos, sin, atan2, hypot, abs, min, max, sign } = Math;
  const f = (v) => +v.toFixed(1);
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const fail = (message) => { throw new Error(message); };

  // ---------- text ----------
  const plain = (s) => s.replace(/[_^]\{([^}]*)\}/g, '$1').replace(/[_^](?=\S)/g, '').replace(/\*/g, '');
  const wide = (s, size = TEXT) => size * [...plain(s)].reduce((w, c) => w + (/[\u3000-\u9fff\uff00-\uffef]/.test(c) ? 1 : /[A-ZΔ]/.test(c) ? 0.68 : /[ .,;:'|!il()[\]]/.test(c) ? 0.3 : /\d/.test(c) ? 0.46 : 0.56), 0);
  const shift = (how, s) => `<tspan baseline-shift="${how}" font-size="72%">${s}</tspan>`;
  /** H3O+, CH2Cl2, pK_a, 10^6 with real sub- and superscripts. Names such as SN2, E1 and TS1 stay as they are. */
  const rich = (s, auto = true) => {
    let t = esc(s.replace(/->/g, '→'));
    if (auto) t = t.replace(/S[N][12]|TS\d|E[12](?![A-Za-z0-9])|(?<=[A-Za-z)\]])(\d+)|(?<=[A-Za-z0-9)\]])([+−-])(?=$|[\s,;/)])/g, (m, sub, sup) => (sub ? shift('sub', sub) : sup ? shift('super', sup.replace('-', '−')) : m));
    return t.replace(/([_^])(\{[^}]*\}|[+−-]?\d+|[+−‡°]|\w)/g, (m, how, x) => shift(how === '_' ? 'sub' : 'super', x.replace(/[{}]/g, '').replace('-', '−')));
  };

  /** Collects markup and the points it covers, then crops to them. */
  class Sheet {
    out = []; xs = []; ys = [];
    see(...points) { for (const [x, y] of points) { this.xs.push(x); this.ys.push(y); } }
    put(markup, ...points) { this.out.push(markup); this.see(...points); }
    line(x1, y1, x2, y2, { w = 1.25, color = 'ink', dash = '' } = {}) {
      this.put(`<line stroke="var(--${color})" stroke-width="${w}"${dash && ` stroke-dasharray="${dash}"`} x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"></line>`, [x1, y1], [x2, y2]);
    }
    text(x, y, s, { size = TEXT, color = 'ink', anchor = 'middle', auto = true, bold = false } = {}) {
      const w = wide(s, size), x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      this.put(`<text fill="var(--${color})" font-size="${size}" text-anchor="${anchor}"${bold ? ' font-weight="600"' : ''} x="${f(x)}" y="${f(y)}">${rich(s, auto)}</text>`, [x0, y - size * 0.8], [x0 + w, y + size * 0.3]);
    }
    svg(label, pad = 6) {
      const x = min(...this.xs) - pad, y = min(...this.ys) - pad, w = max(...this.xs) + pad - x, h = max(...this.ys) + pad - y;
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w)}" height="${Math.ceil(h)}" viewBox="${f(x)} ${f(y)} ${f(w)} ${f(h)}" role="img" aria-label="${esc(plain(label)).replace(/"/g, '&quot;')}">${this.out.join('')}</svg>`;
    }
  }

  // ---------- molecules: SMILES to atoms and bonds, laid out by RDKit ----------
  let layouts = {}, fresh = false, engine;
  try { layouts = JSON.parse(localStorage.getItem('notes-molecules')) ?? {}; } catch { /* no storage: lay out again next time */ }
  const save = () => {
    if (!fresh) return;
    fresh = false;
    try { const s = JSON.stringify(layouts); localStorage.setItem('notes-molecules', s.length < 1.5e6 ? s : '{}'); } catch { /* full or blocked */ }
  };
  const rdkit = () => (engine ??= new Promise((done, no) => {
    const script = Object.assign(document.createElement('script'), { src: RDKIT + 'RDKit_minimal.js' });
    script.onload = () => initRDKitModule({ locateFile: (name) => RDKIT + name }).then(done, no);
    script.onerror = () => no(new Error('the structures need an internet connection the first time'));
    document.head.append(script);
  }));
  async function molecule(smiles) {
    if (!layouts[smiles]) {
      const mol = (await rdkit()).get_mol(smiles, '{"removeHs":false}');
      if (!mol) fail(`cannot read the structure ${smiles}`);
      mol.set_new_coords(true);
      const L = mol.get_molblock().split('\n');
      mol.delete();
      const n = +L[3].slice(0, 3), m = +L[3].slice(3, 6);
      const atoms = L.slice(4, 4 + n).map((l) => [l.slice(31, 34).trim(), +l.slice(0, 10), -l.slice(10, 20), 0, 0]);
      const bonds = L.slice(4 + n, 4 + n + m).map((l) => [+l.slice(0, 3) - 1, +l.slice(3, 6) - 1, +l.slice(6, 9), +l.slice(9, 12) || 0]);
      for (const l of L) {
        if (l.startsWith('M  ISO')) for (let i = 9; i + 8 <= l.length + 1; i += 8) if (+l.slice(i + 4, i + 8) === 2) atoms[+l.slice(i, i + 4) - 1][0] = 'D'; // deuterium
        const k = { 'M  CHG': 3, 'M  RAD': 4 }[l.slice(0, 6)];
        if (k) for (let i = 9; i + 8 <= l.length + 1; i += 8) if (l.slice(i, i + 4).trim()) atoms[+l.slice(i, i + 4) - 1][k] = +l.slice(i + 4, i + 8);
      }
      const size = bonds.length ? bonds.reduce((s, [a, b]) => s + hypot(atoms[a][1] - atoms[b][1], atoms[a][2] - atoms[b][2]), 0) / bonds.length : 1;
      if (n === 1) atoms[0][1] = atoms[0][2] = 0; // a lone H+ has no layout of its own
      for (const a of atoms) { a[1] = +(a[1] / size).toFixed(3); a[2] = +(a[2] / size).toFixed(3); }
      layouts[smiles] = { atoms, bonds };
      fresh = true;
    }
    return structuredClone(layouts[smiles]);
  }
  const VALENCE = { C: [4], Si: [4], N: [3], P: [3, 5], O: [2], S: [2, 4, 6], Se: [2, 4], B: [3], F: [1], Cl: [1, 3, 5, 7], Br: [1, 3], I: [1, 3, 5] };
  function hydrogens([el, , , charge, radical], used) {
    const all = VALENCE[el];
    if (!all) return 0;
    const change = el === 'C' || el === 'Si' ? -abs(charge) : el === 'B' ? -charge : charge;
    return max(0, (all.find((v) => v + change >= used) ?? 0) + change - used - (radical === 2 ? 1 : radical ? 2 : 0));
  }

  const apart = (a, b) => abs(((a - b) % (2 * PI) + 3 * PI) % (2 * PI) - PI);
  const ring = Array.from({ length: 24 }, (_, i) => -PI / 2 + (i * PI) / 12);
  const free = (a, others) => min(PI, ...others.map((b) => apart(a, b)));
  /** n directions spread away from the ones already taken, and from each other. */
  function spread(taken, n) {
    const steps = n > 3 ? ring.filter((_, i) => i % 2 === 0) : ring;
    let best = [], top = -1;
    const go = (from, chosen, room) => {
      if (room <= top - 0.09) return;
      if (chosen.length === n) {
        const score = room + chosen.reduce((s, a) => s + (Math.round((a * 180) / PI) % 90 === 0 ? 0.02 : 0), 0);
        if (score > top) { top = score; best = chosen; }
        return;
      }
      for (let i = from; i < steps.length; i++) go(i + 1, [...chosen, steps[i]], min(room, free(steps[i], [...taken, ...chosen])));
    };
    go(0, [], PI);
    return best;
  }
  /** A point some way outside a label (or a plain carbon), in a direction. */
  const leave = (box, a, by, bare) => {
    const ux = cos(a), uy = sin(a);
    const t = box ? min(box.w / 2 / max(abs(ux), 1e-6), box.h / 2 / max(abs(uy), 1e-6)) + by : bare;
    return [(box?.x ?? 0) + t * ux, (box?.y ?? 0) + t * uy];
  };

  /** Draws one molecule with its first atom numbered `start`; returns what later steps need to know about its atoms. */
  function drawMolecule(sheet, { atoms, bonds }, { ox, oy, start, first = 0, options }) {
    const nodes = atoms.map((a) => ({ el: a[0], x: ox + a[1] * BOND, y: oy + a[2] * BOND, charge: a[3], radical: a[4], near: [], used: 0, raw: a }));
    bonds.forEach(([a, b, order]) => { for (const [p, q] of [[a, b], [b, a]]) { nodes[p].near.push(q); nodes[p].used += order > 3 ? 0 : order; } });
    bonds.forEach(([a, b, order]) => { if (order > 3) nodes[a].radical = nodes[b].radical = 0; }); // partial bonds leave no single electrons
    nodes.forEach((n, i) => {
      n.dirs = n.near.map((j) => atan2(nodes[j].y - n.y, nodes[j].x - n.x));
      const shown = n.el !== 'C' || options.all || options.show.has(i) || !n.near.length;
      if (!shown) return;
      const h = n.el === 'H' ? 0 : hydrogens(n.raw, n.used);
      const main = n.el, tail = h ? 'H' + (h > 1 ? h : '') : '';
      const wm = wide(main, LABEL), wt = tail ? LABEL * 0.7 + (h > 1 ? 6 : 0) : 0;
      const side = !tail ? 'right' : !n.near.length && !options.facesLeft && /^(O|S|F|Cl|Br|I)$/.test(main) ? 'left' // H2O and HBr, but NH3 and CH4
        : [['right', 0], ['left', PI], ['up', -PI / 2], ['down', PI / 2]].map(([s, a], k) => [s, min(free(a, n.dirs), 1.2) - k * 0.05]).sort((p, q) => q[1] - p[1])[0][0];
      n.box = { x: 0, y: 0, w: wm, h: 11 };
      n.full = side === 'right' ? { x: wt / 2, y: 0, w: wm + wt, h: 12 } : side === 'left' ? { x: -wt / 2, y: 0, w: wm + wt, h: 12 } : { x: 0, y: side === 'up' ? -6.5 : 6.5, w: max(wm, wt), h: 25 };
      if (tail) n.dirs.push({ right: 0, left: PI, up: -PI / 2, down: PI / 2 }[side]);
      const color = options.mark.has(i) ? 'move' : 'ink', sub = h > 1 ? 'H' + shift('sub', h) : tail;
      const word = side === 'right' ? main + sub : side === 'left' ? sub + main : main;
      const left = side === 'left' ? wt + wm / 2 : wm / 2;
      n.draw = () => {
        const [cx, cy] = [n.x + n.full.x, n.y + n.full.y];
        sheet.put(`<text class="atom-${start + i}" fill="var(--${color})" font-size="${LABEL}" x="${f(n.x)}" dx="${f(-left)}" y="${f(n.y + 5)}">${word}</text>`, [cx - n.full.w / 2, cy - n.full.h / 2], [cx + n.full.w / 2, cy + n.full.h / 2]);
        if (side === 'up' || side === 'down') sheet.put(`<text fill="var(--${color})" font-size="${LABEL}" text-anchor="middle" x="${f(n.x)}" y="${f(n.y + 5 + (side === 'up' ? -13 : 13))}">${sub}</text>`);
      };
    });
    nodes.forEach((n) => sheet.see([n.x, n.y]));
    nodes.forEach((n, i) => { if (options.mark.has(i) && !n.box) sheet.put(`<circle cx="${f(n.x)}" cy="${f(n.y)}" r="6" fill="var(--move)" opacity=".28"></circle>`); });

    const ringOf = (a, b) => { // the smallest ring that holds a bond
      let paths = [[a]];
      for (let step = 0; step < 7; step++) {
        const next = [];
        for (const p of paths) for (const j of nodes[p.at(-1)].near) {
          if (j === b && p.length > 1) return [...p, b];
          if (j !== b && !p.includes(j)) next.push([...p, j]);
        }
        paths = next;
      }
      return null;
    };
    const stroke = (d, k, a, b, style) => sheet.out.push(`<path class="bond-${first + k} atom-${start + a} atom-${start + b}" d="${d}" style="fill:none;stroke:var(--ink);stroke-width:1.5px;${style ?? ''}"></path>`);
    bonds.forEach(([a, b, order, stereo], k) => {
      const A = nodes[a], B = nodes[b], dir = atan2(B.y - A.y, B.x - A.x), ux = cos(dir), uy = sin(dir), nx = -uy, ny = ux;
      const end = (n, d) => { if (!n.box) return [n.x, n.y]; const [x, y] = leave({ ...n.box, x: 0, y: 0 }, d, 2.5, 0); return [n.x + x, n.y + y]; };
      const [x1, y1] = end(A, dir), [x2, y2] = end(B, dir + PI);
      const color = options.fresh.has(`${min(a, b)}-${max(a, b)}`) ? 'stroke:var(--move);stroke-width:2.4px;' : '';
      const seg = (off, cut1 = 0, cut2 = 0) => stroke(`M${f(x1 + nx * off + ux * cut1)},${f(y1 + ny * off + uy * cut1)} L${f(x2 + nx * off - ux * cut2)},${f(y2 + ny * off - uy * cut2)}`, k, a, b, color);
      if (order === 1 && stereo === 1) stroke(`M${f(x1)},${f(y1)} L${f(x2 + nx * 3.2)},${f(y2 + ny * 3.2)} L${f(x2 - nx * 3.2)},${f(y2 - ny * 3.2)} Z`, k, a, b, 'fill:var(--ink);stroke-width:.6px;');
      else if (order === 1 && stereo === 6) {
        const n = 8;
        for (let i = 1; i <= n; i++) { const t = i / n, w = 0.4 + 3 * t, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t; stroke(`M${f(x + nx * w)},${f(y + ny * w)} L${f(x - nx * w)},${f(y - ny * w)}`, k, a, b, 'stroke-width:1px;'); }
      } else if (order === 1) seg(0);
      else if (order === 3) { seg(0); seg(3.8); seg(-3.8); } else if (order === 2) {
        const da = A.near.length, db = B.near.length, loop = ringOf(a, b);
        let side = 0;
        const lean = (x, y) => sign((x - A.x) * nx + (y - A.y) * ny);
        if (loop) side = lean(loop.reduce((s, i) => s + nodes[i].x, 0) / loop.length, loop.reduce((s, i) => s + nodes[i].y, 0) / loop.length);
        else if (!((da === 1 && db !== 2) || (db === 1 && da !== 2))) side = sign([...A.near, ...B.near].filter((i) => i !== a && i !== b).reduce((s, i) => s + lean(nodes[i].x, nodes[i].y), 0)) || 1;
        if (!side) { seg(2.3); seg(-2.3); } else { seg(0); seg(4.6 * side, A.box || da === 1 ? 0 : 3.6, B.box || db === 1 ? 0 : 3.6); }
      } else stroke(`M${f(x1)},${f(y1)} L${f(x2)},${f(y2)}`, k, a, b, 'stroke-dasharray:3.5 3;');
    });
    nodes.forEach((n) => n.draw?.());
    return nodes;
  }

  function options(text) {
    const o = { caption: '', lp: {}, tag: {}, mark: new Set(), show: new Set(), fresh: new Set(), flip: '', rot: 0 };
    for (const part of text.split(';').map((s) => s.trim()).filter(Boolean)) {
      const [, word, rest] = /^(lp|tag|mark|show|new|flip|rot|all|ts)(?:\s+(.*))?$/.exec(part) ?? [];
      const list = (rest ?? '').split(',').map((s) => s.trim());
      if (word === 'lp' || word === 'tag') list.forEach((s) => { const [i, v] = s.split(':'); o[word][+i] = v; });
      else if (word === 'mark' || word === 'show') list.forEach((s) => o[word].add(+s));
      else if (word === 'new') list.forEach((s) => o.fresh.add(s.split('-').sort((a, b) => a - b).join('-')));
      else if (word === 'flip') o.flip = rest;
      else if (word === 'rot') o.rot = (+rest * PI) / 180;
      else if (word) o[word] = true;
      else o.caption += (o.caption && '; ') + part;
    }
    return o;
  }

  // ---------- schemes: molecules, "+", arrows, lone pairs, charges, curved arrows ----------
  async function scheme(text) {
    const sheet = new Sheet(), row = [], mols = [], curved = [];
    // a molecule whose electrons go to something on its left turns its atom that way: OH2 instead of H2O
    const facesLeft = new Set([...text.matchAll(/(?<=\s)(\d+):[\d-]+>(\d+):/g)].filter((m) => +m[1] > +m[2]).map((m) => +m[1]));
    let x = 0, inArrows = false;
    for (const token of text.match(/[^\s{}]+(?:\{[^{}]*\})?|\{[^{}]*\}/g) ?? []) {
      const [, head, inner = ''] = /^([^{]*)(?:\{(.*)\})?$/.exec(token);
      if (head === '|') { inArrows = true; continue; }
      if (inArrows) { curved.push(head); continue; }
      if (head === '+') { row.push({ kind: '+', x: x + 5 }); x += 10 + GAP; continue; }
      if (/^(<->|<=>|->|=>)$/.test(head)) {
        const [above, below] = [0, 1].map((k) => (inner.split(/\s*\|\s*/)[k] ?? '').split(/\s+\/\s+/).map((s) => s.trim()).filter(Boolean));
        const length = max(48, ...[...above, ...below].map((s) => wide(s) + 16));
        row.push({ kind: head, above, below, length, x });
        x += length + GAP;
        continue;
      }
      const o = options(inner), mol = await molecule(head);
      o.facesLeft = facesLeft.has(mols.length);
      for (const a of mol.atoms) {
        const [p, q] = [a[1] * cos(o.rot) + a[2] * sin(o.rot), -a[1] * sin(o.rot) + a[2] * cos(o.rot)];
        a[1] = o.flip?.includes('x') ? -p : p; a[2] = o.flip?.includes('y') ? -q : q;
      }
      if (o.flip?.length === 1) for (const b of mol.bonds) b[3] = { 1: 6, 6: 1 }[b[3]] ?? b[3]; // a mirrored drawing swaps wedges and hashes
      // a stereocenter with all four groups drawn and only a wedge gets the matching hash, so it reads as a tetrahedron
      const near = (i) => mol.bonds.filter((b) => b[0] === i || b[1] === i);
      for (const b of [...mol.bonds]) {
        const all = near(b[0]);
        if (![1, 6].includes(b[3]) || all.length !== 4 || all.filter((x) => x[3]).length !== 1) continue;
        const angle = (x) => { const j = x[0] === b[0] ? x[1] : x[0]; return atan2(mol.atoms[j][2] - mol.atoms[b[0]][2], mol.atoms[j][1] - mol.atoms[b[0]][1]); };
        const [next] = all.filter((x) => x !== b && x[2] === 1).sort((p, q) => apart(angle(p), angle(b)) - apart(angle(q), angle(b)));
        if (next) { if (next[1] === b[0]) next.splice(0, 2, next[1], next[0]); next[3] = b[3] === 1 ? 6 : 1; }
      }
      const trial = new Sheet();
      drawMolecule(trial, mol, { ox: 0, oy: 0, start: 0, options: o });
      const [l, r, t, b] = [min(...trial.xs), max(...trial.xs), min(...trial.ys), max(...trial.ys)];
      const extra = max(0, wide(o.caption, SMALL) + 6 - (r - l)) / 2, edge = max(o.ts ? 12 : 0, extra); // room for a long caption
      mols.push({ mol, o, ox: x + edge - l, oy: -(t + b) / 2, start: mols.reduce((s, m) => s + m.mol.atoms.length, 0), first: mols.reduce((s, m) => s + m.mol.bonds.length, 0), left: x + (o.ts ? edge - 12 : 0), right: x + r - l + 2 * edge - (o.ts ? edge - 12 : 0), low: (b - t) / 2, high: -(b - t) / 2 });
      x += r - l + 2 * edge + GAP + (Object.keys(o.lp).length || Object.keys(o.tag).length || mol.atoms.some((a) => a[3]) ? 14 : 0);
    }
    if (!mols.length) fail('there is no structure in it');
    for (const m of mols) m.nodes = drawMolecule(sheet, m.mol, { ox: m.ox, oy: m.oy, start: m.start, first: m.first, options: m.o });

    for (const it of row) {
      if (it.kind === '+') { sheet.text(it.x, 6.5, '+', { size: 18.9 }); continue; }
      const { x, length, above, below } = it, end = x + length;
      const heads = { '->': [`M${f(end)},0 l-8,-3.4 l2,3.4 l-2,3.4 Z`], '<->': [`M${f(end)},0 l-8,-3.4 l2,3.4 l-2,3.4 Z`, `M${f(x)},0 l8,-3.4 l-2,3.4 l2,3.4 Z`], '<=>': [`M${f(end)},-2.3 l-8,-4 l1.5,4 Z`, `M${f(x)},2.3 l8,4 l-1.5,-4 Z`] }[it.kind];
      if (it.kind === '=>') { // "can be made from": an open double arrow
        for (const y of [-2.6, 2.6]) sheet.line(x, y, end - 5, y);
        sheet.put(`<path d="M${f(end - 9)},-7 L${f(end)},0 L${f(end - 9)},7" fill="none" stroke="var(--ink)" stroke-width="1.25"></path>`, [end, -7], [end, 7]);
      } else if (it.kind === '<=>') { sheet.line(x, -2.3, end - 1, -2.3); sheet.line(x + 1, 2.3, end, 2.3); } else sheet.line(x + (it.kind === '<->' ? 4 : 0), 0, end - 4, 0);
      heads?.forEach((d) => sheet.put(`<path d="${d}" fill="var(--ink)"></path>`, [end, 0]));
      [...above].reverse().forEach((s, k) => sheet.text((x + end) / 2, -6 - k * LINE, s));
      below.forEach((s, k) => sheet.text((x + end) / 2, 16.5 + k * LINE, s));
    }

    const point = (ref) => {
      const m = /^(\d+):(\d+)(?:-(\d+))?$/.exec(ref) ?? fail(`cannot read the arrow end ${ref}`);
      const nodes = mols[+m[1]]?.nodes ?? fail(`there is no structure number ${m[1]}`), a = nodes[+m[2]] ?? fail(`structure ${m[1]} has no atom ${m[2]}`);
      if (!m[3]) return { x: a.x, y: a.y, atom: a };
      const b = nodes[+m[3]] ?? fail(`structure ${m[1]} has no atom ${m[3]}`);
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    };
    const arrows = curved.map((s) => {
      const m = /^([\d:-]+)>([\d:-]+)(?:~(-?[\d.]+))?$/.exec(s) ?? fail(`cannot read the curved arrow ${s}`);
      return { from: point(m[1]), to: point(m[2]), bend: m[3] ? +m[3] : 0.4 };
    });
    for (const { from, to, bend } of arrows) if (to.atom) (to.atom.incoming ??= []).push(atan2(from.y - to.y - sign(bend) * 0.8 * abs(from.x - to.x), from.x - to.x));

    for (const m of mols) {
      let low = m.low;
      m.nodes.forEach((n, i) => {
        const taken = [...n.dirs], pairs = spread(taken, +(m.o.lp[i] ?? 0));
        n.pairs = pairs.map((a) => {
          const [dx, dy] = leave(n.box, a, 4.2, 8), [px, py] = [n.x + dx, n.y + dy];
          for (const s of [2.95, -2.95]) sheet.put(`<circle cx="${f(px - s * sin(a))}" cy="${f(py + s * cos(a))}" fill="var(--ink)" r="1.5"></circle>`, [px - s * sin(a), py + s * cos(a)]);
          low = max(low, py + 4);
          return [px, py];
        });
        taken.push(...pairs);
        const slot = (others, prefer) => ring.reduce((best, a) => { const s = min(free(a, others), 1.2) - 0.12 * apart(a, prefer); return s > best[1] ? [a, s] : best; }, [0, -9])[0];
        if (n.radical) { const a = slot(taken, -0.9), [dx, dy] = leave(n.box, a, 4.5, 8); sheet.put(`<circle cx="${f(n.x + dx)}" cy="${f(n.y + dy)}" fill="var(--ink)" r="1.8"></circle>`, [n.x + dx, n.y + dy]); taken.push(a); }
        if (n.charge) {
          const a = slot([...taken, ...(n.incoming ?? [])], -0.9), [dx, dy] = leave(n.box, a, pairs.length ? 9 : 7.5, 11.8), [px, py] = [n.x + dx, n.y + dy];
          sheet.put(`<circle cx="${f(px)}" cy="${f(py)}" fill="var(--surface)" r="4.9" stroke="var(--ink)" stroke-width="0.85"></circle>`, [px - 5, py - 5], [px + 5, py + 5]);
          sheet.line(px - 2.9, py, px + 2.9, py, { w: 1.05 });
          if (n.charge > 0) sheet.line(px, py - 2.9, px, py + 2.9, { w: 1.05 });
          low = max(low, py + 6);
          taken.push(a);
        }
        if (m.o.tag[i] !== undefined) {
          const a = slot([...taken, ...(n.incoming ?? [])], -1.2), w = wide(m.o.tag[i], SMALL), [dx, dy] = leave(n.box, a, 6 + (w / 2) * abs(cos(a)), 10 + (w / 2) * abs(cos(a)));
          sheet.text(n.x + dx, n.y + dy + 4, m.o.tag[i], { size: SMALL, color: 'move', auto: false, bold: true });
          low = max(low, n.y + dy + 6);
        }
      });
      if (m.o.ts) {
        const [t, b, l, r] = [m.high - 12, low + 8, m.left, m.right];
        sheet.put(`<path d="M${f(l + 5)},${f(t)} H${f(l)} V${f(b)} H${f(l + 5)} M${f(r - 5)},${f(t)} H${f(r)} V${f(b)} H${f(r - 5)}" fill="none" stroke="var(--ink)" stroke-width="1.25"></path>`, [l, t], [r, b]);
        sheet.text(r + 6, t + 6, '‡', { size: 13 });
        low = b;
      }
      if (m.o.caption) sheet.text((m.left + m.right) / 2, low + 16, m.o.caption, { size: SMALL, color: 'muted', auto: false });
    }

    for (const { from, to, bend } of arrows) {
      let { x: sx, y: sy } = from, { x: tx, y: ty } = to, gap = 3;
      if (from.atom?.pairs.length) {
        const [px, py] = from.atom.pairs.reduce((p, q) => (hypot(q[0] - tx, q[1] - ty) < hypot(p[0] - tx, p[1] - ty) ? q : p)), n = hypot(px - sx, py - sy);
        [sx, sy, gap] = [px + ((px - sx) / n) * 3, py + ((py - sy) / n) * 3, 0];
      }
      const chord = hypot(tx - sx, ty - sy) || 1;
      let nx = (ty - sy) / chord, ny = -(tx - sx) / chord;
      if (ny > 1e-6 || (abs(ny) <= 1e-6 && nx > 0)) [nx, ny] = [-nx, -ny];
      const bow = sign(bend) * max(abs(bend) * chord, 16), qx = (sx + tx) / 2 + nx * bow, qy = (sy + ty) / 2 + ny * bow, out = atan2(qy - sy, qx - sx);
      sx += gap * cos(out); sy += gap * sin(out);
      const box = to.atom?.full, back = atan2(qy - ty - (box?.y ?? 0), qx - tx - (box?.x ?? 0)), [dx, dy] = leave(box, back, 7, to.atom ? 8 : 5);
      const ex = tx + dx, ey = ty + dy, a = atan2(ey - qy, ex - qx), ux = cos(a), uy = sin(a), hx = ex + 4 * ux, hy = ey + 4 * uy;
      const wing = (s) => `${f(hx - 7.5 * ux - s * 3.4 * uy)},${f(hy - 7.5 * uy + s * 3.4 * ux)}`;
      sheet.put(`<path d="M${f(sx)},${f(sy)} Q${f(qx)},${f(qy)} ${f(ex)},${f(ey)}" fill="none" stroke="var(--arrow)" stroke-linecap="round" stroke-width="1.35"></path><path d="M${f(hx)},${f(hy)} L${wing(1)} L${f(ex)},${f(ey)} L${wing(-1)} Z" fill="var(--arrow)"></path>`, [hx, hy], [(sx + 2 * qx + ex) / 4, (sy + 2 * qy + ey) / 4]);
    }
    return sheet.svg(text.replace(/\s\|\s\d+:.*$/, '').replace(/(->|<->|<=>|=>)\{([^}]*)\}/g, '$1 ($2)').replace(/\{([^}]*)\}/g, (_, s) => (options(s).caption ? ` (${options(s).caption})` : '')));
  }

  // ---------- Newman projections: newman front=CH3,H,H back=CH3,H,H turn=180 {anti} ----------
  const words = (text) => { const inner = /\{([^}]*)\}\s*$/.exec(text); return [text.replace(/\{[^}]*\}\s*$/, '').trim().split(/\s+/).slice(1), inner?.[1] ?? '']; };
  const around = (sheet, x, y, a, s) => { // text just outside the end of a line
    const hot = s.endsWith('*'), t = hot ? s.slice(0, -1) : s, side = cos(a);
    sheet.text(x + 7 * side, y + 4.5 + 7.5 * sin(a), t, { size: 13, color: hot ? 'move' : 'ink', bold: hot, anchor: side > 0.35 ? 'start' : side < -0.35 ? 'end' : 'middle' });
  };
  function newman(text) {
    const sheet = new Sheet(), [args, caption] = words(text), o = Object.fromEntries(args.map((s) => s.split('=')));
    const [front, back] = [o.front, o.back].map((s) => s?.split(',') ?? fail('front= and back= need three groups each'));
    const turn = +(o.turn ?? 60), hidden = turn % 120 === 0, shown = hidden ? turn + 15 : turn, R = 21, far = 42; // eclipsed groups are drawn a little apart
    back.forEach((g, k) => { const a = ((-90 + shown + 120 * k) * PI) / 180, over = front[(k + Math.round(turn / 120)) % 3], l = hidden ? (plain(over).length > 2 && abs(cos(a)) > 0.5 ? 72 : 57) : far; sheet.line(R * cos(a), R * sin(a), l * cos(a), l * sin(a), { w: 1.5 }); around(sheet, l * cos(a), l * sin(a), a, g); });
    sheet.put(`<circle cx="0" cy="0" r="${R}" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.5"></circle>`, [-R, -R], [R, R]);
    front.forEach((g, k) => { const a = ((-90 + 120 * k) * PI) / 180, l = hidden ? 36 : far; sheet.line(0, 0, l * cos(a), l * sin(a), { w: 1.5 }); around(sheet, l * cos(a), l * sin(a), a, g); });
    if (caption) sheet.text(0, max(...sheet.ys) + 15, caption, { size: SMALL, color: 'muted', auto: false });
    return sheet.svg(`Newman projection, front ${o.front}, back ${o.back}, turned ${turn} degrees. ${caption}`);
  }

  // ---------- chairs: chair 1u=CH3 2d=OH flip num {diaxial} (u and d are up and down) ----------
  function chair(text) {
    const sheet = new Sheet(), [args, caption] = words(text), flip = args.includes('flip'), S = 31;
    const at = (k) => (flip ? 1 : -1) * (k % 2 ? 1 : -1); // +1: this carbon points up, and so does its axial bond
    const tilt = flip ? 0.32 : -0.32; // each form is seen from the side that shows it best
    const view = (X, Y, Z) => [S * (X * cos(tilt) - Y * sin(tilt)), -S * (Z * 0.93 + (X * sin(tilt) + Y * cos(tilt)) * 0.36)];
    const spot = (k) => { const a = PI - (k * PI) / 3; return [cos(a), sin(a), at(k) * 0.24]; };
    const corners = [0, 1, 2, 3, 4, 5].map((k) => view(...spot(k)));
    const groups = args.map((s) => /^(\d)([ud])=(.+)$/.exec(s)).filter(Boolean).map((m) => [+m[1] - 1, m[2] === 'u' ? 1 : -1, m[3]]);
    if (args.includes('H')) for (let k = 0; k < 6; k++) for (const up of [1, -1]) if (!groups.some((g) => g[0] === k && g[1] === up)) groups.push([k, up, 'H']);
    for (const [k, up, label] of groups) {
      const [X, Y, Z] = spot(k), axial = up === at(k), end = axial ? view(X, Y, Z + up * 0.86) : view(X * 1.86, Y * 1.86, Z + up * 0.3), [x, y] = corners[k];
      sheet.line(x, y, ...end, { w: 1.5 });
      around(sheet, ...end, axial ? (-up * PI) / 2 : atan2(end[1] - y, end[0] - x), label);
    }
    sheet.put(`<path d="M${corners.map((p) => p.map(f).join(',')).join(' L')} Z" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"></path>`, ...corners);
    if (args.includes('num')) corners.forEach(([x, y], k) => sheet.text(x * 0.68, y * 0.68 + 4, String(k + 1), { size: 10, color: 'muted' }));
    if (caption) sheet.text(0, max(...sheet.ys) + 15, caption, { size: SMALL, color: 'muted', auto: false });
    return sheet.svg(`Chair cyclohexane${flip ? ', ring-flipped' : ''}: ${groups.filter((g) => g[2] !== 'H').map(([k, up, s]) => `${s.replace('*', '')} on C${k + 1} ${up > 0 ? 'up' : 'down'}, ${up === at(k) ? 'axial' : 'equatorial'}`).join('; ')}. ${caption}`);
  }

  // ---------- energy diagrams: energy 0:start 20:TS -8:end 0>1:{E_a} / 0 12 -8 {with a catalyst} ----------
  function energy(text) {
    const sheet = new Sheet(), [args, caption] = words(text), curves = [[]], spans = [];
    for (const s of args) {
      const span = /^(\d)>(\d):(.+)$/.exec(s), p = /^(-?[\d.]+)(?::(.+))?$/.exec(s);
      if (s === '/') curves.push([]); else if (span) spans.push(span); else if (p) curves.at(-1).push([+p[1], (p[2] ?? '').replace(/~/g, ' ')]); else fail(`cannot read ${s}`);
    }
    const all = curves.flat().map((p) => p[0]), top = max(...all), bottom = min(...all), H = 120, step = curves[0].length > 5 ? 62 : 86;
    const X = (i) => 34 + i * step, Y = (v) => -((v - bottom) / (top - bottom || 1)) * H;
    curves.forEach((points, c) => {
      const xy = points.map(([v], i) => [X(i), Y(v)]), [a, z] = [xy[0], xy.at(-1)];
      const d = `M${f(a[0] - 16)},${f(a[1])} H${f(a[0])} ` + xy.slice(1).map(([x, y], i) => `C${f(xy[i][0] + step * 0.45)},${f(xy[i][1])} ${f(x - step * 0.45)},${f(y)} ${f(x)},${f(y)}`).join(' ') + ` H${f(z[0] + 16)}`;
      sheet.put(`<path d="${d}" fill="none" stroke="var(--${c ? 'kaki' : 'move'})" stroke-width="2.2"${c ? ' stroke-dasharray="6 4"' : ''}></path>`, [a[0] - 16, a[1]], [z[0] + 16, z[1]]);
      if (!c) points.forEach(([v, label], i) => {
        if (!label) return;
        const peak = v > (points[i - 1]?.[0] ?? -Infinity) && v > (points[i + 1]?.[0] ?? -Infinity) && points.length > 2;
        label.split('\\').forEach((s, k, l) => sheet.text(X(i), Y(v) + (peak ? -8 - (l.length - 1 - k) * 13 : 16 + k * 13), s, { size: SMALL }));
      });
    });
    for (const [, i, j, label] of spans) {
      const [y0, y1] = [Y(curves[0][i][0]), Y(curves[0][j][0])], x = X(+j) + (+j === curves[0].length - 1 ? 14 : 0), dir = sign(y1 - y0);
      sheet.line(X(+i), y0, x + 6, y0, { w: 0.9, color: 'muted', dash: '3 3' });
      sheet.line(x, y0, x, y1 - dir * 5, { w: 1.2, color: 'muted' });
      sheet.put(`<path d="M${f(x)},${f(y1 - dir)} l-3.4,${-7 * dir} h6.8 Z" fill="var(--muted)"></path>`);
      sheet.text(x + 7, (y0 + y1) / 2 + 4, label.replace(/~/g, ' '), { size: SMALL, color: 'muted', anchor: 'start', auto: false });
    }
    const floor = max(14, ...sheet.ys) + 8, right = max(...sheet.xs) + 4;
    sheet.line(4, floor, 4, min(...sheet.ys) - 6); sheet.line(4, floor, right, floor);
    sheet.put(`<text fill="var(--muted)" font-size="${SMALL}" text-anchor="middle" transform="translate(-5 ${f((floor - H) / 2)}) rotate(-90)">${say('energy')}</text>`, [-16, 0]);
    sheet.text((4 + right) / 2, floor + 16, caption || say('reaction progress'), { size: SMALL, color: 'muted', auto: false });
    return sheet.svg(`Energy diagram: ${curves[0].map(([v, s]) => `${s.replace('\\', ' ')} ${v}`).join(', ')}. ${caption}`);
  }

  // ---------- IR spectra: ir 3350 broad strong O–H; 1715 strong C=O {a carboxylic acid} ----------
  function ir(text) {
    const sheet = new Sheet(), caption = /\{([^}]*)\}\s*$/.exec(text)?.[1] ?? '', W = 520, H = 120, X = (v) => ((4000 - v) / 3500) * W;
    const bands = text.replace(/^ir\s*/, '').replace(/\{[^}]*\}\s*$/, '').split(';').map((s) => /^\s*(\d+)((?:\s+(?:broad|sharp|strong|medium|weak))*)\s*(.*?)\s*$/.exec(s) ?? fail(`cannot read the band ${s}`)).map((m) => ({ v: +m[1], wide: /broad/.test(m[2]) ? 170 : /sharp/.test(m[2]) ? 13 : 24, deep: /weak/.test(m[2]) ? 0.22 : /medium/.test(m[2]) ? 0.45 : 0.82, label: m[3] }));
    const T = (v) => 0.06 + min(0.9, bands.reduce((s, b) => s + b.deep * Math.exp(-(((v - b.v) / b.wide) ** 2)), 0)) + 0.012 * sin(v / 37) * sin(v / 11);
    let d = '';
    for (let v = 4000; v >= 500; v -= 8) d += `${d ? 'L' : 'M'}${f(X(v))},${f(T(v) * H)} `;
    sheet.put(`<path d="${d}" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"></path>`, [0, 0], [W, H]);
    const base = H + 34;
    sheet.line(0, base, W, base); sheet.line(0, 0, 0, base);
    for (const v of [4000, 3500, 3000, 2500, 2000, 1500, 1000, 500]) { sheet.line(X(v), base, X(v), base + 4); sheet.text(X(v), base + 17, String(v), { size: 11, color: 'muted' }); }
    for (const b of bands) if (b.label) { sheet.text(X(b.v), T(b.v) * H + 14, b.label, { size: SMALL, auto: false }); sheet.text(X(b.v), T(b.v) * H + 27, String(b.v), { size: 10.5, color: 'muted' }); }
    sheet.text(W / 2, base + 34, `${say('wavenumber')} (cm^{−1})`, { size: SMALL, color: 'muted', auto: false });
    if (caption) sheet.text(W / 2, -8, caption, { size: 13, bold: true, auto: false });
    return sheet.svg(`IR spectrum. ${bands.map((b) => `${b.v} ${b.label}`).join(', ')}. ${caption}`);
  }

  // ---------- orbitals: orbital s | p | sp3 | sp2 | sp | sigma | pi | ethene | ethyne | cation {caption} ----------
  function orbital(text) {
    const sheet = new Sheet(), [[name = ''], caption] = words(text), rad = (d) => (d * PI) / 180;
    const lobe = (x, y, deg, long, fat, phase = 1) => sheet.put(`<path d="M0,0 C${f(long * 0.3)},${-fat} ${long},${f(-fat * 0.95)} ${long},0 C${long},${f(fat * 0.95)} ${f(long * 0.3)},${fat} 0,0 Z" transform="translate(${f(x)} ${f(y)}) rotate(${-deg})" fill="var(--${phase > 0 ? 'move' : 'kaki'})" fill-opacity=".32" stroke="var(--ink)" stroke-width="1"></path>`, [x + long * cos(rad(deg)) - fat * abs(sin(rad(deg))), y - long * sin(rad(deg)) - fat * abs(cos(rad(deg)))], [x + long * cos(rad(deg)) + fat * abs(sin(rad(deg))), y - long * sin(rad(deg)) + fat * abs(cos(rad(deg)))]);
    const p = (x, y, long = 34, fat = 12) => { lobe(x, y, 90, long, fat, 1); lobe(x, y, -90, long, fat, -1); };
    const ball = (x, y, r = 14) => sheet.put(`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--move)" fill-opacity=".32" stroke="var(--ink)" stroke-width="1"></circle>`, [x - r, y - r], [x + r, y + r]);
    const atom = (x, y, s = 'C') => sheet.text(x, y + 5, s, { size: LABEL });
    const hybrid = (x, y, dirs, long = 36) => dirs.forEach((d) => { lobe(x, y, d + 180, 9, 4, -1); lobe(x, y, d, long, 11); });
    const bond = (x1, y1, x2, y2) => sheet.line(x1, y1, x2, y2, { w: 1.5 });
    if (name === 's') ball(0, 0, 22);
    else if (name === 'p') p(0, 0, 38, 14);
    else if (name === 'sp3') hybrid(0, 0, [90, -20, 215, -65]);
    else if (name === 'sp2') { p(0, 0, 40, 10); hybrid(0, 0, [0, 155, 205]); }
    else if (name === 'sp') { p(0, 0, 40, 10); lobe(0, 0, 35, 32, 9, 1); lobe(0, 0, 215, 32, 9, -1); hybrid(0, 0, [0, 180]); }
    else if (name === 'sigma') { lobe(0, 0, 180, 9, 4, -1); lobe(0, 0, 0, 40, 12); lobe(70, 0, 0, 9, 4, -1); lobe(70, 0, 180, 40, 12); atom(-1, 22); atom(71, 22); }
    else if (name === 'pi') { p(0, 0); p(46, 0); bond(6, 0, 40, 0); for (const y of [-26, 26]) sheet.line(8, y, 38, y, { color: 'muted', dash: '3 3' }); }
    else if (name === 'ethene') {
      p(0, 0, 38); p(54, 0, 38); bond(0, 0, 54, 0);
      for (const [x, s] of [[0, -1], [54, 1]]) for (const y of [-13, 13]) { bond(x, 0, x + s * 30, y); atom(x + s * 38, y, 'H'); }
      for (const y of [-29, 29]) sheet.line(8, y, 46, y, { color: 'muted', dash: '3 3' });
    } else if (name === 'ethyne') {
      for (const x of [0, 54]) { p(x, 0, 38, 10); lobe(x, 0, 35, 28, 8, 1); lobe(x, 0, 215, 28, 8, -1); }
      bond(-32, 0, 86, 0); atom(-40, 0, 'H'); atom(94, 0, 'H');
    } else if (name === 'cation') {
      p(0, 0, 40, 12);
      for (const [x, y] of [[-36, 4], [30, -14], [26, 18]]) bond(0, 0, x, y);
      sheet.text(-46, 9, 'R'); sheet.text(38, -14, 'R'); sheet.text(34, 27, 'R'); sheet.text(17, -2, '+', { size: 13 });
    } else fail(`there is no orbital picture called ${name}`);
    if (caption) sheet.text((min(...sheet.xs) + max(...sheet.xs)) / 2, max(...sheet.ys) + 16, caption, { size: SMALL, color: 'muted', auto: false });
    return sheet.svg(`Orbitals: ${name}. ${caption}`);
  }

  /** One line of text to SVG markup. */
  window.drawFigure = async (text) => {
    const kind = { newman, chair, energy, ir, orbital }[text.split(/\s/, 1)[0]];
    return kind ? kind(text) : scheme(text);
  };
  window.drawFigure.save = save;
})();
