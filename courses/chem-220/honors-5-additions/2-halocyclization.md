# Rings closed by iodine | Builds on Solomons 8.13 · Halocyclization with stereochemistry

## A reaction with a plan
In [Chapter 8](https://sleepycloud-06.github.io/Notes/courses/chem-220/ch8-additions.html#s4) you closed a ring with NBS or iodine: a bromonium or iodonium ion forms, and a group from inside opens it. Now look at what this reaction *guarantees*:

1. The nucleophile attacks from behind: O and I end up ***anti*** (*trans* on a ring).
2. The new ring has **five or six** atoms, whichever closes more easily. Five often wins.
3. The nucleophile can only reach the face on which it stands. So one existing center decides about **two new ones**.

### Worked example: 3-Cyclohexenecarboxylic acid and {I2}
!draw OC(=O)C1CC=CCC1 ->{I2 | NaHCO3} I[C@H]1CC[C@H]2C[C@@H]1OC2=O{Iodolactone, racemic; at 2.08,-1.59,-1.06 .73,-.53,-.79 -.31,-1.18,-.82 -1.26,-.62,-.27 -.91,.02,.72 .16,-.35,1.16 .88,.08,.28 .46,1.15,.14 -.61,1.13,.37 -1.21,1.89,.26}

The base makes the carboxylate. The acid group must stand *axial* to reach the C=C. The iodonium ion on the opposite face is opened by the carboxylate oxygen from behind. Result: the lactone bridges *one* face of the ring, iodine stands on the *other*. From one center to three, and only one diastereomer.

(If iodine adds to the same face as the acid group, nothing can open the ring. The iodonium ion falls apart again and gets another chance. The first step is *reversible*.)

## Why chemists use it
- **To fix stereochemistry.** The lactone is a mold. After it is opened, the new OH stands *cis* to the acid group.
- **To hide a C=C.** Zinc takes iodine and the oxygen off again (an *anti* elimination, [Honors 4](https://sleepycloud-06.github.io/Notes/courses/chem-220/honors-4-substitution.html#s5)), and the unsaturated acid comes back.
- **To purify.** Only one of two acid isomers can close the ring. The other one stays as a salt and is washed away.
- **To go on.** The C–I bond can become C–H ({Bu3SnH}, a radical chain, [Chapter 10](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch10-radicals.html#s8)) or a C=C (base). E. J. Corey’s famous synthesis of prostaglandins (1969) uses an iodolactone in the middle.

The same works with OH (cyclic ethers), with amides (N or O attack) and with phenylselenium in place of iodine.

## Two forces in a halohydrin
In an open bridged ion the nucleophile goes to the *more substituted* carbon (more plus). In a cyclohexene ring a second rule comes in: the opening likes to run through a chair in which the two new groups are **both axial**. When the two rules disagree in a rigid ring, the shape wins. You know this *trans-diaxial* rule from epoxides ([Chapter 11](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch11-alcohols.html#s8)).

## Common confusions | Why each one is tempting
- **I and O *cis*.** The iodonium ion is opened from behind, always.
- **Forgetting the base.** The neutral acid is a weak nucleophile, and HI would open the lactone again.
- **A *trans* bridge across a six-membered ring.** A bridge of one or two atoms between C1 and C3 must be *cis*. Check it on the chair.
- **Iodine at the end that closes the ring.** Oxygen closes the ring, iodine sits next to it.

## [copy] In your notebook
### Iodolactonization (wide)
!draw OC(=O)C1CC=CCC1 ->{I2 | NaHCO3} I[C@H]1CC[C@H]2C[C@@H]1OC2=O{at 2.08,-1.59,-1.06 .73,-.53,-.79 -.31,-1.18,-.82 -1.26,-.62,-.27 -.91,.02,.72 .16,-.35,1.16 .88,.08,.28 .46,1.15,.14 -.61,1.13,.37 -1.21,1.89,.26}
O and I :: *Anti*
The acid group :: Chooses the face
Back again :: Zn

## [practice] Check yourself | Try first, then open the answer
? 4-Pentenoic acid is treated with {I2} and {NaHCO3}. Give the product and its ring size.
: Oxygen attacks the inner carbon: a lactone of **five** atoms with a {CH2I} group. Racemic.
!draw C=CCCC(=O)O ->{I2 | NaHCO3} ICC1CCC(=O)O1
? 5-Hexen-2-ol reacts with NBS. Which ring forms, and why do you get two diastereomers?
: The OH closes a ring of **five** (with a {CH2Br} group). There is already one center (C–{CH3}). The new center can form on either face, since the chain is flexible: *cis* and *trans* products.
!draw CC(O)CCC=C ->{NBS} CC1CCC(CBr)O1
? A mixture contains 3-cyclohexenecarboxylic acid and cyclohexanecarboxylic acid. How do you separate them with iodine?
: Treat it with {I2} and {NaHCO3}. Only the unsaturated acid closes a lactone, which is neutral and goes into ether. The saturated acid stays in the water as its salt. Zinc then turns the iodolactone back into the unsaturated acid.
? The *E* isomer of 4-hexenoic acid, {CH3–CH=CH–CH2CH2–CO2H}, and its *Z* isomer both give a five-membered lactone with a {CH3CHI} group. Are the two products the same? | Honors
: No, they are **diastereomers**. I and O add *anti* to the C=C, whatever its shape. So the *E* acid gives one racemic diastereomer and the *Z* acid the other: the reaction is stereospecific.
