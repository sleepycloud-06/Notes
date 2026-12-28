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

!draw C[Li]{2 equiv.} + [Cu]I ->{Et2O, 0 °C} C[Cu-]C{(CH_3)_2Cu^− Li^+} + [Li]I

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

!draw CN(OC)C(=O)[R] ->{R′MgBr or R′Li} CO1~[Li]OC([R])([R′])N1C{Ring of five atoms, stable} ->{H3O^+} [R]C([R′])=O{Ketone}

The amide of *N,O*-dimethylhydroxylamine, a **Weinreb amide**, has an {OCH3} group in just the right place. It holds the metal together with the alkoxide in a ring of five atoms. {NR2} cannot leave. Only when acid destroys the reagent *and* the ring at the same moment does the ketone form, and by then no RMgX is left. With DIBAL or {LiAlH4} instead of RMgX the same amide gives an **aldehyde**.

### Worked example: Four ways from an acid to a ketone
{RCO2H} -> R–CO–{CH3}. (1) {SOCl2}, then {(CH3)2CuLi}. (2) Weinreb amide, then {CH3MgBr}. (3) {LiAlH4}, PCC, {CH3MgBr}, PCC: four steps, but only chemistry of this chapter. (4) Two equivalents of {CH3Li} on the acid itself. The first makes {RCO2^−Li^+}, the second adds to it. The dianion is stable until water comes.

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
!draw CN(OC)C(=O)[R] ->{R′MgBr} CO1~[Li]OC([R])([R′])N1C ->{H3O^+} [R]C([R′])=O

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
