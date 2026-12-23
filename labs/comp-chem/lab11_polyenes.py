"""Lab 11: the color of conjugated chains with TDDFT, compared with the box model of Lab 2 and with experiment.    Run:  python lab11_polyenes.py
The first three chains take about 20 minutes on two cores, the fourth twice as long. Stop it with Ctrl and C if you do not want to wait."""
import numpy as np
from pyscf import tddft
from rdkit import Chem
from rdkit.Chem import AllChem
from cctools import EV, atoms_of, dft_method, molecule, relax

MEASURED = {1: 7.66, 2: 5.92, 3: 4.95, 4: 4.41}      # eV, strong band of the trans chains in the gas phase
FUNCTIONALS = ("pbe", "pbe0", "wb97x")


def chain(n):
    m = Chem.AddHs(Chem.MolFromSmiles("C=C" + "/C=C" * (n - 1)))
    AllChem.EmbedMolecule(m, randomSeed=1)
    if n > 1:                                          # flat, all-trans
        from rdkit.Chem import rdMolTransforms
        c = [a.GetIdx() for a in m.GetAtoms() if a.GetSymbol() == "C"]
        for i in range(len(c) - 3):
            rdMolTransforms.SetDihedralDeg(m.GetConformer(), *c[i:i + 4], 180.0)
    return "; ".join("%s %.5f %.5f %.5f" % (a.GetSymbol(), *m.GetConformer().GetAtomPosition(a.GetIdx())) for a in m.GetAtoms())


print("strong pi -> pi* excitation in eV (oscillator strength)")
print("  double bonds   box   " + "".join(f"{f:>16s}" for f in FUNCTIONALS) + "    measured")
for n in range(1, 5):
    mol = relax(dft_method(molecule(chain(n), basis="def2-svp")).density_fit())
    atoms = atoms_of(mol)
    xyz = mol.atom_coords(unit="Angstrom")[[i for i in range(mol.natm) if mol.atom_symbol(i) == "C"]]
    length = sum(np.linalg.norm(a - b) for a, b in zip(xyz, xyz[1:])) + 1.40     # half a bond more at each end
    box = 37.6 * (2 * n + 1) / length**2
    row = []
    for f in FUNCTIONALS:
        mf = dft_method(molecule(atoms, basis="def2-svpd"), f, None, grid=2).density_fit().run()
        td = tddft.TDDFT(mf)
        td.nstates, td.conv_tol = (5 if n == 1 else 3), 1e-4      # ethylene has some states below the strong one
        td.kernel()
        strength = td.oscillator_strength()
        best = int(np.argmax(strength))
        row.append(f"{td.e[best] * EV:8.2f} ({strength[best]:.2f})")
    print(f"  {n:7d} {box:12.2f}   " + "".join(f"{r:>16s}" for r in row) + f"{MEASURED[n]:10.2f}", flush=True)
