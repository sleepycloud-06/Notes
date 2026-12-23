# Which alkene, and which shape? | builds on Solomons 7.7, problem 7.63 · eliminations that remember the starting material

## *Anti* in an open chain | stereospecific E2
In rings you learned to look for the axial H. In an open chain the bonds can turn, so an *anti* H can always be found. But if the carbon that loses the H carries only **one** H, there is only one shape that works, and it decides between *E* and *Z*.

### Worked example: Two diastereomers of 2-bromo-3-phenylbutane
!draw C[C@@H](Br)[C@H](C)c1ccccc1{(2R,3R)} ->{NaOEt} C/C=C(\C)c1ccccc1{E}
!draw C[C@@H](Br)[C@@H](C)c1ccccc1{(2R,3S)} ->{NaOEt} C/C=C(/C)c1ccccc1{Z}

**How to find the answer without a model:**

1. Turn the molecule so that H and Br are *anti*: one up, one down, in the plane of the paper.
2. The other two groups on each carbon now point toward you or away from you.
3. Groups that both point toward you end up on the **same side** of the C=C.

One diastereomer, one alkene: the reaction is **stereospecific**. This is the best proof that both bonds break in one step with a fixed geometry. By E1 both diastereomers would give the same mixture.

## Deuterium tells the same story
Mark *one* H of 2-bromobutane: (2*R*,3*R*)-2-bromo-3-deuteriobutane. E2 gives *trans*-2-butene **with** D and *cis*-2-butene **without** D. Why? To make the *trans* alkene, H must stand *anti* to Br while the {CH3} groups are apart. To make the *cis* alkene, it is D that stands there. If the elimination were *syn*, it would be exactly the other way round.

!draw C[C@@H](Br)[C@H]([2H])C{(2R,3R)} ->{KOEt} C\C=C(/[2H])C{trans, with D} + C/C=C\C{cis, no D}

## Taking off two halogens
A 1,2-dibromide loses *both* bromines with NaI in acetone, or with zinc. Iodide attacks one bromine, the electrons of this C–Br bond make the C=C, and the other bromide leaves. It is an E2 reaction with {Br^+} in place of {H^+}, and it is also ***anti***:

!draw C[C@H](Br)[C@H](Br)C{meso} ->{NaI | acetone} C/C=C/C{trans}
!draw C[C@H](Br)[C@@H](Br)C{racemic} ->{NaI | acetone} C/C=C\C{cis}

Together with the addition of {Br2}, also *anti*, you get back exactly the alkene you started from. So you can *protect* a C=C as its dibromide.

## When *syn* wins
E2 prefers 180°, but it can also use 0° ([Honors 1](https://sleepycloud-06.github.io/Notes/courses/chem-220/honors-1-orbitals.html#s3)). That happens in rigid rings that offer no *anti* H, such as norbornyl halides or some rings of five. The price is a slower reaction.

Reactions *without* a base are always *syn*. In these the molecule carries its own base and forms a ring: esters at 450 °C, xanthates, amine oxides, sulfoxides and selenoxides. You find them as a family in the note on [pericyclic reactions](https://sleepycloud-06.github.io/Notes/courses/chem-221/pericyclic.html#s6).

!copy
| You want | Method | H and leaving group |
|---|---|---|
| more substituted alkene | small base, Br or I | *anti* |
| less substituted alkene | *tert*-butoxide; or {R3N^+} (Hofmann) | *anti* |
| no base, mild | selenoxide, 25 °C | *syn* |
| no rearrangement from an alcohol | {POCl3}, pyridine | *anti* |
| exactly one place, no choice | Wittig reaction ([Chapter 16](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch16-aldehydes.html#s9)) | |

## Common confusions | why each one is tempting
- **"Zaitsev gives the *trans* alkene, always."** Only if the molecule can choose between two H. With a single H the starting configuration decides.
- **Stereospecific and stereoselective.** *Specific:* different starting isomers give different products. *Selective:* one product is preferred, whatever the start.
- **Iodide as a nucleophile at carbon.** In the debromination it attacks *bromine*.
- **Reading *syn* and *anti* as *cis* and *trans*.** The first pair describes how groups leave, the second pair the product.

## [copy] In your notebook
### One H, one alkene (wide)
!draw C[C@@H](Br)[C@H](C)c1ccccc1{(R,R)} ->{base} C/C=C(\C)c1ccccc1{E}
method :: H and X *anti* in the plane; groups that point to the same side of the paper end up *cis*
### Debromination
NaI or Zn :: *anti*; *meso* gives *trans*, racemic gives *cis*
### Words
stereospecific :: the start decides
stereoselective :: the easier path decides

## [practice] Check yourself | try first, then open the answer
? 2-Bromobutane gives both *cis*- and *trans*-2-butene by E2, but (2*R*,3*R*)-2-bromo-3-phenylbutane gives only one 2-phenyl-2-butene. Why?
: C3 of 2-bromobutane has **two** H atoms. Each of them can stand *anti* to Br, and each gives another alkene. In the second compound C3 has only **one** H, so there is one *anti* shape and one alkene.
? Which dibromide gives *cis*-2-pentene with NaI: (2*S*,3*R*)- or (2*S*,3*S*)-2,3-dibromopentane?
: **(2*S*,3*S*)** (and its mirror image). The (2*S*,3*R*) isomer gives *trans*.
!draw C[C@H](Br)[C@@H](Br)CC{(2S,3S)} ->{NaI} C/C=C\CC
? *trans*-2-Butene is treated with {Br2}, and the product with NaI in acetone. What do you get? And from *cis*-2-butene?
: *trans* gives the *meso* dibromide, and this gives ***trans*** back. *cis* gives the racemic dibromide, and this gives ***cis*** back. Two *anti* steps cancel each other.
? Both diastereomers of 2-chloro-3-phenylbutane give the *same* 1 : 3 mixture of alkenes in warm aqueous ethanol without base. What does it mean?
: There is a common intermediate that has forgotten the start: a **cation**, so E1 (together with S_N1). It loses the proton at leisure and prefers the more stable alkene.
