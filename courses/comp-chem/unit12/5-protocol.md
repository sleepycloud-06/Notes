# A protocol for a new complex | step by step

## Ten steps | from the drawing to a number
1. **Count electrons:** oxidation state, d electrons, charge of the whole complex.
2. **List the spin states** (table in section 1) and the possible geometries.
3. **Find a starting structure** in a crystal database. Metals are hard for drawing programs.
4. **Quick optimization** of all combinations with r2SCAN-3c. Look for the conformers of the ligands.
5. **Check each one:** \(\langle S^2\rangle\), spin on the metal, bond lengths against crystal structures.
6. **Vibrations** for the ones that survive.
7. **Energies** with two or three functionals with different shares of exact exchange, def2-TZVPP.
8. **Stability** of the wavefunction, and several starting guesses for the difficult ones.
9. **Solvent,** and counterions if the solvent is not polar.
10. **Compare** at least one number with an experiment before you use the method for predictions.

### 讲解: 新配合物的标准流程
先数电子、列自旋态；从晶体数据库找起始结构；每个自旋态都用便宜方法优化；检查 ⟨S²⟩、金属上的自旋、键长；再用不同精确交换比例的 2–3 个泛函算能量；最后至少和一个实验数据对照。

金属体系最常见的两个错误：只算一个自旋态；只用一个泛函。

## A probe that you can measure | the CO vibration
Carbon monoxide is a perfect reporter for the electrons on a metal. It binds with its lone pair, and the metal gives electrons back into the empty π* orbitals of CO. These are antibonding, so the C–O bond becomes weaker and its vibration moves to lower wavenumbers. The more electrons the metal can give, the lower the band.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="178" viewBox="0 0 446 178" role="img" aria-label="Bonding of CO to a metal: the lone pair of carbon goes to the metal, d electrons go back into the π* orbital of CO and weaken the C–O bond" font-size="13.5" fill="var(--ink)"><circle cx="70" cy="50" r="15" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.5"/><text x="70" y="55" text-anchor="middle" fill="var(--surface)" font-size="14" font-weight="700">M</text><circle cx="158" cy="50" r="12" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><text x="158" y="55" text-anchor="middle" fill="var(--surface)" font-size="13" font-weight="700">C</text><circle cx="212" cy="50" r="12" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><text x="212" y="55" text-anchor="middle" fill="var(--surface)" font-size="13" font-weight="700">O</text><path d="M171 45L199 45" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M171 50L199 50" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M171 55L199 55" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="128" cy="50" rx="19" ry="10" fill="var(--arrow)" fill-opacity="0.45"/><path d="M116 50L97.4 50" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-linejoin="round"/><path d="M91 50L99 46.6L99 53.4Z" fill="var(--arrow)"/><text x="256" y="46" fill="var(--arrow)" font-size="13.4">CO gives its lone pair</text><text x="256" y="64" fill="var(--muted)" font-size="13">C–O bond: hardly changed</text><circle cx="70" cy="124" r="15" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.5"/><text x="70" y="129" text-anchor="middle" fill="var(--surface)" font-size="14" font-weight="700">M</text><circle cx="158" cy="124" r="12" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><text x="158" y="129" text-anchor="middle" fill="var(--surface)" font-size="13" font-weight="700">C</text><circle cx="212" cy="124" r="12" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><text x="212" y="129" text-anchor="middle" fill="var(--surface)" font-size="13" font-weight="700">O</text><path d="M171 120.5L199 120.5" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M171 127.5L199 127.5" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="96" cy="110" rx="15" ry="8" fill="var(--move)" fill-opacity="0.45" transform="rotate(-25 96 110)"/><ellipse cx="150" cy="108" rx="11" ry="7" fill="var(--move)" fill-opacity="0.45"/><ellipse cx="220" cy="108" rx="10" ry="6" fill="var(--move)" fill-opacity="0.15"/><ellipse cx="96" cy="138" rx="15" ry="8" fill="var(--move)" fill-opacity="0.15" transform="rotate(25 96 138)"/><ellipse cx="150" cy="140" rx="11" ry="7" fill="var(--move)" fill-opacity="0.15"/><ellipse cx="220" cy="140" rx="10" ry="6" fill="var(--move)" fill-opacity="0.45"/><path d="M112 106L129.6 106" fill="none" stroke="var(--move)" stroke-width="1.8" stroke-linejoin="round"/><path d="M136 106L128 109.4L128 102.6Z" fill="var(--move)"/><text x="256" y="120" fill="var(--move)" font-size="13.4">metal gives back into π*</text><text x="256" y="138" fill="var(--muted)" font-size="13">C–O bond weaker, band lower</text></svg>

