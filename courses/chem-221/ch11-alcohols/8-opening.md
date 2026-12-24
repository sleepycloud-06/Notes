# Opening epoxides | Solomons 11.15–11.16 · which carbon is attacked?

## Why this ether is different | Solomons 11.15
An ordinary ether needs hot HBr. An epoxide opens with almost everything, even with bases. The reason is **strain**. The angles in the ring are 60° instead of 109°, and opening it releases about 27 kcal/mol. The leaving group is still an alkoxide, but now it is worth it.

There are two ways, and they attack *different* carbons. This is the most important point of the chapter.

## Way 1: a strong nucleophile, no acid | Solomons 11.15
The nucleophile attacks by plain S_N2. It goes to the **less substituted** carbon, because there is more room, and from behind. The alkoxide that forms picks up a proton from the solvent or in the workup.

!draw C[O-]{lp 1:3} + C1OC1(C)C{lp 1:2} -> COCC(C)(C)[O-]{lp 6:3} ->{CH3OH} COCC(C)(C)O | 0:1>1:0 1:0-1>1:1

Nucleophiles: {HO−}, {RO−}, {RS−}, {NH3} and amines, {CN−}, {N3−}, alkynides, and also Grignard reagents and {LiAlH4} (Chapter 12).

## Way 2: a weak nucleophile and acid | Solomons 11.15
Acid puts a proton on the oxygen. Now the ring pulls hard on both C–O bonds, and they begin to stretch. The bond to the **more substituted** carbon stretches further, because this carbon bears positive charge better. The nucleophile attacks where the charge is:

!draw CO{lp 1:2} + C1[OH+]C1(C)C{lp 1:1; tag 2:δ+} -> C[OH+]C(C)(C)CO ->{− H^+} COC(C)(C)CO | 0:1>1:2 1:1-2>1:1

It is a mixture of S_N1 and S_N2. The *place* is chosen as in S_N1 (more substituted), but the *direction* is that of S_N2: from behind, with **inversion**. There is no free cation, because the C–O bond is still partly there. You know this picture already: a bromonium ion is opened by water in exactly the same way (Chem 220, Chapter 8).

!copy
| | Basic: strong Nu, no acid | Acidic: weak Nu, {H^+} |
|---|---|---|
| Attack on | less substituted C | more substituted C |
| Reason | room | positive charge |
| Direction | from behind | from behind |
| Examples | {CH3ONa}, {NH3}, NaCN | {H3O+}, {CH3OH}/{H^+}, HBr |

If both carbons are secondary or primary, the acidic way is less clear, and mixtures form. If one carbon is tertiary or benzylic, it wins in acid.

### Worked example: One epoxide, two products
!draw C[C@]12CCCC[C@H]1O2 ->{CH3ONa | CH3OH} C[C@]1(O)CCCC[C@@H]1OC
!draw C[C@]12CCCC[C@H]1O2 ->{H2SO4 (cat.) | CH3OH} C[C@]1(OC)CCCC[C@@H]1O
Base: methoxide attacks the CH, and the OH ends up on the tertiary carbon. Acid: methanol attacks the tertiary carbon, and the OH ends up on the CH. In *both* products OH and {OCH3} are ***trans***, because the attack comes from behind.

## *Anti* diols | Solomons 11.16
Open an epoxide with water, by either way, and you get a 1,2-diol whose OH groups came from opposite faces:

!draw C1CCCC=C1 ->{mCPBA} C1CC[C@H]2O[C@H]2C1 ->{H3O^+} O[C@H]1CCCC[C@@H]1O{trans, racemic}
!draw C1CCCC=C1 ->{1. OsO4 / 2. NaHSO3} O[C@H]1CCCC[C@H]1O{cis, meso}

Together with {OsO4} you can now make *both* diols from one alkene. In open chains you have to think in one more step: *syn* addition to a *cis* alkene gives *meso*, *anti* addition to a *cis* alkene gives the racemate, and for a *trans* alkene it is the other way round.

!copy
| Alkene | *syn* ({OsO4}) | *anti* (mCPBA, then {H3O+}) |
|---|---|---|
| *cis*-2-butene | *meso* | racemate |
| *trans*-2-butene | racemate | *meso* |

## Rings insist on two axial groups | Honors · the Fürst–Plattner rule
In a cyclohexene oxide the two carbons may be equally substituted. Then which one is attacked? The answer lies in the chair. The nucleophile and the leaving oxygen must be anti, 180° apart. In a chair two neighbors are anti only if **both are axial**. So the ring opens in the way that leads *directly to a chair with Nu and O both axial*. The other way would lead to a twist-boat, which costs about 5 kcal/mol.

!draw chair 1u=OH* 2d=Nu* 4u=C(CH3)3 // epoxide *cis* to *tert*-butyl: attack at C2
!draw chair 1u=Nu* 2d=OH* 4u=C(CH3)3 // epoxide *trans* to *tert*-butyl: attack at C1
!cap The *tert*-butyl group holds the chair (it is on C4 and equatorial). Each of the two epoxides gives one single product, with both new groups axial.

