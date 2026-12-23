# Two ways to add, and a balance | Solomons 16.1–16.3, 16.6 · which nucleophile needs which conditions

## What is new in this chapter | Solomons 16.6
Hydride and Grignard reagents are so strong that they add once and for all. The nucleophiles of this chapter are weaker: water, alcohols, amines, cyanide. What can enter can also leave again. So most reactions here are **equilibria**, and you will often ask two questions: *what forms?* and *how do I push it to the end?*

The first step is always the same. The nucleophile makes a bond to the carbon, and the C=O opens to C–O. The differences come afterwards:

!copy
| Nucleophile | First product | What happens next | In the end |
|---|---|---|---|
| # It stays |
| {H−}, {R−} | alkoxide | takes {H+} | alcohol (Chapter 12) |
| {^−CN} | alkoxide | takes {H+} | cyanohydrin |
| # Water leaves |
| ROH | hemiacetal | loses {H2O}, second ROH adds | acetal |
| {RNH2} | amino alcohol | loses {H2O} | imine, C=N |
| {R2NH} | amino alcohol | loses {H2O}, with an H from C | enamine, C=C–N |
| # The oxygen leaves with phosphorus |
| {R2C=PPh3} | ring of four | loses {Ph3P=O} | alkene, C=C |

Come back to this table after every section. It is the whole chapter.

## Names in one minute | Solomons 16.2–16.3
- **Aldehydes** end in **-al**. The CHO carbon is number 1, so you never write the number: 3-methylbutanal. On a ring: *cyclohexane***carbaldehyde**.
- **Ketones** end in **-one**, with the lowest possible number: 2-pentanone (or pentan-2-one).
- **As a branch,** CHO is *formyl* and {CH3CO} is *acetyl*.

These old names are used every day:

!draw [H]C([H])=O // formaldehyde
!draw CC=O // acetaldehyde
!draw O=Cc1ccccc1 // benzaldehyde
!draw CC(C)=O // acetone
!draw CC(=O)c1ccccc1 // acetophenone
!draw O=C(c1ccccc1)c1ccccc1 // benzophenone

**Boiling points** lie in the middle: butane −0.5 °C, propanal 49 °C, acetone 56 °C, 1-propanol 97 °C. The C=O dipoles attract each other, but there is no O–H for hydrogen bonds. Water, however, can give its H to the oxygen, so small aldehydes and ketones mix with water.

## Two ways in | Solomons 16.6
**A strong nucleophile goes first.** It attacks, and the oxygen gets its proton afterwards:

!draw N#[C-]{lp 1:1} + CC(C)=O{lp 3:2} <=> CC(C)([O-])C#N{lp 3:3} ->{H–CN} CC(C)(O)C#N | 0:1>1:1 1:1-3>1:3

**A weak nucleophile needs help.** Acid puts a proton on the oxygen first. Now the carbon carries much more positive charge, and even an alcohol can attack:

!draw CC(C)=O{lp 3:2} + [H][O+](C)[H] <=> CC(C)=[OH+]{lp 3:1} + CO | 0:3>1:0 1:0-1>1:1
!draw CO{lp 1:2} + CC(C)=[OH+]{lp 3:1} <=> CC(C)(O)[OH+]C{lp 3:2} ->{− H^+} CC(C)(O)OC | 0:1>1:1 1:1-3>1:3

**Keep the two worlds apart.** In acid your drawing contains {H3O+} and {ROH2+}, but never {HO−} or {RO−}. In base it is the other way round. A mechanism with both on one line cannot be right.

## Aldehydes before ketones | Solomons 16.6B, numbers Honors
Aldehydes react faster *and* give more product, for two reasons. **Room:** at the carbon, three neighbors become four and move closer together. An H takes no room. **Electrons:** alkyl groups push electrons to the poor carbon and make it more content.

You can measure this with the simplest nucleophile, water. It gives a **hydrate**, with two OH groups on one carbon. How much of the compound is hydrate when you dissolve it in water?

| Compound | As hydrate | Why |
|---|---|---|
| acetone | 0.1% | two alkyl groups |
| benzaldehyde | about 1% | the C=O is conjugated with the ring and would lose that |
| acetaldehyde | about 50% | one alkyl group |
| formaldehyde | 99.9% | none |
| chloral, {CCl3CHO} | almost 100% | three Cl pull electrons away |

Usually a hydrate cannot be isolated: when the water goes, so does the hydrate. Chloral hydrate is an exception, a solid that you can hold in your hand.

### Worked example: A ring that wants to be attacked | Honors
Cyclopropanone in water is present almost completely as its hydrate. Why?
The carbon of a C=O wants 120°, but the ring allows only 60°. After the addition it wants 109°. That is still far from 60°, but closer. The addition **releases strain**. For the same reason small-ring ketones are especially reactive.

