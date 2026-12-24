# Exam-style problems | Modelled on Solomons, Chapter 13 · Resonance, 1,2/1,4, UV, Diels–Alder

## How to use this section
Each problem is new, but built like a problem at the end of Chapter 13. The code shows which one: `like S13.42` means problem 13.42. Work with a pencil: for a Diels–Alder product the drawing *is* the answer. Problem sets for Chem 221 that can be seen online ask for exactly these skills: HOMO and LUMO of a diene, the endo product, and barriers of rotation.

## [copy] What a full answer contains
### Diels–Alder
s-cis :: Draw the diene that way first
Wedges :: Outside and endo on one face
Chirality :: "racemic" or "*meso*"
Regio :: "ortho" or "para", with a reason
### Addition to dienes
Cation :: Both resonance forms, with arrows
Control :: Say *kinetic* or *thermodynamic* and compare hills or products
### Orbitals
Nodes :: ψ_k has k − 1; mark HOMO and LUMO

## [practice] Problems
? Draw the main product, with stereochemistry. (a) 2,3-dimethylbutadiene + dimethyl maleate (b) cyclopentadiene + dimethyl fumarate (c) (2*E*,4*E*)-2,4-hexadiene + dimethyl maleate (d) 1,3-cyclohexadiene + dimethyl acetylenedicarboxylate | like S13.42
: (a) *Cis*, *meso*. (b) One ester endo, one exo: *trans*, racemic. (c) All four groups on one face, *meso*. (d) A bicycle with two C=C.
!draw COC(=O)[C@H]1CC(C)=C(C)C[C@H]1C(=O)OC // (a)
!draw [CO2CH3][C@H]1[C@H]([CO2CH3])[C@H]2C=C[C@@H]1C2{at 1.05,-1.55,.39 .81,-.35,.33 .47,.04,-.81 1.33,.73,-1.34 -.57,.67,-.57 -1.42,-.14,-.27 -1.16,-.53,.69 -.14,.02,1.04 -.36,1.12,.55} // (b)
!draw COC(=O)[C@@H]1[C@H](C(=O)OC)[C@H](C)C=C[C@@H]1C // (c)
!draw [CO2CH3]C1=C([CO2CH3])C2CCC1C=C2{at 1.12,-.12,-1.77 .49,-.07,-.76 .74,-.48,.22 1.7,-1.1,.54 -.12,-.27,1.07 -.22,.97,1.16 -.5,1.44,.04 -.59,.52,-.78 -1.44,-.24,-.34 -1.19,-.65,.62} // (d)
? Which diene and which dienophile give each compound? (a) *trans*-4,5-dicyano-1,2-dimethylcyclohexene (b) all-*cis*-3,6-diphenyl-4-cyclohexene-1,2-dicarboxylic anhydride (c) 2-cyano-2-chloro-5-norbornene (d) 1,4-cyclohexadiene-1,2-dicarboxylic acid | like S13.43
: (a) 2,3-Dimethylbutadiene + fumaronitrile. (b) (1*E*,3*E*)-1,4-Diphenylbutadiene + maleic anhydride. (c) Cyclopentadiene + 2-chloroacrylonitrile. (d) Butadiene + acetylenedicarboxylic acid.
? 1-Vinylcyclohexene reacts with one equivalent of HBr. (a) Show all four possible protonations and choose the best cation. (b) Which product is the main one at −78 °C, which at 40 °C? (c) Draw an energy diagram for the last step. | like S13.29
: (a) {H+} on C2 of the ring gives a cation that is *tertiary* and allylic. {H+} on the {=CH2} end gives one that is secondary at both ends. {H+} on a middle carbon gives no allylic cation at all. So: C2 of the ring.
!draw C=CC1=CCCCC1 ->{H^+} C=C[C+]1CCCCC1 <-> [CH2+]C=C1CCCCC1
(b) −78 °C: Br on the tertiary carbon, next to the new H (1,2-product). 40 °C: the 1,4-product, whose C=C has three alkyl groups.
!draw C=CC1(Br)CCCCC1{1,2: cold} + BrCC=C1CCCCC1{1,4: warm}
(c) The cation in the middle. A lower hill to the 1,2-product, a higher hill to the deeper 1,4-product.
<svg xmlns="http://www.w3.org/2000/svg" width="440" height="230" viewBox="0 0 440 230" role="img" aria-label="From the allylic cation in the middle, the hill to the 1,2-product on the left is lower, but the 1,4-product on the right lies deeper" font-size="12.5" fill="var(--ink)"><path d="M42 158H60C93.3 158 100.7 50 134 50C170 50 178 84 214 84H232" fill="none" stroke="var(--arrow)" stroke-width="2.2" stroke-linejoin="round"/><path d="M196 84H214C251.8 84 260.2 30 298 30C334.9 30 343.1 186 380 186H398" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><text x="214" y="104" text-anchor="middle" font-size="12" font-weight="700">Allylic cation</text><text x="214" y="119" text-anchor="middle" font-size="12" font-weight="700">+ Br<tspan dy="-4.3" font-size="8.9">−</tspan></text><text x="60" y="178" text-anchor="middle" font-size="12" fill="var(--arrow)" font-weight="700">1,2-Product</text><text x="60" y="193" text-anchor="middle" font-size="12" fill="var(--arrow)" font-weight="700">made faster</text><text x="380" y="206" text-anchor="middle" font-size="12" fill="var(--move)" font-weight="700">1,4-Product</text><text x="380" y="221" text-anchor="middle" font-size="12" fill="var(--move)" font-weight="700">more stable</text><text x="134" y="40" text-anchor="middle" font-size="11.5" fill="var(--arrow)">Lower hill</text><text x="298" y="20" text-anchor="middle" font-size="11.5" fill="var(--move)">Higher hill</text></svg>

