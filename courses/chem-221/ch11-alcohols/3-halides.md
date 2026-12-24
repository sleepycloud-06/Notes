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
!draw [Br-]{lp 0:4} + CCC(C)[OH+]P(Br)Br{flip x} -> CCC(C)Br + OP(Br)Br | 0:0>1:2 1:2-4>1:4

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

!draw C[C@H]([Ph])[OSOCl] ->{slow} C[CH+][Ph]{Ion pair, front side} + [O-]S(=O)Cl

!draw C[CH+][Ph]{flip y} + [O-]S(=O)Cl -> C[C@H]([Ph])Cl{Retention} + O=S=O

This path is called **S_Ni**, for "internal". It works best at benzylic and similar carbons, where a cation is bearable. Two reagents that look almost alike, and opposite results: that is why the word "pyridine" under an arrow matters.

## A gentle modern version | Honors · The Appel reaction
Triphenylphosphine and {CBr4} (or {CCl4}, or {I2} with imidazole) turn alcohols into halides under neutral conditions at room temperature, with inversion. The principle is the same as with {PBr3}. Phosphorus takes the oxygen, and the birth of the very strong P=O bond (about 130 kcal/mol) drives everything:

!draw CCC(C)O + [PPh3] + BrC(Br)(Br)Br -> CCC(C)Br{Inverted} + O=[PPh3] + BrC(Br)Br

Acid-sensitive molecules survive this, and the reaction is used in almost every long synthesis.

## Common confusions | Why each one is tempting
- **HBr with a secondary alcohol in a synthesis.** It rearranges and racemizes. Use {PBr3}.
- **{PBr3} with a tertiary alcohol.** No S_N2 there. HBr is right.
- **Drawing {HO−} as the leaving group.** In every mechanism of this section something is on the oxygen before it leaves.
- **"Substitution at P or S changes the configuration."** The C–O bond is untouched in the first step. Only the second step, at carbon, inverts.

## [copy] In your notebook
### Alcohol to halide (wide)
!draw CCC(C)O + BrP(Br)Br -> CCC(C)[OH+]P(Br)Br + [Br-]
!draw [Br-]{lp 0:4} + CCC(C)[OH+]P(Br)Br{flip x} -> CCC(C)Br + OP(Br)Br | 0:0>1:2 1:2-4>1:4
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
