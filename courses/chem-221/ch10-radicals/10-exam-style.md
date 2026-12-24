# Exam-style problems | New problems, modelled on the textbook

## How to use this section
Each problem has the form of an end-of-chapter problem in Solomons, whose number stands beside the answer button (**S10.21** is problem 10.21). The compounds are new. Cover the answers and write complete mechanisms, with half arrows. Radical questions on exams come in three kinds: a mechanism, a list of products with stereochemistry, and a synthesis that starts from a hydrocarbon.

## [copy] What a full answer contains
### A radical mechanism
1. The words *initiation*, *propagation*, *termination*.
2. Half arrows, two for each bond that breaks or forms.
3. Propagation steps that add up to the overall equation.
4. One termination step is enough.
### Products
Allylic, benzylic :: Both resonance forms of the radical
New chiral center :: Racemic, or two diastereomers
Percentages :: Number of H × reactivity

## [practice] Problems
? Write the full mechanism for {(CH3)3CH + Br2} -> {(CH3)3CBr + HBr}, started by light. Calculate Δ*H*° of both propagation steps (3° C–H 400, H–Br 366, Br–Br 193, 3° C–Br 292 kJ/mol). | like S10.17
: Initiation:
!draw BrBr{lp 0:3,1:3} ->{light} [Br]{lp 0:3} + [Br]{lp 0:3} | half 0:0-1>0:0~-0.6 0:0-1>0:1

Propagation 1: 400 − 366 = **+34**.
!draw CC(C)(C)[H]{flip x} + [Br]{lp 0:3} -> C[C](C)C + [H]Br{lp 1:3} | half 0:1-4>0:1~-0.6 0:1-4>0:4+1:0 1:0>0:4+1:0

Propagation 2: 193 − 292 = **−99**.
!draw C[C](C)C + BrBr{lp 0:3,1:3} -> CC(C)(C)Br + [Br]{lp 0:3} | half 0:1>0:1+1:0 1:0-1>0:1+1:0 1:0-1>1:1~-0.6

Termination, for example 2 Br^{•} -> {Br2}. Sum of the propagation: −65 kJ/mol.
? Which of these can be made in good yield by radical halogenation of the hydrocarbon? (a) chlorocyclobutane (b) 1-bromo-1-methylcyclohexane (c) 1-chloropentane (d) 1-bromo-1-phenylpropane | like S10.19
: (a) **Yes:** all eight H are equal (excess of cyclobutane). (b) **Yes:** bromine picks the only tertiary H. (c) **No:** chlorine gives three isomers, and bromine prefers the secondary positions. (d) **Yes:** bromine or NBS replaces the benzylic H.
? Chlorination of 2-methylpentane at 25 °C: calculate the share of each monochloride (1 : 3.9 : 5.2). Which peak in a gas chromatogram would be the largest? | like S10.18 and S10.20
: Count the H: two equal {CH3} on C2 (6 H), C2 (1 H, 3°), C3 (2 H), C4 (2 H), C5 (3 H).
6 × 1 = 6; 1 × 5.2 = 5.2; 2 × 3.9 = 7.8; 2 × 3.9 = 7.8; 3 × 1 = 3. Sum 29.8.
At C1 20%, C2 17%, C3 26%, C4 26%, C5 10%. The two **secondary** chlorides are the largest, and no product reaches one third.
? (*S*)-3-Methylhexane reacts with one equivalent of {Br2} and light. Draw the main product and say whether the mixture rotates light. Then do the same for (*S*)-2-chlorobutane and {Cl2}, reaction at C3 only. | like S10.22
: 3-Methylhexane: the tertiary H is on the chiral center. Its radical is flat: **racemic** 3-bromo-3-methylhexane, no rotation.
!draw CCC[C@@H](C)CC ->{Br2 | light} CCCC(C)(Br)CC{Racemic}
2-Chlorobutane at C3: C2 stays as it is, C3 becomes a new center. Two **diastereomers**, unequal: *meso*-2,3-dichlorobutane (inactive) and one enantiomer of the chiral isomer (active). The mixture rotates light.
? What are the products of 3-methyl-1-butene with NBS and light? Show the radical, and name the major product. | like S10.24
: The only allylic H is also tertiary.
!draw CC(C)=C[CH2] <-> C[C](C)C=C | half 0:4>0:3-4~0.6 0:1-3>0:3-4~-0.6 0:1-3>0:1~0.6

