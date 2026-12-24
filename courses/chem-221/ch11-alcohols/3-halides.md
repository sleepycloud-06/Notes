# From alcohol to halide | Solomons 11.7–11.9 · HX, {PBr3} and {SOCl2}

## With HX: the old way | Solomons 11.7–11.8
Strong acids HX turn alcohols into halides. The OH takes a proton, and water leaves. How it leaves depends on the carbon, exactly as in Chem 220:

**Tertiary, secondary, benzylic, allylic: S_N1.** Water leaves first, a cation is left, and the halide adds.

!draw CC(C)(C)[OH2+]{lp 4:1} ->{slow} C[C+](C)C + O{lp 0:2} | 0:1-4>0:4
!draw C[C+](C)C + [Cl-]{lp 0:4} ->{fast} CC(C)(C)Cl{lp 4:3} | 1:0>0:1

**Primary: S_N2.** A primary cation is too unstable, so the halide pushes water out from behind.

!draw [Br-]{lp 0:4} + CCC[OH2+]{lp 3:1} -> BrCCC{lp 0:3} + O{lp 0:2} | 0:0>1:2 1:2-3>1:3

- **Order of the alcohols:** 3° > 2° > 1°. Tertiary alcohols react with cold concentrated HCl within minutes.
- **Order of the acids:** HI > HBr > HCl. HCl is the slowest, because {Cl−} is the weakest nucleophile of the three. For primary and secondary alcohols it needs {ZnCl2}, a Lewis acid that holds the oxygen and makes it a better leaving group.
- **The weak point:** where there is a cation, there are rearrangements and racemization.

### Worked example: The wrong product
3-Methyl-2-butanol and HBr give no 2-bromo-3-methylbutane at all:

!draw CC(C)C(C)[OH2+] ->{− H2O} CC(C)[CH+]C{2°}
!draw CC(C)[CH+]C ->{1,2-H shift} C[C+](C)CC{3°} ->{Br^−} CC(C)(Br)CC

If you want the bromine where the OH was, you must avoid the cation. That is what the next two reagents are for.

## With {PBr3}: bromides without surprises | Solomons 11.9
Phosphorus tribromide turns primary and secondary alcohols into bromides, below 0 °C, without rearrangement:

!draw CCC(C)O{lp 4:2} + BrP(Br)Br{lp 1:1} -> CCC(C)[OH+]P(Br)Br + [Br-]{lp 0:4} | 0:4>1:1 1:0-1>1:0
!draw [Br-]{lp 0:4} + CCC(C)[OH+]P(Br)Br -> CCC(C)Br + OP(Br)Br | 0:0>1:2 1:2-4>1:4

First the oxygen attacks phosphorus and expels bromide. Now the oxygen carries a positive charge and a phosphorus: it has become an excellent leaving group. Then the same bromide comes back and attacks carbon *from behind*. The {HOPBr2} that leaves still has two bromines and does the same again, twice. So one {PBr3} serves three alcohols.

**Stereochemistry:** S_N2, so **inversion**.

## With {SOCl2}: chlorides, and the rest is gas | Solomons 11.9
Thionyl chloride does the same for chlorides. A base such as pyridine is added:

!draw CCC(C)O + O=S(Cl)Cl ->{pyridine} CCC(C)OS(=O)Cl{A chlorosulfite} + [Cl-]
!draw [Cl-]{lp 0:4} + CCC(C)OS(=O)Cl -> CCC(C)Cl + O=S=O + [Cl-] | 0:0>1:2 1:2-4>1:4-5 1:5-7>1:7

The by-products are {SO2} and HCl (which pyridine catches). The gas escapes, so the reaction cannot go back, and the product is easy to clean. With pyridine the carbon is attacked from behind: **inversion**.

!copy
| Alcohol | Best way to R–Br | Best way to R–Cl |
|---|---|---|
| Tertiary | HBr | HCl |
| Secondary | {PBr3} | {SOCl2}, pyridine |
| Primary | {PBr3} | {SOCl2}, pyridine |

{PBr3} and {SOCl2} do not work with tertiary alcohols: S_N2 at a tertiary carbon is impossible.

