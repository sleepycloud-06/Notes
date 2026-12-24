# Cations that build rings | Builds on Solomons 8.2, problems 5.52 and 8.63 · How nature makes steroids in one step

## An alkene as the nucleophile | From the same molecule
A cation needs electrons. In Chapter 8 it took them from water or bromide. If a second C=C is in the same molecule, at the right distance, *it* becomes the nucleophile. A C–C bond and a ring form:

!draw CC(C)=CCC/C(C)=C/COC(C)=O{Geranyl acetate} ->{H^+} C[C+](C)CCCC(C)=CCOC(C)=O{3° cation}
!draw C[C+](C)CCCC(C)=CCOC(C)=O -> CC1(C)CCC[C+](C)C1COC(C)=O{new 3° cation} ->{− H^+} CC1=CCCC(C)(C)C1COC(C)=O | 0:6-8>0:1~0.6

Look at the choices the molecule makes:

1. **Where does {H+} go?** To the C=C that gives a tertiary cation, and that is not next to the acceptor {CH2OAc}.
2. **Which carbon attacks?** The one that closes a ring of **six** *and* leaves the plus on a **tertiary** carbon.
3. **How does it end?** The last cation loses {H+} or takes a nucleophile.

## One after another: polyene cyclization
Now give the chain a third, a fourth and a fifth C=C. The new cation is again next to an alkene at the right distance, and the game goes on. One proton starts it, and several rings close like a zipper. Nature does this with **squalene**, a chain of 30 carbons with six C=C. One enzyme makes *four* rings and seven stereocenters from it, in a single step. After some shifts of H and {CH3} the product is lanosterol, the mother of cholesterol.

!eq Squalene -> squalene oxide -> (acid, enzyme) lanosterol -> cholesterol

**Why is only one of 128 possible stereoisomers formed?** Two reasons, found by Albert Eschenmoser and Gilbert Stork (1955):

- The chain folds into **chairs**. Each C=C is attacked from one face by the cation and gives its electrons on the other face: ***anti*** addition, again and again.
- So the shape of each C=C is written into the product. An ***E*** alkene gives a ***trans*** ring junction, a *Z* alkene a *cis* one.

The chain alone knows how to fold. Without the enzyme, a clever chemist can do it as well (William Johnson made the steroid progesterone in this way in 1971). The enzyme adds one thing: it holds the chain in *one* of two mirror-image folds, so that a single **enantiomer** comes out. This is the answer to problem 5.52. An achiral chain with an achiral acid gives a *racemate*, however many centers form at once.

### Worked example: Follow the electrons
Such a chain can also end in a benzene ring. What forms from homogeranylbenzene, {C6H5CH2CH2CH=C(CH3)CH2CH2CH=C(CH3)2}, with acid?

1. {H+} goes to the last C=C: tertiary cation at {C(CH3)2}.
2. The middle C=C attacks and closes ring A (six). The plus is now on the carbon with {CH3}, tertiary.
3. The benzene ring attacks this cation in a Friedel–Crafts reaction ([Chapter 15](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch15-aromatics.html#s3)) and closes ring B (six).
4. Loss of {H+} brings the sextet back. The *E* alkene makes the junction ***trans***.

!draw CC(C)=CCC/C(C)=C/CCc1ccccc1 ->{acid} CC1(C)CCC[C@]2(C)c3ccccc3CC[C@@H]12{Trans, racemic}

## Shifts at the end
If the last cation can become better by a 1,2-shift of H or {CH3}, it does ([Chapter 7](https://sleepycloud-06.github.io/Notes/courses/chem-220/ch7-elimination.html#s4)). In the lanosterol synthesis two H and two {CH3} groups move in a row, each one *anti* to the one before. It looks like magic, but every step is one that you know.

## Common confusions | Why each one is tempting
- **Attack with the wrong end of the C=C.** Draw both. Take the one with ring size six (or five) *and* the better cation.
- **"So many centers, so many isomers."** *anti* additions and chairs leave only one relative configuration.
- **One enantiomer from an achiral acid.** Always a racemate. Only a chiral catalyst or enzyme chooses.
- **Water in the flask.** It would catch the first cation. These reactions use dry solvents and Lewis acids.

## [copy] In your notebook
### A C=C closes a ring (wide)
!draw C[C+](C)CCCC(C)=CCOC(C)=O -> CC1(C)CCC[C+](C)C1COC(C)=O | 0:6-8>0:1~0.6
Rule :: Ring of six, new cation tertiary
*E* alkene :: *Trans* junction; *Z*: *cis*
### Steroids
Squalene :: One enzyme, four rings, one step
No enzyme :: Same shape, but racemic

## [practice] Check yourself | Try first, then open the answer
? 6-Methyl-5-hepten-2-ol is treated with acid. A ring forms without water being lost. What is the product?
: {H+} adds to the C=C: tertiary cation {(CH3)2C^+}. The OH in the same molecule attacks: a cyclic ether with six atoms, 2,2,6-trimethyltetrahydropyran.
!draw CC(O)CCC=C(C)C ->{H^+} CC1CCCC(C)(C)O1
? Why does the cation in the first drawing not attack the *other* carbon of the C=C, the one with {CH3}?
: It would close a ring of five, but leave the plus on a **secondary** carbon next to {CH2OAc}. The ring of six with a tertiary cation is far better.
? Squalene oxide opens with acid at the more substituted carbon. Which ring bond breaks, and why does the reaction start there? | like S8.63
: The C–O bond at the carbon with two {CH3} groups. It becomes a tertiary cation (or nearly one), exactly where the next C=C can reach it. The oxygen stays on the neighbor and becomes the OH group of cholesterol at C3.
? A chemist builds a triene with a *Z* C=C in the middle and treats it with {SnCl4}. What changes in the product compared with the *E* isomer?
: The ring junction that this C=C forms becomes ***cis*** instead of *trans*. The additions are still *anti*; the shape of the alkene is copied into the product.