!draw CC(C)C=C ->{NBS | light} CC(C)=CCBr{Major} + CC(C)(Br)C=C{Minor}
**1-Bromo-3-methyl-2-butene** wins: trisubstituted alkene, and the end is less crowded.
? Propose syntheses: (a) *trans*-1,2-dibromocyclohexane from cyclohexane (b) 3-(1-propynyl)cyclohexene from cyclohexene (c) hexanenitrile from 1-pentene. | like S10.29 and S10.31
: (a) A leaving group first, then an alkene, then an ordinary addition.
!draw C1CCCCC1 ->{Br2 | light} BrC1CCCCC1 ->{NaOEt | heat} C1CCCC=C1 ->{Br2} Br[C@H]1CCCC[C@@H]1Br{Racemic}
(b) The allylic bromide is a good S_N2 substrate.
!draw C1CCCC=C1 ->{NBS | light} BrC1CCCC=C1 ->{CH3C≡C^− Na^+} CC#CC1CCCC=C1
(c) One more carbon, at the end: anti-Markovnikov HBr, then cyanide.
!draw CCCC=C ->{HBr | ROOR} CCCCCBr ->{NaCN | DMSO} CCCCCC#N
? {BrCCl3} adds to 1-hexene when a trace of peroxide is present. The product is {Cl3CCH2CHBrCH2CH2CH2CH3}. Write the propagation steps and explain which bond of {BrCCl3} breaks. | like S10.23 and S10.27
: C–Br is the weakest bond, and the {CCl3} radical is stabilized. So {^{•}CCl3} carries the chain. It adds to the end of the double bond, and the secondary radical takes the bromine from the next molecule.
!draw [C](Cl)(Cl)Cl + C=CCCCC{flip x} -> C(Cl)(Cl)(Cl)C[CH]CCCC | half 0:0>0:0+1:0 1:0-1>0:0+1:0 1:0-1>1:1~-0.6

!draw C(Cl)(Cl)(Cl)C[CH]CCCC{flip x} + BrC(Cl)(Cl)Cl{rot 60} -> C(Cl)(Cl)(Cl)CC(Br)CCCC + [C](Cl)(Cl)Cl | half 0:5>0:5+1:0 1:0-1>0:5+1:0 1:0-1>1:1~-0.6

? Methyl radicals add to three alkenes with very different speeds: acrylonitrile {CH2=CHCN} > ethene > methyl vinyl ether {CH2=CHOCH3}. For the trifluoromethyl radical {CF3^{•}} the order is just the reverse. Explain. | Honors, like S10.35
: The methyl radical has a fairly high SOMO. It interacts best with a low LUMO, and CN lowers the LUMO of the alkene. It behaves as a **nucleophile**. In {CF3^{•}} three fluorines lower the SOMO. It interacts best with a high HOMO, and the oxygen raises the HOMO of the vinyl ether. It behaves as an **electrophile**.
? 1-Bromo-2-(allyloxy)benzene, {Bu3SnH} and AIBN give a bicyclic product without bromine. Draw it and the mechanism of the ring closure. | Honors
: Tin takes the bromine and leaves an aryl radical. It attacks the inner alkene carbon (5-*exo*). The primary radical outside the ring takes an H from {Bu3SnH}.
!draw C=CCOc1cccc[c]1 -> [CH2]C1COc2ccccc12 | half 0:9>0:1~0.5 0:0-1>0:1~-0.8 0:0-1>0:0~0.9

!draw C=CCOc1ccccc1Br ->{Bu3SnH | AIBN, heat} CC1COc2ccccc12{3-Methyl-2,3-dihydrobenzofuran}
