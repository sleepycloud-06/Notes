# Tosylates and their relatives | Solomons 11.10–11.11 · A leaving group made to order

## Turning OH into something that leaves gladly | Solomons 11.10
Sulfonic acids are very strong acids, so their anions are very weak bases, and weak bases are good leaving groups. An alcohol becomes a **sulfonate ester** with a sulfonyl chloride and pyridine:

!draw CC(C)O{lp 3:2} + CS(=O)(=O)Cl ->{pyridine} CC(C)OS(C)(=O)=O{A mesylate} + [Cl-] | 0:3>1:1 1:1-4>1:4

!copy
| Name | Reagent | Group on oxygen | Short | Leaves |
|---|---|---|---|---|
| Tosylate | *p*-Toluenesulfonyl chloride, TsCl | {SO2C6H4CH3} | OTs | Well |
| Mesylate | Methanesulfonyl chloride, MsCl | {SO2CH3} | OMs | Well |
| Triflate | Triflic anhydride, {Tf2O} | {SO2CF3} | OTf | Extremely well |

A triflate leaves about 10^4 to 10^5 times faster than a tosylate, because three fluorines spread the charge even further.

Two points decide everything:

- **Step 1 does not touch the carbon.** The O–H bond breaks, not the C–O bond. The configuration is **retained**.
- **Step 2 is an ordinary S_N2** with whatever nucleophile you like, also basic ones such as {CN−}, {N3−} or {RS−}: **inversion**.

!draw CC[C@@H](C)O{(R)} ->{TsCl | pyridine} CC[C@@H](C)OS(=O)(=O)c1ccc(C)cc1{(R), a tosylate}
!draw CC[C@@H](C)[OTs]{(R)-Tosylate} ->{NaCN | DMSO} CC[C@H](C)C#N{Inverted; at -1.73,0 -.87,-.5 0,0 .87,-.5 0,1 0,2}

A tosylate behaves like a very good bromide. It also undergoes E2 with a strong base, with the same rules: bulky base, less substituted alkene.

### Worked example: Both enantiomers from one alcohol
You have (*R*)-2-octanol. Make (*S*)-2-octyl azide, and make (*R*)-2-octyl azide.

**One inversion:** tosylate, then {NaN3}. O and N both rank first, so *R* becomes ***S***.
!draw CCCCCC[C@@H](C)O{(R)} ->{1. TsCl, pyridine / 2. NaN3, DMF} CCCCCC[C@H](C)[N3]{(S)}

**Two inversions:** first turn the alcohol into the bromide with {PBr3} (inversion), then azide (inversion). Twice reversed is as before: ***R***.
!draw CCCCCC[C@@H](C)O{(R)} ->{PBr3} CCCCCC[C@H](C)Br{(S)}

!draw CCCCCC[C@H](C)Br ->{NaN3 | DMF} CCCCCC[C@@H](C)[N3]{(R)}

So with one alcohol you hold both enantiomers of the product in your hand. Count the inversions.

## {POCl3}: a mild way to an alkene | Solomons 11.11
Dehydration with hot {H2SO4} goes through a cation and destroys sensitive molecules. **{POCl3} in pyridine** does it at 0 °C. The oxygen attacks phosphorus and becomes –{OPOCl2}, a very good leaving group. Pyridine then takes a hydrogen on the next carbon, and the group leaves at the same moment:

!draw CC1(CCCCC1)O ->{POCl3 | pyridine, 0 °C} CC1=CCCCC1

This is an **E2** reaction. So there is no cation, no rearrangement, and the H and the leaving group must be *anti*. On a ring that decides which alkene can form at all.

## Inversion in one flask: Mitsunobu | Honors
Often you want to turn an alcohol into its mirror form, or into an ester or azide with inversion, without making a tosylate first. The **Mitsunobu reaction** does it at room temperature: an acidic nucleophile (such as a carboxylic acid), {Ph3P}, and diethyl azodicarboxylate, DEAD.

