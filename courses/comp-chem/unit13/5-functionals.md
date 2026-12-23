# Functionals for solids | and the problem of d electrons

## What changes from molecule to crystal | different priorities
In solids the functionals without exact exchange are at home. They are fast with plane waves, they describe metals well, and the results have been tested on thousands of compounds. Exact exchange costs a factor of 100 there, and in metals it is even harmful, because the other electrons screen the interaction.

!copy
| Problem | Functional |
|---|---|
| structures and energies in general | PBE-D3, r2SCAN |
| lattice constants, phonons | PBEsol, r2SCAN |
| layered and porous crystals, molecular crystals | PBE-D3, PBE-D4, r2SCAN + dispersion |
| adsorption on metals | RPBE, BEEF-vdW, PBE-D3 (Unit 14) |
| band gaps | HSE06, GW |
| oxides with 3d or 4f electrons | PBE+U, r2SCAN, HSE06 |

## Electrons that stay at home | DFT+U
Nickel oxide is green and an insulator with a gap of about 4 eV. PBE calls it almost a metal. The 3d electrons of nickel belong to their atoms, but the delocalization error (Unit 6) spreads them out.

A cheap repair adds a penalty for d orbitals that are partly filled:
\[E_{\mathrm{DFT}+U}=E_{\mathrm{DFT}}+\frac U2\sum_m n_m(1-n_m)\]
\(n_m\) is the filling of the d orbital number \(m\). The term is zero when an orbital is empty or full, and largest when it is half filled. It pushes the electrons to decide. This is the same idea as the straight line of Unit 6.

<svg xmlns="http://www.w3.org/2000/svg" width="430" height="206" viewBox="0 0 430 206" role="img" aria-label="The Hubbard term is zero for an empty and a full d orbital and largest when it is half filled" font-size="13.5" fill="var(--ink)"><path d="M26 160L26 164" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="26" y="177" text-anchor="middle" fill="var(--muted)" font-size="12.5">0</text><path d="M220 160L220 164" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="220" y="177" text-anchor="middle" fill="var(--muted)" font-size="12.5">0.5</text><path d="M414 160L414 164" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="414" y="177" text-anchor="middle" fill="var(--muted)" font-size="12.5">1</text><path d="M26 16V160H414" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="220" y="199" text-anchor="middle" fill="var(--muted)" font-size="13">filling of a d orbital, <tspan font-style="italic">n</tspan></text><text x="24" y="11" fill="var(--muted)" font-size="13">extra energy</text><path d="M26 160C27.4 158.5 31.5 153.9 34.3 151 37 148.1 39.8 145.2 42.5 142.4 45.3 139.6 48 136.9 50.8 134.2 53.5 131.6 56.3 129 59 126.4 61.8 123.9 64.5 121.4 67.3 119 70 116.6 72.8 114.3 75.5 112 78.3 109.7 81 107.5 83.8 105.3 86.5 103.2 89.3 101.1 92 99.1 94.8 97.1 97.5 95.1 100.3 93.2 103 91.3 105.8 89.5 108.6 87.8 111.3 86 114.1 84.3 116.8 82.7 119.6 81.1 122.3 79.5 125.1 78 127.8 76.5 130.6 75.1 133.3 73.7 136.1 72.3 138.8 71 141.6 69.8 144.3 68.6 147.1 67.4 149.8 66.3 152.6 65.2 155.3 64.1 158.1 63.2 160.8 62.2 163.6 61.3 166.3 60.4 169.1 59.6 171.8 58.8 174.6 58.1 177.3 57.4 180.1 56.7 182.9 56.1 185.6 55.6 188.4 55 191.1 54.6 193.9 54.1 196.6 53.7 199.4 53.4 202.1 53.1 204.9 52.8 207.6 52.6 210.4 52.4 213.1 52.3 215.9 52.2 218.6 52.2 221.4 52.2 224.1 52.2 226.9 52.3 229.6 52.4 232.4 52.6 235.1 52.8 237.9 53.1 240.6 53.4 243.4 53.7 246.1 54.1 248.9 54.6 251.6 55 254.4 55.6 257.1 56.1 259.9 56.7 262.7 57.4 265.4 58.1 268.2 58.8 270.9 59.6 273.7 60.4 276.4 61.3 279.2 62.2 281.9 63.2 284.7 64.1 287.4 65.2 290.2 66.3 292.9 67.4 295.7 68.6 298.4 69.8 301.2 71 303.9 72.3 306.7 73.7 309.4 75.1 312.2 76.5 314.9 78 317.7 79.5 320.4 81.1 323.2 82.7 325.9 84.3 328.7 86 331.4 87.8 334.2 89.5 337 91.3 339.7 93.2 342.5 95.1 345.2 97.1 348 99.1 350.7 101.1 353.5 103.2 356.2 105.3 359 107.5 361.7 109.7 364.5 112 367.2 114.3 370 116.6 372.7 119 375.5 121.4 378.2 123.9 381 126.4 383.7 129 386.5 131.6 389.2 134.2 392 136.9 394.7 139.6 397.5 142.4 400.2 145.2 403 148.1 405.7 151 408.5 153.9 412.6 158.5 414 160" fill="none" stroke="var(--move)" stroke-width="2.4" stroke-linejoin="round"/><text x="220" y="42.7" text-anchor="middle" fill="var(--kaki)" font-size="13">half filled: punished</text><text x="53.6" y="144.9" fill="var(--muted)" font-size="13">empty</text><text x="386.4" y="144.9" text-anchor="end" fill="var(--muted)" font-size="13">full</text><text x="220" y="108.2" text-anchor="middle">½<tspan font-style="italic">U n</tspan>(1 − <tspan font-style="italic">n</tspan>)</text></svg>

