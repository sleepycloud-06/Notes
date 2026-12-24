# How long does it take? From barriers to times | Builds on Solomons 3.9 · The Eyring equation without fear

## From a hill to a clock
How many molecules make it over the hill in a second? Henry Eyring found the answer in 1935. Two factors decide: how often a molecule tries (about 6 × 10^{12} times per second at 25 °C), and which share of the tries has enough energy.

!copy *k* = 6 × 10^{12} s^{−1} × 10^{−ΔG^‡/1.36}     (25 °C, ΔG^‡ in kcal/mol)

You know the 1.36 already: every 1.36 kcal/mol makes the reaction ten times slower. For a reaction with one molecule, the half-life is 0.69 ÷ *k*. This table is worth more than the formula:

!copy
| ΔG^‡ (kcal/mol) | Half-life at 25 °C | Example |
|---|---|---|
| 5 | Less than a billionth of a second | Rotation in butane |
| 11 | Ten millionths of a second | Ring flip of cyclohexane |
| 15 | 0.01 s | |
| 20 | 1 minute | |
| 22 | 25 minutes | |
| 24 | 12 hours | |
| 26 | 2 weeks | |
| 30 | 35 years | |
| 63 | Forever | Rotation around C=C |

**A rule for the lab:** reactions with a barrier of 20 to 25 kcal/mol run at room temperature within minutes to days. If two forms of a molecule are separated by *more than about 23*, you can keep them in two bottles. If less, they are one compound.

## What heat does
Heat raises the share of successful tries. A barrier of 25 kcal/mol means a half-life of 3 days at 25 °C, 2 hours at 50 °C, 5 minutes at 80 °C and 40 seconds at 100 °C. The rough rule: **10 degrees more, two to four times faster.** The higher the hill, the more heat helps.

This also explains cooling. If a wanted reaction has a barrier of 12 and an unwanted one 16 kcal/mol, the ratio of the rates is about 900 at 25 °C, but over 30,000 at −78 °C. That is why sensitive reactions are run in dry ice.

## Two parts of the hill: ΔH^‡ and ΔS^‡
!eq ΔG^‡ = ΔH^‡ − TΔS^‡

**ΔH^‡** is about bonds that are half broken. **ΔS^‡** is about order. If two molecules must come together in the right position, freedom is lost, and ΔS^‡ is negative. If a molecule falls apart, freedom is gained.

| Reaction | ΔS^‡, cal/(mol·K) | What it says |
|---|---|---|
| S_N2, E2 | −5 to −20 | Two molecules must meet |
| S_N1, E1 | Near 0, or positive | One molecule stretches a bond |
| Diels–Alder | −30 to −40 | Two molecules, both ends at once |
| Closing a ring of 6 | −10 or so | The chain must curl up |

So ΔS^‡ is a quick test for a mechanism. You find it by measuring the rate at several temperatures.

**Elimination or substitution?** E2 makes three particles out of two (alkene, HB, {X−}), and its transition state is looser than that of S_N2. Its ΔS^‡ is less negative, so −TΔS^‡ hurts it less at high T. This is the reason behind the rule from Chapter 7: *heat favors elimination.*

## Selectivity is a difference of two hills
If one starting material can go two ways, the ratio of the products is the ratio of the rates:

!copy Ratio of the products = 10^{ΔΔG^‡/1.36}

| ΔΔG^‡ (kcal/mol) | Ratio | If the products are enantiomers |
|---|---|---|
| 0.4 | 2 : 1 | 33% ee |
| 0.65 | 3 : 1 | 50% ee |
| 1.3 | 9 : 1 | 80% ee |
| 1.7 | 19 : 1 | 90% ee |
| 2.7 | 99 : 1 | 98% ee |

Look how small these numbers are. A hydrogen bond in water is worth more. This is why selectivity is hard to predict with a computer, and why chemists still try twenty catalysts.

### Worked example: Is it one compound or two?
Biphenyls with four groups in *ortho* position cannot turn freely. For one of them the barrier is 21 kcal/mol, for another 28. Can you separate the two mirror-image shapes at room temperature?
21: half-life below 5 minutes. No, they turn into each other while you try. 28: about a year. Yes. ([Honors 3](https://sleepycloud-06.github.io/Notes/courses/chem-220/honors-3-shapes.html#s4) shows such molecules.)

## Common confusions | Why each one is tempting
- **"ΔG^‡ = 25, so 25% of the molecules react."** The barrier is a height, not a share.
- **Using 1.36 at other temperatures.** The factor is 0.00458 × T. At −78 °C it is 0.89.
- **Second order and half-life.** The simple half-life holds for one molecule. For S_N2 the time also depends on the concentrations.
- **ΔS^‡ and ΔS°.** One is for reaching the top, the other for the whole trip.

## [copy] In your notebook
### Barrier and time (wide)
20 :: 1 minute
22 :: Half an hour
24 :: Half a day
26 :: Two weeks
Over 23 :: Two bottles; under 20: one compound
### Heat
+ 10 °C :: 2 to 4 times faster
Cold :: Larger selectivity
### Entropy of the hill
Two molecules meet :: ΔS^‡ negative
One falls apart :: ΔS^‡ near 0 or positive

## [practice] Check yourself | Try first, then open the answer
? A rearrangement has a half-life of 1 minute at 25 °C. Estimate ΔG^‡. What would the half-life be if a catalyst took 4 kcal/mol off?
: About **20 kcal/mol**. 4 ÷ 1.36 = 2.9, a factor of about 900. The half-life drops to 60 s ÷ 900, about **0.07 s**.
? The amide bond of *N,N*-dimethylformamide turns with a barrier of about 21 kcal/mol. Do you see one or two {CH3} signals in its NMR spectrum at room temperature? Can you separate the two forms?
: **Two signals.** NMR takes a picture within a fraction of a second, and the rotation takes minutes. **Not separable**: minutes are too short for a bottle. ([Chapter 9](https://sleepycloud-06.github.io/Notes/courses/chem-221/ch9-nmr.html#s7) explains the method.)
? Two reactions compete, with ΔG^‡ of 20.0 and 21.4 kcal/mol at 25 °C. What is the product ratio?
: ΔΔG^‡ = 1.4, 10^{1.4/1.36} = **about 11 : 1**.
? Reaction A has ΔS^‡ = −32, reaction B ΔS^‡ = +4 cal/(mol·K). One is the solvolysis of a tertiary halide, the other the reaction of butadiene with an alkene. Which is which?
: A: **butadiene + alkene**, two molecules that must meet with both ends at once. B: the **solvolysis**, one molecule that comes apart.
? At 25 °C a base gives 60% S_N2 and 40% E2, at 80 °C 45% and 55%. Which one has the more negative ΔS^‡? | Honors
: **S_N2.** Heating multiplies the term −TΔS^‡. The reaction with the more negative ΔS^‡ gets the larger penalty and falls behind.
