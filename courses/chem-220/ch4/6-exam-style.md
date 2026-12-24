# Exam-style problems | New problems, modelled on your exams and problem sets

## How to use this section
Each problem is new, but it has the form, the difficulty and the traps of a real one. The code beside the answer button names its model: **E1-26 4b** is Exam 1, 2026, problem 4b. **F** is the final, **PE** a practice exam and **PS** a problem set. If a problem gives a table of strain values, use that table and nothing else.

## [copy] What the keys look for
### Strain problems
1. Draw *both* chairs, or every conformer asked for. Up stays up.
2. Mark each penalty on the drawing, where it occurs.
3. Add them up in writing.
4. Turn the difference into a ratio: 1.36 kcal/mol is 10 to 1.
### Names
Every detail counts :: Chain length, numbers, *cis* or *trans*, R or S
### "Why" questions about rings
Name both :: Angle strain *and* eclipsed bonds; add a Newman projection

## [practice] Problems
? Draw: (a) 5-isopropyl-2,2-dimethyloctane, (b) 2-chloro-4-methylcyclohexanone, (c) *trans*-3-hexen-1-ol, (d) *cis*-2-*trans*-5-octadiene. | like E1-26 2a
: Parent first, then number it, then hang on the groups.
!draw CC(C)(C)CCC(C(C)C)CCC{(a)} + O=C1CCC(C)CC1Cl{(b)}
!draw OCC/C=C/CC{(c)} + C/C=C\C/C=C/CC{(d)}
? Name both compounds. | like PS1-24 1
!draw CCC(Br)C(C)CC(C)C{A} + OC1C=CC(C)C1{B}
: **A:** seven carbons. From the right the groups come at 2, 4 and 5, from the left at 3, 4 and 6, so number from the right: 5-bromo-2,4-dimethylheptane. **B:** the OH gives the ending and sits on C1. Number toward the double bond: 4-methyl-2-cyclopenten-1-ol.
? Look along C2–C3 of 2-chlorobutane. Find the strain at 0°, 60°, … 360°, where the angle is the one between the two {CH3} groups, and plot it. Then give the ratio of the two best conformers. Values (kcal/mol), eclipsed: H/H 1.0, H/Cl 1.1, H/{CH3} 1.4, Cl/{CH3} 1.4, {CH3}/{CH3} 2.5. Gauche: {CH3}/{CH3} 0.9, Cl/{CH3} 0.4, all others 0. | like E1-24 5
: C2 in front carries {CH3}, Cl and H. C3 behind carries {CH3}, H and H.
| Angle | What costs energy | Total |
|---|---|---|
| 0°, 360° | 2.5 + 1.1 + 1.0 | 4.6 |
| 60° | {CH3}/{CH3} 0.9 + Cl/{CH3} 0.4 | 1.3 |
| 120° | 1.4 + 1.4 + 1.0 | 3.8 |
| 180° | Cl/{CH3} 0.4 | **0.4** |
| 240° | 1.4 + 1.4 + 1.1 | 3.9 |
| 300° | {CH3}/{CH3} 0.9 | **0.9** |
!draw energy 4.6:0° 1.3:60° 3.8:120° 0.4:180° 3.9:240° 0.9:300° 4.6:360° {Angle between the two CH_3 groups}
!draw newman front=CH3,Cl,H back=CH3*,H,H turn=180 // 180°: 0.4
!draw newman front=CH3,Cl,H back=CH3*,H,H turn=300 // 300°: 0.9
The difference is 0.5, so the ratio is 10^{0.5/1.36} = **2.3 : 1**.
? A cyclohexane has Cl on C1 (up), {CH3} on C3 (up) and {CH3} on C4 (down). Draw both chairs, find the strain of each, and give the ratio at 25 °C. Values, 1,3-diaxial: {CH3}/H 0.9, Cl/H 0.3, Cl/{CH3} 1.2. Gauche: {CH3}/{CH3} 0.9. | like E1-26 4b
: In one chair all three groups are axial, in the other all are equatorial.
!draw chair 1u=Cl 3u=CH3 4d=CH3 // All axial: 4.2
!draw chair flip 1u=Cl 3u=CH3 4d=CH3 // All equatorial: 0.9
**All axial.** On the upper face Cl, the {CH3} of C3 and the H of C5 meet: Cl/{CH3} 1.2 + Cl/H 0.3 + {CH3}/H 0.9. On the lower face the {CH3} of C4 meets two H: 1.8. The two {CH3} groups are anti to each other. Total **4.2**.

**All equatorial.** Only the neighbors on C3 and C4 are gauche: **0.9**.

The difference is 3.3, so the ratio is 10^{3.3/1.36}, about **270 : 1** for the equatorial chair.
? Draw a Newman projection along C1–C2 of *cis*-1,2-dimethylcyclobutane. Estimate the strain between the two {CH3} groups (eclipsed 2.5, gauche 0.9). | like E1-26 2d
: The ring is folded by only about 25°, and so are the {CH3} groups. That is much closer to eclipsed (0°) than to gauche (60°), so about **1.8 to 2 kcal/mol**. In a five-membered ring, with an angle near 45°, it would be less.
!draw newman front=CH3*,H,CH2 back=CH3*,H,CH2 turn=25 {CH_2 = the rest of the ring}
? Draw a dimethylcyclohexane whose two chairs are present exactly 1 : 1. Then draw one in which the two chairs differ as much as possible. | like PE1-24 2f
: **1 : 1:** any isomer with one axial and one equatorial {CH3} in each chair: *cis*-1,2, *trans*-1,3 or *cis*-1,4. **Largest difference:** *cis*-1,3. Both groups equatorial cost nothing, and both axial collide with each other: 3.7 + 0.9 + 0.9 = 5.5 kcal/mol.
!draw chair 1u=CH3 4u=CH3 // *cis*-1,4: one axial, one equatorial
!draw chair flip 1u=CH3 4u=CH3 // After the flip: the same again
? Draw both chairs of *trans*-1-isopropyl-3-methylcyclohexane and circle the better one. | like E1-26 4a
: *Trans*-1,3 always has one group axial. The larger isopropyl group takes the equatorial place, so the second chair is better.
!draw chair 1u=CH(CH3)2 3d=CH3 // Isopropyl axial
!draw chair flip 1u=CH(CH3)2 3d=CH3 // {CH3} axial: **better**
? Cyclohexane has no ring strain, but cyclooctane has almost 10 kcal/mol, although an eight-membered ring could easily have angles of 109.5°. Where does the strain come from? | like E1-26 2h
: Good angles are not enough. In the chair of cyclohexane every bond is also perfectly staggered. An eight-membered ring cannot have both at once: some bonds stay partly eclipsed, and hydrogens on opposite sides of the ring point inward and bump into each other.
