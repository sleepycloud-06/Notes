# Rings that are not simple chairs | Builds on Solomons 4.10–4.14, 7.4 · Half-chairs, twists, large rings, bridges

## How much does each group want to be equatorial? | A values
Chapter 4 counted 1,3-diaxial contacts for {CH3}. For other groups you look the number up. The **A value** is the energy difference between axial and equatorial on a cyclohexane, in kcal/mol:

!copy
| Group | A | Group | A |
|---|---|---|---|
| F, CN | 0.2 | {CH3} | 1.7 |
| Cl, Br, I | 0.5 | {C2H5} | 1.8 |
| {OCH3} | 0.6 | {CH(CH3)2} | 2.2 |
| OH | 0.6 to 0.9 | {C6H5} | 2.8 |
| {CO2R} | 1.3 | {C(CH3)3} | 5 |

Some of these are surprising:

- **Br is larger than Cl, but not worse.** Its bond is longer, so it stands farther away.
- **CN is thin** like a needle. It slips between the axial H atoms.
- **Ethyl and isopropyl are hardly worse than methyl.** They can turn an H inward. *tert*-Butyl cannot: one {CH3} always points into the ring.

A values add up only if the groups do not touch each other. On neighboring carbons you must also count their gauche contact.

## When even the chair gives up | Solomons problem 4.50
In *trans*-1,3-di-*tert*-butylcyclohexane one group is axial in *any* chair. That costs 5 kcal/mol. A **twist-boat** costs 5.5 kcal/mol by itself, but there both groups find good places. So this molecule leaves the chair and lives as a twist-boat. The *cis* isomer has both groups equatorial in a normal chair.

## Cyclohexene: the half-chair | Solomons 7.4
A C=C in the ring makes four carbons flat. The other two bend up and down:

<svg xmlns="http://www.w3.org/2000/svg" width="440" height="196" viewBox="0 0 440 196" role="img" aria-label="Half-chair of cyclohexene: four carbons around the double bond lie in one plane, one carbon is above and one below it" font-size="12.5" fill="var(--ink)"><path d="M162.5 109.5 L96.7 112.5 L60.4 99.7 L81.7 82.5Z" fill="var(--move)" stroke="none" stroke-width="0.1" fill-opacity="0.17" stroke-linejoin="round"/><path d="M60.4 99.7L81.7 82.5" fill="none" stroke="var(--ink)" stroke-width="2.1"/><path d="M81.7 82.5L147.3 94.8" fill="none" stroke="var(--ink)" stroke-width="2.1"/><path d="M147.3 94.8L183.4 77.1" fill="none" stroke="var(--ink)" stroke-width="2.1"/><path d="M183.4 77.1L162.5 109.5" fill="none" stroke="var(--ink)" stroke-width="2.1"/><path d="M162.5 109.5L96.7 112.5" fill="none" stroke="var(--ink)" stroke-width="2.1"/><path d="M96 114.4L59.7 101.6" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M97.4 110.6L61 97.8" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M81.7 82.5L71.9 29.8" fill="none" stroke="var(--arrow)" stroke-width="2.2"/><text x="71.9" y="24.8" text-anchor="middle" font-size="13.5" fill="var(--arrow)" font-weight="700">a′</text><path d="M162.5 109.5L181.9 159.9" fill="none" stroke="var(--arrow)" stroke-width="2.2"/><text x="181.9" y="173.9" text-anchor="middle" font-size="13.5" fill="var(--arrow)" font-weight="700">a′</text><path d="M147.3 94.8L154.6 147.5" fill="none" stroke="var(--ink)" stroke-width="1.7"/><text x="154.6" y="161.5" text-anchor="middle" font-size="13.5" font-weight="700">a</text><path d="M183.4 77.1L179 23.7" fill="none" stroke="var(--ink)" stroke-width="1.7"/><text x="179" y="18.7" text-anchor="middle" font-size="13.5" font-weight="700">a</text><path d="M81.7 82.5L56.4 106.3" fill="none" stroke="var(--muted)" stroke-width="1.2"/><path d="M147.3 94.8L162.9 71.1" fill="none" stroke="var(--muted)" stroke-width="1.2"/><path d="M183.4 77.1L230.1 86.3" fill="none" stroke="var(--muted)" stroke-width="1.2"/><path d="M162.5 109.5L180.5 87.4" fill="none" stroke="var(--muted)" stroke-width="1.2"/><text x="250" y="48" font-size="12.2">Four carbons lie in one plane</text><text x="250" y="65" font-size="12.2">(green). The other two stand</text><text x="250" y="82" font-size="12.2">above and below it.</text><text x="250" y="99" font-size="12.2"></text><text x="250" y="116" font-size="12.2"><tspan font-weight="700">a′</tspan>, <tspan font-style="italic">pseudoaxial</tspan>: on the carbons</text><text x="250" y="133" font-size="12.2">next to C=C. Here a leaving</text><text x="250" y="150" font-size="12.2">group lines up with the π bond.</text></svg>

