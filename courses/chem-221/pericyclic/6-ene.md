# Ene reactions, and loss of small molecules | Six electrons with a hydrogen in the ring

## The ene reaction
Take a Diels–Alder reaction and replace one C=C of the diene by a **C–H bond**. An alkene with an allylic H (the *ene*) meets a C=C, C=O or O=O (the *enophile*). Six electrons go around, the H jumps over, a C–C bond forms, and the C=C moves:

!draw CC(C)=C{The ene ; H on the CH_3} + O=CC(=O)OC{The enophile} ->{Lewis acid} CC(=C)CC(O)C(=O)OC

- Six electrons, all on one face: allowed with heat.
- A C–H bond is stronger than a π bond, so it needs more heat than a Diels–Alder reaction (200 °C and more), or a **Lewis acid** such as {(CH3)2AlCl} with an aldehyde.
- Inside one molecule it is easy. Menthol is made in this way, thousands of tons per year: citronellal closes to a ring with {ZnBr2}, and all three big groups go to equatorial places. Hydrogenation then finishes it.
!draw C[C@@H](CC=O)CCC=C(C)C{(R)-Citronellal} ->{ZnBr2} C[C@@H]1CC[C@@H](C(C)=C)[C@H](O)C1{Isopulegol}
!draw C[C@@H]1CC[C@@H](C(C)=C)[C@H](O)C1 ->{H2, Ni} C[C@@H]1CC[C@@H](C(C)C)[C@H](O)C1{(−)-Menthol}
- **Singlet oxygen** is a very good enophile. It turns alkenes into allylic hydroperoxides, one reason why oils go bad in light.

## Losing a small molecule through a ring
Run an ene-like reaction backwards, and a molecule falls into two pieces, without any base. You know several of these from other chapters. All are **syn**, because H and leaving group sit on the same side in the ring:

!copy
| Reaction | Ring | Lost | Temperature |
|---|---|---|---|
| **Ester pyrolysis** | 6 | {CH3CO2H} | 400–500 °C |
| **Xanthate** (Chugaev) | 6 | COS + {CH3SH} | 150–200 °C |
| **Amine oxide** (Cope elimination) | 5 | {R2NOH} | 100–150 °C |
| **Sulfoxide** | 5 | RSOH | 80–150 °C |
| **Selenoxide** | 5 | RSeOH | 25 °C |

!draw CCC(C)[N+](C)(C)[O-] ->{120 °C} C=CCC + CN(C)O
The rings of five have six electrons as well: C–H, C–N and a lone pair on O.

### Worked example: Why *syn* matters
In a six-membered ring with the leaving group, E2 needs an H that is *anti*. A pyrolysis needs one that is ***syn***. So the two methods can give *different* alkenes from the same alcohol. *trans*-2-Methylcyclohexyl acetate at 450 °C can lose a *syn* H from C6, and also the H on C2, which is *syn* to the acetate here. The tosylate of the same alcohol, with a strong base, can only lose H from C6.

## Loss of carbon dioxide
A β-keto acid loses {CO2} on gentle heating, again through a ring of six atoms with six electrons. An *enol* forms first (Chapter 18):
!draw CC(=O)CC(=O)O ->{80 °C | − CO2} C=C(C)O{Enol} ->{} CC(C)=O

## Hydrogen from diimide
Diimide, HN=NH, hands over *both* its H atoms at once, to one face of a C=C, and becomes {N2}. Six electrons. It reduces C=C and C≡C but leaves N–O, S–S and C–Br bonds alone, which hydrogen on palladium would attack. With D in place of H you can *see* that it is *syn*:
!draw OC(=O)/C=C\C(=O)O{Maleic acid} ->{DN=ND | − N2} OC(=O)[C@@H]([2H])[C@@H]([2H])C(=O)O{Meso only}

## Common confusions | Why each one is tempting
- **The ene reaction moves the methyl group.** Only an *H* moves, and the C=C shifts by one place.
- **Pyrolysis is E1 because of the high temperature.** No carbocation, no rearrangement. That is its great advantage.
- **Cope *elimination* and Cope *rearrangement*.** Same chemist, two reactions.
- **"*syn* elimination gives the *cis* alkene."** *syn* describes H and the leaving group, not the product.

## [copy] In your notebook
### Ene reaction (wide)
!draw CC(C)=C{Ene} + O=CC(=O)OC{Enophile} ->{Lewis acid} CC(=C)CC(O)C(=O)OC
Moves :: H to the enophile, C=C by one place
### *Syn* eliminations
Acetate :: 450 °C, ring of six
Amine oxide :: 120 °C, ring of five
Selenoxide :: 25 °C, ring of five
No cation :: No rearrangement
Diimide :: *Syn* {H2}

## [practice] Check yourself | Try first, then open the answer
? Propene and maleic anhydride react at 220 °C in an ene reaction. Draw the product.
: The H of the {CH3} group goes to one carbon of the C=C, the end carbon of propene to the other.
!draw C=CC + O=C1C=CC(=O)O1 ->{220 °C} C=CCC1CC(=O)OC1=O
? 3,3-Dimethyl-2-butanol gives rearranged alkenes with hot sulfuric acid. How could you make 3,3-dimethyl-1-butene from it?
: Through a *syn* elimination without a cation: make the acetate and heat it to 450 °C, or make the xanthate and heat it to 200 °C.
!draw CC(O)C(C)(C)C ->{1. (CH3CO)2O / 2. 450 °C} C=CC(C)(C)C
? Which alkene forms from (2*R*,3*S*)-3-phenyl-2-butyl(dimethyl)amine oxide depends on the shape of a ring of five. Is the elimination *syn* or *anti*, and is it stereospecific?
: ***syn***, and yes, stereospecific: each diastereomer of the amine oxide gives a different alkene (*E* or *Z*) if the H on C3 is lost.
? Cyclohexene and singlet oxygen give one product. Draw it.
: An ene reaction: the O–O bonds to C1, the H of C3 goes to the outer O, and the C=C moves to C2–C3.
!draw C1=CCCCC1 ->{^1O2} OOC1C=CCCC1
