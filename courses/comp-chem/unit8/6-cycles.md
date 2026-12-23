# Catalytic cycles | which step really limits the rate

## A cycle has no beginning | why the highest barrier may not matter
A catalyst goes around in a circle: it binds the substrate, changes it, releases the product, and starts again. If you draw the free energies along one turn, you see several valleys and several passes. Which one limits the rate? The common answer, “the step with the highest barrier”, is often wrong.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="236" viewBox="0 0 446 236" role="img" aria-label="Free energy profile of a catalytic cycle over one turn. The energetic span goes from the lowest intermediate to the highest following transition state" font-size="13.5" fill="var(--ink)"><path d="M52 100C77.7 100 83.3 37.6 109 37.6C134.7 37.6 140.3 131.2 166 131.2C191.7 131.2 197.3 58.4 223 58.4C248.7 58.4 254.3 110.4 280 110.4C305.6 110.4 311.4 32.4 337 32.4C362.6 32.4 368.4 178 394 178" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><circle cx="52" cy="100" r="4.4" fill="var(--ink)" stroke="var(--surface)" stroke-width="1.4"/><text x="52" y="120" text-anchor="middle" font-size="13">I<tspan dy="3.1" font-size="9.6">1</tspan></text><circle cx="109" cy="37.6" r="4.4" fill="var(--arrow)" stroke="var(--surface)" stroke-width="1.4"/><text x="109" y="26.6" text-anchor="middle" fill="var(--arrow)" font-size="13">T<tspan dy="3.1" font-size="9.6">1</tspan></text><circle cx="166" cy="131.2" r="4.4" fill="var(--ink)" stroke="var(--surface)" stroke-width="1.4"/><text x="166" y="151.2" text-anchor="middle" font-size="13">I<tspan dy="3.1" font-size="9.6">2</tspan></text><circle cx="223" cy="58.4" r="4.4" fill="var(--arrow)" stroke="var(--surface)" stroke-width="1.4"/><text x="223" y="47.4" text-anchor="middle" fill="var(--arrow)" font-size="13">T<tspan dy="3.1" font-size="9.6">2</tspan></text><circle cx="280" cy="110.4" r="4.4" fill="var(--ink)" stroke="var(--surface)" stroke-width="1.4"/><text x="296" y="124.4" text-anchor="middle" font-size="13">I<tspan dy="3.1" font-size="9.6">3</tspan></text><circle cx="337" cy="32.4" r="4.4" fill="var(--arrow)" stroke="var(--surface)" stroke-width="1.4"/><text x="337" y="21.4" text-anchor="middle" fill="var(--arrow)" font-size="13">T<tspan dy="3.1" font-size="9.6">3</tspan></text><circle cx="394" cy="178" r="4.4" fill="var(--ink)" stroke="var(--surface)" stroke-width="1.4"/><text x="380" y="198" text-anchor="middle" font-size="13">I<tspan dy="3.1" font-size="9.6">1</tspan><tspan dy="-3.1"> (next turn)</tspan></text><path d="M172 131.2L298 131.2" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M266 32.4L329 32.4" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M280 125.6L280 38" fill="none" stroke="var(--kaki)" stroke-width="1.8" stroke-linejoin="round"/><path d="M280 32.4L282.9 39.4L277.1 39.4Z" fill="var(--kaki)"/><path d="M280 131.2L277.1 124.2L282.9 124.2Z" fill="var(--kaki)"/><text x="276" y="150.2" text-anchor="middle" fill="var(--kaki)"><tspan font-style="italic">δE</tspan> = 19</text><path d="M16 214L16 21.6" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><path d="M16 16L18.9 23L13.1 23Z" fill="var(--ink)"/><text x="24" y="16" fill="var(--muted)" font-size="13"><tspan font-style="italic">G</tspan> (kcal/mol)</text><text x="380" y="216" text-anchor="middle" fill="var(--muted)" font-size="13">−15</text></svg>

Look at the drawing. The last step has the highest barrier of its own, 15 kcal/mol. But the catalyst rests in a deeper valley further back, and from there it has to climb 19 to the top of the highest pass. This climb, over several steps, is what counts. Shaik and Kozuch call it the **energetic span** \(\delta E\):

!copy \(\displaystyle\mathrm{TOF}\approx\frac{k_BT}{h}\,e^{-\delta E/RT}\)

TOF is the turnover frequency, the number of turns per second for one catalyst molecule.

