# Energy: how far and how fast | Solomons 3.8–3.9 · ΔG°, K and the hill in between

## Downhill or uphill | Solomons 3.8–3.9
Molecules, like water, tend to run downhill. The height that counts is the **free energy**, G. If the products lie lower than the reactants, the difference ΔG° is negative and the products are favored at equilibrium.

!copy **ΔG° = −2.303 RT log K**     at 25 °C: ΔG° = −1.36 kcal/mol × log K

The second form is worth remembering in words: **every 1.36 kcal/mol is a factor of ten.** Small differences in energy have large effects:

| ΔG° (kcal/mol) | Ratio at 25 °C |
|---|---|
| 0 | 1 : 1 |
| −0.5 | 2.3 : 1 |
| −1.0 | 5.4 : 1 |
| −1.36 | 10 : 1 |
| −2.0 | 29 : 1 |
| −2.7 | 100 : 1 |
| −4.1 | 1000 : 1 |

Two things contribute to ΔG°:

!eq ΔG° = ΔH° − TΔS°

The **enthalpy** ΔH° is about bonds. If the bonds of the products are stronger, heat is released and ΔH° is negative. The **entropy** ΔS° is about freedom. If the products have more ways to move, for example because one molecule has become two, ΔS° is positive. The factor T tells you that entropy matters more when it is hot. Keep this in mind for Chapter 7, where heat decides between two reactions.

### Worked example: Two shapes of a molecule differ by 1.7 kcal/mol. What is their ratio at 25 °C?
log K = 1.7/1.36 = 1.25, so K = 10^1.25 = 18. There are about 18 molecules of the better shape for each one of the other. In percent: 18/19 = 95% and 5%.

## Favorable is not the same as fast
Paper and oxygen are higher in energy than carbon dioxide and water, yet this page is not burning. Between start and end there is a hill. The top of the hill is the **transition state**, written ‡, and its height above the start is the **free energy of activation**, ΔG^‡.

!draw energy 0:Reactants 18:TS -6:Products 0>1:ΔG^‡ 0>2:ΔG°
!cap ΔG° says where the reaction ends up. ΔG^‡ says how long it takes to get there.

At the transition state, old bonds are half broken and new ones half formed. It exists for less than a trillionth of a second, and nobody can put it in a bottle. A **catalyst** makes a reaction faster by opening a path with a lower hill. It never changes ΔG°, so it cannot make an unfavorable reaction favorable.

## Common confusions | Why each one is tempting
- **"A negative ΔG° means a fast reaction."** It only says the products are favored. The hill decides the speed.
- **Forgetting the temperature.** The number 1.36 is for 25 °C. At other temperatures use 2.303 RT = 0.00458 × T (in kelvin).

## [copy] In your notebook | Drawings first, then the why
### The energy diagram
!draw energy 0:Start 18:TS -6:End 0>1:ΔG^‡ 0>2:ΔG°
ΔG° :: How far: K, the position of equilibrium
ΔG^‡ :: How fast: the height of the hill
Catalyst :: Lowers the hill, not the valleys
### Numbers
Formula :: ΔG° = −1.36 log K at 25 °C (kcal/mol)
From pK_a :: ΔG° = −1.36 × ΔpK_a
Remember :: 1.36 is 10 : 1, 2.7 is 100 : 1, 4.1 is 1000 : 1
Parts :: ΔG° = ΔH° − TΔS°

## [practice] Check yourself | Try first, then open the answer
? Acetic acid (4.76) reacts with ammonia ({NH4+} 9.24). Find K and ΔG° at 25 °C.
: ΔpK_a = 9.24 − 4.76 = 4.48, so K = 10^4.48, about 30,000. ΔG° = −1.36 × 4.48 = −6.1 kcal/mol.
? One molecule splits into two. Is that favored more at low or at high temperature?
: At high temperature. Two molecules have more freedom than one, so ΔS° is positive, and the term −TΔS° grows more negative as T rises.
? A reaction has ΔG° = −20 kcal/mol, but nothing happens in a week. Is that possible? What could you try?
: Yes. The hill must be high. Heat it, so that more molecules have enough energy to cross, or find a catalyst.