!draw CCC(C)O ->{Ph3P, DEAD} CCC(C)[OPPh3+] ->{RCO2^−} CCC(C)OC(=O)[R]{Inverted} + O=[PPh3]

1. {Ph3P} adds to DEAD. The product takes the acidic H of the acid.
2. The alcohol attacks phosphorus. Now the oxygen carries {Ph3P^+}, one of the best leaving groups there is.
3. The carboxylate attacks carbon from behind: S_N2, inversion. {Ph3P=O} leaves.

The driving force is again the P=O bond, and DEAD takes up the two hydrogens. The nucleophile needs a p*K*_a below about 11 to 13, or step 1 does not work.

### Worked example: Turning *trans* into *cis*
How do you make *cis*-4-methylcyclohexanol from the *trans* isomer?

!draw C[C@@H]1CC[C@@H](O)CC1{Trans} ->{PhCO2H / Ph3P, DEAD} C[C@@H]1CC[C@H](OC(=O)[Ph])CC1{Cis, inverted}

!draw C[C@@H]1CC[C@H](OC(=O)[Ph])CC1 ->{NaOH | H2O} C[C@@H]1CC[C@H](O)CC1{Cis}

The second step breaks the ester at the C=O (Chapter 17), not at the ring carbon, so the configuration stays.

## Common confusions | Why each one is tempting
- **Inverting the center when making the tosylate.** Only O–H breaks. The wedge stays a wedge.
- **Using TsCl on a tertiary alcohol to get S_N2.** Still tertiary, still impossible. You get E2 or E1.
- **Acid plus cyanide.** With a tosylate no acid is needed. That is the whole point.
- **"{POCl3} gives the Zaitsev product, always."** It is E2: first the *anti* rule, then Zaitsev.

## [copy] In your notebook
### Alcohol, sulfonate, product (wide)
!draw CC[C@@H](C)O ->{TsCl | pyridine: retention} CC[C@@H](C)[OTs] ->{Nu^−: inversion} CC[C@H](C)[Nu]

OTs, OMs, OTf :: Anions of strong acids, so they leave; OTf fastest
Count :: One S_N2 inverts, two restore
### Alkene without a cation
!draw CC1(CCCCC1)O ->{POCl3 | pyridine} CC1=CCCCC1

### Honors
Mitsunobu :: ROH + acid H–Nu, {Ph3P}, DEAD: inversion in one flask

## [practice] Check yourself | Try first, then open the answer
? (*S*)-2-Butanol is converted with MsCl and pyridine, then with NaSH. Give the product with its configuration.
: Mesylate: still *S*. S_N2 with {HS−}: inversion. S ranks first, as O did: **(*R*)-2-butanethiol**.
? How could you prove with {^{18}O} that the C–O bond survives when a tosylate is made?
: Use an alcohol with {^{18}O} in the OH. If the tosylate still contains all of the {^{18}O} (seen in the mass spectrum), the C–O bond was not broken. If TsO had replaced OH at carbon, the label would be gone.
? *cis*-4-*tert*-Butylcyclohexanol and *trans*-4-*tert*-butylcyclohexanol are both treated with TsCl and then with *t*-BuOK. One tosylate eliminates much faster. Which one, and why?
: E2 needs H and OTs *anti*, which in a chair means both axial. In the ***cis*** isomer the OTs is axial while the *tert*-butyl group sits equatorial: ready to go. In the *trans* isomer the OTs is equatorial and would have to go through a very bad conformation.
!draw CC(C)(C)[C@H]1CC[C@@H]([OTs])CC1{Cis} ->{t-BuOK} CC(C)(C)C1CC=CCC1

? Turn (*R*)-2-hexanol into (*S*)-2-hexanol. Give two routes. | Honors
: **Mitsunobu:** benzoic acid, {Ph3P}, DEAD, then NaOH in water. Or: **TsCl**, pyridine, then acetate {CH3CO2−} in DMF (inversion), then NaOH in water. Hydroxide itself is a poor choice for the S_N2 step at a secondary carbon, because it gives much E2.
