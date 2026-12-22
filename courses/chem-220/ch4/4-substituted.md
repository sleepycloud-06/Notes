# Substituted cyclohexanes | Solomons 4.12–4.13 · which chair wins, and by how much

## One group: the rim is better | Solomons 4.12
Put a {CH3} group on cyclohexane. By flipping, the ring can hold it axial or equatorial. The two chairs are no longer equal.

!draw chair 1u=CH3* 3u=H 5u=H // **axial:** {CH3} bumps into two H on the same side
!draw chair flip 1u=CH3* // **equatorial:** it points away from everything

An axial group stands parallel to the two other axial bonds on its side of the ring, two carbons away in each direction. This crowding is a **1,3-diaxial interaction**, also written A^{1,3}. Each {CH3}/H contact costs 0.9 kcal/mol. That number is familiar: it is the gauche interaction of butane, because the geometry is exactly the same.

Two contacts make 1.8 kcal/mol. The ratio is 10^{1.8/1.36} = 10^1.32, about 21 to 1, so 95% of the molecules have the {CH3} equatorial at any moment.

Bigger groups insist even more. A ***tert*-butyl** group costs about 5 kcal/mol when axial, a ratio of several thousand to one. It practically locks the ring in the chair where it is equatorial. Chemists use it for exactly that purpose.

## Two groups: *cis* and *trans* | Solomons 4.13
With two groups on a ring, there are two different *compounds*. In the **cis** isomer both groups are on the same face (both up or both down). In the **trans** isomer they are on opposite faces. A ring flip cannot turn one into the other, because up stays up.

!draw C[C@@H]1CC[C@@H](C)CC1{trans-1,4-dimethylcyclohexane} + C[C@H]1CC[C@@H](C)CC1{cis-1,4-dimethylcyclohexane}

Each of these compounds has two chairs. Which positions the groups take depends on how far apart they are, because axial bonds alternate up and down.

!copy
| Positions | cis | trans |
|---|---|---|
| 1,2 | one axial, one equatorial, in both chairs | both equatorial, or both axial |
| 1,3 | both equatorial, or both axial | one axial, one equatorial, in both chairs |
| 1,4 | one axial, one equatorial, in both chairs | both equatorial, or both axial |

You do not have to memorize this. Draw a chair, mark which axial bonds point up, and read it off.

## Finding the better chair | method
1. **Mark each group as up or down** in the flat drawing: wedge is up, hash is down.
2. **Put the groups on a chair,** keeping up and down.
3. **Flip it:** every axial group becomes equatorial and the reverse. Up stays up.
4. **Count 1,3-diaxial contacts** in each chair: each axial group meets the two other axial positions on its side.
5. **Count gauche contacts** between neighbors on the ring. Two equatorial neighbors are gauche, and so are one axial and one equatorial. Two axial neighbors are anti and cost nothing.
6. **Add up, subtract, convert** into a ratio.

### Worked example: *cis*-1-*tert*-butyl-4-methylcyclohexane
*Cis*-1,4 means one group is axial in either chair. The question is only which one.

!draw chair 1u=C(CH3)3 4u=CH3 // *tert*-butyl axial: about 5
!draw chair flip 1u=C(CH3)3 4u=CH3 // {CH3} axial: 1.8

The larger group takes the equatorial place. The difference is 5 − 1.8 = 3.2 kcal/mol, so the ratio is 10^{3.2/1.36}, more than **200 to 1**.

### Worked example: *trans*-1,2-dimethylcyclohexane, with numbers
!draw chair 1u=CH3 2d=CH3 // both axial: 4 × 0.9 = 3.6
!draw chair flip 1u=CH3 2d=CH3 // both equatorial: one gauche, 0.9

Both axial: each {CH3} meets two axial hydrogens, so 4 × 0.9 = 3.6. The two {CH3} groups are anti to each other and cost nothing. Both equatorial: no diaxial contacts, but the two {CH3} groups are neighbors at 60°, so one gauche contact, 0.9. The difference is 2.7, and the ratio is 10^{2.7/1.36} = 10^2, **100 to 1**.

## When two groups collide
Two axial {CH3} groups on the same side are far worse than {CH3} and H. In *cis*-1,3-dimethylcyclohexane this happens in one of the chairs:

!draw chair 1u=CH3* 3u=CH3* // both axial: 3.7 + 0.9 + 0.9 = 5.5
!draw chair flip 1u=CH3* 3u=CH3* // both equatorial: 0

The {CH3}/{CH3} contact costs 3.7 kcal/mol. Each {CH3} also meets the one axial hydrogen left on that side. With 5.5 against 0, the ratio is about 10,000 to 1. You will practically never find the diaxial form.

## Common confusions | why each one is tempting
- **"*Cis* means both axial or both equatorial."** Only for 1,3. For neighbors and for 1,4 it means one of each.
- **"*Trans* is always more stable."** Not for 1,3: there *cis* can put both groups equatorial, and *trans* cannot.
- **Moving a group to the other face during a flip.** Check up and down after every flip.
- **Counting two axial neighbors as gauche.** One points up and the other down, so they are anti.

## [copy] In your notebook | drawings first, then the why
### Axial is crowded
!draw chair 1u=CH3* 3u=H 5u=H
1,3-diaxial :: an axial group meets two axial neighbors on its side
{CH3}/H :: 0.9 each, so an axial {CH3} costs 1.8 (95% equatorial)
{CH3}/{CH3} :: 3.7
*tert*-butyl :: about 5, locks the ring
### Choosing the chair
1. Up or down for each group.
2. Draw it, flip it, up stays up.
3. Count diaxial and gauche contacts.
4. Ratio = 10^{difference/1.36}.
shortcut :: the biggest group goes equatorial
### *Cis* and *trans*
1,2 and 1,4 :: trans can be e,e; cis is always a,e
1,3 :: cis can be e,e; trans is always a,e

## [practice] Check yourself | try first, then open the answer
? The two chairs of *cis*-1,2-dimethylcyclohexane are present 1 : 1. Explain, and find the strain of each.
: *Cis*-1,2 is always one axial and one equatorial. A flip exchanges them, and since both groups are {CH3}, the two chairs have the same energy. Each has one axial {CH3} (1.8) and one gauche pair (0.9), together 2.7 kcal/mol.
? Which is more stable, *cis*- or *trans*-1,3-dimethylcyclohexane? By how much?
: *Cis*. It can hold both groups equatorial at no cost. *Trans* always has one axial {CH3}, 1.8 kcal/mol.
? In its best chair, glucose has every large group equatorial. What does the flipped chair look like, and how much of it is there?
!draw OC[C@H]1O[C@@H](O)[C@H](O)[C@@H](O)[C@@H]1O{β-glucose}
: All five groups are axial, three on one side and two on the other, with several of them bumping into each other. There is practically none. This may be why nature chose glucose as its most common sugar.
? Two chairs have strains of 0.4 and 1.8 kcal/mol. What is the ratio at 25 °C, and what percentage has the better chair?
: The difference is 1.4, so 10^{1.4/1.36} = 10^1.03, about **11 : 1**. The better chair makes up 11/12 = 91%.
? Draw the better chair of *trans*-1-*tert*-butyl-3-methylcyclohexane. Where is the {CH3}?
: *Trans*-1,3 always has one group axial. The *tert*-butyl group takes the equatorial place, so the {CH3} is axial.
!draw chair flip 1u=C(CH3)3 3d=CH3
