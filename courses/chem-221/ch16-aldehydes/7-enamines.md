# Enamines, and how to tell all these products apart | Solomons 16.8D · what the nucleophile can still give away

## No hydrogen left on nitrogen | Solomons 16.8D
A *secondary* amine, {R2NH}, adds to the C=O and loses water just like a primary one. But the iminium ion that forms has no H on nitrogen. It finds the nearest H it can lose, on the *neighboring carbon*. The electrons of this C–H bond make a C=C, and the nitrogen gets its lone pair back. The product is an **enamine** (*ene* + *amine*):

!draw O=C1CCCC1 + C1CCNC1 <=>{H^+} OC1(N2CCCC2)CCCC1{an amino alcohol} ->{H^+ | − H2O} C1CCC(=[N+]2CCCC2)C1{iminium ion}
!draw [H]C1CCCC1=[N+]1CCCC1 ->{base takes H} C1=C(N2CCCC2)CCC1{an enamine} | 0:0-1>0:1-5~0.5 0:5-6>0:6~-0.6

Everything is reversible. To get the enamine, take out the water. To get the ketone back, add water and acid.

A **tertiary** amine can attack but has nothing at all to give away. It leaves again, and nothing happens.

## Why enamines are worth the trouble | Solomons 16.8D, preview of 18.9
The lone pair of the nitrogen is next to the C=C and pushes into it:

!draw C1=C(N2CCCC2)CCC1{lp 2:1} <-> [CH-]1CCCC1=[N+]1CCCC1 | 0:2>0:1-2 0:0-1>0:0

Look where the minus appears: on the carbon *next* to the old C=O carbon. An enamine is a **carbon nucleophile**. In Chapter 18 it will attack alkyl halides and acyl chlorides. So a ketone, which is an electrophile, has got a nucleophilic neighbor.

## One question decides | Solomons 16.7–16.8, summary
After the loss of water every one of these reactions has a cation with C=O^+ or C=N^+. What happens next depends on one question: *where is the easiest H (or the next nucleophile)?*

!copy
| Nucleophile | The cation | How it finds peace | Product |
|---|---|---|---|
| ROH | {C=O^+R} | a second ROH adds | acetal |
| {RNH2} | {C=N^+HR} | loses H from **N** | imine |
| {R2NH} | {C=N^+R2} | loses H from the neighbor **C** | enamine |
| {R3N} | none | leaves again | nothing |

### Worked example: Five amines and cyclohexanone
What forms from cyclohexanone with (a) {NH3} (b) aniline (c) dimethylamine (d) triethylamine (e) {(CH3)2N–NH2}?

(a) Imine, {C=NH}; without a group on N it is not very stable. (b) Imine. (c) Enamine. (d) Nothing. (e) Look for the nitrogen with H: the {NH2} end. A hydrazone.

### Worked example: A secondary amine without a way out | Honors
Benzaldehyde and dimethylamine: the iminium ion has no H on N, and the neighboring carbon belongs to the ring and has no H to lose either. So no enamine can form. The ion can only take a second nucleophile, for example another amine, or water, which takes it back.

## Which side gets the C=C? | Honors
2-Methylcyclohexanone has two neighbors that could lose an H. From alkenes you would expect the more substituted C=C. The enamine forms the *less* substituted one:

!draw CC1CCCCC1=O + C1CCNC1 ->{H^+ | − H2O} CC1CCCC=C1N1CCCC1{main product}

For the lone pair to help the C=C, the {NR2} group must lie flat, in the plane of the double bond. In the other isomer the {CH3} would sit in the same plane, right in its way. (This kind of crowding across a double bond is called **allylic strain**, [Honors 3](https://sleepycloud-06.github.io/Notes/courses/chem-220/honors-3-shapes.html#s1).) So the enamine puts new groups on the *less* crowded side of a ketone. That is hard to do in other ways.

## Small amines as catalysts | Honors
If iminium ions and enamines form and fall apart so easily, a little amine is enough to serve many molecules. The amino acid **proline** has a secondary amine. It turns a ketone into an enamine, holds the partner in place with its acid group, and makes one enantiomer. Afterwards water sets it free. Benjamin List and David MacMillan received the Nobel Prize in 2021 for this idea: catalysis with small organic molecules, without a metal and without an enzyme.

## Common confusions | why each one is tempting
- **An imine from a secondary amine.** Neutral C=N with two more groups on N would give nitrogen four bonds. Count them.
- **An enamine from an aldehyde or ketone without an H on the neighbor carbon.** There is none to lose.
- **Enamine and enol.** N instead of O, but the same idea: a lone pair next to a C=C.
- **Putting the C=C between C and N.** In an *en*amine the double bond is C=C, the nitrogen is attached to it.
- **Protons.** In the mechanism the acid is a catalyst. It comes back at the end.

## [copy] In your notebook
### Enamine: the last H comes from carbon (wide)
!draw [H]C1CCCC1=[N+]1CCCC1 ->{− H^+} C1=C(N2CCCC2)CCC1 | 0:0-1>0:1-5~0.5 0:5-6>0:6~-0.6
### Which amine?
1° amine :: imine, loses H from N
2° amine :: enamine, loses H from C
3° amine :: nothing
### Nucleophilic carbon (wide)
!draw C1=C(N2CCCC2)CCC1{lp 2:1} <-> [CH-]1CCCC1=[N+]1CCCC1 | 0:2>0:1-2 0:0-1>0:0
### Honors
unsymmetrical ketone :: C=C on the less crowded side

## [practice] Check yourself | try first, then open the answer
? Give the products (H^+ as catalyst, water removed). (a) 3-pentanone + pyrrolidine (b) 3-pentanone + methylamine (c) phenylacetaldehyde + diethylamine (d) cyclohexanone + triethylamine
: (d) No reaction. The others:
!draw CCC(=CC)N1CCCC1 // (a)
!draw CCC(CC)=NC // (b)
!draw CCN(CC)/C=C/c1ccccc1 // (c)
? Draw the mechanism for the hydrolysis of 1-(dimethylamino)cyclohexene. Where does the first proton go, and why not to nitrogen for good?
: It goes to the **carbon**. That gives the iminium ion, and only this can be attacked by water. A proton on nitrogen forms faster but leads nowhere; it falls off again.
!draw CN(C)C1=CCCCC1{lp 1:1} ->{H^+} C[N+](C)=C1CCCCC1 ->{H2O | − H^+} CN(C)C1(O)CCCCC1{lp 1:1}
!draw CN(C)C1(O)CCCCC1{lp 4:2} ->{H^+} C[NH+](C)C1(O)CCCCC1{lp 4:2} ->{− HN(CH3)2 | − H^+} O=C1CCCCC1 | 1:4>1:3-4~0.6 1:1-3>1:1~-0.6
? Someone wants an enamine from benzophenone, {(C6H5)2C=O}, and pyrrolidine. Will it work?
: No. Both neighbors of the C=O are ring carbons *without* H. No C=C can form.
? Which ketone and which amine give this enamine?
!draw CC(C)=C(C)N1CCOCC1
: Undo it: the carbon that carries N gets C=O, the other carbon gets an H back. **3-Methyl-2-butanone and morpholine.** (Honors: this is the *more* substituted enamine. The main product would have the C=C on the {CH3} side.)
? Which amine attacks faster, and which equilibrium lies farther to the right, for acetone: {CH3NH2} or {NH2OH}? | Honors
: Hydroxylamine wins both. The lone pair of the oxygen makes N more nucleophilic (α effect) and stabilizes the C=N of the product by resonance.
