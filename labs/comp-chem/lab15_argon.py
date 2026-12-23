"""Lab 15: liquid argon at 94 K, a molecular dynamics program from scratch.    Run:  python lab15_argon.py   (about 1 minute)

Units: length in sigma, energy in epsilon, mass of one argon atom. This makes all numbers of order one."""
import numpy as np

EPSILON, SIGMA, MASS = 119.8, 3.405, 39.948                # K (epsilon / kB), angstrom, u
TIME = SIGMA * np.sqrt(MASS / (EPSILON * 0.8314463))        # one unit of time in picoseconds (0.8314 converts K to u A^2/ps^2)
T, cells = 94.4 / EPSILON, 4
density = 1.374 * 0.602214 / MASS * SIGMA**3               # 1.374 g/cm3, the state that A. Rahman studied in 1964
n = 4 * cells**3
box = (n / density) ** (1 / 3)
dt = 0.004


def forces(x):
    """Lennard-Jones: every pair repels at short distance and attracts at long distance. Periodic box, nearest image."""
    d = x[:, None] - x[None]
    d -= box * np.round(d / box)
    r2 = np.sum(d * d, axis=2)
    np.fill_diagonal(r2, np.inf)
    s6 = np.where(r2 < (box / 2) ** 2, 1 / r2, 0) ** 3
    pull = 24 * (2 * s6 * s6 - s6) / np.where(np.isinf(r2), 1, r2)
    return np.einsum("ij,ijk->ik", pull, d), 2 * np.sum(s6 * s6 - s6), np.sqrt(r2)


rng = np.random.default_rng(0)
corner = np.array([[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0]])
x = np.vstack([corner + [i, j, k] for i in range(cells) for j in range(cells) for k in range(cells)]) * box / cells
v = rng.normal(size=x.shape) * np.sqrt(T)
v -= v.mean(0)
f, u, _ = forces(x)
steps, equilibrate = 12000, 4000
bins = np.linspace(0, box / 2, 100)
histogram, total, path = np.zeros(len(bins) - 1), [], []
for step in range(steps):
    v += dt / 2 * f                                        # velocity Verlet: half a kick, a drift, half a kick
    x = x + dt * v
    f, u, r = forces(x)
    v += dt / 2 * f
    now = np.sum(v * v) / (3 * n - 3)
    if step < equilibrate and step % 20 == 0:
        v *= np.sqrt(T / now)                              # thermostat, only while the crystal melts
    if step >= equilibrate:
        total.append((u + np.sum(v * v) / 2, now, u))
        if step % 10 == 0:
            histogram += np.histogram(r[np.triu_indices(n, 1)], bins)[0]
            path.append(x.copy())
total, path = np.array(total), np.array(path)
middle = (bins[1:] + bins[:-1]) / 2
g = histogram / len(path) / (n / 2 * density * 4 * np.pi * middle**2 * (bins[1] - bins[0]))
lags = np.arange(1, len(path) // 2)
msd = np.array([np.mean(np.sum((path[k:] - path[:-k]) ** 2, axis=2)) for k in lags])
t = lags * 10 * dt
late = t > t[-1] / 3
D = np.polyfit(t[late], msd[late], 1)[0] / 6 * SIGMA**2 / TIME            # A^2/ps; 1 A^2/ps = 1e-4 cm^2/s
print(f"{n} atoms, box {box * SIGMA:.1f} A, time step {dt * TIME * 1000:.1f} fs, {(steps - equilibrate) * dt * TIME:.0f} ps measured")
print(f"energy per atom: drift {abs(np.mean(total[-500:, 0]) - np.mean(total[:500, 0])) / n:.1e} epsilon; potential energy {np.mean(total[:, 2]) / n:.2f} epsilon; temperature {np.mean(total[:, 1]) * EPSILON:.1f} K")
print(f"first peak of g(r): {middle[np.argmax(g)] * SIGMA:.2f} A, height {g.max():.2f}   (Rahman 1964: 3.7 A)")
print(f"diffusion constant: {D * 10:.2f}e-5 cm2/s   (Rahman: 2.43e-5)")
print("r/A   g(r)")
for r0, g0 in list(zip(middle * SIGMA, g))[24::4]:
    print(f"{r0:5.2f} {g0:5.2f}  " + "#" * int(round(15 * g0)))
