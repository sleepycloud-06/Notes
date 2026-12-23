# Adding hydrogen: {NaBH4} and {LiAlH4} | Solomons 12.3 · the same nucleophile, two temperaments

## A hydride on loan | Solomons 12.3
The ion {H−} would be the obvious nucleophile for a C=O. But NaH is only a base. Its small, hard ion takes protons and nothing else. The trick is to tie the hydride to boron or aluminum. In {BH4−} and {AlH4−} the hydrogens carry extra electrons, because B and Al are less electronegative than H, and they are handed over together with the bond pair:

!draw [H][B-]([H])([H])[H] + CC(C)=O{lp 3:2} -> CC(C)[O-]{lp 3:3} + [H]B([H])[H] | 0:0-1>1:1 1:1-3>1:3
!draw CC(C)[O-]{lp 3:3} + [H]OC -> CC(C)O + [O-]C | 0:3>1:0 1:0-1>1:1

**Step 1:** the B–H bond, not a lone pair, attacks the carbon. **Step 2:** the alkoxide takes a proton from the solvent or in the workup. The boron can give all four hydrides, one after the other.

An aldehyde gives a **primary** alcohol, a ketone a **secondary** one.

## Two reagents, two temperaments | Solomons 12.3A–C
{NaBH4} is mild. It works in methanol or even water, and it reduces only the most reactive C=O groups. {LiAlH4}, called LAH, is wild. It catches fire with water, needs dry ether or THF, and reduces almost every C=O. The difference: aluminum is less electronegative than boron, so its hydrides are more negative, and {Li^+} activates the carbonyl oxygen as well.

!copy
| Starting compound | {NaBH4} | {LiAlH4} | Product |
|---|---|---|---|
| aldehyde | yes | yes | 1° alcohol |
| ketone | yes | yes | 2° alcohol |
| ester | (very slow) | **yes** | 1° alcohol + ROH |
| carboxylic acid | no | **yes** | 1° alcohol |
| amide, nitrile | no | **yes** | amine |
| epoxide | no | yes | alcohol |
| 1° alkyl halide, tosylate | (slow) | yes | alkane |
| C=C, C≡C | no | no | – |

With {LiAlH4} always write *two* steps: **1. {LiAlH4}, {Et2O}. 2. {H3O+}** (or {H2O}). The acid may only come after all hydride is used up. If you put both in one line, you have written an explosion.

### Worked example: Reduce only one of two
!draw CCOC(=O)CCCCC=O ->{NaBH4 | CH3OH} CCOC(=O)CCCCCO
!draw CCOC(=O)CCCCC=O ->{1. LiAlH4 / 2. H3O^+} OCCCCCCO + CCO
{NaBH4} sees the aldehyde and leaves the ester. {LiAlH4} reduces both.

## Why an ester takes two hydrides | Solomons 12.3A
!draw COC(C)=O{lp 4:2} ->{AlH4^−} COC(C)([H])[O-]{lp 5:3} ->{− CH3O^−} CC=O{lp 2:2}
!draw CC=O{lp 2:2} ->{AlH4^−} CC[O-]{lp 2:3} ->{H3O^+} CCO

The first hydride makes a tetrahedral ion. It has something the ion of a ketone does not have: a **leaving group**, {CH3O−}. The oxygen pushes its electrons back down, the C=O comes back, and an *aldehyde* is born. An aldehyde is more reactive than the ester it came from, so it is reduced at once. You cannot stop at the aldehyde with {LiAlH4}. Keep this pattern in mind. The same happens with Grignard reagents in section 6.

## Hydride as a nucleophile for S_N2 | Solomons 12.3D
{LiAlH4} also replaces a halide or a tosylate by H, and it opens epoxides at the *less* substituted carbon. With {LiAlD4} you can put a D exactly where the leaving group was, with inversion.

!draw CC1(C)CO1 ->{1. LiAlH4 / 2. H3O^+} CC(C)(C)O

## Your body’s {NaBH4} | Solomons 12.3, box
Cells reduce C=O groups with **NADH**. Its hydride sits on a carbon of a six-membered ring with nitrogen. When it leaves, the ring becomes aromatic, and that makes it a willing donor. In the enzyme alcohol dehydrogenase a zinc ion holds the oxygen of acetaldehyde, just as {Li^+} does in the flask. The enzyme also runs backwards. After a glass of wine it takes the hydride *from* ethanol.

