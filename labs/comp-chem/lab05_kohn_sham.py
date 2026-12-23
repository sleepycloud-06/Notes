"""Lab 5, second part: turn the Hartree-Fock program of Lab 3 into a DFT program for molecules.
Only one line of the loop changes: the exchange matrix K makes room for the exchange-correlation matrix V.    Run:  python lab05_kohn_sham.py
"""
import numpy as np
from scipy.linalg import eigh
from pyscf import dft
from cctools import EV, molecule


def lda(rho):
    """Energy per electron and potential of the uniform electron gas (exchange of Dirac, correlation of Perdew and Zunger)."""
    rho = np.maximum(rho, 1e-12)
    ex = -0.75 * (3 * rho / np.pi) ** (1 / 3)
    rs = (3 / (4 * np.pi * rho)) ** (1 / 3)
    b1, b2 = 1.0529, 0.3334
    low = -0.1423 / (1 + b1 * np.sqrt(rs) + b2 * rs)
    high = 0.0311 * np.log(rs) - 0.048 + 0.0020 * rs * np.log(rs) - 0.0116 * rs
    dlow = 0.1423 * (b1 / 2 / np.sqrt(rs) + b2) / (1 + b1 * np.sqrt(rs) + b2 * rs) ** 2
    dhigh = 0.0311 / rs + 0.0020 * (np.log(rs) + 1) - 0.0116
    ec, dec = np.where(rs >= 1, low, high), np.where(rs >= 1, dlow, dhigh)
    return ex + ec, 4 / 3 * ex + ec - rs / 3 * dec


def my_dft(mol, level=3, show=True):
    S, H = mol.intor("int1e_ovlp"), mol.intor("int1e_kin") + mol.intor("int1e_nuc")
    eri = mol.intor("int2e")
    grid = dft.gen_grid.Grids(mol)                              # points in space with weights
    grid.level = level
    grid.build()
    chi = dft.numint.eval_ao(mol, grid.coords)                  # value of every basis function at every point
    P, old, w = np.zeros_like(H), 0.0, grid.weights
    for step in range(1, 100):
        J = np.einsum("pqrs,rs->pq", eri, P)
        rho = np.einsum("gp,pq,gq->g", chi, P, chi)             # the density at every point
        exc, vxc = lda(rho)
        V = np.einsum("gp,g,gq->pq", chi, w * vxc, chi)         # the new line: V instead of -K/2
        E = np.sum(P * H) + 0.5 * np.sum(P * J) + np.sum(w * rho * exc) + mol.energy_nuc()
        energies, C = eigh(H + J + V, S)
        occupied = C[:, :mol.nelectron // 2]
        P = 0.5 * P + 0.5 * 2 * occupied @ occupied.T if step > 1 else 2 * occupied @ occupied.T
        if abs(E - old) < 1e-9:
            break
        old = E
    return E, energies, np.sum(w * rho), len(w), step


water = molecule("O 0 0 0; H 0 0.7572 0.5865; H 0 -0.7572 0.5865", basis="def2-svp")
E, eps, electrons, points, steps = my_dft(water)
check = dft.RKS(water)
check.xc, check.grids.level, check.conv_tol = "lda,pz", 3, 1e-10
check.run()
print("water, LDA, def2-SVP")
print(f"  mine {E:.7f}   PySCF {check.e_tot:.7f}   difference {E - check.e_tot:.0e}   ({steps} rounds)")
print("  occupied orbitals (eV):", "  ".join(f"{e * EV:.1f}" for e in eps[:5]), "   first empty one:", f"{eps[5] * EV:.1f}")
print("\nthe grid: more points, better integrals")
print("  level   points   electrons found    energy")
for level in (0, 1, 3, 5):
    E, _, n, points, _ = my_dft(water, level)
    print(f"  {level:3d}   {points:8d}   {n:.6f}          {E:.6f}")
