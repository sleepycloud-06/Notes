# The cuts of this course | one page of disconnections

## Alcohols: cut next to the OH
A C–OH carbon almost always came from a C=O. Each of its three neighbors gives a different cut:

!draw CCC(O)(C)CC{3-methyl-3-pentanol}
- cut to {CH3}: {CH3MgBr} + 3-pentanone
- cut to ethyl: {CH3CH2MgBr} + 2-butanone
- two ethyls at once: 2 {CH3CH2MgBr} + ethyl acetate

!copy
| Alcohol | The C=O piece | The {R^−} piece |
|---|---|---|
| primary, {RCH2OH} | formaldehyde | RMgX |
| primary, two carbons more | an epoxide | RMgX |
| secondary | an aldehyde | RMgX |
| tertiary | a ketone | RMgX |
| tertiary with two equal groups | an ester | 2 RMgX |

## C=C: cut the double bond
A Wittig reaction makes the C=C exactly where you cut it, with no choice of position. Two ways for each alkene: each half can be the C=O or the ylide. **Take the one whose halide is primary.**

!draw CC=C1CCCCC1{ethylidenecyclohexane} 
- cyclohexanone + {Ph3P=CHCH3} (from ethyl bromide): good
- acetaldehyde + the ylide from bromocyclohexane: worse, secondary halide

## Rings of six with centers: Diels–Alder
Find a cyclohexene. The C=C in the ring was the middle of the diene. Cut the two σ bonds that are **allylic to it on both sides**:

!draw COC(=O)[C@H]1CCC=C[C@H]1C{target: cis} => C/C=C/C=C{(E)-1,3-pentadiene} + COC(=O)C=C{methyl acrylate}

**Checks:** the diene must be able to reach *s-cis*; the dienophile should have an acceptor; *cis* groups on the dienophile stay *cis*; *endo* decides the rest ([Chapter 13](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch13-conjugation.html#s8)).

## Aryl ketones and chains on a ring
A benzene ring with a C=O next to it: **Friedel–Crafts acylation**. A ring with a straight chain of two or more carbons: acylation, then Clemmensen or Wolff–Kishner. (A direct alkylation would rearrange.)

!draw CCCc1ccccc1{propylbenzene} => CCC(=O)c1ccccc1 => c1ccccc1 + CCC(=O)Cl

## One carbon more
| You need | Take |
|---|---|
| {CO2H} one carbon longer | halide + NaCN, then {H3O+} |
| {CH2NH2} | the same nitrile + {LiAlH4} |
| {CH2OH} | halide + Mg, then {HCHO} |
| {CO2H} one carbon longer | halide + Mg, then {CO2}, then {H3O+} |

Both ways to the acid add exactly one carbon: the {CN^−} and the {CO2} become the new {CO2H}. For an acid with the **same** number of carbons there is no cut at all — you oxidize the primary alcohol with {H2CrO4} or {KMnO4}.

## Two carbons more
An **epoxide** with a Grignard reagent gives {R–CH2CH2–OH}. Ethylene oxide is the standard partner. An **acetylide** with a primary halide builds any length you like, and the triple bond then becomes a *cis* or *trans* alkene, an alkane, a ketone or an aldehyde.

## [copy] In your notebook | the cuts
C–OH :: C=O + RMgX (count: 1°, 2°, 3°)
C=C :: C=O + ylide, halide must be 1°
cyclohexene :: diene + dienophile
Ar–CO :: acylation; Ar–chain: acylation + {CH2}
+1 C :: {CN^−}, {CO2}, or {HCHO} for the alcohol
same C :: no cut; oxidize the alcohol
+2 C :: epoxide
any length :: acetylide

## [practice] Check yourself | try first, then open the answer
? Cut 1-phenyl-2-butanol in two ways.
: (a) {C6H5CH2MgCl} + propanal. (b) {CH3CH2MgBr} + phenylacetaldehyde. Both are fine; (a) uses the easier halide.
? Which diene and which dienophile give this compound?
!draw O=C1CCCC2C1CC=CC2
: Find the C=C in the **new** ring and cut the two σ bonds that are allylic to it on both sides. What is left is **1,3-butadiene** and the C=C of **2-cyclohexenone**. The two rings are joined *cis* (*endo*).
!draw O=C1CCCC=C1{dienophile} + C=CC=C{diene} ->{heat} O=C1CCCC2C1CC=CC2
? Make 1-phenyl-1-butanone from benzene and butanoic acid.
: 1. {SOCl2} on the acid. 2. {AlCl3}, benzene.
? Why is the Wittig reaction a better way to 2-methyl-1-butene than a dehydration?
: Dehydration goes through a cation and gives mostly the more substituted alkene (2-methyl-2-butene). The Wittig reaction puts the C=C exactly where the C=O was: butanone + {Ph3P=CH2}.