The lab calculates three complexes with the same number of electrons and different charges:

| Complex | M–C (Å) | C–O (Å) | CO band, calculated (cm^-1) | Measured |
|---|---|---|---|---|
| \([\mathrm{V(CO)_6}]^-\) | 1.950 | 1.173 | 1915 | 1859 |
| \(\mathrm{Cr(CO)_6}\) | 1.894 | 1.157 | 2017 | 2000 |
| \([\mathrm{Mn(CO)_6}]^+\) | 1.878 | 1.144 | 2108 | 2095 |
| free CO | | 1.142 | 2143 | 2143 |

(PBE-D4/def2-SVP. All bands were multiplied by 0.993, so that free CO is right.) Read the table from bottom to top.

1. **From free CO to the vanadium complex** the C–O bond becomes longer, from 1.142 to 1.173 Å, and its band falls. Each negative charge gives the metal more electrons to push into the π* orbitals of CO. In the manganese complex, with its positive charge, the bond is almost that of free CO.
2. **The order is right,** and each charge moves the band by about 100 cm^-1 (measured: 141 and 95). For the question “how rich in electrons is this metal?” this is all you need.
3. **The largest error** belongs to the anion, 56 cm^-1. Two causes can be tested. With diffuse functions for its extra electron (def2-SVPD) the band falls by 16 cm^-1. And the measured ion was in a solution, but the calculated one is alone. A solvent lowers such bands: that of \(\mathrm{Cr(CO)_6}\) lies at 2000 in the gas phase and near 1985 in cyclohexane.

## Do I need the whole ligand? | and other shortcuts
- **Phosphines:** {PMe3} in the place of {PPh3} for a first look. For the final numbers use the real one, since bulk and dispersion are important.
- **Tert-butyl groups** far away from the metal may become methyl groups.
- **Counterions** such as {BF4-} can be left out in polar solvents. In dichloromethane or toluene check one case with the ion.
- **Solvent molecules at the metal:** an empty place at a metal is rarely empty. Water, acetonitrile or THF binds there. Calculate the complex with one of them, or your resting state is wrong.

### Worked example: Assign the active species
A nickel catalyst with a chelating phosphine shows a band at 1950 cm^-1 after CO is added. Is it Ni(0)–CO or Ni(II)–CO?

1. **Calculate** \([\mathrm{(PP)Ni(CO)}]\), \([\mathrm{(PP)Ni(CO)_2}]\) and \([\mathrm{(PP)Ni(CO)Cl}]^+\) with the same functional.
2. **Scale** with the factor for free CO (measured 2143).
3. **Results (example):** 1955 for Ni(0) with one CO, 2003 and 1945 for the one with two, 2098 for Ni(II).
4. **Decision:** Ni(II) is excluded, because a positive metal gives little back and leaves the band near that of free CO. Two CO ligands would give two bands. One band at 1950 fits Ni(0) with one CO.

## Common confusions | why each one is tempting
- **“The metal charge from the calculation tells the oxidation state.”** The spin density and the CO band are better guides.
- **“The optimized structure has an empty coordination site, so the catalyst is ready.”** In the flask the solvent sits there.
- **“The largest system that my computer can handle is the best one.”** With 150 atoms you will not be able to check all spin states and conformers. Start small.

