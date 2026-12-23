"""Lab 9: your own small benchmark. Eleven energies, seven methods, and a table of errors.    Run:  python lab09_benchmark.py   (about 25 minutes)"""
import json
import numpy as np
from pyscf import scf
from cctools import KCAL, dft_method, molecule

DATA = json.load(open("lab09_reference.json"))
#            products minus reactants; a transition state counts as a product
TESTS = {
    "N2 + 3 H2 -> 2 NH3": {"NH3": 2, "N2": -1, "H2": -3}, "CO + H2O -> CO2 + H2": {"CO2": 1, "H2": 1, "CO": -1, "H2O": -1},
    "C2H2 + H2 -> C2H4": {"C2H4": 1, "C2H2": -1, "H2": -1}, "C2H4 + H2 -> C2H6": {"C2H6": 1, "C2H4": -1, "H2": -1},
    "F2 + H2 -> 2 HF": {"HF": 2, "F2": -1, "H2": -1}, "H2O + H -> OH + H2": {"OH": 1, "H2": 1, "H2O": -1, "H": -1},
    "HCN -> HNC": {"HNC": 1, "HCN": -1}, "2 H2O -> (H2O)2": {"(H2O)2": 1, "H2O": -2},
    "barrier HCN -> HNC": {"TS HCN-HNC": 1, "HCN": -1}, "barrier H + H2": {"TS H+H2": 1, "H": -1, "H2": -1}, "barrier OH + CH4": {"TS OH+CH4": 1, "OH": -1, "CH4": -1}}
METHODS = (("HF", None, None), ("PBE-D4", "pbe", "d4"), ("r2SCAN-D4", "r2scan", "d4"), ("B3LYP-D4", "b3lyp", "d4"), ("PBE0-D4", "pbe0", "d4"), ("BHandHLYP", "bhandhlyp", None), ("wB97M-V", "wb97m_v", None))


def energy(name, functional, dispersion):
    mol = molecule(DATA[name]["atoms"], basis="def2-tzvppd", unpaired=DATA[name]["unpaired"])
    mf = scf.HF(mol) if functional is None else dft_method(mol, functional, dispersion)
    return mf.density_fit().run().e_tot


reference = {t: sum(n * DATA[s]["reference"] for s, n in parts.items()) * KCAL for t, parts in TESTS.items()}
errors = {}
for label, functional, dispersion in METHODS:
    e = {s: energy(s, functional, dispersion) for s in DATA}
    errors[label] = [sum(n * e[s] for s, n in parts.items()) * KCAL - reference[t] for t, parts in TESTS.items()]
print("errors in kcal/mol         reference " + "".join(f"{m:>10s}" for m in errors))
for i, t in enumerate(TESTS):
    print(f"  {t:22s} {reference[t]:9.1f} " + "".join(f"{errors[m][i]:10.1f}" for m in errors))
reactions, barriers = [i for i, t in enumerate(TESTS) if "barrier" not in t], [i for i, t in enumerate(TESTS) if "barrier" in t]
print("\n  mean absolute error " + " " * 14 + "".join(f"{np.mean(np.abs(errors[m])):10.1f}" for m in errors))
print("  mean error, barriers" + " " * 14 + "".join(f"{np.mean([errors[m][i] for i in barriers]):10.1f}" for m in errors))
print("  largest error       " + " " * 14 + "".join(f"{max(errors[m], key=abs):10.1f}" for m in errors))
