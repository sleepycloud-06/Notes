# Why carrots are orange: UV–Vis spectroscopy | Solomons 13.8 · An electron jumps, a color disappears

## Light lifts an electron | Solomons 13.8A, C
Ultraviolet and visible light carries just enough energy to lift an electron from a filled orbital to an empty one. The cheapest jump is **HOMO to LUMO**. The energy of the light must match the gap:

!eq E = 1.20 × 10^5 / λ (E in kJ/mol, λ in nm); E = 28,600 / λ in kcal/mol

**Small gap, long wavelength.** The longer the conjugated chain, the smaller the gap (section 4):

!copy
| Compound | C=C in a row | λ_{max} in nm | |
|---|---|---|---|
| Ethene | 1 | 171 | Far UV |
| 1,4-Pentadiene | 1 + 1 | 178 | Isolated: like ethene |
| 1,3-Butadiene | 2 | 217 | UV |
| 1,3-Pentadiene (*trans*) | 2 | 223.5 | A {CH3} adds a little |
| 1,3,5-Hexatriene (*trans*) | 3 | 274 | UV |
| β-Carotene | 11 | 497 | Visible: orange |
| Lycopene (tomato) | 11 | 505 | Visible: red |

From about eight conjugated C=C bonds on, the absorption reaches the visible region (400 to 750 nm). We see the color that is *left over*. β-Carotene takes away blue-green light, and orange-red remains.

| Absorbed | 400–430 violet | 430–490 blue | 490–560 green | 560–590 yellow | 590–750 orange, red |
|---|---|---|---|---|---|
| **Seen** | Yellow-green | Orange, yellow | Red, purple | Blue, violet | Blue-green |

## How strong is the band? Beer’s law | Solomons 13.8B, D
The spectrometer measures the **absorbance** A = log(I_0/I). It grows with the concentration *C* and with the path *l* through the sample:

!copy A = ε × C × l, with ε in {M^−1} {cm^−1} and l in cm

ε is the **molar absorptivity**, in {M^−1} {cm^−1}. It says how willingly one molecule catches the light. For allowed π -> π^{∗} jumps it is 10,000 or more. So UV–Vis sees very small amounts, and it is the usual way to measure a concentration.

### Worked example: How much is in the flask?
2,5-Dimethyl-2,4-hexadiene has ε = 13,100 {M^−1} {cm^−1} at 242.5 nm. A solution in a 1.00 cm cell shows A = 0.655. *C* = 0.655/13,100 = **5.0 × 10^−5 M**. In 10 mL that is only 0.055 mg.

## C=O groups have two bands | Solomons 13.8C
A carbonyl group has π electrons *and* lone pairs, called **n** (nonbonding). So there are two jumps:

<svg xmlns="http://www.w3.org/2000/svg" width="430" height="176" viewBox="0 0 430 176" role="img" aria-label="UV spectrum of a conjugated ketone: a strong pi to pi star band near 220 nanometers and a weak n to pi star band near 320" font-size="12.5" fill="var(--ink)"><path d="M46 146L408 146" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M46 146L46 16" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="40" y="26" text-anchor="end" font-size="13">A</text><path d="M63.5 146L63.5 150" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="63.5" y="163" text-anchor="middle" font-size="11.5">200</text><path d="M151 146L151 150" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="151" y="163" text-anchor="middle" font-size="11.5">250</text><path d="M238.5 146L238.5 150" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="238.5" y="163" text-anchor="middle" font-size="11.5">300</text><path d="M326 146L326 150" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="326" y="163" text-anchor="middle" font-size="11.5">350</text><path d="M413.5 146L413.5 150" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="413.5" y="163" text-anchor="middle" font-size="11.5">400</text><text x="428" y="146" text-anchor="end" font-size="11.5" fill="var(--muted)">nm</text><path d="M49.5 141.6C50.4 140.9 53 139.2 54.8 137.3C56.5 135.4 58.2 133.2 60 130.2C61.8 127.2 63.5 123.7 65.2 119.5C67 115.2 68.8 110.2 70.5 104.8C72.2 99.4 74 93.1 75.8 86.9C77.5 80.8 79.2 73.9 81 67.9C82.8 61.8 84.5 55.5 86.2 50.6C88 45.6 89.8 41.2 91.5 38.4C93.2 35.6 95 34 96.8 34C98.5 34 100.2 35.6 102 38.4C103.8 41.2 105.5 45.6 107.2 50.6C109 55.5 110.8 61.8 112.5 67.9C114.2 73.9 116 80.8 117.8 86.9C119.5 93.1 121.2 99.4 123 104.8C124.8 110.2 126.5 115.2 128.2 119.5C130 123.7 131.8 127.2 133.5 130.2C135.2 133.2 137 135.4 138.8 137.3C140.5 139.2 142.2 140.5 144 141.6C145.8 142.7 147.5 143.4 149.2 143.9C151 144.5 152.8 144.8 154.5 145.1C156.2 145.4 158 145.5 159.8 145.6C161.5 145.8 163.2 145.8 165 145.9C166.8 145.9 168.5 145.9 170.2 145.9C172 145.9 173.8 145.9 175.5 145.9C177.2 145.9 179 145.9 180.8 145.9C182.5 145.9 184.2 145.9 186 145.8C187.8 145.8 189.5 145.8 191.2 145.7C193 145.7 194.8 145.7 196.5 145.6C198.2 145.5 200 145.5 201.8 145.4C203.5 145.3 205.2 145.2 207 145.1C208.8 145 210.5 144.9 212.2 144.7C214 144.6 215.8 144.4 217.5 144.2C219.2 144 221 143.8 222.8 143.6C224.5 143.4 226.2 143.1 228 142.8C229.8 142.5 231.5 142.2 233.2 141.9C235 141.6 236.8 141.2 238.5 140.9C240.2 140.5 242 140.1 243.8 139.8C245.5 139.4 247.2 139 249 138.6C250.8 138.2 252.5 137.8 254.2 137.4C256 137 257.8 136.6 259.5 136.3C261.2 136 263 135.6 264.8 135.4C266.5 135.1 268.2 134.8 270 134.6C271.8 134.4 273.5 134.3 275.2 134.2C277 134.1 278.8 134 280.5 134C282.2 134 284 134.1 285.8 134.2C287.5 134.3 289.2 134.4 291 134.6C292.8 134.8 294.5 135.1 296.2 135.4C298 135.6 299.8 136 301.5 136.3C303.2 136.6 305 137 306.8 137.4C308.5 137.8 310.2 138.2 312 138.6C313.8 139 315.5 139.4 317.2 139.8C319 140.1 320.8 140.5 322.5 140.9C324.2 141.2 326 141.6 327.8 141.9C329.5 142.2 331.2 142.5 333 142.8C334.8 143.1 336.5 143.4 338.2 143.6C340 143.8 341.8 144 343.5 144.2C345.2 144.4 347 144.6 348.8 144.7C350.5 144.9 352.2 145 354 145.1C355.8 145.2 357.5 145.3 359.2 145.4C361 145.5 362.8 145.5 364.5 145.6C366.2 145.7 368 145.7 369.8 145.7C371.5 145.8 373.2 145.8 375 145.8C376.8 145.9 378.5 145.9 380.2 145.9C382 145.9 383.8 145.9 385.5 145.9C387.2 146 389 146 390.8 146C392.5 146 394.2 146 396 146C397.8 146 399.5 146 401.2 146C403 146 404.8 146 406.5 146C408.2 146 410.9 146 411.8 146" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><text x="138.8" y="44" fill="var(--move)" font-weight="700">π → π<tspan dy="-4.5" font-size="9.2">∗</tspan><tspan dy="4.5">, strong</tspan></text><text x="138.8" y="60" font-size="11.5" fill="var(--muted)">ε about 10,000</text><text x="280.5" y="108" text-anchor="middle" fill="var(--plum)" font-weight="700">n → π<tspan dy="-4.5" font-size="9.2">∗</tspan><tspan dy="4.5">, weak</tspan></text><text x="280.5" y="123" text-anchor="middle" font-size="11.5" fill="var(--muted)">ε about 30</text></svg>

- **n -> π^{∗}:** the lone pair lies highest, so this gap is the smallest and the wavelength the longest. But the band is **weak** (ε 10 to 100), because the n orbital lies in the plane where π^{∗} has its node. They hardly overlap. In acetone it is at 280 nm.
- **π -> π^{∗}:** shorter wavelength, **strong**. In a conjugated ketone it moves up above 210 nm.

A strong band above 210 nm therefore says: *something is conjugated here*. A saturated ketone or an isolated alkene has none.

## Predicting λ_{max}: the Woodward–Fieser rules | Honors
R. B. Woodward noticed in 1941 that substituents shift the band by nearly fixed amounts. You add them up:

!copy
| Diene | nm | Enone, π -> π^{∗} in ethanol | nm |
|---|---|---|---|
| Open chain | 217 | Open chain or six-membered ring | 215 |
| C=C in two different rings | 214 | Five-membered ring | 202 |
| **Both C=C in one ring** | 253 | α,β-unsaturated aldehyde | 210 |
| Each alkyl group or ring bond | +5 | α-Alkyl | +10 |
| Each C=C exocyclic to a ring | +5 | β-Alkyl | +12 |
| Each further conjugated C=C | +30 | Exocyclic C=C | +5 |
| | | Further conjugated C=C | +30 |

