"""Lab 1: water from start to finish. One energy, geometry optimization, vibrations.
Method: PBE0-D4/def2-TZVP. Takes less than a minute.    Run:  python lab01_water.py
"""
import numpy as np
from cctools import KCAL, CM, angle, dft_method, distance, molecule, relax, vibrations

# 1. One energy, at a geometry that is only a guess
guess = molecule("O 0 0 0;  H 0 0.80 0.60;  H 0 -0.80 0.60", basis="def2-tzvp", charge=0, unpaired=0)
first = dft_method(guess, functional="pbe0", dispersion="d4").run()
print(f"guess        E = {first.e_tot:.6f} Eh   r = {distance(guess, 0, 1):.4f} A   angle = {angle(guess, 1, 0, 2):.1f} deg")

# 2. Let the atoms move downhill until the forces vanish
water = relax(dft_method(guess))
mf = dft_method(water).run()
print(f"optimized    E = {mf.e_tot:.6f} Eh   r = {distance(water, 0, 1):.4f} A   angle = {angle(water, 1, 0, 2):.1f} deg")
print(f"the guess was {(first.e_tot - mf.e_tot) * KCAL:.2f} kcal/mol too high")

# 3. The second derivatives of the energy give the vibrations
waves, _ = vibrations(mf)
print("vibrations  ", "  ".join(f"{w:.0f}" for w in waves), "cm-1")
print(f"zero-point energy  {waves.sum() / 2 / CM * KCAL:.2f} kcal/mol")

# 4. The electrons know more than the energy
print(f"dipole moment      {np.linalg.norm(mf.dip_moment(verbose=0)):.2f} D")
print("orbital energies   " + "  ".join(f"{e * 27.2114:.1f}" for e in mf.mo_energy[mf.mo_occ > 0]) + " eV (occupied)")
