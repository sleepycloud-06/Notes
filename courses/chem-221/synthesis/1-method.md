# The method | four questions, always the same order

## Think backwards
Chemists plan from the **target**, not from the starting material. Each step backwards is a **disconnection**: you cut a bond and ask which two pieces would make it. The symbol is a double arrow, =>, read as "can be made from".

!copy Forwards you *remember*. Backwards you *decide*.

## The four questions
**1. How many carbons?** Count the target, count what you are given. The difference must come from a C–C reaction ([reaction tables, section 1](https://sleepycloud-06.github.io/Notes/courses/chem-221/reactions.html#s1)). If the numbers are equal, no C–C bond is needed, and the problem is only about functional groups.

**2. Where do I cut?** Cut **next to a functional group**, because that is where reactions live:

| Group | Cut the bond | Pieces |
|---|---|---|
| C–OH | between the OH carbon and a neighbor | C=O + {R^−} |
| C=O (aryl) | the bond to the ring | arene + RCOCl |
| C=C | the double bond itself | C=O + ylide |
| cyclohexene with centers | the two new σ bonds | diene + dienophile |
| C–C next to C≡C | that bond | acetylide + R–X |
| C–CN | that bond | halide + {CN^−} |

**3. Is the order right?** Two rules, and both are about things that get in the way:
- *On a benzene ring:* the group that is there decides where the next one goes. Plan the order first, the reagents second.
- *Everywhere else:* a reagent must not meet a group it would destroy.

**4. What else is in the molecule?** Go through the target once more and ask for every group: does any of my reagents attack it? If yes, change the order or protect it.

### Worked example: The method on one problem
**Target:** 2-methyl-2-hexanol. **You have:** alcohols with four carbons or fewer.

1. **Count.** Target has seven carbons. So at least one C–C bond must be made.
2. **Cut.** A tertiary alcohol: cut next to the OH. Three cuts are possible: {CH3MgBr} + 2-hexanone; butylmagnesium bromide + acetone; or, with two butyl groups at once, 2 BuMgBr + an acetate ester.
3. **Order.** Take the middle cut: acetone + butylmagnesium bromide. Acetone comes from 2-propanol by oxidation, the Grignard reagent from 1-bromobutane, and that from 1-butanol.
4. **Check.** Nothing else in the molecule. Done.

!draw CCCCBr ->{Mg | ether} CCCC[Mg]Br
!draw CCCC[Mg]Br ->{1. (CH3)2C=O / 2. H3O^+} CCCCC(C)(C)O

Write the answer forwards, with numbered steps.

## How to write an answer that earns full marks
1. **The retrosynthesis first,** with => arrows. It often earns points by itself, even if a reagent later is wrong.
2. **Numbered steps forwards:** 1. … 2. … Put {H3O+} as its own step whenever a Grignard reagent or a hydride was used.
3. **Every intermediate drawn.** Not "then oxidize", but the structure.
4. **Say "racemic"** when it is.
5. If two routes work, write one and name the other in a line.

## Common confusions | why each one is tempting
- **Starting from the given material.** Then you only find reactions you remember. Start from the target.
- **Cutting in the middle of a chain.** There is no reaction there. Cut next to a group.
- **Forgetting to count.** Half of all wrong answers have the wrong number of carbons.
- **One long step instead of three short ones.** Exams want three clean steps.
- **Writing "oxidize" without a reagent.** Which oxidant? The one that stops where you want.

## [copy] In your notebook | the method
1 :: count the carbons
2 :: cut next to a group; C–OH, C=C, aryl–CO, the ring of a Diels–Alder
3 :: check the order (ring first, then reagents)
4 :: check every other group in the molecule
write :: => scheme, then 1. 2. 3. forwards, every structure drawn

## [practice] Check yourself | try first, then open the answer
? 3-Methyl-3-pentanol from alcohols with three carbons or fewer. Give three cuts and choose one.
: Cuts: ethyl + 2-butanone; methyl + 3-pentanone; or both ethyls at once + ethyl acetate. The first two need a ketone with four or five carbons, and such a ketone would have to come from an alcohol of the same length, which you may not use. **So take the ester route: 2 {CH3CH2MgBr} + ethyl acetate.** Ethanol gives the Grignard reagent (through bromoethane) and, oxidized to acetic acid, the ester as well.
!draw CCOC(C)=O ->{1. 2 CH3CH2MgBr / 2. H3O^+} CCC(C)(O)CC
? Why is "cut in the middle of the chain" a bad idea for 3-methylhexane?
: There is no functional group, so no reaction can be aimed at that bond. You would have to build the skeleton while a group is still there and remove it at the end: an alkene and {H2}, for example.
? Which question would have caught this mistake: "{CH3MgBr} + 4-hydroxybutanal gives 1,4-pentanediol"?
: Question 4. The molecule contains an **OH**, which destroys the Grignard reagent. Protect it, or use a different route.
