# Following the electrons | Solomons 3.1–3.4 · Curved arrows, acids and bases

## A reaction is electrons changing places | Solomons 3.1–3.2
When a reaction happens, some bonds break and others form. Since a bond is a pair of electrons, a reaction is really a story about pairs of electrons moving from one place to another. A **mechanism** tells that story step by step, and its language is the **curved arrow** you already used for resonance.

The rules are the same as before, with one difference: now single bonds may break too.

- The arrow **starts at a pair of electrons**, either a lone pair or a bond.
- It **ends where the pair is going**: at an atom that will own it, or between two atoms that will share it.
- It never starts at a positive charge or at a bare atom. Those have no pair to give.

When a bond breaks, the two electrons usually leave together with one of the atoms. This is **heterolysis**, and it makes ions. If each atom keeps one electron, it is **homolysis**, and it makes radicals. In this course heterolysis is by far the more common.

## Brønsted acids and bases: passing a proton | Solomons 3.3
A **Brønsted acid** gives away a proton, {H+}. A **Brønsted base** takes it. A bare proton is never free in solution. It is always handed directly from one molecule to the other, so the base must reach out for it:

!draw O{lp 0:2} + [H]Cl{lp 1:3} -> [OH3+]{lp 0:1} + [Cl-]{lp 0:4} | 0:0>1:0 1:0-1>1:1
!cap Two arrows. The lone pair of water forms a new bond to H, and the old H–Cl pair stays behind on chlorine.

Read the arrows like a sentence: "Water's lone pair attacks the hydrogen, and the H–Cl bond breaks, leaving its electrons with chlorine." Both happen at the same moment. If you drew only the first arrow, hydrogen would have two bonds, and that is impossible.

Look at the products. {H3O+} could give the proton back, so it is an acid. {Cl−} could take it, so it is a base. Every acid turns into its **conjugate base**, and every base into its **conjugate acid**. The members of such a pair differ by exactly one proton.

## Lewis acids and bases: the bigger picture | Solomons 3.3–3.4
The proton is not the only thing that likes a lone pair. Anything with an empty orbital does. So there is a wider definition:

- A **Lewis base** gives a pair of electrons. Any lone pair can do it, and so can a π bond.
- A **Lewis acid** accepts a pair. It needs an empty orbital: {BF3}, {AlCl3}, a carbocation, or {H+}.

!draw N{lp 0:1} + FB(F)F -> [NH3+][B-](F)(F)F{new 0-1} | 0:0>1:1
!draw C[C+](C)C + [Cl-]{lp 0:4} -> CC(C)(C)Cl{new 1-4} | 1:0>0:1
!cap Two Lewis acid–base reactions. Only one arrow is needed, because nothing has to leave.

When the Lewis base attacks a *carbon* atom, chemists use two other words for the partners. The one with the pair is the **nucleophile** ("loves nuclei"), and the one that is short of electrons is the **electrophile** ("loves electrons"). Nearly all of organic chemistry is a nucleophile meeting an electrophile.

### Worked example: A π bond as a base
An alkene has no lone pair, but it has a π bond, whose electrons are loosely held. With a strong acid it behaves as a base:

!draw C=C + [H]Cl{lp 1:3} -> C[CH2+] + [Cl-]{lp 0:4} | 0:0-1>1:0 1:0-1>1:1

The arrow starts at the middle of the double bond. One carbon gets the hydrogen, and the other loses its share of the pair and becomes a carbocation. This is the first step of most reactions in Chapter 8.

## Common confusions | Why each one is tempting
- **Drawing the arrow from {H+} to the base.** It feels natural to say "the proton goes to the base". But arrows show electrons, not atoms, and the electrons travel the other way.
- **Forgetting the second arrow.** If a hydrogen gets a new bond, its old one must break.
- **"A base must be negative."** It only needs a pair to give. Water, ammonia and even ethene are bases.

## [copy] In your notebook | Drawings first, then the why
### Proton transfer (wide)
!draw O{lp 0:2} + [H]Cl{lp 1:3} -> [OH3+]{lp 0:1} + [Cl-]{lp 0:4} | 0:0>1:0 1:0-1>1:1
Arrow 1 :: From the lone pair of the base to H
Arrow 2 :: From the H–A bond to A
Conjugate pair :: Differs by one {H+}
### Words for the partners
Gives a pair :: Lewis base; called nucleophile when it attacks carbon
Takes a pair :: Lewis acid; called electrophile when it is carbon

## [practice] Check yourself | Try first, then open the answer
? Draw the reaction of methylamine, {CH3NH2}, with acetic acid. Show the arrows.
: The lone pair on nitrogen takes the proton from the O–H, and that bond's electrons stay on oxygen. (The C–H hydrogens are not acidic enough to matter.)
!draw CN{lp 1:1} + [H]OC(C)=O{lp 1:2} -> C[NH3+] + CC(=O)[O-]{lp 3:3} | 0:1>1:0 1:0-1>1:1
? What is the conjugate base of {CH3OH}? And its conjugate acid?
: Take a proton away: {CH3O−}, methoxide. Add one: {CH3OH2+}. Methanol can do both, like water.
? Label the nucleophile and the electrophile: {HO−} + {CH3Br} -> {CH3OH} + {Br−}.
: {HO−} has the lone pairs and attacks carbon, so it is the nucleophile. The carbon of {CH3Br} is δ^+ and is the electrophile.
