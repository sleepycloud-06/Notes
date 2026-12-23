"""Lab 10, second part: water as a continuum. Solvation energies, acids, and the SN2 reaction of Lab 8 in water.    Run:  python lab10_solvent.py   (about 5 minutes)"""
import json
import numpy as np
from cctools import KCAL, atoms_of, dft_method, molecule, relax

BASIS, R, T = "def2-tzvpd", 0.0019872, 298.15
#             start structure, charge, measured free energy of solvation in kcal/mol (ions: Kelly, Cramer, Truhlar 2006)
SPECIES = {
    "water": ("O 0 0 0; H 0 0.76 0.59; H 0 -0.76 0.59", 0, -6.31), "methane": ("C 0 0 0; H .63 .63 .63; H -.63 -.63 .63; H -.63 .63 -.63; H .63 -.63 -.63", 0, 2.00),
    "methanol": ("C 0 0 0; O 0 0 1.42; H 0.9 0 1.74; H -1.03 0 -0.36; H 0.51 0.89 -0.36; H 0.51 -0.89 -0.36", 0, -5.11), "ammonia": ("N 0 0 0.11; H 0 0.94 -0.27; H 0.81 -0.47 -0.27; H -0.81 -0.47 -0.27", 0, -4.29),
    "NH4+": ("N 0 0 0; H .59 .59 .59; H -.59 -.59 .59; H -.59 .59 -.59; H .59 -.59 -.59", 1, -85.2), "Cl-": ("Cl 0 0 0", -1, -74.5), "OH-": ("O 0 0 0; H 0 0 0.97", -1, -104.7)}


def solvated(atoms, charge):
    """Energy in the gas and in the continuum model SMD, at the same structure."""
    gas = dft_method(molecule(atoms, basis=BASIS, charge=charge)).run()
    wet = dft_method(molecule(atoms, basis=BASIS, charge=charge)).SMD()
    wet.with_solvent.solvent = "water"
    return gas.e_tot, wet.run().e_tot


print("free energy of solvation in water (kcal/mol)   SMD   measured")
for name, (start, q, seen) in SPECIES.items():
    atoms = start if name == "Cl-" else atoms_of(relax(dft_method(molecule(start, basis=BASIS, charge=q))))
    gas, wet = solvated(atoms, q)
    print(f"  {name:36s} {(wet - gas) * KCAL:10.1f} {seen:9.1f}", flush=True)

print("\nthe SN2 reaction Cl- + CH3Cl, PBE0-D4, structures from the gas phase (kcal/mol)")
g = json.load(open("sn2_structures.json"))
e = {k: solvated(a, q) for k, a, q in (("Cl-", "Cl 0 0 0", -1), ("CH3Cl", g["CH3Cl"], 0), ("complex", g["complex"], -1), ("ts", g["ts"], -1))}
for k, medium in enumerate(("gas", "water")):
    apart = e["Cl-"][k] + e["CH3Cl"][k]
    print(f"  {medium:6s} complex {(e['complex'][k] - apart) * KCAL:7.1f}    transition state {(e['ts'][k] - apart) * KCAL:7.1f}")
print("  solvation energies: " + "   ".join(f"{k} {(v[1] - v[0]) * KCAL:.1f}" for k, v in e.items()))
