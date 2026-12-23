"""Lab 8, second part: the same three numbers with coupled cluster, for the structures that lab08_sn2.py has saved.    Run:  python lab08_ccsdt.py   (about 20 minutes)"""
import json
from pyscf import cc, scf
from cctools import KCAL, molecule

g = json.load(open("sn2_structures.json"))


def ccsdt(atoms, charge, basis, core):
    mf = scf.RHF(molecule(atoms, basis=basis, charge=charge)).density_fit().run()
    c = cc.CCSD(mf, frozen=core).run()
    return mf.e_tot, c.e_tot, c.e_tot + c.ccsd_t()


for basis in ("aug-cc-pvdz", "aug-cc-pvtz"):
    parts = [ccsdt("Cl 0 0 0", -1, basis, 5), ccsdt(g["CH3Cl"], 0, basis, 6), ccsdt(g["complex"], -1, basis, 11), ccsdt(g["ts"], -1, basis, 11)]
    for k, name in enumerate(("HF", "CCSD", "CCSD(T)")):
        ion, mol, bound, top = [p[k] for p in parts]
        print(f"{basis}  {name:8s} complexation {(ion + mol - bound) * KCAL:6.2f}   overall {(top - ion - mol) * KCAL:6.2f}   central {(top - bound) * KCAL:6.2f}")
