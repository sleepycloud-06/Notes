# Friedel–Crafts: carbon on the ring | Solomons 15.6–15.7 · Alkylation is easy to write and hard to control

## Alkylation | Solomons 15.6A
{AlCl3} pulls the halide away from an alkyl halide. The carbocation (or, for primary halides, the complex on the way to it) is the electrophile:
!draw CC(C)Cl{lp 3:3} + Cl[Al](Cl)Cl -> C[CH+]C + Cl[Al-](Cl)(Cl)Cl | 0:1-3>0:3 0:3>1:1
!draw C1=CC=CC=C1 + C[CH+]C -> [H]C1([CH+]C=CC=C1)C(C)C ->{− H^+} CC(C)C1=CC=CC=C1 | 0:2-3>1:1 2:0-1>2:1-2
Anything that gives a carbocation will do: an **alkene and acid**, or an **alcohol and acid**.

## Four problems | Solomons 15.6C
1. **Rearrangement.** Cations rearrange. 1-Chlorobutane gives mostly *sec*-butylbenzene, neopentyl chloride gives no neopentylbenzene at all.
2. **Too much.** The alkyl group *activates* the ring. The product reacts faster than benzene, and you get di- and trialkylbenzenes. (A large excess of benzene helps.)
3. **No reaction with a poor ring.** Nitrobenzene and other rings with a strong acceptor do not react. Neither do anilines: the N binds to {AlCl3} and becomes an acceptor itself.
4. **No aryl or vinyl halides.** Their cations do not form.

!draw c1ccccc1 + CC(C)(C)CCl ->{AlCl3} CCC(C)(C)c1ccccc1{Rearranged}

## Acylation solves the first two | Solomons 15.6B
An acyl chloride (or an anhydride) and {AlCl3} give an **acylium ion**. It has a full octet in one of its forms, and it does *not* rearrange:
!draw CC(=O)Cl + Cl[Al](Cl)Cl ->{} C[C+]=O <-> CC#[O+]{all octets full}
!draw C1=CC=CC=C1 + C[C+]=O -> [H]C1([CH+]C=CC=C1)C(C)=O ->{− H^+} CC(=O)C1=CC=CC=C1 | 0:2-3>1:1 2:0-1>2:1-2

- The product is a **ketone**. Its C=O pulls electrons out of the ring, so a second acylation does not happen. *It stops at one.*
- Use **at least one equivalent** of {AlCl3}. The ketone binds it, and it is set free only by water at the end.
- Problem 3 stays: no acylation of rings with strong acceptors or free {NH2}.

## From ketone to alkyl chain | Solomons 15.7
Now remove the oxygen, and you have a straight chain that alkylation could never give:

!copy
| Method | Reagents | Conditions |
|---|---|---|
| **Clemmensen** | Zn(Hg), HCl, heat | Acidic |
| **Wolff–Kishner** | {NH2NH2}, KOH, heat | Basic |
| (Hydrogenolysis) | {H2}, Pd/C | Only for C=O next to a ring |

!draw c1ccccc1 ->{CH3CH2COCl | AlCl3} CCC(=O)c1ccccc1 ->{Zn(Hg), HCl | heat} CCCc1ccccc1

Choose by what else is in the molecule: acid-sensitive groups, use Wolff–Kishner. Base-sensitive groups, use Clemmensen.

### Worked example: Butylbenzene, not *sec*-butylbenzene
Direct alkylation with 1-chlorobutane gives a mixture, mainly the rearranged product. So: butanoyl chloride, {AlCl3}, then Clemmensen. Count the carbons: the C=O carbon becomes the {CH2} next to the ring.

## Building a second ring | Solomons 15.7
A **cyclic anhydride** leaves an acid at the end of the chain. The acid can bite back:
!draw c1ccccc1 ->{succinic anhydride | AlCl3} O=C(O)CCC(=O)c1ccccc1
!draw O=C(O)CCC(=O)c1ccccc1 ->{Zn(Hg), HCl} O=C(O)CCCc1ccccc1
!draw O=C(O)CCCc1ccccc1 ->{1. SOCl2 / 2. AlCl3} O=C1CCCc2ccccc12{Alpha-tetralone}
Rings of five and six close easily. From here the way to naphthalenes and to steroids is open.

