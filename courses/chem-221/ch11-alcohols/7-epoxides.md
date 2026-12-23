# Making epoxides | Solomons 11.14 · one oxygen, one step, both faces known

## The peracid reaction | Solomons 11.14A
An **epoxide** (oxirane) is a three-membered ring with one oxygen. The usual way to it is an alkene and a **peroxy acid**, {RCO3H}. The standard reagent is ***m*-chloroperoxybenzoic acid**, **mCPBA**. A peroxy acid has one oxygen more than a carboxylic acid, and it gives this one away.

Everything happens in one step. The peracid lies above the double bond, its own H held by a hydrogen bond. Four arrows go round:

!draw C/C=C\\C{rot 90; cis-2-butene} + CC1=O~[H]OO1{a peroxy acid; flip x} -> C[C@H]1O[C@H]1C{cis} + CC(=O)O | 0:1-2>1:4 1:4-5>1:1-5 1:1-2>1:3 1:3-4>0:2

The π electrons attack the outer oxygen. The weak O–O bond breaks and becomes the new C=O. The old C=O takes the hydrogen. And the electrons of the O–H bond close the ring.

Because there is no intermediate, nothing can rotate. The groups that were *cis* in the alkene are *cis* in the epoxide:

!draw C/C=C/C{trans} ->{mCPBA} C[C@H]1O[C@@H]1C{trans, racemic}

A reaction in which the shape of the starting material decides the shape of the product is called **stereospecific**. The oxygen may come from above or below, so an achiral alkene gives an achiral or a *racemic* epoxide.

## Which double bond goes first? | Solomons 11.14, Honors depth
The peracid is an electrophile. The more electrons a double bond has, the faster it reacts: tetra- > tri- > di- > monosubstituted. With one equivalent of mCPBA you can pick one of two double bonds:

!draw CC1=CCC(C(C)=C)CC1{limonene} ->{mCPBA (1 equiv)} CC12CCC(C(C)=C)CC1O2

An alkene next to a C=O is poor in electrons and hardly reacts with a peracid. It needs a different method: {H2O2} and NaOH (Chapter 19).

## The other way: from a halohydrin | Solomons 11.14, 11.12
You know halohydrins from Chem 220: alkene, {Br2}, water. Add a base, and the OH closes a ring by an internal S_N2, pushing out the halide from behind:

!draw C1CCCC=C1 ->{Br2 | H2O} O[C@H]1CCCC[C@@H]1Br{trans} ->{NaOH} C1CC[C@H]2O[C@H]2C1

This works because the bromohydrin is *trans*: O and Br can both stand axial, anti to each other. A *cis* halohydrin cannot close.

Compare the two routes. The peracid puts oxygen on the *less* hindered face. In the halohydrin route bromine takes the less hindered face, and oxygen comes from the *other* side. So with a molecule whose two faces differ, the two routes give the two *opposite* epoxides.

### Worked example: Both epoxides of one alkene
An alkene has a large group on its top face. Make the epoxide with O at the bottom, and the one with O at the top.

O at the bottom: **mCPBA**, which avoids the large group. O at the top: **{Br2}, {H2O}**. The bromonium ion forms at the bottom, water opens it from the top, and then **NaOH** closes the ring with O on top.

## An OH group can lead the reagent | Honors · Henbest
Allylic alcohols break the rule of the less hindered face. The OH forms a hydrogen bond to the peracid and pulls it to its own side:

!draw O[C@@H]1CCCC=C1 ->{mCPBA} O[C@@H]1CCC[C@@H]2O[C@H]12{O and OH on the same side}

If you cover the OH (as a TBS ether), the effect disappears, and the epoxide forms on the opposite face. So a protecting group can switch the stereochemistry. This is one of the oldest cases of a **directing group**, an idea that runs through modern synthesis.

## One mirror form only: Sharpless | Solomons 11.14, box; Honors depth
A peracid cannot tell left from right. In 1980 Sharpless and Katsuki found a reagent that can, and Sharpless shared the 2001 Nobel Prize for it. The recipe: an **allylic alcohol**, *tert*-butyl hydroperoxide as the source of oxygen, {Ti(O^iPr)4}, and one enantiomer of diethyl **tartrate**, a cheap natural compound.

Titanium holds everything together: the allylic alcohol, the hydroperoxide and the chiral tartrate. In this small chiral pocket the oxygen can reach only one face of the double bond. Both enantiomers of tartrate are for sale, so you can choose the face:

