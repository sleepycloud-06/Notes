# Sulfur: a way to {CH2}, and a carbon turned inside out | Solomons 16.7D, Honors · Thioacetals and dithianes

## Thioacetals | Solomons 16.7D
A thiol, RSH, is the sulfur cousin of an alcohol and a better nucleophile. With acid (often the Lewis acid {BF3}) it does the same as an alcohol, and the result is a **thioacetal**. Dithiols are the usual choice:

!draw O=C1CCCCC1 + SCCS ->{BF3} C1CCC2(CC1)SCCS2{A thioacetal}

A thioacetal forms more easily than an acetal and is much harder to break. Even aqueous acid leaves it alone. So how do you get rid of the sulfur? There are two ways, and they lead to different places.

**Way 1: replace sulfur by hydrogen.** *Raney nickel* is a nickel sponge that is full of {H2}. Sulfur loves nickel and stays on it:

!draw C1CCC2(CC1)SCCS2 ->{Raney Ni | H2} C1CCCCC1 + CC

The sum of both steps is **C=O to {CH2}**. You know two other ways to do that. Which one you take depends on what else is in the molecule:

!copy
| Method | Reagents | Conditions | Do not use it with |
|---|---|---|---|
| Clemmensen | Zn(Hg), HCl, heat | Strong acid | Acetals, tertiary alcohols, alkenes that react with acid |
| Wolff–Kishner | {NH2NH2}, KOH, heat | Strong base | Halides that eliminate, esters |
| Thioacetal | 1. {HSCH2CH2SH}, {BF3} 2. Raney Ni | Almost neutral | C=C and C≡C, which take up {H2} |

**Way 2: back to the C=O.** Mercury loves sulfur even more. {HgCl2} in water pulls it out and leaves the C=O.

### Worked example: Choose the method
A molecule contains a ketone and a methyl ester. The ketone shall become {CH2}. The Wolff–Kishner reaction would destroy the ester (KOH and heat). Clemmensen (hot HCl) puts it at risk as well. The **thioacetal** and Raney nickel do it without touching the ester.

## The wrong sign | Honors
Look at any C=O. The carbon is positive, so *nucleophiles* come to it. This decides which bonds you can make. To make a ketone R–CO–R′ you have always used a positive C=O carbon and a negative R′.

But suppose that your R′ is easy to get as an *electrophile*, as a primary bromide. Then you would need a C=O carbon with a *negative* charge. An aldehyde does not give you that. Its C–H on the C=O is not acidic. (The acidic H atoms sit on the *next* carbon, as Chapter 18 shows.)

With two sulfur atoms it works. The hydrogen between them has a p*K*_a of about 31, and butyllithium takes it:

!draw C1CSCSC1{1,3-Dithiane; mark 3} ->{BuLi | THF, −30 °C} [CH-]1SCCCS1{Nucleophile; mark 0}

Sulfur is large, and its electrons are easy to move, so it calms a negative charge next door. The carbon that was once a positive C=O carbon is now a **nucleophile**. Elias Corey and Dieter Seebach, who found this in 1965, called it **umpolung**, German for "reversing the poles".

## Building a ketone from both sides | Honors
A dithiane has two such hydrogens. So you can put on two groups, one after the other, and then take off the sulfur:

!draw C1CSCSC1 ->{1. BuLi / 2. CH3CH2CH2Br} CCCC1SCCCS1
!draw CCCC1SCCCS1 ->{1. BuLi / 2. C6H5CH2Br} CCCC1(Cc2ccccc2)SCCCS1
!draw CCCC1(Cc2ccccc2)SCCCS1 ->{HgCl2 | H2O} CCCC(=O)Cc1ccccc1

Read the sum backwards: *a ketone = {R^+} + {^−CO^−} + {R′^+}.* Both groups come from **alkyl halides** (S_N2, so methyl, primary, allylic or benzylic). Every other way to a ketone needs at least one of them as RMgX or RLi.

You have met such reversed carbons before without the name:

| Reagent | Behaves like | Because later |
|---|---|---|
| {^−CN} | {^−CO2H} | A nitrile becomes an acid or an aldehyde |
| {HC≡C^−} | {^−COCH3} | An alkyne and water (Hg^{2+}) give a methyl ketone |
| Dithiane anion | {^−CO–R} | {HgCl2} and water give a ketone |

### Worked example: An OH next to a C=O | Honors
Make 1-hydroxy-1-phenyl-2-butanone, {C6H5CH(OH)–CO–CH2CH3}.

