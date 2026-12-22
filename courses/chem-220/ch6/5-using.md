# S_N1 or S_N2, and what it is good for | Solomons 6.13–6.14 · from prediction to synthesis

## A way to decide
1. **Look at the carbon.** Methyl or 1°: S_N2. 3°: S_N1. Vinylic or aryl: nothing happens. 2°, allylic or benzylic: read on.
2. **Look at the nucleophile.** Strong (an anion, or something with S or I): S_N2. Weak and neutral ({H2O}, ROH): S_N1.
3. **Look at the solvent.** Polar aprotic confirms S_N2, and protic points to S_N1.
4. **Draw the product with its shape.** S_N2: invert. S_N1: both configurations, and check for a 1,2-shift.

If the nucleophile is also a *strong base*, such as {HO−} or {RO−}, elimination competes, and with a 3° halide it wins. Chapter 7 completes the picture.

### Worked example: Three quick decisions
**1-Chlorohexane + NaI in acetone.** Primary, strong nucleophile, aprotic: **S_N2**. The product is 1-iodohexane. NaCl does not dissolve in acetone and falls out as a white solid, which pulls the reaction forward.

**3-Iodo-3-methylpentane in warm ethanol.** Tertiary, weak neutral nucleophile, protic: **S_N1**. The product is the ethyl ether (with some alkene).

**(S)-2-Chloro-1-phenylpropane + KCN in cold acetone.** Secondary, strong nucleophile that is only a modest base, aprotic, no heat: mostly **S_N2**, with inversion.

## The toolbox | Solomons 6.14
S_N2 is the workhorse of synthesis, because one kind of starting material leads to a dozen families. You only change the nucleophile:

!copy
| To make | Nucleophile | From R–X |
|---|---|---|
| alcohol, R–OH | {HO−} | methyl, 1° |
| ether, R–OR′ | {R′O−} | methyl, 1° |
| thiol, R–SH | {HS−} | methyl, 1°, 2° |
| thioether, R–SR′ | {R′S−} | methyl, 1°, 2° |
| nitrile, R–CN | {CN−} | methyl, 1°, 2° |
| azide, {R–N3} | {N3−} | methyl, 1°, 2° |
| ester, {R–O2CR′} | {R′CO2−} | methyl, 1°, 2° |
| longer alkyne, R–C≡C–R′ | {R′C≡C−} | methyl, 1° only |
| iodide, R–I | {I−} in acetone | methyl, 1°, 2° |

The last column matters. {HO−}, {RO−} and alkynide ions are strong bases. With a secondary halide they mostly remove a proton instead of attacking carbon.

Two entries deserve a star, because they build **new C–C bonds**: cyanide adds one carbon, and alkynide adds a whole chain.

!draw [C-]#N{lp 0:1,1:1; flip x} + CCCBr{lp 3:3; flip x} -> CCCC#N{new 2-3} + [Br-]{lp 0:4} | 0:0>1:2 1:2-3>1:3

## Rings from chains
If the nucleophile and the leaving group are in the same molecule, the chain can bite its own tail:

!draw [O-]CCCCBr{lp 0:3,5:3} -> C1CCOC1{THF; lp 3:2} + [Br-]{lp 0:4} | 0:0>0:4 0:4-5>0:5
!draw [O-]CCBr{lp 0:3,3:3} -> C1CO1{ethylene oxide; lp 2:2} + [Br-]{lp 0:4} | 0:0>0:2 0:2-3>0:3

Five- and six-membered rings form most easily. They have little strain, and the two ends meet often. Even three-membered rings form well: they are strained, but the ends are never far apart.

### Worked example: Make {CH3CH2CH2OCH3} from an alkyl halide
Cut the molecule at the oxygen. There are two ways: methoxide + 1-bromopropane, or propoxide + iodomethane. Both use an unhindered halide, so both work. Now try it for *tert*-butyl methyl ether. Methoxide + *tert*-butyl bromide fails, because S_N2 at a tertiary carbon is impossible and methoxide would cause elimination instead. *tert*-Butoxide + iodomethane works well. **The rule: put the leaving group on the less hindered side.**

## Common confusions | why each one is tempting
- **"3° halide + NaCN gives the nitrile."** Not by S_N2. You will mostly get alkene.
- **Using alkynides with secondary halides.** They are bases (pK_a 25) and cause elimination.
- **Attacking with the N of cyanide.** The carbon end carries the reactive pair.

## [copy] In your notebook | what to write down by hand
### S_N1 or S_N2?
1. Carbon: methyl or 1° means S_N2; 3° means S_N1; vinylic or aryl means nothing.
2. For 2°: strong nucleophile and aprotic solvent, S_N2; weak nucleophile and protic solvent, S_N1.
3. S_N2 inverts. S_N1 gives both, maybe rearranged.
### New C–C bonds
!draw CCCBr ->{NaCN / DMSO} CCCC#N
{CN−} :: adds one carbon
{RC≡C−} :: adds a chain; methyl and 1° halides only
ethers :: leaving group on the less hindered side

## [practice] Check yourself | try first, then open the answer
? What is the product, and by which mechanism?
!draw C[C@H]1CC[C@H](Br)CC1{trans} ->{NaN3 | DMF}
: Secondary halide, strong nucleophile that is a weak base, aprotic solvent: S_N2 with inversion. The *trans* bromide gives the ***cis* azide**.
!draw C[C@H]1CC[C@@H](N=[N+]=[N-])CC1{cis}
? Plan a synthesis of isopropyl methyl ether from an alkoxide and an alkyl halide.
: Put the halide on the smaller side: isopropoxide + iodomethane. The other way round, methoxide would meet a secondary halide and give mostly propene.
? 5-Bromo-1-pentanol is treated with NaH. What forms?
: NaH removes the proton of the OH, and {H2} escapes. The alkoxide attacks the carbon with Br in the same molecule and closes a six-membered ring: tetrahydropyran.
!draw OCCCCCBr ->{NaH} C1CCOCC1
? From 1-bromobutane and anything else you need, make a compound with five carbons in a row and a functional group at the end.
: Cyanide adds exactly one carbon.
!draw CCCCBr ->{NaCN | DMSO} CCCCC#N{pentanenitrile}
