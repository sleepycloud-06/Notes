# Exam-style problems | Honors level · Modelled on the challenge problems of Solomons and on common honors questions

## How to use this section
I have not seen an exam of the honors section. These problems follow the challenge problems of the textbook (code `S8.63` and so on) and questions that are common in honors courses. For every addition write down three things before you draw: *which* C=C, *which* carbon, *which* face.

## [copy] What a full answer contains
### Every addition
Which C=C :: Rich or open
Which carbon :: Markovnikov or not, and why
Which face :: *Syn* or *anti*; a neighbor that guides; a chiral reagent
"racemic", *meso* or one enantiomer :: Always say it
### Mechanisms with rings
Number the chain :: Ring of five or six
The new cation :: Must be the better one
### Backwards
Methyl ketone :: From a terminal alkene or alkyne
Ring with C=C :: From a diene, metathesis
{CH2} ring of three :: From an alkene

## [practice] Problems
? Give the main product with *one* equivalent of each reagent. (a) limonene + 9-BBN, then {H2O2}, {HO^−} (b) 4-vinylcyclohexene + mCPBA (c) 2-cyclohexen-1-ol + {CH2I2}, Zn(Cu) (d) (*E*)-3-hexene + {CHBr3}, KO*t*-Bu (e) 1-methylcyclohexene + 1. {BH3} 2. {H2NOSO3H} (f) 1-decene + {PdCl2} (cat.), {CuCl2}, {O2}, {H2O} | like S8.31, 8.39
: (b) The ring C=C is richer. (d) Stays *trans*. (e) {NH2} takes the place of boron, *trans* to {CH3}. All chiral products are racemic.
!draw CC1=CCC(CC1)C(C)CO // (a)
!draw C=CC1CCC2OC2C1 // (b)
!draw O[C@@H]1CCC[C@@H]2C[C@H]12 // (c)
!draw CC[C@H]1[C@H](CC)C1(Br)Br // (d)
!draw C[C@@H]1CCCC[C@H]1N // (e)
!draw CCCCCCCCC(C)=O // (f)
? BrCl adds to alkenes. Which atom is the electrophile? Predict the products with (a) 2-methyl-2-butene (b) 1-methylcyclohexene, with stereochemistry. | like S8.61
: Chlorine pulls the electrons, so **bromine** is the electrophile and forms the bridge. Chloride opens it from behind at the *more substituted* carbon.
!draw CC=C(C)C ->{BrCl} CC(Br)C(C)(C)Cl // (a)
!draw CC1=CCCCC1 ->{BrCl} C[C@]1(Cl)CCCC[C@@H]1Br // (b) Br and Cl *trans*, racemic
? 2-(2-Cyclohexenyl)acetic acid reacts with {I2} and {NaHCO3}. Draw the product with wedges, and explain each of the two new centers. | like S8.62
: The carboxylate is bound to C1 of the ring and can reach only **its own face**. It closes a lactone of five atoms at the near end of the C=C (*cis* ring junction). Iodine sat on the other face, so I and O are ***trans***.
!draw OC(=O)CC1C=CCCC1 ->{I2 | NaHCO3} O=C1C[C@@H]2CCC[C@@H](I)[C@@H]2O1{Racemic}
? Nerol, the *Z* isomer of geraniol, turns into α-terpineol, a ring, in dilute sulfuric acid. Write the mechanism. Why does geraniol itself react much more slowly? | like S8.63
: Water leaves with help of acid and gives an *allyl* cation. The other C=C reaches its {CH2} end and closes a ring of six. The new cation is tertiary and takes water.
!draw CC(C)=CCC/C(C)=C\CO{Nerol} ->{H^+ | − H2O} CC(C)=CCC\C(C)=C/[CH2+]
!draw CC(C)=CCC\C(C)=C/[CH2+] -> CC1=CCC(CC1)[C+](C)C ->{H2O | − H^+} CC1=CCC(CC1)C(C)(C)O{α-Terpineol} | 0:1-3>0:9
In geraniol (*E*) the {CH2^+} end points away from the second C=C, and a ring of six cannot hold an *E* double bond. It must turn first, by way of the other end of the allyl cation.
? Which reagents turn (*E*)-1-phenylpropene into (a) (1*R*,2*R*)-1-phenyl-1,2-propanediol (b) racemic *trans* epoxide (c) racemic 1-phenyl-2-propanol (d) *trans*-1,1-dichloro-2-methyl-3-phenylcyclopropane? | like S8.62
: (a) AD-mix-β (phenyl at the lower left, both OH from the front). (b) mCPBA. (c) 1. {BH3} 2. {H2O2}, {HO^−}: OH on the carbon *away* from phenyl. (d) {CHCl3}, KO*t*-Bu.
!draw C/C=C/c1ccccc1 ->{AD-mix-β} O[C@H](c1ccccc1)[C@@H](C)O{(1R,2R)}
? Cyclopentene reacts with {CH3CHI2} and Zn(Cu). Two isomers form. Draw both. Is either of them chiral? | like Solomons 8.14
: 6-Methylbicyclo[3.1.0]hexane. The {CH3} group on the small ring points *toward* the five-membered ring (*endo*) or *away* from it (*exo*). Both have a mirror plane and are **achiral**.
!draw C[C@H]1[C@H]2CCC[C@@H]12 // One isomer
!draw C[C@@H]1[C@H]2CCC[C@@H]12 // The other
? Plan backwards. (a) 1-Phenylcyclopentene by metathesis. (b) 4-Phenyl-2-butanone from a compound without a C=O. (c) One enantiomer of 2-methylhexanoic acid from an alkene. | Honors
: (a) Cut the C=C and add {CH2} to both ends: {CH2=C(C6H5)–CH2CH2CH2–CH=CH2} and a Grubbs catalyst; ethene leaves. (b) 4-Phenyl-1-butene, Wacker oxidation. (c) 2-Butylpropenoic acid, {CH2=C(C4H9)CO2H}, with {H2} and a BINAP–Ru catalyst.
? A chain with an achiral starting material closes four rings with acid and makes seven chiral centers. The product is one *diastereomer* but racemic. A second chemist uses an enzyme and gets one enantiomer. Explain both facts in three sentences. | like S5.52
: Each C=C is attacked *anti* in a chain of chairs, so the *relative* configuration of all centers is fixed. With an achiral acid the chain folds equally often in two mirror-image ways: a racemate. The enzyme is chiral and holds only one of the two folds.
