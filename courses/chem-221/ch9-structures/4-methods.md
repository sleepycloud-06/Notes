# Gentle ionization, and mixtures | Solomons 9.14–9.15 · mass spectrometry as it is used today

## GC/MS: separate first, then weigh | Solomons 9.14
A mass spectrum of a mixture would be a hopeless pile of peaks. So a **gas chromatograph**, GC, is put in front. The mixture is evaporated and carried by a gas through a long, thin column. Each compound sticks to the wall a little differently and comes out at its own time. The mass spectrometer takes a spectrum of whatever is coming out, several times per second. You get one mass spectrum for *each* component, together with its retention time, and a computer compares both with a library of several hundred thousand spectra. This is how drug tests, arson investigations and perfume analyses are done.

One condition: the compound must be volatile and must survive the heat. For all others there is the liquid version, **LC/MS**.

## Ions without breaking | Solomons 9.15
Electron impact is brutal. A protein or a sugar would fall to dust, and it does not evaporate anyway. Two gentle methods solved the problem, and both earned a share of the 2002 Nobel Prize:

- **Electrospray, ESI.** A solution is sprayed from a charged needle. The tiny droplets dry up, and what is left are molecules carrying one or more protons.
- **MALDI.** The sample sits in crystals of a dye. A laser flash heats the dye, which takes the big molecules along into the gas and hands them a proton.

What you see is therefore not M^{+•} but **[M + H]^{+}**, one unit *above* the molar mass, and almost no fragments. In a sample with traces of salt there is also [M + Na]^{+}, 23 above. In the negative mode, acids appear as [M − H]^{−}.

So the nitrogen rule reads the other way round for these peaks. [M + H]^{+} has no unpaired electron. Without nitrogen its mass is *odd*.

### Worked example: Which molar mass?
An ESI spectrum shows peaks at 181 and 203. The difference is 22. What is M?

[M + H]^{+} and [M + Na]^{+} differ by 23 − 1 = 22. So M = **180**, for example aspirin or glucose. One peak alone could be misread. The pair cannot.

