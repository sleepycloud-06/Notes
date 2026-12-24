# The chain reaction | Solomons 10.3–10.4 · Methane meets chlorine

## Three observations and one idea | Solomons 10.4
Mix methane and chlorine in the dark at room temperature, and nothing happens. Switch on a lamp, and the mixture reacts, sometimes with a bang:

!draw C{CH_4: methane; all} + ClCl ->{light or heat} CCl + [H]Cl

Three facts ask for an explanation. It needs light or heat. It needs only *very little* light: one photon can lead to thousands of product molecules. And a trace of oxygen delays the start.

The idea that explains them all is a **chain**. Light makes a few radicals. Each of them starts a cycle that makes a product *and* a new radical, which starts the cycle again. It is like a rumor: one person begins, and it spreads by itself.

## The mechanism in three phases | Solomons 10.4
**Initiation:** radicals are born. The weakest bond breaks, and that is Cl–Cl (243), not C–H (440).

!draw ClCl{lp 0:3,1:3} ->{light} [Cl]{lp 0:3} + [Cl]{lp 0:3} | half 0:0-1>0:0~-0.6 0:0-1>0:1

**Propagation:** two steps that feed each other. The chlorine atom takes a hydrogen. The methyl radical takes a chlorine atom from {Cl2} and sets the other one free.

!draw C[H]{show 0} + [Cl]{lp 0:3} -> [CH3] + [H]Cl{lp 1:3} | half 0:0-1>0:0~-0.6 0:0-1>0:1+1:0 1:0>0:1+1:0

!draw [CH3] + ClCl{lp 0:3,1:3} -> CCl{lp 1:3} + [Cl]{lp 0:3} | half 0:0>0:0+1:0 1:0-1>0:0+1:0 1:0-1>1:1~-0.6

**Termination:** two radicals meet, and a chain ends. Any two will do:

!draw [CH3] + [CH3] -> CC | half 0:0>0:0+1:0 1:0>0:0+1:0

<svg xmlns="http://www.w3.org/2000/svg" width="420" height="196" viewBox="0 0 420 196" role="img" aria-label="The chain: a chlorine atom takes a hydrogen from methane and gives a methyl radical; the methyl radical takes a chlorine from Cl2 and gives the chlorine atom back" font-size="13" fill="var(--ink)"><path d="M137.2 76.8A77.5 62 0 0 1 282.8 76.8" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><path d="M282.8 76.8L274.7 69.5L282.7 65.9Z" fill="var(--move)"/><path d="M282.8 119.2A77.5 62 0 0 1 137.2 119.2" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><path d="M137.2 119.2L145.3 126.5L137.3 130.1Z" fill="var(--move)"/><text x="122" y="103" text-anchor="middle" font-size="16" font-weight="700">Cl<tspan dy="-5.8" font-size="11.8">•</tspan></text><text x="300" y="103" text-anchor="middle" font-size="16" font-weight="700"><tspan dy="-5.8" font-size="11.8">•</tspan><tspan dy="5.8">CH</tspan><tspan dy="4.2" font-size="11.8">3</tspan></text><text x="148" y="20" text-anchor="end">CH<tspan dy="3.4" font-size="9.6">4</tspan><tspan dy="-3.4"> in</tspan></text><path d="M152 18L179.5 31.8" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M184 34L176 34.3L179.4 27.5Z" fill="var(--ink)"/><path d="M236 34L263.5 20.2" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M268 18L263.4 24.5L260 17.7Z" fill="var(--ink)"/><text x="272" y="20">HCl out</text><text x="272" y="186">Cl<tspan dy="3.4" font-size="9.6">2</tspan><tspan dy="-3.4"> in</tspan></text><path d="M268 180L240.4 165.3" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M236 163L244 162.9L240.4 169.6Z" fill="var(--ink)"/><path d="M184 163L156.4 177.7" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M152 180L156.4 173.4L160 180.1Z" fill="var(--ink)"/><text x="148" y="186" text-anchor="end">CH<tspan dy="3.4" font-size="9.6">3</tspan><tspan dy="-3.4">Cl out</tspan></text><text x="210" y="94" text-anchor="middle" font-size="11.5" fill="var(--muted)">Step 2 above</text><text x="210" y="110" text-anchor="middle" font-size="11.5" fill="var(--muted)">Step 3 below</text></svg>
!cap Add the two propagation steps, and the radicals cancel. What remains is the overall equation.

