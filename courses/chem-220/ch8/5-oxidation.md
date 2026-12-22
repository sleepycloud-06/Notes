# Adding oxygen, and cutting the bond | Solomons 8.15–8.16 · oxidation of alkenes

## Two OH groups on the same side | Solomons 8.15
Osmium tetroxide, {OsO4}, lays two of its oxygens across a double bond in one step. The result is a five-membered ring, an osmate ester. Sodium bisulfite then cuts the metal off and leaves two OH groups.

!draw C1=CCCCC1 ->{OsO4} O=[Os]1(=O)OC2CCCCC2O1{osmate ester} ->{NaHSO3 | H2O} O[C@H]1CCCC[C@H]1O{cis}

Both oxygens come from the same reagent on the same face, so this is a **syn** addition, and rings give ***cis* diols**. Compare that with bromine, which gives *trans*. Cold, dilute, basic {KMnO4} does the same but is harder to control.

The shape of an open-chain alkene again decides the product, only the other way round from bromine:

!draw C/C=C\C{cis} ->{1. OsO4 / 2. NaHSO3, H2O} C[C@H](O)[C@H](O)C{meso}
!draw C/C=C/C{trans} ->{1. OsO4 / 2. NaHSO3, H2O} C[C@H](O)[C@@H](O)C + C[C@@H](O)[C@H](O)C{racemic}

## Cutting a double bond: ozone | Solomons 8.16
Ozone goes further. It breaks *both* bonds of the C=C and puts an oxygen on each end. The mechanism is not needed here, only the outcome, and that is easy to draw: erase the double bond and write =O on both carbons.

!draw CC=C(C)C ->{1. O3 / 2. Me2S} CC=O{an aldehyde} + CC(C)=O{a ketone}

Dimethyl sulfide, {Me2S}, takes care of leftover oxygen, so that aldehydes survive.

A ring does not fall into two pieces. It opens into one chain with a C=O at each end:

!draw CC1=CCCCC1 ->{1. O3 / 2. Me2S} CC(=O)CCCCC=O

## Cutting it harder: hot permanganate | Solomons 8.16
Hot {KMnO4} also cuts the double bond, but it is a stronger oxidant. It does not stop at aldehydes. Any carbon that still has a hydrogen is oxidized further:

!copy
| End of the double bond | {O3}, then {Me2S} | Hot {KMnO4} |
|---|---|---|
| {=CR2} | ketone | ketone |
| =CHR | aldehyde | carboxylic acid |
| {=CH2} | formaldehyde, {CH2O} | {CO2} |

!draw CC=C(C)C ->{KMnO4 | heat} CC(=O)O + CC(C)=O

## Reading it backwards | Solomons 8.16
Cleavage was once the main tool for finding out where a double bond is. Take the pieces, remove the two oxygens, and join the carbons with a double bond.

### Worked example: Ozonolysis of an alkene gives only butanone. What was it?
!draw CCC(C)=O{butanone}
Only one product means that both halves were the same. Take two copies, face the C=O groups toward each other, erase the oxygens and join: 3,4-dimethyl-3-hexene. (Ozonolysis cannot tell whether it was E or Z.)

!draw CCC(C)=C(C)CC

## One more: a carbon atom | Solomons 8.14, optional
Diiodomethane with a zinc–copper couple adds a {CH2} to a double bond and makes a **cyclopropane**. Both new bonds form at once, so *cis* groups stay *cis*:

!draw C1=CCCCC1 ->{CH2I2 | Zn(Cu)} C1CCC2CC2C1

## Common confusions | why each one is tempting
- **Mixing up cold and hot permanganate.** Cold gives a diol. Hot cuts the bond.
- **Drawing two molecules from a ring.** There is one chain with two C=O groups.
- **Losing or adding a carbon.** Number the carbons before you cut and check them afterwards.

## [copy] In your notebook | drawings first, then the why
### Oxidations (wide)
!draw C1=CCCCC1 ->{1. OsO4 / 2. NaHSO3, H2O} O[C@H]1CCCC[C@H]1O{cis diol}
!draw CC=C(C)C ->{1. O3 / 2. Me2S} CC=O + CC(C)=O
!draw CC=C(C)C ->{KMnO4 | heat} CC(=O)O + CC(C)=O
{OsO4} :: two OH, same side
{O3}, {Me2S} :: cut, and write =O on both carbons
hot {KMnO4} :: cut; aldehydes go on to acids, {=CH2} to {CO2}
backwards :: remove both O, join with C=C

## [practice] Check yourself | try first, then open the answer
? What does 1-hexene give with (a) ozone, then {Me2S}, (b) hot {KMnO4}?
: (a) Pentanal and formaldehyde. (b) Pentanoic acid and {CO2}. Either way the chain loses one carbon.
!draw CCCCC=O{(a)} + CCCCC(=O)O{(b)}
? An alkene gives nothing but hexanedial, {OHC(CH2)4CHO}, on ozonolysis. Which one?
: A single product with two aldehyde groups means a ring. Join the two ends: cyclohexene.
? Which reagent turns cyclopentene into the *cis* diol, and which into the *trans* dibromide?
: {OsO4}, then {NaHSO3}, for the *cis* diol. {Br2} in {CH2Cl2} for the *trans* dibromide.
? You want *meso*-2,3-butanediol. From which 2-butene, with {OsO4}?
: From *cis*. Syn addition to the *cis* alkene keeps the two halves mirror images of each other.
