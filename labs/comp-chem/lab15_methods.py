"""Lab 15, second part: the same torsion of butane with a force field, with xTB and with DFT.    Run:  python lab15_methods.py   (about 4 minutes)
The program xtb must be installed (it is part of the environment cc)."""
import re
import subprocess
import tempfile
import time
import numpy as np
from rdkit import Chem
from rdkit.Chem import AllChem, rdForceFieldHelpers, rdMolTransforms
from cctools import KCAL, dft_method, molecule

#   accurate values: coupled cluster with a large basis set (kcal/mol, relative to anti)
ACCURATE = {180: 0.0, 120: 3.3, 60: 0.6, 0: 5.5}
m = Chem.AddHs(Chem.MolFromSmiles("CCCC"))
AllChem.EmbedMolecule(m, randomSeed=1)
props = rdForceFieldHelpers.MMFFGetMoleculeProperties(m)


def structure(angle):
    """Everything but the C-C-C-C angle is relaxed with the force field."""
    rdMolTransforms.SetDihedralDeg(m.GetConformer(), 0, 1, 2, 3, float(angle))
    ff = rdForceFieldHelpers.MMFFGetMoleculeForceField(m, props)
    ff.Initialize()
    ff.MMFFAddTorsionConstraint(0, 1, 2, 3, False, float(angle), float(angle), 1000.0)
    ff.Minimize(maxIts=2000)
    return [(a.GetSymbol(), *m.GetConformer().GetAtomPosition(a.GetIdx())) for a in m.GetAtoms()]


def mmff(_):
    return rdForceFieldHelpers.MMFFGetMoleculeForceField(m, props).CalcEnergy()


def xtb(atoms):
    with tempfile.TemporaryDirectory() as folder:
        with open(f"{folder}/x.xyz", "w") as f:
            f.write(f"{len(atoms)}\n\n" + "\n".join("%s %.6f %.6f %.6f" % a for a in atoms) + "\n")
        out = subprocess.run(["xtb", "x.xyz", "--gfn", "2"], cwd=folder, capture_output=True, text=True).stdout
    return float(re.search(r"TOTAL ENERGY\s+(-?\d+\.\d+)", out).group(1)) * KCAL


def dft(atoms):
    return dft_method(molecule("; ".join("%s %.6f %.6f %.6f" % a for a in atoms))).density_fit().run().e_tot * KCAL


angles = list(range(180, -1, -15))
curves, spent = {}, {}
for name, method in (("MMFF94", mmff), ("GFN2-xTB", xtb), ("PBE0-D4", dft)):
    start, e = time.time(), []
    for a in angles:
        atoms = structure(a)
        e.append(method(atoms))
    curves[name], spent[name] = np.array(e) - e[0], (time.time() - start) / len(angles)
print("angle " + "".join(f"{n:>10s}" for n in curves) + "   accurate")
for i, a in enumerate(angles):
    print(f"{a:5d} " + "".join(f"{c[i]:10.2f}" for c in curves.values()) + (f"{ACCURATE[a]:11.1f}" if a in ACCURATE else ""))
print("time " + "".join(f"{t:9.3f}s" for t in spent.values()) + "   per point")
