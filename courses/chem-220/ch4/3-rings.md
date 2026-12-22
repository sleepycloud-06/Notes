# Rings: strain and the chair | Solomons 4.10–4.11 · why six is the magic number

## What is wrong with small rings | Solomons 4.10
Close a chain into a ring and it loses its freedom. The bonds may be forced into angles they do not like, and eclipsed bonds may have no way to turn apart. The price is **ring strain**. It is measured by how much more heat a ring gives off when burned than an unstrained molecule would.

!draw C1CC1{27.5} + C1CCC1{26.3} + C1CCCC1{6.2} + C1CCCCC1{0} + C1CCCCCC1{6.2}
!cap Total ring strain in kcal/mol.

**Cyclopropane** suffers from everything at once. Its angles are 60° instead of 109.5°, which is **angle strain**. The orbitals cannot point at each other, so the bonds are bent outward and weak. And a triangle is always flat, so all six C–H pairs are eclipsed, which is torsional strain.

**Cyclobutane** has an escape. It folds along a diagonal, like a half-open book. This turns the C–H bonds about 20° to 25° out of line and relieves some torsional strain, but folding squeezes the angles from 90° to about 88°. The gain and the loss nearly cancel, so it is almost as strained as cyclopropane.

**Cyclopentane** would have nearly perfect angles if it were flat (108°), but then ten C–H pairs would be eclipsed. So one corner bends up, like the flap of an envelope. Some strain remains.

**Cyclohexane** has none at all. The next card shows why.

## The chair | Solomons 4.11
A flat hexagon would have angles of 120° and every bond eclipsed. But six carbons are just enough to fold into a shape where *every* angle is close to 109.5° and *every* bond is perfectly staggered. It looks like a reclining chair, and it is the most important shape in this course.

!draw chair num // the carbon frame, numbered
!draw chair H // with all twelve hydrogens

The twelve hydrogens are of two kinds. Six point straight up or straight down, parallel to an imaginary axle through the ring. They are **axial**. The other six point outward around the rim and are **equatorial**. Each carbon has one of each. Going around the ring, the axial bonds alternate: up, down, up, down.

**How to draw a chair that looks right:**

1. Draw two parallel lines, slightly tilted and slightly shifted.
2. Close the ends with a V on each side, one pointing up and one pointing down. Opposite sides of the ring are now parallel.
3. Add the axial bonds: straight up at every corner that points up, straight down at every corner that points down.
4. Add the equatorial bonds. Each one is parallel to the ring bonds *one step away*, and it leans slightly the opposite way from the axial bond on the same carbon.

## The ring flip | Solomons 4.11
A chair is not frozen. Push one end down and pull the other end up, and it snaps into another chair. This **ring flip** happens about a hundred thousand times per second at room temperature. On the way it passes a **half-chair** (10.8 kcal/mol, the top of the hill) and the **twist-boat** (5.5). The **boat** itself lies at about 7: its bonds along the sides are eclipsed, and the hydrogens at bow and stern bump into each other.

!draw chair 1u=A* 4d=B* // before
!draw chair flip 1u=A* 4d=B* // after
!cap Follow A. It was axial and is now equatorial. But it pointed up before, and it still points up.

This is the sentence to remember: **a ring flip exchanges axial and equatorial, but up stays up and down stays down.**

### Worked example: Where was von Baeyer wrong?
In the 1880s Adolf von Baeyer explained ring strain by angles alone. He assumed all rings are flat, so he compared the angles of flat polygons with 109.5°. On that basis cyclopentane (108°) should be the most stable ring, and cyclohexane (120°) should be strained, with larger rings getting worse and worse. His idea is right for cyclopropane. It fails for larger rings because real molecules are not drawn on paper. They fold, and in folding they fix both their angles and their eclipsed bonds.

## Looking along a ring bond
You can draw a Newman projection for a bond of a ring too. The ring then appears as one bond in front and one behind. The angle between them depends on the ring, and it sets the angle between everything else on those two carbons.

| Ring | Angle between neighboring groups | What it means |
|---|---|---|
| cyclopropane | 0° | fully eclipsed |
| cyclobutane | 20° to 25° | slightly relieved |
| cyclopentane | 30° to 45° | half-way |
| cyclohexane | 60° | perfectly staggered |

This lets you estimate strain between neighbors. In *cis*-1,2-dimethylcyclopentane the two {CH3} groups are about 45° apart. That is between eclipsed (2.5) and gauche (0.9), so the interaction costs roughly 1.4 kcal/mol.

## Common confusions | why each one is tempting
- **"Axial means up."** Axial bonds point up on three carbons and down on the other three.
- **"A ring flip turns the molecule over."** Nothing changes sides. If a group moved from up to down, you have drawn a different compound.
- **"Cyclohexane is strained because a hexagon has 120° angles."** Only a flat one would.

## [copy] In your notebook | drawings first, then the why
### The chair
!draw chair H
axial :: straight up or down, alternating around the ring
equatorial :: outward, around the rim
ring flip :: axial becomes equatorial and the reverse; up stays up
why no strain :: angles near 109.5° and every bond staggered
### Ring strain (kcal/mol)
3 :: 27.5, angles and eclipsing
4 :: 26.3, folded
5 :: 6.2, envelope
6 :: 0, chair
7 :: 6.2
three causes :: angle strain, torsional strain, atoms bumping across the ring

## [practice] Check yourself | try first, then open the answer
? Cyclobutane has only slightly less total strain than cyclopropane. Is it also only slightly less strained *per {CH2}*?
: No. 27.5/3 = 9.2 for each {CH2} of cyclopropane, and 26.3/4 = 6.6 for cyclobutane. Per carbon the four-membered ring is clearly better off.
? A chlorine is axial and points down. Describe it after a ring flip.
: Equatorial, and still down.
? A flat pentagon has angles of 108°, almost ideal. Why is cyclopentane not flat?
: Flat, it would have all ten C–H pairs eclipsed, at about 1 kcal/mol each. By bending one corner out of the plane it loses a little in the angles but gains more by turning bonds out of line. It ends up at 6.2 instead of about 10.
? A six-membered ring with a C≡C bond, "cyclohexyne", cannot be put in a bottle. Why?
: The two carbons of a triple bond are sp and want 180°. Together with their neighbors that would be four carbons in a straight line. In a ring of six they have to bend far away from that, and the strain makes the molecule fall apart or react at once. Cyclooctyne is the smallest cyclic alkyne that can be isolated.
