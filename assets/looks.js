/* How the knowledge map is drawn. map.js decides where everything stands and how strong it is, and calls these brushes with places
   in pixels. The base is the look of Clear. A style that has a picture in plates.js may paint some things its own way: it stands
   below under the name of that picture. All colors come from the style (ink), so light and dark need nothing here.
   Many shapes together make the land of a course, one over the other: its colors have to be solid, mixed with tone(). */
window.looks = (easel) => {
  const { pen, circle, rgba, TAU } = easel, { cos, sin, max, min, abs, PI } = Math;
  const tone = (a, b, t) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t), solid = (...mixed) => rgba(tone(...mixed));
  const trace = (points) => { pen.beginPath(); points.forEach(([x, y], i) => (i ? pen.lineTo(x, y) : pen.moveTo(x, y))); };
  const shape = (points, x, y) => { trace(points.map(([u, v]) => [x + u, y + v])); pen.closePath(); };
  const curve = ([p, c1, c2, q]) => { pen.beginPath(); pen.moveTo(...p); pen.bezierCurveTo(...c1, ...c2, ...q); };
  const fill = (how) => { pen.fillStyle = how; pen.fill(); }, stroke = (how, wide) => { pen.strokeStyle = how; pen.lineWidth = wide; pen.stroke(); };
  const dashed = (dash, act) => { pen.setLineDash(dash); act(); pen.setLineDash([]); };
  /** The number of a note, in the middle of whatever stands for it. */
  const count = (x, y, size, no, how) => { if (!no || size < 9) return; pen.fillStyle = how; pen.font = `${easel.ink.head[1]} ${size}px ${easel.ink.head[0]}`; pen.textAlign = 'center'; pen.textBaseline = 'alphabetic'; pen.fillText(no, x, y + pen.measureText('8').actualBoundingBoxAscent / 2); };
  /** From the color of one course to that of the other, faint at the ends if the line arrives in the middle of others. It is kept, and runs from 0 to 1: see link(). */
  const blends = new Map();
  const blend = (a, b, faint) => {
    const key = `${a.fill} ${b.fill} ${faint}`, end = faint ? .14 : 1;
    if (!blends.has(key)) { const g = pen.createLinearGradient(0, 0, 1, 0); for (const [stop, c, full] of [[0, a, end], [.28, a, 1], [.72, b, 1], [1, b, end]]) g.addColorStop(stop, rgba(c.fill, full)); blends.set(key, g); }
    return blends.get(key);
  };
  /** Draws the connection that was just traced. The pen is stretched along its way, so that one blend serves all lines between two courses: hundreds of new ones for every picture are slow. */
  const link = ([p, , , q], { a, b, own, faint }, wide, dash = []) => {
    const plain = own || !a || !b ? easel.ink.plum : a.fill === b.fill && !faint ? a.fill : null, x = q[0] - p[0], y = q[1] - p[1], far = plain ? 1 : Math.hypot(x, y) || 1, { dpr } = easel;
    if (!plain) pen.setTransform(x * dpr, y * dpr, -y * dpr, x * dpr, p[0] * dpr, p[1] * dpr);
    if (dash.length) pen.setLineDash(dash.map((d) => d / far));
    stroke(plain ? rgba(plain) : blend(a, b, faint), wide / far);
    if (dash.length) pen.setLineDash([]);
    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const spikes = (n, r, inner, turn = -PI / 2) => Array.from({ length: 2 * n }, (_, i) => { const t = turn + i * PI / n, d = i % 2 ? inner : r; return [cos(t) * d, sin(t) * d]; });
  const wait = (r) => stroke(rgba(easel.ink.copy), max(1.2, r * .48)); // a question to review: a ring in the color of what to write down

  const base = {
    /** The color behind the map, where it is not that of the page. */
    ground: () => easel.ink.page,
    /** What stands on the background at its own place, so that no name of a course lands on it: [x, y, width, height]. */
    keep: () => [],
    /** Behind everything. { x, y, k }: where the middle of the map is, and how large. */
    back() {},
    /** The land of a course. area(n) fills it, n steps wider than its notes. */
    land(area, { c }) { pen.fillStyle = pen.strokeStyle = rgba(c.soft); area(15); },
    /** The way through a course, from note to note. */
    path(points, { c, s }) { trace(points); stroke(rgba(c.fill, .45), 1.5 * s); },
    /** A connection. `a` and `b` are the colors of its ends, `own` is one of the reader. */
    line(way, how) { curve(way); link(way, how, how.wide); },
    /** A section around its note, full when it is done. `turn`: the way it points. */
    petal(x, y, r, { c, full, wait: due }) { circle(x, y, r); fill(rgba(full ? c.fill : c.pale)); if (due) wait(r); },
    /** A note. `place` counts the notes of its course, `ring` is how far away its sections are. */
    disc(x, y, r, { c, no }) { circle(x, y, r); fill(rgba(c.fill)); count(x, y, r * 1.12, no, rgba(c.on)); },
    /** A point of the reader. */
    gem(x, y, r) { shape([[0, -1.2], [1.2, 0], [0, 1.2], [-1.2, 0]].map(([u, v]) => [u * r, v * r]), x, y); fill(rgba(easel.ink.plum)); },
  };

  // ---------- Atlas: islands with contour lines, roads, towns, and ferries between them ----------
  const map = {
    ground: () => tone(easel.ink.p2, easel.ink.page, .42),
    keep: (W, H) => [[14, H - 94, 64, 76]],
    back(W, H, { x, y, k }) {
      const { p3, p6 } = easel.ink, step = 170 * k;
      pen.fillStyle = rgba(map.ground()); pen.fillRect(0, 0, W, H);
      pen.beginPath();
      for (let u = x % step; u < W; u += step) { pen.moveTo(u, 0); pen.lineTo(u, H); }
      for (let v = y % step; v < H; v += step) { pen.moveTo(0, v); pen.lineTo(W, v); }
      stroke(rgba(p3, .16), 1);
      const [u, v, r] = [46, H - 50, 26]; // a compass
      pen.save(); pen.globalAlpha = .6;
      circle(u, v, r * .62); stroke(rgba(p6), 1);
      shape(spikes(4, r * .62, r * .2, -PI / 4), u, v); fill(rgba(p6, .45));
      shape(spikes(4, r, r * .22), u, v); fill(rgba(p6));
      count(u, v - r - 9, 13, 'N', rgba(p6));
      pen.restore();
    },
    land(area, { c }) {
      const { p1, p3, p5, page } = easel.ink, sea = map.ground(), grass = tone(page, c.fill, .1), paint = (how, wide) => { pen.fillStyle = pen.strokeStyle = rgba(how); area(wide); };
      for (const [wide, t] of [[31, .2], [29.6, 0], [23.5, .3], [22, 0]]) paint(tone(sea, p3, t), wide); // lines in the water along the coast
      paint(tone(c.fill, p1, .35), 16.4); paint(grass, 15);
      paint(tone(grass, p1, .5), 4.6); paint(tone(grass, p5, .3), 3.6);
      paint(tone(grass, p1, .5), -5.6); paint(tone(grass, p5, .6), -6.6);
    },
    path(points, { s }) { trace(points); stroke(rgba(easel.ink.p1), 4.4 * s); trace(points); stroke(rgba(easel.ink.p5), 2.4 * s); },
    line(way, how) { curve(way); if (how.near) link(way, how, how.wide); else link(way, how, how.wide * 1.1, [5, 5]); },
    petal(x, y, r, { c, full, wait: due }) { circle(x, y, r * .92); fill(rgba(full ? c.fill : easel.ink.p5)); stroke(rgba(c.fill), max(.8, r * .3)); if (due) wait(r); },
    disc(x, y, r, { c, no }) { circle(x, y, r * 1.08); fill(rgba(easel.ink.p5)); stroke(rgba(c.fill), max(1, r * .1)); circle(x, y, r * .86); fill(rgba(c.fill)); count(x, y, r * 1.02, no, rgba(c.on)); },
  };

  // ---------- Star chart: constellations, and the sections go around their star like planets ----------
  const dice = (n) => { const x = sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }; // the same numbers every time
  const orbital = {
    back(W, H, { x, y, k }) {
      const { p1, p5 } = easel.ink;
      for (let i = 0; i < 150; i++) { const u = (dice(i) * W * 1.3 + x * .25) % W, v = (dice(i + 500) * H * 1.3 + y * .25) % H, r = .4 + dice(i + 900) ** 4 * 1.3; circle((u + W) % W, (v + H) % H, r); fill(rgba(p5, .25 + dice(i + 300) * .5)); }
      for (let r = 190; r < 1400; r += 190) { circle(x, y, r * k); stroke(rgba(p1, .13), 1); }
      pen.beginPath();
      for (let i = 0; i < 12; i++) { const t = i / 12 * TAU; pen.moveTo(x + cos(t) * 190 * k, y + sin(t) * 190 * k); pen.lineTo(x + cos(t) * 1330 * k, y + sin(t) * 1330 * k); }
      stroke(rgba(p1, .13), 1);
    },
    land(area, { c }) { const { page } = easel.ink; pen.fillStyle = pen.strokeStyle = solid(page, c.fill, .34); area(16); pen.fillStyle = pen.strokeStyle = solid(page, c.fill, .1); area(15); },
    path(points, { c, s }) { // the lines of a constellation stop short of the stars
      pen.beginPath();
      points.slice(1).forEach(([x, y], i) => { const [u, v] = points[i], d = Math.hypot(x - u, y - v) || 1, gap = min(d * .4, 17 * s) / d; pen.moveTo(u + (x - u) * gap, v + (y - v) * gap); pen.lineTo(x - (x - u) * gap, y - (y - v) * gap); });
      stroke(rgba(c.fill, .75), 1.1 * max(1, s));
    },
    petal(x, y, r, { c, full, wait: due }) { circle(x, y, r * .82); if (full) fill(rgba(c.fill)); else { fill(rgba(easel.ink.page)); stroke(rgba(c.fill, .7), max(.7, r * .26)); } if (due) wait(r); },
    disc(x, y, r, { c, no, ring }) {
      if (ring) { circle(x, y, ring); stroke(rgba(c.fill, .32), .8); }
      const g = pen.createRadialGradient(x, y, r * .8, x, y, r * 1.9);
      g.addColorStop(0, rgba(c.fill, .55)); g.addColorStop(1, rgba(c.fill, 0));
      circle(x, y, r * 1.9); fill(g);
      shape(spikes(4, r * 1.75, r * .5), x, y); fill(rgba(c.fill, .85));
      circle(x, y, r * .92); fill(rgba(c.fill)); count(x, y, r * 1.06, no, rgba(c.on));
    },
    gem(x, y, r) { shape(spikes(4, r * 1.7, r * .55), x, y); fill(rgba(easel.ink.plum)); },
  };

  // ---------- Cyanotype: everything lay on the paper while the sun shone, so it is white. Sections are the leaflets of a fern ----------
  const white = (c, t = .4) => tone(easel.ink.p1, c.fill, t);
  const leaf = (x, y, r, turn) => { pen.beginPath(); pen.ellipse(x + cos(turn) * r * .3, y + sin(turn) * r * .3, r * 1.45, r * .7, turn, 0, TAU); };
  const fern = {
    land(area, { c }) { const { page, p1 } = easel.ink, wash = tone(page, c.fill, .08); pen.fillStyle = pen.strokeStyle = solid(page, p1, .4); area(15.8); pen.fillStyle = pen.strokeStyle = rgba(wash); area(15); pen.fillStyle = pen.strokeStyle = solid(wash, p1, .05); area(1); },
    path(points, { c, s }) { trace(points); stroke(rgba(white(c), .8), 1.3 * s); },
    petal(x, y, r, { c, full, turn, wait: due }) { leaf(x, y, r, turn); if (full) fill(rgba(white(c))); else stroke(rgba(white(c), .75), max(.7, r * .22)); if (due) { circle(x, y, r * 1.5); wait(r * .8); } },
    disc(x, y, r, { c, no }) { circle(x, y, r); fill(rgba(white(c))); count(x, y, r * 1.16, no, rgba(easel.ink.page)); },
  };

  // ---------- Two inks: a coarse screen of dots, and two plates that do not quite meet ----------
  const screens = new Map();
  const dots = (tint, { x, y }) => {
    const key = tint.map(Math.round).join();
    if (!screens.has(key)) { const tile = Object.assign(document.createElement('canvas'), { width: 12, height: 12 }), t = tile.getContext('2d'); t.fillStyle = `rgb(${key})`; for (const [u, v] of [[3, 3], [9, 9]]) { t.beginPath(); t.arc(u, v, 2.1, 0, TAU); t.fill(); } screens.set(key, pen.createPattern(tile, 'repeat')); }
    const p = screens.get(key);
    p.setTransform(new DOMMatrix().translate(x % 6, y % 6).scale(.5));
    return p;
  };
  const press = (act) => { const was = pen.globalCompositeOperation; pen.globalCompositeOperation = easel.dark ? 'screen' : 'multiply'; act(); pen.globalCompositeOperation = was; };
  const waves = {
    land(area, { c, at: [x, y], k }) { const { page, p1, p2 } = easel.ink; pen.fillStyle = pen.strokeStyle = solid(page, c.fill, .08); area(15); pen.fillStyle = pen.strokeStyle = dots(tone(page, c.fill, .42), { x, y }); area(15); },
    path(points, { c, s }) { trace(points); stroke(rgba(c.fill, .8), 2 * s); },
    line(way, how) { curve(way); press(() => link(way, how, how.wide * 1.15)); },
    petal(x, y, r, { c, full, wait: due }) { circle(x, y, r); fill(rgba(full ? c.fill : easel.ink.page)); if (!full) stroke(rgba(c.fill), max(.8, r * .3)); if (due) wait(r); },
    disc(x, y, r, { c, no, k }) { const other = tone(easel.ink.p1, easel.ink.p2, abs(c.fill[0] - easel.ink.p2[0]) < 60 ? 0 : 1); circle(x + r * .2, y + r * .16, r); press(() => fill(rgba(other, .55))); circle(x, y, r); fill(rgba(c.fill)); count(x, y, r * 1.12, no, rgba(c.on)); },
  };

  // ---------- Hills: mountains in malachite and azurite that fade into the silk, notes are seals ----------
  const tile = (x, y, r, round = .3) => { pen.beginPath(); pen.roundRect(x - r, y - r, 2 * r, 2 * r, r * round); };
  const ridge = (W, H, high, wave, shift) => { pen.beginPath(); pen.moveTo(0, H); for (let u = 0; u <= W + 12; u += 12) { const t = u / 160 * wave + shift; pen.lineTo(u, H - high * (.55 + .28 * sin(t) + .17 * sin(t * 2.3 + 1.7))); } pen.lineTo(W, H); pen.closePath(); };
  const hills = {
    back(W, H) { const { page, p1, p2 } = easel.ink; for (const [high, wave, shift, c, t] of [[.42, .55, .6, p2, .1], [.27, .8, 2.4, p1, .16], [.13, 1.2, 4.2, p2, .2]]) { const g = pen.createLinearGradient(0, H * (1 - high), 0, H); g.addColorStop(0, rgba(c, t * 1.5)); g.addColorStop(1, rgba(c, 0)); ridge(W, H, H * high, wave, shift); fill(g); } },
    land(area, { c, top, bottom }) {
      const { page, p3 } = easel.ink, g = pen.createLinearGradient(0, top, 0, bottom);
      g.addColorStop(0, solid(page, c.fill, .5)); g.addColorStop(.35, solid(page, c.fill, .27)); g.addColorStop(1, solid(page, c.fill, .06));
      pen.fillStyle = pen.strokeStyle = solid(page, p3, .75); area(16.2);
      pen.fillStyle = pen.strokeStyle = g; area(15);
    },
    path(points, { s }) { trace(points); stroke(rgba(easel.ink.p3), 1.8 * s); },
    petal(x, y, r, { c, full, wait: due }) { circle(x, y, r * .95); fill(full ? rgba(c.fill) : solid(easel.ink.page, easel.ink.surface, .7)); stroke(rgba(c.fill, full ? 1 : .55), max(.7, r * .24)); if (due) wait(r); },
    disc(x, y, r, { c, no }) { tile(x, y, r * .98); fill(rgba(c.fill)); if (r > 7) { tile(x, y, r * .82, .22); stroke(rgba(c.on, .6), max(.6, r * .055)); } count(x, y, r * 1.06, no, rgba(c.on)); },
  };

  // ---------- Plum: the way through a course is a branch, notes are blossoms, and sections open from buds ----------
  const blossom = (x, y, r, turn = -PI / 2) => { pen.beginPath(); for (let i = 0; i < 5; i++) { const t = turn + i * TAU / 5; pen.moveTo(x, y); pen.arc(x + cos(t) * r * .52, y + sin(t) * r * .52, r * .5, 0, TAU); } };
  const plum = {
    land(area, { c }) { pen.fillStyle = pen.strokeStyle = solid(easel.ink.page, c.fill, .09); area(15); },
    path(points, { s }) { // thick where the course begins, thin at the end
      points.slice(1).forEach(([x, y], i) => { const [u, v] = points[i], way = i % 2 ? 1 : -1, last = points.length - 1; pen.beginPath(); pen.moveTo(u, v); pen.quadraticCurveTo((u + x) / 2 + (y - v) * .13 * way, (v + y) / 2 - (x - u) * .13 * way, x, y); stroke(rgba(easel.ink.p3, .8), max(1, (4.6 - 3.2 * i / last) * s)); });
    },
    petal(x, y, r, { c, full, turn, wait: due }) { if (full) { blossom(x, y, r * 1.5, turn); fill(rgba(c.fill)); circle(x, y, r * .34); fill(rgba(easel.ink.p4)); } else { circle(x, y, r * .82); fill(solid(easel.ink.page, c.fill, .3)); } if (due) { circle(x, y, r * 1.35); wait(r * .8); } },
    disc(x, y, r, { c, no }) { blossom(x, y, r * 1.34); fill(rgba(c.fill)); circle(x, y, r * .72); fill(rgba(c.fill)); count(x, y, r * 1.08, no, rgba(c.on)); },
  };

  // ---------- Dusk: every note is a low sun in the haze ----------
  const sea = {
    back(W, H) {
      const { page, p1, p2, p3 } = easel.ink, g = pen.createLinearGradient(0, 0, 0, H), dark = easel.dark;
      for (const [stop, c, t] of [[0, p3, dark ? .5 : .13], [.45, page, 0], [.8, dark ? p2 : p1, dark ? .4 : .34], [1, p2, dark ? .55 : .5]]) g.addColorStop(stop, solid(page, c, t));
      pen.fillStyle = g; pen.fillRect(0, 0, W, H);
      for (let i = 0; i < 5; i++) { const v = H * (.8 + i * .045), half = W * (.2 - i * .028); pen.fillStyle = rgba(easel.ink.p4, .3); pen.beginPath(); pen.roundRect(W * .5 - half + sin(i * 2) * 26, v, half * 2, 3, 2); pen.fill(); } // light on the water
    },
    land(area, { c }) { const { page, surface } = easel.ink; pen.fillStyle = pen.strokeStyle = solid(tone(page, surface, .45), c.fill, .1); area(20); pen.fillStyle = pen.strokeStyle = solid(tone(page, surface, .7), c.fill, .1); area(12); },
    petal(x, y, r, { c, full, wait: due }) { circle(x, y, r * 1.7); fill(rgba(c.fill, full ? .22 : .08)); circle(x, y, r * .9); fill(rgba(full ? c.fill : c.pale)); if (due) wait(r); },
    disc(x, y, r, { c, no }) {
      for (const [wide, a] of [[1.75, .12], [1.38, .2]]) { circle(x, y, r * wide); fill(rgba(c.fill, a)); }
      const g = pen.createLinearGradient(0, y - r, 0, y + r);
      g.addColorStop(0, solid(c.fill, easel.ink.p1, .3)); g.addColorStop(.6, rgba(c.fill));
      circle(x, y, r); fill(g); count(x, y, r * 1.08, no, rgba(c.on));
    },
  };

  // ---------- Bauhaus: circle, square, triangle, and straight lines ----------
  const molecule = {
    path(points, { s }) { trace(points); stroke(rgba(easel.ink.ink), 2.4 * s); },
    line(way, how) { const [p, [a, b], [c, d], q] = way; if (how.near) curve(way); else trace(how.far ? [p, [(a + c) / 2, (b + d) / 2], q] : [p, q]); link(way, how, how.wide); },
    petal(x, y, r, { c, full, wait: due }) { pen.beginPath(); pen.rect(x - r * .85, y - r * .85, r * 1.7, r * 1.7); fill(rgba(full ? c.fill : c.pale)); if (due) wait(r); },
    disc(x, y, r, { c, no, place }) {
      const form = no ? place % 3 : 0;
      if (form === 0) circle(x, y, r); else if (form === 1) { pen.beginPath(); pen.rect(x - r * .92, y - r * .92, r * 1.84, r * 1.84); } else shape([[0, -1.24], [1.2, .86], [-1.2, .86]].map(([u, v]) => [u * r, v * r]), x, y);
      fill(rgba(c.fill)); count(x, form === 2 ? y + r * .24 : y, r * (form === 2 ? .94 : 1.12), no, rgba(c.on));
    },
    gem(x, y, r) { circle(x, y, r); fill(rgba(easel.ink.plum)); pen.beginPath(); pen.arc(x, y, r * .5, 0, TAU); fill(rgba(easel.ink.page)); },
  };

  // ---------- Planner: cut paper and stickers with white edges, joined with a pen. A finished section gets a star ----------
  const paper = () => (easel.dark ? tone(easel.ink.page, easel.ink.p0, .82) : easel.ink.p0), shade = () => tone(easel.ink.page, [40, 30, 80], easel.dark ? .6 : .16);
  const stickers = {
    land(area, { c }) { for (const [how, wide] of [[shade(), 20.4], [easel.dark ? tone(easel.ink.page, easel.ink.p0, .3) : paper(), 19], [c.soft, 14.5]]) { pen.fillStyle = pen.strokeStyle = rgba(how); area(wide); } },
    path(points, { s }) { trace(points); dashed([5 * s, 5 * s], () => stroke(rgba(easel.ink.p6, .6), 1.6 * s)); },
    line(way, how) { const pens = { ...how, a: how.a && { fill: how.a.accent }, b: how.b && { fill: how.b.accent } }; curve(way); link(way, pens, how.wide * (how.near ? 1.2 : 1.6), how.near ? [7, 6] : [.1, 4.5]); }, // the stickers are pale, a pen is not
    petal(x, y, r, { c, full, turn, wait: due }) { if (full) { shape(spikes(5, r * 1.5, r * .72, turn), x, y); stroke(rgba(paper()), r * .9); fill(rgba(c.fill)); } else { circle(x, y, r * .85); fill(rgba(paper())); stroke(rgba(c.fill), max(.8, r * .26)); } if (due) { circle(x, y, r * 1.6); wait(r * .8); } },
    disc(x, y, r, { c, no }) { circle(x, y + r * .13, r * 1.24); fill(rgba(shade())); circle(x, y, r * 1.2); fill(rgba(paper())); circle(x, y, r); fill(rgba(c.fill)); count(x, y, r * 1.1, no, rgba(c.on)); },
    gem(x, y, r) { const heart = () => { pen.beginPath(); pen.moveTo(x, y + r * 1.05); pen.bezierCurveTo(x - r * 2, y - r * .3, x - r * .9, y - r * 1.5, x, y - r * .5); pen.bezierCurveTo(x + r * .9, y - r * 1.5, x + r * 2, y - r * .3, x, y + r * 1.05); pen.closePath(); }; heart(); stroke(rgba(paper()), r * .5); fill(rgba(easel.ink.plum)); },
  };

  const all = { map, orbital, fern, waves, hills, plum, sea, molecule, stickers };
  return (name) => ({ ...base, ...all[name] });
};
