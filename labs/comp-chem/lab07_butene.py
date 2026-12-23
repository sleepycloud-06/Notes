"""Lab 7, fourth part: cis- and trans-2-butene, compared with the heats of hydrogenation.    Run:  python lab07_butene.py   (about 20 minutes)"""
from pyscf.hessian import thermo
from rdkit import Chem
from rdkit.Chem import AllChem
from cctools import KCAL, dft_method, molecule, relax, vibrations


def structure(smiles):
    m = Chem.AddHs(Chem.MolFromSmiles(smiles))
    AllChem.EmbedMolecule(m, randomSeed=1)
    AllChem.MMFFOptimizeMolecule(m)
    return "; ".join("%s %.5f %.5f %.5f" % (a.GetSymbol(), *m.GetConformer().GetAtomPosition(a.GetIdx())) for a in m.GetAtoms())


out = {}
for name, smiles in (("trans", "C/C=C/C"), ("cis", "C/C=C\\C")):
    mol = relax(dft_method(molecule(structure(smiles))).density_fit())
    mf = dft_method(mol).density_fit().run()
    waves, found = vibrations(mf)
    data = thermo.thermo(mf, found["freq_au"], 298.15, 101325)
    out[name] = (mf.e_tot, mf.e_tot + data["ZPE"][0], data["H_tot"][0], data["G_tot"][0])
    print(f"{name:6s} E = {mf.e_tot:.6f}   lowest vibration {waves.min():.0f} cm-1")
print("cis - trans (kcal/mol):  " + "   ".join(f"{n} {(c - t) * KCAL:.2f}" for n, c, t in zip(("E", "E+ZPE", "H", "G"), out["cis"], out["trans"])))
