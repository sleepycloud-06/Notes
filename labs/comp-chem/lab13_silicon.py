"""Lab 13: crystalline silicon with plane waves. How many k-points, which cutoff, which lattice constant, and the band gap.
Needs the environment "solids".    Run:  python lab13_silicon.py   (about 10 minutes)"""
import os
os.environ["OMP_NUM_THREADS"] = "1"              # GPAW is much faster with one thread; set this before the other imports
import numpy as np
from ase.build import bulk
from ase.eos import EquationOfState
from ase.units import GPa
from gpaw import GPAW, PW
from gpaw.xc import XC


def functional(name):
    """GPAW brings atomic data for LDA and PBE. PBEsol and r2SCAN use those of PBE."""
    if name == "PBEsol":
        xc = XC("PBEsol")
        xc.get_setup_name = lambda: "PBE"
        return xc
    return "MGGA_X_R2SCAN+MGGA_C_R2SCAN" if name == "r2SCAN" else name


def silicon(a=5.43, cutoff=350, k=6, xc="PBE"):
    si = bulk("Si", "diamond", a=a)                       # two atoms in the primitive cell
    si.calc = GPAW(mode=PW(cutoff), xc=functional(xc), kpts={"size": (k, k, k), "gamma": True}, txt=None, convergence={"density": 1e-5})
    return si


print("1. k-points (cutoff 350 eV)          energy per atom relative to the last line, meV")
e = {k: silicon(k=k).get_potential_energy() / 2 for k in (1, 2, 3, 4, 6, 8)}
for k in e:
    print(f"   {k} x {k} x {k}   {(e[k] - e[8]) * 1000:9.1f}")

print("2. cutoff (6 x 6 x 6 k-points)")
e = {c: silicon(cutoff=c).get_potential_energy() / 2 for c in (150, 200, 250, 300, 400, 500)}
for c in e:
    print(f"   {c} eV      {(e[c] - e[500]) * 1000:9.1f}")

print("3. lattice constant and stiffness      measured (without zero-point effects): 5.421 A, 99 GPa")
best = {}
for xc in ("LDA", "PBE", "PBEsol", "r2SCAN"):
    lattice = np.linspace(5.30, 5.62, 7)
    cells = [silicon(a=a, xc=xc, cutoff=400) for a in lattice]
    volume, energy, stiffness = EquationOfState([c.get_volume() for c in cells], [c.get_potential_energy() for c in cells]).fit()
    best[xc] = (4 * volume) ** (1 / 3)
    print(f"   {xc:7s} {best[xc]:.3f} A   {stiffness / GPa:.0f} GPa")

print("4. bands along L - Gamma - X (PBE)      measured gap: 1.17 eV")
si = silicon(a=best["PBE"], k=8)
si.get_potential_energy()
path = si.cell.bandpath("LGX", npoints=61)
bands = si.calc.fixed_density(kpts=path, symmetry="off", nbands=10, convergence={"bands": 8}, txt=None)
energies = np.array([bands.get_eigenvalues(kpt=i) for i in range(len(path.kpts))])
top, bottom = energies[:, 3].max(), energies[:, 4].min()
gamma = int(np.argmin(np.linalg.norm(path.kpts, axis=1)))
where = int(np.argmin(energies[:, 4]))
print(f"   top of the filled bands at Gamma: {abs(energies[gamma, 3] - top) < 0.01}")
print(f"   smallest gap {bottom - top:.2f} eV, from Gamma to {np.linalg.norm(path.kpts[where]) / np.linalg.norm(path.kpts[-1]):.2f} of the way to X (indirect)")
print(f"   smallest gap for light at Gamma {energies[gamma, 4] - energies[gamma, 3]:.2f} eV (direct)")
np.savetxt("silicon_bands.txt", energies[:, :8] - top, fmt="%8.3f")
