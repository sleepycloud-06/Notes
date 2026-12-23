# The side chain has a life of its own | Solomons 15.11 · the benzylic position

## Ring or side chain? The reagent decides | Solomons 15.11A
Toluene and bromine can react in two completely different ways:

!draw Cc1ccccc1 ->{Br2, FeBr3} Cc1ccc(Br)cc1{+ ortho ; ions, on the ring}
!draw Cc1ccccc1 ->{NBS, light} BrCc1ccccc1{radicals, on the side chain}

- **Lewis acid, dark, cold:** {Br^+}, attack on the ring.
- **Light, heat, peroxide, NBS:** {Br^{•}}, takes the weakest H. That is the **benzylic** one ([Chapter 10](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch10-radicals.html)).

Everything that happens *at the benzylic carbon* is easy: radical, cation and anion are all stabilized by the ring. Benzyl halides therefore react quickly by S_N1 *and* by S_N2.

## Eliminations and additions follow the ring | Solomons 15.11B–C
**Elimination** gives the C=C that is *conjugated with the ring*:
!draw CCC(O)Cc1ccccc1 ->{H3O^+, heat} CC/C=C/c1ccccc1{conjugated: the only alkene}

**Addition** to such an alkene goes through the benzylic position, too:
!draw C/C=C/c1ccccc1 ->{HBr} CCC(Br)c1ccccc1{via the benzylic cation}
!draw C/C=C/c1ccccc1 ->{HBr, peroxide} CC(Br)Cc1ccccc1{via the benzylic radical}
In both cases the *first* thing that arrives makes a benzylic species: {H^+} in the first line, {Br^{•}} in the second.

## Burning the side chain down | Solomons 15.11D–E
Hot basic permanganate (or hot chromic acid) attacks the benzylic C–H and does not stop until a **carboxyl group** sits on the ring. The rest of the chain is lost:
!draw CCCc1ccccc1 ->{1. KMnO4, HO^−, heat / 2. H3O^+} O=C(O)c1ccccc1

- One rule: *every* chain with at least one benzylic H becomes {CO2H}, however long it is.
- ***tert*-Butyl** has no benzylic H. It survives.
- C=C, C≡C and C=O at the benzylic position are oxidized in the same way.

This turns an *ortho/para* director (alkyl) into a *meta* director ({CO2H}): a key trick for synthesis (section 7).

The opposite also exists: *ozone* followed by {H2O2} destroys the *ring* and leaves a carboxyl group where the ring was. A benzene ring is, so to say, a hidden {CO2H}.

## More benzylic tricks | Honors
- **Hydrogenolysis.** {H2} and Pd cut a benzylic C–O or C–N bond. That is why *benzyl ethers* are popular protecting groups for alcohols: easy to put on (BnBr, NaH), stable to acid and base, off with {H2}.
!draw CCCCOCc1ccccc1 ->{H2 | Pd/C} CCCCO + Cc1ccccc1
- **Trityl.** Three phenyl groups on one carbon make a cation so stable that {(C6H5)3C^+ BF4^−} can be bought in a bottle. Its favorite reaction is to take a hydride. It makes tropylium salts from cycloheptatriene. The *radical* of the same skeleton was the first organic radical ever seen (Gomberg, 1900).
- **Acids.** Toluene has p*K*_a 41, triphenylmethane 31. With each ring the carbanion gets better.

### Worked example: Three ways to use one methyl group
From 4-chlorotoluene: (a) NBS, light, then NaCN: 4-chlorophenylacetonitrile. (b) {KMnO4}: 4-chlorobenzoic acid. (c) {Br2}, {FeBr3}: bromine on the ring, *ortho* to {CH3}. The same starting material, three reagents, three places.

## Common confusions | why each one is tempting
- **{Br2}, {FeBr3} for the side chain.** No light, no radicals.
- **{KMnO4} takes only the last carbon.** It leaves exactly *one* carbon on the ring.
- **The most substituted alkene always wins.** Conjugation with the ring counts more.
- **NBS adds to the C=C of styrene.** With light and little {Br2} it substitutes *allylic or benzylic* H. Styrene has none that is easy.

## [copy] In your notebook
### Two places (wide)
!draw Cc1ccccc1 ->{Br2, FeBr3} Cc1ccc(Br)cc1{ring}
!draw Cc1ccccc1 ->{NBS, light} BrCc1ccccc1{side chain}
!draw CCCc1ccccc1 ->{1. KMnO4, HO^−, heat / 2. H3O^+} O=C(O)c1ccccc1
benzylic :: radical, cation, anion: all stabilized
elimination :: C=C goes next to the ring
*tert*-butyl :: survives {KMnO4}

## [practice] Check yourself | try first, then open the answer
? Give the main product of ethylbenzene with (a) {Cl2}, {FeCl3} (b) NBS, light (c) {KMnO4}, {HO−}, heat, then {H3O+} (d) {CH3COCl}, {AlCl3}.
: (a) 4-Chloroethylbenzene (and *ortho*). (b) (1-Bromoethyl)benzene. (c) Benzoic acid. (d) 4-Ethylacetophenone.
? How do you make styrene from ethylbenzene? And 2-phenylethanol from styrene?
: 1. NBS, light. 2. {KOC(CH3)3} (E2). Then 1. {BH3}·THF 2. {H2O2}, {HO−}: anti-Markovnikov.
!draw CCc1ccccc1 ->{NBS, light} CC(Br)c1ccccc1 ->{KOC(CH3)3} C=Cc1ccccc1
!draw C=Cc1ccccc1 ->{1. BH3 / 2. H2O2, HO^−} OCCc1ccccc1
? 1-*tert*-Butyl-4-ethylbenzene is heated with {KMnO4} and base, then acidified. What forms?
: 4-*tert*-Butylbenzoic acid. Only the ethyl group has benzylic H.
? Why does (*E*)-1-phenylpropene give 1-bromo-1-phenylpropane with HBr, although both possible cations are secondary?
: One of them is **benzylic**. It forms much faster, so {H^+} goes to C2 and Br to C1.
? An alcohol is protected as its benzyl ether. Then the molecule meets (a) {CH3MgBr} (b) dilute acid (c) {H2}, Pd/C. When does the group come off? | Honors
: Only in (c).
