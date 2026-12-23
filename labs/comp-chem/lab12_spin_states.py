"""Lab 12: low spin or high spin? The complex [Fe(NH3)6]2+ with all Fe-N distances changed together, for both spin states and
four functionals.    Run:  python lab12_spin_states.py   (about 30 minutes)"""
import sys
import numpy as np
from pyscf import gto
from cctools import KCAL, dft_method, molecule

DISTANCES = {0: (1.95, 2.05, 2.15), 4: (2.15, 2.25, 2.35)}                    # around the two valleys, for 0 and for 4 unpaired electrons
METHODS = (("PBE-D4", "pbe", "d4", 0), ("TPSSh-D4", "tpssh", "d4", 10), ("B3LYP-D4", "b3lyp", "d4", 20), ("PBE0-D4", "pbe0", "d4", 25))

BASIS = {"Fe": "def2-svp", "N": "def2-svp", "H": gto.basis.load("def2-svp", "H")[:2]}      # hydrogen without p functions, to save time


def complex_(d):
    """Iron in the center, six ammonia molecules on the axes, their hydrogens turned away from the metal."""
    atoms = ["Fe 0 0 0"]
    for k, axis in enumerate(np.vstack([np.eye(3), -np.eye(3)])):
        side = np.roll(np.abs(axis), 1)
        third = np.cross(axis, side)
        atoms.append("N %.5f %.5f %.5f" % tuple(d * axis))
        for t in np.radians([10, 130, 250]):
            atoms.append("H %.5f %.5f %.5f" % tuple((d + 0.375) * axis + 0.950 * (np.cos(t) * side + np.sin(t) * third)))
    return "; ".join(atoms)


def energy(d, unpaired, functional, dispersion, density):
    mol = molecule(complex_(d), basis=BASIS, charge=2, unpaired=unpaired)
    mf = dft_method(mol, functional, dispersion, grid=3).to_uks().density_fit()
    # First push the empty orbitals up, or the 3d electrons jump back and forth.
    # Then finish without the push. 1e-5 hartree is 0.006 kcal/mol. The sixth 3d
    # electron never settles better, since three orbitals are equally good for it.
    for shift, limit in ((0.2, 1e-3), (0.0, 1e-5)):
        mf.level_shift, mf.conv_tol = shift, limit
        mf.kernel(dm0=density)
        density = mf.make_rdm1()
    return (mf.e_tot if mf.converged else np.nan), density


e = {}
for unpaired, distances in DISTANCES.items():
    start = None
    for d in distances:
        for name, functional, dispersion, share in METHODS:
            e[name, unpaired, d], density = energy(d, unpaired, functional, dispersion, start)
            if name == "PBE-D4":                       # its density is the start for the other functionals and for the next distance
                start = density
        print(f"finished: {unpaired} unpaired electrons, {d:.2f} A", file=sys.stderr, flush=True)


def valley(name, unpaired):
    """Bottom of the parabola through the three points: distance and energy."""
    d = np.array(DISTANCES[unpaired])
    a, b, c = np.polyfit(d - d[1], [e[name, unpaired, x] for x in d], 2)
    return d[1] - b / (2 * a), c - b * b / (4 * a)


print("            exact exchange   Fe-N low spin   Fe-N high spin   E(high) - E(low)")
for name, functional, dispersion, share in METHODS:
    (low, e_low), (high, e_high) = valley(name, 0), valley(name, 4)
    print(f"{name:10s} {share:10d} % {low:14.2f} A {high:14.2f} A {(e_high - e_low) * KCAL:14.1f} kcal/mol")
print("\nenergies in kcal/mol, relative to the bottom of the high-spin valley")
print("Fe-N (A)     low spin:" + "".join(f"{d:7.2f}" for d in DISTANCES[0]) + "     high spin:" + "".join(f"{d:7.2f}" for d in DISTANCES[4]))
for name, *_ in METHODS:
    low, high = ([(e[name, u, d] - valley(name, 4)[1]) * KCAL for d in DISTANCES[u]] for u in (0, 4))
    print(f"{name:22s}" + "".join(f"{v:7.1f}" for v in low) + " " * 15 + "".join(f"{v:7.1f}" for v in high))
