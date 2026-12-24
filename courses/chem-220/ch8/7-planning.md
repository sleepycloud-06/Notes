# Planning a synthesis | Solomons 8.20 · Putting the course together

## Start at the end | Solomons 8.20
A synthesis problem gives you a target and asks how to make it. Trying reactions at random from the starting material rarely works. There are too many. Going *backwards* from the target there are only a few possibilities at each step.

1. **Count the carbons** of the target and the starting material. If the target has more, you need a reaction that makes a C–C bond. In this course that is an alkynide with a primary halide, or cyanide.
2. **Look at the functional group.** Which reactions end with this group in this place?
3. **Look at the shape.** *Cis* or *trans*, meso or racemic? That often leaves only one choice.
4. **Take one step back** and draw what you would need. Now ask the same questions about that molecule.
5. **Write it forward,** with all reagents, and check each step for trouble: shifts, wrong halides, groups that react as well.

## The map
You can look up any product of this course here.

!copy
| To make | From | Reagents |
|---|---|---|
| # A longer chain |
| Alkyne with more carbons | Terminal alkyne | 1. {NaNH2} 2. {CH3X} or 1° RX |
| Nitrile, one more carbon | Alkyl halide, 1° or 2° | NaCN in DMSO |
| # Alkenes |
| *Cis* alkene | Alkyne | {H2}, Lindlar's catalyst |
| *Trans* alkene | Alkyne | Li or Na, {NH3} |
| Alkene, more substituted | Alkyl halide | NaOEt, heat |
| Alkene, less substituted | Alkyl halide | KO*t*-Bu |
| Alkene | Alcohol | {H2SO4}, heat (may rearrange) |
| # Alcohols and ethers |
| Alcohol on the more substituted C | Alkene | 1. {Hg(OAc)2}, {H2O} 2. {NaBH4} |
| Alcohol on the less substituted C | Alkene | 1. {BH3}·THF 2. {H2O2}, NaOH |
| *Cis* 1,2-diol | Alkene | 1. {OsO4} 2. {NaHSO3} |
| Ether | Alkoxide | 1° RX |
| # Halides |
| Halide on the more substituted C | Alkene | HX |
| *Trans* 1,2-dibromide | Alkene | {Br2} |
| Halohydrin | Alkene | {Br2} or NBS, {H2O} |
| Other groups (N, S, I, O) | Alkyl halide | S_N2 (Chapter 6) |
| # Carbonyl compounds |
| Aldehyde or ketone, by cutting | Alkene | 1. {O3} 2. {Me2S} |
| Methyl ketone | Terminal alkyne | {Hg(OAc)2}, {H2O} |
| Aldehyde | Terminal alkyne | 1. borane 2. {H2O2}, NaOH |
| Carboxylic acid | Alkene | {KMnO4}, heat |

**The alkyne is the hub.** It can grow at the end, and then become a *cis* alkene, a *trans* alkene, an alkane, a ketone or an aldehyde. When a target has more carbons than the starting material, look for a triple bond in its past.

## Three worked syntheses

### Worked example: 2-Hexanone from ethyne
!draw CCCCC(C)=O{2-Hexanone}
**Carbons.** Six from two, so four must be added. **Group.** A methyl ketone comes from a terminal alkyne with mercury and water. That alkyne is 1-hexyne. **Before that.** 1-Hexyne is ethyne plus a butyl group.

!draw CCCCC(C)=O => CCCCC#C => C#C
!draw C#C ->{1. NaNH2 / 2. CH3CH2CH2CH2Br} C#CCCCC ->{H2O | Hg(OAc)2} CC(=O)CCCC
!cap Backwards first, then forward with reagents.

### Worked example: Move a halogen along the chain
Turn 2-bromo-2-methylbutane into 2-bromo-3-methylbutane. The carbons do not change. Bromine has to move from C2 to its neighbor.

!draw CCC(C)(C)Br -> CC(Br)C(C)C

No reaction moves a halogen directly. But an alkene has two ends, and OH can be put on either. Eliminate with a small base to get 2-methyl-2-butene. Hydroboration puts OH on the less substituted carbon. Turn the OH into a good leaving group (a tosylate, Chapter 6) and replace it with bromide by S_N2.

