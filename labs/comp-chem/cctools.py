"""Small helpers that the labs share. Nothing here is a black box: every function is a few lines around PySCF."""
import os
import tempfile
import warnings

import numpy as np
from pyscf import dft, gto
from pyscf.hessian import rhf, thermo, uhf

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


def second_derivatives(mf):
    """The Hessian of the energy, as an array [atom, atom, xyz, xyz] in hartree/bohr^2."""
    if mf.mo_coeff is None:
        mf.run()
    hessian = mf.Hessian()
    if hasattr(mf, "grids"):                                    # how the electrons follow the nuclei: a coarse grid is enough here and 3 times faster
        rough, solve = mf.copy(), hessian.solve_mo1
        rough.grids = dft.gen_grid.Grids(mf.mol)
        rough.grids.level = 1
        follow = uhf.gen_vind if np.ndim(mf.mo_coeff) == 3 else rhf.gen_vind
        hessian.solve_mo1 = lambda e, c, occ, h1, fx=None, *rest: solve(e, c, occ, h1, follow(rough, c, occ), *rest)
    return hessian.kernel()


def relax(mf, ts=False, **options):
    """Move the atoms downhill until the forces vanish. With ts=True: climb to a transition state instead,
    guided by a calculated Hessian. Every step is written to optimizer.log."""
    from pyscf.geomopt import geometric_solver as solver

    def save_hessian(scanner, option, folder):
        size, name = 3 * scanner.mol.natm, os.path.join(folder, "start.hess")
        np.savetxt(name, second_derivatives(scanner.base).transpose(0, 2, 1, 3).reshape(size, size))
        return "file:" + name

    with tempfile.NamedTemporaryFile("w", suffix=".ini", delete=False) as ini:
        ini.write(QUIET)
    if ts:
        options = {"transition": True, "hessian": True, **options}
        solver._make_hessian = save_hessian
    try:
        return solver.optimize(mf, logIni=ini.name, **options)
    finally:
        os.remove(ini.name)


def vibrations(mf):
    """Harmonic wavenumbers in cm-1. An imaginary one is returned as a negative number."""
    found = thermo.harmonic_analysis(mf.mol, second_derivatives(mf), imaginary_freq=True)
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


def shieldings(mf):
    """NMR shielding of every atom in ppm (GIAO method, closed shells). The package pyscf-properties is older than PySCF;
    the first lines repair two places where they no longer fit together."""
    from pyscf.dft import numint
    from pyscf.prop import nmr

    def gen_vind(mf, c, occ):
        filled, response = c[:, occ > 0], mf.gen_response(singlet=True, hermi=2)

        def vind(x):
            dm = [2 * c @ y @ filled.T for y in x.reshape(-1, c.shape[1], filled.shape[1])]
            return np.array([c.T @ v @ filled for v in response(np.array([d - d.T for d in dm]))]).ravel()
        return vind

    nmr.rhf.gen_vind = gen_vind
    plain = numint.NumInt.block_loop
    numint.NumInt.block_loop = lambda self, *a, blksize=None, buf=None, **k: plain(self, *a, **k)
    try:
        return np.array([np.trace(t) / 3 for t in nmr.RKS(mf).kernel()])
    finally:
        numint.NumInt.block_loop = plain
