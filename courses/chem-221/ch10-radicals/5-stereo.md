# Radicals and chiral centers | Solomons 10.6–10.7 · What happens to the configuration

## A new chiral center | Solomons 10.7
Butane with bromine and light gives 2-bromobutane. C2 has become a chiral center. Its radical is flat, or turns inside out so fast that it makes no difference, and {Br2} can come from above or from below. Both ways are mirror images and equally easy:

!draw CC[CH]C ->{Br_2} CC[C@H](C)Br + CC[C@@H](C)Br{50 : 50}

The result is a **racemate**, as with a carbocation. The rule from Chem 220 holds without change: achiral starting materials give achiral or racemic products.

## An existing center far from the action | Solomons 10.7A
Now start with a compound that is chiral and enantiomerically pure. If the radical forms at *another* carbon, no bond to the old center breaks. The old center keeps its configuration.

The new center can still have either configuration. But now the two products are **diastereomers**, not mirror images. The two faces of the radical are different, because the old center sits next to them. So the two products form in *unequal* amounts, and they have different properties.

## When the old center becomes the radical | Honors
If the radical forms *at* the chiral center, the information is lost. The radical has no memory of where the H was. The product is racemic, even if the starting material was pure.

### Worked example: All monochlorination products
(*S*)-1-Chloro-2-methylbutane reacts with {Cl2} and light. Draw all products with one more Cl. How many fractions would a careful distillation give, and which of them turn polarized light?

!draw CC[C@H](C)CCl{(S)-1-Chloro-2-methylbutane; tag 0:C4,1:C3,3:Me,4:C1}

Go from carbon to carbon.

**At C1:** {CH2Cl} becomes {CHCl2}. The center is untouched. One compound, **active**.
!draw CC[C@H](C)C(Cl)Cl

**At C2:** the center itself becomes a radical. **Racemic**, one fraction, not active.
!draw CC[C@](C)(Cl)CCl + CC[C@@](C)(Cl)CCl{Racemate}

**At the {CH3} on C2:** now two of the four groups are the same, {CH2Cl}. The center is gone. **Achiral.**
!draw CCC(CCl)CCl

**At C3:** a second chiral center. **Two diastereomers**, both active, in unequal amounts.
!draw C[C@H](Cl)[C@H](C)CCl + C[C@@H](Cl)[C@H](C)CCl{Diastereomers}

**At C4:** the center is untouched. One compound, **active**.
!draw ClCC[C@H](C)CCl

Together: five constitutional isomers and seven stereoisomers. A distillation gives **six fractions**, because the two enantiomers of the C2 product stay together and the two diastereomers of the C3 product separate. **Four** of the six are active.

## Which face? Rings give clear answers | Honors
In a ring the two faces of a radical can differ a lot. {Br2} comes from the side with more room. A radical next to a bulky group is therefore attacked mostly *trans* to it. For example, the bromination of *tert*-butylcyclohexane derivatives or the closing step of the reactions in section 8 follows this rule. The size of the preference depends on temperature, as usual: the colder, the cleaner.

## Common confusions | Why each one is tempting
- **"Radical means racemic."** Only the carbon that was the radical loses its configuration. All other centers keep theirs.
- **"The two new products are always 50 : 50."** Enantiomers are. Diastereomers are not.
- **Counting enantiomers as separate fractions.** They boil at the same temperature. Diastereomers do not.
- **Renaming by habit.** The letters *R* and *S* may change although nothing moved, because the ranks have changed. Assign them again.

## [copy] In your notebook
### Radical at a chiral center (wide)
!draw CC[C@H](C)CCl ->{Cl_2, light | at C2} CC[C@](C)(Cl)CCl + CC[C@@](C)(Cl)CCl{Racemic}
Flat radical :: Attacked from both faces
From an achiral compound :: 50 : 50, racemate
Next to another center :: Two diastereomers, unequal
At the center itself :: Configuration lost
Other centers :: Untouched

## [practice] Check yourself | Try first, then open the answer
? Pentane is monobrominated at C2. Is the product optically active? Would it be if you used a pure enantiomer of 3-methylhexane, reacting at C3?
: No, it is a **racemate**. With 3-methylhexane at C3 (tertiary) the chiral center itself becomes the radical, so the product is racemic as well.
? (*R*)-2-Bromobutane is brominated at C3. How many stereoisomers form, and are they optically active?
: Two **diastereomers** with C2 as before: (2*R*,3*R*)- and *meso*-2,3-dibromobutane (*R*,*S*). The first is active, the *meso* compound is not. They do not form in equal amounts.
!draw C[C@@H](Br)[C@@H](Br)C{Meso (R,S)} + C[C@@H](Br)[C@H](Br)C{(R,R): chiral}
? How many fractions does the monochlorination of 2-methylbutane give, if you can separate everything except enantiomers?
: Constitutional isomers: at C1 (two equal {CH3}), C2, C3 and C4: **four fractions**. The C1 and the C3 product are racemates, the other two are achiral.
? A chemist chlorinates an enantiomerically pure compound at its only chiral center and finds that the product still has 5% ee. Suggest a reason. | Honors
: The radical turns inside out very fast, but {Cl2} is also fast. If a {Cl2} molecule is already waiting in the same solvent cage, a small part is trapped before the configuration is lost. The effect grows with the concentration of {Cl2}.
