"""Lab 7, third part: the shapes of butane and how many molecules have each.    Run:  python lab07_butane.py   (about 20 minutes)"""
import numpy as np
from pyscf.hessian import thermo
from rdkit import Chem
from rdkit.Chem import AllChem, rdMolTransforms
from cctools import KCAL, dft_method, molecule, relax, vibrations

RT = 0.0019872 * 298.15


def butane(dihedral):
    """A rough structure from RDKit with the C-C-C-C angle set by hand."""
    m = Chem.AddHs(Chem.MolFromSmiles("CCCC"))
    AllChem.EmbedMolecule(m, randomSeed=1)
    rdMolTransforms.SetDihedralDeg(m.GetConformer(), 0, 1, 2, 3, dihedral)
    AllChem.MMFFOptimizeMolecule(m)
    return "; ".join("%s %.5f %.5f %.5f" % (a.GetSymbol(), *m.GetConformer().GetAtomPosition(a.GetIdx())) for a in m.GetAtoms())


out = {}
for name, start in (("anti", 180), ("gauche", 60)):
    mol = relax(dft_method(molecule(butane(start))).density_fit())
    mf = dft_method(mol).density_fit().run()
    waves, found = vibrations(mf)
    data = thermo.thermo(mf, found["freq_au"], 298.15, 101325)
    out[name] = (mf.e_tot, data["H_tot"][0], data["G_tot"][0])
    x = mol.atom_coords(unit="Angstrom")[:4]
    b = np.diff(x, axis=0)
    n1, n2 = np.cross(b[0], b[1]), np.cross(b[1], b[2])
    phi = np.degrees(np.arctan2(np.linalg.norm(b[1]) * b[0] @ n2, n1 @ n2))
    print(f"{name:7s} dihedral {abs(phi):6.1f}   E = {mf.e_tot:.6f}   lowest vibration {waves.min():.0f} cm-1")
dE, dH, dG = [(g - a) * KCAL for a, g in zip(out["anti"], out["gauche"])]
print(f"gauche - anti (kcal/mol):  E {dE:.2f}   H {dH:.2f}   G {dG:.2f}")
ratio = 2 * np.exp(-dG / RT)                  # two gauche forms, mirror images of each other
print(f"at 298 K: {100 / (1 + ratio):.0f}% anti, {100 * ratio / (1 + ratio):.0f}% gauche (both forms together)")
