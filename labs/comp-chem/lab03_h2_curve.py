"""Lab 3, second part: pull H2 apart. Restricted and unrestricted Hartree-Fock against the exact answer in the same basis."""
import numpy as np
from pyscf import fci, scf
from cctools import KCAL, molecule

atom = scf.UHF(molecule("H 0 0 0", basis="cc-pvtz", unpaired=1)).run().e_tot
print("   R/A     RHF       UHF       exact    <S2> of UHF    (kcal/mol, relative to two H atoms)")
for R in (0.5, 0.6, 0.7, 0.74, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.5, 1.75, 2.0, 2.5, 3.0, 4.0, 5.0):
    mol = molecule(f"H 0 0 0; H 0 0 {R}", basis="cc-pvtz")
    rhf = scf.RHF(mol).run()
    uhf = scf.UHF(mol)
    alpha, beta = uhf.get_init_guess()
    n = mol.nao // 2
    alpha[n:, n:] = 0; beta[:n, :n] = 0; alpha[:n, n:] = alpha[n:, :n] = beta[:n, n:] = beta[n:, :n] = 0   # spin up left, spin down right
    uhf.kernel((alpha, beta))
    exact = fci.FCI(rhf).kernel()[0]
    row = [(e - 2 * atom) * KCAL for e in (rhf.e_tot, uhf.e_tot, exact)]
    print(f"  {R:5.2f}  {row[0]:8.2f}  {row[1]:8.2f}  {row[2]:8.2f}    {uhf.spin_square()[0]:.3f}")
