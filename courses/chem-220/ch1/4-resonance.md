=== Part 2 · 1.8 | When one drawing is not enough

# Resonance | Solomons 1.8 · electrons that spread out

## One molecule, several drawings | Solomons 1.8
Draw the acetate ion and you must decide which oxygen gets the double bond. A double bond is shorter than a single bond, so the two C–O bonds should differ. Measurements say they do not. Both have the same length, in between a single and a double bond.

The fault lies with the drawing, not the ion. Our lines can only show a pair of electrons in one place, but here two pairs are spread over three atoms. We say they are **delocalized**. To describe such a molecule with lines, we need more than one drawing:

!draw CC(=O)[O-]{lp 2:2,3:3} <-> CC([O-])=O{lp 2:3,3:2} | 0:3>0:1-3 0:1-2>0:2
!cap The two **resonance contributors** of acetate. The real ion is their average, the **resonance hybrid**.

Think of a mule. It is a cross between a horse and a donkey, but it is not a horse on Mondays and a donkey on Tuesdays. It is a mule all the time. In the same way acetate does not flip between the two forms. It has one structure, with half a negative charge on each oxygen, and the double-headed arrow <-> says "both drawings together describe this". It is not the equilibrium arrow <=>.

## What may move and what may not
We turn one contributor into another with **curved arrows**. A curved arrow always shows a pair of electrons moving. It starts where the pair is now (a lone pair or a bond) and points to where it goes (an atom, or the space between two atoms).

- **Only lone pairs and π electrons move.** Atoms never move, and single bonds never break. If a hydrogen has changed places, you have drawn a different compound.
- **Never exceed an octet.** If you push electrons toward a carbon that already has four bonds, another pair must leave it at the same time.
- **The total charge stays the same,** because no electrons are gained or lost.
- **Charges follow the arrows.** An atom that gives its lone pair into a new bond becomes one unit more positive. An atom that receives a pair becomes one unit more negative.

## The patterns to look for
Almost every case is one of four patterns. In each of them, something with electrons to give, or something that lacks electrons, sits *right next to* a π bond or another such atom. If a carbon with four single bonds stands in between, nothing can pass.

**A lone pair next to a π bond.** The lone pair moves in, and the π bond moves on to the far atom:

!draw C=C(C)[O-]{lp 3:3} <-> [CH2-]C(C)=O{lp 0:1,3:2} | 0:3>0:1-3 0:0-1>0:0

**A π bond next to a positive carbon.** The π bond shifts over, and the charge jumps to the other end:

!draw C=C[CH2+] <-> [CH2+]C=C | 0:0-1>0:1-2

**A lone pair next to a positive carbon.** The lone pair fills the gap:

!draw CO[CH2+]{lp 1:2} <-> C[O+]=C{lp 1:1} | 0:1>0:1-2

**A polar π bond by itself.** The pair moves onto the more electronegative atom:

!draw CC(C)=O{lp 3:2} <-> C[C+](C)[O-]{lp 3:3} | 0:1-3>0:3

Rings with alternating double bonds, such as benzene, let every π bond move one place over. And an **amide** combines the first and the last pattern. Its nitrogen pushes and its oxygen pulls:

!draw CC(N)=O{lp 2:1,3:2} <-> CC(=[NH2+])[O-]{lp 3:3} | 0:2>0:1-2 0:1-3>0:3
!draw C1=CC=CC=C1 <-> C1C=CC=CC=1 | 0:0-1>0:1-2 0:2-3>0:3-4 0:4-5>0:5-0

## Not all contributors count equally
The hybrid looks most like its best contributor. To find it, ask these questions in order:

1. **Does every atom have an octet?** This matters most. {CH3O^+=CH2} beats {CH3O–CH2+}, even though it puts the positive charge on oxygen, because in the other form carbon has only six electrons.
2. **How many charges are there?** Fewer is better. That is why the form of acetone without charges is the main one.
3. **Where is the negative charge?** It is better on a more electronegative atom. For the enolate above, the form with O^− is the major one.

Equivalent contributors, like the two of acetate, count the same. A molecule with several good contributors is especially stable, because spreading electrons over more atoms lowers their energy.

