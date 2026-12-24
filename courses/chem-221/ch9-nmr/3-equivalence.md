# Which protons are the same? | Solomons 9.2B, 9.5 · Counting signals and comparing areas

## The replacement test | Solomons 9.5A–B
The number of signals equals the number of *different* protons. Often you see at once that two protons are the same: the three H of a spinning {CH3} group, or the two halves of a symmetric molecule. When you are not sure, there is a test that always works. Replace one of the two H by another atom, for example Cl. Go back, and replace the other one instead. Then compare the two products.

!draw CCC{Propane: test the CH_2} ->{either H / to Cl} CC(Cl)C{The same compound}
!draw CCCC{Butane: test one CH_2} ->{one H, or / the other} CC[C@H](C)Cl + CC[C@@H](C)Cl{Enantiomers}
!draw CC[C@H](C)Cl{2-Chlorobutane: its CH_2} ->{one H, or / the other} C[C@H](Cl)[C@H](Cl)C{Meso} + C[C@H](Cl)[C@@H](Cl)C{Chiral: diastereomers}

!copy
| The two products are | The two protons are | You see |
|---|---|---|
| The same compound | Homotopic | One signal |
| Enantiomers | Enantiotopic | One signal |
| Diastereomers | Diastereotopic | Two signals |
| Constitutional isomers | Heterotopic | Two signals |

Why does it work? Enantiomers have the same properties in every ordinary surrounding, and so do the places that lead to them. Diastereomers are different compounds with different properties. So the two places are different too, and protons in different places have different shifts.

## "But the bond can rotate!" | Solomons 9.5B
Two hydrogens on one carbon, and yet two signals: this is hard to believe at first. Surely rotation makes them the same, as in a {CH3} group? Look along the C2–C3 bond of 2-chlorobutane, with H_a and H_b in front:

!draw newman front=CH3,H_a*,H_b back=Cl,CH3,H turn=60 // I
!draw newman front=CH3,H_a*,H_b back=Cl,CH3,H turn=180 // II
!draw newman front=CH3,H_a*,H_b back=Cl,CH3,H turn=300 // III

In I, H_a sits between Cl and {CH3}. In II, it is H_b that sits between Cl and {CH3}. But now look at the front {CH3}. In I it is next to H and Cl, in II next to {CH3} and H. So the surroundings of H_a in I are *not* the surroundings of H_b in II. No rotation ever puts H_b into exactly the place that H_a had. Averaging does not help either, because the three conformers have different energies and are not equally populated.

In a {CH3} group, by contrast, a turn by 120° puts each H exactly where another one was.

## Shortcuts | What to look for
- **The H of one {CH3}** are always the same.
- **A mirror plane or a rotation of the molecule** that swaps two protons makes them one signal.
- **A chiral center anywhere in the molecule** makes every {CH2} group diastereotopic. The difference may be too small to see if the center is far away.
- **The two {CH3} of an isopropyl group** also become different next to a chiral center. 3-Methyl-2-butanol shows two {CH3} doublets there, not one.
- **={CH2} at the end of a double bond:** one H is *cis* to a group and the other *trans*. They are diastereotopic if the other carbon carries two different groups.
- **Rings:** the two H of a ring {CH2} point to different faces. If the faces differ, so do the H.

### Worked example: *Cis* and *trans* told apart by counting
How many proton signals do the two 1,2-dichlorocyclopropanes give?

!draw Cl[C@H]1C[C@H]1Cl{Cis} + Cl[C@H]1C[C@@H]1Cl{Trans}

In the *cis* isomer both Cl are on the same face. One H of the {CH2} is on the side of the chlorines, the other on the empty side, so they are diastereotopic. With the two equal CHCl protons this makes **three signals**.

The *trans* isomer has one Cl on each face. Turn it by 180° around the axis through the {CH2}, and the two H change places. They are homotopic, so there are only **two signals**. The spectrum decides between the isomers without any reference sample.

## Areas count hydrogens | Solomons 9.2B
The area of a signal is proportional to the number of protons in it. The instrument prints it as a number or as a step above the signal. The numbers are only a *ratio*. Divide by the smallest and look for whole numbers, then use the molecular formula to get the real counts.

### Worked example: Two singlets
A compound {C6H12O2} shows two singlets with areas 1.0 and 3.0. The small one is at 3.7 ppm. What is it?

