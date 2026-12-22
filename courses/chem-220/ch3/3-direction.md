# Which way will it go? | Solomons 3.6 · predicting equilibria

## Two acids compete for one proton | Solomons 3.6
Every acid–base reaction has an acid on each side of the arrow. Think of it as a tug-of-war between the two bases for a single proton. The stronger base wins and keeps it. In other words:

!copy **The equilibrium lies on the side of the weaker acid**, the one with the *higher* pK_a.

The size of the advantage follows directly from the two numbers:

!copy **K = 10^{ΔpKa}**, with ΔpK_a = pK_a (acid on the right) − pK_a (acid on the left)

If the difference is positive, products win. A difference of 3 already means a thousand to one, which for practical purposes is "complete".

### Worked example: Can {NaNH2} remove the proton of a terminal alkyne? Can NaOH?
With {NaNH2} the acid on the left is the alkyne (25) and the acid on the right is ammonia (38):

!draw C#C[H]{pK_a 25} + [NH2-]{lp 0:2} -> C#[C-]{lp 1:1} + N{pK_a 38; lp 0:1} | 1:0>0:2 0:1-2>0:1~-0.4

ΔpK_a = 38 − 25 = 13, so K = 10^13. The reaction runs completely to the right.

With {NaOH} the acid on the right would be water (15.7). ΔpK_a = 15.7 − 25 = −9.3, so K is about 10^{−9}. Practically nothing happens. Hydroxide is simply not a strong enough base for this job.

This little calculation is how you choose a base: **pick one whose conjugate acid has a higher pK_a than the proton you want to remove.**

## Using it: separating a mixture
Imagine an ether solution that contains benzoic acid, phenol and naphthalene. All three dissolve in ether and none in water, so how do you separate them? You turn them into ions one at a time, because ions prefer water.

1. **Shake with {NaHCO3}.** Its conjugate acid, {H2CO3}, has a pK_a of 6.4. That beats the carboxylic acid (4 to 5) but not phenol (10). Only the benzoic acid becomes a salt and moves into the water.
2. **Shake with NaOH.** Its conjugate acid is water (15.7), which beats phenol. Now phenol becomes phenoxide and moves into the water.
3. **Naphthalene stays behind** in the ether. It has no proton that either base can take.

An amine can be pulled out in the opposite way, by shaking with dilute HCl: it takes a proton and leaves as {RNH3+}.

## Common confusions | why each one is tempting
- **"The stronger acid wins."** It loses its proton. The equilibrium moves *away* from the stronger acid and the stronger base.
- **Comparing the wrong things.** You need the two species that *carry* the proton, one on each side. Write both sides out before you look anything up.

## [copy] In your notebook | what to write down by hand
### Direction of an acid–base reaction
1. Write both sides and mark the acid on each side.
2. Look up both pK_a values.
3. It goes toward the higher pK_a, with K = 10^{difference}.
### Choosing a base
rule :: its conjugate acid must have the higher pK_a
{NaHCO3} :: takes protons from carboxylic acids only
NaOH :: also from phenols
{NaNH2} :: also from terminal alkynes

## [practice] Check yourself | try first, then open the answer
? Will acetate, {CH3CO2−}, deprotonate phenol to a useful extent? Estimate K.
: Left acid: phenol (10). Right acid: acetic acid (4.8). ΔpK_a = 4.8 − 10 = −5.2, so K is about 10^{−5}. No.
? Which of these can fully deprotonate ethanol (16): {NaHCO3}, NaH, NaOH, {NaNH2}?
: NaH (its conjugate acid {H2} has 35) and {NaNH2} (38). NaOH leads only to a balanced mixture, because water and ethanol have nearly the same pK_a. {NaHCO3} does nothing. NaH has an extra advantage: the {H2} escapes as a gas, so the reaction cannot run backwards.
? You wash an ether solution of propylamine and hexane with dilute HCl. What happens?
: The amine takes a proton and becomes {CH3CH2CH2NH3+ Cl−}, a salt that moves into the water. Hexane stays in the ether. Adding NaOH to the water layer later gives the free amine back.
