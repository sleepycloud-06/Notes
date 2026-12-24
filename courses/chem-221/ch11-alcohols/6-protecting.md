# Breaking ethers, and protecting groups | Solomons 11.12E–F, 11.13 · Putting an OH to sleep

## Ethers are hard to break | Solomons 11.13
Ethers survive bases, nucleophiles, oxidizing and reducing agents. That is why they make good solvents. Only one common reagent opens them: hot, concentrated **HBr or HI** (HCl is too weak a nucleophile).

!draw CCOCC{lp 2:2} + [H]Br -> CC[OH+]CC{lp 2:1} + [Br-]{lp 0:4}
!draw CC[OH+]CC{lp 2:1} + [Br-]{lp 0:4} ->{S_N2} CCBr + CCO

First the oxygen takes a proton, because an alkoxide would never leave. Then bromide pushes out the *alcohol*. With excess HBr the alcohol becomes a bromide as well (section 3), so in the end you get two halides.

Which C–O bond breaks? Ask what kind of carbon is on each side:

- **Methyl, primary:** S_N2, attack on the *less* crowded carbon.
- **Tertiary, benzylic, allylic:** S_N1. This bond breaks first, even with mild acid, because the cation is stable.
- **Aryl–O:** never. There is no S_N2 or S_N1 at an *sp*^2 carbon. The oxygen stays on the ring, and you get a **phenol**:

!draw COc1ccccc1 ->{HI (conc.) | heat} CI + Oc1ccccc1

### Worked example: Which products?
!draw CC(C)(C)OCC ->{HBr (excess) | heat} CC(C)(C)Br + CCBr
The *tert*-butyl side leaves as a cation (S_N1). Ethanol remains and becomes ethyl bromide by S_N2 with the excess of HBr.

## Why protect? | Solomons 11.12F
Suppose a molecule has an OH and a bromide, and you want to replace the bromide with a sodium alkynide. It will not work. The alkynide (p*K*_a of the alkyne 25) is a strong base and takes the proton of the OH (16) before it attacks any carbon. The OH is in the way.

The solution is to cover it for a while with a **protecting group**. A good one is easy to put on, survives the planned reaction, and is easy to take off again without touching the rest.

## Silyl ethers | Solomons 11.12F
The most popular cover is silicon. *tert*-Butyldimethylsilyl chloride, **TBSCl**, and a mild base (imidazole) turn an alcohol into its silyl ether:

!draw OCCCBr ->{TBSCl | imidazole, DMF} CC(C)(C)[Si](C)(C)OCCCBr
!draw CC(C)(C)[Si](C)(C)OCCCBr ->{CH3C≡C^− Na^+} CC(C)(C)[Si](C)(C)OCCCC#CC
!draw CC(C)(C)[Si](C)(C)OCCCC#CC ->{Bu4N^+ F^− | THF} OCCCC#CC

The group is removed with **fluoride**. Why fluoride? The Si–F bond is one of the strongest single bonds there is (about 135 to 140 kcal/mol, Si–O about 110). Fluoride attacks silicon and nothing else in the molecule. It is like a key that fits a single lock.

And why can silicon be attacked at all, with four groups around it? It is a large atom with long bonds, so there is room, and it can hold five bonds for a moment.

TBS prefers primary alcohols. A secondary one reacts more slowly, a tertiary one hardly at all. So you can often protect only one of two OH groups.

## A set of keys | Honors · Orthogonal protection
In a molecule with several OH groups you want different covers, each with its own key. If each can be removed without touching the others, the set is called **orthogonal**.

