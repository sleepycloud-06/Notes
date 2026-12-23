# Water as a continuum | the cheapest solvent

## A cavity in a medium | the idea
A liquid contains billions of ways to arrange its molecules around yours. You want the average over all of them. A simple trick gives it at once: replace the solvent by a **continuous medium** that can be polarized, like the material between the plates of a capacitor. Your molecule sits in a cavity of this medium. Its charges polarize the medium, and the polarized medium acts back on the molecule.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="196" viewBox="0 0 446 196" role="img" aria-label="A chloride ion in a cavity of a polarizable medium: positive charge collects on the wall of the cavity" font-size="13.5" fill="var(--ink)"><rect x="20" y="14" width="250" height="168" rx="8" fill="var(--arrow)" fill-opacity="0.16"/><circle cx="145" cy="98" r="56" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.8"/><circle cx="145" cy="98" r="22" fill="var(--move)" fill-opacity="0.8"/><text x="145" y="103" text-anchor="middle" fill="var(--surface)" font-size="14" font-weight="700">Cl<tspan dy="-5" font-size="10.4">−</tspan></text><text x="212" y="103" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="203" y="136.5" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="178.5" y="161" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="145" y="170" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="111.5" y="161" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="87" y="136.5" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="78" y="103" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="87" y="69.5" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="111.5" y="45" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="145" y="36" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="178.5" y="45" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="203" y="69.5" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="290" y="52" font-size="13">medium with <tspan font-style="italic">ε</tspan> = 78:</text><text x="290" y="70" font-size="13">positive charge gathers</text><text x="290" y="88" font-size="13">at the wall and holds</text><text x="290" y="106" font-size="13">the ion in place</text><text x="290" y="142" fill="var(--muted)" font-size="13">radius of the cavity:</text><text x="290" y="160" fill="var(--muted)" font-size="13">2.2 Å</text></svg>

The program calculates this inside the SCF, so the electrons of the molecule adapt as well: it becomes more polar in water. The extra cost is small.

There are many names for variants of the same idea: PCM, C-PCM, COSMO. The model **SMD** adds small terms for making the cavity and for the contact with the solvent. It has parameters for almost 200 solvents, and it is a good standard choice. **COSMO-RS** goes one step further and is often the best for neutral molecules and mixtures.

### 讲解: 连续介质模型
真实溶剂有无数种排列方式，我们要的是平均效果。于是把溶剂换成一块**可极化的连续介质**，分子坐在里面的一个空腔里：分子的电荷使介质极化，介质反过来稳定分子。

常见名字：PCM、CPCM、COSMO、**SMD**（加了空腔和接触项，200 种溶剂都有参数）。计算量几乎不增加，写一个关键词就行。

## Ions live from it | Born's formula
For an ion with the charge \(q\) in a ball with the radius \(R\) the energy can be calculated by hand:

!copy \(\displaystyle\Delta G_{\mathrm{solv}}=-166\,\frac{q^2}{R}\left(1-\frac1\varepsilon\right)\ \mathrm{kcal/mol}\qquad R\ \text{in ångström}\)

Look at the last bracket. For water it is 0.987, for methanol 0.97, for dichloromethane 0.89, and for hexane 0.47. All polar solvents are nearly the same for a free ion. The large step is between nonpolar and polar.

### Worked example: Chloride in water
1. The measured value is −74.5 kcal/mol. Which radius does it correspond to? \(R=166\times0.987/74.5=2.20\) Å. The radius of {Cl-} in crystals is 1.8 Å, and the oxygen atoms of water come to about 3.2 Å. So 2.2 is a sensible number for the edge of the cavity.
2. An ion with two charges and the same radius would have four times as much: −298 kcal/mol.
3. The effect is enormous compared with everything else in chemistry. An error of 5% in the solvation energy of an ion is 4 kcal/mol, more than the error of any good functional.

## How good is it? | from the lab
!copy
| Free energy of solvation in water (kcal/mol) | SMD | Measured | Error |
|---|---|---|---|
| water | −7.3 | −6.3 | −1.0 |
| methanol | −4.1 | −5.1 | +1.0 |
| ammonia | −3.2 | −4.3 | +1.1 |
| methane | +2.1 | +2.0 | +0.1 |
| {NH4+} | −82.3 | −85.2 | +2.9 |
| {Cl-} | −64.8 | −74.5 | +9.7 |
| {OH-} | −92.9 | −104.7 | +11.8 |

For neutral molecules the model is right to about 1 kcal/mol. For the ions the errors are 3, 10 and 12. Averaged over many ions, the authors of SMD found about 4 kcal/mol. Small anions are the worst case. Their charge is concentrated, and the nearest water molecules hold them with real hydrogen bonds, which a continuum does not contain. The next section shows what to do.

