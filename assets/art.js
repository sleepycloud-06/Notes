/* The art on the covers of the courses. Every picture is worked out from its subject, in two inks: the paper (currentColor)
   and the second ink of the course (--second). A course gets its picture by its seal in catalog.js; a seal that is not in
   ART below gets the circles. To add one, write a function that returns SVG for a sheet of 1440 × 240. It is cropped from the left:
   the last 420 always show. */
window.coverArt = (() => {
  const W = 1440, H = 240, f = (n) => +n.toFixed(1);
  const path = (points) => `M${points.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}`;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  /** Organic chemistry: a sheet of fused benzene rings. The discs are its Clar sextets, every third ring. */
  const rings = () => {
    const R = 40, w = R * Math.sqrt(3), bonds = new Set();
    let discs = '';
    for (const r of range(-1, 5)) for (const q of range(-4, 22)) {
      const x = w * (q + r / 2) + 10, y = 1.5 * R * r + 6;
      if (x < -w || x > W + w) continue;
      const corner = range(0, 6).map((i) => [x + R * Math.sin(i * Math.PI / 3), y - R * Math.cos(i * Math.PI / 3)]);
      for (const i of range(0, 5)) bonds.add(path([corner[i], corner[i + 1]].sort((a, b) => Math.round(a[0] - b[0]) || a[1] - b[1])));
      if ((((q - r) % 3) + 3) % 3 === 0) discs += `<circle cx="${f(x)}" cy="${f(y)}" r="${R * .52}"/>`;
    }
    return `<g fill="var(--second)">${discs}</g><path d="${[...bonds].join('')}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`;
  };

  /** Electricity and magnetism: the field lines of a dipole, followed step by step from the positive charge. */
  const field = () => {
    const a = [W - 268, 120], b = [W - 104, 120], lines = [];
    for (const k of range(0, 19)) {
      const angle = (k + .5) * Math.PI / 10, line = [[a[0] + 14 * Math.cos(angle), a[1] + 14 * Math.sin(angle)]];
      for (let n = 0; n < 900; n++) {
        const [x, y] = line.at(-1), ra = Math.hypot(x - a[0], y - a[1]) ** 3, rb = Math.hypot(x - b[0], y - b[1]) ** 3;
        const ex = (x - a[0]) / ra - (x - b[0]) / rb, ey = (y - a[1]) / ra - (y - b[1]) / rb, e = Math.hypot(ex, ey);
        line.push([x + 4 * ex / e, y + 4 * ey / e]);
        if (Math.hypot(x - b[0], y - b[1]) < 12 || Math.abs(x) > 2400 || Math.abs(y) > 1200) break;
      }
      lines.push(path(line.filter((_, i) => i % 3 === 0 || i === line.length - 1)));
    }
    const charge = ([x, y], sign) => `<circle cx="${x}" cy="${y}" r="21" fill="var(--second)"/><path d="M${x - 9} ${y}h18${sign > 0 ? `M${x} ${y - 9}v18` : ''}" stroke="var(--cover)" stroke-width="4.5"/>`;
    return `<path d="${lines.join('')}" fill="none" stroke="currentColor" stroke-width="3"/>${charge(a, 1)}${charge(b, -1)}`;
  };

  /** Inorganic chemistry: a perovskite seen from above. Its octahedra share corners, so each one that turns turns its neighbors back. */
  const crystal = () => {
    const d = 41, tilt = .24, a = 2 * d * Math.cos(tilt);
    let squares = '', ions = '';
    for (const i of range(-1, 18)) for (const j of range(-1, 3)) {
      const x = i * a + 20, y = j * a + 40, turn = (i + j) % 2 ? tilt : -tilt;
      squares += `${path(range(0, 3).map((k) => [x + d * Math.cos(turn + k * Math.PI / 2), y + d * Math.sin(turn + k * Math.PI / 2)]))}Z`;
      ions += `<circle cx="${f(x + a / 2)}" cy="${f(y + a / 2)}" r="14"/>`;
    }
    return `<path d="${squares}" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/><g fill="var(--second)">${ions}</g>`;
  };

  /** Mathematical methods: a square wave put together from sines, with more of them in every row. */
  const waves = () => [1, 2, 3, 6, 24].map((terms, row) => {
    const line = range(0, W).map((x) => [x, 26 + row * 47 - 14 * range(1, terms).reduce((sum, k) => sum + Math.sin((2 * k - 1) * x * Math.PI / 60) / (2 * k - 1), 0) * 4 / Math.PI]);
    return `<path d="${path(line)}" fill="none" stroke="${row === 4 ? 'var(--second)' : 'currentColor'}" stroke-width="${row === 4 ? 6 : 4}" stroke-linejoin="round"/>`;
  }).join('');

  /** For every other course. */
  const circles = () => range(1, 42).map((n) => `<circle cx="1240" cy="200" r="${n * 34}" fill="none" stroke="${n % 3 ? 'currentColor' : 'var(--second)'}" stroke-width="${n % 3 ? 4 : 10}"/>`).join('');

  const ART = { 化: rings, 物: field, 晶: crystal, 数: waves };
  return (seal) => {
    const box = document.createElement('span');
    box.className = 'art';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMid slice">${(ART[seal] ?? circles)()}</svg>`;
    return box;
  };
})();
