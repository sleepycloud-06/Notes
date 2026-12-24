# Building with the Diels–Alder reaction | Solomons 13.10D, Honors · See the ring, find the pieces

## Finding it backwards | Solomons 13.10D
When you see a six-membered ring with *one C=C*, think of Diels–Alder first. Number the ring so that the C=C is 2–3. Then cut the two bonds across from it:

<svg xmlns="http://www.w3.org/2000/svg" width="430" height="150" viewBox="0 0 430 150" role="img" aria-label="Working backwards: number the cyclohexene so that the double bond is 2,3; cut the bonds 4-5 and 6-1 and draw double bonds 1,2, 3,4 and 5,6" font-size="12.5" fill="var(--ink)"><path d="M82 32L45.6 53" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M45.6 53L45.6 95" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M50 58L50 90" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M45.6 95L82 116" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M82 116L118.4 95" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M118.4 95L118.4 53" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M118.4 53L82 32" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="82" y="23.2" text-anchor="middle" font-size="11.5" fill="var(--muted)">1</text><text x="34.4" y="50.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">2</text><text x="34.4" y="105.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">3</text><text x="82" y="133.2" text-anchor="middle" font-size="11.5" fill="var(--muted)">4</text><text x="129.6" y="105.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">5</text><text x="129.6" y="50.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">6</text><path d="M94.2 95.1L106.2 115.9" fill="none" stroke="var(--arrow)" stroke-width="2" stroke-dasharray="4 3"/><path d="M94.2 52.9L106.2 32.1" fill="none" stroke="var(--arrow)" stroke-width="2" stroke-dasharray="4 3"/><path d="M170 71L226 71" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M170 77L226 77" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M220 65L232 74L220 83" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="200" y="60" text-anchor="middle" font-size="11.5" fill="var(--arrow)">cut 4–5, 6–1</text><path d="M312 32L275.6 53" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M309.9 38.3L282.2 54.3" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M275.6 53L275.6 95" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M275.6 95L312 116" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M282.2 93.7L309.9 109.7" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M372.4 95L372.4 53" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M368 90L368 58" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="312" y="23.2" text-anchor="middle" font-size="11.5" fill="var(--muted)">1</text><text x="264.4" y="50.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">2</text><text x="264.4" y="105.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">3</text><text x="312" y="133.2" text-anchor="middle" font-size="11.5" fill="var(--muted)">4</text><text x="383.6" y="105.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">5</text><text x="383.6" y="50.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">6</text></svg>

The two carbons opposite the C=C were the dienophile. They should carry an acceptor. If they do not, look for a way to make them carry one.

### Worked example: *cis*-4,5-Dimethylcyclohexene
Cutting gives butadiene and *cis*-2-butene. But an alkene without an acceptor hardly reacts. **Trick:** use a dienophile with C=O groups, and turn them into {CH3} later.
!draw C=CC=C + O=C1C=CC(=O)O1 ->{heat} O=C1OC(=O)[C@H]2CC=CC[C@@H]12{Cis}
!draw O=C1OC(=O)[C@H]2CC=CC[C@@H]12 ->{1. LiAlH4 / 2. H3O^+} OC[C@@H]1CC=CC[C@@H]1CO
!draw OC[C@@H]1CC=CC[C@@H]1CO ->{TsCl | pyridine} Cc1ccc(cc1)S(=O)(=O)OC[C@@H]1CC=CC[C@@H]1COS(=O)(=O)c1ccc(C)cc1{Ditosylate} 
The ditosylate and {LiAlH4} give the target: hydride replaces each OTs (Chapter 12). *cis* stays *cis* all the way.

## The C=C is a present | Solomons 13.10, extended
The new C=C is ready for everything you learned in Chapter 8:

!copy
| Reagent | You get |
|---|---|
| {H2}, Pd/C | Cyclohexane ring, *without* a C=C |
| {OsO4} or *m*CPBA | Diol, epoxide |
| 1. {O3} 2. {(CH3)2S} | A chain with **two C=O groups, six atoms apart** |
| 1. {BH3} 2. {H2O2}, {HO−} | Alcohol |

So two more patterns point to Diels–Alder: a saturated cyclohexane with neighboring groups on it, and a **1,6-dicarbonyl compound**.

