# Radicals that build molecules | Honors · Tin hydride, ring closure and radical clocks

## Tin hydride: replacing a halogen by H | Honors
Tributyltin hydride, {Bu3SnH}, has a weak Sn–H bond (about 78 kcal/mol). And tin makes a strong bond to halogens. These two facts give a chain that replaces C–X by C–H under neutral conditions:

!draw CCCBr{lp 3:3; flip x} + [SnBu3•] -> CC[CH2] + Br[SnBu3]{lp 0:3} | half 1:0>1:0+0:3 0:2-3>1:0+0:3 0:2-3>0:2~-0.8

!draw CC[CH2] + [H][SnBu3] -> CCC + [SnBu3•] | half 0:2>0:2+1:0 1:0-1>0:2+1:0 1:0-1>1:1~-0.6

AIBN starts it. The order of reactivity is R–I > R–Br > R–Cl, the order of bond strengths, and R–F does not react at all. Alcohols, ketones and esters in the same molecule are left alone. Compare this with {LiAlH4} or a Grignard reagent in Chapter 12, which would attack them.

## Removing an OH: the Barton–McCombie reaction | Honors
A C–O bond is far too strong for tin. So turn the alcohol into a **xanthate** first, with NaH, then {CS2}, then {CH3I}. Now tin attacks the *sulfur*, for which it has a great love, and the C–O bond breaks in the next step, because a stable C=O is born:

!draw CC(C)O ->{1. NaH, CS2 / 2. CH3I} CC(C)OC(=S)SC{A xanthate}
!draw CC(C)OC(=S)SC{lp 5:2; flip x} + [SnBu3•] -> CC(C)O[C](SC)S[SnBu3] | half 1:0>1:0+0:5 0:4-5>1:0+0:5~0.3 0:4-5>0:4~-0.8

!draw CC(C)O[C](SC)S[SnBu3] ->{β-scission} C[CH]C + O=C(SC)S[SnBu3] | half 0:4>0:3-4~0.7 0:1-3>0:3-4~-0.7 0:1-3>0:1~0.7

The alkyl radical takes an H from the next {Bu3SnH}, and the chain goes on. In total: R–OH -> R–H.

Why not simply make a cation or use an S_N2 reaction? This reaction works best on *secondary* alcohols in crowded, sugar-like molecules, where S_N2 fails and a cation would rearrange. Radicals do neither.

## Which alkene does a radical like? | Honors · Polar effects
Radicals have no charge, but they do have a taste. An alkyl radical has its single electron in an orbital of rather high energy (the **SOMO**, singly occupied molecular orbital). It interacts best with the empty π^{∗} orbital of an *electron-poor* alkene, such as {CH2=CHCN} or an unsaturated ester. It is **nucleophilic**. A Cl^{•} or {RO^{•}} radical has a low SOMO and goes for the filled π orbital of an *electron-rich* alkene. It is **electrophilic**.