This gives you a test for every chain mechanism you write: **the sum of the propagation steps must be the overall reaction.** If a radical is left over, something is missing.

Why is {CH3Cl} not made by {CH3^{•} + Cl^{•}}? That would be a termination. There are perhaps a hundred million times more {Cl2} molecules than chlorine atoms, so the methyl radical meets {Cl2} first, practically every time.

## The energy of each step | Solomons 10.4
Use the table of the last section:

- Step 2: {CH4 + Cl^{•}}: 440 − 432 = **+8** kJ/mol
- Step 3: {CH3^{•} + Cl2}: 243 − 352 = **−109** kJ/mol
- Sum: **−101** kJ/mol

<svg xmlns="http://www.w3.org/2000/svg" width="430" height="206" viewBox="0 0 430 206" role="img" aria-label="Energy profile of the two chain steps with methane and chlorine: a hill of 16, a radical at 8, a second small hill, products at minus 101 kilojoules per mole" font-size="12.5" fill="var(--ink)"><path d="M22 176L22 19" fill="none" stroke="var(--ink)" stroke-width="1.3"/><path d="M22 14L25.8 21L18.2 21Z" fill="var(--ink)"/><text x="14" y="100" text-anchor="middle" font-size="12"></text><path d="M52 44H66C100.2 44 107.8 29.6 142 29.6C173.5 29.6 180.5 36.8 212 36.8C241.7 36.8 248.3 33.2 278 33.2C317.6 33.2 326.4 148.6 366 148.6H380" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><text x="66" y="62" text-anchor="middle">CH<tspan dy="3.2" font-size="9.2">4</tspan><tspan dy="-3.2"> + Cl</tspan><tspan dy="-4.5" font-size="9.2">•</tspan></text><text x="142" y="20.6" text-anchor="middle" fill="var(--move)" font-weight="700">+16</text><text x="212" y="54.8" text-anchor="middle"><tspan dy="-4.5" font-size="9.2">•</tspan><tspan dy="4.5">CH</tspan><tspan dy="3.2" font-size="9.2">3</tspan><tspan dy="-3.2"> + HCl</tspan></text><text x="212" y="69.8" text-anchor="middle" font-size="12" fill="var(--muted)">(+8)</text><text x="278" y="24.2" text-anchor="middle" font-size="12" fill="var(--muted)">Small</text><text x="352" y="166.6" text-anchor="middle">CH<tspan dy="3.2" font-size="9.2">3</tspan><tspan dy="-3.2">Cl + Cl</tspan><tspan dy="-4.5" font-size="9.2">•</tspan></text><text x="352" y="181.6" text-anchor="middle" font-size="12" fill="var(--muted)">(−101)</text><text x="30" y="24" font-size="11.5" fill="var(--muted)">kJ/mol</text></svg>
!cap The first propagation step has the higher hill, so it decides the rate. The breaking of {Cl2} (243) does not appear here: it happens once per chain, not once per product.

Now the four halogens side by side. The decisive number is step 2, the taking of the hydrogen:

!copy
| Halogen | Step 2 (kJ/mol) | Step 3 | Sum | In practice |
|---|---|---|---|---|
| {F2} | −130 | −302 | −432 | Explodes |
| {Cl2} | +8 | −109 | −101 | Fast |
| {Br2} | +74 | −100 | −26 | Slow, needs heat |
| {I2} | +142 | −89 | +53 | Does not react |

A step that is 142 kJ/mol uphill has a hill at least that high. So iodine does not work, and the sum is uphill as well.

## Too much of a good thing | Solomons 10.3A
The product {CH3Cl} still has three C–H bonds, and chlorine attacks these too. With equal amounts you get a mixture of {CH3Cl}, {CH2Cl2}, {CHCl3} and {CCl4}. The remedy is simple statistics: use a *large excess of the alkane*. Then a chlorine atom almost always meets an unchlorinated molecule. The alkane that is left over is distilled off and used again.

## What stops a chain | Honors
A substance that catches radicals and gives nothing reactive back is an **inhibitor**. One molecule of it can prevent thousands of product molecules. Oxygen does it: {O2} is itself a double radical and grabs {R^{•}} to give {ROO^{•}}, which is lazy. As soon as the oxygen is used up, the reaction starts. That explains the delay. Phenols with bulky groups, such as BHT, do the same job in food and plastics (section 9).