- If the transition state (T) comes **after** the resting intermediate (I): \(\delta E=G_T-G_I\).
- If it comes **before** it, the way leads through the end of the cycle: \(\delta E=G_T-G_I+\Delta G_r\), where \(\Delta G_r\) is the reaction free energy of one turn, a negative number.

Try all pairs of a transition state and an intermediate. The largest value is the span.

### 讲解: 能量跨度模型
催化循环没有起点，所以“最高的单步势垒”不一定决定速率。正确的问题是：催化剂**平时停在哪个最低的谷**（静息态），要爬到**哪个最高的山口**？两者之差就是能量跨度 δE，可以跨越好几步。

如果山口在静息态之后：δE = G_T − G_I；如果在之前，要绕到下一圈：再加上整个反应的 ΔG_r（负数）。把所有组合试一遍，取最大值。

### Worked example: Find the span
A cycle has the following free energies in kcal/mol, and one turn releases 15:

| | I_1 | T_1 | I_2 | T_2 | I_3 | T_3 | I_1 (next turn) |
|---|---|---|---|---|---|---|---|
| \(G\) | 0 | 12 | −6 | 8 | −2 | 13 | −15 |

1. **Barriers of the single steps:** 12, 14 and 15. If you look only at single steps, the last one limits the rate, with 15.
2. **All pairs with the pass after the valley.** From I_1: 12, 8 and 13. From I_2: \(8-(-6)=14\) and \(13-(-6)=19\). From I_3: 15.
3. **Pairs across the end of the cycle.** From I_2 to T_1 of the next turn: \(12+6-15=3\). From I_3 to T_1: \(12+2-15=-1\).
4. **The span is 19,** from I_2 over I_3 to T_3. No single step has this barrier. The catalyst rests as I_2, and T_3 is the highest pass that follows.
5. **Change one number.** Suppose that I_3 lies at −12, as a very stable complex with the product. Then the climb from I_3 to T_3 is 25. The catalyst rests as the product complex. This is called **product inhibition**.

In the first case \(\mathrm{TOF}=6.2\times10^{12}\,e^{-19/0.5925}=0.07\) per second, in the second \(3\times10^{-6}\).

## What a calculated cycle can tell you | and what is easily forgotten
A complete cycle answers practical questions. What should you change on the catalyst? Not any barrier, but the two states that define the span. Everything else is without effect.

Before you believe a cycle, check four things:

1. **States outside the cycle.** Dimers, complexes with a base or a solvent molecule, precipitated metal: if one of them is more stable than all states in the cycle, the catalyst rests there, and the real span is larger.
2. **The end must fit the start.** One full turn must have the \(\Delta G\) of the reaction without a catalyst. If it does not, there is an error somewhere.
3. **Concentrations.** Steps that take up a molecule become faster at a higher concentration. A factor of 10 in the concentration is worth 1.36 kcal/mol.
4. **The other cycle.** You have calculated one mechanism. There may be a better one that you did not think of. A calculation can exclude a mechanism whose span is much too high. It can never prove that a mechanism is the only one.

### 讲解: 看催化循环时要查的四件事
1. **循环之外的状态**：二聚体、与碱/溶剂的配合物，如果更稳定，催化剂就停在那里；
2. **首尾一致**：转一圈的 ΔG 必须等于无催化反应的 ΔG；
3. **浓度**：浓度差 10 倍 ≈ 1.36 kcal/mol；
4. **别的机理**：计算能**排除**势垒过高的机理，但永远不能**证明**某机理是唯一的。

## Common confusions | why each one is tempting
- **“The rate-determining step is the one with the highest transition state.”** You need two states, the highest pass and the deepest valley before it.
- **“A very stable intermediate is good for the reaction.”** It is a trap. The best catalysts have flat profiles, in which no state is very stable.
- **“The barrier was 24, the experiment works at room temperature, so the mechanism is wrong.”** With an uncertainty of 3 kcal/mol a span of 24 is compatible with 21. A span of 35 is not.

