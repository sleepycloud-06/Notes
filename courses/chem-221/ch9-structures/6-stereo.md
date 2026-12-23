# Shape from spectra | Honors · enantiomers, diastereomers and labels

## Two enantiomers in one tube | Honors
In an ordinary solvent two enantiomers have the same NMR spectrum, just as they have the same boiling point. To see them apart you need something chiral, as always (Chem 220, Chapter 5). The classic way is to turn them into diastereomers with a chiral reagent that is itself one pure enantiomer.

**Mosher’s acid chloride** was made for this. It reacts with an alcohol and forms an ester. If the alcohol is a mixture of *R* and *S*, you get two esters (only one is drawn). One chiral center is the same in both, the other one differs. They are diastereomers, so their signals differ.

!draw C[C@H](O)c1ccccc1{alcohol, R + S} ->{pure (R)-Mosher chloride} CO[C@](c1ccccc1)(C(F)(F)F)C(=O)O[C@H](C)c1ccccc1{the ester of the R alcohol}

<svg xmlns="http://www.w3.org/2000/svg" width="440" height="135" viewBox="0 0 440 135" role="img" aria-label="The OCH3 signals of the two Mosher esters, areas 1 to 9" font-size="12" fill="var(--ink)"><path d="M14.0 95.0L163.4 94.9L171.1 94.5L174.4 93.6L176.0 91.8L177.0 88.4L177.7 83.3L178.2 76.3L178.6 72.6L178.8 71.7L179.0 72.6L179.3 76.3L179.9 83.3L180.6 88.4L181.5 91.8L183.2 93.6L186.5 94.5L194.2 94.8L225.2 94.6L232.9 93.6L236.2 90.9L237.8 85.3L238.8 75.3L239.5 60.0L240.0 39.0L240.4 27.7L240.6 25.0L240.8 27.7L241.1 39.0L241.7 60.0L242.4 75.3L243.3 85.3L245.0 90.9L248.3 93.6L256.0 94.6L426.0 95.0" fill="none" stroke="var(--ink)" stroke-width="1.15" stroke-linejoin="round"/><text x="178.8" y="64.7" text-anchor="middle" font-size="11.5">area 1</text><text x="240.6" y="18" text-anchor="middle" font-size="11.5">area 9</text><path d="M14 99L426 99" fill="none" stroke="var(--ink)" stroke-width="1.3"/><path d="M14 99L14 104" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="14" y="116" text-anchor="middle" font-size="11.5" fill="var(--muted)">3.8</text><path d="M82.7 99L82.7 104" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="82.7" y="116" text-anchor="middle" font-size="11.5" fill="var(--muted)">3.7</text><path d="M151.3 99L151.3 104" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="151.3" y="116" text-anchor="middle" font-size="11.5" fill="var(--muted)">3.6</text><path d="M220 99L220 104" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="220" y="116" text-anchor="middle" font-size="11.5" fill="var(--muted)">3.5</text><path d="M288.7 99L288.7 104" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="288.7" y="116" text-anchor="middle" font-size="11.5" fill="var(--muted)">3.4</text><path d="M357.3 99L357.3 104" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="357.3" y="116" text-anchor="middle" font-size="11.5" fill="var(--muted)">3.3</text><path d="M426 99L426 104" fill="none" stroke="var(--ink)" stroke-width="1.1"/><text x="426" y="116" text-anchor="middle" font-size="11.5" fill="var(--muted)">3.2</text><text x="220" y="131" text-anchor="middle" font-size="11.5" fill="var(--muted)">δ (ppm)</text></svg>
!cap The {OCH3} region of the two esters.

The rest is counting. Here the areas are 1 : 9, so 10% of one enantiomer and 90% of the other: an enantiomeric excess of **80%**. The three fluorine atoms are useful as well. The {^{19}F} spectrum shows one sharp line for each ester and nothing else.

There is a quicker version without a reaction. Add a chiral compound that forms hydrogen bonds with your molecule. The two pairs that form are diastereomeric for the short time they exist, and that is enough to separate some signals.

Two conditions must hold. The reagent must be enantiomerically pure. And it must react completely, or else the faster enantiomer is counted too high.

## Meso or racemic? | Honors
Diastereomers can often be told apart by symmetry alone, without any reference. Take the two diastereomers of 2,4-pentanediol:

!draw C[C@@H](O)C[C@H](C)O{meso (R,S)} + C[C@@H](O)C[C@@H](C)O{one of the (R,R) / (S,S) pair}

Look at the {CH2} in the middle. In the (*R*,*R*) isomer a turn by 180° swaps the two halves *and* the two H of the {CH2}. They are homotopic: one shift, one simple triplet. In the *meso* isomer a mirror plane swaps the two halves, but it runs right through the {CH2}. Each of its H stays on its own side: one on the side of the OH groups (in the zigzag drawing), one opposite. They are **diastereotopic** and give two signals.

