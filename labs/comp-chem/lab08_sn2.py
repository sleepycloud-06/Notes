"""Lab 8: the SN2 reaction Cl- + CH3Cl in the gas phase. Find the complex and the transition state, prove the transition
state, and see how much the barrier depends on the functional.    Run:  python lab08_sn2.py   (about 35 minutes)"""
import json
import numpy as np
from cctools import KCAL, atoms_of, dft_method, distance, molecule, relax, save_xyz, vibrations

BASIS = "def2-tzvpd"                       # the last d stands for diffuse functions: this is an anion

# 1. The four structures
chloride = "Cl 0 0 0"
methyl_chloride = relax(dft_method(molecule("C 0 0 0; Cl 0 0 1.78; H 1.03 0 -0.35; H -0.515 0.892 -0.35; H -0.515 -0.892 -0.35", basis=BASIS)).density_fit())
complex_ = relax(dft_method(molecule("C 0 0 0; Cl 0 0 1.82; Cl 0 0 -3.2; H 1.03 0 -0.33; H -0.515 0.892 -0.33; H -0.515 -0.892 -0.33", basis=BASIS, charge=-1)).density_fit())
ts = relax(dft_method(molecule("C 0 0 0; Cl 0 0 2.3; Cl 0 0 -2.3; H 1.07 0 0; H -0.535 0.9266 0; H -0.535 -0.9266 0", basis=BASIS, charge=-1)).density_fit(), ts=True)
print(f"CH3Cl               C-Cl {distance(methyl_chloride, 0, 1):.3f} A")
print(f"complex             C-Cl {distance(complex_, 0, 1):.3f} A   C...Cl- {distance(complex_, 0, 2):.3f} A")
print(f"transition state    C-Cl {distance(ts, 0, 1):.3f} A   C...Cl- {distance(ts, 0, 2):.3f} A", flush=True)

# 2. The proof: exactly one imaginary vibration, and it moves the carbon from one chlorine to the other
for name, mol in (("complex", complex_), ("transition state", ts)):
    waves, found = vibrations(dft_method(mol).density_fit().run())
    print(f"{name:18s} vibrations: " + "  ".join(f"{abs(w):.0f}i" if w < 0 else f"{w:.0f}" for w in waves), flush=True)
    if name != "complex":
        mode = found["norm_mode"][0]
        print("   motion along the imaginary mode (C, Cl, Cl):", "  ".join(f"{z:+.3f}" for z in mode[:3, 2]))

# 3. The three numbers that people quote, for several functionals at the same structures
geometries = {"CH3Cl": atoms_of(methyl_chloride), "complex": atoms_of(complex_), "ts": atoms_of(ts)}
json.dump(geometries, open("sn2_structures.json", "w"), indent=1)
for name, text in geometries.items():
    save_xyz(molecule(text, charge=0 if name == "CH3Cl" else -1), f"sn2_{name}.xyz", name)


def energies(functional, dispersion, basis=BASIS):
    e = lambda atoms, q: dft_method(molecule(atoms, basis=basis, charge=q), functional, dispersion).density_fit().run().e_tot
    apart = e(chloride, -1) + e(geometries["CH3Cl"], 0)
    bound, top = e(geometries["complex"], -1), e(geometries["ts"], -1)
    return (apart - bound) * KCAL, (top - apart) * KCAL, (top - bound) * KCAL


print("\nkcal/mol                 exact exchange   complexation   overall barrier   central barrier")
for name, functional, dispersion, share in (("PBE-D4", "pbe", "d4", 0), ("r2SCAN-D4", "r2scan", "d4", 0), ("B3LYP-D4", "b3lyp", "d4", 20), ("PBE0-D4", "pbe0", "d4", 25),
                                            ("BHandHLYP", "bhandhlyp", None, 50), ("M06-2X", "m062x", None, 54), ("wB97X-V", "wb97x_v", None, "17-100"), ("wB97M-V", "wb97m_v", None, "15-100")):
    print(f"  {name:22s} {str(share) + ' %':>12s} {'%14.2f %16.2f %17.2f' % energies(functional, dispersion)}", flush=True)
print(f"  {'PBE0-D4, no diffuse':22s} {'25 %':>12s} {'%14.2f %16.2f %17.2f' % energies('pbe0', 'd4', 'def2-tzvp')}")
print(f"  {'best theory (W2h)':22s} {'':12s} {10.94:14.2f} {2.67:16.2f} {13.61:17.2f}")
print(f"  {'experiment':22s} {'':12s} {10.53:14.2f} {2.90:16.2f} {13.66:17.2f}")
