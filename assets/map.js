/* The knowledge map (map.html). Every note is a flower: a disc with its number, and around it one petal for each section, full when
   it is done. So the map blooms while the reader studies. The lines between the courses are connections, each with its reason.
   Choose a point, and what belongs to it comes together around it, while the panel beside the map says why.
   connect.js knows what is connected, looks.js how things are drawn, why.js fills the panel. This file puts it all in its place. */
(() => {
  const { el, aria, button, inline, title, seal, cover, watch, due, hash } = window.reader;
  const { build, icon, root, small } = window.shell;
  const main = document.querySelector('main'), setCurrent = build(main);
  setCurrent('map');
  window.reader.math = window.noteBuild(root).math;
  window.reader.settings();
  const web = window.connect(root), { courses } = web, TAU = Math.PI * 2, still = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (low, x, high) => Math.max(low, Math.min(x, high)), mix = (a, b, t) => a + (b - a) * t, far = ([x, y], [u, v]) => Math.hypot(x - u, y - v);

  // ---------- the flowers ----------
  const around = (n) => Math.max(22, n * 8.4 / TAU); // how far from the middle the petals are
  const flowers = courses.flatMap((course, k) => course.notes.map((note, place) => {
    const page = `${course.id}/${note.file}`, no = web.number(page);
    const petals = no ? (window.POINTS?.[page] ?? []).map(([name, exam]) => ({ id: web.address(`${page} | ${name}`), key: hash(name), exam })).filter((p) => !p.exam) : []; // reviews and formula sheets stay small
    petals.forEach((p, i) => { p.turn = i / petals.length * TAU - TAU / 4; });
    return { id: page, course, k, place, note, no, petals, r: no ? 13 : 7.5, ring: around(petals.length), reach: no ? around(petals.length) + 5 : 9, x: 0, y: 0, dx: 0, dy: 0, vx: 0, vy: 0 };
  }));
  const byId = new Map(flowers.map((f) => [f.id, f])), lands = courses.map((course, k) => ({ course, k, own: flowers.filter((f) => f.course === course) }));
  const petalOf = new Map(flowers.flatMap((f) => f.petals.map((p) => [p.id, [f, p]])));
  /** The space that flowers take. A point of the reader has a box as well: the width and height of the name under it. */
  const bounds = (list) => list.reduce((b, f) => { const [side, low] = f.box ? [f.box[0] / 2, f.box[1]] : [f.reach, f.reach]; return { x0: Math.min(b.x0, f.x - side), x1: Math.max(b.x1, f.x + side), y0: Math.min(b.y0, f.y - f.reach), y1: Math.max(b.y1, f.y + low) }; }, { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity });

  // ---------- where they stand. No chance is involved: the map looks the same every time ----------
  /** The number of connections between two notes, or two courses. */
  const counts = (group) => { const n = new Map(); for (const { ends, kind } of web.list().values()) { if (kind === 'mine') continue; const [a, b] = ends.map(group); if (a && b && a !== b) { const key = web.pair(a, b); n.set(key, (n.get(key) ?? 0) + 1); } } return n; };
  const between = counts((id) => web.courseOf(id)?.id), near = [...counts(web.pageOf)].map(([key, n]) => [...key.split(' ').map((id) => byId.get(id)), n]).filter(([a, b]) => a && b), abroad = near.filter(([a, b]) => a.k !== b.k);
  const GAP = 12, SEA = 70, SHORE = 15, NAME = 132; // between the notes of a course, between two courses, from a note to the edge of its land; and the width of a name on the map, in pixels
  function arrange(ratio) {
    const dice = ((seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; })(7);
    const wide = Math.sqrt(ratio), numbers = (list, what) => Float64Array.from(list, what); // these steps run a million times: they work on plain lists of numbers
    /** What is connected comes closer. Each line goes from a to b, and has a pull of its own. */
    const pull = (X, Y, { a, b, by }, heat) => { for (let i = 0; i < a.length; i++) { const p = a[i], q = b[i], dx = X[q] - X[p], dy = Y[q] - Y[p], s = heat * by[i]; X[p] += dx * s; Y[p] += dy * s; X[q] -= dx * s; Y[q] -= dy * s; } };
    /** What stands too close moves apart, until there is room between the middles. */
    const push = (X, Y, rooms) => {
      for (let i = 1; i < rooms.length; i++) for (let j = 0, own = rooms[i]; j < i; j++) {
        const dx = X[j] - X[i] || .1, dy = Y[j] - Y[i] || .1, far = dx * dx + dy * dy, room = own[j];
        if (far >= room * room) continue;
        const d = Math.sqrt(far), s = (room - d) / d * .5;
        X[i] -= dx * s; Y[i] -= dy * s; X[j] += dx * s; Y[j] += dy * s;
      }
    };
    const rooms = (list, room) => list.map((a, i) => numbers(list.slice(0, i), (b) => room(a, b))), lines = (list, of, by) => ({ a: list.map(([a]) => of.indexOf(a)), b: list.map(([, b]) => of.indexOf(b)), by: numbers(list, ([, , n]) => by(n)) });
    // first the courses, as large circles: the best of many tries, where those with many connections are neighbors
    for (const land of lands) land.r = Math.sqrt(land.own.reduce((n, f) => n + (f.reach + GAP) ** 2, 0)) * 1.08;
    const ties = [...between].map(([key, n]) => [...key.split(' ').map((id) => lands.find((l) => l.course.id === id)), n]), most = Math.max(1, ...ties.map((t) => t[2]));
    const seas = rooms(lands, (a, b) => a.r + b.r + SEA - 12), routes = lines(ties, lands, (n) => .12 + .25 * n / most), X = numbers(lands, () => 0), Y = numbers(lands, () => 0);
    let best = Infinity, spots = [];
    for (let turn = 0; turn < 90; turn++) {
      for (let i = 0; i < X.length; i++) { X[i] = (dice() - .5) * 900 * wide; Y[i] = (dice() - .5) * 900 / wide; }
      for (let step = 0; step < 220; step++) {
        pull(X, Y, routes, .12 * (1 - step / 260));
        for (let i = 0; i < X.length; i++) { X[i] -= X[i] * .02 / wide; Y[i] -= Y[i] * .02 * wide; }
        push(X, Y, seas);
      }
      lands.forEach((l, i) => { l.x = X[i]; l.y = Y[i]; });
      const w = Math.max(...lands.map((l) => l.x + l.r)) - Math.min(...lands.map((l) => l.x - l.r)), h = Math.max(...lands.map((l) => l.y + l.r)) - Math.min(...lands.map((l) => l.y - l.r));
      const cost = ties.reduce((sum, [a, b, n]) => sum + n * (Math.hypot(b.x - a.x, b.y - a.y) - a.r - b.r), 0) / 60 + Math.max(w / wide, h * wide) * 2;
      if (cost < best) { best = cost; spots = lands.map((l) => [l.x, l.y]); }
    }
    lands.forEach((l, i) => { [l.x, l.y] = spots[i]; });
    // then the notes of each course: a spiral in the order of reading, turned so that they face the notes they are connected with
    for (const land of lands) { let s = 0; land.path = land.own.map((f, n) => { const step = 2 * f.reach + GAP, angle = n ? Math.sqrt(2 * TAU * (s += step) / step) : 0; return [n ? step * .96 * angle / TAU : 0, angle]; }); }
    const put = (land, twist, flip) => land.own.forEach((f, n) => { const [reach, angle] = land.path[n]; f.x = land.x + Math.cos(flip * angle + twist) * reach; f.y = land.y + Math.sin(flip * angle + twist) * reach; });
    lands.forEach((land) => put(land, 0, 1));
    for (let round = 0; round < 3; round++) for (const land of lands) {
      const own = abroad.filter(([a, b]) => a.course === land.course || b.course === land.course);
      let low = Infinity, how = [0, 1];
      for (const flip of [1, -1]) for (let t = 0; t < 36; t++) { put(land, t / 36 * TAU, flip); const cost = own.reduce((sum, [a, b, n]) => sum + n * Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2), 0); if (cost < low) { low = cost; how = [t / 36 * TAU, flip]; } }
      put(land, ...how);
    }
    // and last they settle: neighbors in a course hold together, and nobody stands on another one
    const U = numbers(flowers, (f) => f.x), V = numbers(flowers, (f) => f.y), gaps = rooms(flowers, (a, b) => a.reach + b.reach + (a.k === b.k ? GAP : SEA + 24)), roads = lines(abroad, flowers, (n) => .001 * Math.min(n, 4));
    for (let step = 0; step < 260; step++) {
      const heat = 1 - step / 300;
      for (let from = 0, k = 0; k < lands.length; from += lands[k++].own.length) {
        const end = from + lands[k].own.length;
        let cx = 0, cy = 0;
        for (let i = from; i < end; i++) { cx += U[i]; cy += V[i]; }
        cx /= end - from; cy /= end - from;
        for (let i = from; i < end; i++) {
          U[i] += (cx - U[i]) * .012 * heat; V[i] += (cy - V[i]) * .012 * heat;
          if (i > from) { const j = i - 1, dx = U[i] - U[j] || .1, dy = V[i] - V[j] || .1, d = Math.sqrt(dx * dx + dy * dy), s = (d - flowers[i].reach - flowers[j].reach - GAP) / d * .22 * heat; U[i] -= dx * s; V[i] -= dy * s; U[j] += dx * s; V[j] += dy * s; }
        }
      }
      pull(U, V, roads, heat);
      for (let i = 0; i < U.length; i++) { U[i] -= U[i] * .0012 / wide * heat; V[i] -= V[i] * .0012 * wide * heat; }
      push(U, V, gaps);
    }
    flowers.forEach((f, i) => { f.x = U[i]; f.y = V[i]; });
    const box = bounds(flowers), cx = (box.x0 + box.x1) / 2, cy = (box.y0 + box.y1) / 2;
    for (const f of flowers) { f.x -= cx; f.y -= cy; }
    for (const land of lands) land.near = land.own.flatMap((a, i) => land.own.slice(0, i).filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < a.reach + b.reach + GAP * 4).map((b) => [a, b])); // what makes the land one piece
    for (const land of lands) land.holes = land.near.flatMap(([a, b], i) => land.near.slice(0, i).flatMap(([c, d]) => { const o = c === a || c === b ? d : d === a || d === b ? c : null, e = o && (c === a || d === a ? b : a); return o && land.near.some(([p, q]) => (p === o && q === e) || (p === e && q === o)) ? [[a, b, o]] : []; })); // three notes that stand together have no hole between them
  }

  // ---------- the page: the map, and beside it the panel ----------
  const canvas = el('canvas'), tags = el('div', { className: 'tags' }), hint = aria(el('div', { className: 'hint', hidden: true }), { live: 'polite' }), probe = el('i', { hidden: true });
  const tool = (name, label, act) => { const b = aria(button(icon(name), act), { label }); b.title = label; return b; };
  const closer = tool('plus', say('Closer'), () => zoom(1.7, W / 2, free() / 2, 260)), away = tool('minus', say('Farther away'), () => zoom(1 / 1.7, W / 2, free() / 2, 260));
  const sky = aria(el('div', { className: 'sky art', tabIndex: 0 }, canvas, tags, hint, aria(el('div', { className: 'zoom' }, closer, away, tool('whole', say('The whole map'), () => go(''))), { role: 'group', label: say('Zoom') }), probe), { role: 'group', label: say('Map of all notes. The arrow keys move from note to note, Enter chooses one, Escape goes back.') });
  const panel = el('section', { className: 'why' });
  main.replaceChildren(sky, panel);
  document.title = `${say('Knowledge map')} | ${say('Notes')}`;
  for (const land of lands) {
    land.tag = cover(el('button', { type: 'button', className: 'land', onclick: () => go(land.course.id) }, seal(el('span', { className: 'seal' }), land.course.id, land.course.seal), title(el('span'), `name:${land.course.id}`, land.course.name, false)), land.course.id);
    tags.append(land.tag);
  }

  // ---------- colors and letters come from the style ----------
  const pen = canvas.getContext('2d'), dot = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  /** A color of the style as numbers, whatever way it is written: it is painted, and read back once. */
  const paints = new Map();
  const color = (value) => {
    probe.style.color = value;
    const how = getComputedStyle(probe).color;
    if (!paints.has(how)) { dot.clearRect(0, 0, 1, 1); dot.fillStyle = '#000'; dot.fillStyle = how; dot.fillRect(0, 0, 1, 1); paints.set(how, [...dot.getImageData(0, 0, 1, 1).data].slice(0, 3)); }
    return paints.get(how);
  };
  const rgba = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`, circle = (x, y, r) => { pen.beginPath(); pen.arc(x, y, Math.max(0, r), 0, TAU); };
  const easel = { pen, circle, rgba, mix, TAU, ink: null, W: 0, H: 0, dpr: 1, dark: false }, looks = window.looks(easel);
  let look = looks(), ink = null;
  const dye = () => {
    const html = document.documentElement, names = (list) => Object.fromEntries(list.map((name) => [name, color(`var(--${name})`)]));
    const face = (name) => { probe.style.fontFamily = `var(--${name})`; const css = getComputedStyle(probe); return [css.fontFamily, css.getPropertyValue(`--${name}-w`).trim() || 600]; };
    ink = easel.ink = { land: courses.map((c) => { cover(probe, c.id); return names(['fill', 'on', 'pale', 'soft', 'accent']); }), ...names(['ink', 'muted', 'off', 'line', 'plum', 'copy', 'surface', 'p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6']), page: color(getComputedStyle(sky).backgroundColor), head: face('head'), body: face('body') };
    cover(probe, '');
    easel.dark = html.dataset.theme === 'dark';
    look = looks(html.dataset.plate);
    sky.style.setProperty('--halo', rgba(look.ground()));
  };

  // ---------- what the reader has done, and what is connected ----------
  let links = [], calm = 1, done = new Set(), waits = new Set(), seeds = []; // calm: the more connections there are, the fainter is each of them. seeds: the points of the reader
  const wanted = { abroad: true, inside: false, mine: true }; // which lines are on the map: between the courses, inside them, those of the reader
  const gather = (mine) => {
    const old = new Map(seeds.map((f) => [f.id, f]));
    for (const f of seeds) byId.delete(f.id);
    seeds = Object.keys(mine.points).map((id) => old.get(`mine~${id}`) ?? { id: `mine~${id}`, k: -1, petals: [], r: 8, reach: 14, x: 0, y: 0, dx: 0, dy: 0, vx: 0, vy: 0 });
    for (const f of seeds) byId.set(f.id, f);
    links = [...web.list().values()].map((x) => ({ ...x, a: spot(x.ends[0]), b: spot(x.ends[1]) })).filter((x) => x.a && x.b);
    calm = Math.min(1, Math.sqrt(240 / (links.filter((x) => x.a.f.k !== x.b.f.k).length || 1)));
    done = new Set(flowers.flatMap((f) => f.petals.filter((p) => mine.done[f.id]?.[p.key]).map((p) => p.id)));
    waits = new Set(flowers.flatMap((f) => { const again = new Set(Object.values(mine.tries[f.id] ?? {}).filter(due).map((q) => q.s)); return f.petals.filter((p) => again.has(web.spots.get(p.id)?.s)).map((p) => p.id); }));
    if (shape) lay();
  };
  /** What stands for a point on the map: its flower, and its petal if it has one. */
  const spot = (id) => { for (let p = id; p; p = web.up(p)) if (petalOf.has(p)) { const [f, petal] = petalOf.get(p); return { f, petal }; } const f = byId.get(web.isMine(id) ? id : web.pageOf(id)); return f ? { f } : null; };
  /** The reader's own points stand near the notes they are connected with, where nothing else is. If there is no room for the name of
      one, it stands without it until the map comes closer. Those without a connection fill the free corners around the lands, and then
      rows below the map. The names of the courses have their places already: see post(). */
  const sow = () => {
    if (!shape || !seeds.length) return;
    const box = bounds(flowers), k = whole, set = [...taken];
    pen.font = `600 13px ${ink.body[0]}`;
    for (const f of seeds) {
      const wide = pen.measureText(web.title(f.id)).width, named = [Math.min(NAME, wide) / k + 8, (13 + Math.min(3, Math.ceil(wide / NAME)) * 16) / k], bare = [24 / k + 8, 13 / k];
      const mates = links.flatMap((x) => (x.a.f === f ? [x.b.f] : x.b.f === f ? [x.a.f] : [])).filter((o) => o.k >= 0), mid = ['x', 'y'].map((i) => mates.reduce((s, o) => s + o[i], 0) / (mates.length || 1));
      const free = (x, y, [w, h]) => !flowers.some((o) => Math.hypot(Math.max(x - w / 2 - o.x, 0, o.x - x - w / 2), Math.max(y - 14 - o.y, 0, o.y - y - h)) < o.reach + 3)
        && !set.some(([u, v, a, b]) => x + w / 2 > u && x - w / 2 < u + a && y + h > v && y - 14 < v + b);
      /** The free place nearest to the middle of its notes, and rather inside the map than outside. */
      const near = ([w, h], most) => {
        let put = null, low = Infinity;
        for (let r = 0; r < most; r += 16) for (let i = 0; i < 24; i++) {
          const [x, y] = [mid[0] + Math.cos(i / 24 * TAU) * r, mid[1] + Math.sin(i / 24 * TAU) * r], out = Math.max(0, box.x0 + w / 2 - x, x + w / 2 - box.x1) + Math.max(0, box.y0 + 14 - y, y + h - box.y1);
          if (r + out * 4 < low && free(x, y, [w, h])) { low = r + out * 4; put = [x, y]; }
        }
        return put;
      };
      /** The first free place in a row, from the left. */
      const along = (y, size, outside) => { for (let x = box.x0 + size[0] / 2; x < Math.max(box.x1 - size[0] / 2, box.x0 + size[0]); x += 12) if (outside(x) && free(x, y, size)) return [x, y]; return null; };
      /** A free corner beside the lands, from below. */
      const corner = (size) => {
        for (let y = box.y1 - size[1], put; y > box.y0 + 14; y -= 12) {
          const beside = flowers.filter((o) => Math.abs(o.y - y) < 60).map((o) => o.x), left = Math.min(...beside), right = Math.max(...beside);
          if ((put = along(y, size, (x) => x < left || x > right))) return put;
        }
        return null;
      };
      let size = named, put = small.matches ? null : mates.length ? near(named, 150) : corner(named);
      if (!put) { size = bare; put = mates.length ? near(bare, 700) : corner(bare); }
      for (let y = box.y1 + 34; !put; y += 20) put = along(y, size, () => true);
      const [w, h] = size;
      [f.x, f.y] = put;
      f.box = size;
      f.bare = size === bare;
      set.push([put[0] - w / 2, put[1] - 14, w, h + 14]);
    }
  };

  // ---------- the camera ----------
  const HALF = .41; // of the height: what the panel covers on a phone (see .why in map.css)
  let W = 0, H = 0, dpr = 1, cam = { x: 0, y: 0, k: 1 }, aim = null, whole = 1, shape = 0; // aim: where the camera is going
  /** Flowers grow less than the land around them when the map comes closer, so there is room for their titles. */
  const grow = (k = cam.k) => { const full = Math.max(whole, .75); return k > full ? Math.sqrt(k * full) : k; };
  const toX = (x) => (x - cam.x) * cam.k + W / 2, toY = (y) => (y - cam.y) * cam.k + H / 2;
  /** The height that nothing covers. */
  const free = () => (small.matches ? H * (1 - HALF) : H);
  const frame = (list, [top, side, bottom], most = 3) => { const box = bounds(list), h = free(), k = Math.min((W - 2 * side) / (box.x1 - box.x0), (h - top - bottom) / (box.y1 - box.y0), most); return { x: (box.x0 + box.x1) / 2, y: (box.y0 + box.y1) / 2 + (H / 2 - (top + (h - top - bottom) / 2)) / k, k }; };
  const home = (list = [...flowers, ...seeds]) => frame(list, small.matches ? [40, 16, 26] : [66, 34, 58], 1.25);
  const hold = (c) => { const box = bounds(flowers); return { k: clamp(whole * .8, c.k, 5), x: clamp(box.x0, c.x, box.x1), y: clamp(box.y0, c.y, box.y1) }; }; // never away from the map

  // ---------- movement: one clock for everything that moves ----------
  let moves = [], asked = 0;
  const redraw = () => { asked ||= requestAnimationFrame(tick); };
  const soft = (t) => (t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2), late = (t) => 1 - (1 - t) ** 3;
  const animate = (name, ms, step, end, ease = soft) => { moves = moves.filter((m) => m.name !== name); if (still.matches || !ms) { step(1); end?.(); } else moves.push({ name, ms, step, end, ease, from: performance.now() }); redraw(); };
  const tick = (now) => {
    asked = 0;
    for (const m of [...moves]) { const t = clamp(0, (now - m.from) / m.ms, 1); m.step(m.ease(t)); if (t === 1) { moves = moves.filter((x) => x !== m); m.end?.(); } }
    if (swing(now)) redraw();
    draw();
    if (moves.length) redraw();
  };
  const fly = (to, ms = 650, ease) => { const from = { ...cam }; aim = to; animate('cam', ms, (t) => { cam = { x: mix(from.x, to.x, t), y: mix(from.y, to.y, t), k: from.k * (to.k / from.k) ** t }; }, () => { aim = null; }, ease); };
  const stop = () => { moves = moves.filter((m) => m.name !== 'cam'); aim = null; };
  /** Comes closer to a place of the screen, or goes away from it. */
  const zoom = (by, x, y, ms = 0) => {
    const c = aim ?? cam, k = clamp(whole * .8, c.k * by, 5), to = hold({ k, x: c.x + (x - W / 2) * (1 / c.k - 1 / k), y: c.y + (y - H / 2) * (1 / c.k - 1 / k) });
    if (ms) fly(to, ms); else { stop(); cam = to; redraw(); }
  };

  // ---------- pulling at a flower: the others follow like things on a cloth, and all of them go home when it is let go ----------
  let held = null;
  const cloth = new Map(flowers.map((f) => [f, []]));
  for (const { own } of lands) own.forEach((f, n) => { const last = own[n - 1]; if (last) { cloth.get(f).push([last, .3]); cloth.get(last).push([f, .3]); } });
  for (const [a, b, n] of near) { const s = Math.min(.12, n * .03) * (a.k === b.k ? 1 : .5); cloth.get(a).push([b, s]); cloth.get(b).push([a, s]); }
  let beat = 0, owed = 0; // when they moved last, and how many steps they are behind: 60 a second, however many pictures the screen shows
  const swing = (now) => {
    if (!held && !flowers.some((f) => f.dx || f.dy)) return false;
    owed = Math.min(6, beat ? owed + (now - beat) * .06 : 1);
    beat = now;
    let busy = !!held || !still.matches;
    for (; busy && owed >= 1; owed--) busy = tug();
    if (!busy) { beat = 0; for (const f of flowers) f.dx = f.dy = f.vx = f.vy = 0; }
    return busy;
  };
  const tug = () => {
    let busy = !!held;
    for (const f of flowers) { if (f === held) continue; let ax = -f.dx * .05, ay = -f.dy * .05; for (const [o, s] of cloth.get(f)) { ax += (o.dx - f.dx) * s * .3; ay += (o.dy - f.dy) * s * .3; } f.vx = (f.vx + ax) * .8; f.vy = (f.vy + ay) * .8; }
    for (const f of flowers) { if (f !== held) { f.dx += f.vx; f.dy += f.vy; } if (Math.abs(f.dx) + Math.abs(f.dy) + Math.abs(f.vx) + Math.abs(f.vy) > .06) busy = true; }
    return busy;
  };

  // ---------- light: what the reader points at, on the map or in the panel. Everything else steps back ----------
  let lit = null, found = null; // { keys: connections, flowers }, and the same for what the search has found
  const touching = (at) => links.filter((x) => [x.a, x.b].some((s) => s.f === at.f && (!at.petal || s.petal === at.petal)));
  const light = (keys, more = []) => { lit = keys && { keys, flowers: new Set([...more, ...links.filter((x) => keys.has(x.key)).flatMap((x) => [x.a.f, x.b.f])]) }; redraw(); };

  // ---------- drawing ----------
  let open = 1, veil = 0; // how far the flowers have opened, and how far the map has stepped back behind a chosen point
  const TIGHT = .84, passes = new Map(); // how closely the roads between two courses run together, and where: see pass()
  const at = (f) => [toX(f.x + f.dx), toY(f.y + f.dy)];
  /** The place of a spot on the screen: that of its petal, or the middle of its flower. */
  const where = ({ f, petal }) => { const [x, y] = at(f), r = f.ring * grow(); return petal ? [x + Math.cos(petal.turn) * r, y + Math.sin(petal.turn) * r] : [x, y]; };
  const apart = (k) => (view.course && view.course !== courses[k].id && view.other !== courses[k].id ? .3 : 1); // the courses the reader did not choose
  function draw() {
    if (!ink || !W) return;
    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
    pen.globalAlpha = 1;
    pen.clearRect(0, 0, W, H);
    pen.lineCap = pen.lineJoin = 'round';
    look.back(W, H, { x: toX(0), y: toY(0), k: cam.k });
    const s = grow(), on = hub || !(lit ?? found) ? null : lit ?? found;
    /** Makes all that is drawn so far fainter, as one piece. */
    const fade = (by) => { pen.save(); pen.globalCompositeOperation = 'destination-out'; pen.globalAlpha = by; pen.fillRect(0, 0, W, H); pen.restore(); };
    passes.clear();
    for (const land of lands) land.at = land.own.reduce(([x, y], f) => { const [a, b] = at(f); return [x + a / land.own.length, y + b / land.own.length]; }, [0, 0]);
    const ground = (list) => { for (const { near: ties, holes, own, k, at: mid } of list) look.land((wide) => {
      for (const three of holes) { pen.beginPath(); three.forEach((f, i) => (i ? pen.lineTo(...at(f)) : pen.moveTo(...at(f)))); pen.fill(); }
      for (const [a, b] of ties) { pen.lineWidth = Math.max(0, 2 * (Math.min(a.reach, b.reach) + wide - 1) * cam.k); pen.beginPath(); pen.moveTo(...at(a)); pen.lineTo(...at(b)); pen.stroke(); }
      for (const f of own) { circle(...at(f), (f.reach + wide) * cam.k); pen.fill(); }
    }, { c: ink.land[k], k, s, at: mid, top: Math.min(...own.map((f) => at(f)[1] - f.reach * cam.k)), bottom: Math.max(...own.map((f) => at(f)[1] + f.reach * cam.k)) }); };
    const plants = (list) => { for (const { k, own } of list) {
      pen.globalAlpha = on ? .35 : 1;
      look.path(own.map(at), { c: ink.land[k], s });
      for (const f of own) { pen.globalAlpha = on && !on.flowers.has(f) ? .25 : 1; bloom(f, ...at(f), s, ink.land[k]); }
      pen.globalAlpha = 1;
    } };
    const behind = lands.filter((land) => apart(land.k) < 1), front = lands.filter((land) => apart(land.k) === 1);
    ground(behind);
    if (behind.length) { plants(behind); fade(.68); }
    ground(front);
    for (const x of links) if (shown(x) || on?.keys.has(x.key)) thread(x, on ? (on.keys.has(x.key) ? 2 : .1) : 1);
    plants(front);
    for (const f of seeds) { pen.globalAlpha = on && !on.flowers.has(f) || view.other ? .25 : 1; look.gem(...at(f), f.r * Math.max(s, .75)); }
    pen.globalAlpha = 1;
    if (veil) fade(.93 * veil);
    if (hub) star();
    label(s, on);
  }
  const shown = (x) => { const ks = [x.a.f.k, x.b.f.k]; return view.other ? ks[0] !== ks[1] && ks.every((k) => k >= 0 && [view.course, view.other].includes(courses[k].id)) : x.own ? wanted.mine : ks[0] === ks[1] ? wanted.inside : wanted.abroad; };
  /** Where the roads between two courses meet: halfway, but beside a third course that lies in between, not across it. */
  const pass = (a, b) => {
    const [x, y] = lands[a].at, dx = lands[b].at[0] - x, dy = lands[b].at[1] - y, far = Math.hypot(dx, dy) || 1, across = [-dy / far, dx / far], along = (from, [u, v]) => from[0] * u + from[1] * v;
    let aside = 0;
    for (const { at: mid, own, k } of lands) {
      const from = [mid[0] - x, mid[1] - y], t = along(from, [dx, dy]) / far ** 2, off = along(from, across), side = off > 0 ? -1 : 1;
      if (k === a || k === b || t < .15 || t > .85) continue;
      const edge = off + side * (Math.max(...own.map((f) => side * along([at(f)[0] - mid[0], at(f)[1] - mid[1]], across) + f.reach * cam.k)) + 6 * cam.k), push = edge / (3 * t * (1 - t)); // a curve does not go all the way to the point that pulls it
      if (side * edge > 0 && Math.abs(push) > Math.abs(aside)) aside = push;
    }
    return [x + dx / 2 + across[0] * aside, y + dy / 2 + across[1] * aside];
  };
  /** A connection. Those between two courses run together in the middle, like roads over a pass, and grow faint where they arrive. */
  const thread = (x, weight) => {
    const p = where(x.a), q = where(x.b), a = x.a.f.k, b = x.b.f.k, abroad = a !== b && a >= 0 && b >= 0, bold = weight > 1 || !!view.other;
    const aside = view.course && !view.other && abroad && ![courses[a].id, courses[b].id].includes(view.course) && weight <= 1;
    pen.globalAlpha = open * Math.min(1, (x.own ? .95 : abroad ? .34 * calm * (bold ? 1 : clamp(.5, cam.k / .8, 1)) : .28) * weight * (view.other ? 1.7 : 1) * (aside ? .15 : 1));
    const pair = Math.min(a, b) * 100 + Math.max(a, b);
    if (abroad && !passes.has(pair)) passes.set(pair, pass(a, b));
    const [mx, my] = passes.get(pair) ?? [];
    const way = abroad ? [p, [mix(p[0], mx, TIGHT), mix(p[1], my, TIGHT)], [mix(q[0], mx, TIGHT), mix(q[1], my, TIGHT)], q]
      : (([u, v]) => [p, [mix(p[0], u, .66), mix(p[1], v, .66)], [mix(q[0], u, .66), mix(q[1], v, .66)], q])([(p[0] + q[0]) / 2 + (q[1] - p[1]) * .14, (p[1] + q[1]) / 2 - (q[0] - p[0]) * .14]);
    look.line(way, { a: ink.land[a], b: ink.land[b], own: !!x.own, far: abroad, faint: abroad && !bold, wide: (x.own ? 2 : 1.1) * Math.max(1, grow()) * (bold ? 1.4 : 1) });
  };
  /** A note, at any size. When the page opens, the flowers of each course open one after the other. */
  const bloom = (f, x, y, s, c) => {
    const turn = clamp(0, open * 1.7 - f.place / lands[f.k].own.length * .7, 1);
    for (const p of f.petals) look.petal(x + Math.cos(p.turn) * f.ring * s * turn, y + Math.sin(p.turn) * f.ring * s * turn, 3.5 * s, { c, full: done.has(p.id), wait: waits.has(p.id), turn: p.turn, s });
    look.disc(x, y, f.r * s, { c, no: s > .62 ? f.no : '', place: f.place, s, ring: f.petals.length && f.ring * s * turn });
  };

  // ---------- one point in the middle, and what belongs to it around: its own course on the left, everything else on the right ----------
  let hub = null, hot = ''; // { id, f, home, petals, spokes, x, y, t, … }: t goes from 0, where all of them stand on the map, to 1. hot: what is lit
  /** What a point is connected with. Around a note stand notes, around a section or a card the very points. */
  const spokesOf = (id) => {
    const note = !id.includes('~'), seen = new Map(), k = spot(id).f.k;
    for (const x of web.of(id)) {
      const to = note && !web.isMine(x.there) ? web.pageOf(x.there) : x.there, there = spot(to);
      if (!there) continue;
      if (!seen.has(to)) seen.set(to, { id: to, spot: there, n: 0, own: false, from: new Set(), left: there.f.k === k && k >= 0 });
      const s = seen.get(to);
      s.n++; s.own ||= !!x.own; s.from.add(x.here);
    }
    const rank = (s) => (s.own ? 0 : 1000) + (s.spot.f.k < 0 ? 0 : s.spot.f.k * 100 + s.spot.f.place);
    return [...seen.values()].sort((a, b) => rank(a) - rank(b));
  };
  /** The parts of a point: the sections of a note, the cards of a section. */
  const partsOf = (id) => {
    const { f } = spot(id), here = web.spots.get(id);
    if (id === f.id) return f.petals.map((p) => p.id);
    return here?.s && !here.c ? (window.POINTS[here.page][here.s - 1][2] ?? []).filter(Boolean).map((name) => web.address(`${web.nameOf(id)} | ${name}`)) : [];
  };
  const choose = (id) => {
    const before = new Map(hub ? [hub, ...hub.spokes].filter((s) => s.now).map((s) => [s.id, s.now]) : []), { f } = spot(id), spokes = spokesOf(id), parts = partsOf(id);
    const joined = (p) => spokes.some((s) => [...s.from].some((from) => web.within(from, p)));
    hub?.tags.remove();
    hub = { id, f, spokes, t: 0, home: spot(id), start: before.get(id), tags: el('div', { className: 'around' }), petals: parts.map((p, i) => ({ id: p, turn: i / parts.length * TAU - TAU / 4, full: petalOf.has(p) ? done.has(p) : joined(p), wait: waits.has(p) })) };
    for (const s of spokes) s.start = before.get(s.id); // what is in front already comes from there
    settle();
    const { petals } = hub, pull = petals.flatMap((p, i) => spokes.filter((s) => !s.off && [...s.from].some((from) => web.within(from, p.id))).map((s) => [i, Math.atan2(s.y - hub.y, s.x - hub.x)]));
    const twist = Array.from({ length: 48 }, (_, i) => i / 48 * TAU).map((a) => [a, pull.reduce((n, [i, to]) => n - Math.cos(petals[i].turn + a - to), 0) + (a > Math.PI ? TAU - a : a) * .02]).sort((a, b) => a[1] - b[1])[0][0];
    for (const p of petals) p.turn += twist;
    animate('hub', 620, (t) => { hub.t = t; });
    animate('veil', 420, ((from) => (t) => { veil = mix(from, 1, t); })(veil));
  };
  const leave = () => {
    if (!hub) return;
    const from = hub.t, gone = hub;
    hub.tags.remove();
    hub.start = null;
    for (const s of hub.spokes) s.start = null;
    animate('hub', 420, (t) => { gone.t = mix(from, 0, t); }, () => { if (hub === gone) hub = null; });
    animate('veil', 420, ((was) => (t) => { veil = mix(was, 0, t); })(veil));
    gone.closing = true;
  };
  /** Gives every spoke its place, and its name beside it. */
  const settle = () => {
    const h = free(), one = W < 600, sides = one ? [[], [...hub.spokes.filter((s) => !s.left), ...hub.spokes.filter((s) => s.left)]] : [hub.spokes.filter((s) => s.left), hub.spokes.filter((s) => !s.left)];
    const lone = !one && hub.spokes.length && (!sides[0].length || !sides[1].length), right = !sides[0].length, beside = lone && hub.spokes.length > 5; // many lines would run through a name below
    hub.one = one;
    hub.size = one ? 1.7 : W < 740 ? 2.1 : 2.5;
    hub.x = one ? 60 : lone ? W * (beside ? (right ? .36 : .64) : right ? .3 : .7) : W / 2;
    hub.y = one ? h / 2 : h / 2 - 12;
    const reach = one ? 96 : clamp(118, W * .19, 290), slim = Math.min(300, (one || lone ? W - (one || right ? hub.x : W - hub.x) : W / 2) - reach - 38), row = one ? 50 : 62;
    hub.tags.replaceChildren();
    const later = [];
    sides.forEach((list, side) => {
      const fits = Math.max(2, Math.floor((h - (one ? 12 : 60)) / row)), over = list.length > fits, room = over ? fits - 1 : list.length, way = side ? 1 : -1;
      list.forEach((s, i) => {
        s.off = i >= room;
        s.x = hub.x + way * reach;
        s.y = hub.y + (i - (room - (over ? .2 : 1)) / 2) * row;
        if (s.off) return;
        const n = s.spot.f.k < 0 || hub.id.includes('~') ? '' : plural(s.n, 'connection'), place = web.place(s.id);
        s.node = el('button', { type: 'button', className: `spoke${side ? '' : ' left'}`, onclick: () => go(s.id) }, el('b', { innerHTML: inline(web.short(s.id)) }), el('small', { innerHTML: web.bare(inline(s.left && n ? n : place)) }));
        s.node.style.cssText = `width:${slim}px;${side ? `left:${s.x + 22}px` : `right:${W - s.x + 22}px`};top:${s.y}px`;
        for (const [type, id] of [['pointerenter', s.id], ['focus', s.id], ['pointerleave', ''], ['blur', '']]) s.node.addEventListener(type, () => warm(id));
        hub.tags.append(s.node);
      });
      if (one) later.push(() => { for (const s of list) if (!s.off && s.node.firstChild.offsetHeight > 24) s.node.lastChild.hidden = true; }); // two lines are all there is room for
      if (over) { const more = button(say('{n} more in the list', { n: list.length - room }), () => pane.reveal(), `spoke more${side ? '' : ' left'}`); more.style.cssText = `width:${slim}px;${side ? `left:${hub.x + reach - 12}px` : `right:${W - hub.x + reach - 12}px`};top:${hub.y + (room - (room - .2) / 2) * row}px`; hub.tags.append(more); }
    });
    if (!one) {
      const name = el('div', { className: `core${beside ? (right ? ' before' : ' behind') : ''}` }, el('b', { innerHTML: inline(web.short(hub.id)) })), ring = (hub.petals.length ? around(hub.petals.length) + 7 : 15) * hub.size;
      name.style.cssText = beside ? `${right ? `right:${W - hub.x + ring + 8}` : `left:${hub.x + ring + 8}`}px;top:${hub.y}px;max-width:${(right ? hub.x : W - hub.x) - ring - 26}px` : `left:${hub.x}px;top:${hub.y + ring + 8}px;max-width:${Math.min(230, reach * 2 - 60)}px`;
      hub.tags.append(name);
    }
    window.reader.math?.(hub.tags);
    if (!hub.tags.isConnected) tags.append(hub.tags);
    for (const act of later) act();
  };
  const warm = (id) => { if (hot === id) return; hot = id; pane.lit(id); redraw(); };
  function star() {
    const { t, one } = hub, s0 = grow(), start = hub.start ?? where(hub.home), x = mix(start[0], hub.x, t), y = mix(start[1], hub.y, t), s = mix(s0, hub.size, t), c = ink.land[hub.f.k], ring = around(hub.petals.length) * s * t;
    hub.now = [x, y];
    hub.at = new Map(hub.petals.map((p) => [p.id, [x + Math.cos(p.turn) * ring, y + Math.sin(p.turn) * ring]]));
    for (const sp of hub.spokes) { const from = sp.start ?? where(sp.spot); sp.now = sp.off ? from : [mix(from[0], sp.x, t), mix(from[1], sp.y, t)]; }
    for (const sp of hub.spokes) {
      if (sp.off) continue;
      const q = sp.now, way = q[0] > x ? 1 : -1, roots = new Set([...sp.from].map((id) => { for (let p = id; p; p = web.up(p)) if (hub.at.has(p)) return p; return ''; }));
      for (const from of roots) {
        const p = hub.at.get(from) ?? [x, y], reach = Math.abs(q[0] - x);
        pen.globalAlpha = t * (!hot || hot === sp.id || (hot === from && from) ? 1 : .15);
        look.line([p, [p[0] + reach * .5 * way, p[1]], [q[0] - reach * .5 * way, q[1]], q], { a: c, b: ink.land[sp.spot.f.k], own: sp.own, far: !sp.left, faint: false, wide: sp.own ? 2.6 : 1.8, near: true });
      }
    }
    pen.globalAlpha = 1;
    const wall = (u, v, r) => { circle(u, v, r); pen.fillStyle = rgba(look.ground()); pen.fill(); }; // keeps the lines away from what stands on them
    if (c) {
      const big = 13 * s * (hub.petals.length ? 1 : .9);
      wall(x, y, big + 3);
      for (const p of hub.petals) { const [u, v] = hub.at.get(p.id), r = (hot === p.id ? 4.6 : 3.4) * s; wall(u, v, r + 2); look.petal(u, v, r, { c, full: p.full, wait: p.wait, turn: p.turn, s, near: true }); }
      look.disc(x, y, big, { c, no: hub.f.no, place: hub.f.place, s, ring: hub.petals.length && ring, near: true });
    } else look.gem(x, y, 11 * s); // its lines have its color, so they may run into it
    for (const sp of hub.spokes) {
      if (sp.off) continue;
      const [u, v] = sp.now, d = ink.land[sp.spot.f.k], r = mix(sp.spot.f.r * s0, hot === sp.id ? 14.5 : 12.5, t);
      if (d) { wall(u, v, r + 3); look.disc(u, v, r, { c: d, no: sp.spot.f.no, place: sp.spot.f.place, s: r / 13, near: true }); } else look.gem(u, v, r * .8);
    }
    hub.tags.style.opacity = clamp(0, t * 2.4 - 1.4, 1);
  }

  // ---------- names on the map: the courses, the reader's own points, and the notes as soon as there is room for them ----------
  const names = new Map(), sizes = new Map();
  let taken = []; // where names and buttons stand, in the measure of the map
  /** Where the name of each course stands: above its land or below it, wherever it covers least. The points of the reader make way for it. */
  const post = (c) => {
    for (const land of lands) land.tag.classList.add('brief');
    const X = (x) => (x - c.x) * c.k + W / 2, Y = (y) => (y - c.y) * c.k + H / 2, set = [...(small.matches ? [[0, 0, 60, 60]] : [[W - 66, H - 146, 60, 140]]), ...look.keep(W, H)], end = free();
    for (const land of [...lands].sort((a, b) => a.y - b.y)) {
      const w = land.tag.offsetWidth, h = land.tag.offsetHeight, mid = land.own.reduce((n, f) => n + X(f.x) / land.own.length, 0), half = Math.max(...land.own.map((f) => Math.abs(X(f.x) - mid)));
      let low = Infinity;
      for (const below of [false, true]) for (let dx = -half; dx <= half; dx += 8) {
        const x0 = mid + dx - w / 2, over = land.own.filter((f) => Math.abs(X(f.x) - mid - dx) < w / 2 + (f.reach + SHORE) * c.k), edges = (over.length ? over : land.own).map((f) => Y(f.y) + (below ? 1 : -1) * (f.reach + SHORE) * c.k), y0 = below ? Math.max(...edges) + 2 : Math.min(...edges) - h - 2;
        const gap = (f) => Math.hypot(Math.max(x0 - X(f.x), 0, X(f.x) - x0 - w), Math.max(y0 - Y(f.y), 0, Y(f.y) - y0 - h));
        const cost = flowers.reduce((n, f) => n + 8 * Math.max(0, f.reach * c.k + 4 - gap(f)) + (f.k === land.k ? 0 : 1.2 * Math.max(0, (f.reach + SHORE) * c.k - gap(f))), 0)
          + set.reduce((n, [u, v, a, b]) => n + Math.max(0, Math.min(u + a, x0 + w) - Math.max(u, x0) + 8) * Math.max(0, Math.min(v + b, y0 + h) - Math.max(v, y0) + 4) / 6, 0)
          + 14 * (Math.max(0, 6 - x0) + Math.max(0, x0 + w - W + 6) + Math.max(0, 6 - y0) + Math.max(0, y0 + h - end + 6)) + Math.abs(dx) * .1 + (below ? 9 : 0);
        if (cost < low) { low = cost; land.post = { x: (mid + dx - W / 2) / c.k + c.x, y: ((below ? y0 : y0 + h) - H / 2) / c.k + c.y, below }; land.box = [x0, y0, w, h]; }
      }
      set.push(land.box);
    }
    taken = set.map(([x, y, w, h]) => [(x - W / 2) / c.k + c.x, (y - H / 2) / c.k + c.y, w / c.k, h / c.k]);
  };
  /** Finds a place for all names and all points of the reader. The more there are, the smaller is the whole map, and the more room
      a name takes on it, so this goes on until both fit together. A map that is seen as a whole stays whole. */
  const lay = (fresh = false) => {
    const atHome = fresh || Math.abs((aim ?? cam).k - whole) < .001;
    let c = home(flowers);
    for (let i = 0; i < 6; i++) {
      whole = c.k;
      post(c);
      sow();
      const next = home(), fits = next.k > c.k * .99;
      c = next;
      if (fits) break;
    }
    whole = c.k;
    if (atHome) { stop(); cam = c; }
  };
  const move = (node, x, y) => { const to = `translate(${Math.round(x * 2) / 2}px,${Math.round(y * 2) / 2}px)`; if (node.style.transform !== to) node.style.transform = to; };
  const label = (s, on) => {
    const seen = new Set(), show = !hub || hub.closing, end = free();
    const name = (f, make) => { if (!names.has(f.id)) { const node = make(); names.set(f.id, node); tags.append(node); } seen.add(f.id); const node = names.get(f.id), [x, y] = at(f); node.style.opacity = on && !on.flowers.has(f) ? .25 : ''; node.classList.toggle('aside', f.k >= 0 && apart(f.k) < 1); move(node, x, y + (f.k < 0 ? 11 : f.reach * s + 4)); };
    for (const land of lands) {
      const { tag, post: p } = land, box = show && p && land.own.reduce((b, f) => [Math.min(b[0], toX(f.x)), Math.max(b[1], toX(f.x)), Math.min(b[2], toY(f.y)), Math.max(b[3], toY(f.y))], [Infinity, -Infinity, Infinity, -Infinity]);
      tag.hidden = !box || (small.matches && view.course === land.course.id) || box[1] < 40 || box[0] > W - 40 || box[3] < 60 || box[2] > end - 60;
      if (tag.hidden) continue;
      const w = tag.offsetWidth, h = tag.offsetHeight, x = toX(p.x) - w / 2, y = toY(p.y) + (p.below ? 0 : -h), aside = apart(land.k) < 1;
      tag.classList.toggle('aside', aside);
      if (aside && (small.matches || x < 0 || x > W - w || y < 0 || y > end - h)) { tag.hidden = true; continue; } // nobody asked for it
      tag.classList.toggle('brief', cam.k < whole * 1.5); // a phone shows only its icon as long as the land is small
      move(tag, clamp(8, x, W - w - 8), clamp(8, y, end - h - 8)); // it stays on the screen as long as its land is there
    }
    if (show) {
      if (66 * cam.k - 54 * s > (small.matches ? 34 : 44)) { // only where no other name stands already
        const set = [];
        for (const f of [...flowers].sort((a, b) => !a.no - !b.no || apart(b.k) - apart(a.k))) {
          const [x, y] = at(f), top = y + f.reach * s + 4;
          if (x < -60 || x > W + 60 || y < -40 || y > end + 40) continue;
          name(f, () => title(el('div', { className: 'name' }), `title:${f.id}`, f.note.title, false, web.bare));
          const node = names.get(f.id), [w, h] = sizes.get(f.id) ?? (() => { const range = document.createRange(); range.selectNodeContents(node); const r = range.getBoundingClientRect(), size = [r.width, r.height]; if (r.width) sizes.set(f.id, size); return size; })();
          if (set.some(([u, v, a, b]) => Math.abs(u - x) < (a + w) / 2 + 4 && top < v + b && v < top + h) || (!f.no && flowers.some((o) => o !== f && Math.hypot(Math.max(Math.abs(at(o)[0] - x) - w / 2, 0), Math.max(top - at(o)[1], 0, at(o)[1] - top - h)) < o.reach * s))) seen.delete(f.id); else set.push([x, top, w, h]);
        }
      }
      for (const f of seeds) if (!f.bare || cam.k > whole * 1.5) {
        name(f, () => el('div', { className: 'name own' }));
        const node = names.get(f.id), words = web.title(f.id); if (node.dataset.now !== words) { node.dataset.now = words; node.innerHTML = inline(words); }
      }
    }
    for (const [key, node] of names) { if (!byId.has(key)) { node.remove(); names.delete(key); } else node.hidden = !seen.has(key); }
  };

  // ---------- the pointer: it moves the map, comes closer, pulls at a flower, and chooses ----------
  const fingers = new Map(), place = (e) => { const r = sky.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  let first = null, moved = false, pull = null, speed = [0, 0, 0], drain = 1; // speed: x and y in pixels per millisecond, and when
  /** What is at a place of the screen: a point, or the land of a course. */
  const under = (p, touch = false) => {
    const nearest = (list, spotOf, most) => list.reduce((best, x) => { const d = far(p, spotOf(x)); return d < best[1] ? [x, d] : best; }, [null, most])[0];
    if (hub) {
      if (hub.t < .9 || hub.closing) return null;
      const petal = nearest(hub.petals, (x) => hub.at.get(x.id), Math.max(touch ? 16 : 11, 4 * hub.size)), sp = nearest(hub.spokes.filter((x) => !x.off), (x) => x.now, 22);
      return petal ? { id: petal.id, p: hub.at.get(petal.id), petal } : sp ? { id: sp.id, p: sp.now, spoke: true } : null;
    }
    const s = grow(), seed = nearest(seeds, at, touch ? 22 : 15);
    if (seed) return { id: seed.id, f: seed, p: at(seed), r: 14 };
    const f = [...flowers].filter((o) => far(p, at(o)) < Math.max(o.reach * s + 3, touch ? 15 : 10)).sort((a, b) => far(p, at(a)) - far(p, at(b)))[0];
    if (f && (f.reach * s > (touch ? 13 : 7))) {
      const petal = s > (touch ? 1.3 : .6) && far(p, at(f)) > f.r * s + 2 && nearest(f.petals, (x) => where({ f, petal: x }), 11 * s);
      return petal ? { id: petal.id, f, petal, p: where({ f, petal }), r: 4 * s } : { id: f.id, f, p: at(f), r: f.reach * s };
    }
    const land = lands.find(({ own }) => own.some((o) => far(p, at(o)) < (o.reach + SHORE) * cam.k));
    return land && land.course.id !== view.course ? { id: land.course.id, course: true } : null;
  };
  /** Shows what a click would choose. */
  const point = (it) => {
    const key = it?.id ?? '';
    if (sky.dataset.over === key) return;
    sky.dataset.over = key;
    if (hub) warm(key); else light(it?.f ? new Set(touching(it).map((x) => x.key)) : null, it?.f ? [it.f] : []);
    hint.hidden = !it?.p || !!it.spoke;
    if (hint.hidden) return;
    const { f } = spot(it.id), some = f.petals.filter((p) => done.has(p.id)).length;
    hint.replaceChildren(el('b', { innerHTML: inline(web.title(it.id)) }), el('small', { innerHTML: inline(!it.petal && some ? say('{n} of {all} sections done', { n: some, all: f.petals.length }) : it.petal ? [done.has(it.id) && say('Done'), waits.has(it.id) && say('Has a question to review')].filter(Boolean).join(say(', ')) || (hub ? '' : web.place(it.id)) : web.place(it.id)) }));
    window.reader.math?.(hint);
    const w = hint.offsetWidth, h = hint.offsetHeight, above = it.p[1] - (it.r ?? 14) - h - 8;
    move(hint, clamp(8, it.p[0] - w / 2, W - w - 8), above > 6 ? above : it.p[1] + (it.r ?? 14) + 8);
  };
  sky.addEventListener('pointerdown', (e) => {
    if (e.button || e.target.closest('.zoom')) return;
    const p = place(e);
    if (!fingers.size) { moved = false; first = p; pull = e.pointerType === 'mouse' && !hub ? under(p)?.f : null; if (pull?.k < 0) pull = null; }
    fingers.set(e.pointerId, p);
    stop();
  });
  sky.addEventListener('pointermove', (e) => {
    const p = place(e), was = fingers.get(e.pointerId);
    if (!was) { if (e.pointerType === 'mouse') { const over = e.target.closest('.land, .spoke, .zoom'); if (!over) point(under(p)); else if (!over.matches('.spoke')) point(null); } return; }
    if (!moved) { if (far(p, first) < 6) return; moved = true; point(null); if (e.pointerType === 'mouse') sky.setPointerCapture(e.pointerId); sky.classList.add('moving'); }
    const before = [...fingers.values()];
    fingers.set(e.pointerId, p);
    if (hub) return;
    const after = [...fingers.values()], now = performance.now(), dt = Math.max(1, now - speed[2]);
    if (pull) { held = pull; [held.dx, held.dy] = [0, 1].map((i) => (p[i] - first[i]) / cam.k); } else {
      const mid = (list) => [0, 1].map((i) => list.reduce((n, q) => n + q[i], 0) / list.length), a = mid(before), b = mid(after), d = [b[0] - a[0], b[1] - a[1]];
      cam = hold({ ...cam, x: cam.x - d[0] / cam.k, y: cam.y - d[1] / cam.k });
      speed = [mix(speed[0], d[0] / dt, .4), mix(speed[1], d[1] / dt, .4), now];
      if (after.length === 2) { zoom(far(...after) / Math.max(1, far(...before)), ...b); speed = [0, 0, now]; }
    }
    redraw();
  });
  const release = (e) => {
    if (!fingers.delete(e.pointerId) || fingers.size) return;
    sky.classList.remove('moving');
    if (!moved || hub) return;
    if (pull) { held = null; pull = null; } else if (performance.now() - speed[2] < 60 && Math.hypot(speed[0], speed[1]) > .25) fly(hold({ ...cam, x: cam.x - speed[0] * 170 / cam.k, y: cam.y - speed[1] * 170 / cam.k }), 480, late);
    speed = [0, 0, 0];
    redraw();
  };
  sky.addEventListener('pointerup', release);
  sky.addEventListener('pointercancel', release);
  sky.addEventListener('pointerleave', () => fingers.size || point(null));
  sky.addEventListener('click', (e) => {
    if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; return; } // it was a pull
    if (e.target.closest('button')) return;
    const it = under(place(e), matchMedia('(pointer: coarse)').matches);
    if (it) { point(null); go(it.id); } else if (!hub || hub.t === 1) back();
  }, true);
  sky.addEventListener('dblclick', (e) => { if (!hub && !e.target.closest('button') && !under(place(e))) zoom(1.8, ...place(e), 260); });
  sky.addEventListener('wheel', (e) => {
    e.preventDefault();
    const by = Math.exp(-e.deltaY * (e.deltaMode ? 24 : 1) * (e.ctrlKey ? .01 : .0018));
    if (hub) { drain = by < 1 ? drain * by : 1; if (drain < .6) { drain = 1; back(); } return; } // going away leaves the point
    point(null);
    zoom(by, ...place(e));
  }, { passive: false });
  sky.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (e.key === 'Escape') back();
    else if (e.key === '+' || e.key === '=') zoom(1.5, W / 2, free() / 2, 200);
    else if (e.key === '-') zoom(1 / 1.5, W / 2, free() / 2, 200);
    else if (e.key === '0') go('');
    else if (step && hub) { // the arrows go from name to name
      const all = [...hub.tags.querySelectorAll('.spoke')], here = document.activeElement, box = (n) => { const r = n.getBoundingClientRect(); return [n.classList.contains('left') ? 0 : 1, r.top + r.height / 2]; }, [side, y] = all.includes(here) ? box(here) : [step[0] < 0 ? 0 : 1, step[1] < 0 ? Infinity : -Infinity];
      const next = all.filter((n) => n !== here && (step[0] ? box(n)[0] === (step[0] > 0 ? 1 : 0) && (side !== box(n)[0] || !all.includes(here)) : box(n)[0] === side && (box(n)[1] - y) * step[1] > 0)).sort((a, b) => Math.abs(box(a)[1] - (Number.isFinite(y) ? y : hub.y)) - Math.abs(box(b)[1] - (Number.isFinite(y) ? y : hub.y)))[0];
      next?.focus();
    } else if (step) { // and from note to note
      const now = byId.get(sky.dataset.over), [x, y] = now ? at(now) : [W / 2, free() / 2], all = [...flowers, ...seeds].filter((f) => f !== now && (!view.course || apart(f.k) === 1));
      const best = all.map((f) => { const [u, v] = at(f), dx = u - x, dy = v - y, along = dx * step[0] + dy * step[1], beside = Math.abs(dx * step[1] + dy * step[0]); return [f, !now ? Math.hypot(dx, dy) : along > 4 && beside < along * 1.6 ? along + beside * 1.8 : Infinity]; }).sort((a, b) => a[1] - b[1])[0];
      if (best && best[1] < Infinity) {
        const [f] = best, [u, v] = at(f), seen = () => { sky.dataset.over = ''; point({ id: f.id, f, p: at(f), r: f.reach * grow() }); };
        if (u < 40 || u > W - 40 || v < 70 || v > free() - 40) fly(hold({ ...cam, x: f.x, y: f.y + (H - free()) / 2 / cam.k }), 260);
        if (moves.length) setTimeout(seen, 290); else seen();
      }
    } else if (e.key === 'Enter' && e.target === sky && byId.has(sky.dataset.over)) { const id = sky.dataset.over; point(null); go(id); } else return;
    e.preventDefault();
  });

  // ---------- where the reader is: the address says it, so the Back button works ----------
  let view = {}, stay = false, above = ''; // { course, other } or { point }; above: the last address without a point
  const here = () => decodeURIComponent(location.hash.slice(1));
  const go = (address, put = false) => { stay = put; if (here() === address) show(); else if (address) location.hash = address; else { history.pushState(null, '', location.pathname + location.search); show(); } };
  /** From a point to the map, from a course to all of them. The map stays where it is. */
  const back = () => { if (view.point) go(above, true); else if (view.course) go('', true); };
  const show = () => {
    const wants = here(), [a, b] = wants.split('+'), known = (id) => courses.some((c) => c.id === id), was = view, at0 = stay;
    stay = false;
    view = known(a) ? { course: a, ...(known(b) && b !== a && { other: b }) } : wants && spot(wants) ? { point: web.nameOf(wants) === null ? web.pageOf(wants) : wants } : {};
    if (!view.point) above = wants;
    sky.classList.toggle('chosen', !!view.point);
    point(null);
    hot = '';
    pane.show(view);
    if (view.point) return hub?.id === view.point && !hub.closing ? redraw() : choose(view.point);
    if (was.point) leave();
    if (at0 || (was.point && JSON.stringify(was) === JSON.stringify(view))) return redraw();
    const list = view.course ? flowers.filter((f) => f.course.id === view.course || f.course.id === view.other) : null;
    fly(list ? frame(list, small.matches ? [52, 30, 30] : [84, 76, 60], small.matches ? 1.7 : 2.7) : home());
  };

  // ---------- the panel, and the start ----------
  const state = { done: (id) => done.has(id), waits: (id) => waits.has(id), progress: (page) => { const list = byId.get(page)?.petals ?? []; return { n: list.filter((p) => done.has(p.id)).length, all: list.length }; } };
  /** What the reader points at in the panel: connections (keys), points (ids), and the one that `there` is around a chosen point. */
  const glow = (x) => {
    if (hub && !hub.closing) return warm(!x?.there ? '' : hub.spokes.find((s) => s.id === x.there || web.within(x.there, s.id))?.id ?? x.there);
    light(x && (x.keys || x.ids) ? new Set(x.keys ?? []) : null, (x?.ids ?? []).map((id) => spot(id)?.f).filter(Boolean));
  };
  const pane = window.why({ web, panel, go, partsOf, wanted, state, redraw, glow, found: (ids) => { found = ids && { keys: new Set(), flowers: new Set(ids.map((id) => spot(id)?.f).filter(Boolean)) }; redraw(); } });
  const fit = () => {
    const w = sky.clientWidth, h = sky.clientHeight;
    if (!w || !h || (w === W && h === H && dpr === Math.min(2, devicePixelRatio || 1))) return;
    const fresh = !W;
    dpr = easel.dpr = Math.min(2, devicePixelRatio || 1); W = easel.W = w; H = easel.H = h;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const ratio = clamp(.6, w / free(), 1.9);
    if (Math.abs(Math.log(ratio / (shape || 1e-9))) > .3) { shape = ratio; arrange(ratio); }
    sky.style.setProperty('--name', `${clamp(13, w * .0225, 17)}px`);
    lay(fresh);
    if (hub && !hub.closing) settle();
    draw();
  };
  watch((mine) => { dye(); gather(mine); if (!W) return; if (hub && !hub.closing && view.point) { if (spot(view.point)) { const t = hub.t; choose(view.point); if (t === 1) { moves = moves.filter((m) => m.name !== 'hub'); hub.t = 1; } } else go(above, true); } pane.show(view, true); redraw(); });
  fit();
  new ResizeObserver(fit).observe(sky);
  document.fonts.ready.then(() => { dye(); lay(); sizes.clear(); redraw(); });
  new MutationObserver(() => { dye(); redraw(); document.fonts.ready.then(() => { dye(); lay(); sizes.clear(); redraw(); }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-style', 'data-theme', 'data-plate', 'data-size'] });
  addEventListener('hashchange', show);
  show();
  if (!view.point && !still.matches) { open = 0; animate('open', 1100, (t) => { open = t; }, null, late); }
})();
