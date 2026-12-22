# Rings, and chirality without a center | Solomons 5.14, 5.18 · applying it to rings

## Two groups on a ring | Solomons 5.14
Everything from the last section holds for rings, and here the mirror plane is easy to spot. Take 1,2-dimethylcyclopentane. For this question you may draw the ring flat.

!draw C[C@@H]1CCC[C@@H]1C{cis: meso} + C[C@H]1CCC[C@@H]1C{trans} + C[C@@H]1CCC[C@H]1C{trans, its mirror image}

In the *cis* isomer a mirror plane cuts the ring between the two {CH3} groups. It is meso. The *trans* isomer has no such plane. It is chiral and exists as a pair of enantiomers. Altogether there are three stereoisomers.

Cyclohexanes follow the same pattern for positions 1,2 and 1,3. But look at 1,4:

!draw C[C@@H]1CC[C@@H](C)CC1{trans-1,4} + C[C@H]1CC[C@@H](C)CC1{cis-1,4}

A mirror plane runs through C1, C4 and both {CH3} groups. From C1, both ways around the ring are the same, so C1 is not a chiral center at all. Neither *cis* nor *trans* is chiral. They are just diastereomers of each other.

!copy
| Two equal groups on cyclohexane | cis | trans |
|---|---|---|
| 1,2 | meso | two enantiomers |
| 1,3 | meso | two enantiomers |
| 1,4 | achiral, no chiral centers | achiral, no chiral centers |

If the two groups are *different*, the mirror plane of the 1,2 and 1,3 compounds disappears, and *cis* becomes a pair of enantiomers too.

### Worked example: All stereoisomers of 1-bromo-2-chlorocyclohexane
Two chiral centers with different groups, so no meso form and 2^2 = 4 stereoisomers: a pair of *cis* enantiomers and a pair of *trans* enantiomers.

!draw Cl[C@@H]1CCCC[C@@H]1Br{cis} + Cl[C@H]1CCCC[C@@H]1Br{trans}
!cap One of each pair. Turn every wedge into a hash, and every hash into a wedge, to get the other.

## But what about the chairs?
A careful reader may object. *cis*-1,2-Dimethylcyclohexane has one axial and one equatorial {CH3}, and this chair has no mirror plane. That is true. The chair is chiral. But its ring flip gives exactly its mirror image, and this happens a hundred thousand times per second. You could never hold one of them. So for counting stereoisomers, the flat drawing gives the right answer: achiral.

## Chiral without a chiral center | Solomons 5.18, optional
Chirality is a property of the whole shape, and a chiral carbon is only the most common cause. In an **allene**, C=C=C, the groups at the two ends lie in planes at right angles (Chapter 1). If each end carries two different groups, the molecule is handed, like a propeller with two blades:

!draw CC=C=CC{2,3-pentadiene: chiral, although no carbon has four groups}

The same happens when two benzene rings are joined by a single bond and bulky groups keep them from turning.

## Common confusions | why each one is tempting
- **Calling C1 and C4 of a 1,4-disubstituted ring chiral centers.** Walk around the ring both ways: the paths are identical.
- **"*Cis* compounds are meso."** Only if the two groups are the same.

## [copy] In your notebook | drawings first, then the why
### Rings with two equal groups (wide)
!draw C[C@@H]1CCC[C@@H]1C{cis: meso} + C[C@H]1CCC[C@@H]1C{trans} + C[C@@H]1CCC[C@H]1C{and its enantiomer}
1,2 and 1,3 :: *cis* meso, *trans* a pair of enantiomers
1,4 :: no chiral centers; *cis* and *trans* are achiral
different groups :: no meso form; four stereoisomers for 1,2 and 1,3
draw it flat :: ring flips do not change the answer

## [practice] Check yourself | try first, then open the answer
? How many stereoisomers has 1-bromo-3-chlorocyclohexane? And 1-bromo-4-chlorocyclohexane?
: The 1,3 compound has two different chiral centers: four. The 1,4 compound has a mirror plane through C1 and C4 and no chiral centers: two, *cis* and *trans*, both achiral.
? Which dimethylcyclobutanes are chiral?
: Only *trans*-1,2-dimethylcyclobutane. *cis*-1,2 is meso. In the 1,3 compounds, C1 and C3 have identical ring paths, so there are no chiral centers. 1,1-Dimethylcyclobutane has none either.
? A student mixes *cis*- and *trans*-1,2-dimethylcyclopentane, both exactly as they come from an achiral synthesis. Does the mixture rotate light?
: No. The *cis* compound is meso and does not rotate. The *trans* compound comes as a racemate and cancels itself.