## More tools for finer work | Honors
!copy
| Reagent | What it does | When you need it |
|---|---|---|
| **DIBAL**, {(^iBu)2AlH}, 1 equiv, −78 °C | ester or nitrile -> **aldehyde** | to stop half-way |
| {LiBH4} | esters, but not acids or amides | ester next to an acid |
| {BH3}·THF | **acids** (fast), amides; not esters | acid next to an ester |
| {NaBH4}, {CeCl3} (**Luche**) | enone -> allylic alcohol, C=C stays | conjugated ketones |
| {H2}, Pd/C | C=C before C=O | alkene next to a ketone |

**Why does DIBAL stop?** It is not an ion but a neutral Lewis acid. It first sits on the carbonyl oxygen and then hands over its hydride. The tetrahedral product is held together by aluminum and does not fall apart at −78 °C. The aldehyde appears only when water is added, and by then the DIBAL has been destroyed.

**Why does {BH3} like acids?** Borane needs electrons, so it goes to the C=O that is *richest* in them. The first step with an acid gives an acyl borate that reacts fast. {BH3} and {LiAlH4} therefore have opposite tastes: one looks for the richest carbonyl, the other for the poorest. With both you can reduce either group of an acid–ester pair:

!draw OC(=O)CCC(=O)OC ->{BH3·THF} OCCCC(=O)OC
!draw OC(=O)CCC(=O)OC ->{1. LiBH4 / 2. H3O^+} OC(=O)CCCO

## Common confusions | why each one is tempting
- **NaH to reduce a ketone.** NaH is a base. It takes an α-H (Chapter 18) or an O–H.
- **{LiAlH4} in methanol.** It reacts with the solvent and gives {H2}, heat and fire.
- **{NaBH4} with an ester or an acid.** Too mild. (An acid just gives off {H2} and becomes a carboxylate.)
- **Reducing the C=C.** Hydrides are nucleophiles, and so is a C=C. They ignore each other.
- **Arrow from H instead of the bond.** The electrons come from the B–H *bond*.

## [copy] In your notebook
### Hydride addition (wide)
!draw [H][B-]([H])([H])[H] + CC(C)=O{lp 3:2} -> CC(C)[O-]{lp 3:3} + [H]B([H])[H] | 0:0-1>1:1 1:1-3>1:3
{NaBH4} :: aldehydes, ketones; in {CH3OH}
{LiAlH4} :: also esters, acids, amides, nitriles, epoxides; dry ether, then {H3O+}
ester :: two hydrides; the aldehyde in between is not isolated
neither :: C=C, C≡C
### Honors
DIBAL :: ester to aldehyde at −78 °C
{BH3} :: acid before ester; {LiBH4} ester before acid

## [practice] Check yourself | try first, then open the answer
? Give the products: (a) cyclohexanone + {NaBH4}, {CH3OH} (b) propanoic acid + 1. {LiAlH4}, 2. {H3O+} (c) ethyl benzoate + 1. {LiAlH4}, 2. {H3O+} (d) 3-cyclohexenecarbaldehyde + {NaBH4}, {CH3OH}.
: (a) Cyclohexanol. (b) 1-Propanol. (c) Benzyl alcohol **and** ethanol. (d) The aldehyde becomes {CH2OH}, the C=C stays.
!draw O=CC1CCC=CC1 ->{NaBH4 | CH3OH} OCC1CCC=CC1
? Acetophenone is reduced (a) with {NaBD4} in {CH3OH} (b) with {NaBH4} in {CH3OD}. Where is the deuterium in each product?
: The hydride from boron goes to *carbon*, the proton from the solvent to *oxygen*. (a) D on carbon: {C6H5CD(OH)CH3}. (b) D on oxygen: {C6H5CH(OD)CH3}. The second one is lost again when the product is washed with water.
? Why can you not make an aldehyde from an ester with one equivalent of {LiAlH4}?
: The aldehyde is more reactive than the ester. As soon as some has formed, it takes the next hydride. You get a mixture of alcohol and unreacted ester. **DIBAL** at −78 °C is the solution.
? Which reagent turns {HO2C–(CH2)4–CO2C2H5} into (a) {HOCH2–(CH2)4–CO2C2H5} (b) {HO2C–(CH2)4–CH2OH} (c) {HOCH2–(CH2)4–CH2OH}? | Honors
: (a) **{BH3}·THF**, which prefers the acid. (b) **{LiBH4}**, which attacks the ester. The acid is a carboxylate under these conditions and stays. (c) **{LiAlH4}**, then {H3O+}.
