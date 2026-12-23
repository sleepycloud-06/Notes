"""Lab 7: the infrared spectrum of formaldehyde, compared with the measured one.    Run:  python lab07_formaldehyde.py   (about 2 minutes)"""
import numpy as np
from cctools import angle, dft_method, distance, ir_intensities, molecule, relax, vibrations

MEASURED = {"C-H out of plane": 1167, "CH2 rock": 1249, "CH2 scissor": 1500, "C=O stretch": 1746, "CH2 sym. stretch": 2782, "CH2 asym. stretch": 2843}

mol = relax(dft_method(molecule("C 0 0 0; O 0 0 1.2; H 0 0.94 -0.55; H 0 -0.94 -0.55")))
print(f"C=O {distance(mol, 0, 1):.4f} A (measured 1.203)   C-H {distance(mol, 0, 2):.4f} A (1.101)   H-C-H {angle(mol, 2, 0, 3):.1f} deg (116.3)")
mf = dft_method(mol).run()
waves, found = vibrations(mf)
strength = ir_intensities(mf, found)
scale = sum(MEASURED.values()) / waves.sum()
print("mode                calculated  intensity (km/mol)  measured   ratio    scaled")
for (name, seen), w, s in zip(MEASURED.items(), waves, strength):
    print(f"  {name:18s} {w:7.0f} {s:13.1f} {seen:15d}   {seen / w:.3f}   {scale * w:6.0f}")
print(f"best single scale factor: {scale:.3f};  mean error {np.mean(abs(waves - list(MEASURED.values()))):.0f} cm-1 before, {np.mean(abs(scale * waves - list(MEASURED.values()))):.0f} after")
