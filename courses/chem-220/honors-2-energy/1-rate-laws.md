# Rate laws: what the slow step tells you | Builds on Solomons 6.5, 6.9 · From a mechanism to an equation, and back

## One step, one line | The basic rule
For a *single* step the rate is simple. Molecules must meet, so the rate is a constant times the concentrations of those that meet:

| Step | Rate |
|---|---|
| A -> products | *k*[A] |
| A + B -> products | *k*[A][B] |

For a reaction with several steps you cannot read the rate law from the overall equation. You must measure it, or derive it from a mechanism. The measured law then tells you a very precise thing:

!copy The rate law counts what is in the transition state of the slow step, measured from the starting materials.

S_N2: rate = *k*[RX][Nu]. Both are at the top of the hill. S_N1: rate = *k*[RX]. Only RX is there.

### Worked example: Read a table
Three experiments with 2-bromo-2-methylbutane, ethanol as solvent:

| [RBr] (M) | [NaOEt] (M) | Rate (M/s) |
|---|---|---|
| 0.010 | 0.10 | 2.0 × 10^−6 |
| 0.020 | 0.10 | 4.0 × 10^−6 |
| 0.010 | 0.30 | 5.9 × 10^−6 |

Twice the halide, twice the rate: first order in RBr. Three times the base, about three times the rate: first order in base. So the base is in the transition state: **E2**. And why 5.9 and not 6.0? A small part goes by S_N1 and E1, which do not need the base.

## A fast balance before the slow step | Pre-equilibrium
Often a quick, reversible step comes first. Take the reaction of *tert*-butyl alcohol with HBr:

1. ROH + {H^+} <=> {ROH2^+}, fast, equilibrium constant *K*
2. {ROH2^+} -> {R^+} + {H2O}, slow, *k*_2
3. {R^+} + {Br^−} -> RBr, fast

The rate is that of step 2: *k*_2[{ROH2^+}]. But {ROH2^+} is an intermediate. You cannot weigh it, so it must not appear in the final law. Use step 1: [{ROH2^+}] = *K*[ROH][{H^+}].

!eq Rate = *k*_2*K* [ROH][{H^+}]

The proton is in the law, although it took part *before* the slow step. Bromide is not, because it comes *after* it. This is a general pattern: **what enters before or in the slow step counts, what enters after it does not.**

## When no step is clearly slow: the steady state
In S_N1 the cation has two choices. It can go back to RX, or it can go on to the product:

!eq RX <=> {R^+} + {X^−}   (*k*_1 forward, *k*_{−1} back)
!eq {R^+} + Nu -> product   (*k*_2)

The cation is used up as fast as it is made. Its tiny amount stays constant. This is the **steady state**:

!eq Made = used:   *k*_1[RX] = *k*_{−1}[{R^+}][{X^−}] + *k*_2[{R^+}][Nu]

Solve this for [{R^+}] and put it into rate = *k*_2[{R^+}][Nu]:

!copy Rate = *k*_1*k*_2[RX][Nu] ÷ ( *k*_{−1}[{X^−}] + *k*_2[Nu] )

Do not fear the fraction. Look at the two ends of the scale:

- **Going on is much faster than going back** (*k*_2[Nu] is large). Then [Nu] cancels, and the law is *k*_1[RX], the S_N1 law you know.
- **Going back is faster.** Then {X^−} stands in the denominator. *Adding halide slows the reaction down.*

This is the **common-ion effect**. It proves that a free cation exists and lives long enough to be caught by its own leaving group.

### Worked example: Two bromides and salt | like Solomons 6.36
NaBr has no effect on the hydrolysis of *tert*-butyl bromide, but it slows down that of {(C6H5)2CHBr}. Why?
Water is everywhere, so a very unstable cation is caught by the first water molecule: *k*_2[Nu] wins, no effect. The diphenylmethyl cation is stabilized by two rings. It lives longer and can choose. Bromide is a better nucleophile than water, so many cations go back. More bromide, slower reaction.

## Common confusions | Why each one is tempting
- **Taking the exponents from the balanced equation.** This works only for a single step.
- **An intermediate in the final rate law.** Replace it with things you can measure.
- **"First order, so only one molecule reacts."** In water or ethanol as solvent, the solvent’s concentration does not change, so you do not see it in the law.
- **"Zero order means it does not take part."** It takes part after the slow step.

## [copy] In your notebook
### Reading a rate law (wide)
In the law :: Enters before or in the slow step
Not in the law :: Enters after it, or is the solvent
### Fast balance first
Rate :: *k*_2*K*[ROH][{H^+}]
### Steady state for S_N1 (wide)
!copy Rate = *k*_1*k*_2[RX][Nu] ÷ ( *k*_{−1}[{X^−}] + *k*_2[Nu] )
Unstable cation :: *k*_1[RX], no effect of {X^−}
Stable cation :: Added {X^−} slows it down

## [practice] Check yourself | Try first, then open the answer
? A reaction A + B -> C has the rate law *k*[A]^2. Suggest a mechanism.
: Two A meet in the slow step, and B comes in later: A + A -> A2 (slow), then A2 + B -> C + A (fast). B does not appear.
? 1-Bromobutane reacts with NaI in acetone. What happens to the rate if you (a) double [NaI] (b) double both (c) double the volume of acetone with the same amounts of both?
: S_N2, *k*[RBr][I^−]. (a) × 2. (b) × 4. (c) Both concentrations are halved, so × ¼.
? The addition of HBr to an alkene in acetic acid has the slow step alkene + HBr -> cation + {Br^−}. What is the rate law? Does added NaBr change the rate, and the product?
: Rate = *k*[alkene][HBr]. {Br^−} enters after the slow step, so no change in the rate (beyond a small general salt effect). It can change the product a little, because more cations are caught by bromide instead of acetic acid.
? Alcohols such as 2-methyl-2-butanol lose water in dilute acid with rate = *k*[ROH][{H^+}]. Show that this fits E1.
: {ROH2^+} forms in a fast balance, [{ROH2^+}] = *K*[ROH][{H^+}]. The slow step is the loss of water: rate = *k*_2*K*[ROH][{H^+}]. The last step, the loss of a proton to water, comes later and does not show.
? In S_N1 reactions the *kind* of nucleophile hardly matters for the rate, and an S_N1 cation is also not very choosy among nucleophiles. In S_N2 both matter. Explain. | like S6.41
: The cation is so reactive that its reactions have very low hills for every nucleophile, almost as fast as they meet. Low hills differ little, so little choice. In S_N2 the nucleophile takes part in a high hill, and its quality counts fully.
