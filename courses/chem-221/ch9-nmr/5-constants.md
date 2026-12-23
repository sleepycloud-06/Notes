# Coupling constants: *J* sees the shape | Solomons 9.6B–C · hertz, not ppm

## What J measures | Solomons 9.6B
The distance between the peaks of a multiplet, in hertz, is the coupling constant *J*. The neighbor causes it, not the big magnet. So *J* is the same on every instrument, while the distance between two *signals* in hertz grows with the magnet. That gives you a test: if two lines move apart in hertz on a stronger instrument, they are two signals. If their distance stays the same, they are one split signal.

To get *J* from a list of peaks, take the difference in ppm and multiply by the frequency of the instrument.

### Worked example: From ppm to hertz
A doublet has peaks at 6.412 and 6.372 ppm on a 400 MHz instrument. The difference is 0.040 ppm, and 0.040 × 400 = **16 Hz**. A value that large means one thing for an alkene: the two hydrogens are *trans*.

## The values worth knowing | Solomons 9.6B–C
*J* depends on how well the electrons connect the two nuclei: how many bonds lie between them, and at which angle.

!copy
| Protons | *J* (Hz) | Typical |
|---|---|---|
| # On neighboring atoms |
| H–C–C–H, free rotation | 6–8 | 7 |
| H–C=C–H, *trans* | 12–18 | 16 |
| H–C=C–H, *cis* | 6–12 | 10 |
| benzene, *ortho* | 6–10 | 8 |
| cyclohexane, axial–axial | 8–13 | 11 |
| cyclohexane, axial–equatorial or equatorial–equatorial | 2–5 | 3 |
| H–C–CH=O | 1–3 | 2 |
| # On the same carbon, if they differ |
| ={CH2} | 0–3 | 2 |
| {CH2} in a ring or near a chiral center | 10–18 | 14 |
| # Further apart |
| benzene, *meta* | 1–3 | 2 |
| H–C–C=C–H (allylic) | 0–3 | 1.5 |

The most useful line is the second one against the third. *Trans* is always larger than *cis* in the same kind of alkene. This single number tells you which isomer you have made.

!draw C/C=C/C(=O)OC{trans: J = 15.5 Hz} + C/C=C\C(=O)OC{cis: J = 11.5 Hz}
!cap The two methyl 2-butenoates. The coupling between the alkene hydrogens gives them away.

## The angle decides: the Karplus curve | Solomons 9.6C
Why is *trans* larger than *cis*? The coupling travels through the bonds, and it is passed on best when the two C–H bonds lie in one plane, so that their orbitals overlap. That is the case at a dihedral angle of 0° and, best of all, at 180°. At 90° the orbitals do not see each other, and the coupling almost disappears. This relationship is the **Karplus curve**:

<svg xmlns="http://www.w3.org/2000/svg" width="400" height="218" viewBox="0 0 400 218" role="img" aria-label="The Karplus curve: the coupling constant is large at 0 and 180 degrees and close to zero at 90 degrees" font-size="12.5" fill="var(--ink)"><path d="M54 24V176H382" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><path d="M54 176L54 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="54" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">0°</text><path d="M107.3 176L107.3 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="107.3" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">30°</text><path d="M160.7 176L160.7 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="160.7" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">60°</text><path d="M214 176L214 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="214" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">90°</text><path d="M267.3 176L267.3 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="267.3" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">120°</text><path d="M320.7 176L320.7 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="320.7" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">150°</text><path d="M374 176L374 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="374" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">180°</text><path d="M49 176L54 176" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="46" y="180" text-anchor="end" font-size="12" fill="var(--muted)">0</text><path d="M49 134.9L54 134.9" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="46" y="138.9" text-anchor="end" font-size="12" fill="var(--muted)">4</text><path d="M49 93.7L54 93.7" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="46" y="97.7" text-anchor="end" font-size="12" fill="var(--muted)">8</text><path d="M49 52.6L54 52.6" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="46" y="56.6" text-anchor="end" font-size="12" fill="var(--muted)">12</text><text x="374" y="210" text-anchor="end" fill="var(--muted)">angle between the two C–H bonds</text><text x="24" y="16" fill="var(--muted)"><tspan font-style="italic">J</tspan> (Hz)</text><path d="M54 88.6L62.9 89.2L71.8 91.2L80.7 94.3L89.6 98.6L98.4 103.9L107.3 110L116.2 116.8L125.1 124L134 131.4L142.9 138.8L151.8 145.9L160.7 152.6L169.6 158.6L178.4 163.7L187.3 167.9L196.2 170.8L205.1 172.5L214 172.9L222.9 171.8L231.8 169L240.7 164.5L249.6 158.6L258.4 151.4L267.3 143.1L276.2 133.9L285.1 124.2L294 114.2L302.9 104.2L311.8 94.5L320.7 85.4L329.6 77.2L338.4 70.1L347.3 64.4L356.2 60.1L365.1 57.6L374 56.7" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="160.7" cy="152.6" r="4" fill="var(--arrow)" stroke="var(--arrow)" stroke-width="1.6"/><text x="168.7" y="126.6" text-anchor="middle" fill="var(--arrow)" font-weight="700">gauche: 2–5</text><circle cx="374" cy="56.7" r="4" fill="var(--arrow)" stroke="var(--arrow)" stroke-width="1.6"/><text x="368" y="42.7" text-anchor="end" fill="var(--arrow)" font-weight="700">anti: 10–13</text></svg>
!cap Read it like this: a large *J* means an angle near 180° (or 0°), a small one means about 60° to 90°.

In an open chain, rotation runs through all angles, and you see the average: 7 Hz. In a ring the angles are fixed, and *J* becomes a ruler for the shape. In a chair, two axial hydrogens on neighboring carbons are anti, 180° apart: *J* is about 11 Hz. Every other pair is gauche, 60°: about 3 Hz.

### Worked example: Is the OH axial or equatorial?
4-*tert*-Butylcyclohexanol exists as two isomers. The bulky *tert*-butyl group holds each ring in one chair. In isomer A the CHOH proton is a wide signal at 3.52, with *J* = 11, 11, 4 and 4 Hz. In isomer B it is a narrow signal at 4.03, and all *J* are about 3 Hz.

Look at the CHOH hydrogen. If it is axial, it is anti to the two axial neighbors (two large *J*) and gauche to the two equatorial ones (two small *J*). If it is equatorial, it is gauche to all four.

