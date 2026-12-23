"""Lab 6, second part: two argon atoms. The attraction is pure dispersion, so it shows at once what a functional knows about it.
    Run:  python lab06_dispersion.py   (about 3 minutes)"""
from cctools import KCAL, dft_method, molecule
from pyscf import scf

basis = "aug-cc-pvtz"
METHODS = (("HF", None, None), ("b3lyp", "b3lyp", None), ("pbe", "pbe", None), ("b3lyp-d4", "b3lyp", "d4"), ("pbe0-d4", "pbe0", "d4"))


def energy(atoms, functional, dispersion):
    mol = molecule(atoms, basis=basis)
    if functional is None:
        return scf.RHF(mol).run().e_tot
    return dft_method(mol, functional, dispersion, grid=5).run().e_tot


print("argon dimer, counterpoise-corrected interaction energy in kcal/mol (measured: -0.285 at 3.76 A)")
print("  R/A " + "".join(f"{name:>10s}" for name, *_ in METHODS))
for R in (3.3, 3.5, 3.6, 3.76, 3.9, 4.1, 4.5, 5.0, 6.0):
    row = []
    for _, f, d in METHODS:
        pair = energy(f"Ar 0 0 0; Ar 0 0 {R}", f, d)
        half = energy(f"Ar 0 0 0; ghost-Ar 0 0 {R}", f, d)
        row.append((pair - 2 * half) * KCAL)
    print(f" {R:5.2f}" + "".join(f"{e:10.3f}" for e in row))
