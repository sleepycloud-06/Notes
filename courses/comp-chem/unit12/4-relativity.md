# Heavy atoms are fast | relativity

## Electrons near a heavy nucleus | when the speed of light matters
The 1s electron of an atom with the charge \(Z\) moves with a speed of about \(Z/137\) of the speed of light. For carbon this is 4%, for iron 19%, and for gold 58%. An electron at this speed is heavier, and its orbital becomes smaller. This is a **direct relativistic effect** for the inner s and p electrons.

The valence electrons feel it, too. The 6s orbital has a part close to the nucleus, so it also contracts and sinks in energy. The d and f orbitals never come close. They now see a nucleus that is better shielded by the shrunken inner shells, so they **expand** and rise.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="224" viewBox="0 0 446 224" role="img" aria-label="Energies of the 5d and 6s orbitals of gold without and with relativity: 6s sinks, 5d rises, the gap becomes smaller" font-size="13.5" fill="var(--ink)"><path d="M92 43L172 43" fill="none" stroke="var(--move)" stroke-width="3.2" stroke-linejoin="round"/><text x="82" y="48" text-anchor="end" fill="var(--move)" font-size="13.4">6s  −4.3</text><path d="M92 179.1L172 179.1" fill="none" stroke="var(--arrow)" stroke-width="3.2" stroke-linejoin="round"/><text x="82" y="184.1" text-anchor="end" fill="var(--arrow)" font-size="13.4">5d  −7.9</text><text x="132" y="206" text-anchor="middle" font-size="13.2" font-weight="700">without relativity</text><path d="M132 171.3L132 50.8" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-linejoin="round"/><path d="M132 46L134.5 52L129.5 52Z" fill="var(--muted)"/><path d="M132 176.1L129.5 170.1L134.5 170.1Z" fill="var(--muted)"/><path d="M274 103.8L354 103.8" fill="none" stroke="var(--move)" stroke-width="3.2" stroke-linejoin="round"/><text x="364" y="108.8" fill="var(--move)" font-size="13.4">6s  −5.9</text><path d="M274 132.3L354 132.3" fill="none" stroke="var(--arrow)" stroke-width="3.2" stroke-linejoin="round"/><text x="364" y="137.3" fill="var(--arrow)" font-size="13.4">5d  −6.6</text><text x="314" y="206" text-anchor="middle" font-size="13.2" font-weight="700">with relativity</text><path d="M314 124.5L314 111.6" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-linejoin="round"/><path d="M314 106.8L316.5 112.8L311.5 112.8Z" fill="var(--muted)"/><path d="M314 129.3L311.5 123.3L316.5 123.3Z" fill="var(--muted)"/><path d="M172 43L274 103.8" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M172 179.1L274 132.3" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><text x="14" y="14" fill="var(--muted)" font-size="13">orbital energy (eV)</text></svg>

How large is this? Here are the orbital energies of single atoms with PBE, calculated twice, with and without relativity:

| Atom | d (eV) | s (eV) | Distance (eV) | Radius of the s orbital (Å) |
|---|---|---|---|---|
| silver, with relativity | −7.4 | −4.7 | 2.7 | 1.79 |
| gold, without relativity | −7.9 | −4.3 | 3.6 | 1.88 |
| gold, with relativity | −6.6 | −5.9 | 0.8 | 1.63 |

Without relativity gold would be a heavier copy of silver. With it the 6s orbital shrinks by 13% and sinks by 1.6 eV, and the 5d orbitals rise by 1.2 eV.

This has visible consequences. Gold is yellow because the gap between 5d and 6s has become small enough to absorb blue light. Without relativity gold would look like silver. Mercury is a liquid because its contracted 6s pair hardly takes part in bonding. And the lead battery gets most of its voltage from relativity.

### 讲解: 相对论效应
1s 电子的速度约为 Z/137 倍光速：金是 58%。速度快 → 质量增大 → 轨道**收缩**、能量下降（s、p）；内层收缩后屏蔽更好 → d、f 轨道**膨胀**、能量上升。

后果：金是黄色的（5d–6s 能隙变小，吸收蓝光）；汞是液体；铅酸电池大部分电压来自相对论效应。

计算上：第四周期以后一般用**有效核势**（def2 基组自动带），标量相对论就包含在里面了，不用额外操心。

## Two kinds | scalar effects and spin–orbit coupling
**Scalar effects** are the contraction and expansion above. They change structures and energies of all compounds beyond the third row of the d block, and they are easy to include:

- With an **effective core potential**, as in the def2 basis sets from rubidium on (Unit 4). The potential was fitted to relativistic atoms, so the effect is inside. You need not do anything.
- With an **all-electron method** such as ZORA, DKH2 or X2C and a matching basis set. Needed for properties near the nucleus: NMR of heavy atoms, EPR, Mössbauer, X-ray spectra.

