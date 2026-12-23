# Hückel’s rule: aromatic, antiaromatic, neither | Solomons 14.7–14.8 · four questions

## The rule and the four questions | Solomons 14.7B
**Hückel’s rule:** a flat ring with an unbroken circle of *p* orbitals is **aromatic** if it holds **4n + 2** π electrons (2, 6, 10, 14, 18 …). The letter *n* is just a counter: 0, 1, 2, 3. It is not the number of carbons.

<svg xmlns="http://www.w3.org/2000/svg" width="450" height="238" viewBox="0 0 450 238" role="img" aria-label="Four questions decide: a ring? every ring atom with a p orbital? flat? how many electrons: 4n+2 aromatic, 4n antiaromatic; any no means nonaromatic" font-size="12.5" fill="var(--ink)"><rect x="14" y="14" width="262" height="30" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.3"/><text x="145" y="34" text-anchor="middle" font-weight="700">1. Is it a ring?</text><path d="M276 29L319 29" fill="none" stroke="var(--plum)" stroke-width="1.6"/><path d="M326 29L317 32.8L317 25.2Z" fill="var(--plum)"/><text x="300" y="24" text-anchor="middle" font-size="11.5" fill="var(--plum)">no</text><path d="M145 44L145 52" fill="none" stroke="var(--move)" stroke-width="1.8"/><path d="M145 57L141.2 50L148.8 50Z" fill="var(--move)"/><text x="158" y="55" font-size="11.5" fill="var(--move)">yes</text><rect x="14" y="58" width="262" height="30" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.3"/><text x="145" y="78" text-anchor="middle" font-weight="700">2. Does every ring atom have a p orbital?</text><path d="M276 73L319 73" fill="none" stroke="var(--plum)" stroke-width="1.6"/><path d="M326 73L317 76.8L317 69.2Z" fill="var(--plum)"/><text x="300" y="68" text-anchor="middle" font-size="11.5" fill="var(--plum)">no</text><path d="M145 88L145 96" fill="none" stroke="var(--move)" stroke-width="1.8"/><path d="M145 101L141.2 94L148.8 94Z" fill="var(--move)"/><text x="158" y="99" font-size="11.5" fill="var(--move)">yes</text><rect x="14" y="102" width="262" height="30" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.3"/><text x="145" y="122" text-anchor="middle" font-weight="700">3. Can the ring be flat?</text><path d="M276 117L319 117" fill="none" stroke="var(--plum)" stroke-width="1.6"/><path d="M326 117L317 120.8L317 113.2Z" fill="var(--plum)"/><text x="300" y="112" text-anchor="middle" font-size="11.5" fill="var(--plum)">no</text><path d="M145 132L145 140" fill="none" stroke="var(--move)" stroke-width="1.8"/><path d="M145 145L141.2 138L148.8 138Z" fill="var(--move)"/><text x="158" y="143" font-size="11.5" fill="var(--move)">yes</text><rect x="328" y="14" width="108" height="118" rx="8" fill="none" stroke="var(--plum)" stroke-width="1.4"/><text x="382" y="68" text-anchor="middle" font-size="14" fill="var(--plum)" font-weight="700">non-</text><text x="382" y="85" text-anchor="middle" font-size="14" fill="var(--plum)" font-weight="700">aromatic</text><rect x="14" y="146" width="262" height="30" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.3"/><text x="145" y="166" text-anchor="middle" font-weight="700">4. How many π electrons in the ring?</text><path d="M90 176L80.1 197.5" fill="none" stroke="var(--move)" stroke-width="1.8"/><path d="M78 202L77.5 194.1L84.4 197.2Z" fill="var(--move)"/><path d="M200 176L213.4 197.7" fill="none" stroke="var(--arrow)" stroke-width="1.8"/><path d="M216 202L209.1 198L215.6 194Z" fill="var(--arrow)"/><text x="74" y="218" text-anchor="middle" font-size="13" fill="var(--move)">4n + 2: <tspan font-weight="700">aromatic</tspan></text><text x="224" y="218" text-anchor="middle" font-size="13" fill="var(--arrow)">4n: <tspan font-weight="700">antiaromatic</tspan></text><text x="74" y="233" text-anchor="middle" font-size="11.5" fill="var(--muted)">2, 6, 10, 14, 18 …</text><text x="224" y="233" text-anchor="middle" font-size="11.5" fill="var(--muted)">4, 8, 12, 16 …</text></svg>

