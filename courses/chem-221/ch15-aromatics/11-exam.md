# Exam-style problems | Modelled on Solomons, Chapter 15 · Positions, mechanisms, synthesis

## How to use this section
Each problem is new, but built like a problem at the end of Chapter 15. The code shows which one: `like S15.24` means problem 15.24. Synthesis "from benzene" is the classic question of this chapter, and it also appears in the Chem 221 problem sets that can be seen online. Write the reagents over the arrows and say where you separate isomers.

## [copy] What a full answer contains
### Mechanism
Electrophile :: Show how it forms
Arenium :: Draw the H on the *sp*^3 carbon and *all* resonance forms
Last step :: A base takes that H
### Position
Reason :: "donor, extra form with octets" or "acceptor, bad form"
Speed :: Compare with benzene
### Synthesis
Order :: Say why this step comes now
Separate :: *Ortho* from *para*

## [practice] Problems
? Give the main product or products of one substitution. (a) isopropylbenzene + {HNO3}, {H2SO4} (b) acetophenone + {Br2}, {FeBr3} (c) phenyl acetate + {Cl2}, {FeCl3} (d) 4-nitrotoluene + {HNO3}, {H2SO4}, heat (e) 4-hydroxybenzoic acid + {Br2} (1 equiv.) (f) *N*-phenylbenzamide, {C6H5CONHC6H5}, + {Br2}, {CH3CO2H} | like S15.20–15.22
: (a) *Para* (main) and *ortho*. (b) *Meta*. (c) *Para* to the O (and *ortho*). (d) *Ortho* to {CH3}. (e) *Ortho* to OH. (f) The ring on *nitrogen*, *para*.
!draw CC(C)c1ccc([N+](=O)[O-])cc1 // (a)
!draw CC(=O)c1cccc(Br)c1 // (b)
!draw CC(=O)Oc1ccc(Cl)cc1 // (c)
!draw Cc1ccc([N+](=O)[O-])cc1[N+](=O)[O-] // (d)
!draw O=C(O)c1ccc(O)c(Br)c1 // (e)
!draw O=C(Nc1ccc(Br)cc1)c1ccccc1 // (f)
? Write the mechanism for the acetylation of anisole with acetyl chloride and {AlCl3} at the *para* position. Show all resonance forms of the arenium ion and mark the best one. | like S15.33
: The acylium ion attacks. Four forms, the last one with octets everywhere. Then chloride (from {AlCl4−}) takes the H.
!draw CC(=O)Cl ->{AlCl3 | − AlCl4^−} C[C+]=O <-> CC#[O+]
!draw COC1=CC=CC=C1 + C[C+]=O{flip x} -> COC1=C[CH+]C([H])(C(C)=O)C=C1 | 0:4-5>1:1
!draw [OCH3]C1=C[CH+]C([H])(C(C)=O)C=C1 <-> [OCH3][C+]1C=CC([H])(C(C)=O)C=C1 <-> C[O+]=C1C=CC([H])(C(C)=O)C=C1{Best}

