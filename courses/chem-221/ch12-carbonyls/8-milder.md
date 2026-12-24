# Milder, choosier carbon nucleophiles | Honors · Cuprates, cerium, Weinreb amides, chiral catalysts

## Why anything else? | Honors
Grignard and organolithium reagents are strong. Strong reagents make mistakes. With a crowded ketone they do two other things instead of adding:

- **Enolization:** the reagent acts as a base and takes an H from the carbon next to the C=O. After workup you find the ketone again.
- **Reduction:** a Grignard reagent with an H on its *second* carbon can hand this H over, through a ring of six atoms, and turn into an alkene.

!draw CC(C)C(=O)C(C)C + CC(C)[Mg]Br ->{then H3O^+} CC(C)C(O)C(C)C{Main product} + C=CC
!cap Diisopropyl ketone and isopropylmagnesium bromide: the ketone is reduced, not alkylated.

So chemists have built a whole set of carbon nucleophiles that differ in one thing: how *hard* and how *basic* the carbon is. The metal decides.

## Copper: soft carbon | Honors
Two RLi and one CuI make a **Gilman cuprate**:

!draw C[Li]{2 equiv.} + [Cu]I ->{Et2O, 0 °C} C[Cu-]C{(CH3)2Cu^− Li^+} + [Li]I

Copper is a soft metal and holds the carbon in a nearly covalent bond. The reagent is a poor base and a *soft* nucleophile. It likes soft partners: carbons with a halogen, and C=C bonds next to a C=O.

!copy
| Partner of {R2CuLi} | Product | Compare RMgX |
|---|---|---|
| 1° R′–Br, R′–I, R′–OTs | **R–R′** | No clean reaction |
| Vinyl or aryl halide | R–vinyl, R–aryl, *same* E/Z | None |
| Acid chloride, {R′COCl} | **Ketone, stops there** | Goes on to the 3° alcohol |
| Epoxide | Attack at the less substituted C | Same |
| Enone | **1,4-Addition** (Chapters 13, 19) | Mostly 1,2 |
| Aldehyde (cold), ketone, ester | Slow or nothing | Fast |

!draw CCCCCCBr ->{(CH3)2CuLi | Et2O} CCCCCCC
!draw CCCC/C=C/I ->{(CH3CH2)2CuLi | Et2O} CCCC/C=C/CC{E stays E}
!draw O=C(Cl)C1CCCCC1 ->{(CH3)2CuLi | −78 °C} CC(=O)C1CCCCC1

**How can copper react with a vinyl halide, where S_N2 is impossible?** Copper itself moves into the C–X bond, goes from +1 to +3, and then lets two carbon groups leave together. These are the steps *oxidative addition* and *reductive elimination* that you know from organometallic chemistry. Palladium does the same in cross-coupling (Solomons, Chapter 21).

## Cerium: carbon that is not a base | Honors
Add dry {CeCl3} to RLi or RMgX, and you get a reagent written as {RCeCl2}. Cerium(III) is a strong Lewis acid that grips the C=O. The carbon bound to it is hardly basic. So it adds even where RLi would only take an H:

!draw O=C1CCc2ccccc2C1 ->{1. CH3Li, CeCl3, −78 °C / 2. H3O^+} CC1(O)CCc2ccccc2C1
!cap 2-Tetralone has very acidic H atoms between the C=O and the ring. With CH_3Li alone the ketone mostly comes back.

The Luche reduction in section 2 uses the same friend.

## Stopping at the ketone: Weinreb amides | Honors
An ester takes two carbon groups because the ketone appears *while the reagent is still there*. The trick is the same as for DIBAL: keep the tetrahedral ion alive until the workup.