## {SOCl2} without a base: retention | Honors · Solomons problem 11.60
Leave out the pyridine, and the same reaction in diethyl ether or dioxane often gives the chloride with the *same* configuration as the alcohol. How can that be?

Without a base there is no free chloride in the mixture, because HCl is a gas and escapes. The chlorosulfite is alone. Its C–O bond stretches, and a tight pair of ions forms: a carbocation with {ClSO2−} still sitting on the side where the oxygen was. The chlorine comes from this same side:

<svg xmlns="http://www.w3.org/2000/svg" width="418" height="69" viewBox="-6 -33 417.9 68.5" role="img" aria-label="C[C@H](Ph)OS(=O)Cl -&gt; (slow) C[CH+]Ph (ion pair, front side) + [O-]S(=O)Cl"><path class="bond-0 atom-1 atom-0" d="M79.6,7 L102.3,23.8 L105.5,18.3 Z" style="fill:none;stroke:var(--ink);stroke-width:1.5px;fill:var(--ink);stroke-width:.6px;"></path><path class="bond-1 atom-1 atom-2" d="M79.6,7 L79.7,-13" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-1 atom-3" d="M79.6,7 L62.3,17" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-3 atom-4" d="M48.4,17 L38.1,11" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M33.4,-1 L33.5,-13" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M28.8,-1 L28.9,-13" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-4 atom-6" d="M24.2,11 L15.9,15.8" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-2" fill="var(--ink)" font-size="14" x="79.7" dx="-8.7" y="-16">Ph</text><text class="atom-3" fill="var(--ink)" font-size="14" x="55.4" dx="-4.8" y="26">O</text><text class="atom-4" fill="var(--ink)" font-size="14" x="31.1" dx="-4.8" y="12">S</text><text class="atom-5" fill="var(--ink)" font-size="14" x="31.2" dx="-4.8" y="-16">O</text><text class="atom-6" fill="var(--ink)" font-size="14" x="6.9" dx="-6.9" y="26">Cl</text><path class="bond-6 atom-7 atom-8" d="M265.4,4 L241.2,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-7 atom-8 atom-9" d="M241.2,-10 L227.8,-2.3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-9" fill="var(--ink)" font-size="14" x="216.9" dx="-8.7" y="9">Ph</text><path class="bond-8 atom-10 atom-11" d="M374.8,13 L374.8,1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-9 atom-11 atom-12" d="M369,-12.9 L358.6,-18.9" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-9 atom-11 atom-12" d="M366.7,-9 L356.3,-14.9" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-10 atom-11 atom-13" d="M381.7,-11 L390,-15.8" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-10" fill="var(--ink)" font-size="14" x="374.8" dx="-4.8" y="26">O</text><text class="atom-11" fill="var(--ink)" font-size="14" x="374.8" dx="-4.8" y="-2">S</text><text class="atom-12" fill="var(--ink)" font-size="14" x="350.5" dx="-4.8" y="-15.9">O</text><text class="atom-13" fill="var(--ink)" font-size="14" x="399" dx="-6.9" y="-16">Cl</text><line stroke="var(--ink)" stroke-width="1.25" x1="117.9" y1="0" x2="161.9" y2="0"></line><path d="M165.9,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="141.9" y="-6">slow</text><text fill="var(--ink)" font-size="18.9" text-anchor="middle" x="326.8" y="6.5">+</text><circle cx="249.5" cy="-18.3" fill="var(--surface)" r="4.9" stroke="var(--ink)" stroke-width="0.85"></circle><line stroke="var(--ink)" stroke-width="1.05" x1="246.6" y1="-18.3" x2="252.4" y2="-18.3"></line><line stroke="var(--ink)" stroke-width="1.05" x1="249.5" y1="-21.2" x2="249.5" y2="-15.4"></line><text fill="var(--muted)" font-size="11.5" text-anchor="middle" x="236.8" y="26">Ion pair, front side</text><circle cx="386.8" cy="17.8" fill="var(--surface)" r="4.9" stroke="var(--ink)" stroke-width="0.85"></circle><line stroke="var(--ink)" stroke-width="1.05" x1="383.9" y1="17.8" x2="389.7" y2="17.8"></line></svg>