## [copy] In your notebook | drawings first, then the why
### The span
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="236" viewBox="0 0 446 236" role="img" aria-label="Free energy profile of a catalytic cycle over one turn. The energetic span goes from the lowest intermediate to the highest following transition state" font-size="13.5" fill="var(--ink)"><path d="M52 100C77.7 100 83.3 37.6 109 37.6C134.7 37.6 140.3 131.2 166 131.2C191.7 131.2 197.3 58.4 223 58.4C248.7 58.4 254.3 110.4 280 110.4C305.6 110.4 311.4 32.4 337 32.4C362.6 32.4 368.4 178 394 178" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><circle cx="52" cy="100" r="4.4" fill="var(--ink)" stroke="var(--surface)" stroke-width="1.4"/><text x="52" y="120" text-anchor="middle" font-size="13">I<tspan dy="3.1" font-size="9.6">1</tspan></text><circle cx="109" cy="37.6" r="4.4" fill="var(--arrow)" stroke="var(--surface)" stroke-width="1.4"/><text x="109" y="26.6" text-anchor="middle" fill="var(--arrow)" font-size="13">T<tspan dy="3.1" font-size="9.6">1</tspan></text><circle cx="166" cy="131.2" r="4.4" fill="var(--ink)" stroke="var(--surface)" stroke-width="1.4"/><text x="166" y="151.2" text-anchor="middle" font-size="13">I<tspan dy="3.1" font-size="9.6">2</tspan></text><circle cx="223" cy="58.4" r="4.4" fill="var(--arrow)" stroke="var(--surface)" stroke-width="1.4"/><text x="223" y="47.4" text-anchor="middle" fill="var(--arrow)" font-size="13">T<tspan dy="3.1" font-size="9.6">2</tspan></text><circle cx="280" cy="110.4" r="4.4" fill="var(--ink)" stroke="var(--surface)" stroke-width="1.4"/><text x="296" y="124.4" text-anchor="middle" font-size="13">I<tspan dy="3.1" font-size="9.6">3</tspan></text><circle cx="337" cy="32.4" r="4.4" fill="var(--arrow)" stroke="var(--surface)" stroke-width="1.4"/><text x="337" y="21.4" text-anchor="middle" fill="var(--arrow)" font-size="13">T<tspan dy="3.1" font-size="9.6">3</tspan></text><circle cx="394" cy="178" r="4.4" fill="var(--ink)" stroke="var(--surface)" stroke-width="1.4"/><text x="380" y="198" text-anchor="middle" font-size="13">I<tspan dy="3.1" font-size="9.6">1</tspan><tspan dy="-3.1"> (next turn)</tspan></text><path d="M172 131.2L298 131.2" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M266 32.4L329 32.4" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M280 125.6L280 38" fill="none" stroke="var(--kaki)" stroke-width="1.8" stroke-linejoin="round"/><path d="M280 32.4L282.9 39.4L277.1 39.4Z" fill="var(--kaki)"/><path d="M280 131.2L277.1 124.2L282.9 124.2Z" fill="var(--kaki)"/><text x="276" y="150.2" text-anchor="middle" fill="var(--kaki)"><tspan font-style="italic">δE</tspan> = 19</text><path d="M16 214L16 21.6" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><path d="M16 16L18.9 23L13.1 23Z" fill="var(--ink)"/><text x="24" y="16" fill="var(--muted)" font-size="13"><tspan font-style="italic">G</tspan> (kcal/mol)</text><text x="380" y="216" text-anchor="middle" fill="var(--muted)" font-size="13">−15</text></svg>

\(\delta E\) :: from the resting state to the highest pass that follows it, also across the end of the cycle
TOF :: \(\frac{k_BT}{h}e^{-\delta E/RT}\)
to improve :: change only the two states that define the span
### Checks
states outside, start = end, concentrations, other mechanisms :: before you believe a cycle

## [practice] Check yourself | try first, then open the answer
? Why is a catalyst with a flat energy profile better than one with a very stable first complex?
: The span contains the depth of the resting state. A very stable complex lowers the valley, and the climb to the next pass becomes longer. This is an old rule of Sabatier: a catalyst should bind neither too weakly nor too strongly (Unit 14).
? In the first cycle of the worked example you find a new ligand that lowers T_1 from 12 to 8. By how much does the reaction become faster?
: Not at all. The span lies between I_2 and T_3 and does not contain T_1.
? Your calculated cycle releases 15 kcal/mol per turn, but the reaction without the catalyst has \(\Delta G=-12\) at the same level of theory. What does this mean?
: Something is wrong, because a catalyst cannot change \(\Delta G\) of the reaction. Look for a missing molecule, a wrong conformer of the catalyst at the end of the cycle, or a mixture of two standard states.