The {CH2} groups next to the C=C have positions that are only roughly axial and equatorial, called **pseudoaxial** and **pseudoequatorial**. Two things to remember:

- A half-chair flips twice as easily as a chair (about 5 instead of 11 kcal/mol). Groups prefer equatorial less strongly, because there are fewer axial H to meet.
- A **pseudoaxial** bond next to the C=C is parallel to the π orbitals. A leaving group goes from there, and a nucleophile or base arrives there. This is [Honors 1](https://sleepycloud-06.github.io/Notes/courses/chem-220/honors-1-orbitals.html#s3) at work.

Rings with an oxygen or a C=O are similar: each {CH2} that is missing takes away one axial H. In 1,3-dioxane even a *tert*-butyl group on C5 costs only 1.4 kcal/mol when axial, since on that side there are two oxygens without H.

## Large rings, and why 8 to 11 is a bad size
| Ring | Strain (kcal/mol) | Reason |
|---|---|---|
| 3, 4 | 27, 26 | Angles |
| 5 | 6 | Eclipsed bonds |
| 6 | 0 | |
| 7 | 6 | Eclipsed bonds |
| 8 to 11 | 10 to 13 | H atoms bump *across* the ring |
| 14 and more | About 0 | Like two parallel zigzag chains |

In a medium ring some H atoms point inward and meet others on the far side. This is **transannular strain**. It is why rings of 8 to 11 are the hardest to close: the chain must bring its ends together *and* build up this strain.

**A *trans* C=C in a ring** needs room as well. *trans*-Cyclooctene is the smallest one that you can put in a bottle. It is about 11 kcal/mol higher than *cis*, and the chain has to swing around the C=C like a handle. This makes the molecule **chiral**, without any chiral center.

## Bridges and double bonds: Bredt’s rule | Solomons problem 7.59
In a small bicyclic molecule a C=C cannot start at a **bridgehead**. Why? The two p orbitals of a π bond must be parallel. The bridges hold them at almost a right angle. You can also see it like this: in one of the two rings the C=C would be *trans*, and a *trans* double bond needs a ring of eight.

!draw CC1(C)[C@H]2CC[C@@H]1[C@@H](Br)C2{No C=C at the bridgeheads; at .73,1.43,.59 -.2,.64,.47 -1.19,1.2,.95 .02,-.49,.92 -.99,-1.13,.6 -1.29,-.65,-.49 -.38,.18,-.68 .62,-.52,-.91 1.73,.25,-1.66 .95,-.91,.2}

This makes predictions easy. If an elimination could only give a bridgehead alkene, it does not happen. If the molecule is large enough (one ring of eight or more), it does. Taxol has such a C=C.

### Worked example: Which H can go?
2-Bromobicyclo[2.2.1]heptane has H atoms on C1 (a bridgehead) and on C3. A base gives only bicyclo[2.2.1]hept-2-ene. The H on C1 is not touched. A 1,2-double bond would break Bredt’s rule.

!draw Br[C@@H]1C[C@H]2CC[C@@H]1C2{at 2.18,-.09,.62 .79,-.53,.09 .54,-.02,-1 -.51,.59,-.79 -1.42,-.22,-.6 -1.15,-.67,.52 -.11,-.09,.81 -.32,1.02,.34} ->{KOC(CH3)3} C1=CC2CCC1C2{at -1.07,-.25,-.43 -.83,-.66,.53 .18,-.11,.9 1.11,-.51,.2 .83,-.04,-.92 -.22,.57,-.7 -.01,1,.43}

## Small rings are not flat | Solomons problems 4.42, 4.45
Cyclobutane bends by about 30° like a book that is slightly open. So there are axial and equatorial places here, too. In *cis*-1,3-dimethylcyclobutane both groups can be equatorial, in the *trans* isomer one must be axial. So *cis* is the more stable one, as in cyclohexane. Cyclopentane looks like an open envelope, and the flap wanders around the ring.

## Common confusions | Why each one is tempting
- **Adding A values for groups that touch.** *cis*-1,3 diaxial groups cost much more than the sum.
- **"Bigger atom, bigger A value."** Bond length counts as well.
- **Drawing cyclohexene as a chair.** Four of its atoms lie in a plane.
- **"The *trans* isomer is always more stable."** For 1,3-positions on rings of four and six it is *cis*.

## [copy] In your notebook
### Half-chair (wide)
<svg xmlns="http://www.w3.org/2000/svg" width="440" height="196" viewBox="0 0 440 196" role="img" aria-label="Half-chair of cyclohexene: four carbons around the double bond lie in one plane, one carbon is above and one below it" font-size="12.5" fill="var(--ink)"><path d="M162.5 109.5 L96.7 112.5 L60.4 99.7 L81.7 82.5Z" fill="var(--move)" stroke="none" stroke-width="0.1" fill-opacity="0.17" stroke-linejoin="round"/><path d="M60.4 99.7L81.7 82.5" fill="none" stroke="var(--ink)" stroke-width="2.1"/><path d="M81.7 82.5L147.3 94.8" fill="none" stroke="var(--ink)" stroke-width="2.1"/><path d="M147.3 94.8L183.4 77.1" fill="none" stroke="var(--ink)" stroke-width="2.1"/><path d="M183.4 77.1L162.5 109.5" fill="none" stroke="var(--ink)" stroke-width="2.1"/><path d="M162.5 109.5L96.7 112.5" fill="none" stroke="var(--ink)" stroke-width="2.1"/><path d="M96 114.4L59.7 101.6" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M97.4 110.6L61 97.8" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M81.7 82.5L71.9 29.8" fill="none" stroke="var(--arrow)" stroke-width="2.2"/><text x="71.9" y="24.8" text-anchor="middle" font-size="13.5" fill="var(--arrow)" font-weight="700">a′</text><path d="M162.5 109.5L181.9 159.9" fill="none" stroke="var(--arrow)" stroke-width="2.2"/><text x="181.9" y="173.9" text-anchor="middle" font-size="13.5" fill="var(--arrow)" font-weight="700">a′</text><path d="M147.3 94.8L154.6 147.5" fill="none" stroke="var(--ink)" stroke-width="1.7"/><text x="154.6" y="161.5" text-anchor="middle" font-size="13.5" font-weight="700">a</text><path d="M183.4 77.1L179 23.7" fill="none" stroke="var(--ink)" stroke-width="1.7"/><text x="179" y="18.7" text-anchor="middle" font-size="13.5" font-weight="700">a</text><path d="M81.7 82.5L56.4 106.3" fill="none" stroke="var(--muted)" stroke-width="1.2"/><path d="M147.3 94.8L162.9 71.1" fill="none" stroke="var(--muted)" stroke-width="1.2"/><path d="M183.4 77.1L230.1 86.3" fill="none" stroke="var(--muted)" stroke-width="1.2"/><path d="M162.5 109.5L180.5 87.4" fill="none" stroke="var(--muted)" stroke-width="1.2"/><text x="250" y="48" font-size="12.2">Four carbons lie in one plane</text><text x="250" y="65" font-size="12.2">(green). The other two stand</text><text x="250" y="82" font-size="12.2">above and below it.</text><text x="250" y="99" font-size="12.2"></text><text x="250" y="116" font-size="12.2"><tspan font-weight="700">a′</tspan>, <tspan font-style="italic">pseudoaxial</tspan>: on the carbons</text><text x="250" y="133" font-size="12.2">next to C=C. Here a leaving</text><text x="250" y="150" font-size="12.2">group lines up with the π bond.</text></svg>

Flips :: About 5 kcal/mol, easier than a chair (11)
Leaving groups :: Go from the pseudoaxial place
### Rings
8 to 11 :: Strained across the ring, hard to close
*Trans* C=C :: Needs a ring of 8 or more
Bredt :: No C=C at the bridgehead of a small bicycle
### When a chair is not enough
*trans*-1,3-Di-*tert*-butyl :: Twist-boat

## [practice] Check yourself | Try first, then open the answer
? Which chair of *trans*-1-bromo-4-methylcyclohexane is better, and by how much? What share of the molecules is in it at 25 °C?
: Both equatorial against both axial: 1.7 + 0.5 = **2.2 kcal/mol**. 10^{2.2/1.36} = 41, so about **98%** diequatorial.
? *cis*-1-Isopropyl-4-methylcyclohexane: which group is axial, and what is the ratio?
: One must be axial. {CH3} (1.7) is cheaper than isopropyl (2.2). Difference 0.5 kcal/mol, **2.3 : 1** in favor of axial {CH3}.
? Why is *cis*-1,4-di-*tert*-butylcyclohexane not a normal chair?
: In a *cis*-1,4 isomer one group is axial in every chair: 5 kcal/mol. A **twist-boat** costs about as much and gives both groups room.
? *trans*-Cyclooctene can be separated into two enantiomers, *trans*-cyclodecene cannot (at room temperature). Why?
: In both the chain swings around the C=C. In the ring of eight it is too short to swing past the double bond (barrier about 35 kcal/mol). In the ring of ten it is long enough, and the two forms turn into each other quickly.
? Which of these can exist in a bottle? (a) bicyclo[2.2.2]oct-1-ene (b) bicyclo[2.2.2]oct-2-ene (c) bicyclo[5.3.1]undec-1(11)-ene, with a ring of eight and more around the C=C
: **(b)** without any trouble, since its C=C is not at a bridgehead. **(c)** as well, because the large ring can hold a *trans* C=C. (a) breaks Bredt’s rule in a small molecule.
