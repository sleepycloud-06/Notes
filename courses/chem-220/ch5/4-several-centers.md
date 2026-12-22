# More than one chiral center | Solomons 5.12 · diastereomers and meso compounds

## Counting the possibilities | Solomons 5.12
Each chiral center can be R or S. With two centers there are four combinations: R,R, S,S, R,S and S,R. In general, n centers allow at most **2^n** stereoisomers. For 2,3-dichloropentane all four exist:

!draw C[C@H](Cl)[C@@H](Cl)CC{1: (2S,3S)} + C[C@@H](Cl)[C@H](Cl)CC{2: (2R,3R)}
!draw C[C@H](Cl)[C@H](Cl)CC{3: (2S,3R)} + C[C@@H](Cl)[C@@H](Cl)CC{4: (2R,3S)}

Compounds 1 and 2 are mirror images: *every* center is reversed. They are enantiomers. So are 3 and 4. But what about 1 and 3? Only one of their two centers differs. They are stereoisomers and not mirror images, so they are **diastereomers**.

!copy **All centers reversed: enantiomers. Some reversed, some not: diastereomers. None reversed: the same compound.**

Diastereomers are not twins. The distances between their atoms differ, so they have different melting points, boiling points and solubilities, and they can be separated by ordinary methods. *cis* and *trans* isomers are diastereomers as well.

## Meso compounds: chiral centers, but not chiral | Solomons 5.12
Now try 2,3-dibromobutane, where both ends of the chain are alike. You expect four stereoisomers but find only three:

!draw C[C@H](Br)[C@@H](Br)C{(2S,3S); tag 1:S,3:S} + C[C@@H](Br)[C@H](Br)C{(2R,3R); tag 1:R,3:R} + C[C@H](Br)[C@H](Br)C{(2S,3R): meso; tag 1:S,3:R}

The first two are enantiomers. The third one has a surprise. Turn it so that the two bromines are on the same side, and a mirror plane runs through the middle: the left half reflects the right half. The molecule is identical to its own mirror image, so it is *achiral*, although it has two chiral centers. This is a **meso** compound.

Two signs give a meso compound away: the two centers carry the same set of four groups, and one is R while the other is S. A meso compound does not rotate light. One half cancels what the other half does.

### Worked example: How are these two related?
!draw C[C@H](Cl)[C@@H](O)C{A; tag 1:S,3:S} + C[C@@H](Cl)[C@@H](O)C{B; tag 1:R,3:S}
Do not try to turn them in your head. Go through three questions instead.

1. **Same formula and same connections?** Both are 3-chloro-2-butanol. Yes, so they are the same compound or stereoisomers.
2. **What are the labels?** In A both centers are S. In B the carbon with Cl is R and the carbon with OH is S.
3. **How many differ?** One of two. So they are **diastereomers**.

This method works for any pair of drawings, however twisted they are.

## Common confusions | why each one is tempting
- **"Two chiral centers, so it is chiral."** Check for a mirror plane. It may be meso.
- **Reversing one center and calling the result the enantiomer.** To get the enantiomer you must reverse *all* of them.
- **"R,S and S,R are always different."** In a molecule with two equal ends they are the same thing, read from the other side.

## [copy] In your notebook | drawings first, then the why
### Three stereoisomers instead of four (wide)
!draw C[C@H](Br)[C@@H](Br)C{(S,S)} + C[C@@H](Br)[C@H](Br)C{(R,R)} + C[C@H](Br)[C@H](Br)C{(S,R) meso}
n centers :: at most 2^n stereoisomers; fewer if there is a meso form
enantiomers :: every label reversed
diastereomers :: some reversed; different properties, can be separated
meso :: chiral centers plus a mirror plane; achiral, no rotation
to compare two drawings :: 1. same connections? 2. assign R and S everywhere. 3. count the differences.

## [practice] Check yourself | try first, then open the answer
? Tartaric acid is {HO2C–CH(OH)–CH(OH)–CO2H}. How many stereoisomers does it have?
: Two chiral centers with the same four groups, so there is a meso form: three stereoisomers. (R,R) and (S,S) are enantiomers, and (R,S) is meso. Louis Pasteur discovered molecular chirality with salts of this acid in 1848, by sorting crystals under a microscope.
!draw OC(=O)[C@H](O)[C@@H](O)C(=O)O{natural tartaric acid; tag 3:R,5:R}
? How many stereoisomers does 2-bromo-3-chlorobutane have?
: Four. There are two centers, but they carry different groups (one has Br, the other Cl), so there is no meso form.
? A compound has the configuration (2R,3S,4R). What is its enantiomer? Give one of its diastereomers.
: The enantiomer is (2S,3R,4S). A diastereomer is, for example, (2R,3R,4R), or any other combination in which not all three have changed.
? Which of these mixtures could you separate by careful distillation: (R)- and (S)-2-butanol, or *meso*- and (R,R)-2,3-dibromobutane?
: Only the second. They are diastereomers and boil at different temperatures. The first pair are enantiomers.
