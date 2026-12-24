# Molecules in motion | Solomons 9.7 · Why O–H is broad and cyclohexane has one line

## NMR is a slow camera | Solomons 9.7
Photograph a bicycle wheel with a long exposure. You do not see the spokes, only a gray disk. NMR is a camera with a long exposure too. If a proton changes between two places *faster* than the instrument can tell them apart, you get one signal at the average. If it changes slowly, you get two signals, one for each place.

How fast is fast? Two signals that are 100 Hz apart need about 1/100 of a second to be told apart. Compared with the motion of molecules this is an eternity. Bond rotations and ring flips happen thousands to billions of times per second, so usually you see only averages. That is why the three H of a {CH3} are one signal, and why open chains show *J* = 7.

## Protons that jump: O–H and N–H | Solomons 9.7
The O–H proton of an alcohol does not stay with its oxygen. A trace of acid or base is enough to pass it from one molecule to the next, many times per second:

!draw CCO{lp 2:2} + CC[OH2+]{lp 2:1} <=> CC[OH2+]{lp 2:1} + CCO{lp 2:2}

A given {CH2} group sees now an O–H with spin up, now one with spin down. It averages to nothing. So three things follow, and the book asks you to know them all:

- **O–H does not split its neighbors, and they do not split it.** Ethanol shows t, q and a broad singlet.
- **The signal is often broad,** and its position changes with concentration.
- **It disappears with {D2O}.** Shake the sample with a drop of {D2O}. Every O–H, N–H and COOH becomes O–D, N–D and COOD, and D does not show up. This is the simplest way to find out which signal is the O–H.

### Worked example: Finding the OH
An alcohol {C4H10O} shows 3.40 (d, 2H), 1.8 (m, 1H), 1.6 (s, 1H) and 0.92 (d, 6H). After shaking with {D2O} the signal at 1.6 is gone. What is it?

The lost signal is the OH. 0.92 (d, 6H) is two {CH3} groups with one common neighbor, an isopropyl group. The {CH2} at 3.40 is on oxygen and has one neighbor. **2-Methyl-1-propanol**, {(CH3)2CHCH2OH}. The {CH2} does not feel the OH: it is a doublet, not more.

## Cyclohexane in the cold | Solomons 9.7
The twelve hydrogens of cyclohexane are of two kinds, six axial and six equatorial. Yet the spectrum at room temperature is a single sharp line at 1.44 ppm. The ring flips about 100,000 times per second and exchanges the two kinds (Chem 220, Chapter 4). Cool the sample, and the flip slows down:

<svg xmlns="http://www.w3.org/2000/svg" width="420" height="226" viewBox="0 0 420 226" role="img" aria-label="Cyclohexane at three temperatures: one sharp line when the ring flips fast, one broad hump at the coalescence point, two lines when the flip is slow" font-size="12.5" fill="var(--ink)"><path d="M16.0 62.0L99.4 61.8L105.7 61.0L108.4 59.2L109.8 55.4L110.6 48.5L111.1 38.0L111.5 23.6L111.8 15.8L112.0 14.0L112.2 15.8L112.5 23.6L112.9 38.0L113.4 48.5L114.2 55.4L115.6 59.2L118.3 61.0L124.6 61.8L208.0 62.0" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="226" y="42" font-weight="700">25 °C</text><text x="226" y="59">Fast: one averaged line, 1.44</text><path d="M16.0 134.0L52.0 134.0L73.6 132.8L88.0 128.1L100.0 121.5L107.2 118.6L112.0 118.0L116.8 118.6L124.0 121.5L136.0 128.1L150.4 132.8L172.0 134.0L208.0 134.0" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="226" y="114" font-weight="700">−60 °C</text><text x="226" y="131">Coalescence: one broad hump</text><path d="M16.0 206.0L62.4 205.8L72.2 205.4L76.4 204.1L78.5 201.6L79.8 197.0L80.6 190.0L81.3 180.4L81.7 175.2L82.0 174.0L82.3 175.2L82.7 180.4L83.4 190.0L84.2 197.0L85.5 201.6L87.6 204.1L91.8 205.3L101.6 205.8L122.4 205.8L132.2 205.3L136.4 204.1L138.5 201.6L139.8 197.0L140.6 190.0L141.3 180.4L141.7 175.2L142.0 174.0L142.3 175.2L142.7 180.4L143.4 190.0L144.2 197.0L145.5 201.6L147.6 204.1L151.8 205.4L161.6 205.8L208.0 206.0" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="226" y="186" font-weight="700">−100 °C</text><text x="226" y="203">Slow: axial 1.1, equatorial 1.6</text></svg>
!cap The region of cyclohexane at three temperatures, one ring hydrogen at a time (the others replaced by D, to remove the splitting).

At −100 °C a ring flips only about once per second. The camera is now fast enough, and both kinds appear: axial at 1.1, equatorial at 1.6.

## From the temperature to the barrier | Honors · Coalescence
The point where two lines just melt into one is the **coalescence temperature** T_c. At this point the rate is known exactly:

!copy k at T_c = π Δν ÷ √2 = **2.22 Δν**

Δν is the distance between the two lines in the cold, in hertz. (Two equal, uncoupled signals are assumed.) From k and T_c the height of the barrier follows with the Eyring equation, which connects a rate constant with ΔG^‡:

!eq ΔG^‡ = RT ln(2.08 × 10^{10} T ÷ k)

### Worked example: How stiff is an amide?
The two N–{CH3} groups of an amide show separate signals 44 Hz apart in the cold. They merge at 390 K. How high is the barrier?

!draw CN(C)C=O{lp 1:1} <-> C[N+](C)=C[O-]{lp 4:3} | 0:1>0:1-3~-0.5 0:3-4>0:4

