"""Lab 9, first part: reference energies that are better than any functional. You do not have to run this: the results are in
lab09_reference.json. Read it to see how a good reference is put together. To repeat the work, delete this file first.
Run:  python lab09_reference.py   (about 2 hours)

    E = Hartree-Fock (aug-cc-pVQZ) + MP2 correlation (aug-cc-pVTZ and QZ, extrapolated) + [CCSD(T) - MP2] (cc-pVTZ and QZ, extrapolated)
"""
import json
import os
import numpy as np
from pyscf import cc, mp, scf
from cctools import KCAL, atoms_of, dft_method, molecule, relax

#            start structure, unpaired electrons, number of core orbitals, transition state?
SPECIES = {
    "H": ("H 0 0 0", 1, 0, None), "H2": ("H 0 0 0; H 0 0 0.75", 0, 0, False), "N2": ("N 0 0 0; N 0 0 1.1", 0, 2, False), "F2": ("F 0 0 0; F 0 0 1.4", 0, 2, False),
    "HF": ("H 0 0 0; F 0 0 0.92", 0, 1, False), "OH": ("O 0 0 0; H 0 0 0.97", 1, 1, False), "CO": ("C 0 0 0; O 0 0 1.13", 0, 2, False), "CO2": ("O 0 0 -1.16; C 0 0 0; O 0 0 1.16", 0, 3, False),
    "H2O": ("O 0 0 0; H 0 0.76 0.59; H 0 -0.76 0.59", 0, 1, False), "NH3": ("N 0 0 0.11; H 0 0.94 -0.27; H 0.81 -0.47 -0.27; H -0.81 -0.47 -0.27", 0, 1, False),
    "CH4": ("C 0 0 0; H .63 .63 .63; H -.63 -.63 .63; H -.63 .63 -.63; H .63 -.63 -.63", 0, 1, False), "HCN": ("H 0 0 -1.07; C 0 0 0; N 0 0 1.15", 0, 2, False), "HNC": ("H 0 0 2.17; C 0 0 0; N 0 0 1.17", 0, 2, False),
    "C2H2": ("C 0 0 -0.6; C 0 0 0.6; H 0 0 -1.67; H 0 0 1.67", 0, 2, False), "C2H4": ("C 0 0 -0.665; C 0 0 0.665; H 0 0.92 -1.23; H 0 -0.92 -1.23; H 0 0.92 1.23; H 0 -0.92 1.23", 0, 2, False),
    "C2H6": ("C 0 0 -0.765; C 0 0 0.765; H 1.02 0 -1.16; H -0.51 0.883 -1.16; H -0.51 -0.883 -1.16; H -1.02 0 1.16; H 0.51 0.883 1.16; H 0.51 -0.883 1.16", 0, 2, False),
    "(H2O)2": ("O 0 0 0; H 0 0 0.97; H 0.94 0 -0.24; O -0.05 0 2.9; H -0.4 0.76 3.35; H -0.4 -0.76 3.35", 0, 2, False),
    "TS H+H2": ("H 0 0 -0.93; H 0 0 0; H 0 0 0.93", 1, 0, None), "TS HCN-HNC": ("H 1.08 0 0.55; C 0 0 0; N 0 0 1.19", 0, 2, True),
    "TS OH+CH4": ("C 0 0 0; H 0 0 1.20; H 1.03 0 -0.33; H -0.515 0.892 -0.33; H -0.515 -0.892 -0.33; O 0.05 0 2.50; H 0.95 0.0 2.75", 1, 2, True)}


def limit(triple, quadruple):
    """The X^-3 rule of Unit 4 for the correlation energy."""
    return (4**3 * quadruple - 3**3 * triple) / (4**3 - 3**3)


out = json.load(open("lab09_reference.json")) if os.path.exists("lab09_reference.json") else {}
for name, (start, unpaired, core, ts) in SPECIES.items():
    if name in out:                                                 # done in an earlier run
        continue
    atoms = start
    if ts is not None:
        atoms = atoms_of(relax(dft_method(molecule(start, unpaired=unpaired)).density_fit(), ts=ts))
    e = {}
    for basis in ("cc-pvtz", "cc-pvqz", "aug-cc-pvtz", "aug-cc-pvqz"):
        mf = scf.HF(molecule(atoms, basis=basis, unpaired=unpaired)).density_fit().run()
        mp2 = mp.MP2(mf, frozen=core).run().e_corr if mf.mol.nelectron > 1 else 0.0
        step = 0.0
        if basis[0] == "c" and mf.mol.nelectron > 1:                # coupled cluster only without the diffuse functions
            c = cc.CCSD(mf, frozen=core).run()
            step = c.e_corr + (c.ccsd_t() if mf.mol.nelectron > 2 else 0.0) - mp2
        e[basis] = mf.e_tot, mp2, step
    hf = e["aug-cc-pvqz"][0]
    correlation = limit(e["aug-cc-pvtz"][1], e["aug-cc-pvqz"][1])
    step = limit(e["cc-pvtz"][2], e["cc-pvqz"][2])
    out[name] = dict(atoms=atoms, unpaired=unpaired, reference=hf + correlation + step)
    json.dump(out, open("lab09_reference.json", "w"), indent=1)     # after every molecule, so that you can stop and go on later
    print(f"{name:12s} {out[name]['reference']:.6f}   (MP2 limit {correlation:.5f}, higher terms {step * KCAL:+.2f} kcal/mol)", flush=True)
