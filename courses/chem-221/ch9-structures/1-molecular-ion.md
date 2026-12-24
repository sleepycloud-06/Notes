# Weighing a molecule | Solomons 9.9–9.11 · The molecular ion

## What the instrument does | Solomons 9.9–9.10
You cannot put a single molecule on a balance. But you can give it a charge and see how strongly a field bends its path. A light ion bends easily, a heavy one hardly at all. That is **mass spectrometry**, MS.

<svg xmlns="http://www.w3.org/2000/svg" width="440" height="128" viewBox="0 0 440 128" role="img" aria-label="What happens in a mass spectrometer: an electron knocks an electron out of the molecule, the ion breaks, a magnet sorts the ions by mass" font-size="12.5" fill="var(--ink)"><rect x="4" y="22" width="98" height="92" rx="8" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="53" y="42" text-anchor="middle" font-size="13" fill="var(--move)" font-weight="700">1. Hit</text><text x="53" y="64" text-anchor="middle" font-size="11.5">A fast electron</text><text x="53" y="80" text-anchor="middle" font-size="11.5">knocks one out:</text><text x="53" y="96" text-anchor="middle" font-size="11.5">M → M<tspan dy="-4.1" font-size="8.5">+•</tspan></text><path d="M103 68L109 68" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M113 68L107 71L107 65Z" fill="var(--ink)"/><rect x="114" y="22" width="98" height="92" rx="8" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="163" y="42" text-anchor="middle" font-size="13" fill="var(--move)" font-weight="700">2. Break</text><text x="163" y="64" text-anchor="middle" font-size="11.5">Some ions fall</text><text x="163" y="80" text-anchor="middle" font-size="11.5">into a cation</text><text x="163" y="96" text-anchor="middle" font-size="11.5">and a radical</text><path d="M213 68L219 68" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M223 68L217 71L217 65Z" fill="var(--ink)"/><rect x="224" y="22" width="98" height="92" rx="8" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="273" y="42" text-anchor="middle" font-size="13" fill="var(--move)" font-weight="700">3. Sort</text><text x="273" y="64" text-anchor="middle" font-size="11.5">A field bends light</text><text x="273" y="80" text-anchor="middle" font-size="11.5">ions more than</text><text x="273" y="96" text-anchor="middle" font-size="11.5">heavy ones</text><path d="M323 68L329 68" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M333 68L327 71L327 65Z" fill="var(--ink)"/><rect x="334" y="22" width="98" height="92" rx="8" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="383" y="42" text-anchor="middle" font-size="13" fill="var(--move)" font-weight="700">4. Count</text><text x="383" y="64" text-anchor="middle" font-size="11.5">A detector counts</text><text x="383" y="80" text-anchor="middle" font-size="11.5">the ions of</text><text x="383" y="96" text-anchor="middle" font-size="11.5">each <tspan font-style="italic">m</tspan>/<tspan font-style="italic">z</tspan></text></svg>
!cap The classical method: electron impact ionization, EI.

A beam of fast electrons hits the molecule, which is a gas in a vacuum. The electron does not stick to it. It knocks another electron *out*. What remains is the **molecular ion**, M^{+•}: the whole molecule, minus one electron. It has a positive charge *and* an unpaired electron. Such a species is called a **radical cation**.

!draw CCO{lp 2:2} ->{− e^−} CC[OH+]{lp 2:1}
!cap An electron is about 1/1800 of a hydrogen atom, so M^{+•} weighs the same as the molecule.

The beam brings far more energy than is needed: 70 electron volts, about 1600 kcal/mol, when bonds cost about 90. So many molecular ions break within a millionth of a second. Every break gives a cation and a neutral piece. *Only the cations are seen.* The neutral pieces fly on without being bent and are lost.

## Which electron goes? | Solomons 9.11
The one that is held most loosely. Lone pairs are held more loosely than π electrons, and these more loosely than the electrons of single bonds:

!draw CCN{Lone pair first} + C=CC{Then π} + CCC{σ last}

So we draw the charge of the molecular ion on N or O if there is one, else on a double bond. In an alkane any of the σ bonds may be the one that lost an electron, and we write [{C8H18}]^{+•} in brackets. This matters soon, because most breaks begin next to the place where the electron is missing.