<svg xmlns="http://www.w3.org/2000/svg" width="440" height="196" viewBox="0 0 440 196" role="img" aria-label="A radical meets an alkene: the high SOMO of an electron-rich radical is close to the LUMO of an electron-poor alkene; the low SOMO of an electron-poor radical is close to the HOMO of an electron-rich alkene" font-size="12.5" fill="var(--ink)"><path d="M25 78L63 78" fill="none" stroke="var(--ink)" stroke-width="2.2"/><path d="M44 86.4V66.4M44 66.4l-3.2 6M44 66.4l3.2 6" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linecap="round"/><path d="M127 50L165 50" fill="none" stroke="var(--ink)" stroke-width="2.2"/><text x="171" y="54" font-size="11.5" fill="var(--muted)">LUMO</text><path d="M127 146L165 146" fill="none" stroke="var(--ink)" stroke-width="2.2"/><path d="M141.4 154.4V134.4M141.4 134.4l-3.2 6M141.4 134.4l3.2 6" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linecap="round"/><path d="M150.6 134.4V154.4M150.6 154.4l-3.2 -6M150.6 154.4l3.2 -6" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linecap="round"/><text x="171" y="150" font-size="11.5" fill="var(--muted)">HOMO</text><path d="M64 78L126 50" fill="none" stroke="var(--move)" stroke-width="1.8" stroke-dasharray="5 3"/><text x="44" y="172" text-anchor="middle" font-size="12" font-weight="700">Alkyl radical:</text><text x="152" y="172" text-anchor="middle" font-size="12" font-weight="700">Electron-poor</text><text x="44" y="188" text-anchor="middle" font-size="12">high SOMO</text><text x="152" y="188" text-anchor="middle" font-size="12">C=C: low LUMO</text><path d="M251 110L289 110" fill="none" stroke="var(--ink)" stroke-width="2.2"/><path d="M270 118.4V98.4M270 98.4l-3.2 6M270 98.4l3.2 6" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linecap="round"/><path d="M353 24L391 24" fill="none" stroke="var(--ink)" stroke-width="2.2"/><text x="397" y="28" font-size="11.5" fill="var(--muted)">LUMO</text><path d="M353 122L391 122" fill="none" stroke="var(--ink)" stroke-width="2.2"/><path d="M367.4 130.4V110.4M367.4 110.4l-3.2 6M367.4 110.4l3.2 6" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linecap="round"/><path d="M376.6 110.4V130.4M376.6 130.4l-3.2 -6M376.6 130.4l3.2 -6" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linecap="round"/><text x="397" y="126" font-size="11.5" fill="var(--muted)">HOMO</text><path d="M290 110L352 122" fill="none" stroke="var(--move)" stroke-width="1.8" stroke-dasharray="5 3"/><text x="270" y="172" text-anchor="middle" font-size="12" font-weight="700">Cl<tspan dy="-4.3" font-size="8.9">•</tspan><tspan dy="4.3">, RO</tspan><tspan dy="-4.3" font-size="8.9">•</tspan><tspan dy="4.3">:</tspan></text><text x="378" y="172" text-anchor="middle" font-size="12" font-weight="700">Electron-rich</text><text x="270" y="188" text-anchor="middle" font-size="12">low SOMO</text><text x="378" y="188" text-anchor="middle" font-size="12">C=C: high HOMO</text></svg>
!cap The closer two orbitals are in energy, the better they interact.

So an alkyl radical can be added to acrylonitrile, before tin hydride catches it:

!draw IC1CCCCC1 + C=CC#N ->{Bu3SnH, AIBN | heat} N#CCCC1CCCCC1

This is the **Giese reaction**, a new C–C bond from a halide and an electron-poor alkene. It works because each radical in the flask is offered several partners and picks the one that fits its character: the cyclohexyl radical goes to the electron-poor alkene, and the new radical, which sits next to CN and is itself electron-poor, prefers the electron-rich hydride of tin.

## Closing rings: five beats six | Honors · Baldwin’s rules
If the radical and the double bond are in the same molecule, a ring can form. The 5-hexenyl radical has a choice:

!draw C=CCCC[CH2] ->{98% | 5-exo} [CH2]C1CCCC1 | half 0:5>0:1~0.4 0:0-1>0:1~-0.8 0:0-1>0:0~0.9

!draw C=CCCC[CH2] ->{2% | 6-endo} C1CCCC[CH]1 | half 0:5>0:0~0.4 0:0-1>0:0~-0.8 0:0-1>0:1~0.9

The *less* stable, primary radical wins. That is surprising, and it tells you that the reaction is controlled by speed, not by stability. A radical must approach the double bond at about 107°, the angle at which it meets the π^{∗} orbital. A chain of this length reaches the inner carbon at that angle easily. To reach the outer one it has to strain.

The names come from **Baldwin’s rules**: the number is the ring size, *exo* means that the breaking π bond ends up *outside* the new ring, *endo* that it ends up inside. Remember: **5-*exo* is the favorite ring closure of radicals.** Several such steps in a row can build three rings in one flask from a chain.

### Worked example: Two rings from one chain
!draw ICCCC/C=C/CCCC=C ->{Bu3SnH | AIBN} CC1CCCC1C1CCCC1
Number the chain from the carbon that carries iodine. Tin takes the iodine: radical on C1. C5 is the inner carbon of the first C=C: 5-*exo*, a ring of C1 to C5, and the radical moves to C6. From there C10 is again five atoms away: a second 5-*exo* closure, ring of C6 to C10, radical on C11. Now it is a primary radical with no double bond left. It takes an H from {Bu3SnH} and becomes the {CH3} group.

