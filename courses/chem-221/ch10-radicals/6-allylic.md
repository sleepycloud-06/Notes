# Allylic and benzylic bromination | Solomons 10.8–10.9 · NBS, the useful radical reaction

## Two reactions compete | Solomons 10.8A
An alkene and bromine: in Chem 220 the answer was addition. But the hydrogens *next to* the double bond are the weakest C–H bonds in the molecule (369 kJ/mol). A bromine atom could take one of these instead, and that would be a substitution:

!draw C1CCCC=C1 ->{Br2 | dark, cold} Br[C@H]1CCCC[C@@H]1Br{Addition}
!draw C1CCCC=C1 ->{Br2, little | light or heat} BrC1CCCC=C1{Allylic substitution}

What decides? **The concentration of bromine.** Addition needs a lot of {Br2}, substitution needs radicals and only a trace of {Br2}. So the trick is to supply bromine slowly, a little at a time.

## NBS: a slow tap for bromine | Solomons 10.8B
***N*-Bromosuccinimide**, NBS, is a solid that hardly dissolves in {CCl4}. A trace of a peroxide or light starts the chain. From then on it runs like this:

**Step 1.** Br^{•} takes an allylic hydrogen. HBr forms.
!draw [H]C1CCCC=C1{flip x} + [Br]{lp 0:3} -> [CH]1CCCC=C1 + [H]Br{lp 1:3} | half 0:0-1>0:1~-0.6 0:0-1>1:0+0:0~0.6 1:0>1:0+0:0

**Step 2.** The allylic radical takes a bromine atom from {Br2}.
!draw [CH]1CCCC=C1 + BrBr{lp 0:3,1:3} -> BrC1CCCC=C1 + [Br]{lp 0:3} | half 0:0>0:0+1:0 1:0-1>0:0+1:0 1:0-1>1:1~-0.6

**Where the {Br2} comes from.** The HBr of step 1 reacts with NBS and gives exactly one {Br2}. This side reaction is ionic and fast:
!draw O=C1CCC(=O)N1Br{NBS} + [H]Br -> O=C1CCC(=O)N1{Succinimide} + BrBr

So one molecule of {Br2} is made for each one that is used. The concentration stays tiny from beginning to end, and addition has no chance.

- **What to write:** NBS over the arrow, and under it light (hν) or a peroxide (ROOR), with {CCl4} as solvent and heat.
- **What NBS does in water or an alcohol** is another story: in water it makes halohydrins and in an alcohol bromo ethers, by an ionic addition (Chem 220, Chapter 8). The solvent and the light tell you which reaction is meant.

## Why a low concentration prevents addition | Honors
Br^{•} can also add to the double bond, and it does so quickly. But this step is *reversible*:

!draw [Br]{lp 0:3} + C1CCCC=C1{rot 240; flip y} -> BrC1CCCC[CH]1 | half 0:0>0:0+1:4 1:4-5>0:0+1:4 1:4-5>1:5

The new radical can lose Br^{•} again, or be trapped by {Br2} to give the dibromide. If {Br2} is scarce, trapping is slow and the radical falls apart. Taking an allylic H, in contrast, is *not* reversible as long as HBr is removed, and NBS removes it. So with little {Br2} and little HBr everything ends up in the allylic product. This is a general idea: a side reaction that can go backwards is harmless if nobody traps its product.

## The radical has two ends | Solomons 10.8C
An allylic radical has its single electron on *two* carbons. Bromine can come to either of them. If the two ends differ, you get two products:

!draw C=C1CCCCC1{Methylenecyclohexane} ->{NBS | light} C=C1CCCCC1Br{A} + BrCC1=CCCCC1{B}
!draw C=C1CCCC[CH]1 <-> [CH2]C1=CCCCC1 | half 0:0-1>0:0~0.6 0:0-1>0:1-6~-0.6 0:6>0:1-6~0.6

**Always draw the second resonance form** before you write the product. Forgetting it is the most common way to lose points here. Which product wins? The more stable alkene (more substituted, or conjugated with a ring) is usually ahead, and the less crowded end reacts faster. Often both point the same way: here to B.

### Worked example: NBS and 1-octene
!draw CCCCCCC=C ->{NBS | ROOR, heat} CCCCCC(Br)C=C + CCCCC/C=C/CBr
The weakest H is at C3. The radical spreads over C3 and C1. Bromine at C3 gives 3-bromo-1-octene (racemic), at C1 it gives 1-bromo-2-octene, mostly *trans*. You get a mixture in which the second one dominates.

## Benzylic positions | Solomons 10.9
The carbon next to a benzene ring behaves in the same way. Its radical is spread over the ring:

!draw [CH2]c1ccccc1 <-> C=C1C=CC=C[CH]1 <-> C=C1C=C[CH]C=C1 <-> C=C1[CH]C=CC=C1

Although three of the four forms have the electron in the ring, bromine always goes to the *side chain*. Bromine on the ring would destroy the aromatic system and cost about 36 kcal/mol. So there is only one product, and benzylic bromination is one of the cleanest radical reactions:

!draw CCc1ccccc1 ->{NBS | light} CC(Br)c1ccccc1

The ring itself is not attacked: the C–H bonds of benzene are far too strong (474). And without a benzylic H, as in *tert*-butylbenzene, nothing happens.

