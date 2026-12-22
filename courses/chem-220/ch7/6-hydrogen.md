# Adding hydrogen, and a first look at synthesis | Solomons 7.15–7.18 · choosing how far and which side

## Hydrogenation of alkenes | Solomons 7.15–7.16
Hydrogen gas and an alkene can be mixed for years without reacting. The hill is too high. Add a pinch of palladium or platinum, and the reaction is over in minutes. The metal surface takes the H–H bond apart and holds the hydrogen atoms. The alkene lies down on the surface, and both hydrogens are handed over from *below*. So they add to the **same face** of the double bond. This is called **syn addition**.

!draw CC1=C(C)CCCC1 ->{H2 | Pd/C} C[C@@H]1CCCC[C@@H]1C{cis}

The reaction is reliable and gives heat, the heat of hydrogenation from section 1. Edible oils are turned into margarine this way.

## Alkynes: three ways to stop | Solomons 7.17
An alkyne has two π bonds, so there are three possible products. Each has its own recipe.

**All the way to the alkane.** Active palladium does not stop at the alkene.

!draw CCC#CCC ->{H2 | Pd/C} CCCCCC

**Stop at the *cis* alkene.** Palladium can be "poisoned" with lead salts and quinoline. This is **Lindlar's catalyst**. It is too weak to hold an alkene, but an alkyne still sticks to it. So the reaction stops after one {H2}. Both hydrogens come from the surface, on the same side: *cis*.

!draw CCC#CCC ->{H2 | Lindlar's catalyst} CC/C=C\CC{cis-3-hexene}

**Stop at the *trans* alkene.** Lithium or sodium dissolved in liquid ammonia works without a surface. The metal delivers electrons one at a time, and ammonia delivers protons. In between, the molecule can arrange its groups as far apart as possible: *trans*.

!draw CCC#CCC ->{Li or Na | NH3 (liquid)} CC/C=C/CC{trans-3-hexene}

!copy
| Reagents | Alkyne becomes | How the H atoms add |
|---|---|---|
| {H2}, Pd/C or Pt | alkane | – |
| {H2}, Lindlar's catalyst | *cis* alkene | same side |
| Li or Na in liquid {NH3} | *trans* alkene | opposite sides |

With {D2} instead of {H2}, or {ND3} instead of {NH3}, deuterium ends up exactly where the hydrogen would have gone. An ordinary C=C elsewhere in the molecule survives Lindlar's catalyst and lithium in ammonia, but not Pd/C.

## Thinking backwards | Solomons 7.18
You now know enough reactions to combine them. In a synthesis you are given a target and must find a way to it. The trick is to start from the *end*. Ask: "What could I have made this from, in one step?" Then ask the same about the answer, until you arrive at something you can buy. This is **retrosynthetic analysis**, and a special arrow => means "can be made from".

### Worked example: Make *cis*-2-pentene from ethyne
**Last step.** A *cis* alkene comes from an alkyne with Lindlar's catalyst.

!draw C/C=C\CC => CC#CCC{2-pentyne}

**Before that.** 2-Pentyne has a {CH3} and an ethyl group on the triple bond. Each can be attached by alkylation.

!draw CC#CCC => C#CCC => C#C

**Now write it forward,** with reagents:

!draw C#C ->{1. NaNH2 / 2. CH3CH2Br} C#CCC ->{1. NaNH2 / 2. CH3Br} CC#CCC ->{H2 | Lindlar} C/C=C\CC

For the *trans* alkene, only the last step would change: Li in {NH3}.

## Common confusions | why each one is tempting
- **Mixing up Lindlar and lithium.** Lindlar has a flat surface, so both H come from one side: *cis*.
- **Using Pd/C to get an alkene from an alkyne.** It goes on to the alkane.
- **Forgetting to count carbons in a synthesis.** Do it first. It tells you whether you need a new C–C bond.

## [copy] In your notebook | drawings first, then the why
### Reducing an alkyne (wide)
!draw CCC#CCC ->{H2 | Lindlar} CC/C=C\CC{cis}
!draw CCC#CCC ->{Li | NH3} CC/C=C/CC{trans}
!draw CCC#CCC ->{H2 | Pd/C} CCCCCC
why *cis* :: both H come from the same metal surface
why *trans* :: no surface; the groups spread out before the second H arrives
### Synthesis
1. Count carbons: is a new C–C bond needed?
2. Work backwards, one step at a time.
3. Write it forward with every reagent.

## [practice] Check yourself | try first, then open the answer
? What does 1-hexen-4-yne give with {H2} and Lindlar's catalyst?
!draw C=CCC#CC
: Only the triple bond reacts, and it becomes a *cis* double bond.
!draw C=CC/C=C\C
? Show how to make *trans*-4-octene from ethyne and one alkyl halide.
: It is symmetrical: a propyl group on each side. Attach propyl twice, then reduce with Li in {NH3}.
!draw C#C ->{1. NaNH2 / 2. PrBr} C#CCCC ->{1. NaNH2 / 2. PrBr} CCCC#CCCC ->{Li | NH3} CCC/C=C/CCC
? 2-Butyne is treated with {D2} and Lindlar's catalyst. Draw the product with its shape.
: Both deuterium atoms add to the same side, so they are *cis* to each other, and so are the two {CH3} groups.
!draw [2H]/C(C)=C(/[2H])C
? How would you turn 1-butene into 1-butyne? (Optional section 7.13.)
: Add {Br2}, then eliminate twice.
!draw CCC=C ->{Br2} CCC(Br)CBr ->{1. NaNH2 (3 equiv) / 2. H2O} CCC#C
