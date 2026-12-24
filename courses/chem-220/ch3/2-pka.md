# pK_a: a number for acid strength | Solomons 3.5 · The most useful table in the course

## Where the number comes from | Solomons 3.5
Put an acid HA into water and an equilibrium sets in: some of it hands its proton to water, and some does not. The **acidity constant** K_a measures how much does. A strong acid has a large K_a, a weak one a tiny one.

!eq HA + {H2O} <=> {H3O+} + {A−}     K_a = [{H3O+}][{A−}] / [HA]

These constants run from about 10^10 to 10^{−50}, which is awkward to write. So we take the logarithm and change the sign:

!copy **pK_a = −log K_a**     smaller pK_a = stronger acid

Each step of 1 in pK_a is a factor of *ten* in strength. Acetic acid (4.76) and ethanol (16) differ by about 11 units, so acetic acid is a hundred billion times stronger.

## Landmarks
Nobody remembers fifty values. Learn a handful as landmarks and place everything else between them. For most purposes you only need to know the order and the rough distance.

!copy
| Acid | pK_a | Its conjugate base |
|---|---|---|
| # Strong acids |
| HI, HBr, HCl | −10, −9, −7 | {I−}, {Br−}, {Cl−}: hardly basic at all |
| {H3O+} | −1.7 | Water |
| # Weak acids |
| Carboxylic acids | 4 to 5 | Carboxylate |
| {H2CO3} | 6.4 | Bicarbonate, {HCO3−} |
| {NH4+}, {RNH3+} | 9.2, 10.6 | Ammonia, amines |
| Phenol | 10 | Phenoxide |
| Water, alcohols | 15.7, 16 to 18 | {HO−}, {RO−} |
| # Very weak acids |
| C–H next to a C=O | About 19 | Enolate |
| Terminal alkyne | 25 | Acetylide |
| {H2} | 35 | Hydride, as in NaH |
| {NH3} | 38 | {NH2−}, as in {NaNH2} |
| Alkene C–H, alkane C–H | 44, 50 | Vinyl and alkyl anions, as in RLi |

Three landmarks carry most of the weight: **5** for carboxylic acids, **16** for water and alcohols, and **25** for terminal alkynes. The bottom of the table shows something we rarely say aloud: a C–H bond *is* an acid. It is only a hopeless one, unless something helps it.

## Reading the table backwards: strength of bases
If an acid gives up its proton easily, its conjugate base does not want it back. So **the stronger the acid, the weaker its conjugate base**, and the other way round. There is no separate table for bases. To judge a base, look up its *conjugate acid*.

{Cl−} belongs to HCl (−7), so it is a miserable base. {NH2−} belongs to {NH3} (38), so it is a ferocious one. {CH3O−} belongs to methanol (16) and lies in between.

### Worked example: Which is the stronger base, {CH3NH2} or {CH3O−}?
Compare conjugate acids. {CH3NH3+} has a pK_a of 10.6 and {CH3OH} one of 15.5. Methanol is the weaker acid, so its conjugate base, methoxide, is the stronger base, by about five powers of ten.

## Common confusions | Why each one is tempting
- **Mixing up {NH4+} and {NH3}.** Ammonia appears twice in the table: as a *base* it belongs to {NH4+} (9.2), and as an *acid* it has a pK_a of 38. Always ask which proton is leaving.
- **"A high pK_a means a strong base."** The number belongs to the acid. It is the *conjugate base* that is strong.

## [copy] In your notebook | What to write down by hand
### Landmarks
HCl :: −7
{H3O+} :: −1.7
{RCO2H} :: 5
{RNH3+}, phenol :: 10
Water, ROH :: 16
C–H next to C=O :: 19
RC≡CH :: 25
{H2}, {NH3} :: 35, 38
Alkene, alkane :: 44, 50
### How to use them
Stronger acid :: Lower pK_a; one unit is a factor of 10
Strength of a base :: Look up its conjugate acid: the higher that pK_a, the stronger the base

## [practice] Check yourself | Try first, then open the answer
? Put in order of increasing base strength: {CH3CO2−}, {NH2−}, {Br−}, {CH3CH2O−}.
: Conjugate acids: acetic acid 4.8, {NH3} 38, HBr −9, ethanol 16. So {Br−} < {CH3CO2−} < {CH3CH2O−} < {NH2−}.
? How much stronger an acid is phenol (10) than cyclohexanol (18)?
: Eight units, so 10^8, a hundred million times. Section 4 explains why.
? Ammonia can give a proton or take one. Which pK_a do you use for each?
: Giving a proton: {NH3} -> {NH2−}, pK_a 38. Taking one: {NH3} -> {NH4+}, and the acid is then {NH4+} with 9.2.