<svg xmlns="http://www.w3.org/2000/svg" width="416" height="104" viewBox="0 0 416 104" role="img" aria-label="A ring hydrogen gives a wide signal when axial and a narrow one when equatorial" font-size="12" fill="var(--ink)"><g transform="translate(0 0)"><path d="M6.0 66.0L36.6 65.9L44.3 65.6L47.6 65.1L49.2 64.0L49.4 63.8L50.2 62.1L50.9 59.3L51.5 55.4L51.8 53.2L52.0 52.7L52.2 53.2L52.5 55.3L53.1 59.2L53.8 62.0L54.8 63.8L56.4 64.7L57.1 64.8L59.7 64.4L60.4 64.1L62.0 62.1L62.2 61.7L63.0 58.4L63.7 52.7L64.2 44.9L64.6 40.7L64.8 39.7L65.0 40.7L65.3 44.9L65.9 52.7L66.6 58.3L67.4 61.7L67.5 62.0L69.2 64.0L69.9 64.3L71.8 64.6L73.2 64.5L74.8 63.5L75.8 61.7L76.5 58.8L77.0 54.9L77.4 52.8L77.6 52.3L77.8 52.8L78.1 54.8L78.7 58.7L79.4 61.5L79.5 61.9L80.2 63.0L80.3 63.2L82.0 63.8L82.8 63.5L84.5 61.7L84.6 61.3L85.3 58.8L85.4 58.0L86.1 52.3L86.7 44.5L87.0 40.3L87.2 39.3L87.4 40.3L87.8 44.5L88.3 52.3L89.0 57.9L90.0 61.5L91.6 63.4L93.0 63.6L94.9 62.9L95.6 62.3L97.2 58.3L97.4 57.5L98.2 50.9L98.9 39.5L99.5 23.9L99.8 15.5L100.0 13.5L100.2 15.5L100.5 23.9L101.1 39.5L101.8 50.9L102.6 57.5L102.8 58.3L104.4 62.3L105.1 62.9L107.0 63.6L108.4 63.4L110.0 61.5L111.0 57.9L111.7 52.3L112.2 44.5L112.6 40.3L112.8 39.3L113.0 40.3L113.3 44.5L113.9 52.3L114.6 58.0L114.7 58.8L115.4 61.3L115.5 61.7L117.2 63.5L118.0 63.8L119.7 63.2L119.8 63.0L120.5 61.9L120.6 61.5L121.3 58.7L121.9 54.8L122.2 52.8L122.4 52.3L122.6 52.8L123.0 54.9L123.5 58.8L124.2 61.7L125.2 63.5L126.8 64.5L128.2 64.6L130.1 64.3L130.8 64.0L132.4 62.0L132.6 61.7L133.4 58.3L134.1 52.7L134.6 44.9L135.0 40.7L135.2 39.7L135.4 40.7L135.8 44.9L136.3 52.7L137.0 58.4L137.8 61.7L137.9 62.1L139.6 64.1L140.3 64.4L142.9 64.8L143.6 64.7L145.2 63.8L146.2 62.0L146.9 59.2L147.4 55.3L147.8 53.2L148.0 52.7L148.2 53.2L148.6 55.4L149.1 59.3L149.8 62.1L150.6 63.8L150.8 64.0L152.4 65.1L155.7 65.6L163.4 65.9L194.0 66.0" fill="none" stroke="var(--ink)" stroke-width="1.3"/><text x="100" y="84" text-anchor="middle" font-size="12.5" font-weight="700">H axial: about 30 Hz wide</text><text x="100" y="100" text-anchor="middle" font-size="11.5" fill="var(--muted)">triplet of triplets, <tspan font-style="italic">J</tspan> = 11 and 4</text></g><g transform="translate(216 0)"><path d="M6.0 66.0L66.7 65.8L74.4 65.5L75.6 65.4L77.7 65.1L79.3 64.3L80.3 63.0L81.0 61.0L81.5 58.4L81.9 56.9L82.1 56.6L82.3 56.9L82.6 58.2L83.2 60.7L83.3 61.3L83.8 62.5L84.6 63.3L86.6 63.0L88.3 60.4L89.3 55.4L89.8 50.1L89.9 47.8L90.5 37.3L90.8 31.7L91.0 30.3L91.3 31.6L91.6 37.1L92.1 47.4L92.3 49.7L92.8 54.8L93.6 58.7L93.8 59.4L95.4 60.8L95.6 60.7L97.2 57.4L97.5 56.3L98.2 50.2L98.7 42.4L98.9 38.9L99.5 23.3L99.8 14.9L100.0 12.9L100.2 14.9L100.5 23.3L101.1 38.9L101.3 42.4L101.8 50.2L102.5 56.3L102.8 57.4L104.4 60.7L104.6 60.8L106.2 59.4L106.4 58.7L107.2 54.8L107.7 49.7L107.9 47.4L108.4 37.1L108.7 31.6L109.0 30.3L109.2 31.7L109.5 37.3L110.1 47.8L110.2 50.1L110.7 55.4L111.7 60.4L113.4 63.0L115.2 63.4L115.4 63.3L116.2 62.5L116.7 61.3L116.8 60.7L117.4 58.2L117.7 56.9L117.9 56.6L118.1 56.9L118.5 58.4L119.0 61.0L119.7 63.0L120.7 64.3L122.3 65.1L124.4 65.4L125.6 65.5L133.3 65.8L194.0 66.0" fill="none" stroke="var(--ink)" stroke-width="1.3"/><text x="100" y="84" text-anchor="middle" font-size="12.5" font-weight="700">H equatorial: about 11 Hz wide</text><text x="100" y="100" text-anchor="middle" font-size="11.5" fill="var(--muted)">all <tspan font-style="italic">J</tspan> about 3</text></g></svg>
!cap Same number of neighbors, very different width.

