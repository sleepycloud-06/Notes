# Reading an IR spectrum | Solomons 2.16–2.17 · From dips to structures

## The bands worth knowing | Solomons 2.16
You do not need every number. These are enough to identify nearly all the groups of this course.

!copy
| Bond | Position (cm^{−1}) | What it looks like |
|---|---|---|
| # Left end: bonds to H |
| O–H of an alcohol | 3200–3550 | Strong, broad, round |
| O–H of a carboxylic acid | 2500 to over 3000 | Very broad, runs over the C–H bands |
| N–H | 3300–3500 | Medium; {NH2} gives two teeth, NH one |
| ≡C–H | 3300 | Strong and sharp |
| =C–H, aromatic C–H | 3000–3100 | Just left of 3000 |
| sp^3 C–H | 2850–2960 | Just right of 3000; almost always there |
| Aldehyde C–H | 2720 and 2820 | Two small teeth |
| # Middle: triple bonds |
| C≡N | 2220–2260 | Medium, sharp |
| C≡C | 2100–2260 | Weak, or missing if symmetrical |
| # Double bonds |
| C=O | 1630–1780 | Strong; usually the deepest band |
| C=C | 1620–1680 | Weak to medium |
| C=C of benzene | 1600 and 1500 | Sharp |
| # Right |
| C–O | 1000–1300 | Strong |

Compare an alcohol, an acid and an amine. All three have hydrogens on O or N, but the left end looks quite different:

!draw ir 3350 broad strong O–H; 2930 strong sp^3 C–H; 1070 strong C–O {1-Butanol: a round valley}
!draw ir 3000 broad strong O–H (acid); 2970 medium; 1710 strong C=O; 1220 strong C–O {Butanoic acid: a huge valley and a C=O}
!draw ir 3370 sharp medium; 3290 sharp medium N–H (two); 2960 strong sp^3 C–H {Propylamine: two teeth}

And three more with a clear signature:

!draw ir 2960 strong sp^3 C–H; 2720 sharp weak CHO; 2820 sharp weak; 1725 strong C=O {Butanal: C=O plus two small teeth}
!draw ir 3310 sharp strong ≡C–H; 2940 strong sp^3 C–H; 2120 sharp weak C≡C {1-Hexyne: a sharp spike at 3300}
!draw ir 2970 strong sp^3 C–H; 2250 sharp medium C≡N {Butanenitrile: a lone band near 2250}

## Fine-tuning the C=O | Solomons 2.16
The exact position of the C=O band tells you *which* carbonyl compound you have. A plain ketone absorbs at 1715, and three effects move it.

!eq Amide 1630–1690 < conjugated ketone 1685 < acid 1710 < ketone 1715 < aldehyde 1725 < ester 1735–1750

**Resonance lowers it.** If a neighbor feeds electrons into the C=O, the bond gets some single-bond character, becomes softer, and absorbs lower. Two cases are common: a C=C next door (**conjugation**) and the nitrogen of an amide.

!draw CC(=O)C=C{lp 2:2} <-> CC([O-])=C[CH2+]{The C–O bond is partly single; lp 2:3} | 0:3-4>0:1-3 0:1-2>0:2
!draw CC(N)=O{lp 2:1,3:2} <-> CC(=[NH2+])[O-]{The same in an amide; lp 3:3} | 0:2>0:1-2 0:1-3>0:3

**Electron pull raises it.** The second oxygen of an ester could also donate a lone pair, but oxygen is more electronegative than nitrogen and prefers to pull. The pull wins, and the C=O bond gets stiffer.

**Ring strain raises it.** In small rings the C=O is squeezed: cyclopentanone absorbs at 1745 and cyclobutanone at 1780.

## From formula and spectrum to a structure | Solomons 2.17
1. **Work out the DoU** from the formula. It limits what is possible.
2. **Look for a C=O** (a deep band at 1630 to 1780). If it is there, use its exact position.
3. **Look at the left end.** Broad O–H, N–H teeth, a sharp ≡C–H, anything above 3000?
4. **Look at 2100 to 2300** for a triple bond.
5. **Draw a structure, then check both ways.** Every strong band must be explained, and every band your structure needs must be there.

### Worked example: {C4H8O2} with a very broad band from 2500 to 3300 and a strong band at 1710
DoU = (8 + 2 − 8)/2 = 1. One ring or one π bond, and the band at 1710 says it is a C=O. That uses up the DoU, so the rest is an open chain with single bonds.

The huge valley from 2500 to 3300 together with 1710 is the signature of a carboxylic acid, and {CO2H} accounts for both oxygens. Three carbons remain, as propyl or isopropyl. IR alone cannot tell these apart, so there are two answers: butanoic acid and 2-methylpropanoic acid.

!draw CCCC(=O)O + CC(C)C(=O)O

## Common confusions | Why each one is tempting
- **Calling every broad band an alcohol.** If there is also a C=O near 1710 and the valley reaches below 3000, it is an acid.
- **Naming a compound from one band.** A C=O could be a ketone, an ester or an amide. Use the exact position and the other bands.
- **Forgetting to look for what is missing.** No band near 3300 rules out alcohols and N–H at once. Absent bands are as useful as present ones.

## [copy] In your notebook | Drawings first, then the why
### Signatures (wide)
!draw ir 3350 broad strong O–H; 2930 strong sp^3 C–H; 1715 strong C=O; 2250 sharp medium C≡N {Where the four easiest bands lie}
Alcohol :: A round valley at 3200–3550 and no C=O
Acid :: A valley from 2500 to over 3000 and C=O at 1710
Amine :: Small teeth at 3300–3500: {NH2} two, NH one, {NR2} none
Ester :: C=O at 1735–1750, strong C–O, no O–H
Aldehyde :: C=O at 1725 and teeth at 2720 and 2820
Terminal alkyne :: A sharp spike at 3300 and a small band at 2120
C=O moves :: Down with conjugation or N next to it, up with O next to it or in a small ring

## [practice] Check yourself | Try first, then open the answer
? How can you tell 2-butanone from butanal by IR? Both are {C4H8O}.
: Both have a strong C=O, at 1715 and 1725, too close to be safe. Look at 2720 and 2820. The aldehyde has two small teeth there, and the ketone has nothing.
? Methyl acetate absorbs at 1745 and *N*,*N*-dimethylacetamide at 1650. Both have an atom with a lone pair next to C=O. Why such a difference?
: Nitrogen gives its lone pair to the C=O readily, so the bond is partly single and absorbs low. Oxygen holds its electrons more tightly. It mostly pulls on the C=O through the σ bond, which makes the C=O bond stiffer.
? {C3H4O} shows a broad band at 3350, a sharp one at 3300 and a small one at 2120. There is nothing between 1600 and 1800. What is it?
: DoU = (6 + 2 − 4)/2 = 2. No C=O and no C=C, but a band for C≡C, which uses both units. The sharp band at 3300 says the alkyne is at the end of the chain, and the broad one is an alcohol. The only structure is HC≡C–{CH2OH}, 2-propyn-1-ol.
!draw C#CCO
? {C5H8O} shows a very strong band at 1745. There is nothing between 1600 and 1700, nothing above 3000, and no teeth near 2720. Suggest a structure.
: DoU = (10 + 2 − 8)/2 = 2. One unit is the C=O. No C=C is visible, so the other is a ring. Without the teeth it is not an aldehyde, and a ketone at 1745 instead of 1715 points to a five-membered ring: cyclopentanone.
!draw O=C1CCCC1
