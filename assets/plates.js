/* The pictures of the styles. Each one is computed here, from an equation, a structure or a simple rule of growth, so it needs no
   image file, is sharp at every size, and takes its colors from the style (--p0 to --p6), in the light and in the dark. Every
   course gets its own version. The left side stays quiet, because titles stand there.
   theme.js names the picture of each style in its list, and loads this file when that style is worn. */
window.plates = (() => {
  const W = 1200, H = 400, TAU = Math.PI * 2;
  const f = (x) => Math.round(x * 10) / 10;
  /** Random numbers that are the same every time for the same course. */
  const dice = (seed) => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const seedOf = (words) => { let h = 2166136261; for (const c of words) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; };
  /** Smooth noise in one or two dimensions, about -1 to 1, with finer and finer detail. */
  const noise = (r, size = 64) => {
    const n = Array.from({ length: size * size }, () => r() * 2 - 1), at = (x, y) => n[((y % size) + size) % size * size + ((x % size) + size) % size], ease = (t) => t * t * (3 - 2 * t);
    const one = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j); return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v; };
    return (x, y = 0, depth = 4) => { let sum = 0, part = .5; for (let k = 0; k < depth; k++) { sum += one(x, y) * part; x = x * 2 + 17.3; y = y * 2 + 9.1; part /= 2; } return sum; };
  };
  const line = (points) => 'M' + points.map(([x, y]) => `${f(x)} ${f(y)}`).join('L');
  /** A soft curve through the middle of each pair of points. */
  const curve = (p) => `M${f(p[0][0])} ${f(p[0][1])}` + p.slice(1, -1).map(([x, y], i) => `Q${f(x)} ${f(y)} ${f((x + p[i + 2][0]) / 2)} ${f((y + p[i + 2][1]) / 2)}`).join('') + `L${f(p.at(-1)[0])} ${f(p.at(-1)[1])}`;
  const ring = (x, y, r) => `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0`;

  /** The lines where a field has one value: marching squares on a grid of values. */
  const sample = (nx, ny, step, value) => Array.from({ length: ny + 1 }, (_, j) => Array.from({ length: nx + 1 }, (_, i) => value(i * step, j * step)));
  const levels = (grid, step) => {
    const ny = grid.length - 1, nx = grid[0].length - 1;
    return (level) => {
      const next = new Map(), side = (i, j, k) => { // where the line crosses a side of a square
        const [a, b, x0, y0, x1, y1] = k === 0 ? [grid[j][i], grid[j][i + 1], i, j, i + 1, j] : k === 1 ? [grid[j][i + 1], grid[j + 1][i + 1], i + 1, j, i + 1, j + 1] : k === 2 ? [grid[j + 1][i], grid[j + 1][i + 1], i, j + 1, i + 1, j + 1] : [grid[j][i], grid[j + 1][i], i, j, i, j + 1];
        const t = (level - a) / (b - a);
        return [`${x0},${y0},${x1 - x0}`, [(x0 + (x1 - x0) * t) * step, (y0 + (y1 - y0) * t) * step]];
      };
      const link = (p, q) => next.set(p[0], [...(next.get(p[0]) ?? []), { from: p, to: q }]);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const c = (grid[j][i] < level) | (grid[j][i + 1] < level) << 1 | (grid[j + 1][i + 1] < level) << 2 | (grid[j + 1][i] < level) << 3;
        for (const [a, b] of [[], [[3, 0]], [[0, 1]], [[3, 1]], [[1, 2]], [[3, 0], [1, 2]], [[0, 2]], [[3, 2]], [[2, 3]], [[2, 0]], [[0, 1], [2, 3]], [[2, 1]], [[1, 3]], [[1, 0]], [[0, 3]], []][c]) link(side(i, j, a), side(i, j, b));
      }
      const lines = [], ends = new Set([...next.values()].flat().map((s) => s.to[0]));
      const walk = (key) => { const p = []; for (let s = next.get(key)?.pop(); s; s = next.get(s.to[0])?.pop()) { if (!p.length) p.push(s.from[1]); p.push(s.to[1]); } return p; };
      for (const key of next.keys()) if (!ends.has(key)) { const p = walk(key); if (p.length > 2) lines.push(p); } // open lines first, they start at an edge
      for (const key of next.keys()) for (let p = walk(key); p.length; p = walk(key)) if (p.length > 4) lines.push(p);
      return lines;
    };
  };

  const PICTURES = {
    /** A survey map of a reaction: the energy surface of Müller and Brown (1979). The lakes are its minima, the passes its two
        transition states, the trail the path of least energy. In a low band the surface is turned, so that its valley lies flat. */
    map(r, k, { h, small, x0 }) {
      const A = [-200, -100, -170, 15], a = [-1, -1, -6.5, .7], b = [0, 0, 11, .6], c = [-10, -10, -6.5, .7], p = [1, 0, -.5, -1], q = [0, .5, 1.5, 1];
      const energy = (x, y) => A.reduce((v, k, i) => v + k * Math.exp(a[i] * (x - p[i]) ** 2 + b[i] * (x - p[i]) * (y - q[i]) + c[i] * (y - q[i]) ** 2), 0);
      const flat = h < 300, bold = small ? 2.6 : 1, S = flat ? 158 : 188, cx = flat ? 940 : 1022, cy = flat ? 66 : 204, cos = flat ? .641 : 1, sin = flat ? .768 : 0, wild = noise(r);
      const back = (px, py) => { const u = (px - cx) / S, v = (cy - py) / S; return [.0325 + u * cos + v * sin, .735 - u * sin + v * cos]; };
      const to = (x, y) => { const s = x - .0325, t = y - .735; return [cx + (s * cos - t * sin) * S, cy - (s * sin + t * cos) * S]; };
      const height = (px, py) => { const v = energy(...back(px, py)), up = v > 0 ? 62 * Math.log1p(v / 62) : v; return (up > 110 ? 170 - 60 * Math.exp((110 - up) / 60) : up) + wild(px / 150, py / 150, 5) * 78 * Math.min(1, Math.max(0, (v + 25) / 110)); };
      const grid = sample((W - x0) / 6, Math.ceil(h / 6), 6, (px, py) => height(px + x0, py)), lines = levels(grid, 6), at = (level) => lines(level).map((l) => l.map(([px, py]) => [px + x0, py])), out = [];
      const water = (level, spot) => at(level).filter((l) => l.length > 6 && Math.hypot(l[0][0] - to(...spot)[0], l[0][1] - to(...spot)[1]) < 120);
      out.push(`<image x="${x0}" width="${W - x0}" height="${(grid.length - 1) * 6}" preserveAspectRatio="none" href="${relief(grid)}" style="opacity:var(--p-relief,.5)"/>`);
      for (const [level, spot] of [[-101, [-.558, 1.442]], [-90, [.62, .028]], [-77.5, [-.05, .467]]]) {
        const [shore] = water(level, spot);
        if (shore) out.push(`<path d="${curve([...shore, shore[1]])}Z" style="fill:var(--p2);stroke:var(--p3)" stroke-width="${1.6 * bold}"/>`);
      }
      for (let k = -140; k <= 220; k += small ? 20 : 10) {
        const d = at(k + .01).map(curve).join(''), deep = k < -80;
        if (d) out.push(`<path d="${d}" fill="none" style="stroke:var(${deep ? '--p3' : '--p1'})" stroke-width="${(k % 50 ? .9 : 1.9) * bold}" opacity="${deep ? .55 : k % 50 && !small ? .62 : .9}"/>`);
      }
      const trail = [-.559, 1.441, -.625, 1.375, -.69, 1.309, -.756, 1.243, -.82, 1.176, -.884, 1.108, -.942, 1.036, -.983, .953, -.983, .861, -.948, .775, -.895, .699, -.831, .632, -.756, .576, -.672, .537, -.582, .513, -.49, .5, -.398, .492, -.305, .487, -.212, .481, -.119, .474, -.027, .464, .064, .445, .141, .395, .196, .32, .243, .24, .292, .161, .354, .092, .436, .05, .528, .035, .62, .028];
      out.push(`<path d="${curve(trail.flatMap((x, i) => (i % 2 ? [] : [to(x, trail[i + 1])])))}" fill="none" style="stroke:var(--p4)" stroke-width="${3.4 * bold}" stroke-dasharray="${small ? '15 19' : '9 7'}" stroke-linecap="round"/>`);
      if (small) return out.join('');
      for (const [x, y, name, dx, dy] of [[-.822, .624, 'TS 1', ...(flat ? [14, 26] : [16, 4])], [.2125, .293, 'TS 2', ...(flat ? [-8, -16] : [14, -10])]]) { const [i, j] = to(x, y); out.push(`<path d="M${f(i)} ${f(j - 10)}l9 15h-18z" style="fill:var(--p4);stroke:var(--p5)" stroke-width="2"/><text x="${f(i + dx)}" y="${f(j + dy)}" style="fill:var(--p4);stroke:var(--p5)">${name}</text>`); }
      for (const [x, y, name, dx, dy, side = 'start'] of [[-.558, 1.442, 'Reactant', ...(flat ? [-34, -26] : [22, -20])], [.6235, .028, 'Product', ...(flat ? [28, -22] : [44, -28]), 'end']]) { const [i, j] = to(x, y); out.push(`<path d="${ring(i, j, 6)}" style="fill:var(--p5);stroke:var(--p4)" stroke-width="3"/><text x="${f(i + dx)}" y="${f(j + dy)}" text-anchor="${side}" font-style="italic" style="fill:var(--p6);stroke:var(--p5)">${name}</text>`); }
      return out.join('');
    },

    /** A plate from an observatory: every dot is one place where an electron of hydrogen might be found, drawn from the square
        of its wave function. The two colors are its two signs. */
    orbital(r, k, { small, h, x0 }) {
      const [n, l, m] = [[4, 2, 0], [3, 1, 0], [4, 3, 0], [5, 2, 0], [4, 2, 1], [5, 3, 1], [3, 2, 0]][k % 7], reach = [0, 0, 0, 23, 38, 55][n];
      const laguerre = (p, a, x) => { let was = 1, now = 1 + a - x; if (!p) return 1; for (let i = 1; i < p; i++) [was, now] = [now, ((2 * i + 1 + a - x) * now - (i + a) * was) / (i + 1)]; return now; };
      const radial = (s) => { const x = 2 * s / n; return x ** l * Math.exp(-x / 2) * laguerre(n - l - 1, 2 * l + 1, x); };
      const legendre = (x) => { const s = Math.sqrt(1 - x * x); return { 10: x, 20: 1.5 * x * x - .5, 21: s * x * 1.5, 30: 2.5 * x ** 3 - 1.5 * x, 31: s * (5 * x * x - 1) * .75 }[l * 10 + m]; };
      const steps = 700, sum = [0];
      for (let i = 1; i <= steps; i++) { const s = i / steps * reach; sum.push(sum[i - 1] + (s * radial(s)) ** 2); }
      const cx = h < 300 ? 900 : 890, cy = h / 2, size = h * .57 / reach, tilt = .42 + (k % 3) * .16, groups = {};
      const put = (name, x, y) => (groups[name] ??= []).push(`M${f(x)} ${f(y)}h0`);
      for (let i = 0; i < (small ? 220 : (W - x0) * .52); i++) put(`s${r() < .82 ? 0 : r() < .8 ? 1 : 2}`, x0 + r() * (W - x0), r() * h);
      for (let made = 0; made < (small ? 2400 : h < 300 ? 4200 : 7200);) {
        const x = r() * 2 - 1, around = r() * TAU, y = legendre(x) * (m ? Math.cos(around) : 1);
        if (r() > y * y) continue;
        const want = r() * sum[steps]; let low = 0, high = steps;
        while (high - low > 1) { const mid = (low + high) >> 1; if (sum[mid] < want) low = mid; else high = mid; }
        const s = (low + r()) / steps * reach, flat = Math.sqrt(1 - x * x), px = s * flat * Math.cos(around), py = s * flat * Math.sin(around), pz = s * x;
        const up = pz * Math.cos(.28) - py * Math.sin(.28), sx = cx + (px * Math.cos(tilt) + up * Math.sin(tilt)) * size, sy = cy - (up * Math.cos(tilt) - px * Math.sin(tilt)) * size;
        made++;
        if (sy > -4 && sy < h + 4) put(`${radial(s) * y > 0 ? 'a' : 'b'}${r() < .62 ? 0 : r() < .8 ? 1 : 2}`, sx, sy);
      }
      const chart = [70, 140, 210, 290, 380].map((s) => ring(cx, cy, s)).join('') + Array.from({ length: 12 }, (_, i) => { const t = i / 12 * TAU + tilt; return `M${f(cx + 70 * Math.cos(t))} ${f(cy + 70 * Math.sin(t))}L${f(cx + 2400 * Math.cos(t))} ${f(cy + 2400 * Math.sin(t))}`; }).join('');
      const ticks = Array.from({ length: 180 }, (_, i) => { const t = i / 180 * TAU + tilt, s = i % 5 ? 294 : 299; return `M${f(cx + 290 * Math.cos(t))} ${f(cy + 290 * Math.sin(t))}L${f(cx + s * Math.cos(t))} ${f(cy + s * Math.sin(t))}`; }).join('');
      const dots = { s0: ['--p4', 1.1], s1: ['--p4', 1.9], s2: ['--p5', 3], a0: ['--p1', 1.15], a1: ['--p1', 1.8], a2: ['--p2', 2.4], b0: ['--p3', 1.15], b1: ['--p3', 1.8], b2: ['--p2', 2.2] }, bold = small ? 2.3 : 1;
      return `<path d="${chart}${ticks}" fill="none" style="stroke:var(--p6)" stroke-width=".8"/>` + Object.entries(groups).sort().map(([name, d]) => `<path d="${d.join('')}" fill="none" stroke-linecap="round" style="stroke:var(${dots[name][0]})" stroke-width="${f(dots[name][1] * bold)}"/>`).join('');
    },

    /** Two sources of waves, one for each ink. A wave gets weaker on its way out, so its rings get thinner. Where both inks print,
        the crests of the two waves meet. */
    waves(r, k) {
      const gap = [21, 19, 23, 18, 24][k % 5], ax = 850 + (k % 3) * 18, bx = 1052, ay = 142 + (k % 2) * 40, by = 262 - (k % 2) * 40;
      const rings = (x, y, from, reach, c) => Array.from({ length: Math.ceil((reach - from) / gap) }, (_, i) => { const s = from + i * gap; return `<path d="${ring(x, y, s)}" fill="none" style="stroke:var(${c})" stroke-width="${f(gap * .5 * (1 - (s - from) / (reach - from)) ** .8)}"/>`; }).join('');
      const dots = (x, y, s, up) => { let d = ''; const g = 11, c = Math.cos(.35), t = Math.sin(.35); for (let i = -s; i <= s; i += g) for (let j = -s; j <= s; j += g) { const px = i * c - j * t, py = i * t + j * c; if (px * px + py * py > s * s) continue; const q = Math.min(1, Math.max(0, .5 + up * py / s / 1.7)), z = g * .74 * Math.sqrt(q); if (z > .8) d += ring(x + px, y + py, z); } return d; };
      return `<g class="ink"><path d="${dots(ax, ay, 88, 1)}" style="fill:var(--p1)"/>${rings(ax, ay, 104, 400, '--p1')}</g><g class="ink"><path d="${dots(bx, by, 74, -1)}" style="fill:var(--p2)"/>${rings(bx, by, 90, 420, '--p2')}</g>`;
    },

    /** Blue-green hills, the way court painters of the Song dynasty layered them: ridge behind ridge, each fading into mist. */
    hills(r, k, { seal, h, x0 }) {
      const wild = noise(r), out = [], q = h / H, sun = [930, 96 * q, q < 1 ? 28 : 40];
      out.push(`<path d="${ring(...sun)}" style="fill:var(--p5)"/>`);
      const ridges = 6;
      for (let k = 0; k < ridges; k++) {
        const t = k / (ridges - 1), base = (205 + t * 175) * q, tall = (165 - t * 60) * q, peaks = Array.from({ length: 7 + k + Math.round(-x0 / 150) }, () => [x0 + r() * (1.15 * W - x0) - 60, .35 + r() * .65, 60 + r() * 90]);
        if (k === 1) peaks.push([870, 1.18, 120], [780, .9, 85]);
        if (k === 3) peaks.push([1080, 1.1, 130], [330, .8, 120]);
        const top = (x) => { let y = 0; for (const [px, h, w] of peaks) { const d = Math.abs(x - px) / w; y = Math.max(y, h * Math.exp(-(d ** 1.25) * 1.35)); } return base - tall * y - wild(x / 46, k * 7.7, 5) * (18 + 16 * y) * q ** .7; };
        const xs = Array.from({ length: (W - x0) / 6 + 1 }, (_, i) => x0 + i * 6), edge = xs.map((x) => [x, top(x)]), high = Math.min(...edge.map(([, y]) => y));
        out.push(`<linearGradient id="g${k}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${f(high)}" y2="${f(base + 46 * q)}"><stop offset="0" style="stop-color:var(${k % 2 ? '--p1' : '--p2'})"/><stop offset=".5" style="stop-color:var(${k % 2 ? '--p1' : '--p2'});stop-opacity:.72"/><stop offset=".8" style="stop-color:var(--p3);stop-opacity:.42"/><stop offset="1" style="stop-color:var(--p3);stop-opacity:0"/></linearGradient>`);
        out.push(`<path d="${line(edge)}L${W} ${f(base + 46 * q)}H${x0}Z" style="fill:var(--p6)" opacity="${.55 - t * .1}"/><path d="${line(edge)}L${W} ${f(base + 46 * q)}H${x0}Z" fill="url(#g${k})"/>`);
        for (let j = 0; j < 4; j++) { // folds below the crest
          const d = xs.filter((_, i) => i % 1 === 0).map((x) => { const y = top(x), low = base - y; return [x, y + (j * 13 + (j ? wild(x / 30, j * 3 + k, 3) * 12 : 0) * Math.min(1, low / 60)) * q ** .5, low]; });
          let run = [], folds = '';
          for (const [x, y, low] of d) { if (low > 16 + j * 26 && (j === 0 || wild(x / 40, j * 5 + k * 2, 2) > -.12)) run.push([x, y]); else { if (run.length > 3) folds += line(run); run = []; } }
          if (run.length > 3) folds += line(run);
          if (folds) out.push(`<path d="${folds}" fill="none" stroke-linejoin="round" style="stroke:var(--p4)" stroke-width="${j ? .8 : 1.3}" opacity="${j ? .42 - j * .08 : .85}"/>`);
        }
      }
      if (seal) out.push(`<g class="stamp" transform="translate(1118 ${h < 300 ? 22 : 34})"><path d="M4 1L41 0l3 4-1 38-3 2L3 43 0 40 1 3z" style="fill:var(--p5)"/><text x="22" y="34" text-anchor="middle" style="fill:var(--p6)">${seal}</text></g>`);
      return out.join('');
    },

    /** Plants laid on paper coated with iron salts and left in the sun, after Anna Atkins (1843): ferns, whose leaflets repeat the
        shape of the whole frond, and seaweeds that fork again and again. */
    fern(r, k, { h }) {
      const blade = (x, y, dir, long, half, bend) => { // one leaflet, cut into lobes on both sides of its rib
        const n = Math.max(4, Math.round(long / 10.5)), rib = [];
        for (let i = 0, a = dir, px = x, py = y; i <= n; i++) { rib.push([px, py, a, half * Math.min(1, .55 + i * .3) * (1 - i / n) ** .62]); a += bend / n; px += Math.cos(a) * long / n; py += Math.sin(a) * long / n; }
        const from = (i, side, out, along = 0) => { const [px, py, a, w] = rib[i]; return `${f(px - Math.sin(a) * side * w * out + Math.cos(a) * along * w)} ${f(py + Math.cos(a) * side * w * out + Math.sin(a) * along * w)}`; };
        let d = `M${f(x)} ${f(y)}`;
        for (let i = 0; i < n; i++) d += `C${from(i, 1, 1.25, .1)} ${from(i, 1, 1.3, .95)} ${from(i + 1, 1, .3)}`;
        for (let i = n - 1; i >= 0; i--) d += `C${from(i, -1, 1.3, .95)} ${from(i, -1, 1.25, .1)} ${i ? from(i, -1, .3) : `${f(x)} ${f(y)}`}`;
        return d;
      };
      const frond = (x, y, dir, long, bend, pairs, tone, broad = .36) => {
        const step = long / pairs, stem = [[x, y]];
        let leaves = '', a = dir;
        for (let i = 1; i <= pairs; i++) {
          a += bend / pairs; x += Math.cos(a) * step; y += Math.sin(a) * step;
          stem.push([x, y]);
          const t = i / pairs, size = long * broad * Math.sin(Math.PI * Math.min(1, .2 + t * .8)) ** .95 + 5;
          if (t < .1) continue;
          for (const side of [-1, 1]) leaves += blade(x, y, a + side * (1.2 - t * .42) + (r() - .5) * .05, size * (.95 + r() * .1), Math.min(step * .47, size * .16), -side * .34);
        }
        const edge = (side) => stem.map(([px, py], i) => { const [qx, qy] = stem[Math.min(i + 1, pairs)], [ox, oy] = stem[Math.max(i - 1, 0)], l = Math.hypot(qx - ox, qy - oy) || 1, w = side * (2.1 - i / pairs * 1.6); return [px - (qy - oy) / l * w, py + (qx - ox) / l * w]; });
        return `<path d="${leaves}${line([...edge(1), ...edge(-1).reverse()])}Z" style="fill:var(--p1)" opacity="${tone}"/>`;
      };
      const weed = (x, y, dir, long, wide, forks, tone) => { // two new branches at the end of each
        const parts = Array.from({ length: forks + 1 }, () => '');
        const grow = (px, py, a, l, n) => {
          const b = a + (r() - .5) * .3, qx = px + Math.cos(b) * l, qy = py + Math.sin(b) * l;
          parts[n] += `M${f(px)} ${f(py)}Q${f(px + Math.cos(a) * l * .5)} ${f(py + Math.sin(a) * l * .5)} ${f(qx)} ${f(qy)}`;
          if (n < forks) for (const side of [-1, 1]) if (n < 3 || r() < .93) grow(qx, qy, b + side * (.24 + r() * .24), l * (.8 + r() * .16), n + 1);
        };
        grow(x, y, dir, long, 0);
        return parts.map((d, n) => `<path d="${d}" fill="none" stroke-linecap="round" style="stroke:var(--p1)" stroke-width="${f(wide * .8 ** n)}" opacity="${tone}"/>`).join('');
      };
      if (h < 300) return k % 2 ? weed(1230, 150, -3.02, 78, 5.5, 8, .93) + weed(1210, 40, 2.9, 62, 4, 7, .4) : frond(1230, 40, 2.86, 520, .16, 21, .32, .2) + frond(1228, 196, -3.02 - (k % 3) * .04, 700, .2, 27, .94, .2);
      const low = 455, turn = (k % 3) * .08;
      if (k % 2) return weed(1130, low, -1.95, 74, 5, 8, .4) + weed(905 + k * 9, low, -1.6 - turn, 80, 6.5, 8, .93);
      return frond(1180, low, -1.95, 470, .5, 17, .32) + frond(772 + k * 14, low + 6, -.98 - turn, 560, .42, 19, .94);
    },

    /** A plum branch in flower, drawn with a loaded brush: branches split and thin out, and flowers open on the young wood. */
    plum(r, k, { h }) {
      const wood = [], young = [], spots = [], out = [];
      const grow = (x, y, dir, wide, long, depth) => {
        const left = [], right = [], n = Math.max(4, Math.round(long / 13));
        let a = dir;
        for (let i = 0; i <= n; i++) {
          const w = wide * (1 - i / n * (depth ? .82 : .62)) * (.84 + r() * .32);
          left.push([x - Math.sin(a) * w / 2, y + Math.cos(a) * w / 2]); right.push([x + Math.sin(a) * w / 2, y - Math.cos(a) * w / 2]);
          if (i === n) break;
          a += (r() - .5) * (depth ? .42 : .34) + (dir - a) * .22;
          x += Math.cos(a) * long / n; y += Math.sin(a) * long / n;
          if (depth < 3 && i > 1 && r() < [.3, .27, .16][depth]) grow(x, y, a + (r() < .5 ? -1 : 1) * (.5 + r() * .55), wide * (1 - i / n) * .5 + 1.4, long * (.3 + r() * .3), depth + 1);
          if (depth && wide < 9 && r() < .3) spots.push([x + (r() - .5) * 8, y + (r() - .5) * 8, r()]);
        }
        spots.push([x, y, r()]);
        (depth > 1 ? young : wood).push(line([...left, ...right.reverse()]) + 'Z');
      };
      if (h < 300) { grow(1230, 178, -3.0, 25, 560, 0); grow(1215, 8, 2.8, 11, 300, 1); } else { grow(1230, 345, -2.64, 31, 405, 0); grow(1215, 60, 2.72, 15, 270, 1); }
      out.push(`<path d="${wood.join('')}" style="fill:var(--p3)"/><path d="${young.join('')}" style="fill:var(--p3)"/>`);
      const kept = [];
      for (const [x, y, q] of spots) { if (y < 8 || y > h - 15 || kept.some(([u, v]) => Math.hypot(u - x, v - y) < 21)) continue; kept.push([x, y, q]); }
      for (const [x, y, q] of kept) {
        const turn = r() * TAU, tone = q > .6 ? '--p1' : '--p2';
        if (q < .3) { out.push(`<path d="${ring(x, y, 4.5 + q * 9)}" style="fill:var(--p1)"/>`); continue; }
        const s = 7.6 + q * 5.2, petals = Array.from({ length: 5 }, (_, i) => ring(x + Math.cos(turn + i * TAU / 5) * s * .92, y + Math.sin(turn + i * TAU / 5) * s * .92, s * .74)).join('');
        const threads = Array.from({ length: 9 }, (_, i) => { const t = turn + i * TAU / 9, z = s * (.55 + (i % 3) * .12); return [`M${f(x)} ${f(y)}L${f(x + Math.cos(t) * z)} ${f(y + Math.sin(t) * z)}`, ring(x + Math.cos(t) * z, y + Math.sin(t) * z, 1.05)]; });
        out.push(`<path d="${petals}" style="fill:var(${tone})"/><path d="${threads.map((t) => t[0]).join('')}" fill="none" style="stroke:var(--p4)" stroke-width=".8"/><path d="${threads.map((t) => t[1]).join('')}${ring(x, y, 1.7)}" style="fill:var(--p4)"/>`);
      }
      return out.join('');
    },

    /** The sun over a sea cut from paper. Every sheet is a sum of three waves. */
    sea(r, k, { h, x0 }) {
      const out = [], n = 6, low = h < 300, x = 905 + (k % 3) * 22, y = low ? 138 : 204 - (k % 2) * 16;
      for (const [s, o] of low ? [[150, .26], [116, .42], [84, 1]] : [[176, .26], [138, .42], [102, 1]]) out.push(`<path d="${ring(x, y, s)}" style="fill:var(--p1)" opacity="${o}"/>`);
      for (const [px, py, w, g] of low ? [[1010, 62, 190, 14], [1050, 84, 120, 12], [650, 48, 120, 12], [690, 67, 160, 13], [800, 120, 170, 13]] : [[1010, 118, 210, 17], [1052, 142, 128, 14], [742, 62, 130, 14], [782, 82, 190, 15], [770, 240, 190, 15]]) { const a = px + (r() - .5) * 60; out.push(`<path d="M${f(a)} ${py}h${w}a${g / 2} ${g / 2} 0 0 1 0 ${g}h${-w}a${g / 2} ${g / 2} 0 0 1 0 ${-g}" style="fill:var(--p4)"/>`); }
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1), top = low ? 164 + t ** 1.1 * 58 : 302 + t ** 1.1 * 74, w = 5 + t * (low ? 6 : 9), a = r() * TAU, b = r() * TAU, c = r() * TAU, long = 390 - t * 110;
        const edge = Array.from({ length: (W - x0) / 10 + 1 }, (_, j) => { const px = x0 + j * 10, u = px / long * TAU; return [px, top + w * (Math.sin(u + a) + .4 * Math.sin(2 * u + b) + .16 * Math.sin(3 * u + c))]; });
        out.push(`<path class="sheet" d="${line(edge)}L${W} ${h}H${x0}Z" style="fill:color-mix(in oklab, var(--p2) ${Math.round((1 - t) * 100)}%, var(--p3))"/>`);
      }
      return out.join('');
    },

    /** Molecules as a teacher at the Bauhaus might have set them: a ring of four atoms is a square, of five a pentagon, of six a
        hexagon. The colors chemists give to the elements are the primary colors: nitrogen blue, oxygen red, sulfur yellow, carbon black. */
    molecule(r, k) {
      const { P, atoms, one, two, rings, turn = 0, S = 70, x = 930, y = 200, metal } = MOLECULES[k % MOLECULES.length];
      const at = (i) => [x + (P[2 * i] * Math.cos(turn) - P[2 * i + 1] * Math.sin(turn)) * S, y - (P[2 * i] * Math.sin(turn) + P[2 * i + 1] * Math.cos(turn)) * S], b = S / 88;
      const areas = rings.map((ids) => `<path d="${line(ids.map(at))}Z" style="fill:var(${{ 4: '--p1', 5: '--p2', 6: '--p3' }[ids.length]})"/>`).join('');
      const pair = two.map(([i, j]) => { const [px, py] = at(i), [qx, qy] = at(j), l = Math.hypot(qx - px, qy - py), u = -(qy - py) / l * 8 * b, v = (qx - px) / l * 8 * b; return `M${f(px + u)} ${f(py + v)}L${f(qx + u)} ${f(qy + v)}M${f(px - u)} ${f(py - v)}L${f(qx - u)} ${f(qy - v)}`; }).join('');
      const KIND = { N: ['--p3', 23], O: ['--p1', 25], S: ['--p2', 31], C: ['--p4', 9], F: ['--p1', 38] };
      const dot = (e, px, py) => `<path d="${ring(px, py, KIND[e][1] * b)}" style="fill:var(${KIND[e][0]});stroke:var(--p4)" stroke-width="${e === 'C' ? 0 : f(6 * b)}"/>`;
      const ties = metal ? [...atoms].map((e, i) => (e === 'N' ? line([at(i), [x, y]]) : '')).join('') : '';
      return `${areas}<path d="${one.map(([i, j]) => line([at(i), at(j)])).join('')}${ties}" fill="none" stroke-linecap="round" style="stroke:var(--p4)" stroke-width="${f(9 * b)}"/><path d="${pair}" fill="none" style="stroke:var(--p4)" stroke-width="${f(7 * b)}"/>${[...atoms].map((e, i) => dot(e, ...at(i))).join('')}${metal ? dot('F', x, y) : ''}`;
    },

    /** A page of a planner: a sheet of graph paper with a drawing from the course, held by tape, and stickers around it. */
    stickers(r, k, { h, free }) {
      const low = h < 300, fill = (c, o = 1) => `style="fill:var(${c})"${o < 1 ? ` opacity="${o}"` : ''}`, ink = (w = 3.2) => `fill="none" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--p6)" stroke-width="${w}"`;
      const put = (x, y, turn, size, inside, name = 'die') => `<g class="${name}" transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${inside}</g>`;
      /** The white edge first, then the areas, then the lines. */
      const cut = (edge, ...inside) => `<path d="${edge}" stroke-width="17" stroke-linejoin="round" stroke-linecap="round" style="fill:var(--p0);stroke:var(--p0)"/>${inside.join('')}`;
      const area = (d, c, o) => `<path d="${d}" ${fill(c, o)}/>`, lines = (d, w) => `<path d="${d}" ${ink(w)}/>`;
      const BODY = 'M-10-56V-22L-41 36a13 13 0 0 0 12 19H29a13 13 0 0 0 12-19L10-22v-34z', U = 'M-36-44h24V4a12 12 0 0 0 24 0v-48h24V4a36 36 0 0 1-72 0z';
      const star = (n = 5, s = 34, t = 16) => 'M' + Array.from({ length: 2 * n }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / n, z = i % 2 ? t : s; return `${f(Math.cos(a) * z)} ${f(Math.sin(a) * z)}`; }).join('L') + 'Z';
      const S = {
        flask: cut(`${BODY}M-16-58h32`, area(BODY, '--p0'), area('M-24 4q12-7 24 0t24 0L41 36a13 13 0 0 1-12 19H-29a13 13 0 0 1-12-19z', '--p1'), lines(`${BODY}M-16-58h32`), area(`${ring(-20, 38, 5)}${ring(20, 38, 5)}`, '--p4', .75), area(`${ring(-11, 31, 2.9)}${ring(11, 31, 2.9)}`, '--p6'), lines('M-5 36q5 5 10 0', 2.6), lines(`${ring(5, -7, 4.4)}${ring(-3, -22, 2.6)}`, 2.4)),
        planet: cut(`${ring(0, 0, 33)}M-62 14Q-20 34 30 4T62-20Q40-24 18-12`, lines('M-33-2C-60 8-66 18-58 21c14 5 50-6 84-22s46-30 34-33c-6-2-18 1-32 6', 7), area(ring(0, 0, 33), '--p3'), area('M-31-11Q0-2 27-19A33 33 0 0 0 20-26Q-4-12-28-18zM-24 23Q8 22 33 2A33 33 0 0 1 24 23Q6 30-10 31z', '--p0', .45), lines(ring(0, 0, 33)), lines('M-33 6C-50 14-60 20-58 21c14 5 50-6 84-22s46-30 34-33', 7), `<path d="M-33 6C-50 14-60 20-58 21c14 5 50-6 84-22s46-30 34-33" fill="none" stroke-linecap="round" style="stroke:var(--p5)" stroke-width="2.6"/>`),
        crystal: cut('M-46 50l6-52 15-17 12 17v-34L0-58l14 24V2l15-20 14 17 5 51z', area('M-46 50l6-52 15-17 13 19v50z', '--p2'), area('M14 50V2l15-20 14 17 5 51z', '--p2'), area('M-14 50v-84L0-58l14 24v84z', '--p3'), area('M0-58l14 24v84H2zM29-18L43-1l5 51H31z', '--p0', .38), lines('M-46 50l6-52 15-17 11 16M14 0l15-18 14 17 5 51M-14 50v-84L0-58l14 24v84M-14-34h28M0-34v84M-40-2h26M14 0h29M-46 50h94')),
        magnet: cut(U, area(U, '--p1'), area('M-36-44h24v19h-24zM12-44h24v19H12z', '--p0'), lines(`${U}M-36-25h24M12-25h24`), lines('M-24-60v-11M24-60v-11M-43-57l-6-9M43-57l6-9', 3)),
        pencil: cut('M-86-9H26l26 9-26 9H-86z', area('M-60-9h86v18h-86z', '--p5'), area('M26-9l26 9-26 9z', '--p0'), area('M42-3.5L52 0 42 3.5z', '--p6'), area('M-86-9h16v18h-16z', '--p1'), lines('M-86-9H26l26 9-26 9H-86zM26-9V9M-60-9V9M-70-9V9M-60-2h86', 2.8)),
        star: cut(star(), area(star(), '--p5'), lines(star(), 2.8)),
        leaf: cut('M0 70Q4 0-6-66', lines('M0 70Q6 0-6-66', 3), ...[[-54, -18], [-34, 22], [-12, -24], [8, 27], [30, -27], [48, 24]].map(([y, w]) => { const x = 3 - (y + 60) ** 2 / 5200 * -1 - 6, d = `M${x} ${y}q${w * .9} ${-w * .1 - 16} ${w * 1.7} ${-8 - Math.abs(w) * .3}q${-w * .4} 18 ${-w * 1.7} ${8 + Math.abs(w) * .3}z`; return area(d, '--p2') + lines(d, 2.6); })),
      };
      const zig = (w, g, n = 4) => { const t = g / n; let d = 'M0 0'; d += `H${w}`; for (let i = 0; i < n; i++) d += `l${i % 2 ? 4 : -4} ${t}`; d += 'H0'; for (let i = 0; i < n; i++) d += `l${i % 2 ? -4 : 4} ${-t}`; return d + 'Z'; };
      /** Washi tape: striped or dotted, a little see-through, torn at both ends. */
      const tape = (x, y, turn, w, c, dotted) => put(x, y, turn, 1, `<g transform="translate(${-w / 2} -15)"><path d="${zig(w, 30)}" ${fill(c)}/><path d="${Array.from({ length: Math.floor((w - 16) / 13) }, (_, i) => (dotted ? ring(12 + i * 13, i % 2 ? 9 : 21, 2.7) : `M${10 + i * 13} 30l10-30h5l-10 30z`)).join('')}" ${fill('--p0', .6)}/></g>`, 'tape');
      const word = (x, y, t, s = 26) => `<text x="${x}" y="${y}" font-size="${s}" style="fill:var(--p6);stroke:none">${t}</text>`;
      const DOODLES = [
        () => lines('M-52-34l34 20v40l-34 20-34-20v-40zM-52-24l25 15M-27 23l-25 14M-78-8v32M-18-14L10-32M-18 26L16 46M16 46v30M14 42l35-19M18 50l35-19', 4) + word(16, -34, 'OH') + word(58, 30, 'O') + word(4, 98, 'OH', 22), // salicylic acid
        () => lines(`${ring(-52, 6, 15)}${ring(52, 6, 15)}M-59 6h14M-52-1v14M45 6h14M-34 6h66M-40-6Q0-46 40-6M-40 18Q0 58 40 18M-46-10Q0-98 46-10M-46 22Q0 110 46 22M-68 6h-38M106 6H68M-6-26l8 1-5 7M-6 32l8 6-9 3M-4 1l9 5-9 5`, 3.6),
        () => { const c = [[-60, 58], [28, 58], [-60, -30], [28, -30], [-22, 30], [66, 30], [-22, -58], [66, -58]]; return lines([[0, 1], [0, 2], [1, 3], [2, 3], [4, 5], [4, 6], [5, 7], [6, 7], [0, 4], [1, 5], [2, 6], [3, 7]].map(([i, j]) => line([c[i], c[j]])).join(''), 3.2) + c.map(([x, y], i) => area(ring(x, y, 11), '--p3') + lines(ring(x, y, 11), 3)).join('') + area(ring(3, 0, 15), '--p1') + lines(ring(3, 0, 15), 3); }, // cesium chloride
        () => { const y = (x, n) => { let v = 0; for (let m = 1; m <= n; m += 2) v += Math.sin(m * x / 100 * Math.PI) / m; return -v * 58; }, w = (n) => line(Array.from({ length: 101 }, (_, i) => [-100 + i * 2, y(-100 + i * 2, n)])); return lines('M-108 0h216M0 78V-78', 2.4) + `<path d="${w(1)}" fill="none" style="stroke:var(--p3)" stroke-width="4"/><path d="${w(3)}" fill="none" style="stroke:var(--p2)" stroke-width="4"/>` + lines(w(11), 4); }, // sums of a Fourier series
        () => { const well = (x) => 62 - 118 * (1 - (1 - Math.exp(-(x + 62) / 34)) ** 2), v = (n) => 62 - 118 + 17 + n * 25 - n * n * 2.2, d = line(Array.from({ length: 72 }, (_, i) => [-86 + i * 2.6, well(-86 + i * 2.6)]).filter(([, y]) => y > -84)); const span = (y) => { const xs = Array.from({ length: 400 }, (_, i) => -90 + i * .5).filter((x) => 62 - (well(x) - 62 + 118) + 0 > y - 0 && x < 98); return [xs[0], xs.at(-1)]; }; return lines('M-104 84V-80M-104 84h212', 2.6) + `<g transform="scale(1 -1) translate(0 -4)">${lines(line(Array.from({ length: 74 }, (_, i) => { const x = -84 + i * 2.5; return [x, -56 + 118 * (1 - Math.exp(-(x + 50) / 32)) ** 2]; }).filter(([, y]) => y < 82)), 4)}</g>` + [0, 1, 2, 3].map((n) => { const e = (n + .5) * .26 - ((n + .5) * .26) ** 2 / 4, q = Math.sqrt(e), a = -50 - 32 * Math.log(1 + q), b = -50 - 32 * Math.log(1 - q); return `<path d="M${f(a)} ${f(60 - 118 * e)}H${f(b)}" fill="none" style="stroke:var(--p${n % 2 ? 3 : 1})" stroke-width="3.6"/>`; }).join('') + word(64, 74, 'r', 24) + word(-96, -62, 'E', 24); }, // the levels of a bond
      ];
      const w = 268, g = 206, squares = Array.from({ length: 12 }, (_, i) => `M${-w / 2 + (i + 1) * 20.6} ${-g / 2}v${g}`).join('') + Array.from({ length: 9 }, (_, i) => `M${-w / 2} ${-g / 2 + (i + 1) * 20.6}h${w}`).join('');
      const sheet = `<path d="M${-w / 2} ${-g / 2}h${w}v${g}h${-w}z" style="fill:var(--p0)"/><path d="${squares}" fill="none" style="stroke:var(--p3)" stroke-width="1" opacity=".5"/>${DOODLES[k % DOODLES.length]()}`;
      const spark = (x, y, s) => `<path d="M${x} ${y - s}q${s * .16} ${s * .84} ${s} ${s}q${-s * .84} ${s * .16} ${-s} ${s}q${-s * .16} ${-s * .84} ${-s} ${-s}q${s * .84} ${-s * .16} ${s} ${-s}z" ${fill('--p5')}/>`;
      return low
        ? put(1010, 118, 14, .8, S.leaf) + put(898, 124, -3, .92, sheet) + tape(842, 30, -12, 104, '--p1') + tape(1006, 206, -38, 84, '--p2', true) + put(728, 142, -7, .98, S.flask) + put(1086, 76, 0, .74, S.planet) + put(1142, 168, 7, .74, S.crystal) + put(1172, 58, 12, .46, S.star) + put(800, 210, -10, .4, S.star) + spark(668, 190, 9) + (free ? put(646, 82, -22, .58, S.magnet) + put(560, 186, -14, .66, S.pencil) + spark(590, 72, 11) : '')
        : put(1152, 206, 14, 1.16, S.leaf) + put(1008, 190, -4, .98, sheet) + tape(944, 82, -13, 116, '--p1') + tape(1132, 286, -40, 92, '--p2', true) + put(866, 296, -8, 1.06, S.flask) + put(1140, 74, 0, .84, S.planet) + put(1148, 322, 6, .82, S.crystal) + put(856, 104, -22, .66, S.magnet) + put(1012, 352, -5, .84, S.pencil) + put(1184, 172, 12, .46, S.star) + put(934, 376, -10, .4, S.star) + put(826, 200, 14, .36, S.star) + spark(822, 54, 11) + spark(1066, 34, 11) + spark(1072, 382, 9);
    },
  };

  // flat coordinates in bond lengths, from RDKit; the letters are the elements in the same order
  const MOLECULES = [
    { atoms: 'CCCSCCNCOCCCCCCCCONCCOO', P: [2.85, -.2, 1.85, -.15, 1.91, -1.15, .86, -.31, .4, .58, -.31, 1.28, -1.31, 1.28, -1.81, .41, -2.81, .4, -1.3, -.46, -1.8, -1.32, -2.8, -1.33, -3.29, -2.2, -2.79, -3.06, -1.79, -3.06, -1.29, -2.19, .39, 1.99, .39, 2.99, 1.1, 1.29, 2, .84, 2.89, 1.3, 2.93, 2.3, 3.73, .76], one: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 9], [9, 10], [11, 12], [13, 14], [5, 16], [16, 18], [18, 19], [19, 20], [20, 22], [19, 1], [18, 4], [15, 10]], two: [[7, 8], [10, 11], [12, 13], [14, 15], [16, 17], [20, 21]], rings: [[4, 5, 16, 18], [1, 3, 4, 18, 19], [10, 11, 12, 13, 14, 15]], turn: .3, S: 70, x: 985, y: 204 }, // penicillin G
    { atoms: 'CNCNCCCONCCONC', P: [-1.62, -1.81, -1.4, -.83, -2.07, -.08, -1.57, .78, -.59, .57, -.49, -.43, .42, -.84, .52, -1.83, 1.23, -.25, 2.15, -.66, 1.13, .74, 1.94, 1.33, .22, 1.15, .12, 2.15], one: [[0, 1], [1, 2], [3, 4], [5, 6], [6, 8], [8, 9], [8, 10], [10, 12], [12, 13], [5, 1], [12, 4]], two: [[2, 3], [4, 5], [6, 7], [10, 11]], rings: [[1, 2, 3, 4, 5], [4, 5, 6, 8, 10, 12]], turn: .3, S: 92, x: 965 }, // caffeine
    { atoms: 'CCCCCCCCNCCCCCNCCCCCCCNN', P: [3.06, .11, 2.86, 1.09, 1.87, 1.21, 1.37, 2.07, .38, 2.2, -.11, 3.06, -1.09, 2.86, -1.21, 1.87, -.29, 1.45, -2.07, 1.37, -2.2, .38, -3.06, -.11, -2.86, -1.09, -1.87, -1.21, -1.45, -.29, -1.37, -2.07, -.38, -2.2, .11, -3.06, 1.09, -2.86, 1.21, -1.87, 2.07, -1.37, 2.2, -.38, 1.45, .29, .29, -1.45], one: [[1, 2], [2, 3], [4, 5], [6, 7], [7, 8], [9, 10], [10, 11], [12, 13], [13, 14], [15, 16], [17, 18], [19, 20], [21, 22], [19, 23], [21, 0], [8, 4], [23, 16]], two: [[0, 1], [3, 4], [5, 6], [7, 9], [11, 12], [13, 15], [16, 17], [18, 19], [20, 21], [22, 2], [14, 10]], rings: [[0, 1, 2, 22, 21], [4, 5, 6, 7, 8], [10, 11, 12, 13, 14], [16, 17, 18, 19, 23]], turn: .2, S: 70, x: 960, metal: true }, // iron in a porphyrin, as in blood
    { atoms: 'OCOCCSCNCNCCCCOCCS', P: [4.27, -.16, 3.43, .39, 3.49, 1.39, 2.54, -.06, 2.38, -1.05, 1.39, -1.2, .94, -.31, 1.65, .39, -.04, -.15, -.5, .74, -1.49, .58, -2.26, 1.22, -3.2, .86, -3.35, -.13, -4.29, -.48, -2.58, -.76, -1.64, -.4, -.75, -.86], one: [[0, 1], [1, 3], [3, 4], [4, 5], [5, 6], [6, 8], [9, 10], [10, 11], [12, 13], [13, 14], [15, 16], [16, 17], [7, 3], [17, 8]], two: [[1, 2], [6, 7], [8, 9], [11, 12], [13, 15], [16, 10]], rings: [[3, 4, 5, 6, 7], [8, 9, 10, 16, 17], [10, 11, 12, 13, 15, 16]], turn: -.62, S: 74, x: 975 }, // luciferin, the light of fireflies
    { atoms: 'CCNCCCNCSCCCOCCCNN', P: [3.18, 2.55, 2.6, 1.74, 3, .82, 2.42, .02, 1.42, .12, .83, -.69, -.16, -.59, -.66, .28, -1.64, .07, -1.74, -.92, -2.61, -1.42, -3.48, -.92, -4.34, -1.42, -.83, -1.33, -.62, -2.31, 1.01, 1.03, .02, 1.14, 1.6, 1.84], one: [[0, 1], [1, 2], [3, 4], [4, 5], [5, 6], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [13, 14], [15, 16], [15, 17], [13, 6]], two: [[2, 3], [6, 7], [9, 13], [4, 15], [17, 1]], rings: [[6, 7, 8, 9, 13], [1, 2, 3, 4, 15, 17]], turn: .18, S: 68, x: 985 }, // vitamin B1
  ];

  /** Light from the upper left, as shadows and highlights that work on every color. */
  function relief(grid) {
    const c = document.createElement('canvas'), h = c.height = grid.length, w = c.width = grid[0].length, pen = c.getContext('2d'), dots = pen.createImageData(w, h), at = (i, j) => grid[Math.min(h - 1, Math.max(0, j))][Math.min(w - 1, Math.max(0, i))];
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const s = Math.max(-1, Math.min(1, (at(i + 1, j) - at(i - 1, j) + at(i, j + 1) - at(i, j - 1)) / 38));
      dots.data.set(s < 0 ? [0, 0, 0, -s * 120] : [255, 255, 255, s * 190], (j * w + i) * 4);
    }
    pen.putImageData(dots, 0, 0);
    return c.toDataURL();
  }

  const FIT = { sea: 'xMaxYMax', hills: 'xMaxYMin' }; // the part that stays when a picture is cut: the right side, and mostly the middle
  let made = 0;
  /** The picture `name`, for one course. `across` and `down` are the size of its place, and `free` means that no words stand on it:
      then, and in a low band, it gets a flat layout, which goes on to the left (from `x0`) as far as the band is long. A phone gets
      the right part only. `small` is for the settings. */
  const draw = (name, course = '', { across = 0, down = 1, free = false, small = false } = {}) => {
    if (!PICTURES[name]) return '';
    const phone = across > 0 && across < 700, near = small || phone, low = phone || free || across / down > 3.6;
    const k = Math.max(0, window.CATALOG?.courses.findIndex((c) => c.id === course) ?? 0), id = `plate${++made}`, flat = low && !/waves|molecule/.test(name), h = flat ? 240 : H, x0 = flat && !near ? Math.min(0, W - Math.ceil(h * across / down / 60) * 60) : 0, left = near ? 440 : x0;
    const inside = PICTURES[name](dice(seedOf(name + course)), k, { small, free, h, x0, seal: window.CATALOG?.courses[k]?.seal ?? '' }).replace(/(id="|url\(#)g/g, `$1${id}g`);
    return `<svg class="plate-${name}" viewBox="${left} 0 ${W - left} ${h}" preserveAspectRatio="${FIT[name] ?? 'xMaxYMid'} slice" aria-hidden="true">${inside}</svg>`;
  };
  return { draw, names: Object.keys(PICTURES) };
})();
