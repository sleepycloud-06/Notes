"""Lab 12, second part: CO stretching vibrations of three complexes with the same number of electrons.    Run:  python lab12_carbonyls.py   (about 25 minutes)

The full matrix of springs of M(CO)6 has 39 rows. Symmetry makes it small. In the vibrations that absorb infrared light (T1u), atoms
of the same kind move together along one axis, here z. There are five such groups, so a matrix of 5 x 5 is enough."""
import numpy as np
from cctools import CM, dft_method, distance, molecule, relax, vibrations

#          charge, first guess of M-C in A, measured T1u band of the CO stretch in cm-1
SERIES = {"V": (-1, 1.95, 1859), "Cr": (0, 1.90, 2000), "Mn": (1, 1.90, 2095)}
STEP = 0.02                                                         # bohr


def method(mol):
    mf = dft_method(mol, "pbe", "d4", grid=3).density_fit()
    mf.conv_tol = 1e-9                                              # the 1e-10 of the other labs is below the numerical noise of a metal complex
    return mf


def infrared_vibrations(mol):
    """Move one group of atoms along z, read the forces on all groups, and solve the
    small matrix. Returns five wavenumbers. The smallest must be 0: it is the motion
    of the whole molecule."""
    x = mol.atom_coords()
    symbol = np.array([mol.atom_symbol(i) for i in range(mol.natm)])
    metal, C, O = np.arange(mol.natm) == 0, symbol == "C", symbol == "O"
    axis = np.abs(x[:, 2]) > 1                 # two CO lie on the z axis, four beside it
    groups = [metal, C & axis, O & axis, C & ~axis, O & ~axis]
    springs = np.zeros((5, 5))
    for i, group in enumerate(groups):
        moved = x.copy()
        moved[group, 2] += STEP
        mf = method(mol.set_geom_(moved, unit="Bohr", inplace=False)).run()
        slope = mf.nuc_grad_method().kernel()
        springs[i] = [slope[g, 2].sum() / STEP for g in groups]
    masses = mol.atom_mass_list(isotope_avg=True) * 1822.888       # in electron masses
    mass = np.array([masses[g].sum() for g in groups])
    w2 = np.linalg.eigvalsh((springs + springs.T) / 2 / np.sqrt(np.outer(mass, mass)))
    return np.sign(w2) * np.sqrt(np.abs(w2)) * CM


if __name__ == "__main__":
    co = relax(method(molecule("C 0 0 0; O 0 0 1.14", basis="def2-svp")))
    free = vibrations(method(co).run())[0][-1]
    scale = 2143 / free
    print(f"free CO: {free:.0f} cm-1, measured 2143, scale factor {scale:.4f}")
    print("complex      M-C/A   C-O/A   T1u vibrations (cm-1)            CO stretch, scaled   measured")
    for metal, (q, d, seen) in SERIES.items():
        atoms = [f"{metal} 0 0 0"]
        for axis in np.vstack([np.eye(3), -np.eye(3)]):
            atoms += ["C %.4f %.4f %.4f" % tuple(d * axis), "O %.4f %.4f %.4f" % tuple((d + 1.16) * axis)]
        mol = relax(method(molecule("; ".join(atoms), basis="def2-svp", charge=q)))
        w = infrared_vibrations(mol)
        name = f"{metal}(CO)6" + {0: "", 1: "+", 2: "2+", -1: "-", -2: "2-"}[q]
        print(f"  {name:9s} {distance(mol, 0, 1):6.3f}  {distance(mol, 1, 2):6.3f}   " + "".join(f"{v:7.0f}" for v in w) + f" {scale * w[-1]:15.0f} {seen:14d}", flush=True)
    print("  measured for Cr(CO)6:           98    441    668   2000")
