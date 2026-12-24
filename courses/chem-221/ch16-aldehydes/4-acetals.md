# Two alcohols: acetals, a helmet for C=O | Solomons 16.7B–C · Made in acid, broken by acid and water

## The second half | Solomons 16.7B
With acid and more alcohol a hemiacetal goes on. Its OH takes a proton and leaves as water. What remains is a cation, but a good one, because the neighboring oxygen shares its lone pair:

!draw CCC(O)OC{lp 3:2} ->{H^+} CCC([OH2+])OC{lp 4:2} <=> CC[CH+]OC{lp 3:2} <-> CCC=[O+]C{lp 3:1} | 1:4>1:2-4~-0.6 1:2-3>1:3
!draw CO{lp 1:2} + CCC=[O+]C{lp 3:1; rot -60} <=> CCC(OC)[OH+]C ->{− H^+} CCC(OC)OC{An acetal} | 0:1>1:2 1:2-3>1:3

The second form of the cation has a plus on oxygen, but every atom has its octet. This is the **oxocarbenium ion**. You will see it everywhere in sugar chemistry.

**Why only acid?** Look at the step where water leaves. In base the leaving group would have to be {HO−}, and it does not leave. So base makes hemiacetals, but never acetals. Turned around, this is the most useful fact of the section: **acetals are stable to base.**

## Who wins? The water decides | Solomons 16.7B
!eq {R2C=O} + 2 R′OH <=> {R2C(OR′)2} + {H2O}

Every step is reversible, so you steer with the amounts:

- **To make the acetal:** use the alcohol in large excess, or take the water out as it forms (boil it off with toluene, or add a drying agent).
- **To get the C=O back:** use a lot of water and a drop of acid.

Aldehydes give acetals easily. Ketones do so badly with simple alcohols, because three molecules become two and the product is crowded. The cure is a **diol**. Then two molecules become two:

!draw O=C1CCCCC1 + OCCO <=>{TsOH | − H2O} C1CCC2(CC1)OCCO2{A cyclic acetal}

1,2-Ethanediol gives a ring of five, 1,3-propanediol a ring of six.

## A helmet for the C=O | Solomons 16.7C
A C=O is attacked by almost every nucleophile. If you want to work on another part of the molecule, cover it first. An acetal is two ethers, and ethers are left alone by bases, hydrides and Grignard reagents.

**Example.** Reduce only the *ester*, although the ketone is more reactive:

!draw CC(=O)c1ccc(C(=O)OC)cc1 ->{HOCH2CH2OH | TsOH, − H2O} COC(=O)c1ccc(C2(C)OCCO2)cc1{Helmet on}
!draw COC(=O)c1ccc(C2(C)OCCO2)cc1 ->{1. LiAlH4 / 2. H2O} OCc1ccc(C2(C)OCCO2)cc1
!draw OCc1ccc(C2(C)OCCO2)cc1 ->{H3O^+} CC(=O)c1ccc(CO)cc1{Helmet off}

| An acetal survives | An acetal breaks in |
|---|---|
| {LiAlH4}, {NaBH4} | {H3O+}, even dilute |
| RMgX, RLi, NaH | Acid and water of any kind |
| {H2} and a catalyst, {HO−} and heat | (Acid with a dry alcohol only exchanges the OR groups) |

