"""Lab 3: write your own Hartree-Fock program.
PySCF only delivers the integrals; the loop is yours.    Run:  python lab03_scf.py
"""
import numpy as np
from scipy.linalg import eigh
from pyscf import scf
from cctools import EV, molecule


def my_scf(mol, show=False, steps=60):
    S = mol.intor("int1e_ovlp")                               # overlap of the basis functions
    T, V = mol.intor("int1e_kin"), mol.intor("int1e_nuc")     # kinetic energy, attraction to the nuclei
    eri = mol.intor("int2e")                                  # (pq|rs), repulsion between two charge clouds
    H = T + V
    pairs = mol.nelectron // 2
    P = np.zeros_like(H)                                      # first guess: no electrons at all
    old = 0.0
    for step in range(1, steps):
        J = np.einsum("pqrs,rs->pq", eri, P)                  # Coulomb: the cloud of all electrons
        K = np.einsum("prqs,rs->pq", eri, P)                  # exchange: only between equal spins
        F = H + J - K / 2
        E = 0.5 * np.sum(P * (H + F)) + mol.energy_nuc()
        energies, C = eigh(F, S)                              # F C = S C e
        occupied = C[:, :pairs]
        P = 2 * occupied @ occupied.T                         # new density matrix
        if show:
            print(f"  step {step:2d}   E = {E:.8f}   change {E - old: .1e}")
        if abs(E - old) < 1e-9 and step > 1:
            break
        old = E
    return E, energies, C, P


# 1. H2 with one function on each atom: small enough to follow by hand
h2 = molecule("H 0 0 0; H 0 0 0.7414", basis="sto-3g")
S, T, V = (h2.intor("int1e_" + n) for n in ("ovlp", "kin", "nuc"))
eri = h2.intor("int2e")
print("H2, STO-3G, 0.7414 A")
print(f"  overlap S12 = {S[0, 1]:.4f}   H11 = {(T + V)[0, 0]:.4f}   H12 = {(T + V)[0, 1]:.4f}   1/R = {h2.energy_nuc():.4f}")
print(f"  (11|11) = {eri[0,0,0,0]:.4f}   (11|22) = {eri[0,0,1,1]:.4f}   (12|12) = {eri[0,1,0,1]:.4f}   (11|12) = {eri[0,0,0,1]:.4f}")
E, eps, C, P = my_scf(h2)
print(f"  E = {E:.6f}   orbital energies {eps[0]:.4f} and {eps[1]:.4f}   coefficients {abs(C[0, 0]):.4f} and {abs(C[0, 1]):.4f}")

# 2. Water: watch the loop settle
water = molecule("O 0 0 0; H 0 0.7572 0.5865; H 0 -0.7572 0.5865", basis="def2-svp")
print("\nwater, def2-SVP")
E, eps, C, P = my_scf(water, show=True)
check = scf.RHF(water).run()
print(f"  mine {E:.8f}   PySCF {check.e_tot:.8f}   difference {E - check.e_tot:.0e}")
print("  occupied orbitals (eV):", "  ".join(f"{e * EV:.1f}" for e in eps[:5]), "   first empty one:", f"{eps[5] * EV:.1f}")
S = water.intor("int1e_ovlp")
print(f"  electrons counted from the density matrix: {np.sum(P * S):.4f}")
