# Adding water: two roads to the same alcohol | Solomons 8.4–8.5 · With and without a free cation

## Road 1: dilute acid | Solomons 8.4
Water alone does nothing to an alkene, because it is far too weak an acid. Add a little sulfuric acid, and {H3O+} starts the reaction. The three steps are old friends.

!draw CC(C)=C + [H][OH2+]{lp 1:1} ->{slow} C[C+](C)C + O{lp 0:2} | 0:1-3>1:0 1:0-1>1:1
!draw C[C+](C)C + O{lp 0:2} ->{fast} CC(C)(C)[OH2+]{lp 4:1} | 1:0>0:1
!draw CC(C)(C)[OH2+]{lp 4:1} + O{lp 0:2} ->{fast} CC(C)(C)O{lp 4:2} + [OH3+]{lp 0:1}
!cap Protonate, attack, deprotonate. The acid is a catalyst and comes back at the end.

This **hydration** follows Markovnikov's rule: OH ends up on the more substituted carbon. It is the exact reverse of dehydration (Chapter 7). Plenty of water pushes it forward. Heat and concentrated acid push it back.

Replace water by an alcohol, and the same mechanism gives an **ether**.

**The weakness:** there is a free carbocation, so the skeleton may rearrange. If you need a particular alcohol, that can ruin the plan.

## Road 2: oxymercuration–demercuration | Solomons 8.5
There is a way to keep the cation on a leash. Mercury(II) acetate, {Hg(OAc)2}, is a good electrophile. When the π bond attacks it, mercury does not let go of the second carbon. It bridges both, in a three-membered ring called a **mercurinium ion**. (OAc is short for acetate, {CH3CO2−}.)

Water then opens the ring from the back:

!draw CC1C[Hg+]1OC(C)=O{Mercurinium ion; flip y} + O{lp 0:2} -> CC([OH2+])C[Hg]OC(C)=O{lp 2:1} | 1:0>0:1 0:1-3>0:3

Which carbon does it choose? In the bridged ion the more substituted carbon carries more of the positive charge, and its bond to mercury is the longer and weaker one. So water goes there: **Markovnikov** again. After losing a proton, the molecule has OH on one carbon and mercury on the other. In a second step, sodium borohydride replaces the mercury by hydrogen.

!draw CC1=CCCCC1 ->{1. Hg(OAc)2, H2O, THF / 2. NaBH4, NaOH} CC1(O)CCCCC1

Because there is never a free cation, **nothing rearranges**. Compare the two roads:

!draw C=CC(C)(C)C ->{H2O | H2SO4} CC(C)C(C)(C)O{Rearranged}
!draw C=CC(C)(C)C ->{1. Hg(OAc)2, H2O, THF / 2. NaBH4, NaOH} CC(O)C(C)(C)C{Not rearranged}

An alcohol instead of water in step 1 gives an ether here too.

### Worked example: Which alkene gives 2-pentanol, and by which road?
!draw CCCC(C)O{2-Pentanol}
**The alkene.** OH must land on the more substituted carbon of the double bond. In 1-pentene that is C2, so **1-pentene** works. 2-Pentene is a poor choice: both carbons of its double bond carry one group, so OH would go to C2 *and* C3.

**The road.** With dilute acid the free cation on C2 can turn into one on C3 by a hydride shift. Both are secondary, so nothing stops it, and some 3-pentanol appears. **Mercury** avoids this.

## Common confusions | Why each one is tempting
- **"Mercury gives the anti-Markovnikov alcohol."** No, that is boron (next section). Mercury gives the same alcohol as acid, without the shifts.
- **Rearranging a mercurinium ion.** The bridge keeps the charge in place.
- **Forgetting step 2.** Without {NaBH4} the mercury stays in the molecule.

## [copy] In your notebook | Drawings first, then the why
### Two roads to the Markovnikov alcohol (wide)
!draw C=CC(C)(C)C ->{H2O | H2SO4} CC(C)C(C)(C)O{Free cation: rearranged}
!draw C=CC(C)(C)C ->{1. Hg(OAc)2, H2O, THF / 2. NaBH4, NaOH} CC(O)C(C)(C)C{Bridged ion: not rearranged}
Both :: OH on the more substituted carbon
With ROH :: An ether instead of an alcohol
Why no shift with Hg :: Mercury holds both carbons; the cation is never free

## [practice] Check yourself | Try first, then open the answer
? Draw the product of 2-methylpropene in methanol with a drop of sulfuric acid.
: The tertiary cation is caught by methanol: *tert*-butyl methyl ether.
!draw CC(C)=C ->{CH3OH | H2SO4 (cat.)} CC(C)(C)OC
? 3-Methyl-1-butene is hydrated (a) with dilute acid, (b) by oxymercuration–demercuration. Compare.
: (a) A hydride shift leads to the tertiary cation: 2-methyl-2-butanol. (b) No shift: 3-methyl-2-butanol.
!draw CCC(C)(C)O{(a)} + CC(C)C(C)O{(b)}
? In step 2 you use {NaBD4} instead of {NaBH4}. Where is the deuterium?
: On the carbon that held the mercury, the less substituted one.