**Spin–orbit coupling** is the interaction of the spin of an electron with its own orbital motion. It mixes states of different spin. It matters when a heavy atom has unpaired p, d or f electrons, for the energy of iodine and lead compounds, for phosphorescence (light from a “forbidden” triplet state), and for the shifts of carbon atoms next to iodine.

!copy
| Atom | Scalar | Spin–orbit |
|---|---|---|
| H to Ar | negligible | negligible |
| 3d metals, Br | small, 1 to 2 kcal/mol | for magnetic properties |
| 4d metals, I | needed | for spectra |
| 5d metals, Pb, Bi | essential | for spectra and often for energies |
| lanthanides, actinides | essential | essential |

### Worked example: Do I need more than a core potential?
1. **The barrier of a palladium-catalyzed coupling:** def2-TZVP with its core potential is enough.
2. **The 13C shift of a carbon atom bound to iodine:** the shift is dominated by spin–orbit coupling. Use ZORA with spin–orbit coupling and an all-electron basis set.
3. **The color of an iridium complex in an OLED:** energies of the states with a core potential are fine. For the lifetime of the light emission, spin–orbit coupling is needed.
4. **An iron complex, energies only:** normal all-electron def2 basis sets without relativity are good to about 1 kcal/mol, because the effect cancels in differences.

## Common confusions | why each one is tempting
- **“Relativity is only for physicists.”** Every calculation with palladium or iodine contains it, in the core potential.
- **“I switched on ZORA and kept the def2-TZVP basis set.”** The basis set must fit the method (ZORA-def2-TZVP). A mismatch causes large errors.
- **“Core potentials are less accurate than all-electron methods.”** For structures and reaction energies the difference is about 0.1 to 0.5 kcal/mol.

## [copy] In your notebook | drawings first, then the why
### Gold
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="224" viewBox="0 0 446 224" role="img" aria-label="Energies of the 5d and 6s orbitals of gold without and with relativity: 6s sinks, 5d rises, the gap becomes smaller" font-size="13.5" fill="var(--ink)"><path d="M92 43L172 43" fill="none" stroke="var(--move)" stroke-width="3.2" stroke-linejoin="round"/><text x="82" y="48" text-anchor="end" fill="var(--move)" font-size="13.4">6s  −4.3</text><path d="M92 179.1L172 179.1" fill="none" stroke="var(--arrow)" stroke-width="3.2" stroke-linejoin="round"/><text x="82" y="184.1" text-anchor="end" fill="var(--arrow)" font-size="13.4">5d  −7.9</text><text x="132" y="206" text-anchor="middle" font-size="13.2" font-weight="700">without relativity</text><path d="M132 171.3L132 50.8" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-linejoin="round"/><path d="M132 46L134.5 52L129.5 52Z" fill="var(--muted)"/><path d="M132 176.1L129.5 170.1L134.5 170.1Z" fill="var(--muted)"/><path d="M274 103.8L354 103.8" fill="none" stroke="var(--move)" stroke-width="3.2" stroke-linejoin="round"/><text x="364" y="108.8" fill="var(--move)" font-size="13.4">6s  −5.9</text><path d="M274 132.3L354 132.3" fill="none" stroke="var(--arrow)" stroke-width="3.2" stroke-linejoin="round"/><text x="364" y="137.3" fill="var(--arrow)" font-size="13.4">5d  −6.6</text><text x="314" y="206" text-anchor="middle" font-size="13.2" font-weight="700">with relativity</text><path d="M314 124.5L314 111.6" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-linejoin="round"/><path d="M314 106.8L316.5 112.8L311.5 112.8Z" fill="var(--muted)"/><path d="M314 129.3L311.5 123.3L316.5 123.3Z" fill="var(--muted)"/><path d="M172 43L274 103.8" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M172 179.1L274 132.3" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><text x="14" y="14" fill="var(--muted)" font-size="13">orbital energy (eV)</text></svg>

speed :: \(Z/137\) of the speed of light
s and p :: contract, go down; d and f: expand, go up
in practice :: def2 basis sets from Rb on contain it in the core potential
spin–orbit :: heavy atoms with open shells, spectra, NMR next to I

## [practice] Check yourself | try first, then open the answer
? How fast is a 1s electron of platinum (\(Z=78\)) compared with light? By which factor does its mass increase?
: \(78/137=0.57\). The factor is \(1/\sqrt{1-0.57^2}=1.22\).
? Silver and gold have atoms of nearly the same size, although gold has 32 electrons more. Why?
: The filled 4f shell shields the nucleus poorly (lanthanide contraction), and relativity contracts the 6s orbital. Each accounts for a part.
? Your complex contains iodide as a leaving group. Which basis set do you choose, and what is special about it?
: def2-TZVP or def2-TZVPP. For iodine it contains a core potential for 28 electrons with the scalar relativistic effects. Do not mix it with an all-electron basis set for another heavy atom.