## [copy] In your notebook | drawings first, then the why
### CO as a reporter
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="178" viewBox="0 0 446 178" role="img" aria-label="Bonding of CO to a metal: the lone pair of carbon goes to the metal, d electrons go back into the π* orbital of CO and weaken the C–O bond" font-size="13.5" fill="var(--ink)"><circle cx="70" cy="50" r="15" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.5"/><text x="70" y="55" text-anchor="middle" fill="var(--surface)" font-size="14" font-weight="700">M</text><circle cx="158" cy="50" r="12" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><text x="158" y="55" text-anchor="middle" fill="var(--surface)" font-size="13" font-weight="700">C</text><circle cx="212" cy="50" r="12" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><text x="212" y="55" text-anchor="middle" fill="var(--surface)" font-size="13" font-weight="700">O</text><path d="M171 45L199 45" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M171 50L199 50" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M171 55L199 55" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="128" cy="50" rx="19" ry="10" fill="var(--arrow)" fill-opacity="0.45"/><path d="M116 50L97.4 50" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-linejoin="round"/><path d="M91 50L99 46.6L99 53.4Z" fill="var(--arrow)"/><text x="256" y="46" fill="var(--arrow)" font-size="13.4">CO gives its lone pair</text><text x="256" y="64" fill="var(--muted)" font-size="13">C–O bond: hardly changed</text><circle cx="70" cy="124" r="15" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.5"/><text x="70" y="129" text-anchor="middle" fill="var(--surface)" font-size="14" font-weight="700">M</text><circle cx="158" cy="124" r="12" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><text x="158" y="129" text-anchor="middle" fill="var(--surface)" font-size="13" font-weight="700">C</text><circle cx="212" cy="124" r="12" fill="var(--muted)" stroke="var(--surface)" stroke-width="1.5"/><text x="212" y="129" text-anchor="middle" fill="var(--surface)" font-size="13" font-weight="700">O</text><path d="M171 120.5L199 120.5" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><path d="M171 127.5L199 127.5" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="96" cy="110" rx="15" ry="8" fill="var(--move)" fill-opacity="0.45" transform="rotate(-25 96 110)"/><ellipse cx="150" cy="108" rx="11" ry="7" fill="var(--move)" fill-opacity="0.45"/><ellipse cx="220" cy="108" rx="10" ry="6" fill="var(--move)" fill-opacity="0.15"/><ellipse cx="96" cy="138" rx="15" ry="8" fill="var(--move)" fill-opacity="0.15" transform="rotate(25 96 138)"/><ellipse cx="150" cy="140" rx="11" ry="7" fill="var(--move)" fill-opacity="0.15"/><ellipse cx="220" cy="140" rx="10" ry="6" fill="var(--move)" fill-opacity="0.45"/><path d="M112 106L129.6 106" fill="none" stroke="var(--move)" stroke-width="1.8" stroke-linejoin="round"/><path d="M136 106L128 109.4L128 102.6Z" fill="var(--move)"/><text x="256" y="120" fill="var(--move)" font-size="13.4">metal gives back into π*</text><text x="256" y="138" fill="var(--muted)" font-size="13">C–O bond weaker, band lower</text></svg>

more electrons on the metal :: more back-donation, weaker C–O bond, lower band
free CO :: 2143 cm^-1; \(\mathrm{Cr(CO)_6}\) 2000
### Protocol in short
count, list spins, crystal structure, optimize all, check \(\langle S^2\rangle\), three functionals, experiment :: in this order

## [practice] Check yourself | try first, then open the answer
? Order by the CO vibration: \([\mathrm{Fe(CO)_6}]^{2+}\), \(\mathrm{Cr(CO)_6}\), \([\mathrm{Ti(CO)_6}]^{2-}\).
: Ti(2−) lowest (1748), Cr (2000), Fe(2+) highest (2204). A negative charge pushes electrons into the π* orbitals of CO. In the iron complex there is almost no back-donation, and the band even lies above that of free CO.
? An optimization of a square-planar palladium complex with an empty site gives a barrier that is 6 kcal/mol lower than expected. What did you forget?
: Perhaps the solvent molecule or the anion that occupies the site in the resting state. It must leave before the reaction, and this costs energy.
? You find a quartet ground state for a cobalt(II) complex with PBE0 and a doublet with PBE. The measured magnetic moment is 1.9 Bohr magnetons. Which state is right?
: One unpaired electron gives \(\sqrt{1\times3}=1.73\), three give 3.87. The measured 1.9 means one unpaired electron: the doublet. For this family PBE0 favors high spin too much.