## An exchange you cannot see | Honors
Put acetone into water that contains heavy oxygen, {H2^{18}O}, and add a drop of acid. Nothing seems to happen, and the NMR spectrum shows only acetone. But a mass spectrum tells another story: the molecular ion moves from 58 to 60.

!draw CC(C)=O + O{heavy water; mark 0} <=>{H^+} CC(C)(O)O{hydrate; mark 4} <=>{H^+} CC(C)=O{mark 3} + O{normal water}
!cap The marked oxygen is ^{18}O.

The hydrate has two OH groups that are equal except for the label. When it falls apart, either one can leave. Only 0.1% of the ketone is hydrate at any moment, but every molecule has its turn. Remember this for later: *a species that you never see can still carry the whole reaction.*

## Common confusions | why each one is tempting
- **"More acid is always faster."** Acid helps the C=O but also takes the lone pair of a basic nucleophile such as an amine. Section 6 shows the compromise.
- **"More reactive means less product."** For alkenes and cations you learned that reactive species are unstable. Here the unstable partner is the *starting material*, so aldehydes win in speed and in yield.
- **Benzaldehyde and phenylacetaldehyde.** The first has CHO directly on the ring, the second has a {CH2} in between.
- **A proton from {H3O+} in a basic mechanism.** In base the proton comes from water or alcohol, and {HO−} or {RO−} remains.

## [copy] In your notebook
### Strong nucleophile: first Nu, then {H+} (wide)
!draw N#[C-]{lp 1:1} + CC(C)=O{lp 3:2} -> CC(C)([O-])C#N{lp 3:3} ->{H^+} CC(C)(O)C#N | 0:1>1:1 1:1-3>1:3
### Weak nucleophile: first {H+}, then Nu (wide)
!draw CO{lp 1:2} + CC(C)=[OH+]{lp 3:1} -> CC(C)(O)[OH+]C{lp 3:2} ->{− H^+} CC(C)(O)OC | 0:1>1:1 1:1-3>1:3
### Who is more reactive?
HCHO > RCHO > {R2C=O} :: room and electrons
pulling groups ({CCl3}, {CF3}) :: more addition
conjugation :: less addition
### Never together
in acid :: no {HO−}, no {RO−}
in base :: no {H3O+}, no {OH2+} group

## [practice] Check yourself | try first, then open the answer
? Name these compounds.
!draw CCC(C)CC=O // (a)
!draw O=CC1CCCC1 // (b)
!draw CC(=O)CCC=C // (c)
!draw CC(=O)c1ccc(Br)cc1 // (d)
: (a) **3-methylpentanal**; the CHO carbon is C1. (b) **Cyclopentanecarbaldehyde.** (c) **5-Hexen-2-one**; the C=O gets the lowest number, not the C=C. (d) **4′-Bromoacetophenone**, or 1-(4-bromophenyl)ethanone.
? Put in order of boiling point: 1-butanol, pentane, butanal. All weigh 72 to 74.
: Pentane (36 °C) < butanal (76 °C) < 1-butanol (117 °C). Only weak attractions, then dipoles, then hydrogen bonds.
? Which compound of each pair has more hydrate in water? (a) acetone or 1,1,1-trifluoroacetone (b) propanal or 2,2-dimethylpropanal (c) acetaldehyde or acrolein, {CH2=CHCHO}
: (a) **Trifluoroacetone.** {CF3} pulls electrons and makes the carbon more positive. (b) **Propanal.** The *tert*-butyl group is crowded, and in the hydrate its neighbors stand even closer. (c) **Acetaldehyde.** Acrolein would lose the conjugation of C=C and C=O.
? For each nucleophile, say whether you would add acid or not: {CH3OH}, {CH3MgBr}, {^−CN}, {H2O}.
: {CH3OH} and {H2O}: a drop of **acid**, because they are weak (base works for {H2O}, too, since {HO−} is a strong nucleophile). {CH3MgBr}: **never**, acid destroys it. {^−CN}: **no strong acid**, it would turn cyanide into HCN, which is hardly a nucleophile.
? A student draws: ketone + {CH3OH} -> tetrahedral carbon with {O−} and {^+OHCH3}, "in acid". What is wrong, and how is it repaired?
: In acid no {O−} survives. The C=O must take its proton *before* the attack. Then the oxygen becomes a neutral OH, and only the {CH3OH} part carries a plus until it loses its proton.
? Cyclohexanone is stirred with {H2^{18}O} and a trace of acid, then dried. Which mass does the molecular ion have, and which species explains it? | Honors
: 98 + 2 = **100**. The hydrate, 1,1-cyclohexanediol, with one normal and one heavy OH. It loses either of them. With a large excess of heavy water almost all molecules carry {^{18}O} in the end.