!draw COC(=O)[C@H]1CC=CC[C@H]1C(=O)OC ->{1. O3 / 2. (CH3)2S} COC(=O)[C@H](CC=O)[C@H](CC=O)C(=O)OC

## Dienes and dienophiles in disguise | Honors
**A diene with two donors.** 1-Methoxy-3-(trimethylsilyloxy)butadiene, *Danishefsky’s diene*, reacts fast and always with the same end. Acid then removes the silyl group and methanol, and a **cyclohexenone** is left:
!draw CO/C=C/C([OSiR3])=C{Danishefsky's diene} + C=CC(=O)OC ->{1. heat / 2. H3O^+} COC(=O)C1C=CC(=O)CC1
!cap The donors on C1 and C3 both make C4 rich, so the ester ends up next to the old C1.

**Ketene is a trap.** {CH2=C=O} looks like a good dienophile, but it does something else with dienes, a [2+2] addition. Use a *masked* ketene, 2-chloroacrylonitrile, and turn {C(Cl)(CN)} into C=O with base afterwards. In the same spirit nitroethene stands for a ketone, and phenyl vinyl sulfone for ethene.

## Other atoms in the ring | Honors
The dienophile does not have to be C=C. **C=O, C=N, N=O, N=N** and even {O=O} react as well (*hetero-Diels–Alder*):
!draw CO/C=C/C([OSiR3])=C + O=Cc1ccccc1 ->{1. ZnCl2 / 2. H3O^+} O=C1C=COC(c2ccccc2)C1{A dihydropyranone}

!draw C1=CCC=C1 + O=O{Singlet} ->{light, dye} C1=CC2CC1OO2{Endoperoxide; at -.56,-.15,-1.01 -1.1,-.38,-.11 -.43,.05,.79 .04,1.05,.29 .44,.42,-.67 1.11,-.37,-.15 .51,-.62,.86}
The first one is a short way to six-membered sugars. The second one happens in nature, too: many mushrooms contain the endoperoxide of their sterol.

## Diene and dienophile in one molecule | Honors
Join them by a chain of three or four atoms, and two rings form at once. The partners cannot lose each other, so the reaction is faster, and simple alkenes will do.
!draw C(=C/C(=O)OC)\CCC/C=C/C=C ->{150 °C} COC(=O)C1CC=CC2CCCC12{Two rings, three stereocenters}
Count the atoms of the chain between them: three give a five-membered ring, four a six-membered one. The chain also fixes the direction, so "ortho or para" is no longer a question. Nature uses the reaction in the same way: some fungi make lovastatin, a cholesterol drug, with an enzyme that folds a triene for it.

## One enantiomer | Honors
Two flat molecules give a racemate. To favor one face you need something chiral near the C=O of the dienophile:

- **A chiral auxiliary:** a chiral piece, bound as an amide and removed afterwards (Evans).
- **A chiral Lewis acid** (Corey): it lowers the LUMO *and* covers one face.
- **A chiral amine** (MacMillan, 2000). It turns an enal for a moment into an *iminium ion*, {C=N^+}. This lowers the LUMO just like a Lewis acid, and the amine covers one face. No metal is needed:
!draw C1=CCC=C1 + O=C/C=C/c1ccccc1 ->{chiral amine (5%) / CH3OH, H2O} [CHO][C@H]1[C@H]([Ph])[C@H]2C=C[C@@H]1C2{+ exo isomer, both 93% ee; at 1.05,-1.55,.39 .81,-.35,.33 .47,.04,-.81 1.33,.73,-1.34 -.57,.67,-.57 -1.42,-.14,-.27 -1.16,-.53,.69 -.14,.02,1.04 -.36,1.12,.55}
This was one of the first examples of **organocatalysis**, for which Benjamin List and David MacMillan received the Nobel Prize in 2021.

## Common confusions | Why each one is tempting
- **Cutting the bonds next to the C=C.** Cut the ones *one step further*: 4–5 and 6–1.
- **Using 2-butene or propene as a dienophile.** Too slow. Install an acceptor and change it later.
- **Forgetting that ozone opens the ring.** Number the carbons, or one gets lost.
- **Making a ring of five.** A Diels–Alder reaction always makes a ring of *six*. The five-membered ring in the bicycle was there before.

## [copy] In your notebook
### Backwards (wide)
<svg xmlns="http://www.w3.org/2000/svg" width="430" height="150" viewBox="0 0 430 150" role="img" aria-label="Working backwards: number the cyclohexene so that the double bond is 2,3; cut the bonds 4-5 and 6-1 and draw double bonds 1,2, 3,4 and 5,6" font-size="12.5" fill="var(--ink)"><path d="M82 32L45.6 53" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M45.6 53L45.6 95" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M50 58L50 90" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M45.6 95L82 116" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M82 116L118.4 95" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M118.4 95L118.4 53" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M118.4 53L82 32" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="82" y="23.2" text-anchor="middle" font-size="11.5" fill="var(--muted)">1</text><text x="34.4" y="50.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">2</text><text x="34.4" y="105.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">3</text><text x="82" y="133.2" text-anchor="middle" font-size="11.5" fill="var(--muted)">4</text><text x="129.6" y="105.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">5</text><text x="129.6" y="50.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">6</text><path d="M94.2 95.1L106.2 115.9" fill="none" stroke="var(--arrow)" stroke-width="2" stroke-dasharray="4 3"/><path d="M94.2 52.9L106.2 32.1" fill="none" stroke="var(--arrow)" stroke-width="2" stroke-dasharray="4 3"/><path d="M170 71L226 71" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M170 77L226 77" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M220 65L232 74L220 83" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><text x="200" y="60" text-anchor="middle" font-size="11.5" fill="var(--arrow)">cut 4–5, 6–1</text><path d="M312 32L275.6 53" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M309.9 38.3L282.2 54.3" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M275.6 53L275.6 95" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M275.6 95L312 116" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M282.2 93.7L309.9 109.7" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M372.4 95L372.4 53" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M368 90L368 58" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="312" y="23.2" text-anchor="middle" font-size="11.5" fill="var(--muted)">1</text><text x="264.4" y="50.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">2</text><text x="264.4" y="105.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">3</text><text x="312" y="133.2" text-anchor="middle" font-size="11.5" fill="var(--muted)">4</text><text x="383.6" y="105.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">5</text><text x="383.6" y="50.7" text-anchor="middle" font-size="11.5" fill="var(--muted)">6</text></svg>

Sign 1 :: Cyclohexene
Sign 2 :: Cyclohexane with neighboring groups: add a C=C in your mind
Sign 3 :: 1,6-Dicarbonyl: cyclohexene + {O3}
{CH3} on C4, C5 :: From C=O: {LiAlH4}, TsCl, {LiAlH4}
### Honors
Two donors :: Danishefsky’s diene gives cyclohexenones
Hetero :: C=O gives a ring with O
In one molecule :: Chain of 3 gives 5 + 6 ring

## [practice] Check yourself | Try first, then open the answer
? Which diene and dienophile would you use for (a) 4-cyclohexene-1,2-dicarbonitrile, *trans* (b) 5-norbornene-2-carbaldehyde (c) 1,2-dimethyl-4-nitrocyclohexene?
: (a) Butadiene + fumaronitrile (*E*). (b) Cyclopentadiene + acrolein. (c) 2,3-Dimethylbutadiene + nitroethene.
? How would you make cyclohexanecarboxylic acid from butadiene?
: Butadiene + acrylic acid (or its ester, then {H3O+}): 3-cyclohexenecarboxylic acid. Then {H2}, Pd/C.
? Make hexanedial from two compounds with two and four carbons.
: Butadiene + ethene (heat, pressure) gives cyclohexene. 1. {O3} 2. {(CH3)2S}. In a laboratory you would simply buy cyclohexene.
? What does 1,3,9-decatriene give when it is heated? How large are the rings?
: The chain between diene and alkene has four {CH2} groups. Intramolecular Diels–Alder: two six-membered rings that share a bond, 1,2,3,4,4a,5,6,8a-octahydronaphthalene (*cis* and *trans*).
!draw C=C/C=C/CCCCC=C ->{heat} C1=CC2CCCCC2CC1
? Danishefsky’s diene reacts with benzaldehyde and {ZnCl2}. Which atom of the aldehyde bonds to the {CH2} end of the diene? | Honors
: The carbon. The {CH2} end (C4) is the rich end of the diene, and the carbonyl carbon the poor end of C=O. The oxygen bonds to the carbon that carries the {OCH3}.
