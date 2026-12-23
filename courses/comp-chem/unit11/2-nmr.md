# NMR shifts | the magnet's view of the density

## Shielding | electrons as a coat
In a magnetic field the electrons of a molecule begin to circulate. Their currents create a small field of their own, which weakens or strengthens the outer field at each nucleus. The effect is called the **shielding** \(\sigma\). It is only some millionths of the field, so it is given in ppm. A calculation gives the shielding of each nucleus. The instrument reports the difference to a standard:

!copy \(\delta=\sigma_{\mathrm{TMS}}-\sigma\)

So calculate TMS with the same method, and subtract. The calculation of the currents needs a trick (GIAO, orbitals that carry the magnetic field with them), or the result would depend on the choice of the origin. All programs use it.

### 讲解: 化学位移怎么算
外磁场使电子环流，产生感应磁场，把核“屏蔽”起来。计算给出每个核的屏蔽常数 σ（ppm），再用同一方法算 TMS，相减得到化学位移：δ = σ(TMS) − σ。

核附近的电子密度最重要，所以需要在核附近灵活的基组（如 pcSseg-2）。几何结构也很敏感：键长差 0.01 Å 就能差 1 ppm。

## How good is it? | from the lab
The lab calculates the carbon shifts of nine molecules with PBE0 on structures from PBE0-D4:

| Carbon atom | Calculated | Measured | Difference |
|---|---|---|---|
| # Single bonds |
| methane | −5.6 | −4.6 | −1.0 |
| acetonitrile, {CH3} | 0.9 | 1.9 | −1.0 |
| ethane | 9.1 | 6.9 | +2.2 |
| propene, {CH3} | 22.3 | 19.5 | +2.8 |
| acetone, {CH3} | 30.6 | 30.9 | −0.3 |
| methanol | 52.3 | 50.4 | +1.9 |
| # Double and triple bonds |
| acetonitrile, CN | 119.9 | 116.4 | +3.5 |
| propene, {=CH2} | 121.2 | 115.7 | +5.5 |
| ethylene | 130.4 | 123.1 | +7.3 |
| benzene | 133.6 | 128.4 | +5.2 |
| propene, =CH | 143.5 | 133.9 | +9.6 |
| acetone, C=O | 208.0 | 207.1 | +0.9 |
| # Next to a heavier atom |
| dichloromethane | 65.9 | 53.5 | +12.4 |

<svg xmlns="http://www.w3.org/2000/svg" width="440" height="290" viewBox="0 0 440 290" role="img" aria-label="Calculated against measured carbon shifts of nine molecules. The points lie close to the diagonal. Carbon atoms in C=C bonds lie 5 to 10 ppm above it, dichloromethane 12 ppm" font-size="13.5" fill="var(--ink)"><path d="M56 230.1H424" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="234.5" text-anchor="end" fill="var(--muted)" font-size="12.5">0</text><path d="M56 183.9H424" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="188.3" text-anchor="end" fill="var(--muted)" font-size="12.5">50</text><path d="M56 137.6H424" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="142" text-anchor="end" fill="var(--muted)" font-size="12.5">100</text><path d="M56 91.4H424" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="95.8" text-anchor="end" fill="var(--muted)" font-size="12.5">150</text><path d="M56 45.1H424" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="49.5" text-anchor="end" fill="var(--muted)" font-size="12.5">200</text><path d="M79 244L79 248" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="79" y="261" text-anchor="middle" fill="var(--muted)" font-size="12.5">0</text><path d="M155.7 244L155.7 248" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="155.7" y="261" text-anchor="middle" fill="var(--muted)" font-size="12.5">50</text><path d="M232.3 244L232.3 248" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="232.3" y="261" text-anchor="middle" fill="var(--muted)" font-size="12.5">100</text><path d="M309 244L309 248" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="309" y="261" text-anchor="middle" fill="var(--muted)" font-size="12.5">150</text><path d="M385.7 244L385.7 248" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="385.7" y="261" text-anchor="middle" fill="var(--muted)" font-size="12.5">200</text><path d="M56 16V244H424" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="240" y="283" text-anchor="middle" fill="var(--muted)" font-size="13">measured shift (ppm)</text><text x="54" y="11" fill="var(--muted)" font-size="13">calculated shift (ppm)</text><path d="M63.7 239.4L416.3 26.6" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="6 4" stroke-linejoin="round"/><circle cx="71.9" cy="235.3" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="89.6" cy="221.7" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="156.3" cy="181.7" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="81.9" cy="229.3" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="257.5" cy="119.2" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="108.9" cy="209.5" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="256.4" cy="118" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="284.3" cy="97.4" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="267.8" cy="109.5" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="275.9" cy="106.5" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="126.4" cy="201.8" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="396.6" cy="37.7" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="161" cy="169.2" r="4.6" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.6"/><text x="384.4" y="42.6" text-anchor="end" fill="var(--muted)" font-size="13">acetone, C=O</text><text x="287.3" y="125.7" fill="var(--muted)" font-size="13">C=C, rings and CN</text><text x="168.3" y="196" fill="var(--muted)" font-size="13">methanol</text><text x="109.4" y="234.9" fill="var(--muted)" font-size="13">CH<tspan dy="3.1" font-size="9.6">3</tspan><tspan dy="-3.1"> and CH</tspan><tspan dy="3.1" font-size="9.6">4</tspan></text><text x="149" y="169.2" text-anchor="end" fill="var(--kaki)" font-size="13">CH<tspan dy="3.1" font-size="9.6">2</tspan><tspan dy="-3.1">Cl</tspan><tspan dy="3.1" font-size="9.6">2</tspan></text></svg>