Cut between the C–OH and the C=O. The C–OH carbon comes from benzaldehyde, so it is positive. Then the C=O carbon must be negative: a dithiane.

!draw CCC1SCCCS1 ->{1. BuLi / 2. C6H5CHO / 3. H2O} CCC1(C(O)c2ccccc2)SCCCS1
!draw CCC1(C(O)c2ccccc2)SCCCS1 ->{HgCl2 | H2O} CCC(=O)C(O)c1ccccc1

**A rule to remember:** number the carbons between two oxygen functions. If the distance is 1,3 or 1,5, normal polarity works (Chapters 18 and 19). If it is **1,2 or 1,4**, two positive carbons would have to meet, and one of them must be turned around.

## Common confusions | Why each one is tempting
- **Raney nickel gives back the ketone.** It gives {CH2}. The ketone needs {HgCl2} and water.
- **Raney nickel with an alkene in the molecule.** The alkene is hydrogenated as well.
- **Taking the H of an aldehyde with BuLi.** BuLi *adds* to the C=O.
- **S_N2 with a secondary or tertiary halide on the dithiane.** The anion is a strong base; you would get E2.
- **"Umpolung is a reaction."** It is an idea: use a carbon with the opposite of its natural sign.

## [copy] In your notebook
### C=O to {CH2}, three ways (wide)
Acid :: Clemmensen, Zn(Hg), HCl
Base :: Wolff–Kishner, {NH2NH2}, KOH, heat
Neutral :: {HSCH2CH2SH}, {BF3}; then Raney Ni
### Honors: the reversed carbon (wide)
!draw C1CSCSC1 ->{1. BuLi / 2. CH3CH2Br} CCC1SCCCS1
!draw CCC1SCCCS1 ->{1. BuLi / 2. CH3CH2Br} CCC1(CC)SCCCS1 ->{HgCl2 | H2O} CCC(=O)CC
Normal C=O :: Carbon +, meets {R−}
Dithiane :: Carbon −, meets {R+} (1° halide, epoxide, C=O)

## [practice] Check yourself | Try first, then open the answer
? What are the products? (a) acetophenone + {HSCH2CH2SH}, {BF3} (b) product of (a) + Raney Ni, {H2} (c) product of (a) + {HgCl2}, {H2O}
: (a) The thioacetal, 2-methyl-2-phenyl-1,3-dithiolane. (b) **Ethylbenzene.** (c) **Acetophenone** again.
!draw CC1(c2ccccc2)SCCS1 // (a)
!draw CCc1ccccc1 // (b)
!draw CC(=O)c1ccccc1 // (c)
? Which method turns the C=O into {CH2} here? (a) 4-*tert*-butylcyclohexanone, nothing else in the molecule (b) a ketone with an acetal nearby (c) a ketone with a C–Cl bond on a neighboring chain
: (a) Any of the three. (b) **Wolff–Kishner.** Acetals survive base but not HCl. The thioacetal route is risky, because {BF3} could exchange the acetal, too. (c) **Clemmensen.** Hot KOH would eliminate HCl.
? Show how to make 2-heptanone from 1,3-dithiane and two alkyl halides. | Honors
: 2-Heptanone is {CH3–CO–C5H11}. BuLi, then 1-bromopentane; BuLi, then {CH3I}; then {HgCl2}, {H2O}. The order of the two halides does not matter.
!draw C1CSCSC1 ->{1. BuLi / 2. C5H11Br} CCCCCC1SCCCS1
!draw CCCCCC1SCCCS1 ->{1. BuLi / 2. CH3I} CCCCCC1(C)SCCCS1
!draw CCCCCC1(C)SCCCS1 ->{HgCl2 | H2O} CCCCCC(C)=O
? Why can you not make the dithiane anion of *acetone* in the same way? | Honors
: The thioacetal of a ketone has **no hydrogen** between the two sulfur atoms. Only aldehydes (and formaldehyde) give dithianes with such an H.
? You want to make (a) the bond C2–C3 of 3-hydroxy-2-butanone, {CH3CO–CH(OH)CH3} (b) the bond C3–C4 of 4-hydroxy-2-pentanone, {CH3CO–CH2–CH(OH)CH3}. Give each carbon its natural sign. Where do you need umpolung? | Honors
: (a) C=O carbon + and C–OH carbon +: two equal signs, **umpolung** needed (1,2-pattern). (b) The {CH2} next to a C=O can carry a minus (Chapter 18), the C–OH carbon is +. **Normal** polarity (1,3-pattern).
