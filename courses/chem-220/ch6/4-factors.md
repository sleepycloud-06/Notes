# What decides the speed | Solomons 6.13 · Four dials you can turn

## Dial 1: the substrate | Solomons 6.13
The two mechanisms want opposite things from the carbon. S_N2 needs *space* behind it. S_N1 needs *support* for a positive charge. More carbon groups take away space and give support, so the preference flips as you go from methyl to tertiary:

!copy
| Substrate | S_N2 | S_N1 |
|---|---|---|
| Methyl | Fastest | Never |
| 1° | Fast | Never, unless allylic or benzylic |
| 2° | Slow but possible | Slow but possible |
| 3° | Never | Fast |
| Allylic, benzylic | Very fast | Very fast |
| Vinylic, aryl | Never | Never |

Secondary halides sit in the middle. For them the other three dials decide.

## Dial 2: the nucleophile | Solomons 6.13
It matters only for S_N2, because in S_N1 it comes after the slow step. Three rules let you compare two nucleophiles:

1. **An anion beats its own conjugate acid.** {HO−} is stronger than {H2O}, and {RO−} stronger than ROH.
2. **If the same atom attacks, the stronger base is the better nucleophile.** {RO−} > {HO−} > {RCO2−} > ROH > {H2O}.
3. **Down a column, in water or alcohols, larger is better.** {I−} > {Br−} > {Cl−} > {F−}, and {HS−} > {HO−}. A large atom has soft, loosely held electrons, and it carries fewer solvent molecules around with it.

Rule 3 is a surprise, because iodide is the *weakest* base of the four. Basicity and nucleophilicity are related, but they are not the same thing. Basicity says how an equilibrium with a proton ends. Nucleophilicity says how *fast* carbon is attacked.

Bulk spoils a nucleophile. *tert*-Butoxide is a strong base, but too fat to squeeze in behind a carbon. It takes protons from the outside of a molecule instead.

## Dial 3: the solvent | Solomons 6.13
**Protic solvents** (water, alcohols, acetic acid) wrap anions in a shell of hydrogen bonds. That is bad for S_N2, because the nucleophile has to shed this shell before it can attack. It is good for S_N1, because the shell helps the leaving group to leave, and the solvent's lone pairs support the cation. S_N1 needs this help: without a polar protic solvent, a halide will not fall apart into ions.

**Polar aprotic solvents** (acetone, DMSO, DMF, acetonitrile) hold on to the metal cation through their oxygen or nitrogen but have no hydrogen to offer the anion. The nucleophile is left "naked" and highly reactive. An S_N2 reaction can become up to a million times faster.

### Worked example: The same halide, two solvents
(R)-2-Bromooctane reacts with a nucleophile once in DMSO and once in methanol. In DMSO the product is almost completely inverted. In methanol a good part of it is racemized. What is going on?

DMSO is polar aprotic. It takes care of the metal cation and leaves the nucleophile free to attack from behind: **S_N2**, with inversion. Methanol is protic. It hangs on to the nucleophile and slows it down, and at the same time it helps bromide to leave. So in some of the molecules a flat cation has time to form: **S_N1**, with racemization. A secondary carbon allows both.

## Dial 4: the leaving group | Solomons 6.13
This one helps both mechanisms, because the bond to the leaving group breaks in the slow step of each. {I−} > {Br−} > {Cl−} >> {F−}. If a reaction is too slow, a better leaving group is the first thing to try.

## Side by side
!copy
| | S_N2 | S_N1 |
|---|---|---|
| Steps | One | Two or three |
| Rate | k [RX][Nu] | k [RX] |
| Substrate | Methyl > 1° > 2° | 3° > 2°; allylic, benzylic |
| Nucleophile | Must be strong | Weak is fine |
| Solvent | Polar aprotic | Polar protic |
| Shape | Inversion | Racemization |
| Rearrangement | Never | Possible |

## Common confusions | Why each one is tempting
- **"The strongest base is always the best nucleophile."** True for the same atom, false down a column and for bulky bases.
- **"Polar solvents are good for everything."** Ask whether the solvent has an O–H or N–H. That one detail reverses the effect.
- **"DMSO contains hydrogens, so it is protic."** They sit on carbon. Only H on O or N counts.

## [copy] In your notebook | What to write down by hand
### Four dials
Substrate :: S_N2 wants space (methyl, 1°); S_N1 wants a stable cation (3°, allylic, benzylic)
Nucleophile :: Matters for S_N2 only; strong and slim
Solvent :: Aprotic (acetone, DMSO, DMF) for S_N2; protic (water, alcohols) for S_N1
Leaving group :: {I−} > {Br−} > {Cl−}, for both
### Nucleophile strength
In water or alcohol :: {HS−}, {CN−}, {I−} > {HO−} > {Br−} > {Cl−} > ROH
Same atom :: Follows basicity
Bulky :: *tert*-Butoxide is a base, not a nucleophile

## [practice] Check yourself | Try first, then open the answer
? Which is the better nucleophile in methanol: {CH3S−} or {CH3O−}? {CH3CO2−} or {CH3O−}?
: {CH3S−}, because sulfur is below oxygen and larger. {CH3O−}, because the same atom attacks and methoxide is the stronger base.
? 1-Bromobutane reacts with sodium azide much faster in DMSO than in methanol. Explain in two sentences.
: Methanol surrounds the azide ion with hydrogen bonds, which must be broken before it can attack. DMSO holds only {Na+} and leaves azide free.
? *tert*-Butyl bromide reacts with water thousands of times faster in a water-rich mixture than in one that is mostly acetone. Which mechanism is this, and why does water help?
: S_N1. In the slow step a neutral molecule turns into two ions. Water surrounds both, bromide with hydrogen bonds and the cation with its lone pairs, and so it lowers the hill.
? How could you push a secondary halide toward S_N2? Name three changes.
: Use a strong nucleophile that is not a strong base, use a polar aprotic solvent such as acetone, and choose a better leaving group (iodide or tosylate). Keep the temperature low as well. Heat favors elimination, as Chapter 7 shows.