## A clock for things too fast to see | Honors · Radical clocks
The ring closure of the 5-hexenyl radical has a known rate, 2 × 10^5 per second at 25 °C. Use it as a stopwatch. Let it compete with another reaction, and the ratio of the products tells you how fast the other one is.

<svg xmlns="http://www.w3.org/2000/svg" width="430" height="172" viewBox="0 0 430 172" role="img" aria-label="A radical clock: the 5-hexenyl radical either takes a hydrogen from Bu3SnH or closes a five-membered ring; the ratio of the products tells the time" font-size="12.5" fill="var(--ink)"><g transform="translate(12.8 82) scale(0.8)"><path class="bond-0 atom-0 atom-1" d="M160.2,-9.2 L128.2,9.3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-0 atom-0 atom-1" d="M157.9,-13.2 L129,3.5" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M128.2,9.3 L96.1,-9.3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M96.1,-9.3 L64.1,9.3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-3 atom-4" d="M64.1,9.3 L32,-9.3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M32,-9.3 L0,9.2" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><circle cx="-2.1" cy="1.4" fill="var(--ink)" r="2.1"></circle></g><path d="M142 66L225.4 36.3" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="M232 34L224.8 40.6L222.2 33.4Z" fill="var(--ink)"/><path d="M142 98L225.4 127.7" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="M232 130L222.2 130.6L224.8 123.4Z" fill="var(--ink)"/><text x="180" y="32" text-anchor="middle">Bu<tspan dy="3.2" font-size="9.2">3</tspan><tspan dy="-3.2">SnH</tspan></text><text x="166" y="134" text-anchor="middle">ring closure</text><text x="166" y="150" text-anchor="middle" font-size="12" fill="var(--move)" font-weight="700">2 × 10<tspan dy="-4.3" font-size="8.9">5</tspan><tspan dy="4.3"> s</tspan><tspan dy="-4.3" font-size="8.9">−1</tspan></text><g transform="translate(238.4 32) scale(0.95)"><path class="bond-0 atom-0 atom-1" d="M121.2,-6.9 L97,7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-0 atom-0 atom-1" d="M118.9,-10.9 L97.8,1.2" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M97,7 L72.7,-7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M72.7,-7 L48.5,7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-3 atom-4" d="M48.5,7 L24.2,-7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M24.2,-7 L0,6.9" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path></g><g transform="translate(236.2 136) scale(0.9)"><path class="bond-0 atom-0 atom-1" d="M0,31.5 L32.1,13" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M32.1,13 L65.9,28.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M65.9,28.1 L90.7,0.6" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-3 atom-4" d="M90.7,0.6 L72.2,-31.5" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M72.2,-31.5 L36,-23.8" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-5 atom-1" d="M36,-23.8 L32.1,13" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><circle cx="-2.1" cy="23.7" fill="var(--ink)" r="2.1"></circle></g><path d="M318 136L349 136" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M356 136L347 139.8L347 132.2Z" fill="var(--ink)"/><g transform="translate(359.4 136) scale(0.95)"><path class="bond-0 atom-0 atom-1" d="M0,23.8 L24.3,9.8" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M24.3,9.8 L49.8,21.2" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M49.8,21.2 L68.6,0.5" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-3 atom-4" d="M68.6,0.5 L54.6,-23.8" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M54.6,-23.8 L27.2,-18" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-5 atom-1" d="M27.2,-18 L24.3,9.8" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path></g><text x="70" y="126" text-anchor="middle" font-size="12" fill="var(--muted)">5-Hexenyl</text><text x="390" y="36" text-anchor="middle" font-size="12" fill="var(--muted)">1-Hexene</text></svg>

### Worked example: How fast does a radical take H from {Bu3SnH}?
6-Bromo-1-hexene and 0.10 M {Bu3SnH} give 1-hexene and methylcyclopentane in the ratio 1 : 1. Both reactions are then equally fast:

k_H × 0.10 M = 2 × 10^5 s^−1, so **k_H = 2 × 10^6 M^−1 s^−1**.

