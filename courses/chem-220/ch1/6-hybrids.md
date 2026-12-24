# Hybrid orbitals: sp^3, sp^2 and sp | Solomons 1.12–1.15 · Why carbon has the shapes it has

## The puzzle and its solution | Solomons 1.12
Carbon has one electron in each of two p orbitals. Taken literally, it should make two bonds, 90° apart. Real carbon makes four, and in methane they are identical and 109.5° apart.

The way out is to remember that orbitals are waves, and waves can be mixed. Carbon blends its s orbital with p orbitals to get new ones, called **hybrid orbitals**. The number of orbitals stays the same: mix four and you get four. Hybrids have one big lobe that reaches far toward the partner atom, so they overlap better and make stronger bonds. That gain more than pays for the mixing.

How many p orbitals are mixed in depends on how many directions carbon needs.

## Three kinds of carbon
**sp^3: four directions.** One s and three p orbitals make four hybrids that point to the corners of a tetrahedron. This is every carbon with four single bonds. All of its bonds are σ bonds, so the parts of the molecule can spin around them freely.

**sp^2: three directions.** One s and two p orbitals make three hybrids in a plane, 120° apart. The third p orbital is left over, and it stands upright on that plane. When two such carbons meet, one hybrid from each makes a σ bond, and the two leftover p orbitals merge sideways into a π bond. That is a double bond.

**sp: two directions.** One s and one p orbital make two hybrids in a straight line. Two p orbitals are left over, so an sp carbon can take part in two π bonds: a triple bond, or two double bonds side by side.

!draw orbital sp3 // sp^3: tetrahedral, 109.5°
!draw orbital sp2 // sp^2: flat, 120°, one p left over
!draw orbital sp // sp: straight, 180°, two p left over

!draw orbital ethene // Ethene: all six atoms lie in one plane
!draw orbital ethyne // Ethyne: all four atoms lie on one line

The p orbitals of a double bond must stay side by side to overlap. Turning one end of ethene by 90° would break the π bond, which costs about 63 kcal/mol. At room temperature this does not happen. So 2-butene exists as two separate compounds, one with its {CH3} groups on the same side (**cis**) and one with them on opposite sides (**trans**).

!draw C/C=C\C{cis-2-Butene} + C/C=C/C{trans-2-Butene}

## How to find the hybridization of any atom
Count the **groups** around the atom: each neighboring atom is one group, however many bonds lead to it, and each lone pair is one group.

!copy
| Groups | Hybrid | Shape of the groups | Where you see it |
|---|---|---|---|
| 4 | sp^3 | Tetrahedral, 109.5° | Alkane C; O of water and alcohols; N of amines |
| 3 | sp^2 | Flat, 120° | C of C=C and C=O; carbocations; O of C=O |
| 2 | sp | Straight, 180° | C of C≡C; C and N of C≡N; middle C of C=C=C |

!draw C=O{lp 1:2; tag 0:sp^2} + CC#C{tag 0:sp^3,1:sp,2:sp} + C=C=C{tag 0:sp^2,1:sp,2:sp^2} + CC#N{lp 2:1; tag 0:sp^3,1:sp}

**One exception is worth knowing.** A lone pair *next to a π bond* wants to join in the resonance you met in section 4, and it can only do that from a p orbital. So the atom becomes sp^2 and flat, even though it has four groups. The nitrogen of an amide is the most important example.

### Worked example: What is special about allene, {CH2=C=CH2}?
The middle carbon has two groups, so it is sp and has two leftover p orbitals at right angles to each other. One makes the π bond to the left and the other the π bond to the right. The two π bonds are therefore perpendicular, and so are the two {CH2} groups at the ends: if one lies flat on the table, the other stands upright. You could not have guessed that from the flat drawing.

## More s character: shorter, stronger, more electronegative
An sp hybrid is half s (50%), an sp^2 hybrid one third (33%), and an sp^3 hybrid one quarter (25%). Electrons in an s orbital are closer to the nucleus. So the more s character a carbon has, the closer and tighter it holds its bonding electrons. Three facts follow from this one idea.

| Bond | Length (Å) | Compare |
|---|---|---|
| # C–H bonds |
| On sp^3, sp^2, sp carbon | 1.10, 1.08, 1.06 | Shorter and stronger with more s |
| # C–C single bonds |
| sp^3–sp^3 | 1.54 | Ethane |
| sp^3–sp^2 | 1.50 | Propene |
| sp^2–sp^2 | 1.47 | Middle bond of 1,3-butadiene |
| sp^2–sp | 1.43 | {CH2=CH–C≡CH} |
| # Multiple bonds |
| C=C, C≡C | 1.34, 1.20 | More shared pairs pull harder |

First, single bonds are not all 1.54 Å. Second, to rank bond lengths, look at the bond order first (triple is shorter than double, double shorter than single) and at s character second. Third, an sp carbon holds electrons so well that a hydrogen on it can be pulled off as {H+}. That makes terminal alkynes surprisingly acidic, which Chapters 3 and 7 put to use.

## Common confusions | Why each one is tempting
- **"A double bond counts as two groups."** It points in one direction, so it is one group.
- **"Nitrogen with three bonds and a lone pair is always sp^3."** Not next to a C=O or C=C. Check the neighbors first.
- **"Hybridization is something the atom does before it reacts."** It is our way to describe the bonds that are there. The shape comes first.

## [copy] In your notebook | Drawings first, then the why
### Finding the hybridization (wide)
!draw orbital sp3 // 4 groups: sp^3
!draw orbital sp2 // 3 groups: sp^2
!draw orbital sp // 2 groups: sp
Count :: Neighbors + lone pairs; a double or triple bond is one group
Exception :: A lone pair next to a π bond makes the atom sp^2 and flat (amide N)
Double bond :: σ + π; cannot rotate (63 kcal/mol), so cis and trans are different compounds
s character :: 25, 33, 50%: more s means shorter and stronger bonds, and a more electronegative carbon

## [practice] Check yourself | Try first, then open the answer
? Give the hybridization of every carbon and of the nitrogen in {CH3–C≡N}.
: The {CH3} carbon has four groups: sp^3. The C≡N carbon has two neighbors: sp. Nitrogen has one neighbor and one lone pair, two groups: sp.
? Rank these by length: C–C in ethane, C=C in ethene, C–C in propene, C≡C in ethyne.
: C≡C (1.20) < C=C (1.34) < C–C in propene (1.50) < C–C in ethane (1.54). Bond order decides first. Between the two single bonds, the one on an sp^2 carbon is shorter.
? Which oxygen in methyl acetate, {CH3CO2CH3}, is sp^2?
: Both. The C=O oxygen has one neighbor and two lone pairs, so three groups. The other oxygen has two neighbors and two lone pairs, which looks like sp^3, but one lone pair sits next to C=O and takes part in resonance. So it is sp^2 as well.
!draw CC(=O)OC{lp 2:2,3:2}
