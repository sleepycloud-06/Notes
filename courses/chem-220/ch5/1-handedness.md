# Left and right | Solomons 5.1–5.6 · What makes a molecule handed

## Hands, screws and molecules | Solomons 5.1–5.3
Hold your hands in front of you, palms facing each other. Each is the mirror image of the other. Now try to put one exactly on top of the other, both palms down. The thumbs point in opposite directions. Your hands are the same in every measurement, and yet they are not the same.

An object that differs from its mirror image is **chiral** (from the Greek word for hand). Shoes, screws and spiral staircases are chiral. An object that is identical to its mirror image is **achiral**: a cup, a ball, a plain sock.

Molecules can be chiral too. Take 2-butanol. Its C2 is bonded to four different things: OH, H, {CH3} and {CH2CH3}. There are exactly two ways to arrange four different things around a tetrahedron, and they are mirror images:

!draw CC[C@@](C)([H])O{One 2-butanol; show 2} + CC[C@](C)([H])O{Its mirror image; show 2}
!cap Turn the right one however you like: you can never make all four groups match the left one.

Two molecules that are mirror images but not identical are called **enantiomers**.

## The family tree of isomers | Solomons 5.2
It helps to place this in the bigger picture. **Isomers** are different compounds with the same formula. There are two branches:

- **Constitutional isomers:** the atoms are connected in a different order. Example: butane and 2-methylpropane.
- **Stereoisomers:** the atoms are connected in the same order but arranged differently in space. These divide again:
  - **Enantiomers** are mirror images of each other.
  - **Diastereomers** are all the others. *cis*- and *trans*-2-butene belong here.

## Finding chiral centers | Solomons 5.4
A carbon with four different groups is a **chiral center** (also called a stereogenic center). To find them, go through the molecule and cross out every carbon that *cannot* be one:

1. Cross out all {CH3} and {CH2} groups. They carry identical hydrogens.
2. Cross out all sp^2 and sp carbons. They do not have four groups.
3. Look at what is left, and compare the four groups *as whole pieces*, not just the first atom.

!draw CC(C)O{No: two CH_3 groups} + CCC(C)O{tag 2:*} + CC1CCCCC1{No: both ways around the ring are the same} + O=C1CCCC(C)C1{tag 5:*}
!cap The asterisk marks the chiral center.

Rings need a careful look. Start at the carbon and walk around the ring in both directions. If you meet the same things in the same order, the two ring paths count as identical groups. In methylcyclohexane they do. In 3-methylcyclohexanone one path reaches the C=O sooner than the other, so they differ.

Nitrogen with a lone pair is *not* counted, even with three different groups. It turns itself inside out, like an umbrella in the wind, many times per second, and the two forms cannot be separated.

## A quick test: the mirror plane | Solomons 5.6
If you can cut a molecule into two halves that mirror each other, it is achiral. This **plane of symmetry** is often easier to see than the chiral centers themselves. A molecule with *one* chiral center never has such a plane, so it is always chiral. With two or more centers it can have one, as section 4 shows.

## Why it matters | Solomons 5.5
Your body is built from chiral pieces, all of one hand. A glove fits only one hand, and in the same way a chiral receptor fits only one enantiomer well. Carvone is a harmless example. One enantiomer smells of spearmint, the other of caraway, the spice in rye bread:

!draw CC(=C)[C@@H]1CC=C(C)C(=O)C1{Spearmint} + CC(=C)[C@H]1CC=C(C)C(=O)C1{Caraway}

With medicines the difference can be serious. Often one enantiomer does the work, while the other does nothing or something unwanted.

## Common confusions | Why each one is tempting
- **"Enantiomers are the same molecule seen from behind."** If turning the drawing makes them match, they were never enantiomers. Enantiomers do not match in any orientation.
- **Comparing only the first atoms.** C2 of 2-butanol has two carbons attached, {CH3} and {CH2CH3}. They are different groups.
- **"A chiral molecule needs a chiral center."** Nearly always true in this course, but not quite. See the last card of section 5.

## [copy] In your notebook | Drawings first, then the why
### Enantiomers
!draw CC[C@@](C)([H])O{show 2} + CC[C@](C)([H])O{Mirror image; show 2}
Chiral :: Not identical to its mirror image
Enantiomers :: A pair of such mirror images
Chiral center :: A carbon with four different groups
Never :: {CH3}, {CH2}, sp^2, sp, N with a lone pair
### Tree
Constitutional isomers :: Connected differently
Stereoisomers :: Same connections, different in space
– enantiomers :: Mirror images
– diastereomers :: Not mirror images

## [practice] Check yourself | Try first, then open the answer
? How many chiral centers does each have: 3-methylpentane, 3-methylhexane, 1-bromo-1-chloroethane?
: 3-Methylpentane: none, because C3 has two ethyl groups. 3-Methylhexane: one, because C3 has H, {CH3}, ethyl and propyl. 1-Bromo-1-chloroethane: one, because C1 has H, {CH3}, Br and Cl.
? Find the chiral centers in menthol.
!draw CC1CCC(C(C)C)C(O)C1
: Three: the ring carbons that carry the {CH3}, the isopropyl group and the OH. The CH of the isopropyl group has two {CH3} groups, so it is not one.
!draw CC1CCC(C(C)C)C(O)C1{tag 1:*,4:*,8:*}
? Is a hammer chiral? A car? A pair of scissors?
: A plain hammer has a mirror plane, so it is achiral. A car is chiral because the steering wheel is on one side. Scissors are chiral: left-handed people know this well.
