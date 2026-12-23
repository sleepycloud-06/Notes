"""Lab 10: nine pairs of molecules held together by weak forces, from the test set S22. The structures and the reference energies
(coupled cluster, large basis) come with the package ASE.    Run:  python lab10_dimers.py   (about 30 minutes; delete the last two pairs for a quick look)"""
import numpy as np
from ase.data.s22 import create_s22_system, get_interaction_energy_s22, get_number_of_dimer_atoms
from pyscf import scf
from cctools import KCAL, dft_method, molecule

PAIRS = {"water dimer": "Water_dimer", "ammonia dimer": "Ammonia_dimer", "formic acid dimer": "Formic_acid_dimer", "methane dimer": "Methane_dimer",
         "ethylene dimer": "Ethene_dimer", "benzene-water": "Benzene-water_complex", "benzene-methane": "Benzene-methane_complex",
         "benzene, T-shaped": "Benzene_dimer_T-shaped", "benzene, stacked": "Benzene_dimer_parallel_displaced"}
METHODS = ("HF", "B3LYP", "B3LYP-D4", "PBE-D4", "r2SCAN-D4", "PBE0-D4")


def energies(atoms):
    """All methods for one structure. The dispersion correction is added after the SCF, so B3LYP and B3LYP-D4 share one calculation."""
    mol = molecule("; ".join(f"{a.symbol} {a.x} {a.y} {a.z}" for a in atoms), basis="def2-tzvp")
    out = {"HF": scf.RHF(mol).density_fit().run().e_tot}
    for functional in ("b3lyp", "pbe", "r2scan", "pbe0"):
        mf = dft_method(mol, functional, None, grid=3).density_fit().run()
        name = functional.upper().replace("R2", "r2")
        out[name] = mf.e_tot
        out[name + "-D4"] = mf.e_tot + mf.get_dispersion("d4")
    return np.array([out[m] for m in METHODS])


if __name__ == "__main__":
    print("interaction energy (kcal/mol)   reference " + "".join(f"{m:>11s}" for m in METHODS))
    errors = []
    for label, name in PAIRS.items():
        pair, n = create_s22_system(name), get_number_of_dimer_atoms(name)[0]
        row = (energies(pair) - energies(pair[:n]) - energies(pair[n:])) * KCAL
        reference = get_interaction_energy_s22(name) * 23.0605
        errors.append(abs(row - reference))
        print(f"  {label:26s} {reference:12.2f} " + "".join(f"{x:11.2f}" for x in row), flush=True)
    print(f"  {'mean absolute error':26s} {'':12s} " + "".join(f"{x:11.2f}" for x in np.mean(errors, axis=0)))