### Worked example: Two predictions
(a) 2,5-Dimethyl-2,4-hexadiene: 217 + 4 alkyl groups × 5 = **237 nm**. Found: 242.5.
(b) 4-Methyl-3-penten-2-one, {(CH3)2C=CH–CO–CH3}: 215 + two β-alkyl × 12 = **239 nm**. Found: 237.

The rules are good to about 5 nm. Their real use is to tell isomers apart: a cyclic diene with both C=C in *one* ring stands out at once by its base value of 253.

## Solvents, acids and long chains | Honors
- **n -> π^{∗} moves to shorter wavelength in water or alcohols.** Hydrogen bonds hold the lone pair and lower it. **π -> π^{∗}** moves a little the other way.
- **p*K*_a by color.** If a molecule and its ion have different conjugation, a change of pH changes the color. Indicators work like this. Phenolphthalein is colorless while its central carbon is *sp*^3. Base makes it *sp*^2, and the conjugation reaches over three rings: pink.
- **The gap does not shrink to zero.** Long polyenes level off near 600 nm, because single and double bonds keep alternating. Doped polyacetylene, in which electrons have been removed, conducts electricity (Nobel Prize 2000).

## Common confusions | Why each one is tempting
- **Long wavelength = high energy.** The opposite. E = hc/λ.
- **"β-Carotene absorbs orange."** It absorbs blue-green. Orange is what is left.
- **The number of C=C is what counts.** Only those *in one row* count.
- **The weak n -> π^{∗} band is unimportant.** It is a sign of a C=O, and the starting point of photochemistry.

## [copy] In your notebook
### The gap
Rule :: Longer conjugation -> smaller gap -> longer λ
E :: 1.20 × 10^5/λ kJ/mol
Numbers :: Ethene 171, butadiene 217, hexatriene 274, β-carotene 497 nm
### Beer
!copy A = ε × C × l, with ε in {M^−1} {cm^−1} and l in cm
### Two bands of an enone (wide)
<svg xmlns="http://www.w3.org/2000/svg" width="430" height="176" viewBox="0 0 430 176" role="img" aria-label="UV spectrum of a conjugated ketone: a strong pi to pi star band near 220 nanometers and a weak n to pi star band near 320" font-size="12.5" fill="var(--ink)"><path d="M46 146L408 146" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M46 146L46 16" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="40" y="26" text-anchor="end" font-size="13">A</text><path d="M63.5 146L63.5 150" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="63.5" y="163" text-anchor="middle" font-size="11.5">200</text><path d="M151 146L151 150" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="151" y="163" text-anchor="middle" font-size="11.5">250</text><path d="M238.5 146L238.5 150" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="238.5" y="163" text-anchor="middle" font-size="11.5">300</text><path d="M326 146L326 150" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="326" y="163" text-anchor="middle" font-size="11.5">350</text><path d="M413.5 146L413.5 150" fill="none" stroke="var(--ink)" stroke-width="1.2"/><text x="413.5" y="163" text-anchor="middle" font-size="11.5">400</text><text x="428" y="146" text-anchor="end" font-size="11.5" fill="var(--muted)">nm</text><path d="M49.5 141.6C50.4 140.9 53 139.2 54.8 137.3C56.5 135.4 58.2 133.2 60 130.2C61.8 127.2 63.5 123.7 65.2 119.5C67 115.2 68.8 110.2 70.5 104.8C72.2 99.4 74 93.1 75.8 86.9C77.5 80.8 79.2 73.9 81 67.9C82.8 61.8 84.5 55.5 86.2 50.6C88 45.6 89.8 41.2 91.5 38.4C93.2 35.6 95 34 96.8 34C98.5 34 100.2 35.6 102 38.4C103.8 41.2 105.5 45.6 107.2 50.6C109 55.5 110.8 61.8 112.5 67.9C114.2 73.9 116 80.8 117.8 86.9C119.5 93.1 121.2 99.4 123 104.8C124.8 110.2 126.5 115.2 128.2 119.5C130 123.7 131.8 127.2 133.5 130.2C135.2 133.2 137 135.4 138.8 137.3C140.5 139.2 142.2 140.5 144 141.6C145.8 142.7 147.5 143.4 149.2 143.9C151 144.5 152.8 144.8 154.5 145.1C156.2 145.4 158 145.5 159.8 145.6C161.5 145.8 163.2 145.8 165 145.9C166.8 145.9 168.5 145.9 170.2 145.9C172 145.9 173.8 145.9 175.5 145.9C177.2 145.9 179 145.9 180.8 145.9C182.5 145.9 184.2 145.9 186 145.8C187.8 145.8 189.5 145.8 191.2 145.7C193 145.7 194.8 145.7 196.5 145.6C198.2 145.5 200 145.5 201.8 145.4C203.5 145.3 205.2 145.2 207 145.1C208.8 145 210.5 144.9 212.2 144.7C214 144.6 215.8 144.4 217.5 144.2C219.2 144 221 143.8 222.8 143.6C224.5 143.4 226.2 143.1 228 142.8C229.8 142.5 231.5 142.2 233.2 141.9C235 141.6 236.8 141.2 238.5 140.9C240.2 140.5 242 140.1 243.8 139.8C245.5 139.4 247.2 139 249 138.6C250.8 138.2 252.5 137.8 254.2 137.4C256 137 257.8 136.6 259.5 136.3C261.2 136 263 135.6 264.8 135.4C266.5 135.1 268.2 134.8 270 134.6C271.8 134.4 273.5 134.3 275.2 134.2C277 134.1 278.8 134 280.5 134C282.2 134 284 134.1 285.8 134.2C287.5 134.3 289.2 134.4 291 134.6C292.8 134.8 294.5 135.1 296.2 135.4C298 135.6 299.8 136 301.5 136.3C303.2 136.6 305 137 306.8 137.4C308.5 137.8 310.2 138.2 312 138.6C313.8 139 315.5 139.4 317.2 139.8C319 140.1 320.8 140.5 322.5 140.9C324.2 141.2 326 141.6 327.8 141.9C329.5 142.2 331.2 142.5 333 142.8C334.8 143.1 336.5 143.4 338.2 143.6C340 143.8 341.8 144 343.5 144.2C345.2 144.4 347 144.6 348.8 144.7C350.5 144.9 352.2 145 354 145.1C355.8 145.2 357.5 145.3 359.2 145.4C361 145.5 362.8 145.5 364.5 145.6C366.2 145.7 368 145.7 369.8 145.7C371.5 145.8 373.2 145.8 375 145.8C376.8 145.9 378.5 145.9 380.2 145.9C382 145.9 383.8 145.9 385.5 145.9C387.2 146 389 146 390.8 146C392.5 146 394.2 146 396 146C397.8 146 399.5 146 401.2 146C403 146 404.8 146 406.5 146C408.2 146 410.9 146 411.8 146" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><text x="138.8" y="44" fill="var(--move)" font-weight="700">π → π<tspan dy="-4.5" font-size="9.2">∗</tspan><tspan dy="4.5">, strong</tspan></text><text x="138.8" y="60" font-size="11.5" fill="var(--muted)">ε about 10,000</text><text x="280.5" y="108" text-anchor="middle" fill="var(--plum)" font-weight="700">n → π<tspan dy="-4.5" font-size="9.2">∗</tspan><tspan dy="4.5">, weak</tspan></text><text x="280.5" y="123" text-anchor="middle" font-size="11.5" fill="var(--muted)">ε about 30</text></svg>

