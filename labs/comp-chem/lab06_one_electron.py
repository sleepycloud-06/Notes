"""Lab 6: break DFT on purpose with one electron. H2+ has no electron repulsion at all, so Hartree-Fock is exact here
and every deviation is an error of the functional.    Run:  python lab06_one_electron.py
"""
from cctools import KCAL, dft_method, molecule
from pyscf import scf

FUNCTIONALS = ("lda,vwn", "pbe", "r2scan", "b3lyp", "pbe0", "bhandhlyp")
basis = "aug-cc-pvtz"

hydrogen = molecule("H 0 0 0", basis=basis, unpaired=1)
exact_atom = scf.UHF(hydrogen).run().e_tot
print("hydrogen atom: E(functional) - E(exact), kcal/mol")
atom = {}
for f in FUNCTIONALS:
    atom[f] = dft_method(hydrogen, f, None).run().e_tot
    print(f"  {f:10s} {(atom[f] - exact_atom) * KCAL:7.2f}")

print("\nH2+, energy relative to H + H+ (kcal/mol)")
print("   R/A     exact " + "".join(f"{f:>11s}" for f in FUNCTIONALS))
for R in (0.7, 0.8, 0.9, 1.0, 1.057, 1.15, 1.3, 1.5, 1.75, 2.0, 2.5, 3.0, 3.5, 4.0, 5.0, 6.0):
    mol = molecule(f"H 0 0 0; H 0 0 {R}", basis=basis, charge=1, unpaired=1)
    row = [(scf.UHF(mol).run().e_tot - exact_atom) * KCAL]
    row += [(dft_method(mol, f, None).run().e_tot - atom[f]) * KCAL for f in FUNCTIONALS]
    print(f"  {R:5.2f} " + "".join(f"{e:10.1f} " for e in row))