This is also how you *prove* a radical chain. Add a little inhibitor. If the reaction stops, it was a chain of radicals. The number of product molecules per photon, the **quantum yield**, is a second proof. If it is much larger than 1, there must be a chain.

## How the rate depends on light | Honors · Steady state
Radicals are made in the initiation (rate r_i) and destroyed in pairs in the termination (rate 2k_t [{R^{•}}]^2). Shortly after the start both are equal, and the number of radicals stays constant. This is the **steady state**:

!eq r_i = 2 k_t [{R^{•}}]^2, so [{R^{•}}] = (r_i ÷ 2k_t)^{1/2}

The product is made at a rate proportional to [{R^{•}}]. So it grows with the *square root* of the light. Four lamps give twice the rate, not four times. A rate law with an exponent of one half is the signature of a radical chain with pairwise termination.

## Common confusions | Why each one is tempting
- **Counting the initiation in Δ*H*°.** The initiator is needed once. The overall energy comes from the two propagation steps.
- **"Termination makes the product."** It makes a trace of it. The propagation makes thousands of times more.
- **Writing H^{•} in a step.** Cl^{•} does not knock off a hydrogen atom. It takes it along as HCl.
- **Stopping after one turn.** The last product of step 3 must be the first reactant of step 2.

## [copy] In your notebook
### Radical chain (wide)
!draw ClCl{lp 0:3,1:3} ->{light} [Cl]{lp 0:3} + [Cl]{lp 0:3} | half 0:0-1>0:0~-0.6 0:0-1>0:1

!draw C[H]{show 0} + [Cl]{lp 0:3} -> [CH3] + [H]Cl{lp 1:3} | half 0:0-1>0:0~-0.6 0:0-1>0:1+1:0 1:0>0:1+1:0

!draw [CH3] + ClCl{lp 0:3,1:3} -> CCl{lp 1:3} + [Cl]{lp 0:3} | half 0:0>0:0+1:0 1:0-1>0:0+1:0 1:0-1>1:1~-0.6

Test :: The propagation steps add up to the overall equation
Termination :: Any two radicals, rare
Slow step :: Taking the H
### Which halogen?
{F2} :: Explodes; {Cl2} fast; {Br2} slow and choosy; {I2} nothing
One product only :: Large excess of the alkane

## [practice] Check yourself | Try first, then open the answer
? Write the two propagation steps for the bromination of cyclohexane and show that they add up.
: 
!draw C1CCCCC1[H]{flip x} + [Br]{lp 0:3} -> C1CCCC[CH]1 + [H]Br{lp 1:3} | half 0:5-6>0:5~-0.6 0:5-6>0:6+1:0 1:0>0:6+1:0

!draw C1CCCC[CH]1{rot 60} + BrBr{lp 0:3,1:3} -> C1CCCCC1Br + [Br]{lp 0:3} | half 0:5>0:5+1:0 1:0-1>0:5+1:0 1:0-1>1:1~-0.6

Sum: {C6H12 + Br2} -> {C6H11Br + HBr}. The cyclohexyl radical and Br^{•} cancel.
? Which step would have to happen if methane and iodine reacted, and why does it not?
: I^{•} would have to take an H: 440 − 298 = +142 kJ/mol. The hill is at least 142 high (34 kcal/mol). At moderate temperature hardly any collision has that much energy, and the radical finds another iodine atom first.
? In the chlorination of methane a trace of ethane is found. Where does it come from, and what does it prove?
: From the termination {CH3^{•} + CH3^{•}}. It proves that **methyl radicals** are present.
? How many products of *mono*chlorination can (a) neopentane (b) cyclopentane (c) 2,2,4-trimethylpentane give? Which of the three is a good way to make one alkyl chloride?
: (a) One. (b) One. (c) Four: the nine H of the *tert*-butyl group, the {CH2}, the CH and the two {CH3} at the end. Only (a) and (b) give a single product (with an excess of alkane).
? The quantum yield of a photochemical bromination is 0.8. Is it a chain reaction? | Honors
: No. Each photon gives less than one product. In a chain one photon would give many. Here either there is no chain or it ends after the first turn.
