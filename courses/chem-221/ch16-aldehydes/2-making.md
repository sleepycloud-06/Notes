# Making aldehydes and ketones | Solomons 16.4–16.5 · from above, from below, and by cutting

## The map | Solomons 16.4–16.5
An aldehyde stands between an alcohol and an acid. So you can climb up to it by oxidation or down to it by reduction. A ketone has no acid above it, which makes it easier.

!copy
| To make | From | Reagents |
|---|---|---|
| # Aldehydes |
| RCHO | {RCH2OH} | PCC, or Swern: 1. DMSO, {(COCl)2} 2. {Et3N} |
| RCHO | {RCOCl} | 1. {LiAlH(OtBu)3}, −78 °C 2. {H2O} |
| RCHO | {RCO2R′} | 1. DIBAL, −78 °C 2. {H2O} |
| RCHO | RCN | 1. DIBAL 2. {H2O} |
| RCHO + R′CHO | RCH=CHR′ | 1. {O3} 2. {(CH3)2S} |
| # Ketones |
| {R2C=O} | {R2CHOH} | {H2CrO4}, PCC or Swern |
| ArCOR | ArH | RCOCl, {AlCl3} ([Chapter 15](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch15-aromatics.html#s3)) |
| RCOR′ | RCN | 1. R′MgX or R′Li 2. {H3O+} |
| {R2C=O} | {R2C=CR2} | 1. {O3} 2. {(CH3)2S} |
| {RCOCH3} | RC≡CH | {H2O}, Hg^{2+}, acid ([Chem 220, Chapter 8](https://sleepycloud-06.github.io/Notes/courses/chem-220/ch8-additions.html#s6)) |

Oxidation was the subject of [Chapter 12](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch12-carbonyls.html#s4). New are the ways down from the acid level.

## Stopping at the aldehyde | Solomons 16.4C
{LiAlH4} takes any acid derivative all the way down to the alcohol. It cannot stop at the aldehyde, because an aldehyde is *more* reactive than what it was made from. To stop half-way you need two things:

1. **A tired hydride.** Two bulky groups or more on aluminum slow it down: {LiAlH(OtBu)3}, or **DIBAL**, {(^iBu)2AlH}.
2. **An intermediate that waits.** At −78 °C the tetrahedral product stays as it is. The aldehyde appears only when you add water, and then no hydride is left.

!draw O=C(Cl)CC(C)C ->{1. LiAlH(OtBu)3, −78 °C / 2. H2O} O=CCC(C)C{from an acyl chloride}
!draw COC(=O)CCC(C)C ->{1. DIBAL, −78 °C / 2. H2O} O=CCCC(C)C{from an ester}
!draw N#CCCC(C)C ->{1. DIBAL / 2. H2O} O=CCCC(C)C{from a nitrile}

Where do the starting materials come from? Acyl chlorides from acids with {SOCl2}, esters from acids and alcohols, nitriles from alkyl halides with NaCN.

## Nitriles: one addition, then water | Solomons 16.4C, 16.5B
The carbon of C≡N is poor in electrons, just like that of C=O. A Grignard reagent or a hydride adds to it. This makes a C=N with a negative charge on nitrogen, and water turns it into C=O:

!draw CC[Mg]Br + N#Cc1ccccc1 ->{ether} CCC(=N[Mg]Br)c1ccccc1 | 0:1-2>1:1 1:0-1>1:0
!draw CCC(=N[Mg]Br)c1ccccc1 ->{H3O^+} CCC(=N)c1ccccc1{an imine}
!draw CCC(=N)c1ccccc1 ->{H3O^+} CCC(=O)c1ccccc1 + [NH4+]

**Why does the reagent add only once?** A second addition would put two negative charges on the same nitrogen. So here you *can* stop at the ketone, which is impossible with an ester.

How an imine turns into a ketone with water is the subject of section 6.

### Worked example: 2-Methyl-3-heptanone from two bromides
The target is {(CH3)2CH–CO–CH2CH2CH2CH3}, eight carbons. You have 1-bromobutane (four), 2-bromopropane (three) and NaCN (one).

**Backwards:** the C=O carbon was the cyanide carbon. It was first tied to one side by S_N2, then the other side came as a Grignard reagent. Two choices:

- NaCN on 1-bromobutane, then {(CH3)2CHMgBr}
- NaCN on 2-bromopropane, then {CH3CH2CH2CH2MgBr}

Both work on paper. The first one is better: S_N2 is fast and clean on a *primary* carbon, while a secondary bromide loses part of its material to E2. **Let the primary halide meet the cyanide.**

!draw CCCCBr ->{NaCN | DMSO} CCCCC#N
!draw CCCCC#N ->{1. (CH3)2CHMgBr / 2. H3O^+} CCCCC(=O)C(C)C

## The same trick with an acid | Honors
An organolithium reagent makes a ketone directly from a carboxylic acid. You need two equivalents. The first one only takes the proton. The second one is strong enough to attack even a carboxylate:

!draw OC(=O)C1CCCCC1 ->{CH3Li | − CH4} [O-]C(=O)C1CCCCC1 ->{CH3Li} CC([O-])([O-])C1CCCCC1
!draw CC([O-])([O-])C1CCCCC1 ->{H3O^+} CC(O)(O)C1CCCCC1{a hydrate} ->{− H2O} CC(=O)C1CCCCC1

Neither oxygen can leave as {O^{2−}}, so the ion waits until you add water. It becomes a hydrate, and the hydrate becomes a ketone. DIBAL, nitriles, [Weinreb amides](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch12-carbonyls.html#s8) and this reaction all follow one idea: *hide the C=O until the reagent is gone.*

## Common confusions | why each one is tempting
- **{NaBH4} or {LiAlH4} to get an aldehyde.** The first does not touch acids and esters, the second does not stop.
- **DIBAL without the cold.** The temperature is part of the reagent when you start from an ester. Write −78 °C.
- **"A nitrile and a Grignard reagent give an amine."** They give a C=N, and the workup turns it into a **ketone**. The amine comes from {LiAlH4}.
- **Ketone from an ester and one RMgX.** You get a mixture of tertiary alcohol and unchanged ester.
- **Forgetting the carbon of cyanide** when you count.

## [copy] In your notebook
### Nitrile to ketone (wide)
!draw CC[Mg]Br + N#Cc1ccccc1 -> CCC(=N[Mg]Br)c1ccccc1 ->{H3O^+} CCC(=O)c1ccccc1 | 0:1-2>1:1 1:0-1>1:0
### Stop at the aldehyde
ester :: DIBAL, −78 °C, then {H2O}
nitrile :: DIBAL, then {H2O}
acyl chloride :: {LiAlH(OtBu)3}, −78 °C
### Why it stops
the adduct :: survives in the cold and falls apart only in water
### Honors
{RCO2H} + 2 R′Li :: RCOR′ after water

## [practice] Check yourself | try first, then open the answer
? Hexanenitrile, {CH3(CH2)4CN}, is treated with (a) 1. DIBAL 2. {H2O} (b) 1. {C2H5MgBr} 2. {H3O+} (c) 1. {LiAlH4} 2. {H2O}. Give the products.
: (a) **Hexanal.** (b) **3-Octanone**: five carbons, C=O, two carbons. (c) **1-Hexanamine.** Same starting material, three functional groups.
? Make acetophenone, {C6H5COCH3}, in one or two steps from (a) benzene (b) benzonitrile (c) 1-phenylethanol (d) 2-phenylpropene (e) phenylacetylene.
: (a) Acetyl chloride, {AlCl3}. (b) 1. {CH3MgBr} 2. {H3O+}. (c) PCC, {H2CrO4} or Swern. (d) 1. {O3} 2. {(CH3)2S}; formaldehyde is the other half. (e) {H2O}, Hg^{2+}, {H2SO4}: Markovnikov, through the enol.
? Turn 1-bromo-3-methylbutane into 4-methylpentanal. One carbon must be added.
: 1. NaCN gives 4-methylpentanenitrile. 2. DIBAL, then {H2O}. The cyanide carbon becomes the CHO.
!draw CC(C)CCBr ->{NaCN} CC(C)CCC#N ->{1. DIBAL / 2. H2O} CC(C)CCC=O
? You want 1-cyclohexyl-1-butanone. Give two routes, one through a nitrile, one through an aldehyde.
: Nitrile: cyclohexanecarbonitrile + propylmagnesium bromide, then {H3O+}. (Or butanenitrile + cyclohexylmagnesium bromide.) Aldehyde: butanal + cyclohexylmagnesium bromide, then {H3O+}, then PCC. The first is shorter by one step.
? An ester is treated with DIBAL at −78 °C. A student lets the flask warm up to room temperature *before* adding water. What will the product contain, and why?
: Much **alcohol**. When it warms up, the tetrahedral intermediate loses the alkoxide and sets the aldehyde free, while there is still DIBAL. The aldehyde is more reactive than the ester and is reduced at once.
? Why does one equivalent of {CH3Li} turn benzoic acid into nothing useful, while two equivalents give acetophenone? | Honors
: The first equivalent is used up as a *base*: benzoate and methane. Only the second attacks the carboxylate. The dianion cannot lose {O^{2−}}, so no ketone is present until water is added, and nothing can react further.
