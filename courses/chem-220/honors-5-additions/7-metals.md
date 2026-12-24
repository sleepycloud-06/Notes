# A look ahead: metals that rewrite alkenes | Preview of Solomons, Chapter 21 · Wacker oxidation and metathesis

## Wacker: an alkene becomes a ketone
Palladium(II) is soft and loves alkenes. It binds to the C=C and pulls electrons out, like Hg^{2+} in Chapter 8. Water attacks the *more substituted* carbon. Then something new happens. Instead of waiting for {NaBH4}, the palladium takes an H from the neighboring carbon and leaves. An enol remains, and it turns into a **ketone**:

!draw CCCCC=C ->{PdCl2 (cat.), CuCl2, O2 | H2O} CCCCC(C)=O{A methyl ketone}

Copper and oxygen bring the used palladium back to Pd(II), so a trace of it is enough. In industry millions of tons of acetaldehyde were made from ethene like this.

**Use it as a rule:** *terminal alkene = hidden methyl ketone.* It fits well with other steps, because alkenes survive many reagents that ketones do not.

## Metathesis: partners change hands
In 1971 Yves Chauvin proposed a strange mechanism for a reaction that chemists in industry had seen by accident. A metal with a double bond to carbon, M=C, meets a C=C. The two add to a ring of four, and the ring opens the *other* way:

!draw [M]=CC + C=CCC -> CC1C(CC)C[M]1{Ring of four}

!draw CC1C(CC)C[M]1 -> CC=CCC + [M]=C

The halves of the alkenes have changed partners. (Do you see the resemblance to the Wittig reaction? There the ring of four contains O and P. And why is this [2 + 2] allowed without light? The *d* orbitals of the metal have the right phases, which carbon alone does not have, [pericyclic reactions](https://sleepycloud-06.github.io/Notes/courses/chem-221/pericyclic.html#s4).)

Robert Grubbs (ruthenium) and Richard Schrock (molybdenum) made catalysts that you can weigh in air or use on sensitive molecules. Chauvin, Grubbs and Schrock received the Nobel Prize in 2005.

## Closing rings with metathesis
A chain with a C=C at *both* ends closes to a ring, and **ethene** leaves as a gas. That drives the reaction to the end:

!draw C=CCOCCC=C ->{Grubbs catalyst | − C2H4} C1=CCOCC1
!draw C=CCCCCCCC(=O)OCCCCC=C ->{Grubbs catalyst, dilute | − C2H4} O=C1CCCCCCC=CCCCCO1{Ring of 14}

Even large rings form, which no S_N2 can close well. Cut the C=C of a ring in your mind, put {=CH2} on each end, and you have the starting material. This new way to *think backwards* has changed how drugs are made.

### Worked example: Think backwards
Target: 3-cyclopentene-1-carboxylic acid ethyl ester. Cut the C=C of the ring and add {CH2} on both sides: {CH2=CH–CH2–CH(CO2Et)–CH2–CH=CH2}. This diene is easy to make from two molecules of allyl bromide and a malonic ester (Chapter 18).

!draw C=CCC(CC=C)C(=O)OCC ->{Grubbs catalyst | − C2H4} CCOC(=O)C1CC=CC1

## Common confusions | Why each one is tempting
- **Wacker gives the aldehyde.** With water the OH goes to the inner carbon: a *methyl ketone*. (Only ethene gives an aldehyde.)
- **Metathesis cuts C–C single bonds.** It cuts and rejoins only the **double** bonds.
- **Forgetting ethene.** Count carbons: the ring has two carbons fewer than the diene.
- **{O3} or metathesis?** Ozone cuts a C=C and puts oxygen on it. Metathesis cuts it and makes a new C=C.

## [copy] In your notebook
### Wacker (wide)
!draw CCCC=C ->{PdCl2 (cat.), CuCl2, O2 | H2O} CCCC(C)=O
### Metathesis (wide)
!draw [M]=CC + C=CCC -> CC1C(CC)C[M]1

!draw CC1C(CC)C[M]1 -> CC=CCC + [M]=C

Diene :: Ring + ethene
Backwards :: Cut the ring at C=C, add {=CH2} to both ends

## [practice] Check yourself | Try first, then open the answer
? Give the products: (a) 1-octene, Wacker conditions (b) 1,7-octadiene, Grubbs catalyst (c) diallyl ether, Grubbs catalyst
: (a) 2-Octanone. (b) Cyclohexene + ethene. (c) 2,5-Dihydrofuran + ethene.
!draw CCCCCCC(C)=O // (a)
!draw C1=CCCCC1 // (b)
!draw C1=CCOC1 // (c)
? Which diene gives 1-methylcyclopentene in a metathesis?
: Cut the C=C, add {CH2} to both ends: {CH2=C(CH3)–CH2CH2CH2–CH=CH2}, 2-methyl-1,6-heptadiene.
? Make 2-heptanone from (a) 1-heptene (b) 1-heptyne (c) 1-bromopentane.
: (a) Wacker: {PdCl2} (cat.), {CuCl2}, {O2}, {H2O}. (b) {H2O}, Hg^{2+}, {H2SO4}: the enol becomes the ketone. (c) 1. {HC≡C^−} {Na+} gives 1-heptyne. 2. As in (b). (The dithiane of [Chapter 16](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch16-aldehydes.html#s5) with {CH3I} is another way.)
? Why is a ring closure by metathesis carried out in very dilute solution when the ring is large?
: In a concentrated solution the ends of *different* molecules meet first and give long chains. High dilution makes the two ends of the *same* molecule the nearest partners.
