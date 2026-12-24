# Rotation around single bonds | Solomons 4.8–4.9 · One molecule, many shapes

## Molecules never hold still | Solomons 4.8
A σ bond does not care about rotation, because its overlap is the same at every angle. So the two ends of ethane spin around the C–C bond like propellers, billions of times per second. The shapes a molecule passes through on the way are its **conformations**. They are not isomers. You cannot separate them, because they turn into each other faster than you could try.

Still, not all of them have the same energy. To compare them we look straight along the bond, so that one carbon hides the other. This view is a **Newman projection**. The front carbon is the point where three lines meet. The back carbon is the circle.

!draw newman front=H,H,H back=H,H,H turn=60 // **Staggered:** every bond sits in a gap
!draw newman front=H,H,H back=H,H,H turn=0 // **Eclipsed:** bonds hide behind each other (drawn slightly turned)

The staggered form is lower. In the eclipsed form the electrons of the C–H bonds are close to one another and repel. The extra energy is called **torsional strain**. For ethane it is about 3 kcal/mol, or 1 kcal/mol for each pair of eclipsed hydrogens. That is a small hill. At room temperature molecules cross it constantly.

## Butane: the size of the groups matters | Solomons 4.9
Now look along the middle bond of butane. Each carbon carries one {CH3} and two hydrogens. Turn the back carbon through a full circle and follow the energy:

!draw energy 4.5:0° 0.9:60° 3.8:120° 0:180° 3.8:240° 0.9:300° 4.5:360° {Butane: angle between the two CH_3 groups}

!draw newman front=CH3*,H,H back=CH3*,H,H turn=180 // **Anti**, 180°: 0
!draw newman front=CH3*,H,H back=CH3*,H,H turn=60 // **Gauche**, 60°: 0.9
!draw newman front=CH3*,H,H back=CH3*,H,H turn=120 // Eclipsed, 120°: 3.8
!draw newman front=CH3*,H,H back=CH3*,H,H turn=0 // Eclipsed, 0°: 4.5
!cap Energies in kcal/mol above the best form.

All valleys are staggered and all peaks are eclipsed, as in ethane. But the valleys are not equally deep. In the **anti** form the two {CH3} groups are as far apart as possible. In the **gauche** form they are neighbors and get in each other's way. This crowding is **steric strain**: two groups trying to occupy the same space.

## Adding up the strain | The class table
The numbers above are not magic. Each is a sum of small contributions, one for every front–back pair that is eclipsed or gauche.

!copy
| Pair (front/back) | Eclipsed | Gauche |
|---|---|---|
| H / H | 1.0 | 0 |
| H / {CH3} | 1.4 | 0 |
| {CH3} / {CH3} | 2.5 | 0.9 |

Check it with butane. At 0°: {CH3}/{CH3} 2.5 + H/H 1.0 + H/H 1.0 = 4.5. At 120°: H/{CH3} 1.4 twice + H/H 1.0 = 3.8. Both agree with the curve. Other groups, such as Cl or Br, have their own values. If a problem supplies a table, use that one.

### Worked example: The best and worst shapes of 2-methylbutane, seen along C2–C3
The front carbon (C2) has two {CH3} and one H. The back carbon (C3) has one {CH3} and two H.

!draw newman front=CH3,CH3,H back=H,CH3*,H turn=60 // One gauche pair: 0.9
!draw newman front=CH3,CH3,H back=CH3*,H,H turn=60 // Two gauche pairs: 1.8
!draw newman front=CH3,H,CH3 back=CH3*,H,H turn=0 // Eclipsed: 4.9

The back {CH3} cannot avoid both front {CH3} groups. The best it can do is to be anti to one and gauche to the other: 0.9. In the gap between them it is gauche to both: 1.8. The worst form has {CH3} on {CH3}: 2.5 + H/H 1.0 + {CH3}/H 1.4 = 4.9.

**How much more common is the best form?** The difference between the two staggered forms is 0.9. So the ratio is 10^{0.9/1.36} = 10^0.66, about **4.6 to 1**.

## Common confusions | Why each one is tempting
- **"Staggered means anti."** Anti and gauche are both staggered. The words say where two particular groups are.
- **Counting two groups on the same carbon.** Only pairs across the bond, one front and one back, interact here.
- **Counting anti groups.** At 120° or 180° apart they cost nothing.
- **"Eclipsed forms are different compounds."** They are the same molecule, caught at a bad moment.

## [copy] In your notebook | Drawings first, then the why
### Newman projections (wide)
!draw newman front=CH3*,H,H back=CH3*,H,H turn=180 // Anti: 0
!draw newman front=CH3*,H,H back=CH3*,H,H turn=60 // Gauche: 0.9
!draw newman front=CH3*,H,H back=CH3*,H,H turn=0 // Eclipsed: 4.5
Front :: The point; back: the circle
Torsional strain :: Eclipsed bonds repel
Steric strain :: Big groups touch
Method :: List the front–back pairs that are eclipsed or gauche, look up each, add
Ratio :: 10^{difference/1.36} at 25 °C

## [practice] Check yourself | Try first, then open the answer
? What is the rotation barrier of propane, according to the table?
: The front {CH3} carbon has three hydrogens. The back carbon has one {CH3} and two H. Eclipsed: H/H 1.0 twice and H/{CH3} 1.4, so **3.4 kcal/mol**. The staggered form has no gauche {CH3} pair and costs 0.
? What percentage of butane is anti at 25 °C? There are two gauche forms, 60° and 300°.
: The anti form is favored over *each* gauche form by 10^{0.9/1.36} = 4.6. So the shares are 4.6 : 1 : 1, and anti makes up 4.6/6.6 = **70%**.
? Look along C2–C3 of 2,3-dimethylbutane. Both carbons carry two {CH3} and one H. What is the energy of the best form, and where are the two hydrogens?
: The best form has the hydrogens anti. Then each {CH3} is gauche to one {CH3} of the other carbon and anti to the other. That makes two gauche pairs, 1.8 kcal/mol. With the hydrogens gauche there are three such pairs, 2.7.
!draw newman front=CH3,CH3,H back=H,CH3,CH3 turn=60 {Hydrogens anti: 1.8}
? Can you put anti-butane in one bottle and gauche-butane in another?
: No. The hill between them is under 4 kcal/mol, so they interconvert billions of times per second. You always have the mixture.
