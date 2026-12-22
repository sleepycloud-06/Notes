# Hydroboration: water the other way round | Solomons 8.6–8.10 · the anti-Markovnikov alcohol

## What we could not make so far | Solomons 8.6
Both roads of the last section put OH on the *more* substituted carbon. What if you want 1-propanol from propene? Hydroboration–oxidation does it. H and OH are added in the opposite sense, and on top of that both come from the same side.

!draw CC=C ->{1. BH3·THF / 2. H2O2, NaOH} CCCO
!draw CC1=CCCCC1 ->{1. BH3·THF / 2. H2O2, NaOH} C[C@@H]1CCCC[C@H]1O{trans, racemic}

## Step 1: boron and hydrogen arrive together | Solomons 8.7
Borane, {BH3}, has only six electrons around boron. It is an electrophile, and the π bond attacks it. But in the same instant one hydrogen of the borane moves over to the other carbon. Four atoms take part in one step:

!draw CC=C + [BH3] -> CC1~[H]~[BH2]~C1{ts} -> CCCB{propylborane}

Three consequences follow from this picture.

**No free cation, no rearrangement.**

**Syn addition.** H and B are part of the same molecule and cannot reach opposite faces. Both end up on the same side of the double bond.

**Boron goes to the less substituted carbon.** It is the bulkier partner and prefers the open end. There is also an electronic reason: in the transition state the carbon that will receive H carries a little positive charge, and the more substituted carbon bears that better.

Look closely at that last point. Boron is the electrophile here, and the electrophile goes to the end where the *other* carbon can hold the charge. That is exactly Markovnikov's rule! The product only *looks* reversed because boron, and not hydrogen, plays the part of the electrophile.

A borane has three B–H bonds, so it can react with three alkenes. Bulky boranes with one B–H bond do it once and are even choosier about the position.

## Step 2: oxygen takes the place of boron | Solomons 8.8
Hydrogen peroxide and base form {HOO−}. It gives a lone pair to boron. (The other two groups on boron are drawn as {CH3} here.)

!draw CCCB(C)C + [O-]O{lp 0:3,1:2} -> CCC[B-](C)(C)OO{lp 6:2,7:2} | 1:0>0:3

Now comes a move you know from cations. The carbon group slides from boron to the neighboring oxygen, *with its electron pair*, and pushes {HO−} out:

!draw CCC[B-](C)(C)OO{lp 6:2,7:2} ->{1,2-shift} CCCOB(C)C{lp 3:2} + [OH-]{lp 0:3} | 0:2-3>0:6 0:6-7>0:7

The carbon moves over with the same face it had on boron, so its configuration is **kept**. Finally water and base split the B–O bond and release the alcohol.

Put both steps together: OH ends up exactly where boron was, on the less substituted carbon and on the same side as the new H.

### Worked example: Why is the product from 1-methylcyclohexene *trans*?
H adds to the carbon with the {CH3}, and B to its neighbor, both from the same face, say from above. So on the first carbon the new H points up, and the {CH3} is pushed down. On the second carbon B, and later OH, points up. {CH3} down and OH up: **trans**. The groups that were *added* (H and OH) are *cis*. Do not confuse them with the groups you *see* in the drawing.

## Three ways to add water | Solomons 8.9
!copy
| Reagents | OH goes to | H and OH | Rearrangement |
|---|---|---|---|
| {H2O}, {H2SO4} | more substituted C | both sides | possible |
| 1. {Hg(OAc)2}, {H2O} 2. {NaBH4} | more substituted C | not controlled | no |
| 1. {BH3}·THF 2. {H2O2}, NaOH | less substituted C | same side (syn) | no |

If you treat the alkylborane with acetic acid instead of peroxide, hydrogen takes the place of boron, and the result is an alkane. With deuterated reagents you can place D precisely.

## Common confusions | why each one is tempting
- **Drawing a carbocation.** There is none. Everything in step 1 happens at once.
- **"Syn addition gives a *cis* product."** The added H and OH are *cis*. The visible groups, {CH3} and OH, are then *trans*.
- **Inverting the carbon in step 2.** The shift keeps the configuration.

## [copy] In your notebook | drawings first, then the why
### Hydroboration–oxidation (wide)
!draw CC1=CCCCC1 ->{1. BH3·THF / 2. H2O2, NaOH} C[C@@H]1CCCC[C@H]1O{trans, racemic}
!draw CC=C + [BH3] -> CC1~[H]~[BH2]~C1{ts} -> CCCB
where :: OH on the less substituted carbon
side :: H and OH from the same face
skeleton :: never rearranges
why :: B is the electrophile and takes the open end; H follows in the same step
step 2 :: C moves from B to O and keeps its configuration

## [practice] Check yourself | try first, then open the answer
? How would you make 3-methyl-1-butanol from an alkene?
: OH sits at the end of the chain, on the less substituted carbon: 3-methyl-1-butene, hydroboration–oxidation.
!draw C=CC(C)C ->{1. BH3·THF / 2. H2O2, NaOH} OCCC(C)C
? Choose reagents to turn 1-methylcyclopentene into (a) 1-methylcyclopentanol, (b) *trans*-2-methylcyclopentanol.
: (a) OH on the substituted carbon: {Hg(OAc)2} in water, then {NaBH4} (or dilute acid). (b) OH on the other carbon, syn to H: {BH3}·THF, then {H2O2} and NaOH.
? Repeat (b) with {BD3} instead of {BH3}. Where is D, and which side is it on?
: D goes where H went, to the carbon with the {CH3}. It is on the same side of the ring as the OH.
? Why does 2-hexene give a mixture, while 1-hexene gives nearly pure 1-hexanol?
: In 2-hexene both carbons of the double bond carry one group, so boron finds them about equally open.