## What it is good for | Solomons 10.9
An alkane has no handle. This reaction puts one on, and it is a good one: a benzylic or allylic bromide reacts well by S_N2, S_N1 and E2. So a plain hydrocarbon becomes a starting point for synthesis.

### Worked example: From propylbenzene to 1-phenylpropyne
!draw CCCc1ccccc1 ->{NBS | light} CCC(Br)c1ccccc1 ->{NaOEt | heat} C/C=C/c1ccccc1
!draw C/C=C/c1ccccc1 ->{Br2} CC(Br)C(Br)c1ccccc1
!draw CC(Br)C(Br)c1ccccc1 ->{NaNH2 (excess) | heat} CC#Cc1ccccc1
First a leaving group where there was none. Then elimination, addition of bromine and a double elimination, all known from Chem 220.

## Common confusions | Why each one is tempting
- **Giving the vinylic bromide.** The H *on* the double bond is among the strongest. The H *next* to it is replaced.
- **Showing one product where the allylic radical has two different ends.** Draw both forms.
- **Bromine on the benzene ring.** That needs a Lewis acid and an ionic mechanism (Chapter 15). Light means side chain.
- **"NBS is the radical that takes the H."** In the accepted mechanism it is Br^{•}. NBS only supplies {Br2}.

## [copy] In your notebook
### NBS (wide)
!draw [H]C1CCCC=C1{flip x} + [Br]{lp 0:3} -> [CH]1CCCC=C1 + [H]Br{lp 1:3} | half 0:0-1>0:1~-0.6 0:0-1>1:0+0:0~0.6 1:0>1:0+0:0

!draw [CH]1CCCC=C1 + BrBr{lp 0:3,1:3} -> BrC1CCCC=C1 + [Br]{lp 0:3} | half 0:0>0:0+1:0 1:0-1>0:0+1:0 1:0-1>1:1~-0.6

NBS :: Turns HBr into {Br2}: always a trace, so no addition
Two ends :: Draw both resonance forms, give both products
Benzylic :: Only the side chain; the ring stays aromatic
### Which bromination?
{Br2}, dark :: Adds to C=C
NBS, light :: Replaces allylic or benzylic H
NBS, water :: Halohydrin

## [practice] Check yourself | Try first, then open the answer
? Give the products of NBS and light with (a) cyclopentene (b) 2,3-dimethyl-2-butene (c) 1-ethyl-4-methylbenzene (one equivalent).
: (a) 3-Bromocyclopentene, racemic. Both ends of the radical are the same.
!draw C1CC=CC1 ->{NBS | light} BrC1CCC=C1
(b) All twelve H are allylic and equal, but the radical has two different ends:
!draw CC(C)=C(C)C ->{NBS | light} CC(C)=C(C)CBr + CC(Br)(C)C(C)=C
(c) Two benzylic positions. The secondary radical wins over the primary one:
!draw CCc1ccc(C)cc1 ->{NBS | light} CC(Br)c1ccc(C)cc1
? (*E*)-4,4-Dimethyl-2-pentene has only one kind of allylic hydrogen, and still NBS gives two products. Draw them, and say which one is the major one.
: The radical has its electron on C1 and C3. C3 sits next to the *tert*-butyl group and is crowded, and bromine at C1 leaves the more substituted alkene. So **1-bromo-4,4-dimethyl-2-pentene** is the major product.
!draw C/C=C/C(C)(C)C ->{NBS | light} BrC/C=C/C(C)(C)C{Major} + C=CC(Br)C(C)(C)C{Minor}
? Turn cyclopentane into 1,3-cyclopentadiene in four steps.
: Put a bromine on, eliminate, put a bromine at the allylic position, eliminate again.
!draw C1CCCC1 ->{Br2 | light} BrC1CCCC1 ->{NaOEt | heat} C1CC=CC1
!draw C1CC=CC1 ->{NBS | light} BrC1CCC=C1 ->{t-BuOK | heat} C1C=CC=C1
? Tetralin (1,2,3,4-tetrahydronaphthalene) is heated with plenty of NBS and light, and HBr is given off without any base. The product is naphthalene. Explain.
: The benzylic bromide forms first. In the hot mixture it loses HBr, because the new C=C is conjugated with the ring. Now the next {CH2} is allylic *and* benzylic. It is brominated as well and loses HBr. The second loss makes a second aromatic ring, which pays for everything.
!draw C1CCc2ccccc2C1 ->{NBS | light} BrC1CCCc2ccccc12 ->{− HBr} C1=Cc2ccccc2CC1
!draw C1=Cc2ccccc2CC1 ->{NBS, then − HBr} c1ccc2ccccc2c1
? You start from pure (*R*)-3-methylcyclohexene and use NBS. The weakest hydrogen is the one on C3. Which products form, and are they optically active? | Honors
: Taking the H on C3 makes a radical that is allylic and tertiary. Its center is flat, so the only chiral center is lost. The two ends give 3-bromo-3-methylcyclohexene and 3-bromo-1-methylcyclohexene. Both are chiral but **racemic**, so not active.
!draw C[C@@H]1CCCC=C1 ->{NBS | light} CC1(Br)CCCC=C1 + CC1=CC(Br)CCC1
