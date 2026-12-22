# Lewis structures and formal charge | Solomons 1.4–1.5 · the accounting behind every mechanism

## A method that always works | Solomons 1.4
A **Lewis structure** shows every atom, every bond and every lone pair. For small molecules you can often write one from memory, using the table in section 1. When that fails, this method never does.

1. **Count the valence electrons.** Add one for each negative charge and take one away for each positive charge.
2. **Build the skeleton with single bonds.** Hydrogen and the halogens sit on the outside, because they make one bond. Carbons usually form the frame.
3. **Fill octets with the electrons you have left,** outer atoms first, then the central ones.
4. **If an atom is still short,** turn a lone pair on its neighbor into another bond.
5. **Assign formal charges** and check that they add up to the charge of the whole species.

### Worked example: Nitromethane, {CH3NO2}
**Count.** C 4 + three H 3 + N 5 + two O 12 = 24 electrons.

**Skeleton.** Three C–H bonds, C–N and two N–O bonds use 6 × 2 = 12. Twelve electrons remain.

**Fill.** Six on each oxygen uses all twelve. Both oxygens have octets, but nitrogen has only three bonds, so six electrons.

**Fix.** Move one lone pair from an oxygen down to make N=O. Now nitrogen has four bonds and eight electrons.

!draw [H]C([H])([H])[N+](=O)[O-]{all; lp 5:2,6:3}
!cap The finished structure. Where the + and − come from is the next topic.

## Formal charge is bookkeeping | Solomons 1.5
To find an atom's **formal charge**, pretend that every bond is shared exactly evenly. Give the atom all of its lone-pair electrons and one electron from each bond, then compare the total with the number it brought along as a free atom. One electron too few is +1. One too many is −1.

!copy **formal charge = valence electrons − (dots + lines)**

For the nitromethane above: nitrogen has 5 − (0 dots + 4 lines) = **+1**. The single-bonded oxygen has 6 − (6 + 1) = **−1**. The double-bonded oxygen has 6 − (4 + 2) = **0**. The charges add up to zero, as they must for a neutral molecule.

Formal charge is not the real distribution of charge. In {NH4+} the formula puts +1 on nitrogen, although nitrogen is the most electronegative atom there and most of the positive charge is felt at the hydrogens. What formal charge does tell you, reliably, is how many electrons an atom has given up or taken on. That is exactly what you need to follow a reaction.

## Seeing charges at a glance
You will meet the same few situations hundreds of times. Learn them as pictures, and you will rarely need the formula.

!draw [CH3+]{carbocation} + [CH3-]{carbanion; lp 0:1} + [NH4+]{ammonium} + C[NH-]{amide ion; lp 1:2}
!draw [OH3+]{oxonium; lp 0:1} + C[O-]{alkoxide; lp 1:3} + F[B-](F)(F)F{borate} + [Br-]{bromide; lp 0:4}

!copy
| Atom | Charge +1 | Neutral | Charge −1 |
|---|---|---|---|
| C | 3 bonds, nothing else | 4 bonds | 3 bonds, 1 lone pair |
| N | 4 bonds | 3 bonds, 1 lone pair | 2 bonds, 2 lone pairs |
| O | 3 bonds, 1 lone pair | 2 bonds, 2 lone pairs | 1 bond, 3 lone pairs |
| halogen | 2 bonds, 2 lone pairs | 1 bond, 3 lone pairs | 0 bonds, 4 lone pairs |
| B | does not occur | 3 bonds | 4 bonds |

The table has a rhythm. For N, O and the halogens, one bond more than usual means +1, and one bond fewer means −1. Carbon is the exception with *two* ways to have three bonds: without a lone pair it is positive, with one it is negative. Two more neutral carbons turn up later: a **radical** (three bonds and one single electron) and a **carbene** (two bonds and one lone pair).

## Common confusions | why each one is tempting
- **Two N=O bonds in a nitro group.** It looks tidy and needs no charges, but it gives nitrogen five bonds and ten electrons. The version with charges is the real one.
- **"Four bonds on boron: that must be positive, like nitrogen."** Boron starts with three electrons, not five. A fourth bond gives it one more than its own, so it is −1.
- **"{H3O+} has no lone pair left."** Water has two lone pairs and used one to pick up {H+}. One remains.

## [copy] In your notebook | what to write down by hand
### Lewis structure in five moves
1. Count valence electrons (add for −, subtract for +).
2. Skeleton of single bonds, H and halogens outside.
3. Fill octets, outer atoms first.
4. Still short? A neighbor's lone pair becomes a bond.
5. Formal charges; do they add up?
### Formal charge
formula :: valence electrons − (dots + lines)
N, O, halogens :: one extra bond is +1, one missing bond is −1
C with 3 bonds :: no lone pair is +1, one lone pair is −1
B with 4 bonds :: −1

## [practice] Check yourself | try first, then open the answer
? Draw carbonate, {CO3^2-}, with every lone pair and charge.
: Electrons: 4 + 18 + 2 = 24. Three C–O bonds use 6, and 18 more give each oxygen three lone pairs. Carbon is then two electrons short, so one oxygen shares a lone pair as C=O. That oxygen is neutral, the other two are −1 each, and the total is −2.
!draw [O-]C(=O)[O-]{lp 0:3,2:2,3:3}
? Ozone, {O3}, is a bent chain of three oxygens with one double bond. Find the charges.
: There are 18 electrons. The middle oxygen has three bonds and one lone pair, so 6 − (2 + 3) = +1. The single-bonded end has 6 − (6 + 1) = −1, and the double-bonded end is 0.
!draw [O-][O+]=O{lp 0:3,1:1,2:2}
? An oxygen is drawn with three bonds and one lone pair, but no charge. What is missing?
: A plus sign. Three bonds is one more than oxygen's usual two, so it is +1.
? In dimethyl sulfoxide, {(CH3)2SO}, you can draw S–O with charges or S=O without. Are both allowed?
: Yes. With a single bond, sulfur has three bonds and one lone pair (+1) and oxygen has one bond (−1). With a double bond, sulfur has ten electrons. That would be forbidden for carbon or nitrogen, but sulfur is in the third row and can hold them.