- **Aromatic:** much more stable than expected. Flat, equal bonds, substitution instead of addition.
- **Antiaromatic:** flat, conjugated ring, but **4n** electrons. *Less* stable than the open chain. Very rare, because molecules avoid it.
- **Nonaromatic:** everything else. No special bonus, no special price. Most molecules in the world.

## Counting electrons: who gives how many? | Solomons 14.7–14.12
!copy
| Atom in the ring | π electrons |
|---|---|
| C or N in a double bond of the ring | **1** |
| N, O or S with only single bonds | **2** (one lone pair) |
| {C−} | **2** |
| {C+}, B | **0** |
| C with a C=O pointing out of the ring | **0** (the pair belongs to O) |
| *sp*^3 carbon | stop: no *p* orbital, the circle is broken |

**An atom gives at most one pair.** Furan’s oxygen has two lone pairs. One stands in a *p* orbital, the other lies in the plane and does not count.

**Shortcut:** count the double bonds *in* the ring times two, then add one lone pair if an atom without a double bond offers it.

### Worked example: Five rings in one minute
!draw C1=CC=CC=CC=C1 // 8 e: would be 4n. Not flat: nonaromatic
!draw C1=CCC=C1 // CH_2 breaks the circle: nonaromatic
!draw [CH+]1C=CC=CC=C1 // 6 e: aromatic
!draw c1ccoc1 // 4 + 2 = 6 e: aromatic
!draw B1C=CC=C1 // 4 + 0 = 4 e: antiaromatic

## Two famous failures | Solomons 14.4, 14.7A, 14.8
<svg xmlns="http://www.w3.org/2000/svg" width="440" height="156" viewBox="0 0 440 156" role="img" aria-label="Cyclooctatetraene is a tub with alternating bonds, cyclobutadiene a rectangle" font-size="12.5" fill="var(--ink)"><path d="M147.6 29.8L105.1 18.9" fill="none" stroke="var(--ink)" stroke-width="1.2"/><path d="M146.7 33.5L104.1 22.6" fill="none" stroke="var(--ink)" stroke-width="1.2"/><path d="M104.6 20.8L66.6 48.7" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M164.5 73.7L147.1 31.6" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M64.9 47.9L54.3 70.1" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M68.3 49.6L57.8 71.7" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M155.7 96.6L166.2 74.5" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M152.3 95L162.8 72.8" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M56 70.9L80.3 71.8" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M122.9 82.6L154 95.8" fill="none" stroke="var(--ink)" stroke-width="2.1"/><path d="M79.9 73.7L122.4 84.5" fill="none" stroke="var(--ink)" stroke-width="1.9"/><path d="M80.8 70L123.3 80.8" fill="none" stroke="var(--ink)" stroke-width="1.9"/><text x="112" y="132" text-anchor="middle">cyclooctatetraene: a <tspan font-weight="700">tub</tspan></text><text x="112" y="149" text-anchor="middle" font-size="11.5" fill="var(--muted)">1.34 and 1.48 Å</text><path d="M288 38L356 38" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M288 82L356 82" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M288 38L288 82" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M293 43L293 77" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M356 38L356 82" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M351 43L351 77" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="322" y="30" text-anchor="middle" font-size="11.5" fill="var(--muted)">1.57 Å</text><text x="364" y="64" font-size="11.5" fill="var(--muted)">1.34 Å</text><text x="322" y="132" text-anchor="middle">cyclobutadiene: a <tspan font-weight="700">rectangle</tspan></text><text x="322" y="149" text-anchor="middle" font-size="11.5" fill="var(--muted)">lives only at very low temperature</text><path d="M216 12L216 150" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 4"/></svg>

**Cyclooctatetraene, COT.** Eight electrons. If it were flat, it would be antiaromatic, and the angles of 135° would be too wide as well. So it bends into a **tub**. Now the *p* orbitals of neighboring double bonds stand at a large angle, and conjugation ends. It is a normal alkene with four C=C: *nonaromatic*. The ring escapes by getting out of the plane.

