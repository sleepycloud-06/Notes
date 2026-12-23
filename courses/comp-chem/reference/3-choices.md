# Choices and errors | two tables for the wall

## Which method for what? | from Unit 6 and Unit 9
!copy
| Task | Start with | Check with |
|---|---|---|
| structure, vibrations | r2SCAN-3c | PBE0-D4/def2-TZVP |
| reaction energies, barriers | ωB97M-V/def2-TZVPP | PBE0-D4; DLPNO-CCSD(T) for one case |
| conformers | CREST, then r2SCAN-3c | ωB97M-V |
| weak interactions | r2SCAN-3c or ωB97M-V | DLPNO-CCSD(T) at the basis set limit |
| anions | add diffuse functions | |
| metals, 4d and 5d | PBE0-D4, ωB97M-V | r2SCAN-D4 |
| metals, 3d, spin states | TPSSh, B3LYP (15 to 20%) | several functionals, experiment |
| absorption | TDDFT with PBE0; ω functional for charge transfer | ADC(2), CC2 |
| solids | PBE-D3, r2SCAN | HSE06 for band gaps |

## Which error where? | what each functional does wrong
!copy
| Symptom | Cause | Remedy |
|---|---|---|
| barriers too low | self-interaction | more exact exchange |
| charge spread over two molecules | self-interaction | range-separated functional |
| contacts too weak, folded forms too high | dispersion missing | -D4 or -V |
| short contacts too strong with a small basis set | borrowed functions | larger basis set, counterpoise |
| \(\langle S^2\rangle\) far from \(S(S+1)\) | spin contamination, static correlation | another functional, broken symmetry with care |
| two functionals differ by 10 kcal/mol | static correlation or self-interaction | reference method for a model |
| ion energies wrong by tens of kcal/mol | solvent missing | SMD, explicit molecules |
| vibration of 20i to 50i | grid, loose optimization | `DefGrid3`, `TightOpt` |
| binding free energy off by 10 | entropy forgotten | \(G\) and not \(E\) |

## Typical errors | what to write behind the ±
!copy
| Quantity, with a good method | Error |
|---|---|
| bond lengths | 0.01 to 0.02 Å |
| vibrations after scaling | 10 to 30 cm^-1 |
| reaction energies, similar bonds | 0.5 to 2 kcal/mol |
| reaction energies in general | 2 to 4 |
| barriers | 2 to 3 |
| difference of two similar barriers | 0.5 to 1 |
| solvation of neutral molecules | 0.5 to 1 |
| solvation of ions | about 4, small anions 10 |
| excitations, TDDFT | 0.2 to 0.4 eV |
| carbon-13 shifts after a linear fit | 1 to 3 ppm |
| lattice constants | 1% |
| adsorption energies | 0.1 to 0.2 eV |

## [copy] In your notebook | the checks before you believe a number
### Seven questions
1. Right molecule, conformer, charge, spin?
2. SCF and optimization converged?
3. Number of imaginary vibrations right?
4. Dispersion on, basis set at least triple-ζ?
5. The right energy: E, H or G? Which standard state?
6. The same method for all parts of the difference?
7. Does a second functional agree?
