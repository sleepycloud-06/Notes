# Planning: the order is everything | Solomons 15.12 · Tricks for groups in the wrong place

## Ask three questions about every step | Solomons 15.12A
1. **Where will the new group go**, with the groups that are there *now*?
2. **Will the reaction work** on this ring? (No Friedel–Crafts on poor rings or with free {NH2}.)
3. **Will the reagent destroy something else?** ({HNO3} oxidizes anilines, {KMnO4} eats side chains.)

The simplest case: two groups, one *ortho/para* director and one *meta* director. If they stand *ortho* or *para* to each other, put the ***ortho/para* director first**. If they stand *meta*, put the ***meta* director first**.

!draw c1ccccc1 ->{1. Br2, FeBr3 / 2. HNO3, H2SO4} O=[N+]([O-])c1ccc(Br)cc1{+ ortho}
!draw c1ccccc1 ->{1. HNO3, H2SO4 / 2. Br2, FeBr3} O=[N+]([O-])c1cccc(Br)c1

## Change a director at the right moment | Solomons 15.12A
Many groups can be turned into one of the other kind:

!copy
| Before (*o, p*) | Reagent | After (*m*) |
|---|---|---|
| Alkyl | {KMnO4}, heat | {CO2H} |
| {CH3} | {Cl2} (3 equiv.), light | {CCl3} |

!copy
| Before (*m*) | Reagent | After (*o, p*) |
|---|---|---|
| {NO2} | Fe, HCl | {NH2} |
| C(=O)R | Zn(Hg), HCl | {CH2R} |

So the *same three steps in different order* give different isomers:

!draw Cc1ccccc1 ->{1. HNO3, H2SO4 / 2. KMnO4} O=C(O)c1ccc([N+](=O)[O-])cc1{Para (and ortho)}
!draw Cc1ccccc1 ->{1. KMnO4 / 2. HNO3, H2SO4} O=C(O)c1cccc([N+](=O)[O-])c1{Meta}

### Worked example: 1-Bromo-3-propylbenzene from benzene
Both groups are *ortho/para* directors, but they stand *meta*. So one of them must have been a *meta* director at the time. Which one? Propyl comes from an acyl group! **Acylate, brominate, reduce:**
!draw c1ccccc1 ->{CH3CH2COCl | AlCl3} CCC(=O)c1ccccc1
!draw CCC(=O)c1ccccc1 ->{Br2, FeBr3} CCC(=O)c1cccc(Br)c1
!draw CCC(=O)c1cccc(Br)c1 ->{Zn(Hg), HCl | heat} CCCc1cccc(Br)c1

## Protect, block, and take it off again | Solomons 15.12B
**Protect {NH2} as the amide.** Aniline is too reactive: {HNO3} oxidizes it, {Br2} puts on three bromines, and acid makes {NH3^+}, a *meta* director. With acetic anhydride it becomes *acetanilide*: still *ortho/para*, but tame. At the end acid and water remove the acetyl group.
!draw Nc1ccccc1 ->{(CH3CO)2O} CC(=O)Nc1ccccc1{Acetanilide}
!draw CC(=O)Nc1ccccc1 ->{HNO3, H2SO4} CC(=O)Nc1ccc([N+](=O)[O-])cc1
!draw CC(=O)Nc1ccc([N+](=O)[O-])cc1 ->{1. H3O^+, heat / 2. HO^−} Nc1ccc([N+](=O)[O-])cc1

**Block a place with {SO3H}.** You want *ortho*, but everything goes to *para*? Put {SO3H} there first, do the reaction, and steam it off:
!draw CC(=O)Nc1ccccc1 ->{SO3, H2SO4} CC(=O)Nc1ccc(S(=O)(=O)O)cc1
!draw CC(=O)Nc1ccc(S(=O)(=O)O)cc1 ->{HNO3, H2SO4} CC(=O)Nc1ccc(S(=O)(=O)O)cc1[N+](=O)[O-]
!draw CC(=O)Nc1ccc(S(=O)(=O)O)cc1[N+](=O)[O-] ->{1. dilute H2SO4, heat / 2. HO^−} Nc1ccccc1[N+](=O)[O-]

**A director that disappears.** An {NH2} group can direct three bromines into place and then be *removed* completely, through a diazonium salt ({NaNO2}, HCl, then {H3PO2}; Chapter 20). This is how 1,3,5-tribromobenzene is made. No direct way leads there.