All shifts are in ppm. Without dichloromethane the mean error is 3.4 ppm on a scale of 210. It has a pattern: carbon atoms in C=C bonds and rings come out 5 to 10 ppm too high, the others are right to 4 ppm.

A systematic error can be removed with a straight line. Plot the measured shifts against the calculated ones for some known molecules, and use the line to correct the unknown one. Here the line is \(\delta=0.972\,x-0.8\), and the mean error falls to 2.0 ppm. With a set of similar molecules you reach 1 to 3 ppm for carbon and 0.1 to 0.2 ppm for hydrogen.

## Use it for a decision | which structure is it?
The errors of a calculation are larger than those of the instrument by a factor of 100. But for the choice between a few candidates this is good enough. If one structure has an average error of 1.8 ppm for its carbon atoms and the other 5.1 ppm, the choice is clear. Many natural products with wrong published structures have been corrected in this way. A statistical version of the comparison is called DP4.

### Worked example: Which isomer is it?
A compound {C3H6O} shows three carbon signals, at 6.0, 37.3 and 202.8 ppm. Which molecule is it?

1. **Candidates.** Acetone and oxetane are symmetric and have only two signals. Three remain: propanal, methyloxirane and allyl alcohol.
2. **Calculate** the shifts with the recipe of the lab, for every shape of each molecule. Average them with Boltzmann weights, and correct them with the straight line.
3. **Compare** the sorted lists (table below). Propanal fits with a mean difference of 2.6 ppm, which is normal for the method. For the others it is 59 and 65 ppm.
4. **Here you could have seen it without a calculation,** since only the carbon atom of a C=O group lies near 200 ppm. In a molecule with 25 carbon atoms and four stereocenters the candidates differ by a few ppm in many places, and you need the numbers.

| ppm | C | C | C |
|---|---|---|---|
| measured | 6.0 | 37.3 | 202.8 |
| propanal | 6.1 | 40.5 | 198.2 |
| methyloxirane | 18.3 | 44.4 | 44.9 |
| allyl alcohol | 64.8 | 114.5 | 143.9 |

## What to watch | the usual traps
- **Conformers.** The shift is an average over all shapes. In allyl alcohol one and the same carbon atom differs by up to 7 ppm between the five shapes. Calculate each, and weight with Boltzmann (Unit 7).
- **Heavy neighbors.** A carbon atom bound to bromine or iodine is wrong by 10 to 100 ppm without relativity (spin–orbit coupling, Unit 12). Chlorine already causes several ppm: dichloromethane in the table is wrong by 12.
- **Exchangeable protons.** O–H and N–H shifts depend on hydrogen bonds and concentration. Leave them out of the comparison.
- **The solvent.** Use a continuum model for polar molecules.

## Common confusions | why each one is tempting
- **“More electrons at a carbon atom, lower shift.”** Often, but not always. Acetylene lies at 72 and ethylene at 123 ppm, because the currents along the axis of acetylene shield it. The shift is a response and not a charge.
- **“The best structure is the one from the crystal.”** X-ray structures have C–H bonds that are too short. Use an optimized structure.
- **“I compare the calculated shifts with the assignment in the paper.”** The assignment may be wrong. Compare first the sorted lists.

