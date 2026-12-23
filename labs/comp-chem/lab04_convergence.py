"""Lab 4: what a larger basis set buys, and what it costs.    Run:  python lab04_convergence.py   (about 2 minutes)"""
import time
import numpy as np
from pyscf import cc, scf
from cctools import EV, KCAL, dft_method, molecule

WATER = "O 0 0 0; H 0 0.7572 0.5865; H 0 -0.7572 0.5865"

# 1. Total energy of water: Hartree-Fock and the correlation energy converge at very different speeds
print("water, cc-pVXZ      functions   HF energy      correlation    seconds")
hf, corr = {}, {}
for X, name in ((2, "cc-pvdz"), (3, "cc-pvtz"), (4, "cc-pvqz")):
    start = time.time()
    mol = molecule(WATER, basis=name)
    mf = scf.RHF(mol).run()
    cluster = cc.CCSD(mf, frozen=1).run()                     # the 1s electrons of oxygen stay out
    hf[X], corr[X] = mf.e_tot, cluster.e_corr + cluster.ccsd_t()
    print(f"  X = {X}  {name:10s} {mol.nao:6d}     {hf[X]:.5f}     {corr[X]:.5f}   {time.time() - start:7.1f}")
limit = (4**3 * corr[4] - 3**3 * corr[3]) / (4**3 - 3**3)     # the error falls as 1/X^3
print(f"  correlation, limit from X = 3 and 4:       {limit:.5f}")
print(f"  missing with X = 2: HF {(hf[2] - hf[4]) * KCAL:.0f} kcal/mol, correlation {(corr[2] - limit) * KCAL:.0f} kcal/mol")

# 2. The same for DFT, and for a property
print("\nPBE0 for water          functions   E (kcal/mol above the best)   dipole (D)     (measured: 1.855)")
rows = []
for name in ("sto-3g", "def2-svp", "def2-tzvp", "def2-qzvp", "def2-svpd", "def2-tzvpd", "def2-qzvpd"):
    mol = molecule(WATER, basis=name)
    mf = dft_method(mol, dispersion=None).run()
    rows.append((name, mol.nao, mf.e_tot, np.linalg.norm(mf.dip_moment(verbose=0))))
best = min(r[2] for r in rows)
for name, n, e, mu in rows:
    print(f"  {name:20s} {n:8d}        {(e - best) * KCAL:10.2f}               {mu:.3f}")

# 3. An anion needs room: electron affinity of fluorine, E(F) - E(F-)
print("\nPBE0 electron affinity of F (eV), measured 3.40")
for name in ("def2-svp", "def2-tzvp", "def2-qzvp", "def2-svpd", "def2-tzvpd", "def2-qzvpd"):
    atom = dft_method(molecule("F 0 0 0", basis=name, unpaired=1), dispersion=None).run().e_tot
    ion = dft_method(molecule("F 0 0 0", basis=name, charge=-1), dispersion=None).run().e_tot
    print(f"  {name:12s} {(atom - ion) * EV:6.2f}")