!copy
| Group | On with | Off with | Survives |
|---|---|---|---|
| TBS, –{Si(CH3)2C(CH3)3} | TBSCl, imidazole | {F−}, or acid | Bases, RMgX, oxidants |
| Benzyl, –{CH2C6H5} (Bn) | NaH, BnBr | {H2}, Pd/C | Acids, bases, RMgX, {F−} |
| THP | Dihydropyran, acid | Acid and water | Bases, RMgX, {F−} |
| MOM, –{CH2OCH3} | {CH3OCH2Cl}, base | Strong acid | Bases, RMgX, {F−}, {H2} |
| *tert*-Butyl | Isobutylene, acid | Strong acid | Bases, RMgX |
| Acetyl, –{COCH3} | {Ac2O}, pyridine | {K2CO3}, {CH3OH} | Mild acids, {H2}, oxidants |

THP and MOM are **acetals**, two ether oxygens on one carbon. Chapter 16 explains why acid opens them so easily while a normal ether survives.

### Worked example: Only the primary OH
A diol has a primary and a secondary OH. Oxidize only the secondary one to a ketone.

!draw OCCC(O)CC ->{TBSCl | imidazole} [OTBS]CCC(O)CC

!draw [OTBS]CCC(O)CC ->{PCC} [OTBS]CCC(=O)CC

!draw [OTBS]CCC(=O)CC ->{Bu4N^+ F^−} OCCC(=O)CC

Protect the less crowded OH, do the reaction on the other one, take the cover off. Three steps instead of one, but a single product.

## Common confusions | Why each one is tempting
- **Cleaving an ether with NaBr or NaOH.** Without strong acid nothing leaves.
- **Phenol and a second equivalent of HBr giving bromobenzene.** The aryl–O bond does not break.
- **Taking off a silyl group with chloride.** It must be fluoride (or acid).
- **Protecting without need.** Each cover costs two steps. First check whether the OH really interferes.

## [copy] In your notebook
### Ether cleavage (wide)
!draw CCOCC + [H]Br -> CC[OH+]CC + [Br-]
!draw CC[OH+]CC + [Br-] -> CCBr + CCO
{CH3}, 1° :: S_N2, less crowded carbon
3°, benzylic :: S_N1, breaks first
Aryl–O :: Never breaks, gives a phenol
### Protect an OH (wide)
!draw CCCO ->{TBSCl | imidazole} CCC[OTBS] ->{Bu4N^+ F^−} CCCO

When :: Before strong bases, alkynides, RMgX
Why {F−} :: Si–F is extremely strong

## [practice] Check yourself | Try first, then open the answer
? Predict the products with excess hot HBr: (a) dipropyl ether (b) anisole (c) tetrahydrofuran (d) benzyl phenyl ether.
: (a) Two **1-bromopropane**. (b) **Bromomethane and phenol**. (c) The ring opens and both ends become bromides: **1,4-dibromobutane**. (d) **Benzyl bromide and phenol**.
? Turn 4-bromo-1-butanol into 5-hexyn-1-ol. Why does the direct reaction with sodium acetylide fail?
: The acetylide ion would take the proton of the OH and become acetylene. Then the alkoxide would close a ring to THF. So protect first:
!draw OCCCCBr ->{TBSCl | imidazole} [OTBS]CCCCBr

!draw [OTBS]CCCCBr ->{HC≡C^− Na^+} [OTBS]CCCCC#C

!draw [OTBS]CCCCC#C ->{Bu4N^+ F^−} OCCCCC#C

? A diol {HOCH2CH2CH(OH)CH3} is treated with one equivalent of TBSCl and imidazole. Which OH is protected, and why?
: The **primary** one. The silicon carries a *tert*-butyl group and avoids crowded partners.
? You have a molecule with a benzyl ether and a TBS ether. Name reagents that remove (a) only the TBS group (b) only the benzyl group. | Honors
: (a) **{Bu4N^+ F^−}**: only silicon feels it. (b) **{H2}, Pd/C**: it breaks the benzylic C–O bond and leaves silicon alone. The two are orthogonal.
? *tert*-Butyl phenyl ether reacts with cold trifluoroacetic acid, and anisole does not. Explain.
: The acid protonates both, but only the *tert*-butyl group can leave as a stable cation (S_N1). {CF3CO2−} is far too weak a nucleophile for S_N2 on the {CH3} of anisole.