<svg xmlns="http://www.w3.org/2000/svg" width="436" height="86" viewBox="-6 -33 435.8 85.5" role="img" aria-label="C[CH+]Ph + [O-]S(=O)Cl -&gt; C[C@H](Ph)Cl (retention) + O=S=O"><path class="bond-0 atom-0 atom-1" d="M57.2,4 L32.9,-10" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M32.9,-10 L19.5,-2.3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-2" fill="var(--ink)" font-size="14" x="8.7" dx="-8.7" y="9">Ph</text><path class="bond-2 atom-3 atom-4" d="M138.3,13 L138.2,1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-4 atom-5" d="M132.4,-12.9 L122,-18.9" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-4 atom-5" d="M130.1,-9 L119.7,-14.9" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-6" d="M145.1,-11 L153.4,-15.8" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-3" fill="var(--ink)" font-size="14" x="138.3" dx="-4.8" y="26">O</text><text class="atom-4" fill="var(--ink)" font-size="14" x="138.2" dx="-4.8" y="-2">S</text><text class="atom-5" fill="var(--ink)" font-size="14" x="113.9" dx="-4.8" y="-15.9">O</text><text class="atom-6" fill="var(--ink)" font-size="14" x="162.4" dx="-6.9" y="-16">Cl</text><path class="bond-5 atom-8 atom-7" d="M283,8 L283.8,9.4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;stroke-width:1px;"></path><path class="bond-5 atom-8 atom-7" d="M279.8,9.4 L280.9,11.4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;stroke-width:1px;"></path><path class="bond-5 atom-8 atom-7" d="M276.5,10.9 L278,13.5" style="fill:none;stroke:var(--ink);stroke-width:1.5px;stroke-width:1px;"></path><path class="bond-5 atom-8 atom-7" d="M273.3,12.3 L275.2,15.6" style="fill:none;stroke:var(--ink);stroke-width:1.5px;stroke-width:1px;"></path><path class="bond-5 atom-8 atom-7" d="M270.1,13.7 L272.3,17.6" style="fill:none;stroke:var(--ink);stroke-width:1.5px;stroke-width:1px;"></path><path class="bond-5 atom-8 atom-7" d="M266.9,15.1 L269.5,19.7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;stroke-width:1px;"></path><path class="bond-5 atom-8 atom-7" d="M263.6,16.5 L266.6,21.8" style="fill:none;stroke:var(--ink);stroke-width:1.5px;stroke-width:1px;"></path><path class="bond-5 atom-8 atom-7" d="M260.4,17.9 L263.8,23.8" style="fill:none;stroke:var(--ink);stroke-width:1.5px;stroke-width:1px;"></path><path class="bond-6 atom-8 atom-9" d="M286.4,7 L286.5,-13" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-7 atom-8 atom-10" d="M286.4,7 L301.6,15.8" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-9" fill="var(--ink)" font-size="14" x="286.5" dx="-8.7" y="-16">Ph</text><text class="atom-10" fill="var(--ink)" font-size="14" x="310.6" dx="-6.9" y="26">Cl</text><path class="bond-8 atom-11 atom-12" d="M370.3,0 L383.8,0" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-8 atom-11 atom-12" d="M370.3,4.6 L383.8,4.6" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-9 atom-12 atom-13" d="M398.3,0 L411.8,0" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-9 atom-12 atom-13" d="M398.3,4.6 L411.8,4.6" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-11" fill="var(--ink)" font-size="14" x="363" dx="-4.8" y="5">O</text><text class="atom-12" fill="var(--ink)" font-size="14" x="391" dx="-4.8" y="5">S</text><text class="atom-13" fill="var(--ink)" font-size="14" x="419" dx="-4.8" y="5">O</text><text fill="var(--ink)" font-size="18.9" text-anchor="middle" x="90.2" y="6.5">+</text><line stroke="var(--ink)" stroke-width="1.25" x1="197.3" y1="0" x2="241.3" y2="0"></line><path d="M245.3,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="18.9" text-anchor="middle" x="339.3" y="6.5">+</text><circle cx="41.3" cy="-18.3" fill="var(--surface)" r="4.9" stroke="var(--ink)" stroke-width="0.85"></circle><line stroke="var(--ink)" stroke-width="1.05" x1="38.4" y1="-18.3" x2="44.2" y2="-18.3"></line><line stroke="var(--ink)" stroke-width="1.05" x1="41.3" y1="-21.2" x2="41.3" y2="-15.4"></line><circle cx="150.3" cy="17.8" fill="var(--surface)" r="4.9" stroke="var(--ink)" stroke-width="0.85"></circle><line stroke="var(--ink)" stroke-width="1.05" x1="147.4" y1="17.8" x2="153.2" y2="17.8"></line><text fill="var(--muted)" font-size="11.5" text-anchor="middle" x="289.8" y="43">Retention</text></svg>