k = 2.22 × 44 = 98 s^−1. Then 2.08 × 10^{10} × 390 ÷ 98 = 8.3 × 10^{10}, whose natural logarithm is 25.1. With R = 0.001987 kcal/(mol·K): ΔG^‡ = 0.001987 × 390 × 25.1 = **19.5 kcal/mol**.

An ordinary C–N single bond turns with 3 to 4 kcal/mol. The large barrier is the proof that the amide bond has much double-bond character, as the second resonance form says.

## The same physics in a hospital | Solomons 9.8, box
Magnetic resonance imaging, **MRI**, is proton NMR of a patient. The signal comes mostly from the hydrogens of water. The magnetic field is made a little stronger from head to foot and from left to right, so the frequency of a proton tells *where* it is. A picture shows more than the amount of water. After the pulse the nuclei need some time to fall back, the **relaxation time**, and this time depends on how freely the water moves. It differs between fat, muscle and a tumor, and so they appear in different shades. No radiation that can break bonds is involved. The word "nuclear" was left out of the name so as not to frighten anyone.

## Common confusions | Why each one is tempting
- **"O–H has a neighbor, so it must be split."** Exchange wipes the coupling out, unless the sample is very pure and dry or dissolved in DMSO.
- **"In cyclohexane there are two signals, axial and equatorial."** In the cold, yes. At room temperature the flip averages them.
- **"A frozen average is the middle of two signals."** Only if both forms are equally populated. A substituted ring spends most of its time in the better chair, so its average lies close to that chair.
- **{D2O} removes only H on O, N or S.** Hydrogens on carbon stay.

## [copy] In your notebook
### Fast or slow
<svg xmlns="http://www.w3.org/2000/svg" width="420" height="226" viewBox="0 0 420 226" role="img" aria-label="Cyclohexane at three temperatures: one sharp line when the ring flips fast, one broad hump at the coalescence point, two lines when the flip is slow" font-size="12.5" fill="var(--ink)"><path d="M16.0 62.0L99.4 61.8L105.7 61.0L108.4 59.2L109.8 55.4L110.6 48.5L111.1 38.0L111.5 23.6L111.8 15.8L112.0 14.0L112.2 15.8L112.5 23.6L112.9 38.0L113.4 48.5L114.2 55.4L115.6 59.2L118.3 61.0L124.6 61.8L208.0 62.0" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="226" y="42" font-weight="700">25 °C</text><text x="226" y="59">Fast: one averaged line, 1.44</text><path d="M16.0 134.0L52.0 134.0L73.6 132.8L88.0 128.1L100.0 121.5L107.2 118.6L112.0 118.0L116.8 118.6L124.0 121.5L136.0 128.1L150.4 132.8L172.0 134.0L208.0 134.0" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="226" y="114" font-weight="700">−60 °C</text><text x="226" y="131">Coalescence: one broad hump</text><path d="M16.0 206.0L62.4 205.8L72.2 205.4L76.4 204.1L78.5 201.6L79.8 197.0L80.6 190.0L81.3 180.4L81.7 175.2L82.0 174.0L82.3 175.2L82.7 180.4L83.4 190.0L84.2 197.0L85.5 201.6L87.6 204.1L91.8 205.3L101.6 205.8L122.4 205.8L132.2 205.3L136.4 204.1L138.5 201.6L139.8 197.0L140.6 190.0L141.3 180.4L141.7 175.2L142.0 174.0L142.3 175.2L142.7 180.4L143.4 190.0L144.2 197.0L145.5 201.6L147.6 204.1L151.8 205.4L161.6 205.8L208.0 206.0" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="226" y="186" font-weight="700">−100 °C</text><text x="226" y="203">Slow: axial 1.1, equatorial 1.6</text></svg>

Fast exchange :: One signal at the average
Slow exchange :: One signal for each place
### O–H and N–H
!draw CCO ->{D_2O} CCO[2H]{The O–H signal is gone}
Looks :: Broad, not split, position varies
### Honors
!eq k at T_c = 2.22 Δν

## [practice] Check yourself | Try first, then open the answer
? Which signals disappear when each compound is shaken with {D2O}? (a) {CH3CH(OH)CH3} (b) {CH3CONHCH3} (c) {HOCH2CH2COOH}
: (a) The OH. (b) The NH. (c) Both the OH and the COOH proton. In water they exchange with each other so fast that they appear as *one* broad signal to begin with.
? In dry DMSO the OH of benzyl alcohol is a triplet. Why there, and not in {CDCl3}?
: DMSO holds the O–H proton in a strong hydrogen bond, so it stays on its oxygen long enough to feel the two {CH2} neighbors. That gives n + 1 = 3 lines. In {CDCl3} it jumps from molecule to molecule.
? Bromocyclohexane shows one CHBr signal at 25 °C and two at −80 °C, in the ratio 4.6 : 1. What are the two signals?
: The two chairs. The larger one belongs to the chair with **equatorial Br** (its CHBr hydrogen is axial), the smaller one to the chair with axial Br. In the cold the ring flip is too slow to average them.
? How large is the free energy difference between the two chairs in the last question, at 193 K? | Honors
: ΔG° = −RT ln K = −0.001987 × 193 × ln 4.6 = **−0.59 kcal/mol** in favor of equatorial. This is the A value of bromine, about 0.5, measured directly by comparing areas.
? Two signals 60 Hz apart merge at 223 K. Find k and ΔG^‡. | Honors
: k = 2.22 × 60 = **133 s^−1**. 2.08 × 10^{10} × 223 ÷ 133 = 3.49 × 10^{10}, ln = 24.3. ΔG^‡ = 0.001987 × 223 × 24.3 = **10.8 kcal/mol**, the size of a ring flip.