<svg xmlns="http://www.w3.org/2000/svg" width="540" height="110" viewBox="-6 -45.1 539.5 109.7" role="img" aria-label="CN(OC)C(=O)R -&gt; (R′MgBr or R′Li) CO1~[Li]OC(R)(R′)N1C (ring of five atoms, stable) -&gt; (H3O+) RC(R′)=O (ketone)"><path class="bond-0 atom-0 atom-1" d="M48.5,38 L48.5,18" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M41.6,6 L31.2,0" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M17.3,0 L0,10.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-1 atom-4" d="M55.4,6 L72.7,-4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M75,-4 L75,-24" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M70.4,-4 L70.4,-24" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-4 atom-6" d="M72.7,-4 L90.1,6" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-1" fill="var(--ink)" font-size="14" x="48.5" dx="-4.8" y="15">N</text><text class="atom-2" fill="var(--ink)" font-size="14" x="24.2" dx="-4.8" y="1">O</text><text class="atom-5" fill="var(--ink)" font-size="14" x="72.7" dx="-4.8" y="-27">O</text><text class="atom-6" fill="var(--ink)" font-size="14" x="97" dx="-4.8" y="15">R</text><path class="bond-6 atom-7 atom-8" d="M265,-9 L283.5,-0.6" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-7 atom-8 atom-9" d="M292.2,10.5 L294.5,22" style="fill:none;stroke:var(--ink);stroke-width:1.5px;stroke-dasharray:3.5 3;"></path><path class="bond-8 atom-9 atom-10" d="M305.5,31 L316.8,32.3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-9 atom-10 atom-11" d="M327.5,25.3 L335.6,7.6" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-10 atom-11 atom-12" d="M335.6,7.6 L352.8,17.7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-11 atom-11 atom-13" d="M335.6,7.6 L346.6,-7.4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-12 atom-11 atom-14" d="M335.6,7.6 L321.5,-5.2" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-13 atom-14 atom-15" d="M315.8,-19.3 L318,-39.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-14 atom-14 atom-8" d="M308,-7.3 L297.5,-1.4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-8" fill="var(--ink)" font-size="14" x="290.6" dx="-4.8" y="7.6">O</text><text class="atom-9" fill="var(--ink)" font-size="14" x="296.2" dx="-6.9" y="35">Li</text><text class="atom-10" fill="var(--ink)" font-size="14" x="324" dx="-4.8" y="38.1">O</text><text class="atom-12" fill="var(--ink)" font-size="14" x="359.7" dx="-4.8" y="26.8">R</text><text class="atom-13" fill="var(--ink)" font-size="14" x="352.2" dx="-8.7" y="-9.9">R′</text><text class="atom-14" fill="var(--ink)" font-size="14" x="314.9" dx="-4.8" y="-6.3">N</text><path class="bond-15 atom-16 atom-17" d="M494.6,13 L494.6,-7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-16 atom-17 atom-18" d="M494.6,-7 L507.9,-14.7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-17 atom-17 atom-19" d="M495.7,-9 L478.4,-18.9" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-17 atom-17 atom-19" d="M493.4,-5 L476.1,-14.9" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-16" fill="var(--ink)" font-size="14" x="494.6" dx="-4.8" y="26">R</text><text class="atom-18" fill="var(--ink)" font-size="14" x="518.8" dx="-8.7" y="-16">R′</text><text class="atom-19" fill="var(--ink)" font-size="14" x="470.3" dx="-4.8" y="-15.9">O</text><line stroke="var(--ink)" stroke-width="1.25" x1="115.8" y1="0" x2="222" y2="0"></line><path d="M226,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="170.9" y="-6">R′MgBr or R′Li</text><line stroke="var(--ink)" stroke-width="1.25" x1="403.5" y1="0" x2="447.5" y2="0"></line><path d="M451.5,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="427.5" y="-6">H<tspan baseline-shift="sub" font-size="72%">3</tspan>O<tspan baseline-shift="super" font-size="72%">+</tspan></text><text fill="var(--muted)" font-size="11.5" text-anchor="middle" x="314.8" y="55.1">Ring of five atoms, stable</text><text fill="var(--muted)" font-size="11.5" text-anchor="middle" x="496.5" y="43">Ketone</text></svg>

The amide of *N,O*-dimethylhydroxylamine, a **Weinreb amide**, has an {OCH3} group in just the right place. It holds the metal together with the alkoxide in a ring of five atoms. {NR2} cannot leave. Only when acid destroys the reagent *and* the ring at the same moment does the ketone form, and by then no RMgX is left. With DIBAL or {LiAlH4} instead of RMgX the same amide gives an **aldehyde**.