This path is called **S_Ni**, for "internal". It works best at benzylic and similar carbons, where a cation is bearable. Two reagents that look almost alike, and opposite results: that is why the word "pyridine" under an arrow matters.

## A gentle modern version | Honors · The Appel reaction
Triphenylphosphine and {CBr4} (or {CCl4}, or {I2} with imidazole) turn alcohols into halides under neutral conditions at room temperature, with inversion. The principle is the same as with {PBr3}. Phosphorus takes the oxygen, and the birth of the very strong P=O bond (about 130 kcal/mol) drives everything:

<svg xmlns="http://www.w3.org/2000/svg" width="586" height="102" viewBox="-6 -41 585.7 101.5" role="img" aria-label="CCC(C)O + PPh3 + BrC(Br)(Br)Br -&gt; CCC(C)Br (inverted) + O=PPh3 + BrC(Br)Br"><path class="bond-0 atom-0 atom-1" d="M63,35 L63.1,7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M63.1,7 L38.8,-7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M38.8,-7 L38.9,-35" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-2 atom-4" d="M38.8,-7 L21.5,3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-4" fill="var(--ink)" font-size="14" x="14.6" dx="-14.6" y="11.9">HO</text><text class="atom-5" fill="var(--ink)" font-size="14" x="105.8" dx="-4.8" y="5">PPh<tspan baseline-shift="sub" font-size="72%">3</tspan></text><path class="bond-4 atom-6 atom-7" d="M195.4,-11.5 L204.9,5.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-7 atom-8" d="M204.9,5.1 L214.5,-11.4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-6 atom-7 atom-9" d="M204.9,5.1 L191.5,12.8" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-7 atom-7 atom-10" d="M204.9,5.1 L218.3,12.9" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-6" fill="var(--ink)" font-size="14" x="191" dx="-8.7" y="-14.2">Br</text><text class="atom-8" fill="var(--ink)" font-size="14" x="219" dx="-8.7" y="-14.1">Br</text><text class="atom-9" fill="var(--ink)" font-size="14" x="180.6" dx="-8.7" y="24">Br</text><text class="atom-10" fill="var(--ink)" font-size="14" x="229.1" dx="-8.7" y="24.2">Br</text><path class="bond-8 atom-11 atom-12" d="M370.9,35 L371,7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-9 atom-12 atom-13" d="M371,7 L346.7,-7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-10 atom-13 atom-14" d="M346.7,-7 L346.8,-35" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-11 atom-13 atom-15" d="M346.7,-7 L333.3,0.7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-15" fill="var(--ink)" font-size="14" x="322.5" dx="-8.7" y="11.9">Br</text><path class="bond-12 atom-16 atom-17" d="M421,2.3 L434.5,2.3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-12 atom-16 atom-17" d="M421,-2.3 L434.5,-2.3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-16" fill="var(--ink)" font-size="14" x="413.7" dx="-4.8" y="5">O</text><text class="atom-17" fill="var(--ink)" font-size="14" x="441.7" dx="-4.8" y="5">PPh<tspan baseline-shift="sub" font-size="72%">3</tspan></text><path class="bond-13 atom-18 atom-19" d="M540.8,-13 L540.8,7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-14 atom-19 atom-20" d="M540.8,7 L554.2,14.7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-15 atom-19 atom-21" d="M540.8,7 L527.4,14.7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-18" fill="var(--ink)" font-size="14" x="540.8" dx="-8.7" y="-16">Br</text><text class="atom-20" fill="var(--ink)" font-size="14" x="565" dx="-8.7" y="26">Br</text><text class="atom-21" fill="var(--ink)" font-size="14" x="516.5" dx="-8.7" y="26">Br</text><text fill="var(--ink)" font-size="18.9" text-anchor="middle" x="82.1" y="6.5">+</text><text fill="var(--ink)" font-size="18.9" text-anchor="middle" x="152.9" y="6.5">+</text><line stroke="var(--ink)" stroke-width="1.25" x1="251.8" y1="0" x2="295.8" y2="0"></line><path d="M299.8,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="18.9" text-anchor="middle" x="390" y="6.5">+</text><text fill="var(--ink)" font-size="18.9" text-anchor="middle" x="488.8" y="6.5">+</text><text fill="var(--muted)" font-size="11.5" text-anchor="middle" x="342.4" y="51">Inverted</text></svg>

