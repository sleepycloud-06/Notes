# Planning: cut the bond next to the OH | Solomons 12.8A–D, 12.9 · Retrosynthesis and protecting groups

## Think backwards | Solomons 12.8A
You are given an alcohol and must make it. Put your finger on the carbon that carries the OH. Each bond from it to another *carbon* is a place where you can **cut**. On one side of the cut you put MgBr, on the other side you make C=O:

!draw CCC(C)(O)C1CCCCC1 => Br[Mg]C1CCCCC1 + CCC(C)=O // Cut a: ring–C
!draw CCC(C)(O)C1CCCCC1 => CC[Mg]Br + CC(=O)C1CCCCC1 // Cut b: ethyl–C
!draw CCC(C)(O)C1CCCCC1 => C[Mg]Br + CCC(=O)C1CCCCC1 // Cut c: methyl–C
!cap Three cuts for 2-cyclohexyl-2-butanol. All three work.

The arrow **=>** means "can be made from". It is a thought, not a reaction.

## Which cut is the best? | Solomons 12.8A
1. **Two halves of similar size.** If the two pieces have five carbons each, you build ten in one step. Here cut *a* wins.
2. **Cheap pieces.** Butanone costs almost nothing. Ethyl cyclohexyl ketone has to be made first.
3. **Two equal groups?** Then an ester and two equivalents do it in one step.
4. **A {CH2CH2OH} at the end?** Think of oxirane. **A {CH2OH}?** Think of formaldehyde.
5. **No forbidden groups** in either piece (next card but one).

And remember that the alcohol is often not the end. A ketone is an oxidized alcohol, an alkene a dehydrated one, a bromide an alcohol plus {PBr3}. So when you see a **ketone**, first write the alcohol, then cut.

### Worked example: 1-Phenyl-2-butanone from bromobenzene and alcohols with at most four carbons
**Backwards:** the ketone comes from 1-phenyl-2-butanol. Cut between C2 and the ethyl group: ethyl-MgBr + phenylacetaldehyde. The aldehyde comes from 2-phenylethanol, and that one from {C6H5MgBr} + oxirane.
!draw CCC(=O)Cc1ccccc1 => CCC(O)Cc1ccccc1
!draw CCC(O)Cc1ccccc1 => O=CCc1ccccc1
!draw O=CCc1ccccc1 => OCCc1ccccc1 => Brc1ccccc1
**Forwards:**
!draw Brc1ccccc1 ->{1. Mg, Et2O / 2. oxirane / 3. H3O^+} OCCc1ccccc1 ->{PCC | CH2Cl2} O=CCc1ccccc1
!draw O=CCc1ccccc1 ->{1. EtMgBr / 2. H3O^+} CCC(O)Cc1ccccc1
!draw CCC(O)Cc1ccccc1 ->{PCC | CH2Cl2} CCC(=O)Cc1ccccc1
The ethyl bromide comes from ethanol with {PBr3}. Say so: every carbon must have a source.

## Forbidden neighbors | Solomons 12.8B
A Grignard reagent destroys itself or its partner if the wrong group is nearby.

!copy
| In the molecule that becomes RMgX | |
|---|---|
| **Not allowed: acidic H** | OH, NH, SH, {CO2H}, {C≡C–H} |
| **Not allowed: electrophiles** | C=O, epoxide, {C≡N}, {NO2} |
| Allowed | C=C, {C≡C} without H, ethers, {R3N}, silyl ethers, acetals |

The same is true for the *partner*. If a ketone also carries an OH, the first equivalent of RMgX only takes the proton. You can then sacrifice that equivalent and add a second one, or, better, protect the OH.

## Alkynide ions add as well | Solomons 12.8C–D
Organolithium reagents react like Grignard reagents, only faster. Sodium alkynides, {RC≡C^−} {Na+}, are weaker, but they add to aldehydes and ketones in the same way. They bring a triple bond that you can develop further:

!draw CC#C ->{1. NaNH2 / 2. cyclohexanone / 3. H3O^+} CC#CC1(O)CCCCC1 ->{H2 | Lindlar} C/C=C\C1(O)CCCCC1

One of the most-used reactions of this type ever run in industry adds ethynyl to the ketone of a steroid, estrone. The {CH3} group next to the C=O covers the upper face, so the ethynyl group comes from below. The product, ethynylestradiol, is in most birth control pills.

## Protecting groups: a helmet for the OH | Solomons 12.9
A **protecting group** covers a group for a while, and then comes off. A good one goes on easily, survives the reaction, and leaves without touching anything else. For an OH the silyl ethers of Chapter 11 are ideal: they have no acidic H, Grignard reagents ignore them, and fluoride removes them.

