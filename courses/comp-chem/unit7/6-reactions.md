# Reaction energies you can trust | let the errors cancel

## Keep the bonds the same | the most useful trick of thermochemistry
An error of a functional belongs to a kind of bond. If a reaction breaks two C–H bonds and makes two C–H bonds, their errors disappear from the difference. If it turns a C=C bond into C–C bonds, they do not. So before you calculate, count the bonds on both sides.

!copy
| Type of reaction | What stays the same | Typical error of a hybrid functional |
|---|---|---|
| atomization, {CH4} -> C + 4 H | nothing | 3 to 10 kcal/mol, grows with the size |
| ordinary reaction | some bonds | 1 to 4 |
| **isodesmic**: same number of each kind of bond | bond types | 0.5 to 2 |
| homodesmotic: also the same neighbors | bonds and their surroundings | below 1 |

### Worked example: How strained is cyclopropane?
The three C–C bonds of cyclopropane are bent. How much energy is stored in the ring? Compare it with an open chain, in a reaction that has equal kinds of bonds on both sides:

!eq cyclopropane + 3 ethane -> 3 propane

Six C–C bonds on the left, six on the right. The number of {CH2} and {CH3} groups is also the same. All that differs is the strain.

| Ring strain (kcal/mol) | PBE0-D4 | Hartree–Fock | Measured |
|---|---|---|---|
| cyclopropane | 27.5 | 24.5 | 27.7 |
| cyclobutane | 26.2 | 24.1 | 26.8 |
| cyclopentane | 6.8 | 5.2 | 6.7 |
| cyclohexane | 0.8 | −0.1 | 0.5 |

(Heats of reaction at 25 °C with the sign turned around. Energies with def2-TZVP, vibrations and heat from PBE0-D4/def2-SVP. For a ring with \(n\) carbon atoms use \(n\) ethane and \(n\) propane. The last column comes from the measured heats of formation of all compounds and is uncertain by about 0.5.)

1. **The electronic energy** of the reaction for cyclopropane is −29.9 kcal/mol with PBE0-D4.
2. **Vibrations and heat** change it by +2.4, so \(\Delta H=-27.5\).
3. **The strain** is what the reaction releases: 27.5 kcal/mol. The measured heats of formation give 27.7.
4. **All four rings** are right to 0.6 kcal/mol, and the famous step from 26 to 7 between the rings with four and five atoms is there.

Even Hartree–Fock, which is wrong by 100 kcal/mol for the bond of {N2}, is within about 3 here. The errors were not removed. They were made equal on both sides.

### 讲解: 让误差自己抵消
泛函的误差是“跟着键走”的。反应前后同类型的键数目相同（**等键反应**，isodesmic），误差就基本抵消。

例子：环丙烷 + 3 乙烷 → 3 丙烷，两边都是 6 根 C–C 键，剩下的能量差就是环张力。连 Hartree–Fock 都能算准。

要算生成焓或键能时，别直接算原子化能，而是设计一个包含已知化合物的等键反应，把实验值“借”过来。

## Use what is known | a heat of formation without atoms
An isodesmic reaction also gives heats of formation. Calculate \(\Delta H\) of a balanced reaction in which every compound but one has a measured value. Then solve for the unknown one. You combine a small calculated difference with accurate measured numbers.

For example, the calculation above gives the reaction enthalpy, and the heats of formation of ethane (−20.0) and propane (−25.0 kcal/mol) are measured. So
\[\Delta_fH(\mathrm{ring})=3(-25.0)-3(-20.0)-\Delta H=-15.0-\Delta H\]
With \(\Delta H=-27.5\) this gives \(+12.5\) kcal/mol. The measured heat of formation of cyclopropane is \(+12.7\).

## Two methods, one energy | the usual recipe
The free energy has a large part, the electronic energy, that needs a good method, and small parts from the vibrations that do not. So use two methods:

!copy \(G=E_{\mathrm{good}}+\big(G_{\mathrm{cheap}}-E_{\mathrm{cheap}}\big)\)

1. Optimize with the cheap method, and calculate the vibrations with it (for example r2SCAN-3c).
2. Take from the output the difference between \(G\) and \(E\). ORCA prints it as `G-E(el)`.
3. Calculate only the electronic energy again, at the same structure, with the good method and a large basis set.
4. Add the two.

All species of a reaction must go through the same steps.

### 讲解: 两套方法各干各的活
结构和振动用便宜的方法（r2SCAN-3c），能量用好的方法（大基组杂化泛函）再算一个单点，然后拼起来：

G = E(好) + [G(便宜) − E(便宜)]

ORCA 输出里的 `G-E(el)` 就是方括号里的那一项。反应中的每个物种必须用完全相同的流程。

## A test against experiment | *cis*- and *trans*-2-butene
Both isomers can be hydrogenated to butane. The reaction releases 28.6 kcal/mol for *cis* and 27.6 for *trans*, so *trans* is more stable by 1.0 kcal/mol. Nothing cancels better than isomers of one compound: the same atoms, the same bonds, the same groups. The lab finds:

!copy
| *cis* − *trans* (kcal/mol) | \(E\) | \(E+\mathrm{ZPE}\) | \(H\) | \(G\) | Measured, \(H\) |
|---|---|---|---|---|---|
| PBE0-D4/def2-TZVP | 0.99 | 1.10 | 1.12 | 0.84 | 1.0 |

The calculation is right to 0.1 kcal/mol, although the same functional has an error of 3 kcal/mol for the bond of {N2}. The accuracy belongs to the reaction and not to the method.

## Common confusions | why each one is tempting
- **“My method has an error of 3 kcal/mol, so a difference of 1 means nothing.”** The average error is for all kinds of reactions. For two isomers it is much smaller. Judge the reaction, not only the method.
- **“A balanced equation is enough.”** Balanced atoms are needed for any energy at all. Balanced bonds make it accurate.
- **“I corrected only the product with the better method, because it was the difficult one.”** Then the difference contains two different methods, and its error is enormous.

## [copy] In your notebook | drawings first, then the why
### Balance the bonds
isodesmic :: equal numbers of each kind of bond on both sides
example :: ring + n ethane -> n propane: only the strain remains
heat of formation :: calculate \(\Delta H\), take the other values from tables
### The recipe
\(G\) :: \(E_{\mathrm{good}}+(G-E)_{\mathrm{cheap}}\)
rule :: same steps for all species

## [practice] Check yourself | try first, then open the answer
? Is this reaction isodesmic? {CH3F} + {CH3F} -> {CH2F2} + {CH4}
: Yes. On the left 6 C–H and 2 C–F bonds, on the right 2 + 4 = 6 C–H and 2 C–F bonds. Its energy (about −13 kcal/mol) measures how much two fluorine atoms on the same carbon stabilize each other.
? Construct a homodesmotic reaction for the strain of cyclobutane.
: Cyclobutane + 4 ethane -> 4 propane. In general a ring with \(n\) {CH2} groups needs \(n\) ethane and gives \(n\) propane.
? Someone reports the energy of a reaction with 20 atoms from atomization energies, with a functional whose average error is 5 kcal/mol for atomization. How large could the error of the reaction energy be?
: If the errors were independent, about \(5\sqrt2\) or more. In practice much of it cancels, but nobody knows how much. A direct calculation of the reaction makes the cancellation explicit, and a balanced one makes it large.
