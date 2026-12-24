# Nuclei as small magnets | Solomons 9.1–9.2 · Where the signal comes from

## What each method can tell you | Solomons 9.1
You know one kind of spectroscopy already. Infrared light makes bonds vibrate, and so it tells you which functional groups are there (Chem 220, Chapter 2). It says little about the rest of the molecule. Two more methods fill the gap. **Mass spectrometry** weighs the molecule and its pieces. **Nuclear magnetic resonance**, NMR for short, looks at single atoms: it tells you, for every hydrogen and every carbon, what surrounds it.

Think of a class photo without names. IR tells you that there are glasses and hats in it. MS tells you how much the whole class weighs. NMR goes from person to person and asks: who is standing next to you?

## Spin in a magnetic field | Solomons 9.2
Some nuclei behave like tiny bar magnets. They have **spin**. The two that matter most here are {^1H}, the ordinary hydrogen nucleus or proton, and {^{13}C}. The common carbon {^{12}C} and oxygen {^{16}O} have no spin, so NMR does not see them at all.

Without a field, the small magnets point anywhere. In a strong field **B**_0 they have only two choices: with the field (called α, a little lower in energy) or against it (β, a little higher). The stronger the field, the larger the gap between the two.

<svg xmlns="http://www.w3.org/2000/svg" width="440" height="194" viewBox="0 0 440 194" role="img" aria-label="Two spin states that move apart as the magnetic field grows; a radio photon that matches the gap is absorbed" font-size="13" fill="var(--ink)"><path d="M46 168L393 168" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M400 168L391 171.8L391 164.2Z" fill="var(--ink)"/><text x="400" y="184" text-anchor="end" font-size="12" fill="var(--muted)">Magnetic field B<tspan dy="3.1" font-size="8.9">0</tspan></text><path d="M46 168L46 19" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M46 12L49.8 21L42.2 21Z" fill="var(--ink)"/><text x="38" y="24" text-anchor="end" fill="var(--muted)">E</text><path d="M46 92L380 26" fill="none" stroke="var(--ink)" stroke-width="2.2"/><path d="M46 92L380 158" fill="none" stroke="var(--ink)" stroke-width="2.2"/><text x="384" y="24" font-size="12">β: against</text><text x="384" y="40" font-size="12">the field</text><text x="384" y="142" font-size="12">α: with</text><text x="384" y="158" font-size="12">the field</text><path d="M170 115.5L170 77.5" fill="none" stroke="var(--move)" stroke-width="2"/><path d="M170 70.5L173.8 79.5L166.2 79.5Z" fill="var(--move)"/><text x="177" y="96" font-size="12.5" fill="var(--move)" font-weight="700">100 MHz</text><path d="M320 145.1L320 47.9" fill="none" stroke="var(--move)" stroke-width="2"/><path d="M320 40.9L323.8 49.9L316.2 49.9Z" fill="var(--move)"/><text x="327" y="96" font-size="12.5" fill="var(--move)" font-weight="700">300 MHz</text><text x="60" y="60" font-size="11.5" fill="var(--muted)">No field:</text><text x="60" y="74" font-size="11.5" fill="var(--muted)">one energy</text></svg>
!cap The gap grows with the field. A radio wave that fits the gap exactly flips the nucleus from α to β.

A photon whose energy equals the gap can flip a nucleus from α to β. That is **resonance**. For a proton in the magnets that chemists use, it takes a radio frequency of 300 to 600 MHz, and that number gives the instrument its name: a "400 MHz spectrometer" is one whose magnet makes protons absorb at 400 MHz. A carbon-13 nucleus is a weaker magnet. In the same field it needs only a quarter of the frequency, about 100 MHz.

## From a pulse to a spectrum | Solomons 9.2
A modern instrument does not search one frequency after another. It sends one short radio pulse that hits all protons at once, like a hand across all strings of a guitar. Afterwards every kind of proton rings at its own frequency while the sound fades away. A computer sorts the mixture into its separate tones. This step is called a **Fourier transform**, and the list of tones, drawn along an axis, is the spectrum.

The sample is dissolved in a solvent without ordinary hydrogen, usually {CDCl3}. Deuterium, D, resonates at a quite different frequency, so the solvent does not cover your signals.

## The δ scale | Solomons 9.2A
Protons in different places of a molecule feel slightly different fields, because the electrons around them get in the way (next section). So they resonate at slightly different frequencies. The differences are tiny: a few hundred or thousand hertz out of 400 million.