### Worked example: 6-Methyl-1,6-heptanediol from 5-bromo-1-pentanol
The Grignard reagent of 5-bromo-1-pentanol cannot exist, because its own OH would destroy it. So: helmet on, reaction, helmet off.
<svg xmlns="http://www.w3.org/2000/svg" width="498" height="49" viewBox="-6 -21.8 497.1 48" role="img" aria-label="OCCCCCBr -&gt; (TBSCl | imidazole, DMF) OTBSCCCCCBr"><path class="bond-0 atom-0 atom-1" d="M21.5,-0.1 L38.8,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M38.8,-10 L63.1,4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M63.1,4 L87.3,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-3 atom-4" d="M87.3,-10 L111.6,4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M111.6,4 L135.8,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-5 atom-6" d="M135.8,-10 L149.2,-2.2" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-0" fill="var(--ink)" font-size="14" x="14.6" dx="-14.6" y="8.9">HO</text><text class="atom-6" fill="var(--ink)" font-size="14" x="160" dx="-8.7" y="9">Br</text><path class="bond-6 atom-7 atom-8" d="M337.8,-0.1 L355.2,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-7 atom-8 atom-9" d="M355.2,-10 L379.4,4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-8 atom-9 atom-10" d="M379.4,4 L403.7,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-9 atom-10 atom-11" d="M403.7,-10 L427.9,4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-10 atom-11 atom-12" d="M427.9,4 L452.2,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-11 atom-12 atom-13" d="M452.2,-10 L465.6,-2.2" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-7" fill="var(--ink)" font-size="14" x="330.9" dx="-33.3" y="8.9">TBSO</text><text class="atom-13" fill="var(--ink)" font-size="14" x="476.4" dx="-8.7" y="9">Br</text><line stroke="var(--ink)" stroke-width="1.25" x1="182.7" y1="0" x2="279.6" y2="0"></line><path d="M283.6,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="233.2" y="-6">TBSCl</text><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="233.2" y="16.5">imidazole, DMF</text></svg>

<svg xmlns="http://www.w3.org/2000/svg" width="524" height="79" viewBox="-6 -50.8 523.8 79" role="img" aria-label="OTBSCCCCCBr -&gt; (1. Mg, Et2O / 2. acetone / 3. NH4Cl, H2O) OTBSCCCCCC(C)(C)O"><path class="bond-0 atom-0 atom-1" d="M40.2,-0.1 L57.6,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M57.6,-10 L81.8,4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M81.8,4 L106.1,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-3 atom-4" d="M106.1,-10 L130.3,4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M130.3,4 L154.6,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-5 atom-6" d="M154.6,-10 L168,-2.2" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-0" fill="var(--ink)" font-size="14" x="33.3" dx="-33.3" y="8.9">TBSO</text><text class="atom-6" fill="var(--ink)" font-size="14" x="178.8" dx="-8.7" y="9">Br</text><path class="bond-6 atom-7 atom-8" d="M349,12 L366.3,22" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-7 atom-8 atom-9" d="M366.3,22 L390.5,8.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-8 atom-9 atom-10" d="M390.5,8.1 L414.8,22.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-9 atom-10 atom-11" d="M414.8,22.1 L439,8.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-10 atom-11 atom-12" d="M439,8.1 L463.3,22.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-11 atom-12 atom-13" d="M463.3,22.1 L487.5,8.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-12 atom-13 atom-14" d="M487.5,8.1 L501.6,-16.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-13 atom-13 atom-15" d="M487.5,8.1 L511.8,22.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-14 atom-13 atom-16" d="M487.5,8.1 L478,-8.5" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-7" fill="var(--ink)" font-size="14" x="342.1" dx="-33.3" y="13">TBSO</text><text class="atom-16" fill="var(--ink)" font-size="14" x="473.6" dx="-14.6" y="-11.1">HO</text><line stroke="var(--ink)" stroke-width="1.25" x1="201.5" y1="0" x2="290.7" y2="0"></line><path d="M294.7,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="248.1" y="-6">3. NH<tspan baseline-shift="sub" font-size="72%">4</tspan>Cl, H<tspan baseline-shift="sub" font-size="72%">2</tspan>O</text><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="248.1" y="-20.5">2. acetone</text><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="248.1" y="-35">1. Mg, Et<tspan baseline-shift="sub" font-size="72%">2</tspan>O</text></svg>

