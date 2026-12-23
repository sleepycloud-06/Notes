"""Lab 7, second part: from an electronic energy to H, S and G, with the formulas written out.    Run:  python lab07_thermo.py"""
import numpy as np
from pyscf.hessian import thermo
from cctools import CM, KCAL, dft_method, molecule, relax, vibrations

kB, h, c, NA, amu = 1.380649e-23, 6.62607015e-34, 2.99792458e10, 6.02214076e23, 1.66053907e-27
R = kB * NA                       # J/mol/K
T, p = 298.15, 101325.0           # the standard conditions of the tables


def entropy_and_heat(mol, waves, symmetry_number, linear=False):
    """Ideal gas, rigid rotor, harmonic oscillator. Returns S in J/mol/K and H(T) - H(0) in kJ/mol, piece by piece."""
    m = mol.atom_mass_list(isotope_avg=True) * amu
    x = mol.atom_coords(unit="Angstrom") * 1e-10
    x = x - (m[:, None] * x).sum(0) / m.sum()
    inertia = np.linalg.eigvalsh(sum(mi * (xi @ xi * np.eye(3) - np.outer(xi, xi)) for mi, xi in zip(m, x)))
    q_trans = (2 * np.pi * m.sum() * kB * T / h**2) ** 1.5 * kB * T / p
    S = {"translation": R * (np.log(q_trans) + 2.5)}
    theta = h**2 / (8 * np.pi**2 * kB * inertia[inertia > 1e-50])
    if linear:
        S["rotation"] = R * (np.log(T / symmetry_number / theta[-1]) + 1)
    else:
        S["rotation"] = R * (np.log(np.sqrt(np.pi * T**3 / np.prod(theta)) / symmetry_number) + 1.5)
    t = h * c * waves / kB / T
    S["vibration"] = R * np.sum(t / np.expm1(t) - np.log1p(-np.exp(-t)))
    heat = (4 if linear is False else 3.5) * R * T + R * T * np.sum(t / np.expm1(t))
    return S, heat / 1000


for name, atoms, sigma, linear, measured in (("N2", "N 0 0 0; N 0 0 1.1", 2, True, 191.6),
                                             ("H2O", "O 0 0 0; H 0 0.76 0.59; H 0 -0.76 0.59", 2, False, 188.8),
                                             ("CH2O", "C 0 0 0; O 0 0 1.2; H 0 0.94 -0.55; H 0 -0.94 -0.55", 2, False, 218.8)):
    mol = relax(dft_method(molecule(atoms)))
    mf = dft_method(mol).run()
    waves, found = vibrations(mf)
    S, heat = entropy_and_heat(mol, waves, sigma, linear)
    total = sum(S.values())
    zpe = waves.sum() / 2 / CM * KCAL
    correction = zpe + heat / 4.184 - T * total / 4184
    print(f"{name:5s} S = " + " + ".join(f"{v:.1f} ({k})" for k, v in S.items()) + f" = {total:.1f} J/mol/K   measured {measured}")
    print(f"      ZPE {zpe:.2f}   H(298) - H(0) {heat / 4.184:.2f}   -TS {-T * total / 4184:.2f}   so G = E {correction:+.2f} kcal/mol")