Such numbers are awkward, and they depend on the magnet. So we compare with a standard, **tetramethylsilane** or **TMS**, {(CH3)4Si}, and divide by the frequency of the instrument:

!eq δ = (distance from TMS in Hz) ÷ (frequency of the instrument in MHz)

The result is the **chemical shift** δ in parts per million, ppm. TMS itself is 0. Almost all protons lie between 0 and 12.

<svg xmlns="http://www.w3.org/2000/svg" width="430" height="92" viewBox="0 0 430 92" role="img" aria-label="The delta scale from 12 to 0: left means less shielded and higher frequency, right means more shielded" font-size="12.5" fill="var(--ink)"><path d="M206 28L31 28" fill="none" stroke="var(--move)" stroke-width="1.8"/><path d="M24 28L33 24.2L33 31.8Z" fill="var(--move)"/><path d="M230 28L401 28" fill="none" stroke="var(--arrow)" stroke-width="1.8"/><path d="M408 28L399 31.8L399 24.2Z" fill="var(--arrow)"/><text x="108" y="18" text-anchor="middle" font-size="12" fill="var(--move)">Less shielded, higher frequency</text><text x="326" y="18" text-anchor="middle" font-size="12" fill="var(--arrow)">More shielded, lower frequency</text><path d="M20 54L410 54" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M410 54L410 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="410" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">0</text><path d="M345 54L345 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="345" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">2</text><path d="M280 54L280 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="280" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">4</text><path d="M215 54L215 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="215" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">6</text><path d="M150 54L150 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="150" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">8</text><path d="M85 54L85 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="85" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">10</text><path d="M20 54L20 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="20" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">12</text><text x="410" y="89" text-anchor="end" font-size="11.5" fill="var(--muted)">TMS</text><text x="20" y="89" font-size="11.5" fill="var(--muted)">δ (ppm)</text></svg>
!cap The scale runs from right to left. Older books call the left side "downfield" and the right side "upfield".

### Worked example: One proton, two instruments
On a 300 MHz instrument a proton absorbs 2,175 Hz away from TMS. What is δ, and where does it appear on a 500 MHz instrument?

δ = 2175 ÷ 300 = **7.25 ppm**. The value of δ belongs to the molecule, so it is 7.25 on every instrument. In hertz the distance grows with the magnet: 7.25 × 500 = **3,625 Hz**. This is why a stronger magnet gives a clearer spectrum. The signals stand further apart, but each one is no wider than before.

## Four things to read | Solomons 9.2
A proton spectrum answers four questions at once. Here is a simple one, with all four answers written on it:

!draw CCC(=O)OC{Methyl propanoate; tag 0:c,1:b,5:a}
<svg xmlns="http://www.w3.org/2000/svg" width="440" height="207" viewBox="0 0 440 207" role="img" aria-label="1H NMR spectrum: 3.67 ppm, 3H, s; 2.32 ppm, 2H, q7.5; 1.14 ppm, 3H, t7.5" font-size="12" fill="var(--ink)"><text x="220" y="14" text-anchor="middle" font-size="12.5" font-weight="700">Methyl propanoate</text><path d="M14.0 167.0L111.7 166.4L117.6 164.8L120.2 160.4L121.5 151.6L122.2 135.5L122.7 111.0L123.2 77.4L123.4 59.3L123.6 55.0L123.8 59.3L124.0 77.4L124.4 111.0L125.0 135.5L125.7 151.6L127.0 160.4L129.5 164.8L135.5 166.4L217.1 166.6L221.0 166.3L223.0 166.0L224.9 165.3L225.6 164.8L226.9 162.9L226.9 162.7L227.6 159.8L228.1 155.3L228.6 149.3L228.8 146.3L228.8 146.0L229.0 145.0L229.2 145.5L229.4 148.1L229.5 149.0L229.8 152.7L230.3 155.0L230.8 154.6L230.8 154.3L231.1 152.6L231.5 147.8L232.0 135.7L232.4 122.1L232.5 118.9L232.7 109.7L232.9 107.4L233.1 109.4L233.3 118.1L233.4 121.2L233.7 134.1L234.2 144.8L234.7 148.1L235.0 148.1L235.4 144.8L235.9 134.1L236.3 121.2L236.4 118.1L236.6 109.4L236.8 107.4L237.0 109.7L237.2 118.9L237.3 122.1L237.6 135.7L238.1 147.8L238.6 152.6L238.8 154.3L238.9 154.6L239.3 155.0L239.8 152.7L240.2 149.0L240.3 148.1L240.5 145.5L240.7 145.0L240.9 146.0L240.9 146.3L241.1 149.3L241.5 155.3L242.0 159.8L242.7 162.7L242.8 162.9L244.1 164.8L244.8 165.3L246.6 166.0L248.7 166.3L252.6 166.6L316.3 166.5L320.2 166.0L322.2 165.5L324.1 164.3L324.8 163.4L326.0 159.7L326.1 159.3L326.8 153.5L327.3 144.4L327.7 132.0L328.0 125.2L328.2 123.3L328.3 124.5L328.6 130.3L328.7 132.4L329.0 140.9L329.5 147.2L329.9 147.9L330.0 147.7L330.3 145.9L330.7 139.8L331.2 123.3L331.6 104.4L331.6 99.9L331.9 87.2L332.1 84.2L332.2 87.2L332.5 99.9L332.6 104.4L332.9 123.3L333.4 139.8L333.8 145.9L334.1 147.7L334.2 147.9L334.6 147.2L335.1 140.9L335.5 132.4L335.5 130.3L335.8 124.5L336.0 123.3L336.1 125.2L336.4 132.0L336.8 144.4L337.3 153.5L338.0 159.3L338.1 159.7L339.4 163.4L340.1 164.3L341.9 165.5L344.0 166.0L347.9 166.5L426.0 167.0" fill="none" stroke="var(--ink)" stroke-width="1.15" stroke-linejoin="round"/><text x="123.6" y="48" text-anchor="middle" font-size="11.5">3H, s</text><text x="123.6" y="34" text-anchor="middle" font-size="12.5" fill="var(--move)" font-weight="700">a</text><text x="234.8" y="100.4" text-anchor="middle" font-size="11.5">2H, q</text><text x="234.8" y="86.4" text-anchor="middle" font-size="12.5" fill="var(--move)" font-weight="700">b</text><text x="332.1" y="77.2" text-anchor="middle" font-size="11.5">3H, t</text><text x="332.1" y="63.2" text-anchor="middle" font-size="12.5" fill="var(--move)" font-weight="700">c</text><path d="M14 171L426 171" fill="none" stroke="var(--ink)" stroke-width="1.3"/><path d="M14 171L14 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="14" y="188" text-anchor="middle" font-size="11.5" fill="var(--muted)">5</text><path d="M96.4 171L96.4 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="96.4" y="188" text-anchor="middle" font-size="11.5" fill="var(--muted)">4</text><path d="M178.8 171L178.8 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="178.8" y="188" text-anchor="middle" font-size="11.5" fill="var(--muted)">3</text><path d="M261.2 171L261.2 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="261.2" y="188" text-anchor="middle" font-size="11.5" fill="var(--muted)">2</text><path d="M343.6 171L343.6 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="343.6" y="188" text-anchor="middle" font-size="11.5" fill="var(--muted)">1</text><path d="M426 171L426 176" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="426" y="188" text-anchor="middle" font-size="11.5" fill="var(--muted)">0</text><text x="220" y="203" text-anchor="middle" font-size="11.5" fill="var(--muted)">δ (ppm)</text></svg>
!cap The spectrum of methyl propanoate. The splitting is drawn wider than to scale here and in all spectra of this note.

1. **How many signals?** As many as there are kinds of protons. Here three.
2. **Where?** The position δ tells what is near: the {OCH3} group lies furthest to the left, because oxygen pulls electrons away.
3. **How large?** The *area* of a signal is proportional to the number of protons in it: 3 : 2 : 3.
4. **Split into how many peaks?** This counts the hydrogens *next door*. The {CH2} is a quartet, because its neighbor {CH3} has three H.

The next sections take these questions one by one.

## Why the signal is so weak | Honors · Populations
You need milligrams for an NMR spectrum, although micrograms are enough for a mass spectrum. The reason is the size of the gap. At 400 MHz it is about 0.00004 kcal/mol, while the thermal energy at room temperature is about 0.6. Heat shakes the nuclei so hard that α and β are almost equally full. The excess in α is

!eq (N_{α} − N_{β}) ÷ (N_{α} + N_{β}) ≈ hν ÷ 2kT = 3 × 10^{-5}