### Worked example: Four ways from an acid to a ketone
{RCO2H} -> R–CO–{CH3}. (1) {SOCl2}, then {(CH3)2CuLi}. (2) Weinreb amide, then {CH3MgBr}. (3) {LiAlH4}, PCC, {CH3MgBr}, PCC: four steps, but only chemistry of this chapter. (4) Two equivalents of {CH3Li} on the acid itself. The first makes {RCO2−Li+}, the second adds to it. The dianion is stable until water comes.

## Zinc: silent until a ligand speaks | Honors
Diethylzinc hardly reacts with benzaldehyde. Add 2% of a chiral amino alcohol, and the reaction runs fast, but *only* through the zinc that carries the chiral ligand. The slow racemic background does not matter anymore.

!draw O=Cc1ccccc1 ->{Et2Zn / DAIB (2%)} CC[C@H](O)c1ccccc1{(S), 98% ee}

This is called **ligand-accelerated catalysis**. Noyori found something strange here as well: a ligand of only 15% ee gave a product of 95% ee. The two mirror-image zinc complexes pair up and lock each other away, so only the excess is left to do the work.

## Which one do I take? | Honors · A summary
!copy
| You want | Take |
|---|---|
| 3° alcohol from a ketone | RMgX, RLi |
| The same, ketone crowded or easily deprotonated | RLi + {CeCl3} |
| R–R′ from two halides | {R2CuLi} + 1° R′–X |
| Ketone from an acid chloride | {R2CuLi} |
| Ketone from an ester | Weinreb amide, then RMgX |
| Aldehyde from an ester | DIBAL, −78 °C |
| One enantiomer of {ArCH(OH)R} | {R2Zn}, chiral amino alcohol; or CBS reduction |

## Common confusions | Why each one is tempting
- **Cuprate + ketone gives an alcohol.** Too slow. Cuprates leave ordinary C=O groups alone.
- **All of {R2CuLi} is used.** Only one R is transferred. The other stays on copper.
- **Weinreb amide "is less reactive, so it stops".** The amide reacts well. It is the *tetrahedral ion* that waits.
- **Secondary or tertiary halides as partners of a cuprate.** Secondary ones eliminate a lot. The halide should be primary, vinyl or aryl.