!draw CCC(C)(C)Br ->{NaOEt | heat} CC=C(C)C ->{1. BH3·THF / 2. H2O2, NaOH} CC(O)C(C)C ->{1. TsCl / 2. NaBr, DMF} CC(Br)C(C)C

Why not simply use HBr on the alcohol? That would go through a cation, and a hydride shift would bring you back to where you started.

### Worked example: Control the shape, racemic or meso
Make *meso*-3,4-dibromohexane from 1-butyne. **Carbons.** Six from four: add an ethyl group. **Shape.** {Br2} adds anti. A *trans* alkene then gives the meso compound, and a *cis* alkene the racemic pair (section 4). So we need *trans*-3-hexene, from 3-hexyne with lithium in ammonia.

!draw CCC#C ->{1. NaNH2 / 2. CH3CH2Br} CCC#CCC ->{Li | NH3} CC/C=C/CC ->{Br2} CC[C@H](Br)[C@H](Br)CC{Meso}

Change one reagent, Lindlar for lithium, and you get the other diastereomer. This is how chemists steer the shape of a molecule.

## Common confusions | Why each one is tempting
- **Starting to write reactions before counting carbons.** Count first. It takes ten seconds and saves the most time.
- **Alkylating with a secondary halide.** It eliminates. Turn the plan around so that the *primary* piece carries the halogen.
- **Forgetting what else is in the molecule.** A second double bond reacts too, and an OH gives its proton to {NaNH2}.
- **Using dilute acid where a shift is possible.** Take mercury or boron.

## [copy] In your notebook | What to write down by hand
### Before writing any reaction
1. Carbons: more, fewer or the same?
2. Functional group and position: which reactions end here?
3. Shape: syn or anti, *cis* or *trans*?
4. One step back. Repeat.
5. Forward, with reagents. Check each step.
### Shape of the product
{Br2} :: Anti: *trans* alkene gives meso, *cis* gives racemic
{OsO4} :: Syn: *cis* alkene gives meso, *trans* gives racemic
Lindlar :: *Cis* alkene
Li, {NH3} :: *Trans* alkene

## [practice] Check yourself | Try first, then open the answer
? 1-Butene to 1-butanol, and 1-butene to 2-butanol. Give reagents.
: 1-Butanol: 1. {BH3}·THF, 2. {H2O2}, NaOH. 2-Butanol: 1. {Hg(OAc)2}, {H2O}, THF, 2. {NaBH4}.
? Make pentanal from ethyne.
: Five carbons from two, with an aldehyde at the end. An aldehyde comes from a terminal alkyne and borane, so the alkyne is 1-pentyne: ethyne plus a propyl group.
!draw C#C ->{1. NaNH2 / 2. CH3CH2CH2Br} C#CCCC ->{1. borane / 2. H2O2, NaOH} CCCCC=O
? Turn cyclohexanol into *trans*-1,2-dibromocyclohexane.
: Dehydrate, then add bromine.
!draw OC1CCCCC1 ->{H2SO4 | heat} C1=CCCCC1 ->{Br2} Br[C@@H]1CCCC[C@H]1Br
? From ethyne, make racemic 2,3-pentanediol with the two OH groups added to a *trans* alkene.
: Build 2-pentyne by alkylating twice, reduce it with Li in {NH3} to the *trans* alkene, and treat that with {OsO4}, then {NaHSO3}.
!draw C#C ->{1. NaNH2 / 2. CH3I} C#CC ->{1. NaNH2 / 2. CH3CH2Br} CC#CCC
!draw CC#CCC ->{Li | NH3} C/C=C/CC ->{1. OsO4 / 2. NaHSO3} CC(O)C(O)CC
? Methylenecyclopentane has to become cyclopentanone. Which reaction, and where does the missing carbon go?
: Cut the double bond: 1. {O3}, 2. {Me2S}. The {=CH2} carbon leaves as formaldehyde.
!draw C=C1CCCC1 ->{1. O3 / 2. Me2S} O=C1CCCC1 + C=O