### Honors: Woodward–Fieser
Diene :: 217, or 253 in one ring; +5 for each alkyl
Enone :: 215; α +10, β +12

## [practice] Check yourself | Try first, then open the answer
? Order by λ_{max}: (a) 1,3-cyclohexadiene (b) cyclohexene (c) 1,4-cyclohexadiene (d) 1,3,5-hexatriene.
: Cyclohexene (182) ≈ 1,4-cyclohexadiene < 1,3-cyclohexadiene (256) < hexatriene (274).
? How much energy does light of 217 nm carry per mole? Compare it with a C–C bond (about 350 kJ/mol).
: 1.20 × 10^5/217 = **553 kJ/mol**, more than a C–C bond. UV light can break bonds. That is why dyes fade and skin burns.
? A solution of (*E*)-1,3-pentadiene (ε = 23,000 at 223.5 nm) shows A = 0.46 in a 1.00 cm cell. What is its concentration?
: 0.46/23,000 = **2.0 × 10^−5 M**.
? Two isomers {C6H10O}: X absorbs strongly at 237 nm, Y shows only a weak band near 280 nm. One is 4-methyl-3-penten-2-one, the other 4-methyl-4-penten-2-one. Which is which?
: X is the conjugated one, 4-methyl-3-penten-2-one: strong π -> π^{∗} band. Y has a {CH2} between C=C and C=O: only the weak n -> π^{∗} band of a simple ketone.
!draw CC(=O)C=C(C)C{X} // 237 nm, strong
!draw CC(=O)CC(C)=C{Y} // 280 nm, weak
? Predict λ_{max} of (a) 3-methylenecyclohexene and (b) 1-acetylcyclohexene with the Woodward–Fieser rules. | Honors
: (a) An open-chain type diene (not both in one ring): 217. Ring bonds on the diene carbons: two (+10). One C=C, the {=CH2}, is exocyclic to the ring (+5): **232 nm**. Found: about 231. (b) Enone 215, one ring bond at α (+10), one at β (+12): **237 nm**. Found: about 232.