Acid-sensitive molecules survive this, and the reaction is used in almost every long synthesis.

## Common confusions | Why each one is tempting
- **HBr with a secondary alcohol in a synthesis.** It rearranges and racemizes. Use {PBr3}.
- **{PBr3} with a tertiary alcohol.** No S_N2 there. HBr is right.
- **Drawing {HO−} as the leaving group.** In every mechanism of this section something is on the oxygen before it leaves.
- **"Substitution at P or S changes the configuration."** The C–O bond is untouched in the first step. Only the second step, at carbon, inverts.

## [copy] In your notebook
### Alcohol to halide (wide)
!draw CCC(C)O + BrP(Br)Br -> CCC(C)[OH+]P(Br)Br + [Br-]
!draw [Br-]{lp 0:4} + CCC(C)[OH+]P(Br)Br -> CCC(C)Br + OP(Br)Br | 0:0>1:2 1:2-4>1:4
{PBr3}, {SOCl2}/pyridine :: 1° and 2°, inversion, no rearrangement
HX :: 3° (and benzylic, allylic); cation, so rearrangement possible
{SOCl2} alone :: Often retention (S_Ni)
HCl + {ZnCl2} :: Helps 1° and 2°
### Why it works
The trick :: Oxygen gets bonded to H, P or S first, then it can leave

## [practice] Check yourself | Try first, then open the answer
? Choose reagents: (a) 1-methylcyclohexanol to 1-chloro-1-methylcyclohexane (b) 1-hexanol to 1-bromohexane (c) (*R*)-2-pentanol to (*S*)-2-chloropentane.
: (a) Concentrated **HCl**: tertiary, S_N1. (b) **{PBr3}**. (c) **{SOCl2}, pyridine**: S_N2 with inversion.
? 2,2-Dimethyl-1-propanol (neopentyl alcohol) and HBr give 2-bromo-2-methylbutane, very slowly. Draw the mechanism.
: Primary, so no free primary cation. S_N2 is blocked by the *tert*-butyl group. So the methyl group moves *while* water leaves, and a tertiary cation forms directly.
!draw CC(C)(C)C[OH2+]{lp 5:1} ->{CH3 shift, − H2O} C[C+](C)CC + O{lp 0:2} | 0:1-2>0:4 0:4-5>0:5
!draw C[C+](C)CC + [Br-]{lp 0:4} -> CC(C)(Br)CC | 1:0>0:1
? (*S*)-1-Phenylethanol reacts with {SOCl2} (a) in pyridine (b) in dioxane without a base. Which enantiomer of 1-chloro-1-phenylethane is the main product in each case? | Honors
: O and Cl both have the highest rank, so the letter follows the shape. (a) Inversion: **(*R*)**. (b) Retention (S_Ni): **(*S*)**.
? Why does {PBr3} react with a primary alcohol faster than with a secondary one, while with HBr the order is the reverse?
: With {PBr3} the slow step is S_N2 at carbon, and crowding slows it down. With HBr secondary alcohols go through a cation (S_N1), and there more substitution helps.