## Many charges at once | Solomons 9.15
A protein has many basic places, so it picks up many protons. The instrument measures *m*/*z*. A molecule of mass 17,000 with 14 charges appears near 1,200, well inside the normal range. The same protein with 13, 14, 15 and more charges gives a whole series of peaks:

<svg xmlns="http://www.w3.org/2000/svg" width="440" height="196" viewBox="0 0 440 196" role="img" aria-label="Mass spectrum: m/z 1060.0 (34%), m/z 1130.6 (62%), m/z 1211.3 (92%), m/z 1304.4 (100%), m/z 1413.0 (71%), m/z 1541.4 (38%)" font-size="12" fill="var(--ink)"><text x="231" y="14" text-anchor="middle" font-size="12.5" font-weight="700">A protein in ESI</text><path d="M34 158L428 158" fill="none" stroke="var(--ink)" stroke-width="1.3"/><path d="M34 158L34 40" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M30 158L34 158" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="28" y="162" text-anchor="end" font-size="11" fill="var(--muted)">0</text><path d="M30 99L34 99" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="28" y="103" text-anchor="end" font-size="11" fill="var(--muted)">50</text><path d="M30 40L34 40" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="28" y="44" text-anchor="end" font-size="11" fill="var(--muted)">100</text><path d="M34 158L34 163" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="34" y="175" text-anchor="middle" font-size="11" fill="var(--muted)">1000</text><path d="M66.8 158L66.8 161" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M99.7 158L99.7 163" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="99.7" y="175" text-anchor="middle" font-size="11" fill="var(--muted)">1100</text><path d="M132.5 158L132.5 161" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M165.3 158L165.3 163" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="165.3" y="175" text-anchor="middle" font-size="11" fill="var(--muted)">1200</text><path d="M198.2 158L198.2 161" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M231 158L231 163" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="231" y="175" text-anchor="middle" font-size="11" fill="var(--muted)">1300</text><path d="M263.8 158L263.8 161" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M296.7 158L296.7 163" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="296.7" y="175" text-anchor="middle" font-size="11" fill="var(--muted)">1400</text><path d="M329.5 158L329.5 161" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M362.3 158L362.3 163" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="362.3" y="175" text-anchor="middle" font-size="11" fill="var(--muted)">1500</text><path d="M395.2 158L395.2 161" fill="none" stroke="var(--ink)" stroke-width="1.1"/><path d="M428 158L428 163" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="428" y="175" text-anchor="middle" font-size="11" fill="var(--muted)">1600</text><text x="231" y="190" text-anchor="middle" font-size="11.5" fill="var(--muted)"><tspan font-style="italic">m</tspan>/<tspan font-style="italic">z</tspan></text><path d="M73.4 158L73.4 117.9" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M119.8 158L119.8 84.8" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M172.8 158L172.8 49.4" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M233.9 158L233.9 40" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M305.2 158L305.2 74.2" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M389.5 158L389.5 113.2" fill="none" stroke="var(--ink)" stroke-width="1.6"/><text x="73.4" y="112.9" text-anchor="middle" font-size="11.5">1060.0</text><text x="119.8" y="79.8" text-anchor="middle" font-size="11.5">1130.6</text><text x="172.8" y="44.4" text-anchor="middle" font-size="11.5">1211.3</text><text x="233.9" y="35" text-anchor="middle" font-size="11.5">1304.4</text><text x="305.2" y="69.2" text-anchor="middle" font-size="11.5">1413.0</text><text x="389.5" y="108.2" text-anchor="middle" font-size="11.5">1541.4</text></svg>

### Worked example: The mass of the protein
Take two neighboring peaks, 1304.4 with *z* charges and 1211.3 with *z* + 1. Every charge is a proton of mass 1.007, so

!eq M = z (1304.4 − 1.007) = (z + 1)(1211.3 − 1.007)

1303.4 z = 1210.3 z + 1210.3, so z = 1210.3 ÷ 93.1 = **13**. Then M = 13 × 1303.4 = **16,944**. (Horse myoglobin without its heme group has about this mass.) Each pair of peaks gives the same answer, and their average is good to about one unit in 10,000.

## MS after MS | Honors
A gentle ion tells you the mass but nothing about the structure. **Tandem mass spectrometry**, MS/MS, brings the fragments back in a controlled way. The first analyzer lets only one ion through. This ion collides with a gas and breaks, and the second analyzer weighs the pieces.

Peptides break mostly at their amide bonds. The pieces form a ladder, and the distance between two rungs is the mass of one amino acid: 57 for glycine, 71 for alanine, 99 for valine. So the sequence can be read from the spectrum. This is how thousands of proteins are identified in one afternoon.

## Common confusions | why each one is tempting
- **Reading [M + H]^{+} as M.** With ESI subtract 1. With EI do not.
- **"The peak at 1211 is a fragment of the protein."** It is the whole protein with 14 charges.
- **Expecting ¹³C satellites one unit apart for a multiply charged ion.** They are 1/z apart. If the isotope peaks are 0.5 apart, z = 2.
- **"No M^{+•} in EI, so the method is useless."** Take the gentle method for the mass and EI for the structure.

## [copy] In your notebook
### Which ion? (wide)
EI :: M^{+•}, many fragments; for small, volatile compounds
ESI, MALDI :: [M + H]^{+}, few fragments; for large or fragile ones
GC/MS, LC/MS :: separate first, then a spectrum of each component
### Multiple charges
!copy M = z × (*m*/*z* of the peak − 1.007)
find z :: from two neighboring peaks, or from the isotope distance 1/z

## [practice] Check yourself | try first, then open the answer
? Which method would you choose? (a) a mixture of terpenes from orange peel (b) insulin (c) a sugar with seven OH groups
: (a) **GC/MS**: volatile mixture. (b) **ESI** or **MALDI**: large. (c) **ESI**: it does not evaporate without decomposing.
? An ESI spectrum shows 152 and 174. What is M, and does the compound contain nitrogen?
: 174 − 152 = 22: [M + H]^{+} and [M + Na]^{+}. M = **151**, odd, so there is an odd number of N. Paracetamol, {C8H9NO2}, fits.
? The isotope peaks of an ion at 623 are 0.33 units apart. What is the charge, and what is M?
: 1/z = 0.33: **z = 3**. M = 3 × (623 − 1.007) = **1,866**.
? In the MS/MS ladder of a peptide the peaks lie at 72, 129, 228 and 299. Which amino acids were added after the first one? | Honors
: 129 − 72 = 57: **glycine**. 228 − 129 = 99: **valine**. 299 − 228 = 71: **alanine**.
