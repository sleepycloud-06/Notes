# Adding HX | Solomons 8.1–8.3 · Where the rules come from

## The π bond reaches out | Solomons 8.1
In an addition, a π bond disappears and two new σ bonds appear. σ bonds are stronger, so additions usually run downhill. The π electrons lie above and below the molecule, exposed and loosely held. They are the nucleophile, and they look for an **electrophile**, something that lacks electrons.

## The mechanism with HBr | Solomons 8.2
**Step 1.** The π bond takes the proton. One carbon gets the hydrogen, the other is left with a positive charge. Slow.

!draw CC=C + [H]Br{lp 1:3} ->{slow} C[CH+]C{2° cation} + [Br-]{lp 0:4} | 0:1-2>1:0 1:0-1>1:1

**Step 2.** Bromide fills the gap. Fast.

!draw C[CH+]C + [Br-]{lp 0:4} ->{fast} CC(C)Br{lp 3:3; new 1-3} | 1:0>0:1

It is S_N1 in new clothes. The cation is born in a different way, but once it exists, it behaves as it always does.

## Which carbon gets the hydrogen? | Solomons 8.2
Propene could give 2-bromopropane or 1-bromopropane. Only the first is formed. In the 1860s Vladimir Markovnikov described the pattern: the hydrogen goes to the carbon that already has more hydrogens.

We can say *why*. If H goes to the end carbon, the charge sits on the middle one: a secondary cation. The other way round would give a primary cation, which is much less stable. Step 1 is uphill, so by the Hammond postulate its hilltop resembles the cation. The road to the better cation has the lower hill.

!draw energy 0:Alkene 20:TS1 13:2°~cation 15:TS2 -8:Product / 0 27 20 22 -8 {Solid: through the 2° cation; dashed: through the 1° cation}

!copy **Markovnikov's rule, modern form: the electrophile adds so that the more stable carbocation forms.**

This version works even where the old one gives no answer, for instance when both carbons have the same number of hydrogens.

### Worked example: 1-Methylcyclohexene + HCl
!draw CC1=CCCCC1 ->{HCl} CC1(Cl)CCCCC1
If H adds to the CH carbon, the charge is on the carbon with the {CH3} group: tertiary. The other way it would be secondary. So H goes to the CH, and Cl to the carbon with the methyl group.

## Shape and rearrangement | Solomons 8.3
The cation is flat, so the halide can come from either side. If a new chiral center forms, the product is **racemic**.

The cation is also free, so it may **rearrange**. 3,3-Dimethyl-1-butene shows it clearly:

!draw C=CC(C)(C)C ->{HCl} CC(C)C(C)(C)Cl{Main product, rearranged} + CC(Cl)C(C)(C)C{Less}
!draw CC(C)(C)[CH+]C{2°} ->{1,2-methyl shift} C[C+](C)C(C)C{3°; flip x} | 0:1-0>0:4

Here is a useful habit. Each time you draw a carbocation, look at the neighbors before you go on. Could a hydrogen or a carbon group move and make a better one?

## Common confusions | Why each one is tempting
- **Drawing the arrow from {H+} to the double bond.** The electrons are in the π bond, so the arrow starts there.
- **"The bromide goes where there is more space."** It goes where the charge is.
- **Counting hydrogens in rings wrongly.** Draw the hidden ones.

## [copy] In your notebook | Drawings first, then the why
### HX addition (wide)
!draw CC=C + [H]Br{lp 1:3} ->{slow} C[CH+]C + [Br-]{lp 0:4} | 0:1-2>1:0 1:0-1>1:1
!draw C[CH+]C + [Br-]{lp 0:4} ->{fast} CC(C)Br{lp 3:3} | 1:0>0:1
Where :: H to the carbon that leaves the better cation (Markovnikov)
Why :: Step 1 is uphill, so its hill follows the stability of the cation
Shape :: Racemic
Skeleton :: Can rearrange, because the cation is free

## [practice] Check yourself | Try first, then open the answer
? What does 2-methyl-2-butene give with HBr?
: The charge goes to the carbon with two {CH3} groups, which is tertiary: 2-bromo-2-methylbutane.
!draw CC=C(C)C ->{HBr} CCC(C)(C)Br
? Which of these reacts fastest with HCl: ethene, propene or 2-methylpropene?
: 2-Methylpropene. It goes through a tertiary cation, propene through a secondary one, and ethene would need a primary one.
? Styrene, {C6H5CH=CH2}, is treated with HBr. Where does bromine go? Is the product optically active?
: H goes to the {CH2}, because the charge next to the ring is spread out by resonance. Bromine ends up next to the ring. That carbon is a chiral center, but both enantiomers form equally, so there is no rotation.
!draw C=Cc1ccccc1 ->{HBr} CC(Br)c1ccccc1{Racemic}
? Predict the main product of 3-methyl-1-butene with HCl.
: The first cation is secondary. The neighboring carbon has a hydrogen, and a hydride shift gives a tertiary cation. Main product: 2-chloro-2-methylbutane. Some 2-chloro-3-methylbutane forms without the shift.
!draw C=CC(C)C ->{HCl} CCC(C)(C)Cl{Main} + CC(Cl)C(C)C{Less}