The parameter \(U\) is typically 2 to 6 eV for 3d metals. Its value is the weak point: it depends on the element, the oxidation state and the program. It can be calculated or fitted to measured reaction energies. Report it always, and never compare energies with different values of \(U\).

### 讲解: +U 是“惩罚半满轨道”
PBE 让 3d/4f 电子过度离域，NiO 这样的绝缘体被算成近似金属。**DFT+U** 对半填充的 d 轨道加一项能量惩罚 \(\frac U2\sum n(1-n)\)：全满或全空时为 0，半满时最大，迫使电子“站队”。

U 一般 2–6 eV，是经验参数，依赖元素、价态和程序。**同一个能量差里 U 必须相同**，论文里必须写明。

## Magnets | several solutions again
Oxides of iron, cobalt, nickel and manganese have unpaired electrons on each metal atom, and the spins can be ordered in different patterns: all parallel, alternating planes, and others. Each pattern is a solution of its own, and it may need a larger cell. As in Unit 12, start from several arrangements and keep the lowest one. If you forget the spins altogether, the lattice constant and the energies are wrong.

## Data for nothing | look before you calculate
The **Materials Project**, **OQMD** and **AFLOW** contain structures, energies and band structures for more than 100,000 crystals, most of them with PBE or PBE+U. Before you calculate a known compound, look there. The entries are good starting structures, and they show the settings that work. Remember what you know about PBE gaps when you use them.

### Worked example: Choose the settings for a porous crystal with copper
You want the structure and the {CO2} binding energy of a metal–organic framework with copper(II) pairs.

1. **Structure:** the experimental one from a database (CoRE MOF), without solvent molecules.
2. **Functional:** PBE-D3 or r2SCAN-D4. Dispersion is needed for the {CO2} and for the framework.
3. **Magnetism:** each Cu(II) has one unpaired electron. In a pair they couple antiferromagnetically. Set the starting spins to +1 and −1.
4. **+U?** For copper(II) a \(U\) of about 4 eV localizes the d electrons better. Test whether the binding energy changes. If it does by less than 1 kcal/mol, leave it out.
5. **k-points:** the cell is 26 Å long, so Γ alone is enough (\(1\times26\approx25\) to 30 Å).
6. **Check:** a cluster model with a hybrid functional for the binding site (Unit 16).

## Common confusions | why each one is tempting
- **“\(U\) repairs the band gap, so it is a method for band gaps.”** It moves only the d or f states. For a gap between s and p states it does nothing.
- **“With a large \(U\) the result becomes better and better.”** Beyond the right value the electrons are too localized, and reaction energies get worse.
- **“PBE is old, so it is obsolete.”** For solids it is still the common language. Its errors are known better than those of any other functional.

