# Keywords | ORCA and PySCF side by side

## The first line in ORCA | building blocks
!copy
| I want | ORCA | Unit |
|---|---|---|
| a robust structure with vibrations | `! r2SCAN-3c Opt Freq` | 7 |
| a hybrid energy | `! PBE0 D4 def2-TZVPP` | 6 |
| a better energy | `! wB97M-V def2-TZVPP` | 6 |
| diffuse functions for anions | `def2-TZVPD`, or `ma-def2-TZVP` | 4 |
| a tight optimization | `TightOpt` | 7 |
| a finer grid | `DefGrid3` | 5 |
| a transition state | `! r2SCAN-3c OptTS Freq` + `%geom Calc_Hess true end` | 8 |
| a path between two structures | `! XTB NEB-TS` + `%neb Product "p.xyz" end` | 8 |
| the reaction path | `! r2SCAN-3c IRC` | 8 |
| a scan | `%geom Scan B 0 1 = 1.5, 3.0, 16 end end` | 8 |
| solvent | `CPCM(water)`, or `%cpcm smd true SMDsolvent "water" end` | 10 |
| absorption | `%tddft NRoots 10 end` | 11 |
| NMR shifts | `! TPSS pcSseg-2 NMR` | 11 |
| local coupled cluster | `! DLPNO-CCSD(T) def2-TZVPP def2-TZVPP/C TightPNO TightSCF` | 9 |
| broken symmetry | `%scf BrokenSym 1,1 end` | 12 |
| difficult SCF | `SlowConv`, `MORead` + `%moinp "old.gbw"` | 9 |
| processors, memory | `%pal nprocs 8 end`, `%maxcore 3000` | 16 |

Geometry: `* xyz 0 1` and the atoms, closed by `*`; or `* xyzfile 0 1 file.xyz`. The two numbers are charge and multiplicity.

## Where to look in an ORCA output | search words
!copy
| Search for | You find |
|---|---|
| `FINAL SINGLE POINT ENERGY` | the energy of each step; take the last one |
| `HURRAY` | the optimization has converged |
| `VIBRATIONAL FREQUENCIES` | the list; negative numbers are imaginary |
| `G-E(el)` | the part of the free energy that comes from the motion |
| `Expectation value of <S**2>` | spin contamination |
| `ORBITAL ENERGIES` | orbitals, with occupation 2 or 0 |
| `N(Total)` | electrons found by the grid |
| `Dispersion correction` | the D3 or D4 energy |
| `ORCA TERMINATED NORMALLY` | the program reached its end |

## The same in PySCF | with the helpers of the labs
<pre>from cctools import *                                   # the helpers in labs/comp-chem
mol = molecule("O 0 0 0; H 0 0.76 0.59; H 0 -0.76 0.59", basis="def2-tzvp", charge=0, unpaired=0)
mf  = dft_method(mol, "pbe0", "d4").run()               # energy: mf.e_tot, orbitals: mf.mo_energy
mol = relax(mf)                                         # optimize;  relax(mf, ts=True) for a transition state
waves, found = vibrations(dft_method(mol).run())        # negative number = imaginary
fast = dft_method(mol).density_fit().run()              # density fitting for larger molecules
wet  = dft_method(mol).SMD(); wet.with_solvent.solvent = "water"; wet.run()</pre>

!copy
| I want | PySCF |
|---|---|
| second-order SCF | `mf = mf.newton()` |
| stability analysis | `mf.stability()` |
| level shift | `mf.level_shift = 0.3` |
| excited states | `td = tddft.TDDFT(mf); td.nstates = 5; td.kernel()` |
| coupled cluster | `c = cc.CCSD(mf, frozen=1).run(); c.ccsd_t()` |
| population of atoms | `mf.mulliken_pop()` |

## Other programs | one line each
<pre>xtb mol.xyz --opt --gfn 2 --alpb water        # fast optimization in water
crest mol.xyz --gfn2 --T 4                    # conformers</pre>

## [copy] In your notebook | the lines you use every week
### ORCA
structure :: `! r2SCAN-3c Opt Freq`
energy :: `! wB97M-V def2-TZVPP`
transition state :: `! r2SCAN-3c OptTS Freq` + `Calc_Hess true`
### First checks
`HURRAY`, no negative frequency, `<S**2>` :: before I read any energy
