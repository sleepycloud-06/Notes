# Exam-style problems | New problems, modelled on your exams and problem sets

## How to use this section
Each problem is new, but it has the form, the difficulty and the traps of a real one. The code beside the answer button names its model: **E2-26 5a** is Exam 2, 2026, problem 5a. **F** is the final and **PS** a problem set. This chapter carries the most points on Exam 2 and on the final, so it has the longest list.

## [copy] What the keys look for
### Products
Shape :: Draw wedges and add "racemic" where a new chiral center forms
Several products :: Draw them all; say major, minor or about 1 : 1
"excess" :: Every π bond reacts
### Mechanisms
1. Lone pairs and charges in every step.
2. Three arrows for a bridged ion.
3. Do not forget the last deprotonation.
### Syntheses
1. Reagents on every arrow, structure after every arrow.
2. If a step gives a mixture, say which product goes on.

## [practice] Problems
? Give the products, with shape where it matters: (a) 1-methylcyclopentene + DBr. (b) 4-penten-1-ol + ICl in THF. (c) 1,2-dimethylcyclohexene + hot {KMnO4}. (d) 1-hexyne + excess HBr. (e) ethynylcyclohexane + 1. {BH3}·THF, 2. {H2O2}, NaOH. (f) *trans*-3-hexene + NBS in methanol. | like E2-26 1 and F25 1
: (a) D goes to the CH, and Br to the tertiary cation. It is attacked from both sides, so D and Br are *cis* in one product and *trans* in the other.
!draw CC1=CCCC1 ->{DBr} CC1(Br)CCCC1[2H]
(b) Iodine is the electrophile. The OH of the same molecule opens the bridge and closes a five-membered ring. Racemic.
!draw C=CCCCO ->{ICl | THF} ICC1CCCO1
(c) The ring opens. Both ends had two carbon groups, so both become ketones.
!draw CC1=C(C)CCCC1 ->{KMnO4 | heat} CC(=O)CCCCC(C)=O
(d) Twice Markovnikov, both Br on the same carbon.
!draw C#CCCCC ->{HBr (excess)} CC(Br)(Br)CCCC
(e) OH goes to the end carbon, and the enol becomes an aldehyde.
!draw C#CC1CCCCC1 ->{1. BH3·THF / 2. H2O2, NaOH} O=CCC1CCCCC1
(f) Methanol opens the bromonium ion from the back. Only one diastereomer forms, as a racemate.
!draw CC/C=C/CC ->{NBS | CH3OH} CC[C@H](OC)[C@H](Br)CC{And its enantiomer; at -2.17,-.25 -1.3,.25 -.43,-.25 -.43,-1.25 .43,-1.75 .43,.25 .43,1.25 1.3,-.25 2.17,.25}
? 1-Methyl-1-vinylcyclobutane + HCl gives 1-chloro-1,2-dimethylcyclopentane. Draw the mechanism, label the shift, and draw an energy diagram with the rate-determining step. | like F25 3a–b
: 
!draw C=CC1(C)CCC1 + [H]Cl{lp 1:3} ->{slow} C[CH+]C1(C)CCC1{2°} + [Cl-]{lp 0:4} | 0:0-1>1:0 1:0-1>1:1
!draw C[CH+]C1(C)CCC1{2°} ->{1,2-alkyl shift} CC1CCC[C+]1C{3°, five-membered ring} | 0:2-4>0:1
!draw CC1CCC[C+]1C + [Cl-]{lp 0:4} ->{fast} CC1CCCC1(C)Cl{lp 7:3} | 1:0>0:5
!draw energy 0:Alkene 22:TS1 14:2°~cation 17:TS2 5:3°~cation 9:TS3 -9:Product {The first hill is the highest: rate-determining}
The shift pays twice: the cation becomes tertiary, and the strained ring opens up.
? You have not met this reagent, but you know oxymercuration. {C6H5SeCl} adds to 1-methylcyclopentene in methanol. Se plays the part of mercury. Draw the mechanism with the bridged ion. | like E2-26 5a and E2-25 4a
: Se is the electrophile, and Cl leaves. A lone pair of Se closes the bridge. Methanol then attacks from the back, at the more substituted carbon, and loses a proton.
!draw CC1=CCCC1 + Cl[Se]c1ccccc1{lp 0:3,1:2} -> CC12CCCC1[Se+]2c1ccccc1{lp 6:1} + [Cl-]{lp 0:4} | 0:1-2>1:1 1:0-1>1:0 1:1>0:1~-0.5
!draw CC12CCCC1[Se+]2c1ccccc1{lp 6:1} + CO{lp 1:2} -> CC1([OH+]C)CCCC1[Se]c1ccccc1{lp 2:1} | 1:1>0:1 0:1-6>0:6
!draw CC1([OH+]C)CCCC1[Se]c1ccccc1 ->{− H^+} C[C@@]1(OC)CCC[C@H]1[Se]c1ccccc1{OCH_3 and Se trans, racemic}
? A student has no {H2O2} and oxidizes butyldimethylborane with cumene hydroperoxide, {C6H5C(CH3)2OOH}, and {NaOCH3} in methanol. 1-Butanol forms all the same. Draw the mechanism and name the by-products. | like F25 7
: Methoxide takes the proton of the hydroperoxide. The peroxide ion adds to boron, and the butyl group moves to oxygen while the rest of the peroxide leaves.
!draw CCCCB(C)C + CC(C)(c1ccccc1)O[O-]{lp 9:2,10:3; flip x} -> CCCC[B-](C)(C)OOC(C)(C)c1ccccc1{lp 7:2,8:2} | 1:10>0:4
!draw CCCC[B-](C)(C)OOC(C)(C)c1ccccc1{lp 7:2,8:2} ->{1,2-shift} CCCCOB(C)C{lp 4:2} + CC(C)([O-])c1ccccc1{lp 3:3} | 0:3-4>0:7 0:7-8>0:8
Methoxide then takes boron off the oxygen, and methanol protonates the butoxide: **1-butanol**. By-products: 2-phenyl-2-propanol and a methoxyborane.
? HBr and methylenecyclopentane could give 1-bromo-1-methylcyclopentane (A) or (bromomethyl)cyclopentane (B). B is the more stable product, but only A forms. Explain with an energy diagram. | like E2-25 2b
: The first step decides. The path to A goes through a tertiary cation, the path to B through a primary one. So the first hill on the way to A is far lower, and nothing goes the other way. The energy of the *product* has no say in it: the reaction is controlled by speed.
!draw energy 0:Alkene 19:TS1 11:3°~cation 14:TS2 -6:A / 0 28 21 24 -10 {Solid: to A; dashed: to B, which ends lower}
? One equivalent of HCl adds to 1-hexyne and to 2-hexyne. How many products does each give? Explain with the intermediates. | like E2-25 2c
: 1-Hexyne gives **one**. The charge can sit on C2 (a secondary vinylic cation) or on C1 (a primary one), and that is a big difference. 2-Hexyne gives **two, about 1 : 1**, because both possible cations are secondary.
!draw C#CCCCC ->{HCl} C=C(Cl)CCCC
!draw CC#CCCC ->{HCl} CC(Cl)=CCCC + CC=C(Cl)CCC
? Turn 1-bromo-1-methylcyclopentane into *cis*-2-methylcyclopentyl azide. | like F25 6b
: The functional group moves by one carbon, so go through an alkene. Hydroboration puts OH on the neighbor, *trans* to {CH3}. S_N2 with azide then inverts that carbon, which makes it *cis*.
!draw CC1(Br)CCCC1 ->{NaOEt / EtOH, heat} CC1=CCCC1 ->{1. BH3·THF / 2. H2O2, NaOH} C[C@@H]1CCC[C@H]1O{Trans}
!draw C[C@@H]1CCC[C@H]1O{Trans} ->{1. TsCl / 2. NaN3, DMF} C[C@@H]1CCC[C@@H]1[N3]{Cis}
? Make 5-methyl-2-hexanone from ethyne and an alkyl halide. | like E2-26 4c
: Seven carbons from two, and a methyl ketone, which means a terminal alkyne. The missing piece is a five-carbon primary halide.
!draw C#C ->{1. NaNH2 / 2. (CH3)2CHCH2CH2Br} C#CCCC(C)C ->{H2O | Hg(OAc)2} CC(=O)CCC(C)C
? Make cyclohexanone from (bromomethyl)cyclohexane. | like PS4-26 2b
: One carbon has to go, which means cutting a double bond. The base must be bulky, because the bromide is primary.
!draw BrCC1CCCCC1 ->{KOt-Bu | t-BuOH} C=C1CCCCC1 ->{1. O3 / 2. Me2S} O=C1CCCCC1 + C=O
? Make *meso*-3,4-hexanediol from ethyne. | like PS4-26 2c
: Work backwards from the shape. {OsO4} adds both OH groups to the same side, and that gives the meso diol from the ***cis*** alkene. So use Lindlar's catalyst, not lithium.
!draw C#C ->{1. NaNH2 / 2. CH3CH2Br} C#CCC ->{1. NaNH2 / 2. CH3CH2Br} CCC#CCC
!draw CCC#CCC ->{H2 | Lindlar} CC/C=C\CC ->{1. OsO4 / 2. NaHSO3, H2O} CC[C@H](O)[C@H](O)CC{Meso}
