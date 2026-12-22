# Exam-style problems | new problems, modelled on your exams and problem sets

## How to use this section
Each problem is new, but it has the form, the difficulty and the traps of a real one. The code beside the answer button names its model: **PS5-26 4** is Problem Set 5, 2026, problem 4. **E2** is Exam 2 and **F** the final.

## [copy] What the keys look for
### Eliminations
1. Draw the Newman projection or the chair with H and the leaving group at 180°.
2. No such H? Then it is E1, not E2.
3. Small base: more substituted alkene. Bulky base: less substituted.
### Shifts
label each one :: "1,2-hydride", "1,2-methyl" or "1,2-alkyl shift"
say why :: a more stable cation, or less ring strain
energy diagram :: forming the *first* cation is the highest hill

## [practice] Problems
? (2R,3R)-2-Bromo-3-methylpentane reacts with a small strong base (E2). Which stereoisomer of 3-methyl-2-pentene forms? Use a Newman projection. | like PS5-26 4
!draw C[C@@H]([C@H](Br)C)CC{tag 1:R,2:R}
: Look from C3 to C2 and turn until H and Br are at 180°. Ethyl is then on the left, and the {CH3} of C2 is on the right. They end up on opposite sides of the double bond: the **E** alkene, and only that one.
!draw newman front=H*,CH3,C2H5 back=Br*,H,CH3 turn=180
!draw C/C=C(\C)CC{(E)-3-methyl-2-pentene}
? 2-Bromo-2-methylpentane is treated with NaOR in ROH. With R = ethyl one alkene dominates, with R = *tert*-butyl the other. Which is which, and why? | like PS5-25 6
: Ethoxide is small and gives the more stable, trisubstituted alkene. *tert*-Butoxide is too large to reach the {CH2} inside the chain. It takes an H from one of the {CH3} groups at the edge, which leads to the less substituted alkene.
!draw CC=CC(C)C{not this one}
!draw CCC=C(C)C{R = ethyl} + CCCC(C)=C{R = tert-butyl}
? In this bromide both {CH3} groups are *trans* to Br. Heated with a base in alcohol, it gives 1,3-dimethylcyclohexene. E1 or E2? Prove it with chairs. | like F25 4e
: E2 needs an axial Br with an axial H on a neighboring carbon. With Br axial (left), both neighbors carry an axial {CH3} on the opposite side instead of an H. After a ring flip (right) Br is equatorial. No chair works, so E2 is impossible: it is **E1**. Heat drives Br off, and the flat cation loses a proton without any rule about geometry.
!draw chair 1u=Br* 2d=CH3 6d=CH3 // no axial H next to Br
!draw chair flip 1u=Br* 2d=CH3 6d=CH3 // Br equatorial
? For each cation, decide whether a 1,2-shift will happen. If so, label it, draw the new cation, and say why. (a) {(CH3)3C–CH^+–CH2CH3} (b) a cyclobutane ring attached to {CH^+–CH3} (c) {CH3CH2–CH^+–CH2CH3} | like E2-26 2a
: (a) A **1,2-methyl shift**: secondary becomes tertiary.
!draw CC(C)(C)[CH+]CC{2°} -> C[C+](C)C(C)CC{3°} | 0:1-0>0:4
(b) A **1,2-alkyl shift** of a ring bond. The charge stays secondary, but the strained four-membered ring becomes a five-membered one. (A hydride shift then makes it tertiary.)
!draw C[CH+]C1CCC1{2°, strained} -> CC1CCC[CH+]1{2°, little strain} | 0:2-3>0:1
(c) **None.** Moving an H would only give another secondary cation.
? 1-(1-Methylcyclobutyl)ethanol is heated with {H2SO4} and gives 1,2-dimethylcyclopentene. Draw every step and label the shift. Which step decides the rate? | like PS5-24 4a
: Protonate, lose water, expand the ring, lose a proton. The loss of water forms the first cation. It is the slow step.
!draw CC(O)C1(C)CCC1{lp 2:2} + [H][OH2+]{lp 1:1} ->{fast} CC([OH2+])C1(C)CCC1{lp 2:1} + O{lp 0:2} | 0:2>1:0 1:0-1>1:1
!draw CC([OH2+])C1(C)CCC1{lp 2:1} ->{slow} C[CH+]C1(C)CCC1{2°} + O{lp 0:2} | 0:1-2>0:2
!draw C[CH+]C1(C)CCC1{2°} ->{1,2-alkyl shift} CC1CCC[C+]1C{3°, five-membered ring} | 0:2-4>0:1
!draw O{lp 0:2} + CC1([H])CCC[C+]1C ->{fast} [OH3+]{lp 0:1} + CC1=C(C)CCC1 | 0:0>1:2 1:1-2>1:1-6
? The ion {CH3CH2–C≡C−} can act as a nucleophile or as a base. Give one alkyl halide for each case, and all products. | like F25 2g
: **Nucleophile:** an unhindered halide without β-hydrogens, such as benzyl bromide. S_N2 makes a new C–C bond.
!draw CCC#[C-]{lp 3:1} + BrCc1ccccc1{lp 0:3} -> CCC#CCc1ccccc1 + [Br-]{lp 0:4} | 0:3>1:1 1:0-1>1:0
**Base:** a secondary halide, such as bromocyclohexane. E2 gives cyclohexene, and the alkyne comes back.
!draw BrC1CCCCC1 -> C1=CCCCC1 + CCC#C + [Br-]
? From propyne, make *trans*-2-hexene with a deuterium on each carbon of the double bond. | like F24 1a and F25 6c
: Count carbons: three are missing, so alkylate with a propyl halide. The *trans* shape and the two D atoms both come from the last step, lithium in {ND3}.
!draw CC#C ->{1. NaNH2 / 2. CH3CH2CH2Br} CC#CCCC ->{Li | ND3} C/C([2H])=C([2H])/CCC