## [copy] In your notebook | drawings first, then the why
### +U
<svg xmlns="http://www.w3.org/2000/svg" width="430" height="206" viewBox="0 0 430 206" role="img" aria-label="The Hubbard term is zero for an empty and a full d orbital and largest when it is half filled" font-size="13.5" fill="var(--ink)"><path d="M26 160L26 164" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="26" y="177" text-anchor="middle" fill="var(--muted)" font-size="12.5">0</text><path d="M220 160L220 164" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="220" y="177" text-anchor="middle" fill="var(--muted)" font-size="12.5">0.5</text><path d="M414 160L414 164" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="414" y="177" text-anchor="middle" fill="var(--muted)" font-size="12.5">1</text><path d="M26 16V160H414" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="220" y="199" text-anchor="middle" fill="var(--muted)" font-size="13">filling of a d orbital, <tspan font-style="italic">n</tspan></text><text x="24" y="11" fill="var(--muted)" font-size="13">extra energy</text><path d="M26 160C27.4 158.5 31.5 153.9 34.3 151 37 148.1 39.8 145.2 42.5 142.4 45.3 139.6 48 136.9 50.8 134.2 53.5 131.6 56.3 129 59 126.4 61.8 123.9 64.5 121.4 67.3 119 70 116.6 72.8 114.3 75.5 112 78.3 109.7 81 107.5 83.8 105.3 86.5 103.2 89.3 101.1 92 99.1 94.8 97.1 97.5 95.1 100.3 93.2 103 91.3 105.8 89.5 108.6 87.8 111.3 86 114.1 84.3 116.8 82.7 119.6 81.1 122.3 79.5 125.1 78 127.8 76.5 130.6 75.1 133.3 73.7 136.1 72.3 138.8 71 141.6 69.8 144.3 68.6 147.1 67.4 149.8 66.3 152.6 65.2 155.3 64.1 158.1 63.2 160.8 62.2 163.6 61.3 166.3 60.4 169.1 59.6 171.8 58.8 174.6 58.1 177.3 57.4 180.1 56.7 182.9 56.1 185.6 55.6 188.4 55 191.1 54.6 193.9 54.1 196.6 53.7 199.4 53.4 202.1 53.1 204.9 52.8 207.6 52.6 210.4 52.4 213.1 52.3 215.9 52.2 218.6 52.2 221.4 52.2 224.1 52.2 226.9 52.3 229.6 52.4 232.4 52.6 235.1 52.8 237.9 53.1 240.6 53.4 243.4 53.7 246.1 54.1 248.9 54.6 251.6 55 254.4 55.6 257.1 56.1 259.9 56.7 262.7 57.4 265.4 58.1 268.2 58.8 270.9 59.6 273.7 60.4 276.4 61.3 279.2 62.2 281.9 63.2 284.7 64.1 287.4 65.2 290.2 66.3 292.9 67.4 295.7 68.6 298.4 69.8 301.2 71 303.9 72.3 306.7 73.7 309.4 75.1 312.2 76.5 314.9 78 317.7 79.5 320.4 81.1 323.2 82.7 325.9 84.3 328.7 86 331.4 87.8 334.2 89.5 337 91.3 339.7 93.2 342.5 95.1 345.2 97.1 348 99.1 350.7 101.1 353.5 103.2 356.2 105.3 359 107.5 361.7 109.7 364.5 112 367.2 114.3 370 116.6 372.7 119 375.5 121.4 378.2 123.9 381 126.4 383.7 129 386.5 131.6 389.2 134.2 392 136.9 394.7 139.6 397.5 142.4 400.2 145.2 403 148.1 405.7 151 408.5 153.9 412.6 158.5 414 160" fill="none" stroke="var(--move)" stroke-width="2.4" stroke-linejoin="round"/><text x="220" y="42.7" text-anchor="middle" fill="var(--kaki)" font-size="13">half filled: punished</text><text x="53.6" y="144.9" fill="var(--muted)" font-size="13">empty</text><text x="386.4" y="144.9" text-anchor="end" fill="var(--muted)" font-size="13">full</text><text x="220" y="108.2" text-anchor="middle">½<tspan font-style="italic">U n</tspan>(1 − <tspan font-style="italic">n</tspan>)</text></svg>

term :: \(\frac U2\sum n(1-n)\): punishes half-filled d orbitals
\(U\) :: 2 to 6 eV for 3d; same value in the whole project
### Choice
structure :: PBE-D3, r2SCAN; gap: HSE06; magnets: several spin patterns
data :: Materials Project first

## [practice] Check yourself | try first, then open the answer
? Why does exact exchange cost so much more with plane waves than with Gaussians?
: Exchange connects every pair of filled orbitals at every pair of k-points. With Gaussians the products of distant functions are zero and can be skipped. Plane waves extend over the whole crystal, so nothing can be skipped.
? Someone compares the energy of {Fe2O3} with \(U=4\) and that of metallic iron with \(U=0\) for a heat of formation. What is the problem?
: The two energies come from different methods, so their difference is meaningless. Databases use fitted corrections for such mixed reactions. For your own work keep one value, or use a functional that needs no \(U\), such as r2SCAN.
? For which of these would you add +U: silicon, {CeO2} with an oxygen vacancy, aluminum, {MnO2}?
: {CeO2} with a vacancy (4f electrons) and {MnO2} (3d). Silicon and aluminum have only s and p valence electrons.
