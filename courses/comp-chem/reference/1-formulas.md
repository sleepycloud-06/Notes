# Formulas and numbers | the ones you use every week

## Units | energies
!copy
| 1 hartree is | | 1 kcal/mol is | |
|---|---|---|---|
| 627.51 | kcal/mol | 4.184 | kJ/mol |
| 27.211 | eV | 0.04336 | eV |
| 2625.5 | kJ/mol | 349.8 | cm^-1 |
| 219,475 | cm^-1 | 0.001594 | hartree |

1 bohr = 0.52918 Å. \(RT=0.5925\) kcal/mol at 25 °C. Light: \(\lambda\,(\mathrm{nm})=1240/E\,(\mathrm{eV})\).

## Rates, equilibria, populations | Units 7 and 8
!copy
| What | Formula | At 25 °C |
|---|---|---|
| equilibrium | \(K=e^{-\Delta G/RT}\) | 1.36 kcal/mol per factor of 10 |
| rate | \(k=\frac{k_BT}{h}e^{-\Delta G^\ddagger/RT}\) | \(\frac{k_BT}{h}=6.21\times10^{12}\) per second |
| barrier from a rate | \(\Delta G^\ddagger=RT\ln\frac{k_BT}{hk}\) | |
| product ratio | \(e^{\Delta\Delta G^\ddagger/RT}\) | 1.0 kcal/mol = 84 : 16 |
| population | \(p_i=g_ie^{-G_i/RT}/\sum_jg_je^{-G_j/RT}\) | |
| 1 atm -> 1 mol/L | \(+RT\ln24.46\) | +1.89 kcal/mol per molecule |
| tunneling (Wigner) | \(\kappa=1+\frac1{24}(h\nu^\ddagger/k_BT)^2\) | \(k_BT=207\) cm^-1 |

## Barrier and time | half-lives at 25 °C
!copy
| \(\Delta G^\ddagger\) | 10 | 15 | 20 | 22 | 25 | 30 |
|---|---|---|---|---|---|---|
| half-life | 2 µs | 11 ms | 51 s | 25 min | 2.7 days | 35 years |

## DFT on one card | Units 5 and 6
!copy \(E=T_s+\int v_{ext}\rho+J[\rho]+E_{xc}[\rho]\qquad v_s=v_{ext}+v_H+v_{xc}\)

- LDA exchange: \(\varepsilon_x=-0.7386\,\rho^{1/3}\), and \(v_x=\frac43\varepsilon_x\)
- Hybrid: \(E_{xc}=a\,E_x^{\mathrm{exact}}+(1-a)E_x+E_c\); PBE0 \(a=0.25\), B3LYP 0.20
- Dispersion: \(-C_6/R^6\) for each pair of atoms

## Other formulas | with their units
!copy
| What | Formula | Unit |
|---|---|---|
| wavenumber of a spring | \(\tilde\nu=\frac1{2\pi c}\sqrt{k/\mu}\) | 2, 7 |
| extrapolation of the correlation energy | \(E_\infty=\frac{X^3E_X-Y^3E_Y}{X^3-Y^3}\) | 4 |
| energetic span | \(\delta E=\) highest pass − lowest valley before it | 8 |
| redox potential | \(E^\circ=-\frac{\Delta G}{nF}-E_{\mathrm{ref}}\), \(F=23.06\) kcal/(mol V) | 10 |
| acid constant | \(\Delta G=2.303\,RT\,\mathrm{p}K_a=1.364\,\mathrm{p}K_a\) | 10 |
| adsorption | \(\theta=\frac{Kp}{1+Kp}\) | 14 |
| diffusion | \(\langle r^2\rangle=6Dt\) | 15 |

## [copy] In your notebook | the five numbers to know by heart
### By heart
1 hartree :: 627.5 kcal/mol
factor of 10 :: 1.36 kcal/mol at 25 °C
one hour at 25 °C :: about 22.5 kcal/mol
two molecules become one :: +10 kcal/mol in \(G\) at 1 atm
1 eV :: 23.06 kcal/mol, 1240 nm