!draw C[O+]=C1C=CC([H])(C(C)=O)C=C1 ->{− H^+} COc1ccc(C(C)=O)cc1
? Start with benzene. Make (a) 4-bromobenzoic acid (b) 3-bromobenzoic acid (c) 1-butyl-3-chlorobenzene (d) 2-chloro-4-nitrotoluene. | like S15.24, 15.26
: (a) Methylate, brominate (separate), oxidize. (b) Methylate, oxidize, brominate. (c) Acylate, chlorinate, reduce. (d) Methylate, nitrate (separate), chlorinate: both groups direct to the same place.
!draw c1ccccc1 ->{CH3Cl | AlCl3} Cc1ccccc1 ->{Br2, FeBr3} Cc1ccc(Br)cc1
!draw Cc1ccc(Br)cc1 ->{1. KMnO4, HO^−, heat / 2. H3O^+} O=C(O)c1ccc(Br)cc1
!draw Cc1ccccc1 ->{1. KMnO4, HO^−, heat / 2. H3O^+} O=C(O)c1ccccc1 ->{Br2, FeBr3} O=C(O)c1cccc(Br)c1
!draw c1ccccc1 ->{butanoyl chloride | AlCl3} CCCC(=O)c1ccccc1
!draw CCCC(=O)c1ccccc1 ->{Cl2, AlCl3} CCCC(=O)c1cccc(Cl)c1
!draw CCCC(=O)c1cccc(Cl)c1 ->{Zn(Hg), HCl} CCCCc1cccc(Cl)c1
!draw Cc1ccccc1 ->{HNO3, H2SO4} Cc1ccc([N+](=O)[O-])cc1
!draw Cc1ccc([N+](=O)[O-])cc1 ->{Cl2, FeCl3} Cc1ccc([N+](=O)[O-])cc1Cl
? A student wants 3-nitropropylbenzene and plans: benzene, 1-chloropropane/{AlCl3}, then {HNO3}/{H2SO4}. Find both mistakes and give a plan that works. | like S15.28
: First, 1-chloropropane rearranges and gives *isopropyl*benzene. Second, an alkyl group directs *ortho/para*, not *meta*. Better: propanoyl chloride, {AlCl3}; then {HNO3}, {H2SO4} (the C=O directs *meta*); then Wolff–Kishner. (Zn and HCl would also reduce the nitro group.)
!draw CCC(=O)c1ccccc1 ->{HNO3, H2SO4} CCC(=O)c1cccc([N+](=O)[O-])c1
!draw CCC(=O)c1cccc([N+](=O)[O-])c1 ->{NH2NH2, KOH | heat} CCCc1cccc([N+](=O)[O-])c1
? 2-Methyl-4-phenyl-2-butanol and concentrated {H2SO4} give 1,1-dimethylindane, {C11H14}. Write the mechanism. | like S15.34, 15.37
: Protonate the OH, lose water: a tertiary cation. The ring attacks it within the same molecule and closes a ring of five. Then {H^+} leaves.
!draw CC(C)(O)CCc1ccccc1 ->{H^+ | − H2O} C[C+](C)CCc1ccccc1
!draw C[C+](C)CCc1ccccc1 -> CC1(C)CCC2=CC=C[CH+]C12[H] ->{− H^+} CC1(C)CCc2ccccc12
? Give the products and name the mechanism. (a) 4-Fluoronitrobenzene + sodium phenoxide (b) 4-bromotoluene + {NaNH2}, {NH3} (c) 1-bromo-2,6-dimethylbenzene + {NaNH2}, {NH3} (d) 2-chloropyridine + {CH3ONa} | like S15.41–15.44
: (a) SNAr: 4-nitrophenyl phenyl ether. (b) Benzyne: 3- and 4-methylaniline. (c) No reaction: no H next to Br. (d) SNAr: 2-methoxypyridine; the ring N takes up the charge.
!draw O=[N+]([O-])c1ccc(Oc2ccccc2)cc1 // (a)
!draw Cc1ccc(N)cc1 // (b)
!draw Cc1cccc(N)c1 // (b)
!draw COc1ccccn1 // (d)
? Toluene is sulfonated. At room temperature mostly *ortho* and *para* acids form. After a long time at 200 °C the *meta* acid is the main product. Explain. Then use {SO3H} to make 2-bromotoluene free of the *para* isomer. | like S15.51, 15.30
: Sulfonation is reversible. Cold: *kinetic* control, the {CH3} group makes the *o* and *p* ions form faster. Hot: *thermodynamic* control, the most stable acid collects, and that is *meta*. For 2-bromotoluene: block *para* with {SO3H}, brominate *ortho* to {CH3} (and *meta* to {SO3H}), then dilute acid and heat.
!draw Cc1ccccc1 ->{SO3, H2SO4} Cc1ccc(S(=O)(=O)O)cc1
!draw Cc1ccc(S(=O)(=O)O)cc1 ->{Br2, FeBr3} Cc1ccc(S(=O)(=O)O)cc1Br
!draw Cc1ccc(S(=O)(=O)O)cc1Br ->{dilute H2SO4 | heat} Cc1ccccc1Br
? Compounds A and B. Anisole + Li, {NH3}, ROH gives A ({C7H10O}). A + dilute acid gives B ({C6H8O}), which shows a strong UV band near 225 nm and an IR band at 1680 {cm^−1}. B + {(CH3)2CuLi}, then acid, gives C ({C7H12O}). Draw A, B and C. | like S15.47 · C is Honors
: **A** is 1-methoxy-1,4-cyclohexadiene, **B** 2-cyclohexenone (conjugated C=O). The cuprate adds to the far end of the C=C (1,4): **C** is 3-methylcyclohexanone.
!draw COc1ccccc1 ->{Li, NH3 | ROH} COC1=CCC=CC1{A} ->{H3O^+} O=C1C=CCCC1{B}
!draw O=C1C=CCCC1 ->{1. (CH3)2CuLi / 2. H3O^+} CC1CCCC(=O)C1{C}
? (a) Use the partial rate factors of toluene (42, 2.9, 53) to predict the ratio of 2,4- to 2,6-dimethylnitrobenzene in the nitration of 1,3-dimethylbenzene. (b) The experiment gives about 85 : 15. What does the model leave out? (c) The nitration of substituted benzenes has ρ = −6. How much faster or slower than benzene is the *meta* position of anisole (σ *meta* = +0.12)? | Honors
: (a) C4 (= C6), *ortho* to one and *para* to the other {CH3}: 42 × 53 = 2230, two places: 4450. C2, *ortho* to both: 42 × 42 = 1760, one place. Ratio 4450 : 1760, about **72 : 28**. (b) Crowding: the place between two groups is worse than two separate *ortho* effects suggest. (c) log f = (−6)(0.12) = −0.72, f = **0.19**: about five times *slower*. The {OCH3} group helps only *ortho* and *para*.
