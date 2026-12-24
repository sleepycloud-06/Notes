# Taking the ring apart, gently | Solomons 15.15, Honors · Birch reduction, directed metalation

## All or a little | Solomons 15.15
**{H2}, Ni, high pressure:** benzene goes all the way to cyclohexane. You cannot stop at the diene, because dienes react faster than benzene.

**The Birch reduction** adds just *two* H, and leaves two C=C that do *not* touch each other: **1,4-cyclohexadiene**. Reagents: sodium or lithium in liquid ammonia, with an alcohol.

!draw c1ccccc1 ->{Na, NH3 (liquid) | CH3CH2OH} C1=CCC=CC1

## How it works | Solomons 15.15
It is the same dance as in the reduction of alkynes to *trans* alkenes (Chem 220, Chapter 7): *electron, proton, electron, proton*.
1. Sodium gives an electron to the ring: a **radical anion**. (The blue color of the solution is electrons in ammonia.)
2. The alcohol gives {H^+}: a radical.
3. A second electron: a carbanion, spread over three carbons.
4. A second {H^+}, at the *middle* carbon.
!draw C1=CC=CC=C1 ->{+ e^−} [CH-]1C=C[CH]C=C1{Radical anion} ->{ROH} [CH]1C=CCC=C1{Radical}

!draw [CH]1C=CCC=C1 ->{+ e^−} [CH-]1C=CCC=C1{Anion} ->{ROH} C1C=CCC=C1{1,4-Diene}

Why do you get the 1,4-diene and not the more stable 1,3-diene? The last anion carries its largest charge on the middle carbon, and the proton goes there. The reaction is under *kinetic control*. (The book calls the full reason open.)

## Where do substituents end up? | Solomons 15.15
!copy
| Group | Its carbon | Example |
|---|---|---|
| **Donor:** OR, alkyl, {NR2} | Stays *sp*^2, on a C=C | Anisole gives 1-methoxy-1,4-cyclohexadiene |
| **Acceptor:** {CO2H}, C=O | Becomes *sp*^3 | Benzoic acid gives 2,5-cyclohexadienecarboxylic acid |

!draw COc1ccccc1 ->{Li, NH3 | ROH} COC1=CCC=CC1 ->{H3O^+} O=C1C=CCCC1{2-Cyclohexenone}
!draw O=C(O)c1ccccc1 ->{1. Na, NH3, ROH / 2. H3O^+} O=C(O)C1C=CCC=C1

*Memory:* the reduction avoids putting a minus next to a donor, and likes to put it next to an acceptor.

**The first line is a gem.** An aromatic ether becomes a **cyclohexenone**. The enol ether turns into a ketone in acid, and the C=C moves into conjugation. This is how the first birth control pills were made from the aromatic steroid estrone.

### Worked example: Birch, then ozone
Toluene gives 1-methyl-1,4-cyclohexadiene. {O3} and {(CH3)2S} cut both C=C. The fragments are {OHC–CH2–CHO} and {CH3–CO–CH2–CHO}. If you are given these fragments, put them back together, and you can tell where the {CH3} group was.

## Lithium goes next door | Honors · Directed *ortho* metalation
Electrophilic substitution of anisole gives mostly *para*. Suppose you want *only* ***ortho***. Use a strong base instead: butyllithium. The oxygen holds the lithium, and the base takes the H right next to it. The aryllithium then reacts with any electrophile:
!draw COc1ccccc1 ->{BuLi | THF} COc1ccccc1[Li] ->{1. DMF / 2. H3O^+} COc1ccccc1C=O{Only ortho}

Good directors are {OCH3}, {CONR2}, {OCONR2} and {SO2NR2}: a lone pair that can hold lithium, and a pull that makes the H more acidic. It is a completely different logic from sections 4 and 5: *acid–base chemistry*, not cations.

## Putting a CHO on the ring | Honors
There is no stable formyl chloride for a Friedel–Crafts reaction. Other ways:
- **Gattermann–Koch:** CO, HCl, {AlCl3} (alkylbenzenes).
- **Vilsmeier:** DMF and {POCl3}, for rich rings such as anilines, phenol ethers and pyrroles.
- **Lithium + DMF**, as above.

## Common confusions | Why each one is tempting
- **Birch gives the conjugated diene.** 1,4, not 1,3.
- **The donor ends on the *sp*^3 carbon.** Donors stay on a C=C.
- **{H2}, Pd reduces only the ring’s side groups.** Normally right at 1 atm. The ring needs pressure.
- **BuLi adds to anisole.** It takes an H.

## [copy] In your notebook
### Birch (wide)
!draw COc1ccccc1 ->{Li, NH3 | ROH} COC1=CCC=CC1 ->{H3O^+} O=C1C=CCCC1
!draw O=C(O)c1ccccc1 ->{1. Na, NH3, ROH / 2. H3O^+} O=C(O)C1C=CCC=C1
Order :: e^−, {H+}, e^−, {H+}
Donor :: Stays on a C=C
Acceptor :: Goes to an *sp*^3 carbon
### Honors
BuLi + anisole :: Only *ortho* H; then any electrophile

## [practice] Check yourself | Try first, then open the answer
? Draw the Birch products of (a) toluene (b) 1,4-dimethylbenzene (c) 4-methylanisole (d) sodium benzoate, after acid.
: Donors stay on the C=C carbons, {CO2−} goes to an *sp*^3 carbon.
!draw CC1=CCC=CC1 // (a)
!draw CC1=CCC(C)=CC1 // (b)
!draw COC1=CCC(C)=CC1 // (c)
!draw O=C(O)C1C=CCC=C1 // (d)
? The Birch product of an aromatic hydrocarbon {C8H10} gives, with {O3} and then {(CH3)2S}, only one compound, {CH3COCH2CHO}. What was the hydrocarbon?
: Two molecules of it from one diene. Joining them gives 1,4-dimethyl-1,4-cyclohexadiene. So: ***p*-xylene**.
? How do you make 3-ethyl-2-cyclohexenone from an aromatic ether?
: Birch reduction of 3-ethylanisole, then acid. The C=C of the enone ends between C2 and C3, and C3 carries the ethyl group.
!draw CCc1cccc(OC)c1 ->{1. Li, NH3, ROH / 2. H3O^+} CCC1=CC(=O)CCC1
? Anisole should get a {CO2H} group (a) only *ortho* (b) mainly *para*. Suggest a way for each. | Honors
: (a) BuLi, then {CO2}, then {H3O+}. (b) {Br2} (*para*), then Mg, {CO2}, {H3O+}. Or acetylate and oxidize with {NaOCl}.