## A reaction changes its face | S_N2 in water
In the gas phase the reaction {Cl-} + {CH3Cl} has a barrier of only about 3 kcal/mol above the separated molecules ([Unit 8](https://sleepycloud-06.github.io/Notes/courses/comp-chem/unit8-reactions.html#s4)). In water it is 26.6 kcal/mol in free energy, and the reaction is slower by a factor of about \(10^{14}\). The continuum model explains why.

The lab calculates it with PBE0-D4 and SMD, relative to the separated molecules:

!copy
| kcal/mol | Complex | Transition state |
|---|---|---|
| gas phase | −10.9 | 0.2 |
| water | −0.3 | 17.1 |

The solvation energies tell why. They are −64.8 kcal/mol for the free chloride ion, −55.0 for the complex, and only −48.8 for the transition state.

The charge of the free chloride ion is concentrated on one atom, and water holds it tightly. In the transition state the same charge is spread over two chlorine atoms, and water holds it less. So water lowers the energy of the start more than that of the pass, and the barrier grows by 17 kcal/mol. Experiment and accurate theory together give 19 (7 in the gas phase and 26.6 in water, both as free energies for 1 mol/L). The complex, which was 11 kcal/mol deep, has disappeared.

!copy A solvent slows down a reaction that spreads charge, and speeds up a reaction that creates or concentrates it.

## Common confusions | why each one is tempting
- **“The continuum contains hydrogen bonds.”** It contains only their average electrostatic effect. A hydrogen bond with a direction, to one special atom, is not in it.
- **“\(\varepsilon\) of the solvent is all that matters.”** Methanol and nitromethane have nearly the same \(\varepsilon\), but only methanol gives hydrogen bonds to anions. SMD knows a little about this, a simple PCM nothing.
- **“I calculate everything in the gas phase and compare with the experiment in water, since the errors cancel.”** For a neutral reaction without a change of polarity often yes. As soon as an ion appears, no.

## [copy] In your notebook | drawings first, then the why
### The cavity
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="196" viewBox="0 0 446 196" role="img" aria-label="A chloride ion in a cavity of a polarizable medium: positive charge collects on the wall of the cavity" font-size="13.5" fill="var(--ink)"><rect x="20" y="14" width="250" height="168" rx="8" fill="var(--arrow)" fill-opacity="0.16"/><circle cx="145" cy="98" r="56" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.8"/><circle cx="145" cy="98" r="22" fill="var(--move)" fill-opacity="0.8"/><text x="145" y="103" text-anchor="middle" fill="var(--surface)" font-size="14" font-weight="700">Cl<tspan dy="-5" font-size="10.4">−</tspan></text><text x="212" y="103" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="203" y="136.5" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="178.5" y="161" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="145" y="170" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="111.5" y="161" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="87" y="136.5" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="78" y="103" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="87" y="69.5" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="111.5" y="45" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="145" y="36" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="178.5" y="45" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="203" y="69.5" text-anchor="middle" fill="var(--kaki)" font-size="17" font-weight="700">+</text><text x="290" y="52" font-size="13">medium with <tspan font-style="italic">ε</tspan> = 78:</text><text x="290" y="70" font-size="13">positive charge gathers</text><text x="290" y="88" font-size="13">at the wall and holds</text><text x="290" y="106" font-size="13">the ion in place</text><text x="290" y="142" fill="var(--muted)" font-size="13">radius of the cavity:</text><text x="290" y="160" fill="var(--muted)" font-size="13">2.2 Å</text></svg>

idea :: molecule polarizes the medium, the medium stabilizes the molecule
Born :: \(-166\,\frac{q^2}{R}(1-\frac1\varepsilon)\) kcal/mol
errors with SMD :: neutral about 1, ions about 4 on average, small anions 10 kcal/mol
### S_N2
gas :: barrier about 3 kcal/mol in energy; water: 26.6 in free energy
why :: concentrated charge is held more tightly than spread charge

## [practice] Check yourself | try first, then open the answer
? How large is the solvation free energy of a doubly charged ion with \(R=1.8\) Å in water? And in hexane (\(\varepsilon=1.9\))?
: Water: \(-166\times4/1.8\times0.987=-364\) kcal/mol. Hexane: \(-166\times4/1.8\times0.474=-175\). Even hexane polarizes, but the difference of 190 kcal/mol explains why salts do not dissolve in it.
? The Menshutkin reaction, {NH3} + {CH3Cl} -> {CH3NH3+} + {Cl-}, does not run in the gas phase but in polar solvents. Explain.
: It creates two ions from neutral molecules. In the gas phase this costs more than 100 kcal/mol. In a polar solvent the solvation of both ions pays for it. The transition state already has separated charges, so the barrier falls, too.
? You calculate a neutral Diels–Alder reaction in toluene. How important is the solvent model?
: The electrostatic effect is small, about 1 kcal/mol or less. The gas-phase value is a good first answer. Conformers and entropy matter more.