**Cyclobutadiene.** Four electrons, and a ring of four cannot bend. It *must* be antiaromatic. It escapes in the only way left: the square becomes a **rectangle** with two short and two long bonds. It reacts with itself (Diels–Alder) above −200 °C. It can be studied frozen in solid argon, or bound to iron in {(C4H4)Fe(CO)3}, where the metal takes care of its two lonely electrons.

## Annulenes: testing the rule | Solomons 14.8
An **[N]annulene** is a ring of N carbons with alternating bonds. Benzene is [6]annulene. Franz Sondheimer made many larger ones in the 1960s:

| | Electrons | Result |
|---|---|---|
| [10] | 10 | should be aromatic, but the H atoms *inside* the ring bump and push it out of the plane |
| [12], [16], [20] | 4n | not aromatic |
| [14], [18], [22] | 4n + 2 | **aromatic**, [18] is large enough for its six inner H |

If you tie the ends of the [10] ring together with a {CH2} bridge, the two bumping H are gone, and the compound *is* aromatic. This is a good proof that only the shape was the problem.

## Why antiaromatic molecules deform | Honors
In a square cyclobutadiene two electrons sit alone in two orbitals of equal energy. That is an unstable situation, and nature always finds a distortion that splits such a pair of levels (the *Jahn–Teller* effect and its relatives). In the rectangle one of the two orbitals becomes bonding and takes both electrons. The price is paid in lost delocalization. So **equal bonds are a sign of aromaticity, alternating bonds a sign of the opposite.**

## Three rules beyond Hückel | Honors
- **Möbius.** A ring with *one twist* is aromatic with **4n** electrons. No simple small molecule does this at rest. But the transition states of conrotatory reactions do, and some large porphyrin rings can be switched between the two types.
- **Baird (1972).** In the lowest **triplet** state (two electrons with parallel spins, reached by light) the rule is turned around: 4n rings become aromatic, 4n + 2 rings antiaromatic. So benzene becomes *antiaromatic* when it is excited, and that is why it does strange things in UV light. COT flattens.
- **Homoaromatic.** A ring can be aromatic even if one *sp*^3 carbon sits in the circle, as long as the *p* orbitals on both sides still reach each other across the gap. The homotropylium ion, {C8H9^+}, is the classic: its {CH2} stands above a ring of seven with six electrons.

## Common confusions | why each one is tempting
- **n = number of carbons or double bonds.** It is only a counter.
- **COT is antiaromatic.** It *would be*, if it were flat. The real molecule is nonaromatic.
- **Counting a lone pair twice, or both lone pairs of O.** One pair at most for each atom.
- **"No double bond on N, so N does nothing."** That is just when it gives *two*.
- **A C=O pointing out gives electrons.** Oxygen pulls the pair away: zero.