If the ring is not locked, it flips afterwards, and in the end both groups are equatorial. The product is *trans* in any case.

**Finding the attacked carbon:**

1. Draw the chair with the locking group equatorial.
2. Find the epoxide oxygen. It is axial on one of the two carbons. It *stays* there.
3. The other carbon is the one that is attacked, from the opposite axial direction.

## Epoxides that wander | Honors · the Payne rearrangement
An epoxide with an OH group on the next carbon can open itself. In base the alkoxide attacks the epoxide from behind, a new epoxide forms, and the old oxygen becomes the alkoxide:

!draw OC[C@@H]1O[C@H]1C{(2S,3S)} ->{NaOH | H2O} C[C@H](O)[C@H]1CO1{center C2 inverted}

Both epoxides are present in equilibrium. If you now add a strong nucleophile such as {C6H5S−}, only *one* product forms: the thiolate attacks the {CH2} of the second epoxide, the least crowded carbon of all. The first epoxide is used up as well, because it keeps turning into the second. The product does not tell you which epoxide was there in excess. It tells you which one reacts faster. (This is the Curtin–Hammett principle, see [Honors 2](https://sleepycloud-06.github.io/Notes/courses/chem-220/honors-2-energy.html#s4).)

## Epoxides in life and in glue | Solomons 11.15A, 11.16
- **Polyethers.** Ethylene oxide with a little {HO−} opens again and again, each time by the alkoxide of the last opening. The chain is poly(ethylene glycol), **PEG**, found in creams, laxatives and the shells of mRNA vaccines.
- **Epoxy glue** is a molecule with two epoxides at its ends, and a diamine. Each N–H opens one epoxide, and everything grows into one giant net.
- **Cancer from smoke.** The body tries to make the hydrocarbon benzo[*a*]pyrene soluble in water and puts an epoxide on it. If a nitrogen of DNA opens this epoxide before water does, the DNA is damaged for good.
- **Protection.** The peptide glutathione, a thiol, is kept in every cell to open such epoxides first.

## Common confusions | why each one is tempting
- **Attacking the more substituted carbon with a strong nucleophile.** Without acid it is S_N2: the less substituted one.
- **Drawing a free tertiary cation in acid and losing the stereochemistry.** The ring is still holding on. Attack from behind, *trans* product.
- **HO^− and mCPBA for a *syn* diol.** Epoxide plus water is *anti*. {OsO4} is *syn*.
- **Mixing acid and base in one mechanism.** In base no {ROH2+} or protonated epoxide may appear. In acid no RO^−.

## [copy] In your notebook
### Two ways to open (wide)
!draw C[O-]{lp 1:3} + C1OC1(C)C -> COCC(C)(C)[O-]{base: less substituted C} | 0:1>1:0 1:0-1>1:1
!draw CO{lp 1:2} + C1[OH+]C1(C)C -> C[OH+]C(C)(C)CO{acid: more substituted C} | 0:1>1:2 1:1-2>1:1
both :: from behind, inversion, *trans* on a ring
why base :: S_N2, room decides
why acid :: positive charge sits on the more substituted C
### Diols
{OsO4} :: *syn*
mCPBA, {H3O+} :: *anti*
### Honors
!draw chair 1u=Nu* 2d=OH* // rings open to two *axial* groups

## [practice] Check yourself | try first, then open the answer
? Give the products of 2-phenyloxirane (styrene oxide) with (a) NaSH (b) methanol and a drop of {H2SO4}.
: (a) Attack at {CH2}: {C6H5CH(OH)CH2SH}. (b) Attack at the benzylic carbon: {C6H5CH(OCH3)CH2OH}.
!draw SCC(O)c1ccccc1{a} + COC(CO)c1ccccc1{b}
? Which diol do you get from *trans*-2-butene (a) with {OsO4} (b) with mCPBA, then {H3O+}? Name each as *meso* or racemic.
: (a) *Syn* to *trans*: **racemic** 2,3-butanediol. (b) *Anti* to *trans*: ***meso***.
? Make *trans*-2-methoxycyclopentanol from cyclopentene in two ways.
: Epoxide (mCPBA), then {CH3ONa} in methanol, or methanol with a little acid. Both carbons are the same, so both ways give the same *trans* product (racemic).
? Where does {CH3ONa} attack the epoxide that has O and *tert*-butyl on the same face (the first drawing in the honors card)? Draw the final chair. | Honors
: The oxygen is axial on C1 (up), on the same side as the *tert*-butyl group. It stays on C1. The nucleophile attacks **C2** from below, axial. Product: OH axial on C1, {OCH3} axial on C2, *tert*-butyl equatorial. The ring cannot flip, so both stay axial.
!draw chair 1u=OH 2d=OCH3 4u=C(CH3)3
? Explain why aqueous base turns (2*S*,3*S*)-2,3-epoxy-1-butanol into a mixture of two epoxides. | Honors
: **Payne rearrangement.** The alkoxide on C1 attacks C2 from behind and pushes the ring oxygen to C3. The reverse reaction is just as possible, so an equilibrium of the two epoxy alcohols forms.
