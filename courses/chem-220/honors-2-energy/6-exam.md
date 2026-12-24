# Exam-style problems | Honors level · Modelled on the challenge problems of Solomons and on common honors questions

## How to use this section
I have not seen an exam of the honors section. These problems follow the challenge problems of the textbook (code `S6.36` and so on) and questions that are common in honors courses. Have a calculator at hand, but always estimate first: one factor of ten is 1.36 kcal/mol.

## [copy] What a full answer contains
### Data
What changes, what stays :: Compare two lines of a table that differ in *one* thing
Then the law :: Order in each partner, then the mechanism
### Diagrams
Slow step :: The highest top, measured from the lowest valley *before* it
Never :: Compare heights from different starting levels
### Curtin–Hammett
First :: Is the exchange faster than the reaction?
Then :: Only ΔΔG^‡
### Evidence
Say what is ruled out :: "this excludes S_N2, because …"

## [practice] Problems
? {(C6H5)2CHCl} reacts in aqueous acetone. Relative rates: no salt 1.0; with NaCl 0.7; with {NaNO3} 1.1; with {NaN3} 1.1, but now the main product is the azide. Explain every number and give the mechanism. | like S6.36
: **S_N1.** {NaN3} is a strong nucleophile. It does not change the rate much but catches most of the cations: so they form first and are caught later. NaCl slows the reaction: the cation lives long enough to go back with chloride (common ion). {NaNO3} shows the general effect of a salt. Ions around make the solution more polar and help the C–Cl bond to break a little.
? (+)-1-Phenyl-2-propanol ([α] = +33°) is turned into its tosylate with TsCl and pyridine, then with acetate into an ester, and the ester is split by {HO−} to the alcohol again. The alcohol now has [α] = −32°. In which step was the center turned over? How do you know? | like S6.45
: Not in step 1: the O–H bond breaks, no bond at the center. Not in step 3: {HO−} attacks the C=O, and again the C–O bond at the center stays. So it is **step 2**, acetate against tosylate, an S_N2 with **inversion**. (In 1923 this was the proof that S_N2 inverts.)
!draw C[C@H](O)Cc1ccccc1{(S), +33°} ->{TsCl | pyridine} C[C@H]([OTs])Cc1ccccc1

!draw C[C@H]([OTs])Cc1ccccc1 ->{CH3CO2^−} C[C@@H]([OAc])Cc1ccccc1{Inverted} ->{HO^−} C[C@@H](O)Cc1ccccc1{(R), −32°}

? Read this diagram (kcal/mol). (a) Which step is the slow one? (b) Which intermediate is present in the larger amount during the reaction? (c) Estimate the half-life at 25 °C. (d) Is the first step a fast balance?
!draw energy 0:A 13:TS1 7:B 19:TS2 3:C 14:TS3 -8:D
: (a) **B -> C**: TS2 is the highest top, 19 above A. (b) C lies lower than B, but its amount is still tiny: 3 kcal/mol above A means less than 1%, and it is used up with a hill of only 11. (c) 19 kcal/mol: between 2 seconds (18) and 1 minute (20), about **10 s**. (d) Yes: B goes back over 13 − 7 = 6, forward over 12. Going back is far faster.
? Two epoxides, P (90%) and Q (10%), turn into each other quickly in base. Thiophenoxide opens Q 100 times faster than P at equal concentrations. What is the ratio of the two products? Check your answer with energies. | Honors
: Rate for Q: 0.10 × 100 = 10. Rate for P: 0.90 × 1 = 0.90. **11 : 1** for the product from Q. Energies: Q lies 1.36 × log 9 = 1.3 higher, and its hill is 1.36 × 2 = 2.7 lower. Its top is therefore 2.7 − 1.3 = 1.4 lower, and 10^{1.4/1.36} = 11.
? {(CD3)3CCl} loses chloride in water 2.4 times more slowly than {(CH3)3CCl}, although no C–D bond breaks in the slow step. Explain the size of this effect. (Hint: there are nine D.) | Honors
: Hyperconjugation. In the transition state the C–H bonds next door give electrons to the growing empty orbital and get weaker. A weaker bond has less zero-point energy, and C–H gains more from this than C–D, about 10% per D. For nine of them 1.1^9 = **2.4**. A secondary isotope effect, and good evidence for a cation.
? A reaction has ΔG^‡ = 24.0 kcal/mol at 25 °C and a small ΔS^‡. You want it to be finished (seven half-lives) within one hour. Is it enough to heat to 60 °C? Use *k* = 2 × 10^{10} × T × 10^{−ΔG^‡/(0.00458 T)}. | Honors
: T = 333 K: 0.00458 × 333 = 1.525. 24.0/1.525 = 15.74. *k* = 2 × 10^{10} × 333 × 10^{−15.74} = 1.2 × 10^{−3} s^{−1}. Half-life 0.69/*k* = 570 s, about 10 minutes. Seven of them: 67 minutes. **Almost.** 65 °C is enough.
? Which experiment decides? (a) Does the addition of HBr to an alkene begin with {H+} or with {Br−}? (b) Is a 1,2-shift of {CH3} part of the slow step, or does it come later? (c) Do H and Br leave together, or does the halide leave first? | Honors
: (a) Rate law cannot (both are HBr). Compare alkenes: more alkyl groups make it faster, so plus builds up on carbon, {H+} first. (b) Label the {CH3} with {^{13}C} or {CD3}: an isotope effect or a change of rate appears only if it moves in the slow step. (c) *k*_H/*k*_D at the neighboring carbon: about 7 for E2, about 1 for E1. The rate law with the base helps as well.