### Worked example: Where does the negative charge of phenoxide go?
Start with the lone pair on oxygen, next to a π bond of the ring. Push it in, and the π bond moves on to the next carbon. That carbon now has a lone pair and is again next to a π bond, so repeat.

!draw [O-]c1ccccc1{lp 0:3} <-> O=C1C=CC=C[CH-]1{lp 0:2,6:1} <-> O=C1C=C[CH-]C=C1{lp 0:2,4:1} <-> O=C1[CH-]C=CC=C1{lp 0:2,2:1}

The charge visits the two carbons next to C–O (called **ortho**) and the one opposite (**para**). It skips the two in between (**meta**). The first form, with the charge on oxygen and the benzene ring intact, counts most. This is why phenol gives up its proton so much more easily than an ordinary alcohol, a point Chapter 3 picks up.

## What resonance explains
- **Bond lengths.** Benzene's six C–C bonds are all 1.39 Å, between single (1.54) and double (1.34).
- **Stability.** An ion that can spread its charge is more stable, and so it forms more easily.
- **Reactivity.** The minor form of acetone says that the C=O carbon is short of electrons. Reactions happen exactly there.
- **Shape.** The nitrogen of an amide is flat, not pyramidal, because its lone pair is busy forming part of a double bond.

## Common confusions | why each one is tempting
- **"The molecule switches back and forth."** The double-headed arrow looks like motion. It is not. There is one structure.
- **"A minor contributor is there for a small part of the time."** It is a small part of the description, all of the time.
- **Five bonds on carbon.** This happens when you push a pair in and forget to push another out. Check the carbon the arrow points at.
- **Jumping over an sp^3 carbon.** Delocalization needs neighbors in an unbroken row.

## [copy] In your notebook | drawings first, then the why
### Resonance patterns (wide)
!draw C=C(C)[O-]{lp 3:3} <-> [CH2-]C(C)=O{lp 0:1,3:2} | 0:3>0:1-3 0:0-1>0:0
!draw C=C[CH2+] <-> [CH2+]C=C | 0:0-1>0:1-2
!draw CO[CH2+]{lp 1:2} <-> C[O+]=C{lp 1:1} | 0:1>0:1-2
what moves :: lone pairs and π electrons only; never atoms, never σ bonds
arrow :: starts at a pair, ends at an atom or a bond
ranking :: 1. full octets, 2. few charges, 3. negative charge on the electronegative atom
meaning :: one real structure, the average of all contributors; more good contributors, more stable
in a ring :: the charge reaches ortho and para, never meta

## [practice] Check yourself | try first, then open the answer
? Draw the second contributor of nitrite, {NO2−}, with arrows. What do you expect for the two N–O bonds?
: Push a lone pair from O^− down to make N=O, and push the old N=O pair onto its oxygen. The two forms are equivalent, so both bonds have the same length.
!draw [O-]N=O{lp 0:3,1:1,2:2} <-> O=N[O-]{lp 0:2,1:1,2:3} | 0:0>0:0-1 0:1-2>0:2
? Which cation is more stable, {CH3CH2+} or {CH3OCH2+}? Why?
: The second. Its oxygen shares a lone pair with the positive carbon, which gives a contributor where every atom has an octet. The ethyl cation has no such neighbor.
? In the enone {CH2=CH–CO–CH3}, two carbons are electron-poor. Which ones?
: The C=O carbon, and the carbon at the far end of the C=C. Pushing C=O onto oxygen leaves + on carbon, and the neighboring C=C then moves over and passes the charge to its end.
!draw CC(=O)C=C{lp 2:2} <-> C[C+]([O-])C=C{lp 2:3} <-> CC([O-])=C[CH2+]{lp 2:3}
? Can the lone pair of the nitrogen in {CH2=CH–CH2–NH2} take part in resonance with the C=C? And in {CH3–CH=CH–NH2}?
: Only in the second. In the first, an sp^3 {CH2} stands between them and breaks the row. In the second, N sits right next to the π bond.
!draw CC=CN{lp 3:1} <-> C[CH-]C=[NH2+]{lp 1:1} | 0:3>0:2-3 0:1-2>0:1
