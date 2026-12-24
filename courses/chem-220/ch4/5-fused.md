# Fused rings, and alkanes in practice | Solomons 4.7, 4.14–4.17 · From decalin to steroids

## Rings that share atoms | Solomons 4.14
Two rings can share a bond, as in **decalin**, or even more, as in **norbornane**. Such molecules are **bicyclic**. Their names count carbons on the bridges between the two shared corners, the **bridgeheads**:

!draw C1CC2CCC1C2{Bicyclo[2.2.1]heptane, norbornane; at -.84,-.69,.6 -1.11,-.22,-.5 -.2,.58,-.7 .84,-.05,-.92 1.11,-.52,.19 .2,-.1,.9 0,1.01,.43} + C1CCC2CCCCC2C1{Bicyclo[4.4.0]decane, decalin}

In norbornane, start at one bridgehead. Three paths lead to the other, over 2, 2 and 1 carbons. The whole molecule has seven carbons: bicyclo[2.2.1]heptane. In decalin the third path is just a bond, with 0 carbons.

Decalin comes in two forms. The hydrogens at the shared carbons are either on opposite faces (*trans*) or on the same face (*cis*).

!draw C1CC[C@@]2([H])CCCC[C@]2([H])C1{trans-Decalin} + C1CC[C@]2([H])CCCC[C@]2([H])C1{cis-Decalin}

<svg xmlns="http://www.w3.org/2000/svg" width="167" height="136" viewBox="0 0 139 113" role="img" aria-label="trans-Decalin: two chairs side by side that share a bond, with one axial hydrogen up and one down at the shared carbons" font-size="12">
<path d="M14.0,63.9 L20.3,39.2 L49.7,49.5 L72.9,43.1 L66.6,67.8 L37.2,57.5 Z M66.6,67.8 L72.9,43.1 L102.3,53.4 L125.4,47.0 L119.2,71.7 L89.7,61.4 Z M72.9,43.1 V20 M66.6,67.8 V90.9" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/>
<g fill="var(--move)" text-anchor="middle"><text x="72.9" y="15">H</text><text x="66.6" y="103">H</text></g></svg>
!cap *trans*-Decalin: two chairs side by side. The second ring is attached to the first by two equatorial bonds.

*trans*-Decalin cannot flip. A flip would make those two bonds axial, one pointing up and the other down, and four carbons are far too short to bridge that gap. So it is **rigid**. *cis*-Decalin can flip, but it is more crowded and a little less stable.

Steroids, such as cholesterol and testosterone, are built from four fused rings, usually all *trans*. That makes them stiff, flat plates, and it is why each group on them has a fixed place, axial or equatorial. Two fused *five*-membered rings are the exception to the rule: there *cis* is much better, because a *trans* junction would twist small rings too hard.

## What alkanes are like | Solomons 4.7
Alkanes have only dispersion forces, so everything in Chapter 2 about surface area applies directly. Boiling points climb by 20 to 30 °C with each {CH2}. Branching lowers them. At room temperature, chains up to {C4} are gases, up to about {C17} liquids, and beyond that waxy solids. Rings boil a little higher than open chains, because they stack better. All alkanes are lighter than water and do not mix with it.

They are also famously lazy. No acid, base or nucleophile finds a place to attack. Their two important reactions are burning, and substitution with halogens under light or heat, which belongs to a later course.

## Making an alkane: hydrogenation | Solomons 4.16
Hydrogen adds to a double or triple bond if a finely divided metal is present. The metal, usually palladium, platinum or nickel, holds both partners on its surface.

!draw C=CC(C)C ->{H2 | Pd, Pt or Ni} CCC(C)C
!draw CC1=CCCCC1 ->{H2 | Pd, Pt or Ni} CC1CCCCC1

The carbon skeleton does not change. So if you want to make a certain alkane, you can start from *any* alkene or alkyne with the same skeleton.

## Rings or double bonds? | Solomons 4.17
The degree of unsaturation (Chapter 1) counts rings and π bonds together. Hydrogenation separates them, because {H2} adds only to π bonds. Each mole of {H2} taken up means one π bond. Whatever is left must be rings.

### Worked example: {C8H14} takes up one mole of {H2}. What do you know about it?
DoU = (16 + 2 − 14)/2 = 2. One mole of {H2} means one π bond, so one double bond. The second unit remains, and it is a ring. The compound is a cycloalkene, or a ring with an alkene side chain, and the product is {C8H16}, for example ethylcyclohexane.

## Common confusions | Why each one is tempting
- **"All six-membered rings can flip."** Not if they are locked to another ring, as in *trans*-decalin and the steroids.
- **"A ring takes up hydrogen."** An ordinary ring does not. Only π bonds react.
- **Counting the bridgeheads as part of a bridge.** The numbers in bicyclo[2.2.1] count only the carbons in between. Add 2 for the bridgeheads: 2 + 2 + 1 + 2 = 7.

## [copy] In your notebook | Drawings first, then the why
### Fused rings
!draw C1CC2CCC1C2{Bicyclo[2.2.1]heptane; at -.84,-.69,.6 -1.11,-.22,-.5 -.2,.58,-.7 .84,-.05,-.92 1.11,-.52,.19 .2,-.1,.9 0,1.01,.43} + C1CCC2CCCCC2C1{Decalin}
Name :: Bicyclo[carbons on each bridge, largest first] + name for all carbons
*trans*-Decalin :: Rigid, no ring flip; like the steroids
*cis*-Decalin :: Can flip; less stable
Two five-membered rings :: Fused *cis*
### Hydrogenation
!draw C=CC ->{H2 | Pd, Pt or Ni} CCC
Clue :: 1 mol {H2} = 1 π bond; the rest of the DoU is rings

## [practice] Check yourself | Try first, then open the answer
? Name this compound.
!draw C1CC2CCC1CC2{at -.14,1.3,-.1 .14,.83,1 .23,-.4,.93 -.84,-.85,.53 -1.11,-.39,-.57 -.23,.4,-.93 .84,-.21,-.98 1.11,-.68,.12}
: Two bridgeheads, connected by three bridges of two carbons each. Eight carbons in all: **bicyclo[2.2.2]octane**.
? {C6H10} takes up two moles of {H2} and gives hexane. Suggest two possible structures. Does it contain a ring?
: DoU = (12 + 2 − 10)/2 = 2, and both units are π bonds, so there is no ring. It could be an alkyne such as 1-hexyne, or a diene such as 1,5-hexadiene.
!draw C#CCCCC + C=CCCC=C
? Which boils higher, heptane or 2,2,3-trimethylbutane? Both are {C7H16}.
: Heptane (98 °C against 81 °C). The branched isomer is nearly round and has less surface to touch its neighbors.
? Which alkenes give 2-methylbutane when hydrogenated?
: All three that have its skeleton: 3-methyl-1-butene, 2-methyl-1-butene and 2-methyl-2-butene.
!draw C=CC(C)C + C=C(C)CC + CC=C(C)C
