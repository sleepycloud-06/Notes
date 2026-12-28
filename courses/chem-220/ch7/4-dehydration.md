# From alcohols to alkenes, and cations that rearrange | Solomons 7.10–7.11 · Dehydration

## Losing water | Solomons 7.10
Heat an alcohol with a strong acid, and it loses water. This **dehydration** is the most direct way from an alcohol to an alkene.

!draw OC1CCCCC1 ->{H3PO4 | heat} C1=CCCCC1 + O

The class of the alcohol decides how hard you must push:

| Alcohol | Typical conditions |
|---|---|
| 1° (ethanol) | Concentrated {H2SO4}, 180 °C |
| 2° (cyclohexanol) | 85% {H3PO4}, 165–170 °C |
| 3° (*tert*-butyl alcohol) | 20% {H2SO4}, 85 °C |

This is the order of carbocation stability, and that is no coincidence.

## The mechanism: an old friend | Solomons 7.10
You know the first two steps from Chapter 3. **Protonate** the OH, so that it can leave as water:

!draw CC(C)(C)O{lp 4:2} + [H][OH2+]{lp 1:1} ->{fast} CC(C)(C)[OH2+]{lp 4:1} + O{lp 0:2} | 0:4>1:0 1:0-1>1:1

**Water leaves** (slow), and **a base takes a β-proton** (fast). It is E1 with water as the leaving group:

!draw CC(C)(C)[OH2+]{lp 4:1} ->{slow} C[C+](C)C + O{lp 0:2} | 0:1-4>0:4
!draw O{lp 0:2} + [H]C[C+](C)C{flip x} ->{fast} [OH3+]{lp 0:1} + C=C(C)C | 0:0>1:0 1:0-1>1:1-2

The acid comes back at the end, so it is a **catalyst**. The base in the last step is water or the alcohol. There is no hydroxide in an acidic solution.

Every step can also run backwards. Read from right to left, this is the addition of water to an alkene (Chapter 8). To push the reaction toward the alkene, use hot concentrated acid and distill the alkene off. To push it back, use dilute acid with plenty of water.

Primary alcohols do the same in one step, without a free cation, because a primary cation would be too unstable.

## When the skeleton changes | Solomons 7.11
Dehydrate 3,3-dimethyl-2-butanol, and the product has a different carbon skeleton:

!draw CC(C)(C)C(C)O ->{H3PO4 | heat} CC(C)=C(C)C{Main product} + C=C(C)C(C)C{Some of this}

A {CH3} group has moved. Here is how. Water leaves and creates a *secondary* cation. Right next to it is a carbon with three {CH3} groups. One of them slides over, taking its bonding pair along. Now the positive charge is on the carbon it left behind, and that carbon is *tertiary*:

!draw CC(C)(C)[CH+]C{2°} ->{1,2-methyl shift} C[C+](C)C(C)C{3°; flip x} | 0:1-0>0:4

This is a **1,2-shift**. The numbers mean "from one atom to the next one". A hydrogen can do the same, together with its two electrons. It is then called a **hydride shift**:

!draw [H]C(C)(C)[CH+]C{2°} ->{1,2-hydride shift} C[C+](C)CC{3°; flip x} | 0:0-1>0:4

And a ring bond can shift, which makes the ring larger:

!draw CC1(CCC1)[CH+]C{2°, on a four-membered ring} ->{1,2-alkyl shift} CC1CCC[C+]1C{3°, five-membered ring}

**When does a shift happen?** When it leads downhill. There are two reasons, and one is enough:

1. The new cation is more stable (2° to 3°, or next to a benzene ring or an oxygen).
2. Ring strain is released (a four-membered ring becomes a five-membered one).

**What moves?** Usually a hydrogen, if there is one. Otherwise a carbon group: a methyl, a larger group or a bond of the ring. It always comes from the carbon *directly next to* the cation.

**Where can it happen?** Wherever a free carbocation exists: in S_N1, E1, dehydration and some additions of Chapter 8. Never in S_N2 or E2.

### Worked example: Which alkene does 3-methyl-2-butanol give?
!draw CC(C)C(C)O
**Cation.** Loss of water gives a secondary cation on C2.

**Shift?** C3 next door has a hydrogen. If that moves, the charge sits on C3, which has three carbon groups: tertiary. Yes.

**Lose a proton.** From the tertiary cation the most substituted alkene is 2-methyl-2-butene, and it is the main product.

!draw CC(C)=CC

## Common confusions | Why each one is tempting
- **Moving the plus sign and forgetting the group.** The charge moves *because* a group with its pair moved the other way. Count carbons before and after.
- **Shifting over two carbons.** Only direct neighbors move.
- **Shifting to a worse cation.** Check the class before and after.
- **Letting {HO−} take the proton.** In acid the base is water.

## [copy] In your notebook | Drawings first, then the why
### 1,2-Shifts (wide)
!draw [H]C(C)(C)[CH+]C{2°} ->{hydride shift} C[C+](C)CC{3°; flip x} | 0:0-1>0:4
!draw CC(C)(C)[CH+]C{2°} ->{methyl shift} C[C+](C)C(C)C{3°; flip x} | 0:1-0>0:4
Arrow :: From the bond that moves to the positive carbon
Why :: A more stable cation, or less ring strain
What :: Usually H, if there is one; otherwise a carbon group ({CH3}, a ring bond). From the next carbon only
### Dehydration
Ease :: 3° > 2° > 1°
Steps :: Protonate, lose water (slow), maybe shift, lose {H+}
Product :: The most substituted alkene
Reversible :: Dilute acid adds water back

## [practice] Check yourself | Try first, then open the answer
? Put in order of how easily they lose water: 1-butanol, 2-butanol, 2-methyl-2-butanol.
: 2-Methyl-2-butanol (3°) > 2-butanol (2°) > 1-butanol (1°).
? Does this cation rearrange? If so, how?
!draw CC(C)C[CH+]C
: C3, the neighbor, is a {CH2}. If one of its hydrogens moved, the charge would sit on C3, which is again secondary. That is no gain. (A second hydride shift from C4 would then reach a tertiary carbon, so in practice some of it does get there step by step.)
? 2,2-Dimethylcyclohexanol is heated with acid. The main product is 1,2-dimethylcyclohexene. Explain.
!draw CC1(C)CCCCC1O ->{H2SO4 | heat} CC1=C(C)CCCC1
: Loss of water gives a secondary cation. A {CH3} from the neighboring carbon moves over and makes the charge tertiary. Losing the hydrogen on the carbon that now carries the moved {CH3} gives the tetrasubstituted alkene.
!draw CC1(C)CCCC[CH+]1{2°} ->{methyl shift} CC1CCCC[C+]1C{3°} | 0:1-0>0:7
? Why does a cyclobutylmethyl-type cation expand its ring so readily, even if the new cation is not more substituted?
: The four-membered ring carries about 26 kcal/mol of strain and the five-membered ring only about 6. Relief of strain is reason enough.
