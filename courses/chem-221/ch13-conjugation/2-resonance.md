# Resonance structures, done properly | Solomons 13.4 · Five moves, four tests

## What they are | Solomons 13.4A
A Lewis structure can put a pair on one atom or between two atoms. It has no sign for "a pair spread over three". So we draw several structures and say: the truth is a mixture. The rules follow from this:

1. **Only electrons move.** Atoms stay where they are. If an H has changed its place, you have drawn two different compounds, *tautomers*.
2. **Every structure must be a proper Lewis structure.** Never more than eight electrons on C, N or O.
3. **The number of unpaired electrons stays the same.**
4. **All atoms that take part lie in one plane** (or nearly), so that their p orbitals can touch.
5. **The hybrid is lower in energy than any of the drawings.** The more *good* structures there are, the more stable it is. Equal structures help the most.

## Five moves are enough | Solomons 13.4, extended
Almost every resonance structure in this course comes from one of these five patterns. Learn to see them, and you will not have to guess.

**1. A lone pair next to a π bond.** The pair moves in, the π pair moves on.
!draw [O-]C=C{lp 0:3} <-> O=C[CH2-]{lp 2:1} | 0:0>0:0-1 0:1-2>0:2
**2. A positive carbon next to a π bond.** The π pair moves over.
!draw C=C[CH+]C <-> [CH2+]C=CC | 0:0-1>0:1-2
**3. A lone pair next to a positive carbon.** The pair makes a new π bond. Now everyone has an octet.
!draw CO[CH2+]{lp 1:2} <-> C[O+]=C{Larger share ; lp 1:1} | 0:1>0:1-2
**4. A π bond between two unequal atoms.** The pair moves to the more electronegative one.
!draw CC(C)=O{lp 3:2} <-> C[C+](C)[O-]{Small share ; lp 3:3} | 0:1-3>0:3
**5. A ring of alternating π bonds.** All pairs move one place on.
!draw C1=CC=CC=C1 <-> C1C=CC=CC=1 | 0:0-1>0:1-2 0:2-3>0:3-4 0:4-5>0:5-0

An *sp*^3 carbon stops everything. It has no p orbital to pass electrons on.

## Which structure counts most? | Solomons 13.4B
Go through these tests *in this order*:

1. **Full octets** for C, N, O. This beats everything else, even a positive charge on oxygen.
2. **More covalent bonds.** Usually the same structure wins.
3. **Fewer separated charges.**
4. If there must be charges: **minus on the more electronegative atom, plus on the less electronegative one.** Plus on a more substituted carbon is better than on a less substituted one.

### Worked example: Protonated acetone
!draw CC(C)=[OH+]{Octets everywhere: major} <-> C[C+](C)O{Carbon has six electrons: minor} | 0:1-3>0:3
Test 1 decides. Most of the *structure* is on the left. But the right one tells you where a nucleophile attacks: at carbon. Minor structures are often the ones that explain the *reactions*.

### Worked example: An enamine
!draw CN(C)C=C{lp 1:1} <-> C[N+](C)=C[CH2-]{lp 4:1} | 0:1>0:1-3 0:3-4>0:4
The left one is major: no charges. The right one says that the end carbon of an enamine is rich in electrons, and indeed it is a nucleophile (Chapter 18).

## Cross-conjugation: two systems share one atom | Honors
!draw C=CC(=C)C=C{A cross-conjugated triene} + C=C/C=C/C=C{A linear triene}
In the left molecule you cannot walk from the first C=C to the last one by alternating single and double bonds. The middle C=C can work with one neighbor or with the other, but the two outer ones do not feel each other. Cross-conjugated systems absorb at shorter wavelengths than linear ones.

The same happens in an ester next to a C=C on the *oxygen* side, or in phenyl benzoate. The lone pair of the oxygen is pulled from two sides, and each side gets less.

## What a resonance structure means in terms of orbitals | Honors
Each drawing puts the electrons into orbitals between *two* atoms. A molecular orbital calculation makes no such choice. Its results are two sets of numbers: the electron density on each atom and the **bond order** between two atoms. A good set of resonance structures, weighted sensibly, gives nearly the same numbers.

Two warnings. A resonance arrow is not a motion, so there is no "speed of resonance". And two structures may only be mixed when they are different descriptions of *the same* arrangement of atoms. A classical cation and its rearranged form are two molecules with a barrier in between.

## Common confusions | Why each one is tempting
- **Moving a σ bond or an H.** Only π electrons and lone pairs move.
- **Five bonds on carbon.** If a pair arrives at a carbon with four bonds, another pair must leave.
- **"Resonance structure" for enol and ketone.** An H and a double bond have both changed place: tautomers.
- **Lone pairs that cannot take part.** The lone pair of pyridine lies in the plane of the ring. It is not in a p orbital.
- **Plus on oxygen is always bad.** Oxygen with a plus and an octet is better than carbon with six electrons.

## [copy] In your notebook
### Five moves (wide)
!draw [O-]C=C{lp 0:3} <-> O=C[CH2-]{lp 2:1} | 0:0>0:0-1 0:1-2>0:2
!draw C=C[CH+]C <-> [CH2+]C=CC | 0:0-1>0:1-2
!draw CO[CH2+]{lp 1:2} <-> C[O+]=C{lp 1:1} | 0:1>0:1-2
4 :: Polar π bond: the pair goes to the electronegative atom
5 :: Ring of π bonds: all move on
### Which counts most
Order :: 1. octets 2. more bonds 3. fewer charges 4. charges on the right atoms
Stop :: An *sp*^3 atom, a twisted bond

## [practice] Check yourself | Try first, then open the answer
? Draw the other resonance structures and name the best one. (a) {CH3CH=CH–CH^+–OCH3} (b) {CH2=CH–C(=O)CH3} (c) the anion {CH2=CH–CH^−–CN}
: (a) Three in all. The one with {C=O^+} is best, because every atom has an octet.
!draw C/C=C/[CH+]OC <-> C[CH+]/C=C/OC <-> C/C=C/C=[O+]C{Best}
(b) The neutral one is best. The others put + on the carbonyl carbon and on the end carbon.
!draw C=CC(C)=O{Best} <-> C=C[C+](C)[O-] <-> [CH2+]C=C(C)[O-]
(c) Three in all. Best with the charge on nitrogen.
!draw C=C[CH-]C#N <-> [CH2-]C=CC#N <-> C=CC=C=[N-]{Best}
? Are these pairs resonance structures or isomers? (a) {CH3–N=C=O} and {CH3–O–C≡N} (b) {CH3–C(=O)–NH2} and {CH3–C(O^−)=NH2^+} (c) cyclohexadienol and cyclohexenone
: (a) Isomers: atoms have moved. (b) Resonance structures. (c) Isomers (tautomers).
? Which nitrogen of {CH3–C(=NH)–NH2} (acetamidine) takes the proton, and why is the product so stable?
: The *imine* nitrogen, {=NH}. Its pair is not used in resonance. The cation has two *equal* structures, and each N carries half of the charge. This is why amidines are strong bases (p*K*_a of the cation about 12).
!draw CC(N)=[NH2+] <-> CC(=[NH2+])N
? Two benzene rings joined by one bond (biphenyl) absorb UV light at a longer wavelength than benzene does. If all four positions next to that bond carry {CH3} groups, the spectrum is almost that of two separate rings. Why?
: The four {CH3} groups push the rings out of a common plane. The *p* orbitals on the two joined carbons then stand nearly at a right angle and cannot overlap (rule 4). No overlap, no conjugation.