Only about 30 protons in a million make the signal, because the pulse sends α up and β down, and only the difference counts. A stronger magnet helps twice: the excess is larger, and each flip is a larger event.

Carbon is far worse off. Only 1.1% of all carbon is {^{13}C}, and its magnet is four times weaker. The signal grows roughly with the third power of that strength, so (1/4)^3 × 0.011 leaves about 1/6000 of a proton’s signal. That is why a proton spectrum takes a minute, and a carbon spectrum the length of a coffee break: the instrument adds up hundreds of pulses.

## Common confusions | Why each one is tempting
- **Mixing up signal and peak.** A signal belongs to one kind of proton. It may be split into several peaks. A quartet is *one* signal with four peaks.
- **"The tallest peak has the most hydrogens."** Area counts, not height. A signal split into many peaks looks low, although its area is full.
- **"Left means lower frequency."** It is the reverse. The left side has the higher frequency and the larger δ.
- **"A bigger magnet changes δ."** It changes the distance in hertz. δ stays the same.

## [copy] In your notebook
### The four questions (wide)
<svg xmlns="http://www.w3.org/2000/svg" width="430" height="92" viewBox="0 0 430 92" role="img" aria-label="The delta scale from 12 to 0: left means less shielded and higher frequency, right means more shielded" font-size="12.5" fill="var(--ink)"><path d="M206 28L31 28" fill="none" stroke="var(--move)" stroke-width="1.8"/><path d="M24 28L33 24.2L33 31.8Z" fill="var(--move)"/><path d="M230 28L401 28" fill="none" stroke="var(--arrow)" stroke-width="1.8"/><path d="M408 28L399 31.8L399 24.2Z" fill="var(--arrow)"/><text x="108" y="18" text-anchor="middle" font-size="12" fill="var(--move)">Less shielded, higher frequency</text><text x="326" y="18" text-anchor="middle" font-size="12" fill="var(--arrow)">More shielded, lower frequency</text><path d="M20 54L410 54" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M410 54L410 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="410" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">0</text><path d="M345 54L345 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="345" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">2</text><path d="M280 54L280 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="280" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">4</text><path d="M215 54L215 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="215" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">6</text><path d="M150 54L150 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="150" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">8</text><path d="M85 54L85 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="85" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">10</text><path d="M20 54L20 60" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="20" y="74" text-anchor="middle" font-size="12" fill="var(--muted)">12</text><text x="410" y="89" text-anchor="end" font-size="11.5" fill="var(--muted)">TMS</text><text x="20" y="89" font-size="11.5" fill="var(--muted)">δ (ppm)</text></svg>

Number :: How many kinds of protons
Position δ :: What is near them: electron-poor on the left
Area :: How many protons, as a ratio
Splitting :: How many hydrogens next door (n + 1 peaks)
### The scale
!eq δ = Hz from TMS ÷ MHz of the instrument
Why ppm :: Hz grow with the magnet; δ belongs to the molecule
Solvent :: {CDCl3}, because D does not show up

## [practice] Check yourself | Try first, then open the answer
? Which of these nuclei can give an NMR signal: {^1H}, {^{12}C}, {^{13}C}, {^{16}O}, {^{19}F}?
: {^1H}, {^{13}C} and {^{19}F}. A nucleus with an even number of protons *and* an even number of neutrons, such as {^{12}C} or {^{16}O}, has no spin.
? Two signals are 0.30 ppm apart. How far apart are they in hertz at 300 MHz and at 600 MHz?
: 0.30 × 300 = **90 Hz** and 0.30 × 600 = **180 Hz**. The distance in ppm is the same.
? A student says: "This signal has three peaks, so there are three kinds of protons." What went wrong?
: Three peaks are one signal. They tell about the neighbors: a triplet means two H next door. The number of *signals* counts the kinds of protons.
? A 500 MHz instrument is used for carbon. At about which frequency does it send its pulse?
: About **125 MHz**, a quarter of 500, because the {^{13}C} nucleus is a magnet about four times weaker.
? The excess in the lower state is hν/2kT. What happens to it if you cool the sample from 300 K to 150 K, and if you go from a 200 MHz to an 800 MHz instrument? | Honors
: Cooling to half the temperature doubles it. Four times the frequency makes it four times larger. Both help the signal, but a frozen sample gives no sharp lines, so chemists buy stronger magnets instead.