Twelve hydrogens in the ratio 1 : 3 are 3 and 9. Nine equal hydrogens are a *tert*-butyl group, and three are a {CH3}. The formula has one degree of unsaturation and two oxygens: an ester. Two esters fit:

!draw COC(=O)C(C)(C)C{Methyl pivalate} + CC(=O)OC(C)(C)C{tert-Butyl acetate}

A {CH3} on oxygen lies near 3.7, a {CH3} on C=O near 2.0. So it is **methyl pivalate**. The areas alone could not decide. The shift did.

## Measuring a mixture | Honors
Areas also compare *different* molecules in the same tube, as long as you divide by the number of protons behind each signal. Chemists use this every day to read the ratio of two products from the crude mixture.

Suppose a reduction gives two alcohols. The CHOH proton of one appears at 4.03 with area 0.45, that of the other at 3.52 with area 4.05. Each stands for one H, so the ratio is 0.45 : 4.05 = **10 : 90**. If the first signal had been a {CH3}, you would divide its area by 3 first.

What NMR cannot do is tell two *enantiomers* apart. In {CDCl3} they give the same spectrum, line for line. They differ only in a chiral surrounding, for example in a chiral solvent, or after they have been turned into diastereomers with a chiral reagent. The [next note](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch9-structures.html) shows how.

## Common confusions | Why each one is tempting
- **"Same carbon, same signal."** Not when the two H are diastereotopic. Look for a chiral center, a ring or an unsymmetrical C=C.
- **"Free rotation makes everything equal."** It does for a {CH3}. For a {CH2} next to a chiral center it does not, whatever the speed.
- **Counting groups instead of kinds.** Diethyl ether has four carbon groups, but only two kinds of protons.
- **Reading areas as numbers of H.** They are ratios. 1 : 3 can mean 1 and 3, or 3 and 9.

## [copy] In your notebook
### Same or different? (wide)
!draw CC[C@H](C)Cl{2-Chlorobutane} ->{replace one H / or the other} C[C@H](Cl)[C@H](Cl)C + C[C@H](Cl)[C@@H](Cl)C{Diastereomers: two signals}
Same compound :: Homotopic, one signal
Enantiomers :: Enantiotopic, one signal
Diastereomers :: Diastereotopic, two signals
Where to look :: {CH2} or C{(CH3)2} in a molecule with a chiral center; ring {CH2}; ={CH2}
### Areas
Rule :: Ratio of the numbers of H; divide by the smallest
Mixtures :: Divide each area by its number of H first

## [practice] Check yourself | Try first, then open the answer
? How many proton signals does each compound give? (a) diisopropyl ether (b) 1-bromo-4-*tert*-butylbenzene (c) 2,3-dimethyl-2-butene (d) cyclohexanone
: (a) **2**: twelve equal {CH3} hydrogens and two CH. (b) **3**: the nine H of *tert*-butyl, and two kinds of ring H. (c) **1**. (d) **3**: the {CH2} groups next to C=O, the next ones, and the one opposite. The ring flips fast, so the two H of each {CH2} are averaged.
? Are the two {CH2} hydrogens homotopic, enantiotopic or diastereotopic? (a) in ethanol (b) in {CH2Cl2} (c) in 1,2-dibromopropane
: (a) **Enantiotopic**: replacing one or the other gives mirror images. (b) **Homotopic**: {CHCl3} both times. (c) **Diastereotopic**: C2 is a chiral center, so the products are diastereomers. 1,2-Dibromopropane shows two separate signals for its {CH2}.
? How many signals do you expect for the {CH3} groups of 2-methyl-3-pentanol, and why?
: **Three.** The {CH3} of the ethyl group is one. The two {CH3} groups of the isopropyl part sit next to a chiral center (C3), so they are diastereotopic and count twice.
? *cis*-1,3-Dibromocyclobutane and its *trans* isomer: how many signals for the {CH2} hydrogens in each?
: ***cis*:** each {CH2} has one H on the side of the bromines and one on the other side: **two** signals. ***trans*:** a turn by 180° around the axis through both {CH2} carbons exchanges the faces, so all four are the same: **one** signal.
? A crude product shows a {CH3} singlet at 2.10 with area 6.0 (compound A) and a one-proton signal at 5.40 with area 0.50 (compound B). What is the ratio A : B? | Honors
: Per proton, A has 6.0 ÷ 3 = 2.0 and B has 0.50 ÷ 1 = 0.50. The ratio is **4 : 1**, or 80 : 20.