? Order these dienes by speed with maleic anhydride and explain in one sentence each: 1,3-butadiene, 2-methoxybutadiene, cyclopentadiene, 3-methylenecyclohexene, (2*Z*,4*Z*)-2,4-hexadiene. | like S13.39
: **Cyclopentadiene** (fixed s-cis) > **2-methoxybutadiene** (a donor lifts the HOMO) > **butadiene** > **(2*Z*,4*Z*)-hexadiene** (two {CH3} groups inside, almost no s-cis form) > **3-methylenecyclohexene** (fixed s-trans, cannot react).
? Compounds P and Q have the formula {C8H12}, and both take up two {H2} to give ethylcyclohexane. P absorbs at 230 nm (ε = 8,500), Q shows nothing above 200 nm. Ozone and {(CH3)2S} turn both into formaldehyde and one other compound. A solution of P in a 1.00 cm cell has A = 0.34 at 230 nm. (a) Suggest P and one possible Q. (b) Calculate λ_{max} of P with the Woodward–Fieser rules. (c) What is the concentration of P? | like S13.24, Practice 13.7 · (b) Honors
: (a) Both have one ring and two C=C, one of them a {=CH2}. P is conjugated: **1-vinylcyclohexene**. Q has the two C=C apart: **4-vinylcyclohexene**. (b) The two C=C are not in one ring: 217. There is one ring bond on C1 of the ring and one on C2: 2 × 5. Total **227 nm**, close to 230. (c) 0.34/8,500 = **4.0 × 10^−5 M**.
!draw C=CC1=CCCCC1{P} + C=CC1CCC=CC1{Q}
? (2*E*,4*E*)-1-Chloro-2,4-hexadiene is dissolved in warm water. (a) Draw all resonance structures of the cation. (b) Which is the best one? (c) Draw the three alcohols. Which one should be the main product after a long time in acid? | like S13.31, 13.57
: (a) The charge can sit on C1, C3 and C5. (b) On C5 it is secondary and the two C=C are conjugated.
!draw C/C=C/C=C/[CH2+] <-> C/C=C/[CH+]C=C <-> C[CH+]/C=C/C=C{Best}
(c) Attack at C1, C3 or C5. After a long time (equilibrium) the *conjugated* dienes win. Of these, 2,4-hexadien-1-ol has the more substituted C=C bonds and is the main product.
!draw C/C=C/C=C/CO{C1} + C/C=C/C(O)C=C{C3} + CC(O)/C=C/C=C{C5}
? Work backwards. (a) A diene A and ethyl acrylate give B. {O3}, then {(CH3)2S} turn B into {CH3COCH2CH(CO2C2H5)CH2CH2COCH3}. What are A and B? (b) A hydrocarbon D, {C9H14}, turns into its isomer C when it is heated alone. {H2} and a catalyst turn D into nonane. C takes up only one {H2}. Suggest D and C. | like S13.49 · (b) Honors
: (a) Join the two C=O carbons with a C=C. This gives a ring of six with two {CH3} groups on the C=C. **B = ethyl 3,4-dimethyl-3-cyclohexenecarboxylate, A = 2,3-dimethylbutadiene.**
!draw CC1=C(C)CC(C(=O)OCC)CC1 ->{1. O3 / 2. (CH3)2S} CC(=O)CCC(CC(C)=O)C(=O)OCC
(b) {C9H14} has three degrees of unsaturation. D is an open chain with three C=C. C has only one C=C left, so it has *two rings*: an intramolecular Diels–Alder reaction. **D = 1,3,8-nonatriene.** The chain of three {CH2} groups gives the five-membered ring.
!draw C=C/C=C/CCCC=C ->{heat} C1=CC2CCCC2CC1
? Make dimethyl *cis*-cyclohexane-1,2-dicarboxylate from 1,4-butanediol and dimethyl maleate. | like S13.18, 13.48
: The diene comes from the diol by a double elimination. A strong base alone cannot remove OH, so make tosylates first. Then Diels–Alder, then {H2}.
!draw OCCCCO ->{1. TsCl (2 equiv.), pyridine / 2. KOC(CH3)3} C=CC=C
!draw C=CC=C ->{dimethyl maleate | heat} COC(=O)[C@H]1CC=CC[C@H]1C(=O)OC ->{H2 | Pd/C} COC(=O)[C@H]1CCCC[C@H]1C(=O)OC
? 2-(Trimethylsilyloxy)-1,3-butadiene reacts with methyl vinyl ketone in the presence of {AlCl3}. Dilute acid then removes the silyl group. (a) Give the product and explain the position of the groups with resonance structures *and* with orbitals. (b) Why does {AlCl3} make the reaction faster *and* more selective? | like S13.54 · Honors
: (a) The donor on C2 makes **C1** rich in electrons. In orbital language, the HOMO has its largest lobe there. The poor end of the ketone is the {CH2=} carbon, the largest lobe of the LUMO. They join: "para". The silyl enol ether becomes a ketone in acid.
!draw C=C([OSiR3])C=C + C=CC(C)=O ->{AlCl3} CC(=O)C1CC=C([OSiR3])CC1

!draw CC(=O)C1CC=C([OSiR3])CC1 ->{H3O^+} CC(=O)C1CCC(=O)CC1

(b) {AlCl3} sits on the C=O oxygen. The LUMO of the ketone drops, the gap to the HOMO of the diene shrinks: faster. At the same time the C=O pulls harder, so the two C=C carbons become more different: larger lobe on the {CH2}, smaller one next to the C=O. The preference for one direction grows.
