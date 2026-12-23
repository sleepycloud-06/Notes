# Cyanohydrins: one more carbon, two functions | Solomons 16.9 · cyanide adds, and the nitrile opens doors

## Cyanide adds | Solomons 16.9
HCN alone is slow. It is a weak acid (p*K*_a 9), so there are hardly any cyanide ions. A little base, or NaCN with some acid, makes it fast. The mechanism is the simplest of the chapter:

!draw N#[C-]{lp 1:1} + CCC=O{lp 3:2; rot -60} <=> CCC([O-])C#N{lp 3:3} <=>{H–CN} CCC(O)C#N{a cyanohydrin} + [C-]#N | 0:1>1:2 1:2-3>1:3

Cyanide is used in the first step and comes back in the second: a catalyst. The balance follows the rules of section 1. **Aldehydes** and unhindered ketones give good yields. Aryl ketones and crowded ketones do not.

The C=O is flat and cyanide comes from both sides, so the product is **racemic**.

*In the lab:* HCN boils at 26 °C and is deadly. The work is done in a hood, and never with strong acid in the open.

## What the nitrile can become | Solomons 16.9
You have added one carbon, and it is a carbon with a future. The OH next to it stays or goes, as you like:

!draw CC(C)=O ->{HCN | NaCN (cat.)} CC(C)(O)C#N ->{HCl, H2O | heat} CC(C)(O)C(=O)O{an α-hydroxy acid}
!draw CC(C)(O)C#N ->{95% H2SO4 | heat} C=C(C)C(=O)O{an α,β-unsaturated acid}
!draw CC(C)(O)C#N ->{1. LiAlH4 / 2. H2O} CC(C)(O)CN{a β-amino alcohol}

| To make | From the cyanohydrin | Reagents |
|---|---|---|
| α-hydroxy acid | the nitrile becomes {CO2H} | HCl, {H2O}, heat |
| α,β-unsaturated acid | the same, and {H2O} leaves | 95% {H2SO4}, heat |
| β-amino alcohol | the nitrile becomes {CH2NH2} | 1. {LiAlH4} 2. {H2O} |

The second line is a very large industrial process. The methyl ester of this acid is the building block of Plexiglas.

### Worked example: 1-Amino-3-methyl-2-butanol
The target, {(CH3)2CH–CH(OH)–CH2NH2}, has an amine and an OH on neighboring carbons. That is the sign of a cyanohydrin.

**Backwards:** {CH2NH2} was C≡N. Take the cyanide away, and the carbon with the OH was a C=O: 2-methylpropanal.

!draw CC(C)C=O ->{HCN | NaCN (cat.)} CC(C)C(O)C#N ->{1. LiAlH4 / 2. H2O} CC(C)C(O)CN{racemic}

## The way back | Solomons 16.9
In base a cyanohydrin falls apart. {HO−} takes the proton of the OH, and the alkoxide throws cyanide out again. So hydrolysis of the nitrile must be done in **acid**, not in base.

Plants use this as a weapon. Bitter almonds and apple seeds store the cyanohydrin of benzaldehyde, tied to a sugar. When an insect bites, an enzyme cuts off the sugar, and the cyanohydrin falls apart into HCN and benzaldehyde. The smell of almonds is that of benzaldehyde.

## Nitrogen instead of oxygen: the Strecker reaction | Honors, preview of 24.3
Take an aldehyde, ammonia *and* cyanide. Ammonia is the better nucleophile and forms the imine first. Cyanide then adds to its iminium ion:

!draw CC=O ->{NH3 | NH4Cl} CC=[NH2+]{iminium ion} ->{NaCN} CC(N)C#N ->{H3O^+ | heat} CC(N)C(=O)O{alanine, racemic}

The product is an **amino acid**. Adolph Strecker made alanine like this in 1850. Similar reactions may have run on the early Earth.

And because C–CN next to nitrogen can also *break* and give the iminium ion back, some sea animals use it as a trigger. Their antitumor molecules (the saframycins, end of Chapter 16) carry such a CN group. In the cell cyanide leaves, and the iminium ion that remains catches DNA.

## Common confusions | why each one is tempting
- **KCN with strong acid.** It gives HCN gas, not a faster reaction.
- **Cyanohydrin or S_N2?** With an alkyl halide cyanide replaces the halide. With C=O it *adds*, and the oxygen stays.
- **Basic hydrolysis of a cyanohydrin.** You get the aldehyde back.
- **One enantiomer.** Always racemic from an achiral aldehyde and a simple reagent.
- **Counting:** the acid has *one carbon more* than the aldehyde.

## [copy] In your notebook
### Cyanohydrin (wide)
!draw N#[C-]{lp 1:1} + CC=O{lp 2:2; rot -60} -> CC([O-])C#N{lp 2:3} ->{H–CN} CC(O)C#N | 0:1>1:1 1:1-2>1:2
### From CN
{H3O+}, heat :: α-hydroxy acid
95% {H2SO4}, heat :: C=C–{CO2H}
{LiAlH4} :: HO–C–{CH2NH2}
### Think of it when you see
OH and {CO2H} on one carbon :: aldehyde + HCN
OH next to {CH2NH2} :: aldehyde + HCN, {LiAlH4}
### Honors
aldehyde + {NH3} + HCN, then {H3O+} :: amino acid

## [practice] Check yourself | try first, then open the answer
? Make each compound from an aldehyde or ketone: (a) 2-hydroxypentanoic acid (b) 1-(aminomethyl)cyclopentanol (c) 2-ethyl-2-butenoic acid
: (a) Butanal, 1. HCN 2. HCl, {H2O}, heat. (b) Cyclopentanone, 1. HCN 2. {LiAlH4}, then {H2O}. (c) 3-Pentanone, 1. HCN 2. 95% {H2SO4}, heat.
!draw CCC(=O)CC ->{HCN} CCC(O)(C#N)CC ->{95% H2SO4 | heat} CC=C(CC)C(=O)O
? Why does the addition of HCN go faster when a little NaOH is added, and why does a lot of NaOH stop it?
: A little base makes {^−CN}, the real nucleophile. With a lot of base there is no HCN left to give the alkoxide its proton, and the alkoxide throws the cyanide out again.
? Which has the larger equilibrium constant for cyanohydrin formation: (a) acetophenone or acetaldehyde (b) cyclohexanone or di-*tert*-butyl ketone?
: (a) **Acetaldehyde**: no conjugation to lose, more room. (b) **Cyclohexanone.** In the second one the carbon is so crowded that nothing forms.
? The cyanohydrin of (*S*)-2-methylbutanal is made. How many stereoisomers form? Are they formed in equal amounts?
: **Two diastereomers.** The old center stays *S*, the new one is *R* or *S*. They are not mirror images, so the amounts differ (Felkin–Anh, [Chapter 12](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch12-carbonyls.html#s3)).
? Which amino acid comes from the Strecker reaction of (a) phenylacetaldehyde (b) 2-methylpropanal? | Honors
: The aldehyde is the side chain plus the carbon that carries N. (a) {C6H5CH2–CH(NH2)–CO2H}, **phenylalanine**. (b) {(CH3)2CH–CH(NH2)–CO2H}, **valine**. Both racemic.
