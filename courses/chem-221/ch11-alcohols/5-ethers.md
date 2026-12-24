# Making ethers | Solomons 11.12 · Williamson, and which half to choose

## The Williamson synthesis | Solomons 11.12B
The most general way to an ether is S_N2: an alkoxide attacks a halide or a tosylate.

!draw CC(C)[O-]{lp 3:3} + CCBr{lp 2:3} -> CC(C)OCC + [Br-]{lp 0:4} | 0:3>1:1 1:1-2>1:2

Every ether R–O–R′ can be cut in two ways. Either R brings the oxygen, or R′ does. The rules of S_N2 tell you which cut is good. An alkoxide is a strong base, so with a crowded halide it does E2 instead.

### Worked example: *tert*-Butyl methyl ether
!draw CC(C)(C)[O-] + CI -> CC(C)(C)OC{Works}
!draw CC(C)(C)Br + C[O-] -> C=C(C)C{Only E2} + CO
**Put the oxygen on the crowded side and the halide on the simple side.** Methyl and primary halides are good, secondary ones poor, tertiary ones hopeless. The same holds for vinyl and aryl halides: no S_N2 at an *sp*^2 carbon.

**Phenols** are more acidic (p*K*_a 10), so NaOH is enough to make the phenoxide. Aryl ethers are always cut on the alkyl side:

!draw Oc1ccccc1 ->{NaOH} [O-]c1ccccc1 ->{CH3CH2Br} CCOc1ccccc1

## From two alcohols and acid | Solomons 11.12A
Heat a primary alcohol with {H2SO4}. At 140 °C one molecule attacks another protonated one by S_N2 and gives an ether. At 180 °C elimination wins and gives the alkene. This is how diethyl ether is made in industry. In the laboratory the method is of little use:

- With secondary and tertiary alcohols the alkene wins.
- With two different alcohols you get three ethers.

There is one good exception. If *one* of the two alcohols forms a stable cation, that one makes the cation and the other adds: a primary alcohol and *tert*-butyl alcohol with acid give the *tert*-butyl ether cleanly.

## From an alkene | Solomons 11.12C–D
**Alkoxymercuration** is oxymercuration in an alcohol instead of water. Markovnikov, no rearrangement:

!draw CC(C)(C)C=C ->{1. Hg(O2CCF3)2, CH3OH / 2. NaBH4} CC(C)(C)C(C)OC

**Isobutylene and acid** put a *tert*-butyl group on a primary alcohol. This is used to protect it (next section).

## Closing a ring | Solomons 11.12, Honors depth
If the alkoxide and the leaving group sit in the same molecule, the ether is a ring:

!draw OCCCCBr ->{NaH} [O-]CCCCBr{lp 0:3} -> C1CCOC1 | 1:0>1:4 1:4-5>1:5

Which ring sizes form easily? Two effects compete. A long chain rarely has its two ends in the same place (**entropy**). A very small ring is **strained**. Their sum gives a famous curve:

