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
!draw OCCCCCBr ->{TBSCl | imidazole, DMF} [OTBS]CCCCCBr

!draw [OTBS]CCCCCBr ->{1. Mg, Et2O / 2. acetone / 3. NH4Cl, H2O} [OTBS]CCCCCC(C)(C)O

!draw [OTBS]CCCCCC(C)(C)O ->{Bu4NF | THF} OCCCCCC(C)(C)O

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