With this number you can also *plan*. For 90% ring closure the other path must be nine times slower, so [{Bu3SnH}] must be about 0.01 M. In practice the hydride is added drop by drop.

Faster clocks exist. The cyclopropylmethyl radical opens its ring about 10^8 times per second. Chemists hide this clock in a molecule and feed it to an enzyme. If the ring in the product is open, a radical was there, even if it lived for only a billionth of a second.

!draw [CH2]C1CC1 ->{10^8 per second} C=CC[CH2] | half 0:0>0:0-1~0.7 0:1-2>0:0-1~-0.7 0:1-2>0:2~0.7

## Reaching a distant C–H bond | Honors · 1,5-Hydrogen transfer
An alkoxy radical is hungry for H, because O–H is strong. If it cannot find a partner outside, it takes an H from its own chain, through a six-membered ring. That is the fifth atom along the chain, usually written δ. An unactivated {CH3} or {CH2} group far from any functional group becomes a radical, just because it is in the right place:

!draw [O]1~[H]C(C)CCC1 -> OCCC[CH]C | half 0:0>0:0-1~0.7 0:1-2>0:0-1~-0.7 0:1-2>0:2

This is the heart of the **Barton reaction**, for which steroid chemistry was the first great use. Nature works in a similar way: enzymes place a reactive oxygen right next to one single C–H bond.

## Common confusions | Why each one is tempting
- **6-*endo*, because the secondary radical is more stable.** Ring closure is under kinetic control: 5-*exo*.
- **Using tin hydride in excess and expecting rings.** Too much hydride catches the open radical first.
- **Drawing the xanthate attacked at the C–O bond.** Tin attacks sulfur. The C–O bond breaks in the *next* step.
- **"Radicals react with everything at random."** They choose by bond strength and by polarity. That is what makes them useful.

## [copy] In your notebook
### Tin hydride (wide)
!draw CC[CH2] + [H][SnBu3] -> CCC + [SnBu3•] | half 0:2>0:2+1:0 1:0-1>0:2+1:0 1:0-1>1:1~-0.6

R–X :: Becomes R–H; I > Br > Cl; AIBN starts it
R–OH :: Xanthate first (NaH, {CS2}, {CH3I}), then {Bu3SnH}
### Ring closure (wide)
!draw C=CCCC[CH2] ->{5-exo} [CH2]C1CCCC1 | half 0:5>0:1~0.4 0:0-1>0:1~-0.8 0:0-1>0:0~0.9

Why :: Speed decides; attack at 107° reaches the inner carbon
### Character
Alkyl radicals :: Nucleophilic, like electron-poor alkenes
Cl^{•}, {RO^{•}} :: Electrophilic, like electron-rich ones

## [practice] Check yourself | Try first, then open the answer
? Give the product of 1-bromo-4-chlorobutane with one equivalent of {Bu3SnH} and AIBN.
: C–Br is weaker than C–Cl, so only bromine is replaced: **1-chlorobutane**.
? How would you turn cyclohexanol into cyclohexane without going through an alkene?
: 
!draw OC1CCCCC1 ->{1. NaH, CS2 / 2. CH3I} CSC(=S)OC1CCCCC1 ->{Bu3SnH | AIBN, heat} C1CCCCC1
? 7-Bromo-1-heptene and {Bu3SnH}: which ring forms fastest, and what is this ring closure called?
: The radical sits on C7. Attack on C2 gives a six-membered ring with the new radical outside: **6-*exo***, methylcyclohexane. It is some forty times slower than 5-*exo*, so more uncyclized 1-heptene is formed as well.
? 6-Bromo-1-hexene is reduced with 0.50 M {Bu3SnH}. Estimate the ratio of 1-hexene to methylcyclopentane.
: k_H[SnH] = 2 × 10^6 × 0.50 = 1 × 10^6 s^−1, against 2 × 10^5. Ratio **5 : 1** in favor of 1-hexene.
? In the Giese reaction the product radical {RCH2CH^{•}CN} could add to another acrylonitrile and start a polymer. Why does it take an H from {Bu3SnH} instead?
: The CN group makes this radical electron-poor. It prefers the electron-rich Sn–H bond to another electron-poor alkene. The hydride also gives its H very fast. A small excess of hydride over free alkene helps as well.