So the isomer with the *more complicated* {CH2} is the meso compound. No sample of the other one is needed.

## Three-membered rings and *J* | Honors
In small rings the bond angles are fixed, and *J* separates *cis* from *trans*. But the order is the reverse of what you know from alkenes. In a three-membered ring *cis* hydrogens are eclipsed (0°), *trans* hydrogens are near 145°:

!draw C[C@H]1O[C@H]1c1ccccc1{cis: J = 4.3 Hz} + C[C@H]1O[C@@H]1c1ccccc1{trans: J = 2.1 Hz}

- **Epoxides:** *cis* 4 to 5 Hz, *trans* 2 to 3 Hz.
- **Cyclopropanes:** *cis* 8 to 9, *trans* 5 to 6.

You will use this in Chapter 11, where the shape of the epoxide tells you which alkene it came from.

## Deuterium as a spy | Honors
Replace one hydrogen by deuterium, and it disappears from the proton spectrum. This is how chemists find out where an atom goes in a reaction. The label leaves traces in every spectrum:

- **Proton NMR:** the signal of this H is gone or loses area. Its neighbors have one neighbor less. (H and D do couple, but only by about 1 Hz, because *J* is 6.5 times smaller.)
- **Carbon NMR:** the carbon that carries D becomes a small 1 : 1 : 1 triplet.
- **Mass:** M is one unit higher.
- **IR:** the C–D stretch lies near 2100 to 2200 cm^−1 instead of 2900 to 3000, because D is twice as heavy.

### Worked example: Did the deuterium go in?
1-Hexyne is treated with {NaNH2} and then with {D2O}. How do you see that the reaction has worked?

!draw CCCCC#C ->{1. NaNH2 / 2. D2O} CCCCC#C[2H]

The triplet of the alkyne H at 1.9 is gone. The {CH2} next to the triple bond was a triplet of doublets (7 and 2.6 Hz) and is now a plain triplet. The line of the terminal carbon at 68 has become a weak triplet. M has risen from 82 to 83, and the sharp IR band at 3300 has moved to about 2600.

## Common confusions | why each one is tempting
- **"The NMR of a racemate shows two sets of signals."** Only in a chiral surrounding. In {CDCl3} it shows one.
- **"Two sets of signals mean impurities."** They may be diastereomers. Look whether the ratio is the same everywhere.
- **"*Trans* always has the larger *J*."** True for alkenes, false for three-membered rings.
- **Forgetting that D still counts in the mass and in {^{13}C} splitting.** It is only invisible in the proton spectrum.

## [copy] In your notebook
### Enantiomers
1. Pure chiral reagent turns *R* and *S* into diastereomers.
2. Two signals of one group, for example {OCH3} or {CF3}.
3. Ratio of areas gives the ee: 9 : 1 is 80%.
### Meso or not?
!draw C[C@@H](O)C[C@H](C)O{meso: CH_2 gives 2 signals} + C[C@@H](O)C[C@@H](C)O{chiral: CH_2 gives 1}
### Small rings
epoxide :: *cis* 4–5, *trans* 2–3 Hz
cyclopropane :: *cis* 8–9, *trans* 5–6 Hz

## [practice] Check yourself | try first, then open the answer
? The Mosher esters of an alcohol show two {CF3} lines with areas 97 and 3. What is the ee? | Honors
: 97 − 3 = **94%**.
? Your Mosher reagent was only 95 : 5 pure. How does that change the result for an alcohol that is in truth enantiomerically pure? | Honors
: The impure reagent gives 5% of the ester with the wrong reagent center. This ester is the *enantiomer* of the one that the other alcohol would give, so its signals fall on the same place. You would read 95 : 5, an ee of **90%** instead of 100%.
? Two diastereomers of 1,3-dimethylcyclohexane: which one gives the more complicated signal for the {CH2} between the two CH groups (C2)? | Honors
: In the *cis* isomer both {CH3} are equatorial, and a mirror plane runs through C2 and its two H. One H is axial, one equatorial: **diastereotopic, two signals**. In the *trans* isomer the ring flip exchanges the two H of C2, so they give **one** signal.
? An epoxide {C4H8O} has two equal {CH3} doublets and a CH signal. The CH carbons show *J*(H,H) = 2.1 Hz in a satellite spectrum. Did it come from *cis*- or *trans*-2-butene? | Honors
: 2.1 Hz is *trans*. The epoxide keeps the geometry of the alkene (Chapter 11), so it came from ***trans*-2-butene**.
