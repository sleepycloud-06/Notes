"""Lab 14: hydrogen on metal surfaces, the numbers behind the volcano. Needs the environment "solids".    Run:  python lab14_hydrogen.py   (about 30 minutes)
One hydrogen atom sits on every surface atom (coverage 1), which keeps the cell small."""
import os
os.environ["OMP_NUM_THREADS"] = "1"              # GPAW is much faster with one thread; set this before the other imports
from ase import Atoms
from ase.build import add_adsorbate, fcc111
from ase.constraints import FixAtoms, FixCartesian
from ase.optimize import BFGS
from gpaw import GPAW, PW, FermiDirac

#            PBE lattice constant in A, log10 of the measured exchange current density in A/cm2 (collected by Norskov et al. 2005)
METALS = {"Ni": (3.52, -5.2), "Pd": (3.94, -3.0), "Pt": (3.97, -3.3), "Cu": (3.63, -5.4), "Ag": (4.15, -7.9), "Au": (4.16, -6.6)}
LAYERS = 4


def hold(slab):
    """The two lower layers stay as in the crystal. All other atoms move only up and down: the neighbors pull equally from all sides."""
    slab.set_constraint([FixAtoms(mask=[atom.tag > 2 for atom in slab]), FixCartesian([atom.index for atom in slab if atom.tag <= 2], (True, True, False))])


def calculator(kpts, spin=False):
    return GPAW(mode=PW(350), xc="PBE", kpts=kpts, spinpol=spin, occupations=FermiDirac(0.1), txt=None, convergence={"density": 1e-3})


h2 = Atoms("H2", positions=[[0, 0, 0], [0, 0, 0.75]], cell=[7, 7.1, 7.9], pbc=True)
h2.center()
h2.calc = calculator((1, 1, 1))
e_h2 = h2.get_potential_energy()
print("metal   E(adsorption)   free energy (eV)   height of H (A)   log10 of the measured current")
for metal, (a, current) in METALS.items():
    clean = fcc111(metal, (1, 1, LAYERS), a=a, vacuum=6.0)
    if metal == "Ni":
        clean.set_initial_magnetic_moments([0.6] * len(clean))
    covered = clean.copy()
    add_adsorbate(covered, "H", 0.95, "fcc")
    energy = []
    for system in (clean, covered):
        hold(system)
        system.positions[LAYERS - 1, 2] -= 0.03       # top and bottom must differ from the start, or GPAW uses a symmetry that is lost on the way
        system.calc = calculator((9, 9, 1), spin=metal == "Ni")
        BFGS(system, logfile=None).run(fmax=0.04, steps=20)
        energy.append(system.get_potential_energy())
    e = energy[1] - energy[0] - e_h2 / 2
    z = covered.positions[:, 2]
    print(f"  {metal}   {e:10.2f}   {e + 0.24:14.2f}   {z[-1] - z[LAYERS - 1]:15.2f}   {current:18.1f}", flush=True)
