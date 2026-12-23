"""Lab 5: Kohn-Sham DFT for the helium atom, written from scratch on a radial grid.
Everything is here: the orbital, the Hartree potential, the exchange-correlation potential, the loop.    Run:  python lab05_helium.py
"""
import numpy as np
from scipy.linalg import eigh_tridiagonal

r_max, points = 20.0, 8000
r = np.linspace(0, r_max, points + 1)[1:]
h = r[1] - r[0]
integrate = lambda f: np.trapezoid(np.r_[0, f], np.r_[0, r])


def lowest_orbital(v):
    """u(r) = r R(r) solves -u''/2 + v u = e u, with u = 0 at the nucleus and far away."""
    e, u = eigh_tridiagonal(1 / h**2 + v[:-1], np.full(points - 2, -0.5 / h**2), select="i", select_range=(0, 0))
    u = np.r_[u[:, 0], 0]
    return e[0], u / np.sqrt(integrate(u**2))


def hartree(density):
    """Potential of the electron cloud: charge inside r acts as if it sat at the center, each shell outside adds q/r'."""
    shell = 4 * np.pi * r**2 * density
    inside = np.cumsum(shell) * h - shell * h / 2
    outside = np.cumsum((shell / r)[::-1])[::-1] * h - shell / r * h / 2
    return inside / r + outside


def exchange(density):
    """Local density approximation: energy per electron and potential, from the uniform electron gas."""
    eps = -0.75 * (3 * density / np.pi) ** (1 / 3)
    return eps, 4 / 3 * eps


def correlation(density):
    """Perdew-Zunger fit to the correlation energy of the uniform electron gas (no net spin)."""
    rs = (3 / (4 * np.pi * np.maximum(density, 1e-30))) ** (1 / 3)
    low = -0.1423 / (1 + 1.0529 * np.sqrt(rs) + 0.3334 * rs)
    high = 0.0311 * np.log(rs) - 0.048 + 0.0020 * rs * np.log(rs) - 0.0116 * rs
    eps = np.where(rs >= 1, low, high)
    slope = np.where(rs >= 1, -0.1423 * -(1.0529 / (2 * np.sqrt(rs)) + 0.3334) / (1 + 1.0529 * np.sqrt(rs) + 0.3334 * rs) ** 2,
                     0.0311 / rs + 0.0020 * (np.log(rs) + 1) - 0.0116)
    return eps, eps - rs / 3 * slope


def helium(use_exchange=True, use_correlation=True, half_hartree=False):
    density = np.exp(-2 * r * 1.7) * 2 * 1.7**3 / np.pi        # start from two electrons in a 1s-like cloud
    old = 0
    for step in range(200):
        vh = hartree(density)
        ex, vx = exchange(density) if use_exchange else (0 * r, 0 * r)
        ec, vc = correlation(density) if use_correlation else (0 * r, 0 * r)
        if half_hartree:                                       # exact exchange for two electrons: remove half of the repulsion
            v = -2 / r + vh / 2
        else:
            v = -2 / r + vh + vx + vc
        e, u = lowest_orbital(v)
        new = 2 * u**2 / (4 * np.pi * r**2)
        weight = 4 * np.pi * r**2 * new
        eh = 0.5 * integrate(weight * hartree(new))
        if half_hartree:
            total = 2 * e - eh / 2                             # both electrons feel vh/2; that repulsion was counted twice
            parts = dict(hartree=eh, exchange=-eh / 2, correlation=0.0)
        else:
            ex_new, ec_new = exchange(new)[0] if use_exchange else 0 * r, correlation(new)[0] if use_correlation else 0 * r
            total = 2 * e - integrate(weight * (vh + vx + vc)) + eh + integrate(weight * (ex_new + ec_new))
            parts = dict(hartree=eh, exchange=integrate(weight * ex_new), correlation=integrate(weight * ec_new))
        if abs(total - old) < 1e-8:
            break
        old = total
        density = 0.5 * density + 0.5 * new                    # mix old and new, or the loop swings
    return total, e, parts, step


if __name__ == "__main__":
    print("helium atom (hartree)              total     orbital   Hartree   exchange  correlation  steps")
    for name, options in (("no exchange, no correlation", dict(use_exchange=False, use_correlation=False)),
                          ("exact exchange (Hartree-Fock)", dict(half_hartree=True)),
                          ("LDA exchange only", dict(use_correlation=False)),
                          ("LDA exchange and correlation", dict())):
        total, e, p, n = helium(**options)
        print(f"  {name:30s} {total:9.4f} {e:9.4f} {p['hartree']:9.4f} {p['exchange']:9.4f} {p['correlation']:9.4f} {n:8d}")
    print("  exact                            -2.9037   -0.9036                                      (minus the measured ionization energy)")