THP and MOM ethers, the covers for alcohols in [Chapter 11](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch11-alcohols.html#s6), are acetals, too. That is why acid takes them off.

### Worked example: A Grignard reagent that carries a C=O
Make 4-hydroxy-4-phenylbutanal from 3-bromopropanal and benzaldehyde.

The plan is {BrMgCH2CH2CHO} + {C6H5CHO}. But a Grignard reagent with an aldehyde in it would attack itself. So: helmet, magnesium, addition, helmet off.

!draw BrCCC=O ->{HOCH2CH2OH | TsOH} BrCCC1OCCO1
!draw BrCCC1OCCO1 ->{Mg | ether} Br[Mg]CCC1OCCO1
!draw Br[Mg]CCC1OCCO1 ->{1. C6H5CHO / 2. H3O^+} O=CCCC(O)c1ccccc1

The {H3O+} at the end does two jobs, the workup and the removal of the acetal. (Section 3 tells you what the product does next: the OH on C4 closes a ring of five with the CHO.)

## Which OH, which C=O? | Honors
- **Two C=O groups, one equivalent of diol:** the aldehyde takes it, the ketone stays free. It is the same order of reactivity as in section 1.
- **Three OH groups, one C=O:** acetone prefers a ring of **five** from a 1,2-diol. The product is called an *acetonide*. Aldehydes such as benzaldehyde prefer a ring of **six** from a 1,3-diol. Why the difference? In a chair one group on the acetal carbon must be axial. For an aldehyde that is only H, for acetone it would be a {CH3}.

!draw OCC(O)CCO + CC(C)=O ->{TsOH} CC1(C)OCC(CCO)O1{Five}
!draw OCC(O)CCO + O=Cc1ccccc1 ->{TsOH} OCC1CCOC(c2ccccc2)O1{Six}

- **On a ring** only *cis* neighbors (or two equatorial *trans* neighbors) can hold a ring of five. So acetone tells *cis*- from *trans*-1,2-cyclopentanediol: only the *cis* isomer reacts.

### Worked example: Take a natural acetal apart | Honors
The olive fly attracts its partner with this molecule. What do you get with {H3O+}?

!draw C1CCC2(OC1)CCCCO2{The pheromone of the olive fly; mark 3} ->{H3O^+} OCCCCC(=O)CCCCO

Find the carbon with two oxygens. It is where the two rings meet. This was the C=O, and its two oxygens were the OH groups: 1,9-dihydroxy-5-nonanone. In the favored shape of this *spiroketal* each oxygen is axial on the other ring. The anomeric effect works twice.

## Common confusions | Why each one is tempting
- **Acetal with base.** No acid, no acetal. {RO−} gives only the hemiacetal.
- **{H3O+} to *make* an acetal.** Too much water. Write TsOH, {H2SO4} (cat.) or dry HCl.
- **"The acetal protects against everything."** Not against acid. Do the acid steps before the helmet goes on or after it comes off.
- **Forgetting that the workup {H3O+} removes it.** Often this is planned. If you need the acetal later, work up with water only.
- **One OR from the diol on each of two molecules.** A diol wraps around *one* C=O.

## [copy] In your notebook
### Acetal in acid: add, lose water, add again (wide)
!draw CC(=O)C ->{CH3OH, H^+} CC(O)(C)OC{Hemiacetal} ->{H^+ | − H2O} CC(C)=[O+]C{Oxocarbenium}
!draw CC(C)=[O+]C ->{CH3OH | − H^+} CC(C)(OC)OC{Acetal}
### Steering
Make it :: Excess of alcohol or diol, take {H2O} away
Break it :: {H3O+}, much water
### The helmet (wide)
Survives :: {LiAlH4}, RMgX, RLi, NaH, {HO−}
Breaks :: Any aqueous acid
### Honors
Acetone :: Ring of 5 from a 1,2-diol
Benzaldehyde :: Ring of 6 from a 1,3-diol

## [practice] Check yourself | Try first, then open the answer
? Give the products. (a) butanal + excess {CH3OH}, HCl (b) cyclopentanone + 1,3-propanediol, TsOH, − {H2O} (c) *cis*-1,2-cyclohexanediol + acetone, TsOH
: The products:
!draw CCCC(OC)OC // (a)
!draw C1CCC2(C1)OCCCO2 // (b)
!draw CC1(C)O[C@H]2CCCC[C@H]2O1 // (c)
? Draw the mechanism for the hydrolysis of 2,2-dimethoxypropane in aqueous acid.
: It is the formation read backwards. One OR takes a proton and leaves, water adds, then the second OR leaves:
!draw COC(C)(C)OC{lp 1:2} ->{H^+} C[OH+]C(C)(C)OC{lp 5:2} -> CC(C)=[O+]C{lp 3:1} + CO | 1:5>1:2-5~-0.6 1:1-2>1:1
!draw CC(C)=[O+]C{lp 3:1} + O{lp 0:2} -> CC(C)([OH2+])OC{lp 4:2} ->{− H^+} CC(C)(O)OC{Hemiacetal} | 1:0>0:1 0:1-3>0:3
!draw CC(C)(O)OC{lp 3:2} ->{H^+} CC(C)(O)[OH+]C{lp 3:2} ->{− CH3OH} CC(C)=[OH+] ->{− H^+} CC(C)=O | 1:3>1:1-3~-0.6 1:1-4>1:4
? Make 6-hydroxy-6-methyl-2-heptanone from 5-bromo-2-pentanone and acetone.
: Protect the C=O first: 1. {HOCH2CH2OH}, TsOH. 2. Mg, ether. 3. Acetone. 4. {H3O+}, which also frees the ketone.
!draw CC(=O)CCCBr ->{HOCH2CH2OH | TsOH} CC1(CCCBr)OCCO1
!draw CC1(CCCBr)OCCO1 ->{1. Mg / 2. acetone / 3. H3O^+} CC(=O)CCCC(C)(C)O
? Why is an acetal stable to NaOH, while a hemiacetal falls apart in it?
: The hemiacetal has an **OH**. Base takes its proton, and the {O−} pushes the OR group out. An acetal has no such proton. Its OR groups would have to leave without any push from behind, and an alkoxide is a poor leaving group.
? 4-Oxopentanal, {CH3COCH2CH2CHO}, is treated with one equivalent of ethylene glycol and TsOH. What forms, and what do you get if you then add {CH3MgBr} followed by *cold water, no acid*? | Honors
: The **aldehyde** is protected, the ketone is free. The Grignard reagent turns the ketone into a tertiary alcohol. Without acid the acetal stays:
!draw CC(=O)CCC=O -> CC(=O)CCC1OCCO1
!draw CC(=O)CCC1OCCO1 ->{1. CH3MgBr / 2. H2O} CC(C)(O)CCC1OCCO1
? Methyl acetals of glucose form with {CH3OH} and HCl, but only the OH on carbon 1 is replaced, not the other four. Why?
: Only this OH can leave and give a cation that is stabilized by a neighboring oxygen (the ring oxygen). Carbons 2, 3, 4 and 6 carry a single oxygen; their cations would have no such help.
