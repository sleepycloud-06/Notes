# Labs for Computational Chemistry and DFT

Small programs that belong to the [course notes](https://sleepycloud-06.github.io/Notes/#comp-chem). Each one runs on a laptop.

```
conda create -n cc -c conda-forge python=3.12 pyscf geometric ase rdkit cclib matplotlib jupyterlab xtb crest pip
conda activate cc
pip install pyscf-dispersion pyscf-properties
cd labs/comp-chem
python lab01_water.py
```

| File | What it does | Time |
|---|---|---|
| `cctools.py` | the helpers that all labs share; read it once | |
| `lab01_water.py` | water: energy, geometry, vibrations | seconds |
| `lab02_grid.py` | Schrödinger equation on a grid: box, HCl, hydrogen | seconds |

- `expected/` holds what each program printed when the notes were written (PySCF 2.15.1, Linux, two cores). Times in the table are for such a small machine; a recent Mac is faster. The last digits may differ.
- `orca/` holds inputs for the same calculations in ORCA. They were checked against the ORCA manual, but not run, because ORCA needs a personal registration.