<svg xmlns="http://www.w3.org/2000/svg" width="430" height="226" viewBox="0 0 430 226" role="img" aria-label="Mnemonic for the Sharpless epoxidation: draw the double bond vertically with CH2OH at the lower right; D-(-)-tartrate puts the oxygen in front, L-(+)-tartrate behind" font-size="12.5" fill="var(--ink)"><rect x="20" y="34" width="168" height="156" rx="6" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4"/><path d="M101.6 80L101.6 144" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M106.4 80L106.4 144" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M102 80L74 62" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="66" y="59" text-anchor="middle" font-size="14">R</text><path d="M106 80L134 62" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="142" y="59" text-anchor="middle" font-size="14">R′</text><path d="M102 144L74 162" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="66" y="175" text-anchor="middle" font-size="14">R″</text><path d="M106 144L134 162" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="150" y="175" text-anchor="middle" font-size="13.5" fill="var(--move)" font-weight="700">CH<tspan dy="3.5" font-size="10">2</tspan><tspan dy="-3.5">OH</tspan></text><text x="104" y="208" text-anchor="middle" font-size="11.5" fill="var(--muted)">the paper</text><text x="104" y="24" text-anchor="middle" font-size="12">C=C upright, CH<tspan dy="3.1" font-size="8.9">2</tspan><tspan dy="-3.1">OH lower right</tspan></text><rect x="214" y="40" width="204" height="62" rx="8" fill="none" stroke="var(--arrow)" stroke-width="1.3"/><text x="316" y="62" text-anchor="middle" font-size="13" fill="var(--arrow)" font-weight="700">D-(−)-tartrate:</text><text x="316" y="84" text-anchor="middle" font-size="12">O comes from the front (wedge)</text><rect x="214" y="124" width="204" height="62" rx="8" fill="none" stroke="var(--move)" stroke-width="1.3"/><text x="316" y="146" text-anchor="middle" font-size="13" fill="var(--move)" font-weight="700">L-(+)-tartrate:</text><text x="316" y="168" text-anchor="middle" font-size="12">O comes from behind (hash)</text></svg>
!cap Draw it exactly like this, then read off the face. Valid for all allylic alcohols with a primary OH.

!draw CCC/C=C/CO ->{t-BuOOH, Ti(OiPr)4 | L-(+)-tartrate} CCC[C@@H]1O[C@H]1CO{(2S,3S), ee above 95%}

Two more facts make this reaction so useful. Only double bonds *next to a CHOH* react, others in the molecule are left alone. And the result does not depend on what else hangs on the alkene.

## Other sources of oxygen | Honors · Solomons problem 11.62
- **DMDO** (dimethyldioxirane), a three-membered ring with two oxygens. It gives one away and leaves as acetone. It is neutral, so epoxides that open in acid survive.
- **Jacobsen’s catalyst,** a manganese complex, with bleach as the oxygen source. It makes one enantiomer from simple *cis* alkenes without an OH group.
- **{O2} and silver** at 250 °C: the industrial way to ethylene oxide, millions of tons per year.

## Common confusions | why each one is tempting
- **"The epoxide is a single enantiomer."** With mCPBA it is racemic (or *meso*). Write "racemic".
- **Losing the geometry.** *Cis* alkene, *cis* epoxide.
- **Using NaOH on a *cis* halohydrin.** No attack from behind is possible.
- **Sharpless epoxidation of an ordinary alkene.** It needs an allylic alcohol.

## [copy] In your notebook
### Peracid (wide)
!draw C/C=C\\C{rot 90} + CC1=O~[H]OO1{flip x} -> C[C@H]1O[C@H]1C{cis stays cis} + CC(=O)O | 0:1-2>1:4 1:4-5>1:1-5 1:1-2>1:3 1:3-4>0:2
one step :: stereospecific, racemic
rate :: the more alkyl groups on C=C, the faster
### Halohydrin (wide)
!draw C1CCCC=C1 ->{Br2, H2O} O[C@H]1CCCC[C@@H]1Br ->{NaOH} C1CC[C@H]2O[C@H]2C1
gives :: O on the *other* face than mCPBA
### Honors
allylic OH :: leads mCPBA to its own side
Sharpless :: C=C upright, {CH2OH} lower right: L-(+) behind, D-(−) in front

## [practice] Check yourself | try first, then open the answer
? Draw the epoxides from mCPBA and (a) (*Z*)-3-hexene (b) (*E*)-3-hexene. Which one is *meso*?
: (a) *Cis* epoxide, **meso**. (b) *Trans* epoxide, a racemate.
!draw CC[C@H]1O[C@H]1CC{a} + CC[C@H]1O[C@@H]1CC{b, and its enantiomer}
? Which double bond of 2-methyl-1,5-hexadiene reacts first with one equivalent of mCPBA?
: The disubstituted one, {CH2=C(CH3)}–, because it is richer in electrons than the monosubstituted one.
? (*E*)-2-Buten-1-ol reacts with *t*-BuOOH, {Ti(O^iPr)4} and D-(−)-diethyl tartrate. Draw the product with its configuration. | Honors
: C=C upright, {CH2OH} at the lower right, {CH3} at the upper left. D-(−): oxygen from the front. The result is the (2*R*,3*R*) epoxide.
!draw C/C=C/CO ->{t-BuOOH, Ti(OiPr)4 | D-(−)-tartrate} C[C@H]1O[C@@H]1CO{(2R,3R)}
? The epoxide of *cis*-2-butene is treated with acid and then with a chemist’s trick turned back into an alkene, which is *trans*. What must have happened to the C–O bonds in between? | Honors
: The making of the epoxide keeps the shape. So the change came afterwards: opening of the ring with inversion, a rotation around the C–C bond, and an *anti* or *syn* elimination of the two groups.