## [copy] In your notebook
### Copper (wide)
!draw CCCC/C=C/I ->{(CH3CH2)2CuLi} CCCC/C=C/CC
!draw O=C(Cl)C1CCCCC1 ->{(CH3)2CuLi} CC(=O)C1CCCCC1
Make :: 2 RLi + CuI
Soft :: R–X (1°, vinyl, aryl), RCOCl, enones 1,4
### Stop at the ketone (wide)
<svg xmlns="http://www.w3.org/2000/svg" width="441" height="91" viewBox="-6 -45.1 440.9 90.2" role="img" aria-label="CN(OC)C(=O)R -&gt; (R′MgBr) CO1~[Li]OC(R)(R′)N1C -&gt; (H3O+) RC(R′)=O"><path class="bond-0 atom-0 atom-1" d="M48.5,38 L48.5,18" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-1 atom-1 atom-2" d="M41.6,6 L31.2,0" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-2 atom-2 atom-3" d="M17.3,0 L0,10.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-3 atom-1 atom-4" d="M55.4,6 L72.7,-4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M75,-4 L75,-24" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-4 atom-4 atom-5" d="M70.4,-4 L70.4,-24" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-5 atom-4 atom-6" d="M72.7,-4 L90.1,6" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-1" fill="var(--ink)" font-size="14" x="48.5" dx="-4.8" y="15">N</text><text class="atom-2" fill="var(--ink)" font-size="14" x="24.2" dx="-4.8" y="1">O</text><text class="atom-5" fill="var(--ink)" font-size="14" x="72.7" dx="-4.8" y="-27">O</text><text class="atom-6" fill="var(--ink)" font-size="14" x="97" dx="-4.8" y="15">R</text><path class="bond-6 atom-7 atom-8" d="M191.5,-9 L210,-0.6" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-7 atom-8 atom-9" d="M218.7,10.5 L221,22" style="fill:none;stroke:var(--ink);stroke-width:1.5px;stroke-dasharray:3.5 3;"></path><path class="bond-8 atom-9 atom-10" d="M232,31 L243.3,32.3" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-9 atom-10 atom-11" d="M254,25.3 L262.1,7.6" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-10 atom-11 atom-12" d="M262.1,7.6 L279.3,17.7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-11 atom-11 atom-13" d="M262.1,7.6 L273.1,-7.4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-12 atom-11 atom-14" d="M262.1,7.6 L248,-5.2" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-13 atom-14 atom-15" d="M242.3,-19.3 L244.5,-39.1" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-14 atom-14 atom-8" d="M234.4,-7.3 L224,-1.4" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-8" fill="var(--ink)" font-size="14" x="217" dx="-4.8" y="7.6">O</text><text class="atom-9" fill="var(--ink)" font-size="14" x="222.7" dx="-6.9" y="35">Li</text><text class="atom-10" fill="var(--ink)" font-size="14" x="250.5" dx="-4.8" y="38.1">O</text><text class="atom-12" fill="var(--ink)" font-size="14" x="286.2" dx="-4.8" y="26.8">R</text><text class="atom-13" fill="var(--ink)" font-size="14" x="278.7" dx="-8.7" y="-9.9">R′</text><text class="atom-14" fill="var(--ink)" font-size="14" x="241.4" dx="-4.8" y="-6.3">N</text><path class="bond-15 atom-16 atom-17" d="M396,13 L396,-7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-16 atom-17 atom-18" d="M396,-7 L409.4,-14.7" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-17 atom-17 atom-19" d="M397.1,-9 L379.8,-18.9" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><path class="bond-17 atom-17 atom-19" d="M394.9,-5 L377.5,-14.9" style="fill:none;stroke:var(--ink);stroke-width:1.5px;"></path><text class="atom-16" fill="var(--ink)" font-size="14" x="396.1" dx="-4.8" y="26">R</text><text class="atom-18" fill="var(--ink)" font-size="14" x="420.2" dx="-8.7" y="-16">R′</text><text class="atom-19" fill="var(--ink)" font-size="14" x="371.7" dx="-4.8" y="-15.9">O</text><line stroke="var(--ink)" stroke-width="1.25" x1="115.8" y1="0" x2="173.5" y2="0"></line><path d="M177.5,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="146.7" y="-6">R′MgBr</text><line stroke="var(--ink)" stroke-width="1.25" x1="305" y1="0" x2="349" y2="0"></line><path d="M353,0 l-8,-3.4 l2,3.4 l-2,3.4 Z" fill="var(--ink)"></path><text fill="var(--ink)" font-size="12.3" text-anchor="middle" x="329" y="-6">H<tspan baseline-shift="sub" font-size="72%">3</tspan>O<tspan baseline-shift="super" font-size="72%">+</tspan></text></svg>

{CeCl3} :: Makes RLi add instead of taking H

## [practice] Check yourself | Try first, then open the answer
? How do you make nonane from 1-bromoheptane and bromoethane?
: Not with a Grignard reagent. 1. Bromoethane + 2 Li. 2. CuI, gives {(CH3CH2)2CuLi}. 3. 1-Bromoheptane.
? (*Z*)-1-Iodo-1-octene reacts with {(CH3)2CuLi}. Draw the product. Why not simply {CH3MgBr}?
: (*Z*)-2-Nonene: the double bond keeps its shape. S_N2 at an *sp*^2 carbon is impossible, so a Grignard reagent without a metal catalyst does nothing.
!draw CCCCCC/C=C\I ->{(CH3)2CuLi} CCCCCC/C=C\C
? Benzoyl chloride is treated with (a) {(CH3)2CuLi} (b) excess {CH3MgBr}, then {H3O+}. Compare.
: (a) Acetophenone. (b) 2-Phenyl-2-propanol. The Grignard reagent attacks the ketone as well.
? Explain in two sentences why a Weinreb amide gives a ketone and a methyl ester a tertiary alcohol.
: The tetrahedral ion of the ester loses {CH3O−} at once, so the ketone meets more reagent. The ion of the Weinreb amide is held in a ring with the metal and falls apart only in the acid, when no reagent is left.
? *tert*-Butylmagnesium bromide and di-*tert*-butyl ketone do not give the tertiary alcohol. Which *two* of the usual side reactions are possible, and which one is not?
: **Reduction** is possible: {(CH3)3CMgBr} has H atoms on its second carbon. **Enolization** is not possible, because the ketone has no H next to its C=O.
