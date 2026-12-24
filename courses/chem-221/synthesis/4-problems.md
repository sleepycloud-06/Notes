# Twelve problems | From two steps to eight

## How to use this section
Cover the answer. Count the carbons, write a => scheme, then the steps forwards. Give yourself 10 minutes for the first six, 15 for the rest. The codes refer to the "Synthesizing the Material" problems at the end of the chapters of Solomons.

## [copy] What a full answer contains
### The plan
=> scheme :: With the pieces drawn
Count :: Carbons in the target against the start
### The steps
Numbered :: 1. … 2. …; {H3O+} as its own step
Every structure :: Drawn, not named
### The words
"racemic" :: Whenever it is
Why this order :: One line is enough

## [practice] Problems
? From 1-butanol and any reagents: **2-methyl-2-hexanol**. | like S12.27
: Seven carbons from four: one C–C bond. Cut next to the tertiary OH: butyl-MgBr + acetone.
!draw CCCCO ->{PBr3} CCCCBr ->{Mg | ether} CCCC[Mg]Br
!draw CCCC[Mg]Br ->{1. (CH3)2C=O / 2. H3O^+} CCCCC(C)(C)O
? From cyclohexanol and reagents with at most two carbons: **1-ethylcyclohexene**. | like S12.29
: Oxidize, add ethyl, dehydrate. The last step gives the more substituted alkene, which is the one inside the ring.
!draw OC1CCCCC1 ->{H2CrO4} O=C1CCCCC1 ->{1. CH3CH2MgBr / 2. H3O^+} CCC1(O)CCCCC1
!draw CCC1(O)CCCCC1 ->{H2SO4 | heat} CCC1=CCCCC1
? From benzene and alcohols with at most three carbons: **1-phenyl-1-propanol**, and then **(*E*)-1-phenylpropene**. | like S15.24
: Benzene + {Br2}/{FeBr3}, then Mg, then propanal. Dehydration gives the conjugated alkene, which is *E*.
!draw c1ccccc1 ->{Br2 | FeBr3} Brc1ccccc1 ->{Mg | ether} Br[Mg]c1ccccc1 ->{1. CH3CH2CHO / 2. H3O^+} CCC(O)c1ccccc1
!draw CCC(O)c1ccccc1 ->{H2SO4 | heat} C/C=C/c1ccccc1
? From 1-pentanol: **hexanoic acid** (one carbon more) and **pentanoic acid** (the same number). | like S12.25
: One carbon more, in two ways: through the nitrile, or through the Grignard reagent and {CO2}. Both build the new {CO2H} out of the carbon you add. For the acid with the **same** number of carbons there is nothing to add: oxidize.
!draw CCCCCO ->{PBr3} CCCCCBr
!draw CCCCCBr ->{NaCN} CCCCCC#N
!draw CCCCCC#N ->{H3O^+ | heat} CCCCCC(=O)O
!draw CCCCCBr ->{Mg | ether} CCCCC[Mg]Br
!draw CCCCC[Mg]Br ->{1. CO2 / 2. H3O^+} CCCCCC(=O)O
!draw CCCCCO ->{H2CrO4} CCCCC(=O)O{Pentanoic acid}
? From benzene: **1-phenyl-2-propanone**, {C6H5CH2COCH3}. A Friedel–Crafts acylation puts the C=O *on* the ring, so it is no help here. | like S16.36
: Build the chain instead. Toluene, then NBS, gives benzyl bromide. The {COCH3} group then has to grow on that carbon, which means making it negative where the C=O will be: a **dithiane** ([Chapter 16](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch16-aldehydes.html#s5)). A second route: benzyl bromide + Mg, then acetaldehyde, then oxidize the secondary alcohol.
!draw Cc1ccccc1 ->{NBS | light} BrCc1ccccc1 ->{1. 1,3-dithiane, BuLi / 2. BuLi, CH3I / 3. HgCl2, H2O} CC(=O)Cc1ccccc1
? From cyclohexanone: **1-(aminomethyl)cyclohexanol**. | like S12.19
: {NH2} next to an OH: that is a cyanohydrin and a reduction.
!draw O=C1CCCCC1 ->{HCN | NaCN (cat.)} N#CC1(O)CCCCC1 ->{1. LiAlH4 / 2. H2O} NCC1(O)CCCCC1
? From **4-penten-1-ol**: 5-hydroxypentanal, without touching the OH with an oxidant. | Honors
: Hydroboration puts the new OH on the end carbon, which is the one that has to become the aldehyde — but then the molecule has two primary alcohols and no oxidant can tell them apart. **So protect first:** the OH as its TBS ether, then hydroborate, then oxidize the one free alcohol with PCC, and take the helmet off with fluoride, which leaves the aldehyde alone.
!draw OCCCC=C ->{TBSCl | imidazole} [OTBS]CCCC=C

!draw [OTBS]CCCC=C ->{1. BH3 / 2. H2O2, HO^−} [OTBS]CCCCCO

!draw [OTBS]CCCCCO ->{PCC} [OTBS]CCCCC=O

!draw [OTBS]CCCCC=O ->{Bu4N^+ F^−} OCCCCC=O

? From toluene and any reagents: **4-bromo-2-nitrotoluene**, that is, a ring with {CH3} (C1), {NO2} (C2) and Br (C4). | like S15.26
: Both new groups sit where the methyl group sends them, so only the order has to be decided. Brominate first: *para* beats *ortho* on a ring whose only substituent is small, so Br lands on C4. Then nitrate: {CH3} offers C2 and C6, Br offers C3 and C5, and the stronger activator decides — C2 and C6 are the same place by symmetry.
!draw Cc1ccccc1 ->{Br2 | FeBr3} Cc1ccc(Br)cc1 ->{HNO3 | H2SO4} Cc1ccc(Br)cc1[N+](=O)[O-]
Starting from benzene costs one step more: {CH3Cl}, {AlCl3}. A methyl group is the one alkyl group that cannot rearrange.
? From cyclopentanone and reagents with at most two carbons: **2-ethylcyclopentanone**. | Honors
: You cannot put a group next to a C=O with the reactions of this course; that is Chapter 18. Go around it: reduce, dehydrate, epoxidize, open the epoxide with a cuprate at the less crowded carbon, and oxidize the alcohol back.
!draw O=C1CCCC1 ->{1. NaBH4 / 2. H2SO4, heat} C1=CCCC1 ->{mCPBA} C1CC2OC2C1
!draw C1CC2OC2C1 ->{(CH3CH2)2CuLi | then H3O^+} CC[C@H]1CCC[C@@H]1O ->{H2CrO4} CCC1CCCC1=O
? From benzaldehyde and any reagents: **(*E*)-ethyl cinnamate**, {C6H5CH=CH–CO2Et}. | like S16.42
: An *E* unsaturated ester from an aldehyde is exactly the Horner–Wadsworth–Emmons reaction.
!draw O=Cc1ccccc1 ->{(EtO)2P(O)CH2CO2Et | NaH} CCOC(=O)/C=C/c1ccccc1
? Make a chain with two ester groups and two aldehyde groups, in which the two esters are *cis* neighbors, from 1,3-butadiene. | like S13.43
: Build the relationship in a ring, then open it. Dimethyl maleate is *cis*, and a Diels–Alder reaction keeps that: both esters end up on the same face. Ozone cuts only the ring C=C and leaves the two centers alone. The product is *meso*.
!draw C=CC=C + COC(=O)/C=C\C(=O)OC{Dimethyl maleate} ->{heat} COC(=O)[C@H]1CC=CC[C@H]1C(=O)OC{Cis, meso}
!draw COC(=O)[C@H]1CC=CC[C@H]1C(=O)OC ->{1. O3 / 2. (CH3)2S} COC(=O)[C@H](CC=O)[C@H](CC=O)C(=O)OC{Meso}
? From toluene and any reagents: **3-bromobenzoic acid** and **4-bromobenzoic acid**. Explain the order in each case. | like S15.26
: 3-Bromo: {CO2H} is a *meta* director, so **oxidize first**, then brominate. 4-Bromo: {CH3} is an *o*/*p* director, so **brominate first**, then oxidize.
!draw Cc1ccccc1 ->{1. KMnO4, HO^−, heat / 2. H3O^+} OC(=O)c1ccccc1 ->{Br2, FeBr3} OC(=O)c1cccc(Br)c1
!draw Cc1ccccc1 ->{Br2, FeBr3} Cc1ccc(Br)cc1
!draw Cc1ccc(Br)cc1 ->{1. KMnO4, HO^−, heat / 2. H3O^+} OC(=O)c1ccc(Br)cc1