### Worked example: 2-Bromo-4-nitrotoluene
Look at the target: {CH3} on C1, Br on C2, {NO2} on C4. Put {NO2} on first: toluene gives 4-nitrotoluene (separate from *ortho*). Now {CH3} directs *ortho* to itself and {NO2} *meta* to itself: the same place. One product:
!draw Cc1ccccc1 ->{HNO3, H2SO4} Cc1ccc([N+](=O)[O-])cc1
!draw Cc1ccc([N+](=O)[O-])cc1 ->{Br2, FeBr3} Cc1ccc([N+](=O)[O-])cc1Br

## A checklist for retrosynthesis | Honors
- Mark every group as *o/p* or *m*, and as "can be made from …".
- *Two *ortho/para* directors in *meta*:* one of them was C=O or {NO2}.
- *Two *meta* directors in *para*:* one of them was alkyl or {NH2}.
- *Three groups in 1,3,5:* think of {NH2} that left.
- Put the **Friedel–Crafts step early**, the **oxidation late**, the **nitration** where the ring is just rich enough.
- *Ortho* and *para* mixtures are allowed if you say "separate". Prefer routes in which only one place is open.

## Common confusions | Why each one is tempting
- **Nitrate first, then Friedel–Crafts.** The second step does not work.
- **Forgetting to take the protecting group off.** It is a step. Write it.
- **{KMnO4} while a second alkyl group is still needed.** Both burn.
- **Starting with the hardest group.** Start with the question which *pattern* you need.

## [copy] In your notebook
### Same tools, other order (wide)
!draw Cc1ccccc1 ->{1. HNO3, H2SO4 / 2. KMnO4} O=C(O)c1ccc([N+](=O)[O-])cc1
!draw Cc1ccccc1 ->{1. KMnO4 / 2. HNO3, H2SO4} O=C(O)c1cccc([N+](=O)[O-])c1
### Switches
To *m* :: Alkyl to {CO2H}
To *o, p* :: {NO2} to {NH2}, C=O to {CH2}
{NH2} :: Protect as {NHCOCH3}
*Para* place :: Block with {SO3H}
Two *o/p* groups in *meta* :: One was C=O or {NO2}

## [practice] Check yourself | Try first, then open the answer
? Make 3-chloroaniline and 4-chloroaniline from benzene.
: *Meta*: nitrate, chlorinate, reduce ({NO2} directs *meta*). *Para*: chlorinate, nitrate (separate *ortho*), reduce.
? All three plans fail. Say why. (a) Nitrobenzene + {CH3CH2Cl}, {AlCl3} to 3-ethylnitrobenzene. (b) Aniline + {HNO3}, {H2SO4} to 4-nitroaniline. (c) 4-Ethyltoluene + {KMnO4} to 4-ethylbenzoic acid.
: (a) No Friedel–Crafts on a ring with {NO2}. (b) Aniline is oxidized, and what survives is {NH3^+}, which directs *meta*. (c) Both side chains are burned: benzene-1,4-dicarboxylic acid.
? Find a way to 4-ethylbenzoic acid from ethylbenzene.
: Bring the carbon in from outside, with a Grignard reagent ([Chapter 12](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch12-carbonyls.html)).
!draw CCc1ccccc1 ->{Br2, FeBr3} CCc1ccc(Br)cc1 ->{1. Mg, Et2O / 2. CO2 / 3. H3O^+} CCc1ccc(C(=O)O)cc1
? Make 2-bromo-4-methylaniline from 4-methylaniline. Why not simply add {Br2}?
: {Br2} alone puts bromine on *both* sides of the {NH2}. So make the amide first, add one {Br2}, and hydrolyze.
!draw Nc1ccc(C)cc1 ->{(CH3CO)2O} CC(=O)Nc1ccc(C)cc1
!draw CC(=O)Nc1ccc(C)cc1 ->{Br2} CC(=O)Nc1ccc(C)cc1Br
!draw CC(=O)Nc1ccc(C)cc1Br ->{1. H3O^+, heat / 2. HO^−} Nc1ccc(C)cc1Br
? Make 1,3,5-tribromobenzene from aniline. | Honors
: {Br2} in water (three times), then {NaNO2}, HCl, then {H3PO2}: the {NH2} group did its work and leaves.
!draw Nc1ccccc1 ->{3 Br2 | H2O} Nc1c(Br)cc(Br)cc1Br ->{1. NaNO2, HCl / 2. H3PO2} Brc1cc(Br)cc(Br)c1
