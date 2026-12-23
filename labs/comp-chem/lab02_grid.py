"""Lab 2: solve the Schroedinger equation yourself, with a grid and one call to a matrix routine.
Atomic units: hbar = electron mass = 1, energies in hartree, lengths in bohr.    Run:  python lab02_grid.py
"""
import numpy as np
from scipy.linalg import eigh_tridiagonal
from scipy.optimize import minimize_scalar

EV, CM = 27.21139, 219474.63


def solve(potential, left, right, points=2000, mass=1.0, states=4):
    """Energies and wavefunctions of a particle in the given potential, with psi = 0 at both ends."""
    x = np.linspace(left, right, points + 2)[1:-1]
    h = x[1] - x[0]
    diagonal = 1 / (mass * h**2) + potential(x)               # -1/2m d2/dx2 becomes the pattern  -1  2  -1
    neighbors = np.full(points - 1, -1 / (2 * mass * h**2))
    energy, psi = eigh_tridiagonal(diagonal, neighbors, select="i", select_range=(0, states - 1))
    return x, energy, psi / np.sqrt(h)


# 1. A box: the exact answer is n^2 pi^2 / 2 L^2
L = 10.0
x, E, psi = solve(lambda x: 0 * x, 0, L)
print("box, L = 10 bohr      n   grid       exact")
for n, e in enumerate(E, 1):
    print(f"                      {n}   {e:.6f}   {n**2 * np.pi**2 / 2 / L**2:.6f}")

# 2. A harmonic spring and a real bond (Morse curve) for HCl
mass = 1.00783 * 34.96885 / (1.00783 + 34.96885) * 1822.8885      # reduced mass of H-35Cl in electron masses
depth, re = 4.618 / EV, 1.2746 / 0.529177                          # well depth and bond length from experiment
k = mass * (2990.9 / CM) ** 2                                      # force constant from the measured harmonic wavenumber
a = np.sqrt(k / 2 / depth)
_, spring, _ = solve(lambda r: 0.5 * k * (r - re) ** 2, 1.0, 4.5, mass=mass)
_, morse, _ = solve(lambda r: depth * (1 - np.exp(-a * (r - re))) ** 2, 1.0, 6.0, points=6000, mass=mass)
print("\nHCl, steps between levels in cm-1")
print("  spring:", "  ".join(f"{(spring[i + 1] - spring[i]) * CM:.0f}" for i in range(3)))
print("  Morse: ", "  ".join(f"{(morse[i + 1] - morse[i]) * CM:.0f}" for i in range(3)), "   (measured first step: 2886)")

# 3. The hydrogen atom, l = 0: u(r) = r R(r) obeys a one-dimensional equation
r, E, u = solve(lambda r: -1 / r, 0, 60, points=6000)
print("\nhydrogen s states     n   grid       exact")
for n, e in enumerate(E[:3], 1):
    print(f"                      {n}   {e:.5f}   {-0.5 / n**2:.5f}")
print(f"  the 1s electron is most often found at r = {r[np.argmax(u[:, 0] ** 2)]:.2f} bohr; its average distance is {np.trapezoid(r * u[:, 0] ** 2, r):.2f} bohr")

# 4. The variational principle: one Gaussian exp(-b r^2) as a guess for hydrogen
energy = lambda b: 1.5 * b - 2 * np.sqrt(2 * b / np.pi)
best = minimize_scalar(energy, bounds=(0.01, 2), method="bounded")
print(f"\none Gaussian for hydrogen: best b = {best.x:.4f}, E = {best.fun:.5f} hartree (exact -0.5; {(best.fun + 0.5) * 627.51:.0f} kcal/mol too high)")
