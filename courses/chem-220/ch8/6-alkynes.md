# The same reactions on alkynes | Solomons 8.17–8.19 · One π bond at a time

## Adding HX and halogens | Solomons 8.17–8.18
An alkyne has two π bonds and can react twice. With one equivalent of HBr it stops half-way, with two it goes on:

!draw CC#C ->{HBr (1 equiv)} CC(Br)=C ->{HBr} CC(Br)(Br)C

Both hydrogens end up on the end carbon, and both bromines on the *same* carbon. Why does the second bromine not take the other place? In the second step the charge can sit next to the first bromine, whose lone pairs help to carry it. This is resonance beating everything else, as in Chapter 6.

The positive charge in the first step sits on a carbon of a double bond. Such a **vinylic cation** is poor, so alkynes react with HX more slowly than alkenes.

With an *internal* alkyne the two ends are often equally good, and you get a roughly 1 : 1 mixture. With a *terminal* one there is a clear winner.

Halogens add twice as well. With one equivalent the two halogens end up *trans*, for the same reason as before:

!draw CC#CC ->{Br2 (1 equiv)} C/C(Br)=C(\Br)C{Br and Br trans} ->{Br2} CC(Br)(Br)C(Br)(Br)C

## Adding water: a detour | Hydration of alkynes
Mercury helps water to add to an alkyne, with OH on the more substituted carbon, as you would expect. But the product is not stable. An OH group on a C=C is an **enol**, and it turns into a ketone within moments:

!draw CC#C ->{H2O | Hg(OAc)2} CC(O)=C{Enol; lp 2:2} -> CC(C)=O{Ketone; lp 3:2}

The change from enol to ketone is called **tautomerization**. A proton moves from oxygen to carbon, and the double bond moves the other way. These are two different compounds in equilibrium, *not* resonance forms, because an atom has changed its place. The ketone is favored by far, because C=O is a much stronger bond than C=C.

In acid it takes two steps. The C=C picks up a proton, and then oxygen loses one:

!draw CC(O)=C{lp 2:2} + [H][OH2+]{lp 1:1} -> CC(C)=[OH+]{lp 3:1} + O{lp 0:2} | 0:1-3>1:0 1:0-1>1:1 0:2>0:1-2~-0.4
!draw CC(C)=[OH+]{lp 3:1} + O{lp 0:2} -> CC(C)=O{lp 3:2} + [OH3+]{lp 0:1}

## Ketone or aldehyde: you choose
Hydroboration works on alkynes too, and it again puts OH on the *less* substituted carbon. From a terminal alkyne this enol becomes an **aldehyde**:

!draw CCC#C ->{H2O | Hg(OAc)2} CCC(C)=O{Ketone}
!draw CCC#C ->{1. BH3·THF / 2. H2O2, NaOH} CCCC=O{Aldehyde}

In practice a bulky borane is used, so that it adds only once. Internal alkynes give ketones by either road, usually a mixture of two unless the alkyne is symmetrical.

## *Cis* or *trans*? One question decides
You have now seen additions to a triple bond that give *cis* and others that give *trans* products. The mechanism tells you which:

- **Both parts arrive together, in one step** ({H2} on a metal, B–H): they come from the same side. ***Cis*.**
- **One after the other, through a bridged ion** ({Br2}): the second comes from the back. ***Trans*.**

### Worked example: 2-Pentyne with mercury and water
!draw CC#CCC ->{H2O | Hg(OAc)2} CC(=O)CCC + CCC(=O)CC
Both ends of the triple bond carry one carbon group, so water has no reason to prefer one. You get 2-pentanone and 3-pentanone, about 1 : 1. If you need just one of them, start from a different alkyne: 1-pentyne gives only 2-pentanone.

## Cutting a triple bond | Solomons 8.19, optional
Ozone or hot {KMnO4} cuts C≡C too. Both ends become carboxylic acids, and a ≡C–H end becomes {CO2}.

## Common confusions | Why each one is tempting
- **Stopping at the enol.** Always draw the ketone or aldehyde.
- **Calling enol and ketone resonance forms.** A hydrogen has moved, so they are different compounds.
- **Putting the two bromines of excess HBr on neighboring carbons.** They end up on the same one.

## [copy] In your notebook | Drawings first, then the why
### Water on a terminal alkyne (wide)
!draw CCC#C ->{H2O | Hg(OAc)2} CCC(O)=C{Enol} -> CCC(C)=O{Ketone}
!draw CCC#C ->{1. BH3·THF / 2. H2O2, NaOH} CCC=CO{Enol} -> CCCC=O{Aldehyde}
Tautomers :: Enol and ketone; H moves from O to C; the C=O form wins
HX twice :: Both X on the same carbon
{Br2} once :: *Trans* dibromoalkene
One step or two :: Together gives *cis*; one after the other gives *trans*

## [practice] Check yourself | Try first, then open the answer
? Which alkyne gives cyclohexyl methyl ketone cleanly with Hg(II) and water?
!draw CC(=O)C1CCCCC1
: Ethynylcyclohexane. It is a terminal alkyne, so OH goes to the inner carbon only.
!draw C#CC1CCCCC1 ->{H2O | Hg(OAc)2} CC(=O)C1CCCCC1
? Make hexanal from 1-hexyne.
: An aldehyde needs OH on the end carbon: 1. borane, 2. {H2O2}, NaOH.
? Draw the enol of cyclohexanone.
: Move a hydrogen from the neighboring carbon to oxygen, and the double bond to C1–C2.
!draw O=C1CCCCC1 <=> OC1=CCCCC1
? 3-Hexyne gives a single ketone with mercury and water, but 2-hexyne gives two. Why?
: 3-Hexyne is symmetrical. Whichever carbon gets the OH, the product is 3-hexanone.