## Reading the spectrum | Solomons 9.9
<svg xmlns="http://www.w3.org/2000/svg" width="440" height="209" viewBox="0 0 440 209" role="img" aria-label="Mass spectrum: m/z 15 (4%), m/z 27 (9%), m/z 29 (19%), m/z 42 (5%), m/z 43 (100%), m/z 57 (7%), m/z 72 (24%)" font-size="12" fill="var(--ink)"><text x="231" y="14" text-anchor="middle" font-size="12.5" font-weight="700">Butanone, M = 72</text><path d="M34 171L428 171" fill="none" stroke="var(--ink)" stroke-width="1.3"/><path d="M34 171L34 53" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M30 171L34 171" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="28" y="175" text-anchor="end" font-size="11" fill="var(--muted)">0</text><path d="M30 112L34 112" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="28" y="116" text-anchor="end" font-size="11" fill="var(--muted)">50</text><path d="M30 53L34 53" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="28" y="57" text-anchor="end" font-size="11" fill="var(--muted)">100</text><path d="M34 171L34 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="34" y="188" text-anchor="middle" font-size="11" fill="var(--muted)">10</text><path d="M62.1 171L62.1 174" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M90.3 171L90.3 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="90.3" y="188" text-anchor="middle" font-size="11" fill="var(--muted)">20</text><path d="M118.4 171L118.4 174" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M146.6 171L146.6 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="146.6" y="188" text-anchor="middle" font-size="11" fill="var(--muted)">30</text><path d="M174.7 171L174.7 174" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M202.9 171L202.9 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="202.9" y="188" text-anchor="middle" font-size="11" fill="var(--muted)">40</text><path d="M231 171L231 174" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M259.1 171L259.1 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="259.1" y="188" text-anchor="middle" font-size="11" fill="var(--muted)">50</text><path d="M287.3 171L287.3 174" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M315.4 171L315.4 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="315.4" y="188" text-anchor="middle" font-size="11" fill="var(--muted)">60</text><path d="M343.6 171L343.6 174" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M371.7 171L371.7 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="371.7" y="188" text-anchor="middle" font-size="11" fill="var(--muted)">70</text><path d="M399.9 171L399.9 174" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M428 171L428 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="428" y="188" text-anchor="middle" font-size="11" fill="var(--muted)">80</text><text x="231" y="203" text-anchor="middle" font-size="11.5" fill="var(--muted)"><tspan font-style="italic">m</tspan>/<tspan font-style="italic">z</tspan></text><path d="M62.1 171L62.1 166.3" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M129.7 171L129.7 160.4" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M140.9 171L140.9 148.6" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M214.1 171L214.1 165.1" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M219.7 171L219.7 53" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M298.5 171L298.5 162.7" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M383 171L383 142.7" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="140.9" y="143.6" text-anchor="middle" font-size="11.5">29</text><text x="219.7" y="48" text-anchor="middle" font-size="11.5">base peak</text><text x="219.7" y="35" text-anchor="middle" font-size="11.5">43</text><text x="298.5" y="157.7" text-anchor="middle" font-size="11.5">57</text><text x="383" y="137.7" text-anchor="middle" font-size="11.5">M<tspan dy="-4.1" font-size="8.5">+•</tspan></text><text x="383" y="124.7" text-anchor="middle" font-size="11.5">72</text></svg>
!cap Horizontal: mass divided by charge, *m*/*z*. As *z* is almost always 1, read it as mass. Vertical: number of ions, with the tallest peak set to 100.

- The **molecular ion** is at the right end (apart from tiny isotope peaks): 72, the mass of the molecule. It gives you the molar mass for free.
- The **base peak** is the tallest one, here 43. It belongs to the ion that forms most easily or lives longest. It is *not* necessarily the molecule.
- The peaks between are **fragments**. The difference to M tells what was lost: 72 − 43 = 29, an ethyl radical.

Sometimes the molecular ion is missing, because every single one has broken. This is common with alcohols, with branched alkanes and with *tert*-butyl compounds. Then the heaviest peak is already a fragment, and the methods of section 4 help.

## Odd or even? The nitrogen rule | Solomons 9.11
!copy **An odd molar mass means an odd number of nitrogen atoms.** An even mass means none, or two, or four.

Here is why. Hydrogen has mass 1 and forms one bond. Carbon and oxygen have even masses and form an even number of bonds. As long as only these are present, the number of H is even, and so is the total mass. Nitrogen breaks the pattern: its mass, 14, is even, but it forms *three* bonds, so each N brings one extra H. Halogens fit in as well, because they have odd masses and one bond, just like hydrogen.

!draw CC(C)O{60: no N} + CC(C)N{59: one N} + NCCN{60: two N}

For *fragments* the rule turns around. A piece that has lost one radical, such as 43 from 72, has an odd mass and *no* nitrogen. So even-numbered fragments are rare without N, and they deserve attention: either there is nitrogen in them, or a whole stable molecule was lost (section 3).

### Worked example: What does M = 73 tell you?
Odd: one nitrogen (or three). Take away N: 73 − 14 = 59. With four carbons, 48, there remain 11 hydrogens: **{C4H11N}**. A saturated acyclic amine with four carbons has 2 · 4 + 3 = 11 H, so there is no ring and no double bond. If the IR shows a C=O, use three carbons and one oxygen instead: **{C3H7NO}**, for example *N*,*N*-dimethylformamide.

## How much energy is left over? | Honors
Removing an electron from an organic molecule takes 8 to 11 eV. Only a part of the 70 eV of the beam is handed over, typically a few eV more than needed. But 1 eV is 23 kcal/mol, so even 4 eV of excess are more than a C–C bond costs, and they spread over all the vibrations of the ion. That is why the pattern of fragments is so regular. It does not depend on where the electron hit. The ion has time to spread its energy, and then the easiest reactions win, exactly as in a hot flask. You can use everything you know about the stability of cations and radicals. If the beam is turned down to 15 eV, most fragments disappear and M^{+•} grows.

## Common confusions | Why each one is tempting
- **"The tallest peak is the molecule."** The tallest is the base peak. The molecule is at the right end.
- **"The electron is added to the molecule."** It is knocked out. The ion is positive.
- **Looking for the lost piece as a peak.** The neutral piece never appears. It is known only from the difference.
- **Using average atomic masses.** The instrument sees single atoms: chlorine is 35 or 37, never 35.5.

## [copy] In your notebook
### The molecular ion (wide)
!draw CCO{lp 2:2} ->{− e^−} CC[OH+]{lp 2:1; A radical cation}

M^{+•} :: Right end, the molar mass
Base peak :: The tallest, set to 100
Lost piece :: M minus fragment
Electron lost :: Lone pair first, then π, then σ
### Nitrogen rule
!copy Odd molar mass = odd number of N
Fragments :: Normally odd; an even one contains N, or a whole molecule was lost

## [practice] Check yourself | Try first, then open the answer
? What is the *m*/*z* of the molecular ion of (a) cyclohexanone (b) aniline (c) benzyl chloride (d) hexadeuterobenzene, {C6D6}?
: (a) {C6H10O}: **98**. (b) {C6H7N}: **93**, odd, one N. (c) {C7H7Cl} with {^{35}Cl}: **126**, and 128 with {^{37}Cl}. (d) 6 × 12 + 6 × 2 = **84**.
? An unknown has M = 89 and an IR band at 1550 cm^−1 for a nitro group. Find the formula.
: Odd: one N. {NO2} is 46, so 43 remains: {C3H7}. **{C3H7NO2}**, a nitropropane.
? M = 74. Give three formulas with C, H and O that fit, and say how the IR spectrum would narrow them down.
: {C4H10O} (no unsaturation: alcohol with O–H at 3300, or ether without), {C3H6O2} (one: ester or acid with C=O near 1720) and {C2H2O3} (two). One look at 3300 and 1720 cm^−1 decides.
? Draw the molecular ion of (a) dimethyl sulfide (b) cyclohexene and say where the charge sits.
: (a) On sulfur, which loses one electron of a lone pair. (b) On the double bond, which loses a π electron.
!draw CSC{lp 1:2} ->{− e^−} C[S+]C{lp 1:1}

? The highest peak in the spectrum of an alcohol lies at 70, and there is a rather strong peak at 55. The IR and NMR spectra say {C5H12O}. Where is the molecular ion? | Honors
: M would be 88, and it is missing. 70 = 88 − 18: the ion has lost water. 55 = 70 − 15: then a {CH3} radical. Alcohols lose water so easily that M^{+•} is often not seen at all.