<svg xmlns="http://www.w3.org/2000/svg" width="430" height="232" viewBox="0 0 430 232" role="img" aria-label="Relative speed of ring closure against ring size, on a logarithmic scale: five is fastest, then six; four and seven are slower; eight to eleven are slowest" font-size="12.5" fill="var(--ink)"><path d="M56 24V182H412" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M52 173.4L56 173.4" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="49" y="177.4" text-anchor="end" font-size="11.5" fill="var(--muted)">1</text><path d="M52 130.6L56 130.6" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="49" y="134.6" text-anchor="end" font-size="11.5" fill="var(--muted)">10<tspan dy="-4.1" font-size="8.5">2</tspan></text><path d="M52 87.7L56 87.7" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="49" y="91.7" text-anchor="end" font-size="11.5" fill="var(--muted)">10<tspan dy="-4.1" font-size="8.5">4</tspan></text><path d="M52 44.9L56 44.9" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="49" y="48.9" text-anchor="end" font-size="11.5" fill="var(--muted)">10<tspan dy="-4.1" font-size="8.5">6</tspan></text><path d="M70 144.8L91.5 93.4L112.9 41.1L134.4 82.8L155.9 130.8L177.3 173.4L198.8 172.4L220.3 162.2L241.7 153.5L263.2 151.5L306.1 138.7L349.1 136.7L392 136.8" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="70" cy="144.8" r="4" fill="var(--move)" stroke="var(--move)" stroke-width="1.6"/><text x="70" y="198" text-anchor="middle" font-size="11.5" fill="var(--muted)">3</text><circle cx="91.5" cy="93.4" r="4" fill="var(--move)" stroke="var(--move)" stroke-width="1.6"/><text x="91.5" y="198" text-anchor="middle" font-size="11.5" fill="var(--muted)">4</text><circle cx="112.9" cy="41.1" r="4" fill="var(--move)" stroke="var(--move)" stroke-width="1.6"/><text x="112.9" y="198" text-anchor="middle" font-size="11.5" fill="var(--move)" font-weight="700">5</text><circle cx="134.4" cy="82.8" r="4" fill="var(--move)" stroke="var(--move)" stroke-width="1.6"/><text x="134.4" y="198" text-anchor="middle" font-size="11.5" fill="var(--move)" font-weight="700">6</text><circle cx="155.9" cy="130.8" r="4" fill="var(--move)" stroke="var(--move)" stroke-width="1.6"/><text x="155.9" y="198" text-anchor="middle" font-size="11.5" fill="var(--muted)">7</text><circle cx="177.3" cy="173.4" r="4" fill="var(--move)" stroke="var(--move)" stroke-width="1.6"/><text x="177.3" y="198" text-anchor="middle" font-size="11.5" fill="var(--muted)">8</text><circle cx="198.8" cy="172.4" r="4" fill="var(--move)" stroke="var(--move)" stroke-width="1.6"/><text x="198.8" y="198" text-anchor="middle" font-size="11.5" fill="var(--muted)">9</text><circle cx="220.3" cy="162.2" r="4" fill="var(--move)" stroke="var(--move)" stroke-width="1.6"/><text x="220.3" y="198" text-anchor="middle" font-size="11.5" fill="var(--muted)">10</text><circle cx="241.7" cy="153.5" r="4" fill="var(--move)" stroke="var(--move)" stroke-width="1.6"/><text x="241.7" y="198" text-anchor="middle" font-size="11.5" fill="var(--muted)">11</text><circle cx="263.2" cy="151.5" r="4" fill="var(--move)" stroke="var(--move)" stroke-width="1.6"/><text x="263.2" y="198" text-anchor="middle" font-size="11.5" fill="var(--muted)">12</text><circle cx="306.1" cy="138.7" r="4" fill="var(--move)" stroke="var(--move)" stroke-width="1.6"/><text x="306.1" y="198" text-anchor="middle" font-size="11.5" fill="var(--muted)">14</text><circle cx="349.1" cy="136.7" r="4" fill="var(--move)" stroke="var(--move)" stroke-width="1.6"/><text x="349.1" y="198" text-anchor="middle" font-size="11.5" fill="var(--muted)">16</text><circle cx="392" cy="136.8" r="4" fill="var(--move)" stroke="var(--move)" stroke-width="1.6"/><text x="392" y="198" text-anchor="middle" font-size="11.5" fill="var(--muted)">18</text><text x="231" y="216" text-anchor="middle" font-size="12" fill="var(--muted)">Size of the ring that forms</text><text x="62" y="18" font-size="12" fill="var(--muted)">Relative speed</text><text x="122.9" y="43.1" fill="var(--move)" font-weight="700">Five wins</text><text x="271.8" y="98.9" text-anchor="middle" font-size="11.5" fill="var(--muted)">Medium rings:</text><text x="271.8" y="113.9" text-anchor="middle" font-size="11.5" fill="var(--muted)">H atoms collide</text></svg>
!cap Relative speeds for ring closure of {Br(CH2)_nCO2−} in DMSO–water. The scale is logarithmic: five-membered rings form a million times faster than eight-membered ones.

Remember **5 > 6 > the rest**. (The curve is for lactones. Among ethers, epoxides form much better than their strain suggests, because the two ends are always next to each other, and oxetanes form more slowly.) To make large rings, chemists work at very high dilution. Then the ends of *different* molecules do not meet.

