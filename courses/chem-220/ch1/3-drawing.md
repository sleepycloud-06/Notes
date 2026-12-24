# Drawing molecules and counting isomers | Solomons 1.6–1.7, 4.17 · How chemists actually write

## Bond-line formulas | Solomons 1.7
Drawing every atom soon becomes unreadable, so chemists leave out whatever the reader can fill in. The usual shorthand is the **bond-line formula**, and from here on this note uses almost nothing else.

- Every corner and every end of a line is a carbon.
- Hydrogens on carbon are not drawn. Each carbon has as many as it needs to reach four bonds.
- All other atoms are written out, together with the hydrogens attached to them.

!draw CCCC{Butane} + CCC(C)CO{2-Methyl-1-butanol} + OC1CCCC1{Cyclopentanol} + CC(=O)CC(C)C{4-Methyl-2-pentanone}

You will also see **condensed formulas**, which put everything on one line: {CH3CH2CH(CH3)CH2OH} is the second molecule above. A group in parentheses hangs off the carbon in front of it. A few groups have fixed short forms: {CO2H} is a carboxylic acid, {CO2R} an ester, CHO an aldehyde and CN a nitrile.

### Worked example: What is the formula of 4-methyl-2-pentanone?
Walk along the drawing from the left. A line end: {CH3}. A corner with C=O, so four bonds already: C. A corner: {CH2}. A corner with three lines: CH. Two line ends: two {CH3}.

Carbons: 6. Hydrogens: 3 + 0 + 2 + 1 + 3 + 3 = 12. The formula is **{C6H12O}**.

## Showing the third dimension | Solomons 1.7
A carbon with four single bonds is not flat. Its bonds point to the corners of a tetrahedron. To show this on paper, two bonds are drawn as plain lines in the plane of the page, one as a solid **wedge** coming toward you, and one as a **hashed** line going away.

!draw N[C@@](F)(Cl)Br{show 1} // Two plain bonds, one wedge, one hash
!draw C[C@H](O)F{} // The fourth group, H, is often left out
!cap Keep the two plain lines next to each other, and the wedge and hash next to each other.

If a drawing shows only one wedge or one hash, the missing hydrogen is on the other side. Chapter 5 depends on reading these drawings without hesitation, so it is worth building a few molecules with a model kit.

## Isomers: same atoms, different molecule | Solomons 1.6
**Constitutional isomers** have the same formula but are connected differently. They are different compounds with different properties.

!draw CCO{Ethanol, boils at 78 °C} + COC{Dimethyl ether, boils at −24 °C}
!cap Both are {C2H6O}. One is a liquid you can drink (diluted), the other a gas.

The test is always *which atom is bonded to which*. Bending or turning a chain on paper changes nothing, so do not be fooled by a drawing that looks different. If you are unsure, name both structures. The same name means the same compound.

## Degrees of unsaturation: a clue hidden in the formula | Solomons 4.17
An open chain of n carbons with only single bonds holds the largest possible number of hydrogens, 2n + 2. Making a ring removes two, because the two chain ends join. Making a π bond (the second bond of a double bond) also removes two. So the number of *missing* hydrogen pairs counts the rings and π bonds. This number is the **degree of unsaturation**, DoU. The textbook calls it the index of hydrogen deficiency.

!copy **DoU = (2C + 2 + N − H − X) / 2**

A halogen X takes the place of a hydrogen, so it counts like one. Nitrogen has three bonds and brings room for one extra hydrogen, so it is added. Oxygen and sulfur slip between two atoms without changing the count, so they are ignored. A double bond or a ring counts 1, and a triple bond counts 2.

### Worked example: Draw three isomers of {C3H5NO}
DoU = (6 + 2 + 1 − 5)/2 = 4/2 = **2**. The oxygen does not appear in the sum. So we need one triple bond, or two double bonds, or a ring plus a double bond, or two rings. Spend the two units in different ways:

!draw C=CC(N)=O{Two double bonds} + OCCC#N{One triple bond} + O=C1CCN1{A ring and a double bond}

Check each one: 3 C, 5 H, 1 N, 1 O.

## Common confusions | Why each one is tempting
- **Forgetting the hydrogens in a bond-line drawing.** They are there even though you cannot see them. Many reactions remove one, so practise seeing them.
- **Putting oxygen into the DoU formula.** {C2H6O} has DoU (4 + 2 − 6)/2 = 0. The oxygen changes nothing.
- **Counting a bent chain as a new isomer.** Redraw it straight and compare the connections.

## [copy] In your notebook | What to write down by hand
### Reading bond-line drawings
Corner or end :: A carbon
Hydrogens on C :: 4 minus the bonds you can see
Wedge, hash :: Toward you, away from you
Condensed :: {CO2H} acid, {CO2R} ester, CHO aldehyde, CN nitrile
### DoU
Formula :: (2C + 2 + N − H − X)/2, ignore O and S
Means :: Ring 1, double bond 1, triple bond 2, benzene ring 4
Use :: Work it out first whenever you are given a formula.

## [practice] Check yourself | Try first, then open the answer
? What are the formula and DoU of cyclopentanol, drawn above?
: {C5H10O}. DoU = (10 + 2 − 10)/2 = 1, which is the ring.
? What is the DoU of {C4H7Br}? Draw one open-chain and one cyclic compound with this formula.
: (8 + 2 − 7 − 1)/2 = 1: one double bond or one ring. For example 4-bromo-1-butene and bromocyclobutane.
!draw C=CCCBr + BrC1CCC1
? Draw all constitutional isomers of {C3H8O}.
: DoU is 0, so there are only open chains and single bonds. The oxygen sits at the end of the chain, on the middle carbon, or between two carbons.
!draw CCCO{1-Propanol} + CC(C)O{2-Propanol} + CCOC{Ethyl methyl ether}
? How many constitutional isomers have the formula {C4H8}?
: Five. DoU is 1. With a double bond: 1-butene, 2-butene and 2-methylpropene. With a ring: cyclobutane and methylcyclopropane. (2-Butene comes in two shapes, *cis* and *trans*, but these have the same connections. Chapter 4 names them.)
!draw C=CCC + CC=CC + C=C(C)C + C1CCC1 + CC1CC1
? Show that the DoU of benzene, {C6H6}, agrees with its drawing.
: (12 + 2 − 6)/2 = 4: three double bonds and one ring.