So in A the hydrogen is axial and the OH **equatorial**: with the equatorial *tert*-butyl group this is the ***trans*** isomer. B has its OH **axial**, and is ***cis***.

!draw chair 1d=OH 1u=H* 4u=C(CH3)3 // **A,** *trans*: H axial, wide signal
!draw chair 1u=OH 1d=H* 4u=C(CH3)3 // **B,** *cis*: H equatorial, narrow signal

You do not even need to resolve the peaks. An axial hydrogen gives a signal about 30 Hz wide, an equatorial one about 11 Hz.

There is a second clue: the equatorial hydrogen is at larger δ (4.03 against 3.52). This holds for most cyclohexanes. The ring’s own C–C bonds deshield the equatorial position by about 0.5 ppm.

## Coupling over four bonds | Honors
Usually coupling ends after three bonds. There are exceptions, and they are useful because they are rare:

- **Through a double bond:** H–C–C=C–H, about 1 to 2 Hz. Such peaks often look only slightly broadened.
- **Across a benzene ring:** *meta* protons, about 2 Hz.
- **Along a rigid W:** if the four bonds H–C–C–C–H lie in one plane in the shape of the letter W, as in small bicyclic molecules, *J* can reach 1 to 7 Hz. The small lobes at the back of the bonds touch.
- **Through a triple bond:** H–C–C≡C–H, 2 to 3 Hz.

## What else changes J | Honors
The Karplus curve gives the shape of the dependence, not exact numbers. Two other things move *J*. An electronegative group on H–C–C–H makes it smaller. A larger angle H–C=C makes it smaller too: the *cis* coupling of an alkene is about 10 Hz in cyclohexene, 5 to 7 in cyclopentene, and only 1 to 2 in cyclopropene. So "10 Hz means *cis*" holds for open chains and six-membered rings, not for small rings.

## Common confusions | why each one is tempting
- **Reading *J* in ppm.** *J* is always in hertz. Multiply the difference in ppm by the instrument’s frequency.
- **"8 Hz, so it must be *cis*."** On a benzene ring 8 Hz is *ortho*. First decide what kind of protons you have.
- **"The equatorial H has larger couplings, because it is closer to its neighbors."** The angle counts, not the distance. Only axial–axial pairs are anti.
- **Forgetting that open chains average.** A *J* of 7 Hz says nothing about the shape. It is the mean over all conformers.

