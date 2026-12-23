"""Lab 4, second part: the water dimer borrows functions. Interaction energy with and without the counterpoise correction."""
from pyscf import mp, scf
from cctools import KCAL, dft_method, molecule

A = ["O -1.551007 -0.114520 0.0", "H -1.934259 0.762503 0.0", "H -0.599677 0.040712 0.0"]
B = ["O 1.350625 0.111469 0.0", "H 1.680398 -0.373741 -0.758561", "H 1.680398 -0.373741 0.758561"]
ghost = lambda atoms: ["ghost-" + a for a in atoms]           # the functions of an atom without the atom


def pbe0(atoms, basis):
    return dft_method(molecule("; ".join(atoms), basis=basis)).run().e_tot


def mp2(atoms, basis):
    mf = scf.RHF(molecule("; ".join(atoms), basis=basis)).run()
    return mp.MP2(mf, frozen=sum(a.startswith("O") for a in atoms)).run().e_tot


print("water dimer, kcal/mol (best value: -5.0)")
print("basis              PBE0-D4 raw   corrected        MP2 raw   corrected")
for basis in ("def2-svp", "def2-tzvp", "def2-qzvp", "def2-svpd", "def2-tzvpd"):
    out = []
    for method in (pbe0, mp2):
        dimer = method(A + B, basis)
        raw = dimer - method(A, basis) - method(B, basis)
        fair = dimer - method(A + ghost(B), basis) - method(ghost(A) + B, basis)
        out += [raw * KCAL, fair * KCAL]
    print(f"{basis:15s}  {out[0]:10.2f}  {out[1]:10.2f}     {out[2]:10.2f}  {out[3]:10.2f}")
