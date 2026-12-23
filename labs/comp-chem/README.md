# Labs for Computational Chemistry and DFT

Small programs that belong to the [course notes](https://sleepycloud-06.github.io/Notes/#comp-chem). Each one runs on a laptop.

```
conda create -n cc -c conda-forge python=3.12 pyscf geometric ase rdkit cclib matplotlib jupyterlab xtb crest pip
conda activate cc
pip install pyscf-dispersion pyscf-properties
cd labs/comp-chem
python lab01_water.py
```

Labs 13 and 14 are about crystals and need a second environment:

```
conda create -n solids -c conda-forge python=3.12 gpaw gpaw-data ase matplotlib
conda activate solids
python lab13_silicon.py
```

| File | What it does | Time |
|---|---|---|
| `cctools.py` | the helpers that all labs share; read it once | |
| `lab01_water.py` | water: energy, geometry, vibrations | seconds |
| `lab02_grid.py` | Schrödinger equation on a grid: box, HCl, hydrogen | seconds |
| `lab03_scf.py` | your own Hartree–Fock program | seconds |
| `lab03_h2_curve.py` | H2 pulled apart: RHF, UHF and the exact curve | seconds |
| `lab04_convergence.py` | basis sets: energy, dipole moment, electron affinity | 1 min |
| `lab04_bsse.py` | water dimer with and without counterpoise correction | 5 min |
| `lab05_helium.py` | your own DFT program for the helium atom | seconds |
| `lab05_kohn_sham.py` | your own DFT program for molecules | seconds |
| `lab06_one_electron.py` | self-interaction error in H2+ | 2 min |
| `lab06_dispersion.py` | two argon atoms and dispersion | 3 min |
| `lab07_formaldehyde.py` | infrared spectrum of formaldehyde | 2 min |
| `lab07_thermo.py` | entropy and free energy, formula by formula | 2 min |
| `lab07_butane.py` | conformers of butane | 20 min |
| `lab07_butene.py` | cis- and trans-2-butene | 20 min |
| `lab08_sn2.py` | SN2 reaction: complex, transition state, functionals | 35 min |
| `lab08_ccsdt.py` | the same barrier with coupled cluster | 20 min |
| `lab09_benchmark.py` | a small benchmark of your own | 25 min |
| `lab09_reference.py` | the reference values for it (already done) | 2 h |
| `lab10_dimers.py` | weakly bound dimers | 30 min |
| `lab10_solvent.py` | ions, acids and the SN2 reaction in water | 5 min |
| `lab11_polyenes.py` | colors of conjugated chains | 1 h |
| `lab11_nmr.py` | NMR shifts of carbon | 15 min |
| `lab12_spin_states.py` | spin states of an iron complex | 30 min |
| `lab12_carbonyls.py` | CO stretches of metal carbonyls | 25 min |
| `lab13_silicon.py` | silicon: convergence, lattice constant, bands (environment solids) | 10 min |
| `lab14_hydrogen.py` | hydrogen on metal surfaces (environment solids) | 25 min |
| `lab15_argon.py` | molecular dynamics of liquid argon | 1 min |
| `lab15_methods.py` | force field, xTB and DFT for one torsion | 5 min |

- `expected/` holds what each program printed when the notes were written (PySCF 2.15.1, Linux, two cores). Times in the table are for such a small machine; a recent Mac is faster. The last digits may differ.
- `orca/` holds inputs for the same calculations in ORCA. They were checked against the ORCA manual, but not run, because ORCA needs a personal registration.