## [copy] In your notebook
### The angle decides (wide)
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="218" viewBox="0 0 400 218" role="img" aria-label="The Karplus curve: the coupling constant is large at 0 and 180 degrees and close to zero at 90 degrees" font-size="12.5" fill="var(--ink)"><path d="M54 24V176H382" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><path d="M54 176L54 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="54" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">0°</text><path d="M107.3 176L107.3 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="107.3" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">30°</text><path d="M160.7 176L160.7 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="160.7" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">60°</text><path d="M214 176L214 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="214" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">90°</text><path d="M267.3 176L267.3 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="267.3" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">120°</text><path d="M320.7 176L320.7 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="320.7" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">150°</text><path d="M374 176L374 181" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="374" y="194" text-anchor="middle" font-size="12" fill="var(--muted)">180°</text><path d="M49 176L54 176" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="46" y="180" text-anchor="end" font-size="12" fill="var(--muted)">0</text><path d="M49 134.9L54 134.9" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="46" y="138.9" text-anchor="end" font-size="12" fill="var(--muted)">4</text><path d="M49 93.7L54 93.7" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="46" y="97.7" text-anchor="end" font-size="12" fill="var(--muted)">8</text><path d="M49 52.6L54 52.6" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="46" y="56.6" text-anchor="end" font-size="12" fill="var(--muted)">12</text><text x="374" y="210" text-anchor="end" fill="var(--muted)">angle between the two C–H bonds</text><text x="24" y="16" fill="var(--muted)"><tspan font-style="italic">J</tspan> (Hz)</text><path d="M54 88.6L62.9 89.2L71.8 91.2L80.7 94.3L89.6 98.6L98.4 103.9L107.3 110L116.2 116.8L125.1 124L134 131.4L142.9 138.8L151.8 145.9L160.7 152.6L169.6 158.6L178.4 163.7L187.3 167.9L196.2 170.8L205.1 172.5L214 172.9L222.9 171.8L231.8 169L240.7 164.5L249.6 158.6L258.4 151.4L267.3 143.1L276.2 133.9L285.1 124.2L294 114.2L302.9 104.2L311.8 94.5L320.7 85.4L329.6 77.2L338.4 70.1L347.3 64.4L356.2 60.1L365.1 57.6L374 56.7" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="160.7" cy="152.6" r="4" fill="var(--arrow)" stroke="var(--arrow)" stroke-width="1.6"/><text x="168.7" y="126.6" text-anchor="middle" fill="var(--arrow)" font-weight="700">gauche: 2–5</text><circle cx="374" cy="56.7" r="4" fill="var(--arrow)" stroke="var(--arrow)" stroke-width="1.6"/><text x="368" y="42.7" text-anchor="end" fill="var(--arrow)" font-weight="700">anti: 10–13</text></svg>

### Values
alkene :: *trans* 16, *cis* 10, ={CH2} 2
benzene :: *ortho* 8, *meta* 2
chair :: ax–ax 11, all others 3
open chain :: 7
### Axial or equatorial H?
!draw chair 1d=OH 1u=H* 4u=R // axial H: wide, about 30 Hz
!draw chair 1u=OH 1d=H* 4u=R // equatorial H: narrow, about 11 Hz

## [practice] Check yourself | try first, then open the answer
? On a 300 MHz instrument two peaks lie at 5.92 and 5.88 ppm. They could be a doublet or two singlets. On a 600 MHz instrument they lie at 5.91 and 5.89. Which is it?
: At 300 MHz the distance is 0.04 × 300 = 12 Hz, at 600 MHz it is 0.02 × 600 = 12 Hz. The distance in hertz stayed the same, so it is *one* signal, a **doublet with *J* = 12 Hz**. Two singlets would have kept their distance in ppm.
? You reduce 1-phenylpropyne to 1-phenylpropene. The alkene protons of the product show *J* = 11.6 Hz. Did you use Lindlar’s catalyst or sodium in ammonia?
: 11.6 Hz is a *cis* coupling, so it was **{H2} with Lindlar’s catalyst**. Na/{NH3} gives the *trans* alkene, with about 16 Hz.
? Two chairs of *trans*-1,2-dibromocyclohexane exist side by side. Which *J* between H1 and H2 would you expect in the diequatorial chair, and which in the diaxial one?
: In the diequatorial chair both hydrogens are axial and anti: about **11 Hz**. In the diaxial chair both hydrogens are equatorial and gauche: about **3 Hz**. The real spectrum shows a value in between, and from it one can calculate how much of each chair there is.
? The proton H1 of a glucose derivative shows *J* = 7.8 Hz with H2, that of its isomer at C1 shows 3.6 Hz. H2 is axial in both. Which isomer has H1 axial?
: The one with **7.8 Hz**. H1 and H2 are then both axial, 180° apart. (It is a little smaller than 11, because there is an oxygen on both carbons.) This is how chemists tell β from α sugars.
? A rigid molecule has two hydrogens on neighboring carbons with a dihedral angle of 90°. What does the splitting look like, and why is this a trap? | Honors
: *J* is almost zero, so the protons show **no splitting** of each other, as if they were not neighbors at all. The trap: the absence of coupling does not prove that two CH groups are far apart. In *exo*- and *endo*-substituted norbornanes this happens for real.