## The mechanism of the Wolff–Kishner reduction | Honors
The ketone first becomes a *hydrazone*, C=N–{NH2} (Chapter 16). Then base takes an H from N, and a proton goes to carbon. After the second loss of {H+} the molecule throws out {N2}, the best leaving group there is, and the carbanion takes a proton:
<svg xmlns="http://www.w3.org/2000/svg" width="396" height="104" viewBox="-6 -56.1 395.2 103.1" role="img" aria-label="NN=C(R)R′ -&gt; (HO−, H2O) N=NC(R)R′ -&gt; (HO−) [N-]=NC(R)R′"><path class="bond-0 atom-0 atom-1" d="M53.2,27 L53.2,15" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M46.3,3 L29,-7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M44,7 L29.8,-1.2" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M29,-7 L11.7,3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-2 atom-4" d="M29,-7 L29.1,-27" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-0" fill="var(--ink)" font-size="14" x="53.2" dx="-4.8" y="40">NH<tspan baseline-shift="sub" font-size="72%">2</tspan></text><text class="atom-1" fill="var(--ink)" font-size="14" x="53.3" dx="-4.8" y="12">N</text><text class="atom-3" fill="var(--ink)" font-size="14" x="4.8" dx="-4.8" y="11.9">R</text><text class="atom-4" fill="var(--ink)" font-size="14" x="29.1" dx="-8.7" y="-30">R′</text><path class="bond-4 atom-5 atom-6" d="M224.4,-27 L224.4,-15" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-5 atom-6" d="M219.8,-27 L219.8,-15" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-6 atom-7" d="M217.5,-3 L200.2,7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-6 atom-7 atom-8" d="M200.2,7 L182.8,-3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-7 atom-7 atom-9" d="M200.2,7 L200.2,27" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-5" fill="var(--ink)" font-size="14" x="224.3" dx="-4.8" y="-30">NH</text><text class="atom-6" fill="var(--ink)" font-size="14" x="224.4" dx="-4.8" y="-2">N</text><text class="atom-8" fill="var(--ink)" font-size="14" x="175.9" dx="-4.8" y="-1.9">R</text><text class="atom-9" fill="var(--ink)" font-size="14" x="200.2" dx="-8.7" y="40">R′</text><path class="bond-8 atom-10 atom-11" d="M368.1,-27 L368.1,-15" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-8 atom-10 atom-11" d="M363.5,-27 L363.5,-15" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-9 atom-11 atom-12" d="M361.2,-3 L343.9,7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-10 atom-12 atom-13" d="M343.9,7 L326.6,-3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-11 atom-12 atom-14" d="M343.9,7 L344,27" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-10" fill="var(--ink)" font-size="14" x="368.1" dx="-4.8" y="-30">N</text><text class="atom-11" fill="var(--ink)" font-size="14" x="368.2" dx="-4.8" y="-2">N</text><text class="atom-13" fill="var(--ink)" font-size="14" x="319.7" dx="-4.8" y="-1.9">R</text><text class="atom-14" fill="var(--ink)" font-size="14" x="344" dx="-8.7" y="40">R′</text><line stroke="var(--ink)" stroke-width="1.25" x1="87.8" y1="0" x2="153.1" y2="0"></line><path d="M157.1,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="122.5" y="-6">HO<tspan baseline-shift="super" font-size="72%">−</tspan>, H<tspan baseline-shift="sub" font-size="72%">2</tspan>O</text><line stroke="var(--ink)" stroke-width="1.25" x1="252.9" y1="0" x2="296.9" y2="0"></line><path d="M300.9,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="276.9" y="-6">HO<tspan baseline-shift="super" font-size="72%">−</tspan></text><circle cx="378.2" cy="-45.1" fill="var(--surface)" r="4.9" stroke="var(--ink)" stroke-width="0.85"></circle><line stroke="var(--ink)" stroke-width="1.05" x1="375.3" y1="-45.1" x2="381.1" y2="-45.1"></line></svg>