<svg xmlns="http://www.w3.org/2000/svg" width="481" height="57" viewBox="-6 -28.1 481 56.3" role="img" aria-label="OTBSCCCCCC(C)(C)O -&gt; (Bu4NF | THF) OCCCCCC(C)(C)O"><path class="bond-0 atom-0 atom-1" d="M40.2,12 L57.6,22" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M57.6,22 L81.8,8.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M81.8,8.1 L106.1,22.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-3 atom-4" d="M106.1,22.1 L130.3,8.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M130.3,8.1 L154.6,22.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-5 atom-6" d="M154.6,22.1 L178.8,8.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-6 atom-6 atom-7" d="M178.8,8.1 L192.8,-16.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-7 atom-6 atom-8" d="M178.8,8.1 L203.1,22.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-8 atom-6 atom-9" d="M178.8,8.1 L169.2,-8.5" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-0" fill="var(--ink)" font-size="14" x="33.3" dx="-33.3" y="13">TBSO</text><text class="atom-9" fill="var(--ink)" font-size="14" x="164.8" dx="-14.6" y="-11.1">HO</text><path class="bond-9 atom-10 atom-11" d="M306.2,12 L323.5,22" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-10 atom-11 atom-12" d="M323.5,22 L347.8,8.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-11 atom-12 atom-13" d="M347.8,8.1 L372,22.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-12 atom-13 atom-14" d="M372,22.1 L396.2,8.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-13 atom-14 atom-15" d="M396.2,8.1 L420.5,22.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-14 atom-15 atom-16" d="M420.5,22.1 L444.7,8.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-15 atom-16 atom-17" d="M444.7,8.1 L458.8,-16.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-16 atom-16 atom-18" d="M444.7,8.1 L469,22.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-17 atom-16 atom-19" d="M444.7,8.1 L435.2,-8.5" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-10" fill="var(--ink)" font-size="14" x="299.3" dx="-14.6" y="13">HO</text><text class="atom-19" fill="var(--ink)" font-size="14" x="430.8" dx="-14.6" y="-11.1">HO</text><line stroke="var(--ink)" stroke-width="1.25" x1="217.1" y1="0" x2="266.7" y2="0"></line><path d="M270.7,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="243.9" y="-6">Bu<tspan baseline-shift="sub" font-size="72%">4</tspan>NF</text><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="243.9" y="16.5">THF</text></svg>

Protecting costs two extra steps. Use it only when you must. Chapter 16 shows the helmet for a C=O, the acetal.

## Common confusions | Why each one is tempting
- **Cutting the C–O bond.** The Grignard reaction makes *C–C* bonds.
- **Forgetting where the OH goes with oxirane.** Cut *two* bonds away: R–|–{CH2–CH2–OH}.
- **Planning forwards only.** Start at the product. There are too many ways to begin and only few ways to end.
- **RMgX + ester to get a ketone.** It does not stop there. Make the secondary alcohol from an aldehyde, then oxidize it.
- **Protecting with {CH3}I.** A methyl ether goes on well but never comes off gently.

## [copy] In your notebook
### Cuts (wide)
!draw CCC(C)(O)C1CCCCC1 => Br[Mg]C1CCCCC1 + CCC(C)=O
Cut :: Next to the C–OH; one side MgBr, the other side C=O
{RCH2OH} :: RMgX + {H2C=O}
{RCH2CH2OH} :: RMgX + oxirane
Two equal R :: Ester + 2 RMgX
Ketone :: First write the alcohol, then cut
### Forbidden in RMgX
Acidic H :: OH, NH, SH, {CO2H}, {C≡CH}
Electrophile :: C=O, epoxide, CN, {NO2}
Helmet for OH :: TBSCl on, {Bu4NF} off

## [practice] Check yourself | Try first, then open the answer
? Show all the ways to make 3-hexanol from a Grignard reagent and an aldehyde.
: Two cuts. Left of the C–OH: {CH3CH2MgBr} + butanal. Right: {CH3CH2CH2MgBr} + propanal.
? Make 3-phenyl-1-propanol in two different ways, each with a Grignard reagent.
: {C6H5CH2CH2MgBr} + **formaldehyde**, or {C6H5CH2MgBr} + **oxirane**, each followed by {H3O+}.
!draw OCCCc1ccccc1 => Br[Mg]CCc1ccccc1 + C=O // One carbon
!draw OCCCc1ccccc1 => Br[Mg]Cc1ccccc1 + C1CO1 // Two carbons
? A student wants to add {CH3MgBr} to 4-hydroxycyclohexanone and uses one equivalent. What comes out? Give two ways to do it right.
: Methane, and the starting ketone after workup: the first equivalent took the proton of the OH. Either use **at least two equivalents**, or protect the OH as a TBS ether first and remove it at the end.
? Make 2,5-dimethyl-3-hexanone from alcohols with at most four carbons.
: Ketone, so write the alcohol: 2,5-dimethyl-3-hexanol. Cut it into isobutyl–MgBr and 2-methylpropanal. Both come from *isobutyl alcohol*: with {PBr3}, then Mg; and with PCC. Add, then {H3O+}, then PCC.
!draw CC(C)C(=O)CC(C)C => CC(C)C(O)CC(C)C
!draw CC(C)C(O)CC(C)C => CC(C)C=O + Br[Mg]CC(C)C
? Make (*Z*)-2-methyl-3-penten-2-ol from propyne and acetone.
: 1. {NaNH2}. 2. Acetone. 3. Dilute {NH4Cl} (weak acid, so that the tertiary allylic alcohol does not lose water). Then {H2} with Lindlar’s catalyst, which adds both H to the same side.
!draw CC#C ->{1. NaNH2 / 2. acetone / 3. NH4Cl, H2O} CC#CC(C)(C)O ->{H2 | Lindlar} C/C=C\C(C)(C)O
