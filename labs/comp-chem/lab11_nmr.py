"""Lab 11, second part: carbon-13 shifts of small molecules.    Run:  python lab11_nmr.py   (about 15 minutes)"""
import numpy as np
from rdkit import Chem
from rdkit.Chem import AllChem
from cctools import atoms_of, dft_method, molecule, relax, shieldings

#   SMILES, and for each carbon atom the shift measured in CDCl3 (Fulmer et al., Organometallics 2010, 29, 2176)
MOLECULES = {"methane": ("C", [-4.6]), "ethane": ("CC", [6.9, 6.9]), "methanol": ("CO", [50.4]), "acetonitrile": ("CC#N", [1.9, 116.4]), "propene": ("CC=C", [19.5, 133.9, 115.7]),
             "ethylene": ("C=C", [123.1, 123.1]), "benzene": ("c1ccccc1", [128.4] * 6), "acetone": ("CC(=O)C", [30.9, 207.1, 30.9]), "dichloromethane": ("ClCCl", [53.5])}
TMS = "C[Si](C)(C)C"


def carbons(smiles):
    m = Chem.AddHs(Chem.MolFromSmiles(smiles))
    AllChem.EmbedMolecule(m, randomSeed=1)
    AllChem.MMFFOptimizeMolecule(m) if smiles != TMS else AllChem.UFFOptimizeMolecule(m)
    start = "; ".join("%s %.5f %.5f %.5f" % (a.GetSymbol(), *m.GetConformer().GetAtomPosition(a.GetIdx())) for a in m.GetAtoms())
    mol = relax(dft_method(molecule(start, basis="def2-svp")).density_fit())
    mf = dft_method(molecule(atoms_of(mol), basis="def2-tzvp"), "pbe0", None).density_fit().run()
    return [s for i, s in enumerate(shieldings(mf)) if mol.atom_symbol(i) == "C"]


zero = np.mean(carbons(TMS))
print(f"shielding of carbon in TMS: {zero:.1f} ppm")
x, y = [], []
for name, (smiles, seen) in MOLECULES.items():
    shifts = [zero - s for s in carbons(smiles)]
    pairs = sorted({(e, round(float(np.mean([s for s, q in zip(shifts, seen) if q == e])), 1)) for e in seen})
    if "Cl" not in smiles:                     # carbon next to chlorine has an error of its own (relativity, Unit 12), so it stays out of the fit
        x += [p[1] for p in pairs]
        y += [p[0] for p in pairs]
    print(f"  {name:14s} " + "   ".join(f"calculated {c:6.1f}  measured {e:6.1f}" for e, c in pairs), flush=True)
a, b = np.polyfit(x, y, 1)
print(f"mean absolute error {np.mean(np.abs(np.subtract(x, y))):.1f} ppm;  after the straight line  shift = {a:.3f} x + {b:.1f}:  {np.mean(np.abs(a * np.array(x) + b - y)):.1f} ppm")