## The geometry of ring closure | Honors · Baldwin’s rules
S_N2 needs a straight line: nucleophile, carbon, leaving group. When the leaving group is *outside* the new ring (***exo***), the chain can reach around and attack from behind. All sizes from 3 to 7 work: 3-, 4-, 5-, 6-, 7-*exo-tet* (*tet* for the tetrahedral carbon).

When the leaving group would be *inside* the ring (***endo***), the nucleophile would have to come from the front. In 5- and 6-*endo-tet* the line of 180° cannot be reached, and the reaction does not happen inside the molecule. When it seems to, it runs between two molecules, as an elegant labeling experiment by Eschenmoser proved.

For attack on double bonds (*trig*) the angle is about 107°, and the most important exception is this: **5-*endo-trig* is disfavored.** You met 5-*exo-trig* as the favorite of radicals in Chapter 10.

## Common confusions | Why each one is tempting
- **Choosing the cut with the tertiary halide.** An alkoxide and a tertiary halide give an alkene, always.
- **"Use the alcohol and the halide, no base."** The neutral alcohol is a weak nucleophile. Make the alkoxide first.
- **Cutting an aryl ether at the ring.** Phenoxide plus alkyl halide, never aryl halide plus alkoxide.
- **Forgetting the second functional group.** A molecule with an OH and a halide in reach closes a ring as soon as base is added.

## [copy] In your notebook
### Williamson (wide)
!draw CC(C)(C)[O-]{lp 4:3} + CI{lp 1:3} -> CC(C)(C)OC + [I-]{lp 0:4} | 0:4>1:0 1:0-1>1:1
Choose :: O on the crowded side, halide {CH3} or 1°
Phenols :: NaOH is enough
!copy Alkoxide + 2° or 3° halide = alkene
### Other ways
Two ROH, acid, 140 °C :: Only for simple symmetric ethers
Alkene, Hg(II), ROH, then {NaBH4} :: Markovnikov, no shift
### Rings
Speed :: 5 is fastest, then 6; epoxides form well too; 4, 7 and larger are slow
Baldwin :: *Exo* good; 5- and 6-*endo-tet* impossible

## [practice] Check yourself | Try first, then open the answer
? Give the best Williamson route to (a) benzyl isopropyl ether (b) cyclohexyl ethyl ether (c) 4-methoxytoluene.
: (a) 2-Propanol + NaH, then benzyl bromide. Not benzyl alkoxide with 2-bromopropane: secondary, much E2. (b) Cyclohexanol + NaH, then {CH3CH2Br}. (c) 4-Methylphenol + NaOH, then {CH3I}.
? 5-Bromo-1-pentanol is treated with NaH at high dilution. What forms, and what would form in a concentrated solution?
: At high dilution the six-membered ring, **tetrahydropyran**. In a concentrated solution the alkoxide of one molecule also attacks the bromide of the next, and chains form.
? A student mixes methanol and 1-butanol with {H2SO4} at 140 °C to make 1-methoxybutane. What is the problem?
: Three ethers form: dimethyl, dibutyl and butyl methyl ether. Better: butoxide and {CH3I}.
? How would you make 2-methoxy-3,3-dimethylbutane from 3,3-dimethyl-1-butene, and why not with {CH3OH} and {H2SO4}?
: Alkoxymercuration in methanol, then {NaBH4}. With acid the secondary cation next to the *tert*-butyl group would rearrange by a methyl shift.
? *cis*-4-Chlorocyclohexanol and *trans*-4-chlorocyclohexanol are treated with strong base. One gives a bicyclic ether, the other an alkene. Which is which? | Honors
: The oxygen must reach the carbon from the side opposite to Cl. In the ***trans*** isomer O and Cl are on opposite faces. In the boat form the alkoxide swings under the ring and attacks from behind: **7-oxabicyclo[2.2.1]heptane**. In the *cis* isomer O and Cl are on the same face, so only elimination remains.
!draw O[C@H]1CC[C@H](Cl)CC1{Trans} ->{t-BuOK} C1CC2CCC1O2{at -.84,-.68,.61 -1.12,-.21,-.49 -.19,.57,-.68 .84,-.03,-.91 1.12,-.5,.19 .19,-.09,.88 0,.95,.4}