<svg xmlns="http://www.w3.org/2000/svg" width="374" height="104" viewBox="-6 -56.1 373.9 103.1" role="img" aria-label="[N-]=NC(R)R′ -&gt; (− N2) [CH-](R)R′ -&gt; (H2O) RCR′"><path class="bond-0 atom-0 atom-1" d="M53.2,-27 L53.2,-15" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-0 atom-0 atom-1" d="M48.6,-27 L48.6,-15" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M46.3,-3 L29,7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M29,7 L11.7,-3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-2 atom-4" d="M29,7 L29.1,27" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-0" fill="var(--ink)" font-size="14" x="53.2" dx="-4.8" y="-30">N</text><text class="atom-1" fill="var(--ink)" font-size="14" x="53.3" dx="-4.8" y="-2">N</text><text class="atom-3" fill="var(--ink)" font-size="14" x="4.8" dx="-4.8" y="-1.9">R</text><text class="atom-4" fill="var(--ink)" font-size="14" x="29.1" dx="-8.7" y="40">R′</text><path class="bond-4 atom-5 atom-6" d="M177,-10 L159.7,0" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-5 atom-7" d="M177,-10 L190.4,-2.3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-6" fill="var(--ink)" font-size="14" x="152.8" dx="-4.8" y="9">R</text><text class="atom-7" fill="var(--ink)" font-size="14" x="201.3" dx="-8.7" y="9">R′</text><path class="bond-6 atom-8 atom-9" d="M350.2,0 L332.9,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-7 atom-9 atom-10" d="M332.9,-10 L319.5,-2.3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-8" fill="var(--ink)" font-size="14" x="357.1" dx="-4.8" y="9">R</text><text class="atom-10" fill="var(--ink)" font-size="14" x="308.6" dx="-8.7" y="9">R′</text><line stroke="var(--ink)" stroke-width="1.25" x1="86" y1="0" x2="130" y2="0"></line><path d="M134,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="110" y="-6">− N<tspan baseline-shift="sub" font-size="72%">2</tspan></text><line stroke="var(--ink)" stroke-width="1.25" x1="238" y1="0" x2="282" y2="0"></line><path d="M286,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="262" y="-6">H<tspan baseline-shift="sub" font-size="72%">2</tspan>O</text><circle cx="63.3" cy="-45.1" fill="var(--surface)" r="4.9" stroke="var(--ink)" stroke-width="0.85"></circle><line stroke="var(--ink)" stroke-width="1.05" x1="60.4" y1="-45.1" x2="66.2" y2="-45.1"></line><circle cx="185.4" cy="-18.3" fill="var(--surface)" r="4.9" stroke="var(--ink)" stroke-width="0.85"></circle><line stroke="var(--ink)" stroke-width="1.05" x1="182.5" y1="-18.3" x2="188.3" y2="-18.3"></line></svg>

Why does a carbanion form under such mild pressure? {N2} pays for it.

## Common confusions | Why each one is tempting
- **Straight chains by alkylation.** They rearrange. Acylate and reduce.
- **Catalytic {AlCl3} for acylation.** One equivalent or more.
- **Friedel–Crafts on nitrobenzene.** It is even used as a *solvent* for these reactions, because it does not react.
- **The C=O carbon as a new carbon in addition to the chain.** It is C1 of the chain.
- **Chlorobenzene as the "RCl".** It is the ring that reacts, not the source of a cation.

## [copy] In your notebook
### Acylation (wide)
!draw CC(=O)Cl ->{AlCl3} C[C+]=O <-> CC#[O+]
!draw c1ccccc1 ->{CH3CH2COCl | AlCl3} CCC(=O)c1ccccc1 ->{Zn(Hg), HCl} CCCc1ccccc1
Alkylation :: Rearranges, goes too far
Acylation :: No rearrangement, stops at one
No reaction :: With {NO2}, C=O, CN, {SO3H}, {NH2} on the ring; ArX, vinyl-X as reagent
C=O to {CH2} :: Zn(Hg), HCl or {NH2NH2}, KOH, heat

## [practice] Check yourself | Try first, then open the answer
? Give the main product of benzene with (a) 2-chloro-2-methylpropane, {AlCl3} (b) 1-chloropropane, {AlCl3} (c) cyclohexene, {H2SO4} (d) benzoyl chloride, {AlCl3}.
: The products:
!draw CC(C)(C)c1ccccc1 // (a)
!draw CC(C)c1ccccc1 // (b) Mainly
!draw c1ccc(C2CCCCC2)cc1 // (c)
!draw O=C(c1ccccc1)c1ccccc1 // (d)
? Write the mechanism for benzene, propene and {H3PO4}. Why is the product isopropylbenzene?
: {H^+} adds to the {CH2} end of propene (Markovnikov) and gives the secondary cation. The ring attacks this cation. (This reaction makes cumene, millions of tons a year.)
!draw CC=C ->{H^+} C[CH+]C
!draw C1=CC=CC=C1 + C[CH+]C -> [H]C1([CH+]C=CC=C1)C(C)C ->{− H^+} CC(C)C1=CC=CC=C1 | 0:2-3>1:1 2:0-1>2:1-2
? How do you make isobutylbenzene, {(CH3)2CHCH2C6H5}, from benzene?
: Isobutyl chloride would rearrange to the *tert*-butyl cation. So: 2-methylpropanoyl chloride, {AlCl3}, then Zn(Hg), HCl.
!draw c1ccccc1 ->{(CH3)2CHCOCl | AlCl3} CC(C)C(=O)c1ccccc1 ->{Zn(Hg), HCl | heat} CC(C)Cc1ccccc1
? 3-Phenylpropanoyl chloride and {AlCl3} give a compound {C9H8O} without any other reagent. What is it?
: An intramolecular acylation. The ring closes to a five-membered ketone, 1-indanone.
!draw O=C(Cl)CCc1ccccc1 ->{AlCl3} O=C1CCc2ccccc12
