# Help from inside: carboxylate, aryl, C=C | Builds on Solomons problems 6.43–6.45 · Neighboring groups without a simple lone pair

## A short reminder
You know from [Chapter 11](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch11-alcohols.html#s9) that S, N, O^− or Br on the next carbon can push out a leaving group from behind. A ring of three forms, and the outside nucleophile opens it, again from behind. **Two inversions make a retention.** The three signs were: retention, speed, scrambling.

Such help from inside is also called **anchimeric assistance** (Greek for "neighboring part"). Now come three helpers that you would not expect.

## An ester group that bites | Acetate next door
*trans*-2-Acetoxycyclohexyl tosylate reacts in acetic acid **670 times faster** than its *cis* isomer, and it gives only the *trans* diacetate. The C=O oxygen of the acetate reaches around to the back of the C–OTs bond:

!draw CC(=O)O[C@@H]1CCCC[C@H]1[OTs]{Trans} ->{− TsO^−} CC1=[O+][C@@H]2CCCC[C@@H]2O1{A ring of five, cis}

!draw CC1=[O+][C@@H]2CCCC[C@@H]2O1 ->{CH3CO2^−} CC(=O)O[C@@H]1CCCC[C@H]1OC(C)=O{Trans}

The ion in the middle has a mirror plane. So if you start with **one enantiomer**, the product is **racemic**: acetate can open the ring at either of two equivalent carbons. That is the third sign, scrambling, and the best proof that the symmetrical ion exists.

The *cis* isomer cannot do this. Its acetate stands on the same side as the leaving group and never reaches the back.

**Carboxylates** do the same with their O^−. In problem 6.44 (*S*)-2-bromopropanoate keeps its configuration when {Ag+} helps the bromide leave. The carboxylate closes a tiny ring (an α-lactone) with inversion, and {HO−} opens it with inversion. Walden’s famous cycle of 1896 (problem 6.45) contains exactly this trick.

## A benzene ring as a neighbor | The phenonium ion
Donald Cram studied the two diastereomers of 3-phenyl-2-butyl tosylate in acetic acid (1949). A benzene ring has no lone pair, but it has π electrons. It attacks from behind like in a Friedel–Crafts reaction ([Chapter 15](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch15-aromatics.html#s3)), and a **bridged** ion forms, the *phenonium ion*:

!draw C[C@H]([OTs])[C@@H](c1ccccc1)C ->{− TsO^−} C[C@@H]1[C@H](C)C12C=C[CH+]C=C2{Phenonium ion, meso} ->{CH3CO2H} C[C@H]([OAc])[C@@H](c1ccccc1)C{+ its mirror image}

In this diastereomer the two {CH3} groups end up on the same side of the small ring. The ion is *meso*. One pure enantiomer goes in, and a **racemate** comes out. From the *other* diastereomer the two {CH3} groups are *trans* in the ion. It is chiral, and the product keeps its optical activity, with full retention. Only a bridged ion explains both results at once.

## A double bond as a neighbor
In 7-norbornenyl tosylate a C=C stands exactly behind the leaving group. It reacts **10^{11} times faster** than the same compound without the double bond, and with retention:

!draw [OTs][C@H]1[C@@H]2C=C[C@H]1CC2{C=C behind C–OTs; at .74,1.61,.5 -.14,.78,.37 -.32,.34,-.77 -1.17,-.48,-.51 -.92,-.89,.45 .08,-.34,.83 1.01,-.75,.12 .73,-.28,-.99} ->{CH3CO2H} [OAc][C@H]1[C@@H]2C=C[C@H]1CC2{Retention; at .74,1.61,.5 -.14,.78,.37 -.32,.34,-.77 -1.17,-.48,-.51 -.92,-.89,.45 .08,-.34,.83 1.01,-.75,.12 .73,-.28,-.99}

The two π electrons spread over *three* carbons, the C7 and both alkene carbons. You know this kind of bond from diborane in [Honors 1](https://sleepycloud-06.github.io/Notes/courses/chem-220/honors-1-orbitals.html#s2): three centers, two electrons.

### Worked example: Read the signs
Compound X, a chiral secondary tosylate, reacts with sodium acetate 40 times faster than cyclohexyl tosylate. The product is racemic. Added acetate does not change the rate. Which mechanism is this?
Not S_N2 (the rate would depend on acetate, and the product would be inverted). Simple S_N1 would explain the racemate but not the *speed*. A neighbor that forms a **symmetrical** bridged ion explains all three facts.

## Common confusions | Why each one is tempting
- **"Racemic product, so a free cation."** A symmetrical *bridged* ion also gives a racemate. Look at the speed.
- **A *cis* neighbor on a ring.** It cannot reach the back. Draw the diaxial chair of the *trans* isomer to see it.
- **Forgetting the second carbon.** The bridged ion can be opened at both ends. If they differ, you get two products.
- **Drawing the phenonium ion with an intact benzene ring.** The carbon in the small ring is *sp*^3, and the ring carries the plus.

## [copy] In your notebook
### Acetate as a neighbor (wide)
!draw CC(=O)O[C@@H]1CCCC[C@H]1[OTs] -> CC1=[O+][C@@H]2CCCC[C@@H]2O1{Symmetrical}

!draw CC1=[O+][C@@H]2CCCC[C@@H]2O1 -> CC(=O)O[C@@H]1CCCC[C@H]1OC(C)=O{Trans, racemic}

### Phenonium ion (wide)
!draw C[C@H]([OTs])[C@@H](c1ccccc1)C -> C[C@@H]1[C@H](C)C12C=C[CH+]C=C2{Meso} -> C[C@H]([OAc])[C@@H](c1ccccc1)C

### Signs
Fast + retention :: Neighbor at work
Fast + racemic :: Neighbor, symmetrical bridge
Only the *anti* (*trans*) isomer :: Neighbor must reach the back

## [practice] Check yourself | Try first, then open the answer
? *trans*- and *cis*-2-(Phenylthio)cyclohexyl chloride are treated with sodium azide. One of them reacts quickly and gives the *trans* azide. Which one, and why *trans*?
: The ***trans*** chloride. Sulfur pushes chloride out from behind and makes a three-membered sulfonium ring. Azide opens it from behind. Two inversions: *trans* stays *trans*. The *cis* compound can only wait for a slow S_N2 on a ring carbon.
? One enantiomer of *trans*-2-acetoxycyclohexyl tosylate gives a racemic product. Would you expect the same from a chiral 1-acetoxy-2-propyl tosylate, {CH3CH(OTs)CH2OAc}?
: Not a *complete* racemate. The bridged ion has two different carbons, CH and {CH2}. If acetate opens it at CH, this center is turned a second time: retention. If it opens at {CH2}, the center has been turned only once: inversion. Both give the same 1,2-diacetate, but as opposite enantiomers. {CH2} is less crowded, so the two paths are not equally fast, and some optical activity is left.
? 4-Methoxyphenyl helps as a neighbor much better than phenyl, 4-nitrophenyl hardly at all. Explain.
: The ring gives electrons to the bridge and carries the plus. {OCH3} feeds it with a lone pair, {NO2} takes electrons away. It is the same order as in electrophilic aromatic substitution.
? Why does an unhindered primary tosylate, {C6H5CH2CH2OTs}, react without much phenyl participation in ethanol, but with a lot of it in formic acid?
: Ethanol is a decent nucleophile and attacks the open primary carbon directly (S_N2). Formic acid is a very poor nucleophile but supports ions. There the neighbor is the faster one.
