"""Small helpers that the labs share. Nothing here is a black box: every function is a few lines around PySCF."""
import os
import tempfile
import warnings

import numpy as np
from pyscf import dft, gto
from pyscf.hessian import thermo

warnings.filterwarnings("ignore")

KCAL = 627.5095          # 1 hartree in kcal/mol
EV = 27.21139            # 1 hartree in eV
CM = 219474.63           # 1 hartree in cm-1
BOHR = 0.529177          # 1 bohr in angstrom


def molecule(atoms, basis="def2-tzvp", charge=0, unpaired=0, **more):
    """A molecule from "O 0 0 0; H 0 0.8 0.6; ..." in angstrom. `unpaired` = number of unpaired electrons (multiplicity - 1)."""
    return gto.M(atom=atoms, basis=basis, charge=charge, spin=unpaired, verbose=0, **more)


def dft_method(mol, functional="pbe0", dispersion="d4", grid=4):
    """The recipe of a DFT calculation: functional, dispersion correction and integration grid."""
    mf = dft.KS(mol)                  # restricted for closed shells, unrestricted for open shells
    mf.xc = functional
    if dispersion:
        mf.disp = dispersion
    mf.grids.level = grid
    mf.conv_tol = 1e-10
    mf.max_cycle = 200
    return mf


QUIET = """[loggers]
keys=root
[handlers]
keys=file
[formatters]
keys=plain
[logger_root]
level=INFO
handlers=file
[handler_file]
class=FileHandler
level=INFO
formatter=plain
args=("optimizer.log", "w")
[formatter_plain]
format=%(message)s
"""


def relax(mf, ts=False, **options):
    """Move the atoms downhill until the forces vanish. With ts=True: climb to a transition state instead.
    Every step is written to optimizer.log."""
    from pyscf.geomopt.geometric_solver import optimize
    with tempfile.NamedTemporaryFile("w", suffix=".ini", delete=False) as ini:
        ini.write(QUIET)
    if ts:
        options = {"transition": True, "hessian": True, **options}
    try:
        return optimize(mf, logIni=ini.name, **options)
    finally:
        os.remove(ini.name)


def vibrations(mf):
    """Harmonic wavenumbers in cm-1. An imaginary one is returned as a negative number."""
    found = thermo.harmonic_analysis(mf.mol, mf.Hessian().kernel(), imaginary_freq=True)
    waves = np.asarray(found["freq_wavenumber"], complex)
    return np.where(abs(waves.imag) > abs(waves.real), -abs(waves), waves.real).real, found


def distance(mol, i, j):
    """Distance between atoms i and j in angstrom (counting from 0)."""
    xyz = mol.atom_coords(unit="Angstrom")
    return np.linalg.norm(xyz[i] - xyz[j])


def angle(mol, i, j, k):
    """Angle i-j-k in degrees."""
    xyz = mol.atom_coords(unit="Angstrom")
    a, b = xyz[i] - xyz[j], xyz[k] - xyz[j]
    return np.degrees(np.arccos(a @ b / np.linalg.norm(a) / np.linalg.norm(b)))


def atoms_of(mol):
    """The geometry as text, ready to be used again."""
    return "; ".join(f"{mol.atom_symbol(i)} {x:.6f} {y:.6f} {z:.6f}" for i, (x, y, z) in enumerate(mol.atom_coords(unit="Angstrom")))


def save_xyz(mol, name, comment=""):
    """Write a .xyz file that Avogadro and ORCA can read."""
    with open(name, "w") as out:
        out.write(f"{mol.natm}\n{comment}\n" + atoms_of(mol).replace("; ", "\n") + "\n")


def ir_intensities(mf, found, step=0.01):
    """Infrared intensities in km/mol. A vibration absorbs if it changes the dipole moment, so every mode is
    followed a little in both directions and the change of the dipole is measured. Restricted methods only."""
    start, strength = mf.mol.atom_coords(), []
    for mode in found["norm_mode"]:
        dipoles = []
        for sign in (1, -1):
            moved = mf.mol.set_geom_(start + sign * step * mode, unit="Bohr", inplace=False)
            dipoles.append(mf.reset(moved).run().dip_moment(unit="AU", verbose=0))
        strength.append(974.88 * np.sum(((dipoles[0] - dipoles[1]) / 2 / step) ** 2))
    return np.array(strength)
