/* Drawings from one line of text: structures and mechanisms, Newman projections, chairs, energy diagrams,
   IR spectra and orbitals. AGENTS.md explains how to write them. note.js loads this file when a note has drawings.
   How a structure lies stands in structures.json; everything is drawn here, in the style's colors. */
if (!window.bring && performance.now() > 1e4) location.reload(); // a tab from before the end of 2026 still has the old scripts, which do not fit this one
(() => {
  const RDKIT = 'https://cdn.jsdelivr.net/npm/@rdkit/rdkit@2026.9.3/dist/';
  const BOND = 28, GAP = 14, TEXT = 12.3, LINE = 14.5, SMALL = 11.5, LABEL = 14;
  const { PI, cos, sin, atan2, hypot, abs, min, max, sign } = Math;
  const f = (v) => +v.toFixed(1);
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const fail = (message) => { throw new Error(message); };

  // ---------- text ----------
  const plain = (s) => s.replace(/[_^]\{([^}]*)\}/g, '$1').replace(/[_^](?=\S)/g, '').replace(/\*/g, '');
  const SMALLER = 0.72, LOW = 0.2, HIGH = 0.36; // the size of small signs, and how far they stand below or above the line, in heights of the text
  /** H3O+, CH2Cl2, pK_a, 10^6 cut into [signs, how far below the line, whether they are small]. Names such as SN2, E1 and TS1 stay as they are,
      and so does C2, the second carbon. `auto`: also numbers and charges without _ and ^ are small. */
  const cut = (s, auto) => {
    const t = !auto ? s : s.replace(/S_?N[12]|TS\d|E[12](?:cB)?(?![A-Za-z0-9])|\bC\d(?![A-Za-z0-9(])|(?<=[A-Za-z)\]])(\d+)|(?<=[A-Za-z0-9)\]])([+−-])(?=$|[\s,;:/)])/g, (m, low, high) => (low ? `_{${low}}` : high ? `^{${high}}` : m));
    const out = [];
    let from = 0;
    for (const m of t.matchAll(/([_^])(\{[^}]*\}|[+−-]?\d+|[+−‡°]|\w)/g)) {
      out.push([t.slice(from, m.index), 0, false], [m[2].replace(/[{}]/g, '').replace('-', '−'), m[1] === '_' ? LOW : -HIGH, true]);
      from = m.index + m[0].length;
    }
    return [...out, [t.slice(from), 0, false]].filter(([piece]) => piece).map(([piece, ...rest]) => [piece.replace(/->/g, '→'), ...rest]);
  };
  /** Remembers what `work` made of a text, because the same labels come again and again. */
  const once = (work) => { const had = [new Map(), new Map()]; return (s, auto = true) => { const all = had[+auto]; if (!all.has(s)) all.set(s, work(s, auto)); return all.get(s); }; };
  const pieces = once(cut);
  /** The markup of a text. Small signs are moved by hand: what browsers do for baseline-shift puts them half a line too low. */
  const rich = (s, auto) => {
    let at = 0;
    return pieces(s, auto).map(([piece, to, small]) => {
      const by = +((to - at) / (small ? SMALLER : 1)).toFixed(3);
      at = to;
      return by || small ? `<tspan${by ? ` dy="${by}em"` : ''}${small ? ` font-size="${100 * SMALLER}%"` : ''}>${esc(piece)}</tspan>` : esc(piece);
    }).join('');
  };
  // how wide the letters are in the font of drawings (Source Sans 3), in hundredths of its size
  const WIDTHS = {};
  Object.entries({ 20: ' ', 25: "',.:;|ijlI·′’", 29: '!()[]f•', 34: '-/rt°', 43: '"sz“”″xε', 46: 'cvy‡†τ', 48: 'JLY–γν', 50: '0123456789Faegk+−=<>~λ×≈≤≥', 52: 'EVXθ', 54: 'ASTZhnouδρσΣ', 56: 'PRbdpqαβμ', 58: 'BCKπΔ', 62: 'DG→', 65: 'NUHOQ', 69: 'φψωΨ', 72: 'Mw', 80: 'Wm%', 94: '…' }).forEach(([w, signs]) => { for (const c of signs) WIDTHS[c] = w / 100; });
  const units = once((s, auto) => pieces(s, auto).reduce((sum, [piece, , small]) => sum + [...piece].reduce((w, c) => w + (WIDTHS[c] ?? (/[\u3000-\u9fff\uff00-\uffef]/.test(c) ? 1 : 0.56)), 0) * (small ? SMALLER : 1), 0));
  const wide = (s, size = TEXT, auto = true) => size * units(s, auto);

  /** Collects markup and the points it covers, then crops to them. */
  class Sheet {
    out = []; xs = []; ys = [];
    see(...points) { for (const [x, y] of points) { this.xs.push(x); this.ys.push(y); } }
    put(markup, ...points) { this.out.push(markup); this.see(...points); }
    line(x1, y1, x2, y2, { w = 1.25, color = 'ink', dash = '' } = {}) {
      this.put(`<line stroke="var(--${color})" stroke-width="${w}"${dash && ` stroke-dasharray="${dash}"`} x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"></line>`, [x1, y1], [x2, y2]);
    }
    text(x, y, s, { size = TEXT, color = 'ink', anchor = 'middle', auto = true, bold = false } = {}) {
      const w = wide(s, size, auto) * (bold ? 1.03 : 1), x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      this.put(`<text fill="var(--${color})" font-size="${size}" text-anchor="${anchor}"${bold ? ' font-weight="600"' : ''} x="${f(x)}" y="${f(y)}">${rich(s, auto)}</text>`, [x0, y - size * 0.8], [x0 + w, y + size * 0.3]);
    }
    svg(label, pad = 6) {
      const x = min(...this.xs) - pad, y = min(...this.ys) - pad, w = max(...this.xs) + pad - x, h = max(...this.ys) + pad - y;
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w)}" height="${Math.ceil(h)}" viewBox="${f(x)} ${f(y)} ${f(w)} ${f(h)}" role="img" aria-label="${esc(plain(label)).replace(/"/g, '&quot;')}">${this.out.join('')}</svg>`;
    }
  }

  // ---------- molecules: SMILES to atoms and bonds, laid out by RDKit ----------
  /* Groups can be written as letters: C[C@H]([OTs])CC, [R]C(=O)[R′], CC[PPh3+], [SnBu3•]. RDKit gets a heavy metal in their place. */
  const NAMES = /^(?:R[′″]?|Ar|Ph|Me|Et|Ac|Ts|Bn|Nu|LG|EWG|EDG|N3|[EGLMXYZ])$/, METALS = ['Np', 'Pu', 'Am', 'Cm', 'Bk', 'Cf', 'Es', 'Fm', 'Md', 'No', 'Lr', 'Pa', 'Th', 'Ac'];
  /** The letter that holds the bond, and what follows it: OTs is O and Ts, R′ is all of it. Nothing for an atom, such as OH or NH3. */
  const group = (name) => (name === 'N3' ? ['N', '3'] : NAMES.test(name) ? [name, ''] : /^(Si|Sn|Mg|Zn|Li|[BCNOPS])((?!H\d?$)[A-Z].*)$/.exec(name)?.slice(1));
  /** A label that is read from its right end, as it stands on the left of a structure: Ph3P, R3SiO, OHC, CH3O2C. */
  const backwards = (tail) => { const parts = tail.match(/(?:TBS|TMS|CH_\d|[A-Z][a-z]?[′″]*)(?:_\d+)?/g) ?? []; return parts.join('') === tail ? parts.reverse().join('') : tail; };
  const carbon = (el) => el === 'C' || /^(?:R|Ar|Ph|Me|Et|C[A-Z])/.test(el);
  /* tools/check.py has worked out how every structure of the notes lies: [atoms, bonds], as tools/layouts.py describes. One that does not
     stand there yet, because nobody has run the check, is laid out here, but for that the page has to load RDKit. */
  const known = fetch(new URL('../structures.json', document.currentScript.src)).then((r) => r.json()).catch(() => ({}));
  try { localStorage.removeItem('notes-molecules'); } catch { /* until December 2026 they were kept there, where the marks of the reader need the room */ }
  let engine;
  const rdkit = () => (engine ??= bring(`${RDKIT}RDKit_minimal.js`).then(() => initRDKitModule({ locateFile: (name) => RDKIT + name }), () => fail('this structure is new, and laying it out needs an internet connection')));
  async function layOut(smiles) {
    const groups = [];
    const readable = smiles.replace(/\[([A-Z][\w′″]*)([+−-]?)(•?)\]/g, (all, name, charge, single) => {
      if (!group(name)) return all;
      let k = groups.findIndex((g) => g.all === all);
      if (k < 0) k = groups.push({ all, name, single }) - 1;
      return `[${METALS[k]}${charge.replace('−', '-')}]`;
    });
    const engine = await rdkit(), mol = engine.get_mol(readable, '{"removeHs":false}');
    if (!mol) fail(`cannot read the structure ${smiles}`);
    mol.set_new_coords(true);
    const L = mol.get_molblock().split('\n'), own = engine.get_mol(readable, '{"removeHs":false,"sanitize":false}'), written = own.get_molblock().split('\n');
    mol.delete(); own.delete();
    const n = +L[3].slice(0, 3), m = +L[3].slice(3, 6);
    const atoms = L.slice(4, 4 + n).map((l) => [l.slice(31, 34).trim(), +l.slice(0, 10), -l.slice(10, 20), 0, 0]);
    const bonds = L.slice(4 + n, 4 + n + m).map((l) => [+l.slice(0, 3) - 1, +l.slice(3, 6) - 1, +l.slice(6, 9), +l.slice(9, 12) || 0]);
    bonds.forEach((b, k) => { const order = +written[4 + n + k].slice(6, 9); if (order < 3 && b[2] < 3) b[2] = order; }); // a ring such as C1=CC=CC=C1 keeps its double bonds where they are written: RDKit draws all its resonance forms as one
    for (const l of L) {
      if (l.startsWith('M  ISO')) for (let i = 9; i + 8 <= l.length + 1; i += 8) if (+l.slice(i + 4, i + 8) === 2) atoms[+l.slice(i, i + 4) - 1][0] = 'D'; // deuterium
      const k = { 'M  CHG': 3, 'M  RAD': 4 }[l.slice(0, 6)];
      if (k) for (let i = 9; i + 8 <= l.length + 1; i += 8) if (l.slice(i, i + 4).trim()) atoms[+l.slice(i, i + 4) - 1][k] = +l.slice(i + 4, i + 8);
    }
    const size = bonds.length ? bonds.reduce((s, [a, b]) => s + hypot(atoms[a][1] - atoms[b][1], atoms[a][2] - atoms[b][2]), 0) / bonds.length : 1;
    if (n === 1) atoms[0][1] = atoms[0][2] = 0; // a lone H+ has no layout of its own
    if (/^\[(?:F|Cl|Br|I)\]$/.test(smiles)) atoms[0][4] = 2; // RDKit does not name the single electron of a lone halogen
    for (const a of atoms) if (groups[METALS.indexOf(a[0])]) { const { name, single } = groups[METALS.indexOf(a[0])]; a[0] = name; if (single) a[4] = 2; }
    for (const a of atoms) { a[1] = +(a[1] / size).toFixed(3); a[2] = +(a[2] / size).toFixed(3); }
    return [atoms, bonds];
  }
  async function molecule(smiles) {
    const all = await known, [atoms, bonds] = (all[smiles] ??= await layOut(smiles));
    return { atoms: atoms.map(([el, x, y, charge = 0, single = 0]) => [el, x, y, charge, single]), bonds: bonds.map(([a, b, order = 1, stereo = 0]) => [a, b, order, stereo]) };
  }

  // ---------- wedges and hashes ----------
  /* RDKit knows how a stereocenter turns, but it may say so on any of its bonds, even in a ring or along the chain. In a textbook, ring and
     chain lie in the plane, and the group that hangs on them comes out of it. So only the turn is taken from RDKit; the bond is chosen here.
     Where rings meet, nothing hangs on the center, and it shows its H instead. An epoxide shows its O in front of the ring or behind it. */
  const WEDGE = 1, HASH = 6;
  const WIDE = 3.1, FIRST = 4.8, STEP = 4.2, THICK = 1.4; // half the width of the wide end; where the first line of a hash stands, how far apart they are, how thick
  const links = ({ atoms, bonds }) => { const near = atoms.map(() => []); bonds.forEach(([a, b]) => { near[a].push(b); near[b].push(a); }); return near; };
  /** Which way three or four neighbors turn in space, 1 or -1; `v`: where they lie as seen from the center (x to the right, y down, z towards you). */
  const sense = (v) => {
    const [p, q, r] = v.length > 3 ? v.slice(0, 3).map((a) => a.map((k, i) => k - v[3][i])) : v;
    const d = p[0] * (q[1] * r[2] - q[2] * r[1]) - p[1] * (q[0] * r[2] - q[2] * r[0]) + p[2] * (q[0] * r[1] - q[1] * r[0]);
    return abs(d) < 0.02 ? 0 : sign(d);
  };
  /** The same for a flat drawing. `z` says which neighbors point at you (1) or away from you (-1). */
  const turn = (atoms, c, near, z) => sense(near.map((j) => { const [x, y] = [atoms[j][1] - atoms[c][1], atoms[j][2] - atoms[c][2]], n = hypot(x, y) || 1; return [x / n, y / n, z[j] ?? 0]; }));
  /** The turn of every stereocenter, and the bond that RDKit chose for it. */
  const centersOf = (mol) => {
    const near = links(mol), found = new Map();
    for (const [a, b, , stereo] of mol.bonds) if (stereo === WEDGE || stereo === HASH) (found.get(a) ?? found.set(a, { z: {} }).get(a)).z[b] = stereo === WEDGE ? 1 : -1;
    for (const [c, x] of found) { x.near = [...near[c]]; x.turn = turn(mol.atoms, c, near[c], x.z); }
    return found;
  };
  /** The number of atoms in the smallest ring that goes from a to b, without passing `c` between them (or without the bond a–b itself). */
  const ringSize = (near, a, b, c = -1) => {
    const steps = { [a]: 1 }, queue = [a];
    for (const i of queue) for (const j of near[i]) {
      if (j === c || steps[j] || (c < 0 && i === a && j === b)) continue;
      steps[j] = steps[i] + 1;
      if (j === b) return steps[j] + (c < 0 ? 0 : 1);
      queue.push(j);
    }
    return 0;
  };
  /** Chooses the wedges and hashes for the places where the atoms now stand. `like`: the structure before the arrow, and which of its atoms
      (`on`) lies where; a wedge that was there stays on its bond, so that one sees whether the center has turned over. */
  function wedges(mol, centers, like) {
    const { atoms, bonds } = mol, near = links(mol), hetero = (i) => !carbon(atoms[i][0]) && atoms[i][0] !== 'H';
    const bond = (a, b) => bonds.find((x) => (x[0] === a && x[1] === b) || (x[0] === b && x[1] === a));
    const angle = (c, j) => atan2(atoms[j][2] - atoms[c][2], atoms[j][1] - atoms[c][1]);
    const weight = (from, to) => { const seen = new Set([from, to]); for (const i of seen) if (i !== from) near[i].forEach((j) => seen.add(j)); return seen.size - 1; };
    bonds.forEach((b) => { if (b[3] === WEDGE || b[3] === HASH) b[3] = 0; });
    for (const [c, { turn: want, z: first }] of centers) {
      const rings = near[c].filter((j) => ringSize(near, c, j));
      const [p, q, r] = rings.length === 3 ? [[0, 1], [0, 2], [1, 2]].map(([i, k]) => ringSize(near, rings[i], rings[k], c)).sort((x, y) => x - y) : [];
      const cage = rings.length > 3 || (p && p + q - 2 !== r); // two rings that share more than one bond
      const good = (j) => { // how much a bond asks for the wedge
        if (bond(c, j)[2] !== 1) return -99;
        if (atoms[j][0] === 'H') return 100;
        const size = ringSize(near, c, j);
        return (!size ? 50 + 14 * abs(sin(angle(c, j))) - min(10, weight(c, j)) : size === 3 && hetero(j) && rings.length > 2 ? 40 : 0) + (near[j].length === 1 ? 10 : 0) + (hetero(j) ? 12 : 0) - (centers.has(j) ? 70 : 0);
      };
      const was = like?.on?.[c] >= 0 ? like.mol.bonds.filter((b) => b[0] === like.on[c] && (b[3] === WEDGE || b[3] === HASH)).map((b) => b[1]) : [];
      let order = near[c].map((j) => [j, good(j)]).map(([j, s]) => [j, s > 0 && like?.on?.[j] >= 0 && was.includes(like.on[j]) ? s + 60 : s]).sort((x, y) => y[1] - x[1]);
      if (cage || !want) order = near[c].filter((j) => first[j]).map((j) => [j, 50]);
      else if (order[0][1] < 35 && near[c].length === 3 && atoms[c][0] === 'C') { // nothing hangs on it: its H goes where there is most room
        const at = near[c].map((j) => angle(c, j)), others = atoms.filter((_, i) => i !== c);
        const spots = ring.map((a) => [atoms[c][1] + cos(a), atoms[c][2] + sin(a), a]).sort((x, y) => room(y) - room(x));
        function room([x, y, a]) { return min(...at.map((b) => apart(a, b))) + 0.3 * min(1.5, ...others.map((o) => hypot(o[1] - x, o[2] - y))); }
        const h = atoms.push(['H', +spots[0][0].toFixed(3), +spots[0][1].toFixed(3), 0, 0]) - 1;
        bonds.push([c, h, 1, 0]); near[c].push(h); near.push([c]);
        order = [[h, 100]];
      }
      const [best] = order[0], z = { [best]: 1 };
      if (near[c].length === 4 && !cage) { // four groups: the one beside it goes the other way
        const between = (j) => near[c].some((k) => k !== j && k !== best && apart(angle(c, k), angle(c, best)) + apart(angle(c, k), angle(c, j)) < apart(angle(c, best), angle(c, j)) + 0.01);
        const next = order.find(([j, s]) => j !== best && s >= 35 && !between(j));
        if (next) z[next[0]] = -1;
      }
      const now = turn(atoms, c, near[c], z), swap = !want ? 1 : now === want ? 1 : -1;
      for (const j in z) { const b = bond(c, +j); if (b[0] !== c) [b[0], b[1]] = [b[1], b[0]]; b[3] = z[j] * swap > 0 ? WEDGE : HASH; }
    }
    return mol;
  }
  const open = (mol) => { const near = links(mol); return !mol.bonds.some(([a, b]) => ringSize(near, a, b)); };
  /** A hexagon stands on a corner or on a side, never in between. */
  function straighten(mol) {
    const near = links(mol), six = mol.bonds.filter(([a, b]) => ringSize(near, a, b) === 6).map(([a, b]) => 12 * atan2(mol.atoms[b][2] - mol.atoms[a][2], mol.atoms[b][1] - mol.atoms[a][1]));
    const [c, s] = [cos, sin].map((f) => six.reduce((t, a) => t + f(a), 0)), by = atan2(s, c) / 12;
    if (hypot(c, s) > 0.9 * six.length && abs(by) > 0.02) for (const a of mol.atoms) [a[1], a[2]] = [a[1] * cos(by) + a[2] * sin(by), a[2] * cos(by) - a[1] * sin(by)];
  }
  /** A chain runs on beyond a triple bond. If both ends turn to the same side of it, the part behind it is laid on the other side. */
  function unbend(mol) {
    const { atoms, bonds } = mol, near = links(mol), heavy = (i, but) => near[i].filter((j) => j !== but && !/^[HD]$/.test(atoms[j][0]));
    for (const [p, q, order] of bonds) {
      if (order !== 3 || ringSize(near, p, q)) continue;
      const [ends, next] = [[heavy(p, q), heavy(q, p)], []];
      if (ends.some((e) => e.length !== 1)) continue;
      for (const [[e], from] of [[ends[0], p], [ends[1], q]]) next.push(heavy(e, from).length === 1 ? heavy(e, from)[0] : -1);
      if (next.includes(-1)) continue;
      const [, x, y] = atoms[p], dx = atoms[q][1] - x, dy = atoms[q][2] - y, n = hypot(dx, dy), off = (i) => ((atoms[i][1] - x) * dy - (atoms[i][2] - y) * dx) / n; // how far from the line of the triple bond
      if (off(next[0]) * off(next[1]) <= 0) continue;
      const part = new Set([p, q]);
      for (const i of part) if (i !== p) near[i].forEach((j) => part.add(j));
      for (const i of part) { const d = off(i); atoms[i][1] -= (2 * d * dy) / n; atoms[i][2] += (2 * d * dx) / n; }
    }
  }
  /** An open chain lies flat: its longest chain runs from left to right, and what hangs on it points up. */
  function flat(mol, centers) {
    const { atoms } = mol, near = links(mol);
    let longest = [];
    const walk = (path) => {
      if (path.length > (longest[0]?.length ?? 2)) longest = [];
      if (path.length === (longest[0]?.length ?? path.length)) longest.push(path);
      for (const j of near[path.at(-1)]) if (!path.includes(j) && !/^[HD]$/.test(atoms[j][0])) walk([...path, j]);
    };
    atoms.forEach((a, i) => { if (!/^[HD]$/.test(a[0])) walk([i]); });
    const steps = (path) => path.slice(2).map((j, k) => atan2(atoms[j][2] - atoms[path[k]][2], atoms[j][1] - atoms[path[k]][1]));
    const worth = (path) => path.reduce((s, i) => s + (carbon(atoms[i][0]) ? 0.02 : 0) + (centers.has(i) ? 0.1 : 0), 0);
    const [best] = longest.filter((path) => path.length > 2 && steps(path).every((a) => apart(a, steps(path)[0]) < 0.12)).sort((p, q) => worth(q) - worth(p));
    if (!best) return; // a chain with a bend in it stays as it is
    mol.flat = true;
    const way = steps(best);
    const [c, s] = [cos(way[0]), sin(way[0])];
    for (const a of atoms) [a[1], a[2]] = [a[1] * c + a[2] * s, a[2] * c - a[1] * s];
    const down = best.reduce((sum, i) => sum + near[i].filter((j) => !best.includes(j)).reduce((t, j) => t + (carbon(atoms[j][0]) ? 1 : 2) * sign(atoms[j][2] - atoms[i][2]), 0), 0);
    if (down > 0) for (const a of atoms) a[2] = -a[2];
  }

  // ---------- one orientation from step to step ----------
  const level = (x, y) => { const d = ((atan2(y, x) * 6) / PI + 12) % 1; return min(d, 1 - d) < 0.12; }; // a bond as in a hexagon or a zigzag that stands upright
  const levels = ({ atoms, bonds }) => bonds.map(([p, q]) => [atoms[q][1] - atoms[p][1], atoms[q][2] - atoms[p][2]]).filter(([x, y]) => level(x, y));
  const upright = (mol) => levels(mol).length > min(4, 0.6 * mol.bonds.length);
  /** A turn that suits the molecule: a flat chain can only turn over, and what stands upright goes on to the next upright place. */
  const settle = (mol, angle, unit = mol.flat ? PI : PI / 6, stands = upright(mol)) => { const step = Math.round(angle / unit) * unit; return unit > 1 || stands || abs(angle - step) < 0.1 ? step : angle; };
  const turned = ([x, y], angle, mirror) => [mirror * x * cos(angle) - y * sin(angle), mirror * x * sin(angle) + y * cos(angle)];
  /** How to turn (and mirror) molecule b so that it lies on a: a skeleton keeps its place through a reaction, and one sees at once what has changed.
      Every bond of b is laid on every bond of a, and the way in which most of the two molecules agree wins. `on` is the atom of a where each atom of b lies. */
  function overlay(a, b, fixed) {
    const [A, B] = [a, b].map(({ atoms, bonds }) => {
      const near = links({ atoms, bonds }), name = atoms.map(([el]) => group(el)?.[0] ?? el);
      const far = atoms.map((x, i) => (x[3] || x[4] || near[i].some((j) => !carbon(name[j])) || bonds.some(([p, q, order]) => order > 1 && (p === i || q === i)) ? 0 : 9)); // bonds to the nearest place where something can react; an H that is written out is one
      for (let k = 0; k < 9; k++) for (const [p, q] of bonds) { far[p] = min(far[p], far[q] + 1); far[q] = min(far[q], far[p] + 1); }
      const mean = (list) => list.reduce((t, x) => t + x[1], 0) / (list.length || 1);
      const order = atoms.map(() => []); // order[p][q]: the bond between two atoms, if there is one
      for (const [p, q, n] of bonds) order[p][q] = order[q][p] = n;
      return { atoms, bonds, near, name, far, order, carbon: name.map(carbon), at: atoms.map(([, x, y]) => [x, y]), side: mean(atoms.filter((_, i) => !far[i])) - mean(atoms) }; // side: is that place on the left or on the right?
    });
    /** A symmetrical ring fits in two ways. In the right one, the centers that do not react keep their hand, and so their wedges. */
    const hands = (on) => {
      let sum = 0;
      for (const [c, y] of b.centers ?? []) {
        const x = a.centers?.get(on[c]);
        if (!x) continue;
        const long = max(x.near.length, y.near.length), [p, q] = [x.near, y.near.map((j) => on[j])].map((l) => (l.length < long ? [...l, 'H'] : l));
        const [old, fresh] = [p.filter((i) => !q.includes(i)), q.filter((i) => !p.includes(i))];
        if (old.length > 1 || fresh.length > 1) continue;
        const order = q.map((i) => p.indexOf(p.includes(i) ? i : old[0])), odd = order.flatMap((i, k) => order.slice(k + 1).filter((j) => j < i)).length % 2;
        const stays = !old.length || A.name[old[0]] === B.name[y.near[q.findIndex((i) => !p.includes(i))]]; // where a new group comes in, the center may turn over
        sum += (odd ? -1 : 1) * x.turn * y.turn * (!stays ? 0.1 : B.far[c] > 1 ? 0.6 : 0.3);
      }
      return sum;
    };
    const rows = levels(b), stands = upright(b), straight = A.bonds.some(([, , order]) => order === 3); // a triple bond is straight, so nothing lies on it: there only the side counts
    const leaning = new Map();
    const askew = (angle, mirror) => { // how many bonds of b would no longer stand upright
      const key = angle + 10 * mirror;
      if (!leaning.has(key)) leaning.set(key, rows.filter((v) => !level(...turned(v, angle, mirror))).length);
      return leaning.get(key);
    };
    const agreement = (on, angle, mirror) => {
      const same = new Set();
      let fit = hands(on) - (stands ? 0.35 * askew(angle, mirror) : 0);
      for (const [p, q, order] of B.bonds) {
        const there = on[p] >= 0 && A.order[on[p]][on[q]];
        if (!there) continue;
        if (there === order) fit += 0.06;
        const [one, two] = [A.name[on[p]] === B.name[p], A.name[on[q]] === B.name[q]];
        fit += one && two ? 1 : 0.4; // one group in the place of another
        if (one) same.add(p);
        if (two) same.add(q);
      }
      for (const n of same) {
        const i = on[n];
        fit += max(0, 0.3 - 0.15 * abs(A.far[i] - B.far[n])) + (B.carbon[n] ? 0 : A.atoms[i][0] === B.atoms[n][0] ? 0.8 : 0.4);
        const alone = B.near[n].filter((k) => on[k] < 0), others = alone.length ? A.near[i].filter((k) => !on.includes(k)) : [];
        for (const q of alone) { // the same group may point a little elsewhere; a new one belongs where the old structure reacts
          const k = others.findIndex((r) => A.name[r] === B.name[q]);
          if (k >= 0) others.splice(k, 1);
          fit += k >= 0 ? 0.9 : A.far[i] ? 0 : 0.3;
        }
      }
      return fit;
    };
    const tried = new Set();
    let best = { fit: 0 }, still = best; // `still`: without turning it
    const lie = (mirror, angle, i, j) => { // atom j of b on atom i of a
      const c = cos(angle), s = sin(angle), x = (p) => mirror * p[0] * c - p[1] * s, y = (p) => mirror * p[0] * s + p[1] * c; // as in turned()
      const ox = A.at[i][0] - x(B.at[j]), oy = A.at[i][1] - y(B.at[j]);
      const key = ((Math.round(angle * 20) * 4096 + Math.round(ox * 4)) * 4096 + Math.round(oy * 4)) * 2 + (mirror > 0 ? 1 : 0);
      if (tried.has(key)) return;
      tried.add(key);
      const on = B.at.map((p) => { // the atom of a that is less than 0.35 away
        const px = x(p) + ox, py = y(p) + oy;
        for (let k = 0; k < A.at.length; k++) if ((A.at[k][0] - px) ** 2 + (A.at[k][1] - py) ** 2 < 0.1225) return k;
        return -1;
      });
      const side = max(-1, min(1, A.side * B.side * mirror * c)), agree = agreement(on, angle, mirror);
      const fit = !b.flat ? agree : straight ? 0.15 * agree + 2 * side : agree + 0.3 * side - (c < 0 ? 0.6 : 0); // the groups on a chain point up if they can
      if (mirror > 0 && abs(angle) < 0.05 && !(fit <= still.fit && still.on)) still = { fit, on };
      const less = fit - 0.02 * abs(angle) - (mirror < 0 ? 0.03 : 0); // of two equal ways the smaller change
      if (!fixed && less > best.fit) best = { fit: less, on, angle, mirror };
    };
    if (b.flat) { for (const mirror of [1, -1]) for (const angle of [0, PI]) A.name.forEach((el, i) => B.name.forEach((x, j) => { if (x === el) lie(mirror, angle, i, j); })); }
    else for (const mirror of [1, -1]) for (const [j, l] of B.bonds) for (const pair of A.bonds) for (const [i, k] of [pair, [pair[1], pair[0]]]) {
      if (A.name[i] !== B.name[j] || A.name[k] !== B.name[l]) continue;
      const way = (at, p, q, m) => atan2(at[q][1] - at[p][1], m * (at[q][0] - at[p][0])), angle = settle(b, way(A.at, i, k, 1) - way(B.at, j, l, mirror), PI / 6, stands);
      lie(mirror, atan2(sin(angle), cos(angle)), i, j);
    }
    return best.fit > still.fit + 0.05 && best.fit > (b.flat ? 0 : 2.5) ? best : still;
  }
  /** Do both name the same atoms in the same order, as two resonance forms do? */
  const twins = (a, b) => { const [p, q] = [a, b].map((m) => [m.atoms.map(([el]) => el), m.bonds.map(([i, j]) => [min(i, j), max(i, j)].join('-')).sort()].join('|')); return p === q; };
  /** The same as overlay() for twins: here every atom keeps its own place, and only the electrons have moved. */
  function onto(a, b) {
    const [A, B] = [a, b].map(({ atoms }) => { const mid = (k) => atoms.reduce((t, x) => t + x[k], 0) / atoms.length, [mx, my] = [mid(1), mid(2)]; return atoms.map((x) => [x[1] - mx, x[2] - my]); });
    const best = (unit) => {
      const [plain, mirrored] = [1, -1].map((mirror) => {
        const [c, s] = B.reduce(([c, s], [x, y], i) => [c + mirror * x * A[i][0] + y * A[i][1], s + mirror * x * A[i][1] - y * A[i][0]], [0, 0]), angle = settle(b, atan2(s, c), unit);
        return { mirror, angle, off: B.reduce((t, p, i) => { const [x, y] = turned(p, angle, mirror); return t + hypot(x - A[i][0], y - A[i][1]); }, 0) / B.length };
      });
      return mirrored.off < plain.off - 0.02 ? mirrored : plain;
    };
    const close = best(PI / 6); // where a triple bond was straight, the two do not fit; then a flat chain stays flat
    return { ...(b.flat && close.off > 0.2 ? best(PI) : close), on: B.map((_, i) => i), fit: 99 };
  }
  const lay = (mol, { angle, mirror }) => { for (const a of mol.atoms) [a[1], a[2]] = turned(a.slice(1, 3), angle, mirror); };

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
    const steps = n > 3 ? ring.filter((_, i) => i % 2 === 0) : ring, clear = steps.map((a) => free(a, taken));
    let best = [], top = -1;
    const go = (from, chosen, room) => {
      if (room <= top - 0.09) return;
      if (chosen.length === n) {
        const score = room + chosen.reduce((s, a) => s + (Math.round((a * 180) / PI) % 90 === 0 ? 0.02 : 0), 0);
        if (score > top) { top = score; best = chosen; }
        return;
      }
      for (let i = from; i < steps.length; i++) go(i + 1, [...chosen, steps[i]], min(room, clear[i], free(steps[i], chosen)));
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
    const nodes = atoms.map((a) => ({ el: a[0], x: ox + a[1] * options.bond, y: oy + a[2] * options.bond, charge: a[3], radical: a[4], near: [], used: 0, raw: a }));
    bonds.forEach(([a, b, order]) => { for (const [p, q] of [[a, b], [b, a]]) { nodes[p].near.push(q); nodes[p].used += order > 3 ? 0 : order; } });
    bonds.forEach(([a, b, order]) => { if (order > 3) nodes[a].radical = nodes[b].radical = 0; }); // partial bonds leave no single electrons
    nodes.forEach((n, i) => {
      n.dirs = n.near.map((j) => atan2(nodes[j].y - n.y, nodes[j].x - n.x));
      const shown = n.el !== 'C' || options.all || options.show.has(i) || !n.near.length;
      if (!shown) return;
      const G = group(n.el), h = n.el === 'H' || G ? 0 : hydrogens(n.raw, n.used);
      const main = G ? G[0] : n.el, tail = G ? G[1].replace(/\d+/g, '_$&') : h ? 'H' + (h > 1 ? `_${h}` : '') : '';
      const wm = wide(main, LABEL, false), wt = wide(tail, LABEL, false);
      const side = !tail ? 'right' : !n.near.length && !G && (options.faces > 0 || (!options.faces && /^(O|S|F|Cl|Br|I)$/.test(main))) ? 'left' // H2O and HBr, but NH3 and CH4
        : [['right', 0], ['left', PI], ['up', -PI / 2], ['down', PI / 2]].slice(0, G ? 2 : 4).map(([s, a], k) => [s, min(free(a, n.dirs), 1.2) - k * 0.05]).sort((p, q) => q[1] - p[1])[0][0];
      n.box = { x: 0, y: 0, w: wm, h: 11 };
      n.full = side === 'right' ? { x: wt / 2, y: 0, w: wm + wt, h: 12 } : side === 'left' ? { x: -wt / 2, y: 0, w: wm + wt, h: 12 } : { x: 0, y: side === 'up' ? -6.5 : 6.5, w: max(wm, wt), h: 25 };
      if (tail) n.dirs.push({ right: 0, left: PI, up: -PI / 2, down: PI / 2 }[side]);
      if (tail) n.tail = { x: n.x + ({ right: 1, left: -1 }[side] ?? 0) * (wm + wt) / 2, y: n.y + ({ up: -13, down: 13 }[side] ?? 0), w: wt, h: 12 };
      const color = options.mark.has(i) ? 'move' : 'ink', before = side === 'left' ? backwards(tail) : '';
      const word = rich(before && n.el === 'N3' ? 'N_3' : before + main + (side === 'right' ? tail : ''), false);
      n.draw = () => {
        const [cx, cy] = [n.x + n.full.x, n.y + n.full.y];
        sheet.put(`<text class="atom-${start + i}" fill="var(--${color})" font-size="${LABEL}"${before ? ' text-anchor="end"' : ''} x="${f(n.x + (before ? wm : -wm) / 2)}" y="${f(n.y + 5)}">${word}</text>`, [cx - n.full.w / 2, cy - n.full.h / 2], [cx + n.full.w / 2, cy + n.full.h / 2]);
        if (side === 'up' || side === 'down') sheet.put(`<text fill="var(--${color})" font-size="${LABEL}" text-anchor="middle" x="${f(n.x)}" y="${f(n.y + 5 + (side === 'up' ? -13 : 13))}">${rich(tail, false)}</text>`);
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
    const gaps = (a, b) => (!options.depth ? [] : bonds.flatMap(([c, d]) => { // where bonds pass in front of this one, as parts of its length
      if ([a, b].includes(c) || [a, b].includes(d)) return [];
      const [A, B, C, D] = [a, b, c, d].map((i) => nodes[i]), [x, y, u, v] = [B.x - A.x, B.y - A.y, D.x - C.x, D.y - C.y], cross = x * v - y * u;
      const t = ((C.x - A.x) * v - (C.y - A.y) * u) / cross, w = ((C.x - A.x) * y - (C.y - A.y) * x) / cross, z = options.depth;
      return t > 0.02 && t < 0.98 && w > 0.02 && w < 0.98 && z[a] + t * (z[b] - z[a]) < z[c] + w * (z[d] - z[c]) ? [[t, (2.7 * hypot(u, v)) / abs(cross)]] : [];
    }));
    bonds.forEach(([a, b, order, stereo], k) => {
      const A = nodes[a], B = nodes[b], dir = atan2(B.y - A.y, B.x - A.x), ux = cos(dir), uy = sin(dir), nx = -uy, ny = ux;
      const end = (n, d) => { if (!n.box) return [n.x, n.y]; const [x, y] = leave({ ...n.box, x: 0, y: 0 }, d, 2.5, 0); return [n.x + x, n.y + y]; };
      const [x1, y1] = end(A, dir), [x2, y2] = end(B, dir + PI);
      const color = options.fresh.has(`${min(a, b)}-${max(a, b)}`) ? 'stroke:var(--move);stroke-width:2.4px;' : '';
      const seg = (off, cut1 = 0, cut2 = 0) => {
        const [px, py, qx, qy] = [x1 + nx * off + ux * cut1, y1 + ny * off + uy * cut1, x2 + nx * off - ux * cut2, y2 + ny * off - uy * cut2], at = (t) => `${f(px + t * (qx - px))},${f(py + t * (qy - py))}`;
        let d = `M${at(0)}`;
        for (const [t, w] of gaps(a, b).sort((p, q) => p[0] - q[0])) d += ` L${at(max(0, t - w))} M${at(min(1, t + w))}`;
        stroke(`${d} L${at(1)}`, k, a, b, color);
      };
      if (order === 1 && (stereo === WEDGE || stereo === HASH)) {
        // the wide end is cut along the bonds that go on from there, so that they meet without a step
        const on = B.box ? [] : B.near.filter((i) => i !== a).map((i) => [nodes[i].x - B.x, nodes[i].y - B.y]);
        const corner = (side) => {
          const [dx, dy] = [x2 + side * nx * WIDE - x1, y2 + side * ny * WIDE - y1]; // along the edge of the wedge
          const [ex, ey] = on.length === 1 ? on[0] : on.find(([x, y]) => side * (x * nx + y * ny) > 1) ?? [nx, ny], cross = dx * ey - dy * ex;
          const t = abs(cross) < 1 ? 1 : max(0.8, min(1.2, ((x2 - x1) * ey - (y2 - y1) * ex) / cross));
          return [x1 + t * dx, y1 + t * dy];
        };
        const [p, q] = [corner(1), corner(-1)], long = hypot(x2 - x1, y2 - y1);
        if (stereo === WEDGE) stroke(`M${f(x1)},${f(y1)} L${p.map(f)} L${f(x2)},${f(y2)} L${q.map(f)} Z`, k, a, b, 'fill:var(--ink);stroke-width:.5px;stroke-linejoin:round;');
        else {
          const n = max(4, Math.round((long - FIRST) / STEP)), last = on.length ? 1 - 1.2 / long : 1;
          for (let i = 0; i <= n; i++) { const t = FIRST / long + (last - FIRST / long) * (i / n), w = 0.5 + (WIDE - 0.5) * t, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t; stroke(`M${f(x + nx * w)},${f(y + ny * w)} L${f(x - nx * w)},${f(y - ny * w)}`, k, a, b, `stroke-width:${THICK}px;`); }
        }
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
      const [, word, rest] = /^(lp|tag|mark|show|new|flip|rot|all|ts|at(?=\s+-?[\d.]))(?:\s+(.*))?$/.exec(part) ?? [];
      const list = (rest ?? '').split(',').map((s) => s.trim());
      if (word === 'lp' || word === 'tag') list.forEach((s) => { const [i, v] = s.split(':'); o[word][+i] = v; });
      else if (word === 'mark' || word === 'show') list.forEach((s) => o[word].add(+s));
      else if (word === 'new') list.forEach((s) => o.fresh.add(s.split('-').sort((a, b) => a - b).join('-')));
      else if (word === 'flip') o.flip = rest;
      else if (word === 'at') { o.at = rest.split(/\s+/).map((s) => s.split(',').map(Number)); o.space = o.at.some((p) => p.length > 2); } // x to the right, y up, z towards you, in lengths of a bond
      else if (word === 'rot') o.rot = (+rest * PI) / 180;
      else if (word) o[word] = true;
      else o.caption += (o.caption && '; ') + part;
    }
    return o;
  }

  // ---------- schemes: molecules, "+", arrows, lone pairs, charges, curved arrows ----------
  /** The structures, signs and curved arrows of one line. `side` counts the arrows before a structure, `by` is the sign before it. */
  function read(line) {
    const parts = [], curved = [];
    let side = 0, half = false, inArrows = false, by = '';
    for (const token of line.match(/[^\s{}]+(?:\{[^{}]*\})?|\{[^{}]*\}/g) ?? []) {
      const [, head, inner = ''] = /^([^{]*)(?:\{(.*)\})?$/.exec(token);
      if (head === '|') inArrows = true;
      else if (inArrows) { if (head === 'half') half = true; else curved.push(head); } // half: arrows for single electrons, with one barb; longer bonds leave room for them
      else if (/^(?:\+|<->|<=>|->|=>)$/.test(head)) { parts.push({ sign: head, inner }); by = head; if (head !== '+') side++; }
      else parts.push({ head, inner, side, by });
    }
    return { parts, curved, half, structures: parts.filter((p) => !p.sign) };
  }
  /** `lines`: all lines of the figure. `before`: the structures of the line above, where they stand. */
  async function scheme(text, { lines = [text], before = [] } = {}) {
    const sheet = new Sheet(), row = [], mols = [], { parts, curved, half, structures } = read(text);
    // a small molecule turns its atom to where its electrons go: H2O and H2N to the right, OH2 and NH2 to the left
    const faces = {};
    for (const [, i, j, k] of text.matchAll(/(?<=\s)(\d+):[\d-]+>(\d+):[\d-]+(?:\+(\d+):)?/g)) faces[i] ||= sign([j, k].map((n) => (n ?? i) - i).find(Boolean) ?? 0);
    // Curved arrows were drawn for the way their structures stand, so these stay. The others follow the structures before them.
    const held = new Set(lines.map(read).flatMap((l) => l.curved.flatMap((c) => [...c.matchAll(/(\d+):/g)].map((m) => l.structures[m[1]]?.head))));
    for (const m of structures) { m.o = options(m.inner); m.mol = await molecule(m.head); m.centers = m.mol.centers = centersOf(m.mol); m.open = open(m.mol); }
    for (const m of structures) {
      const { mol, centers, o, head } = m;
      if (o.at) {
        if (o.at.length !== mol.atoms.length) fail(`${head} has ${mol.atoms.length} atoms, but there are ${o.at.length} places`);
        o.at.forEach(([px, py], i) => { mol.atoms[i][1] = px; mol.atoms[i][2] = -py; });
      } else {
        if (!held.has(head)) unbend(mol);
        if (!m.open) straighten(mol);
        else if (centers.size || !held.has(head)) flat(mol, centers);
      }
      for (const a of mol.atoms) {
        const [p, q] = [a[1] * cos(o.rot) + a[2] * sin(o.rot), -a[1] * sin(o.rot) + a[2] * cos(o.rot)];
        a[1] = o.flip?.includes('x') ? -p : p; a[2] = o.flip?.includes('y') ? -q : q;
      }
      const from = structures[structures.indexOf(m) - 1]?.mol, straight = (x) => x.bonds.filter((b) => b[2] === 3).map((b) => [min(b[0], b[1]), max(b[0], b[1])].join('-')).join();
      if (m.by === '<->' && !o.at && !o.flip && !o.rot && twins(from, mol) && straight(from) === straight(mol)) { // a resonance form has every atom in the same place
        mol.atoms.forEach((a, i) => { [, a[1], a[2]] = from.atoms[i]; });
        m.like = { mol: from, on: mol.atoms.map((_, i) => i) };
        continue;
      }
      const given = o.at || o.flip || o.rot || held.has(head), others = m.side ? structures.filter((p) => p.side === m.side - 1) : before;
      // of the line above only the same molecule counts
      m.like = others.filter((p) => m.side || p.head === head).map((p) => ({ mol: p.mol, ...(twins(p.mol, mol) ? onto(p.mol, mol) : overlay(p.mol, mol, given)) })).filter((p) => p.on).sort((p, q) => q.fit - p.fit)[0];
      if (m.like?.mirror && !given) lay(mol, m.like);
    }
    let x = 0;
    const reacts = curved.length || parts.some((p) => p.sign && p.sign !== '+'); // without any arrow the line is a list of structures, and a plus would say that they react
    for (const m of parts) {
      if (m.sign === '+') { if (reacts) row.push({ kind: '+', x: x + 5 }); x += 10 + GAP; continue; }
      if (m.sign) {
        const [above, below] = [0, 1].map((k) => (m.inner.split(/\s*\|\s*/)[k] ?? '').split(/\s+\/\s+/).map((s) => s.trim()).filter(Boolean));
        const length = max(48, ...[...above, ...below].map((s) => wide(s) + 16));
        row.push({ kind: m.sign, above, below, length, x });
        x += length + GAP;
        continue;
      }
      const { o, mol, centers, head } = m;
      o.faces = faces[mols.length] ?? 0;
      o.bond = half ? 37 : BOND;
      if (!o.space) wedges(mol, centers, m.like);
      else { // a cage seen in space needs no wedges, but it has to be the right one of two mirror images
        const near = links(mol), mirrored = o.flip?.length === 1 ? -1 : 1;
        o.depth = o.at.map(([, , z = 0]) => z);
        for (const [c, x] of centers) if (x.turn * mirrored !== sense(near[c].map((j) => [mol.atoms[j][1] - mol.atoms[c][1], mol.atoms[j][2] - mol.atoms[c][2], o.depth[j] - o.depth[c]]))) fail(`atom ${c} of ${head} turns the other way in these places`);
        for (const b of mol.bonds) if (b[3] === WEDGE || b[3] === HASH) b[3] = 0;
      }
      if (mol.bonds.some(([a, b, , stereo]) => stereo && [a, b].every((i) => mol.atoms[i][0] !== 'C' || o.show.has(i) || o.all))) o.bond *= 1.25; // a wedge between two letters needs room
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
      const pair = /^(\d+):(\d+)\+(\d+):(\d+)$/.exec(ref)?.slice(1).map(Number); // between two atoms, where two single electrons meet
      if (pair) { const [p, q] = [mols[pair[0]]?.nodes[pair[1]], mols[pair[2]]?.nodes[pair[3]]]; if (!p || !q) fail(`cannot read the arrow end ${ref}`); const x = (p.x + q.x) / 2, y = (p.y + q.y) / 2 - 11; return { x, y: row.some((it) => it.kind === '+' && abs(it.x - x) < 14) ? min(y, -15) : y }; }
      const m = /^(\d+):(\d+)(?:-(\d+))?$/.exec(ref) ?? fail(`cannot read the arrow end ${ref}`);
      const nodes = mols[+m[1]]?.nodes ?? fail(`there is no structure number ${m[1]}`), a = nodes[+m[2]] ?? fail(`structure ${m[1]} has no atom ${m[2]}`);
      if (!m[3]) return { x: a.x, y: a.y, atom: a };
      const b = nodes[+m[3]] ?? fail(`structure ${m[1]} has no atom ${m[3]}`);
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, ends: [a, b] };
    };
    const arrows = curved.map((s) => {
      const m = /^([\d:+-]+)>([\d:+-]+)(?:~(-?[\d.]+))?$/.exec(s) ?? fail(`cannot read the curved arrow ${s}`);
      return { from: point(m[1]), to: point(m[2]), bend: m[3] ? +m[3] : 0.4 };
    });
    for (const { from, to, bend } of arrows) if (to.atom) (to.atom.incoming ??= []).push(atan2(from.y - to.y - sign(bend) * 0.8 * abs(from.x - to.x), from.x - to.x));

    const things = row.filter((it) => it.kind === '+').map((it) => ({ x: it.x, y: 0, w: 11, h: 11 })); // what a curved arrow should not run over
    for (const m of mols) {
      let low = m.low;
      m.nodes.forEach((n, i) => {
        if (n.box) things.push({ x: n.x, y: n.y, w: n.box.w, h: 12, n });
        if (n.tail) things.push(n.tail);
        const taken = [...n.dirs], pairs = spread(taken, +(m.o.lp[i] ?? 0));
        n.pairs = pairs.map((a) => {
          const [dx, dy] = leave(n.box, a, 4.2, 8), [px, py] = [n.x + dx, n.y + dy];
          for (const s of [2.95, -2.95]) sheet.put(`<circle cx="${f(px - s * sin(a))}" cy="${f(py + s * cos(a))}" fill="var(--ink)" r="1.5"></circle>`, [px - s * sin(a), py + s * cos(a)]);
          low = max(low, py + 4);
          return [px, py];
        });
        taken.push(...pairs);
        const slot = (others, prefer) => ring.reduce((best, a) => { const s = min(free(a, others), 1.2) - 0.12 * apart(a, prefer); return s > best[1] ? [a, s] : best; }, [0, -9])[0];
        if (n.radical) { const a = slot(taken, m.o.faces < 0 && !n.near.length ? 0.9 - PI : -0.9), [dx, dy] = leave(n.box, a, 4.5, 8); n.dot = [n.x + dx, n.y + dy]; sheet.put(`<circle cx="${f(n.x + dx)}" cy="${f(n.y + dy)}" fill="var(--ink)" r="2"></circle>`, [n.x + dx, n.y + dy]); taken.push(a); }
        if (n.charge) {
          const a = slot([...taken, ...(n.incoming ?? [])], -0.9), [dx, dy] = leave(n.box, a, pairs.length ? 9 : 7.5, 11.8), [px, py] = [n.x + dx, n.y + dy];
          things.push({ x: px, y: py, w: 10, h: 10, n });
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
      if (m.o.caption) {
        sheet.text((m.left + m.right) / 2, low + 16, m.o.caption, { size: SMALL, color: 'muted', auto: false });
        things.push({ x: (m.left + m.right) / 2, y: low + 12, w: wide(m.o.caption, SMALL), h: 10 });
      }
    }

    for (const { from, to, bend } of arrows) {
      let { x: sx, y: sy } = from, { x: tx, y: ty } = to, gap = 3, around = null;
      const dot = half && from.atom?.dot;
      if (dot || from.atom?.pairs.length) {
        const [px, py] = dot || from.atom.pairs.reduce((p, q) => (hypot(q[0] - tx, q[1] - ty) < hypot(p[0] - tx, p[1] - ty) ? q : p)), n = hypot(px - sx, py - sy);
        if (to.ends?.includes(from.atom)) { // from a lone pair to a bond of the same atom: around its letter, not through it
          const long = hypot(tx - sx, ty - sy), [ux, uy] = [(px - sx) / n + (tx - sx) / long, (py - sy) / n + (ty - sy) / long], u = hypot(ux, uy);
          if (u > 0.35) around = [sx + (ux / u) * 30, sy + (uy / u) * 30];
        }
        [sx, sy, gap] = dot ? [px, py, 4] : [px + ((px - sx) / n) * 3, py + ((py - sy) / n) * 3, 0];
      }
      const chord = hypot(tx - sx, ty - sy) || 1, box = to.atom?.full;
      let nx = (ty - sy) / chord, ny = -(tx - sx) / chord;
      if (ny > 1e-6 || (abs(ny) <= 1e-6 && nx > 0)) [nx, ny] = [-nx, -ny];
      const way = (bend) => {
        const bow = sign(bend) * max(abs(bend) * chord, 16), [qx, qy] = around ?? [(sx + tx) / 2 + nx * bow, (sy + ty) / 2 + ny * bow], out = atan2(qy - sy, qx - sx);
        const back = atan2(qy - ty - (box?.y ?? 0), qx - tx - (box?.x ?? 0)), [dx, dy] = leave(box, back, 7, to.atom ? 8 : 5);
        return [sx + gap * cos(out), sy + gap * sin(out), qx, qy, tx + dx, ty + dy];
      };
      const over = ([ax, ay, bx, by, cx, cy]) => { // how much of it runs over letters, charges and signs
        let sum = 0;
        for (let t = 0; t <= 1; t += 0.02) {
          const [x, y] = [[ax, bx, cx], [ay, by, cy]].map(([p, q, r]) => (1 - t) ** 2 * p + 2 * t * (1 - t) * q + t * t * r);
          if (things.some((o) => o.n !== from.atom && o.n !== to.atom && abs(x - o.x) < o.w / 2 && abs(y - o.y) < o.h / 2)) sum++;
        }
        return sum > 1 ? sum : 0;
      };
      // if it runs over something: a little rounder, or else on the other side
      const tries = around ? [bend] : [bend, ...[0.12, 0.24, 0.36, 0.5].map((d) => bend + sign(bend) * d), -bend, ...[0.15, 0.3].map((d) => -bend - sign(bend) * d)];
      let best = way(bend), least = over(best);
      for (const b of tries) { if (!least) break; const other = way(b), n = over(other); if (n < least) [best, least] = [other, n]; }
      const [ax, ay, qx, qy, ex, ey] = best;
      [sx, sy] = [ax, ay];
      const a = atan2(ey - qy, ex - qx), ux = cos(a), uy = sin(a), hx = ex + 4 * ux, hy = ey + 4 * uy;
      const out1 = (qx - sx) * (ey - sy) - (qy - sy) * (ex - sx) > 0 ? 1 : -1, barb = `${f(hx - 8.5 * ux - out1 * 5 * uy)},${f(hy - 8.5 * uy + out1 * 5 * ux)}`; // on the outside of the bend
      const wing = (s) => `${f(hx - 7.5 * ux - s * 3.4 * uy)},${f(hy - 7.5 * uy + s * 3.4 * ux)}`;
      sheet.put(`<path d="M${f(sx)},${f(sy)} Q${f(qx)},${f(qy)} ${f(ex)},${f(ey)}" fill="none" stroke="var(--arrow)" stroke-linecap="round" stroke-width="1.35"></path><path d="M${f(hx)},${f(hy)} ${half ? `L${barb} L${f(ex)},${f(ey)} Z` : `L${wing(1)} L${f(ex)},${f(ey)} L${wing(-1)} Z`}" fill="var(--arrow)"></path>`, [hx, hy], [(sx + 2 * qx + ex) / 4, (sy + 2 * qy + ey) / 4]);
    }
    const svg = sheet.svg(text.replace(/\s\|\s+(?:half\s+)?\d+:.*$/, '').replace(/(->|<->|<=>|=>)\{([^}]*)\}/g, '$1 ($2)').replace(/\{([^}]*)\}/g, (_, s) => (options(s).caption ? ` (${options(s).caption})` : '')));
    return { svg, placed: structures };
  }

  // ---------- Newman projections: newman front=CH3,H,H back=CH3,H,H turn=180 {Anti} ----------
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
    sheet.put(`<text fill="var(--muted)" font-size="${SMALL}" text-anchor="middle" transform="translate(-5 ${f((floor - H) / 2)}) rotate(-90)">${say('Energy')}</text>`, [-16, 0]);
    sheet.text((4 + right) / 2, floor + 16, caption || say('Reaction progress'), { size: SMALL, color: 'muted', auto: false });
    return sheet.svg(`Energy diagram: ${curves[0].map(([v, s]) => `${s.replace('\\', ' ')} ${v}`).join(', ')}. ${caption}`);
  }

  // ---------- IR spectra: ir 3350 broad strong O–H; 1715 strong C=O {A carboxylic acid} ----------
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
    sheet.text(W / 2, base + 34, `${say('Wavenumber')} (cm^{−1})`, { size: SMALL, color: 'muted', auto: false });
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

  /** One line of text to { svg: its markup, placed: its structures }. `figure`: { lines, before }, see scheme(). */
  window.drawFigure = async (text, figure) => {
    const kind = { newman, chair, energy, ir, orbital }[text.split(/\s/, 1)[0]];
    return kind ? { svg: kind(text), placed: [] } : scheme(text, figure);
  };
  /** What a structure looks like before it is drawn, for tests: its atoms, places and bonds. */
  window.drawFigure.look = async (smiles) => { const mol = await molecule(smiles), centers = centersOf(mol); if (centers.size && open(mol)) flat(mol, centers); return wedges(mol, centers); };
})();