## [copy] In your notebook
### Four questions (wide)
<svg xmlns="http://www.w3.org/2000/svg" width="450" height="238" viewBox="0 0 450 238" role="img" aria-label="Four questions decide: a ring? every ring atom with a p orbital? flat? how many electrons: 4n+2 aromatic, 4n antiaromatic; any no means nonaromatic" font-size="12.5" fill="var(--ink)"><rect x="14" y="14" width="262" height="30" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.3"/><text x="145" y="34" text-anchor="middle" font-weight="700">1. Is it a ring?</text><path d="M276 29L319 29" fill="none" stroke="var(--plum)" stroke-width="1.6"/><path d="M326 29L317 32.8L317 25.2Z" fill="var(--plum)"/><text x="300" y="24" text-anchor="middle" font-size="11.5" fill="var(--plum)">no</text><path d="M145 44L145 52" fill="none" stroke="var(--move)" stroke-width="1.8"/><path d="M145 57L141.2 50L148.8 50Z" fill="var(--move)"/><text x="158" y="55" font-size="11.5" fill="var(--move)">yes</text><rect x="14" y="58" width="262" height="30" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.3"/><text x="145" y="78" text-anchor="middle" font-weight="700">2. Does every ring atom have a p orbital?</text><path d="M276 73L319 73" fill="none" stroke="var(--plum)" stroke-width="1.6"/><path d="M326 73L317 76.8L317 69.2Z" fill="var(--plum)"/><text x="300" y="68" text-anchor="middle" font-size="11.5" fill="var(--plum)">no</text><path d="M145 88L145 96" fill="none" stroke="var(--move)" stroke-width="1.8"/><path d="M145 101L141.2 94L148.8 94Z" fill="var(--move)"/><text x="158" y="99" font-size="11.5" fill="var(--move)">yes</text><rect x="14" y="102" width="262" height="30" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.3"/><text x="145" y="122" text-anchor="middle" font-weight="700">3. Can the ring be flat?</text><path d="M276 117L319 117" fill="none" stroke="var(--plum)" stroke-width="1.6"/><path d="M326 117L317 120.8L317 113.2Z" fill="var(--plum)"/><text x="300" y="112" text-anchor="middle" font-size="11.5" fill="var(--plum)">no</text><path d="M145 132L145 140" fill="none" stroke="var(--move)" stroke-width="1.8"/><path d="M145 145L141.2 138L148.8 138Z" fill="var(--move)"/><text x="158" y="143" font-size="11.5" fill="var(--move)">yes</text><rect x="328" y="14" width="108" height="118" rx="8" fill="none" stroke="var(--plum)" stroke-width="1.4"/><text x="382" y="68" text-anchor="middle" font-size="14" fill="var(--plum)" font-weight="700">non-</text><text x="382" y="85" text-anchor="middle" font-size="14" fill="var(--plum)" font-weight="700">aromatic</text><rect x="14" y="146" width="262" height="30" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.3"/><text x="145" y="166" text-anchor="middle" font-weight="700">4. How many π electrons in the ring?</text><path d="M90 176L80.1 197.5" fill="none" stroke="var(--move)" stroke-width="1.8"/><path d="M78 202L77.5 194.1L84.4 197.2Z" fill="var(--move)"/><path d="M200 176L213.4 197.7" fill="none" stroke="var(--arrow)" stroke-width="1.8"/><path d="M216 202L209.1 198L215.6 194Z" fill="var(--arrow)"/><text x="74" y="218" text-anchor="middle" font-size="13" fill="var(--move)">4n + 2: <tspan font-weight="700">aromatic</tspan></text><text x="224" y="218" text-anchor="middle" font-size="13" fill="var(--arrow)">4n: <tspan font-weight="700">antiaromatic</tspan></text><text x="74" y="233" text-anchor="middle" font-size="11.5" fill="var(--muted)">2, 6, 10, 14, 18 …</text><text x="224" y="233" text-anchor="middle" font-size="11.5" fill="var(--muted)">4, 8, 12, 16 …</text></svg>

### Counting
in a C=C or C=N of the ring :: 1 each
N–H, O, S, {C−} :: 2
{C+}, B, C=O :: 0
*sp*^3 :: circle broken
### Escapes
COT :: 8 e, tub, nonaromatic
{C4H4} :: 4 e, rectangle, antiaromatic

## [practice] Check yourself | try first, then open the answer
? Aromatic, antiaromatic or nonaromatic (assume flat if possible)? (a) thiophene (b) cycloheptatriene (c) cyclopropenyl anion (d) the {C8H8^{2−}} ion (e) 1,4-dioxin, a ring with two O and two C=C
: (a) 4 + 2 = 6: **aromatic**. (b) A {CH2} in the ring: **nonaromatic**. (c) 2 + 2 = 4: **antiaromatic**. (d) 8 + 2 = 10: **aromatic**, and it is flat. (e) 4 + 2 + 2 = 8: would be antiaromatic if flat. In fact it is close to flat, with clear single and double bonds: treated as nonaromatic.
? How many π electrons are in each ring? (a) pyridine (b) pyrrole (c) borazine, a ring of three BH and three NH (d) tropone, a ring of seven with a C=O.
: (a) 6. (b) 6. (c) B gives 0, N gives 2: 6. (d) Three C=C in the ring give 6, the C=O gives 0: 6.
? Why is [18]annulene flat while [10]annulene is not?
: In [18]annulene the hole in the middle is large enough for the six H that point inside. In the [10] ring the two inner H would have to be in the same place.
? Benzene and cyclooctatetraene are irradiated with UV light. According to Baird, which one becomes more stable by turning flat? | Honors
: COT. With 8 = 4n electrons its triplet state is aromatic, so it likes to be flat and has equal bonds there. Benzene (6 electrons) becomes antiaromatic and wants to deform.