## [copy] In your notebook | drawings first, then the why
### Shift
\(\delta\) :: \(\sigma_{\mathrm{TMS}}-\sigma\), same method for both
<svg xmlns="http://www.w3.org/2000/svg" width="440" height="290" viewBox="0 0 440 290" role="img" aria-label="Calculated against measured carbon shifts of nine molecules. The points lie close to the diagonal. Carbon atoms in C=C bonds lie 5 to 10 ppm above it, dichloromethane 12 ppm" font-size="13.5" fill="var(--ink)"><path d="M56 230.1H424" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="234.5" text-anchor="end" fill="var(--muted)" font-size="12.5">0</text><path d="M56 183.9H424" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="188.3" text-anchor="end" fill="var(--muted)" font-size="12.5">50</text><path d="M56 137.6H424" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="142" text-anchor="end" fill="var(--muted)" font-size="12.5">100</text><path d="M56 91.4H424" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="95.8" text-anchor="end" fill="var(--muted)" font-size="12.5">150</text><path d="M56 45.1H424" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="49.5" text-anchor="end" fill="var(--muted)" font-size="12.5">200</text><path d="M79 244L79 248" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="79" y="261" text-anchor="middle" fill="var(--muted)" font-size="12.5">0</text><path d="M155.7 244L155.7 248" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="155.7" y="261" text-anchor="middle" fill="var(--muted)" font-size="12.5">50</text><path d="M232.3 244L232.3 248" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="232.3" y="261" text-anchor="middle" fill="var(--muted)" font-size="12.5">100</text><path d="M309 244L309 248" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="309" y="261" text-anchor="middle" fill="var(--muted)" font-size="12.5">150</text><path d="M385.7 244L385.7 248" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="385.7" y="261" text-anchor="middle" fill="var(--muted)" font-size="12.5">200</text><path d="M56 16V244H424" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="240" y="283" text-anchor="middle" fill="var(--muted)" font-size="13">measured shift (ppm)</text><text x="54" y="11" fill="var(--muted)" font-size="13">calculated shift (ppm)</text><path d="M63.7 239.4L416.3 26.6" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="6 4" stroke-linejoin="round"/><circle cx="71.9" cy="235.3" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="89.6" cy="221.7" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="156.3" cy="181.7" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="81.9" cy="229.3" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="257.5" cy="119.2" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="108.9" cy="209.5" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="256.4" cy="118" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="284.3" cy="97.4" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="267.8" cy="109.5" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="275.9" cy="106.5" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="126.4" cy="201.8" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="396.6" cy="37.7" r="4.6" fill="var(--move)" stroke="var(--surface)" stroke-width="1.6"/><circle cx="161" cy="169.2" r="4.6" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.6"/><text x="384.4" y="42.6" text-anchor="end" fill="var(--muted)" font-size="13">acetone, C=O</text><text x="287.3" y="125.7" fill="var(--muted)" font-size="13">C=C, rings and CN</text><text x="168.3" y="196" fill="var(--muted)" font-size="13">methanol</text><text x="109.4" y="234.9" fill="var(--muted)" font-size="13">CH<tspan dy="3.1" font-size="9.6">3</tspan><tspan dy="-3.1"> and CH</tspan><tspan dy="3.1" font-size="9.6">4</tspan></text><text x="149" y="169.2" text-anchor="end" fill="var(--kaki)" font-size="13">CH<tspan dy="3.1" font-size="9.6">2</tspan><tspan dy="-3.1">Cl</tspan><tspan dy="3.1" font-size="9.6">2</tspan></text></svg>

accuracy :: 13C 1 to 3 ppm, 1H 0.1 to 0.2 ppm after a linear fit
watch :: conformers, heavy atoms, O–H and N–H

## [practice] Check yourself | try first, then open the answer
? A calculation gives \(\sigma=186.5\) ppm for the carbon atoms of TMS and 131.2 for a carbon in your molecule. What is its shift, and which kind of carbon could it be?
: \(186.5-131.2=55.3\) ppm: a carbon atom next to oxygen, for example a methoxy group.
? Why is a linear fit to known molecules allowed here, although it looks like cheating?
: The parameters of the line are fixed with other molecules, before the unknown one is considered. The same line is used for all candidates. It removes a systematic error of the method and cannot favor one candidate.
? Two diastereomers have average carbon errors of 1.9 and 2.2 ppm. Can you decide?
: No. The difference is smaller than the noise. Look at hydrogen shifts and coupling constants as well, improve the conformers, or measure an NOE.
