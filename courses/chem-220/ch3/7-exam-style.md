# Exam-style problems | New problems, modelled on your exams and problem sets

## How to use this section
Each problem is new, but it has the form, the difficulty and the traps of a real one. The code beside the answer button names its model: **F25 2d** is the 2025 final, problem 2d. **E1** and **E2** are the midterms, **PE** a practice exam and **PS** a problem set.

## [copy] What the keys look for
### Acidity questions
Rank pK_a :: Acid 5 < alcohol near F or Cl 12 to 14 < alcohol 16 < alkyne 25 < plain C–H 50
Rank bases :: Rank their conjugate acids, then reverse
"explain" :: Draw the resonance forms of *both* conjugate bases; the drawings carry the points
### Mechanism and energy
Each step :: Lone pairs, charges, arrows from electrons
Energy diagram :: One hill per step; mark the highest as rate-determining

## [practice] Problems
? Rank the marked hydrogens by pK_a, from the lowest to the highest. The letters mark the atom that carries the H. | like F25 2d
!draw OCC(F)(F)CC(CCO)(C#C)C(=O)O{tag 0:a,7:e,9:b,11:c,14:d}
: **d < a < b < c < e.** The carboxylic acid (about 5) shares its charge between two oxygens. Of the two alcohols, **a** has two fluorines nearby that pull on the charge (about 13), and **b** has none (16). The alkyne follows (25), and the plain {CH2} is hopeless (about 50).
? Rank as bases, 1 = strongest: acetate, phenoxide, *tert*-butoxide, {HC≡C−}. | like F24 2a
: Conjugate acids: acetic acid 4.8, phenol 10, *tert*-butyl alcohol 18, ethyne 25. The weakest acid has the strongest base: 1. {HC≡C−}, 2. *tert*-butoxide, 3. phenoxide, 4. acetate.
? The {CH2} hydrogens of ethyl acetoacetate, {CH3COCH2CO2C2H5}, have a pK_a of 11. Those of acetone have 19. Explain with structures. | like E1-26 2e
: Both conjugate bases move their charge onto oxygen. Acetone can do it onto one oxygen. Here there are two C=O groups, one on each side, so there is one more good contributor, and the charge is spread further.
!draw CC(=O)[CH-]C(=O)OCC{lp 2:2,3:1,5:2} <-> CC([O-])=CC(=O)OCC{lp 2:3,5:2} <-> CC(=O)C=C([O-])OCC{lp 2:2,5:3} | 0:3>0:1-3 0:1-2>0:2
? Which phenol loses its proton more easily, 3-hydroxyacetophenone or 4-hydroxyacetophenone? Justify your choice with resonance structures. | like E1-25 2g
!draw Oc1cccc(C(C)=O)c1{3-} + Oc1ccc(C(C)=O)cc1{4-}
: The **4-isomer** (8.0 against 9.2). The charge of a phenoxide reaches the ortho and para carbons. In the 4-isomer the C=O group sits on the para carbon and can take the charge onto its own oxygen. In the 3-isomer it sits on a meta carbon, where the charge never arrives.
!draw [O-]c1ccc(C(C)=O)cc1{lp 0:3} <-> O=C1C=CC(=C(C)[O-])C=C1{One more contributor, with − on O; lp 0:2,7:3}
? Can sodium ethoxide deprotonate 1-butyne to a useful extent? Calculate K. Name a base that can. | like problem set work on alkynides
: The acid on the left is the alkyne (25), on the right ethanol (16). K = 10^{16 − 25} = **10^−9**: no. {NaNH2} works, because {NH3} has a pK_a of 38: K = 10^13.
? 1-Methylcyclohexanol reacts with HBr to give 1-bromo-1-methylcyclohexane. Draw the full mechanism and an energy diagram. Mark the rate-determining step. | like F25 3b
: Protonate, lose water, add bromide.
!draw CC1(O)CCCCC1{lp 2:2} + [H]Br{lp 1:3} ->{fast} CC1([OH2+])CCCCC1{lp 2:1} + [Br-]{lp 0:4} | 0:2>1:0 1:0-1>1:1
!draw CC1([OH2+])CCCCC1{lp 2:1} ->{slow} C[C+]1CCCCC1 + O{lp 0:2} | 0:1-2>0:2
!draw C[C+]1CCCCC1 + [Br-]{lp 0:4} ->{fast} CC1(Br)CCCCC1{lp 2:3} | 1:0>0:1
!draw energy 0:ROH 6:TS1 -1:ROH2^+ 21:TS2 12:R^+ 15:TS3 -5:RBr {Step 2 is rate-determining}
