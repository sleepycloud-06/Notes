# From a barrier to a rate | transition state theory

## The pass decides | why only the highest point counts
Molecules in a flask push and shake each other all the time. Now and then one of them collects enough energy to cross a pass. How often this happens depends on the height of the pass, not on the depth of the valley behind it. **Transition state theory** treats the molecules at the top of the pass as if they were in equilibrium with the reactants. Then the number of molecules at the top follows from a free energy, and each of them crosses with the same universal frequency:

!copy \(\displaystyle k=\frac{k_BT}{h}\,e^{-\Delta G^\ddagger/RT}\qquad\frac{k_BT}{h}=6.2\times10^{12}\ \mathrm{s^{-1}}\ \) at 25 °C

This is the **Eyring equation**. \(\Delta G^\ddagger\) is the free energy of the transition state minus that of the reactants.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="214" viewBox="0 0 446 214" role="img" aria-label="Free energy along a reaction: reactants, transition state, products. The rate depends on the height of the pass above the reactants, the equilibrium on the difference between reactants and products" font-size="13.5" fill="var(--ink)"><path d="M54 132C115.2 132 128.8 36 190 36C259.3 36 274.7 172 344 172C365.6 172 370.4 172 392 172" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><path d="M30 132L78 132" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/><path d="M168 36L212 36" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/><path d="M336 172L392 172" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/><text x="54" y="152" text-anchor="middle" font-size="13">reactants</text><text x="190" y="24" text-anchor="middle" fill="var(--arrow)" font-size="13">transition state</text><text x="364" y="192" text-anchor="middle" font-size="13">products</text><path d="M82 132L330 132" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M128 124.4L128 45.6" fill="none" stroke="var(--arrow)" stroke-width="1.5" stroke-linejoin="round"/><path d="M128 40L130.9 47L125.1 47Z" fill="var(--arrow)"/><path d="M128 130L125.1 123L130.9 123Z" fill="var(--arrow)"/><path d="M118 36L164 36" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><text x="112" y="74" text-anchor="end" fill="var(--arrow)">Δ<tspan font-style="italic">G</tspan><tspan dy="-4.9" font-size="10">‡</tspan><tspan dy="4.9">: speed</tspan></text><path d="M330 132L400 132" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M364 139.6L364 164.4" fill="none" stroke="var(--kaki)" stroke-width="1.5" stroke-linejoin="round"/><path d="M364 170L361.1 163L366.9 163Z" fill="var(--kaki)"/><path d="M364 134L366.9 141L361.1 141Z" fill="var(--kaki)"/><text x="364" y="122" text-anchor="middle" fill="var(--kaki)">Δ<tspan font-style="italic">G</tspan>: equilibrium</text><path d="M16 200L16 25.6" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><path d="M16 20L18.9 27L13.1 27Z" fill="var(--ink)"/><text x="24" y="18" font-size="13"><tspan font-style="italic">G</tspan></text></svg>

!copy
| \(\Delta G^\ddagger\) (kcal/mol) | \(k\) at 25 °C | Half-life |
|---|---|---|
| 10 | 2.9 × 10^5 per second | microseconds |
| 15 | 63 | 11 milliseconds |
| 20 | 0.014 | 51 seconds |
| 25 | 2.9 × 10^-6 | 2.7 days |
| 30 | 6.3 × 10^-10 | 35 years |

A useful rule: a reaction that runs overnight at room temperature has a barrier of about 24 kcal/mol, and heating to 100 °C allows about 30.

### 讲解: 从势垒到速率
**过渡态理论**：假设山口上的分子和反应物处于平衡，山口上的“人数”由自由能决定，每个以同样的频率 \(k_BT/h\) 翻过去。所以速率只取决于山口的高度，和产物有多稳定无关。

记住几个数：15 kcal/mol 毫秒级，20 一分钟，25 几天，30 几十年（25 °C）。每 1.36 kcal/mol 差 10 倍。

### Worked example: Which barrier fits this experiment?
A substitution needs 6 hours at 60 °C to reach 95% conversion. How high is the barrier?

1. **The rate constant.** For a first-order reaction 95% means \(kt=\ln20=3.0\). With \(t=21{,}600\) s you get \(k=1.4\times10^{-4}\) per second.
2. **Solve for the barrier** at \(T=333\) K, with \(k_BT/h=6.94\times10^{12}\) and \(RT=0.662\) kcal/mol: \[\Delta G^\ddagger=RT\ln\frac{k_BT/h}{k}=0.662\times\ln(5.0\times10^{16})=0.662\times38.45=25.5\ \mathrm{kcal/mol}\]
3. **Compare** this number with a calculation, not the calculated rate with the measured one. An error of 2 kcal/mol is a good calculation, but the rates differ by a factor of 20.

## An exponential is unforgiving | what accuracy means here
An error of 1.36 kcal/mol in the barrier changes the rate by a factor of 10. A good functional has an error of 2 to 3 kcal/mol for barriers. So absolute rates from DFT are uncertain by a factor of 30 to 100. This is no reason to give up. Most questions are about **comparisons**: which of two paths, which of two catalysts, which substituent. There the errors cancel, as in Unit 7, and trends are often right to 0.5 to 1 kcal/mol.

## Two molecules must meet | bimolecular reactions
For A + B the barrier contains the price of the meeting. Two molecules become one transition state, and about 8 to 10 kcal/mol of entropy are lost ([Unit 7](https://sleepycloud-06.github.io/Notes/courses/comp-chem/unit7-structures-energies.html#s4)). Therefore a reaction can have an energy barrier \(\Delta E^\ddagger\) near zero and still be slow. Remember the standard state: for a rate constant in L/(mol s) the free energies must belong to 1 mol/L, which lowers a bimolecular barrier by 1.9 kcal/mol compared with 1 atm.

## Through the wall instead of over it | tunneling
Atoms are waves, and light ones leak through a thin barrier. This is called **tunneling**. It matters for hydrogen atoms, protons and hydrides, and hardly for heavier atoms. A simple correction uses the imaginary wavenumber of the transition state, which tells how thin the barrier is at the top:
\[\kappa\approx1+\frac1{24}\left(\frac{h\nu^\ddagger}{k_BT}\right)^2\]
For a hydrogen transfer with \(1500i\) cm^-1 this gives \(\kappa=1+\frac{(1500/207)^2}{24}=3.2\) at 25 °C. The formula, due to Wigner, is only good for small corrections. When it gives more than about 3, a better theory is needed.

### 讲解: 隧穿只对氢重要
轻原子可以“穿过”薄的势垒。虚频越大，势垒顶端越窄，隧穿越明显。Wigner 公式给出修正因子 κ，H 转移（虚频 1500i）约 3 倍，C、N、O 移动时几乎为 1。

另一个和氢有关的效应是**动力学同位素效应**：C–H 的零点能比 C–D 高约 1.1 kcal/mol，过渡态里这个差别消失，所以 C–D 反应慢 6–7 倍（第 2 单元算过）。

## Common confusions | why each one is tempting
- **“The more stable the product, the faster the reaction.”** Stability decides the equilibrium, the pass decides the speed. Diamond is less stable than graphite and does not care.
- **“The barrier is the energy of the transition state above the last intermediate.”** It is measured from the lowest point before it, which may be an earlier intermediate (section 6).
- **“I can compare \(\Delta E^\ddagger\) with the activation energy from an Arrhenius plot.”** \(E_a\) belongs to \(\Delta H^\ddagger\): \(E_a=\Delta H^\ddagger+RT\) for one molecule in solution. \(\Delta E^\ddagger\) is without vibrations and heat.

## [copy] In your notebook | drawings first, then the why
### Over the pass
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="214" viewBox="0 0 446 214" role="img" aria-label="Free energy along a reaction: reactants, transition state, products. The rate depends on the height of the pass above the reactants, the equilibrium on the difference between reactants and products" font-size="13.5" fill="var(--ink)"><path d="M54 132C115.2 132 128.8 36 190 36C259.3 36 274.7 172 344 172C365.6 172 370.4 172 392 172" fill="none" stroke="var(--move)" stroke-width="2.3" stroke-linejoin="round"/><path d="M30 132L78 132" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/><path d="M168 36L212 36" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/><path d="M336 172L392 172" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/><text x="54" y="152" text-anchor="middle" font-size="13">reactants</text><text x="190" y="24" text-anchor="middle" fill="var(--arrow)" font-size="13">transition state</text><text x="364" y="192" text-anchor="middle" font-size="13">products</text><path d="M82 132L330 132" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M128 124.4L128 45.6" fill="none" stroke="var(--arrow)" stroke-width="1.5" stroke-linejoin="round"/><path d="M128 40L130.9 47L125.1 47Z" fill="var(--arrow)"/><path d="M128 130L125.1 123L130.9 123Z" fill="var(--arrow)"/><path d="M118 36L164 36" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><text x="112" y="74" text-anchor="end" fill="var(--arrow)">Δ<tspan font-style="italic">G</tspan><tspan dy="-4.9" font-size="10">‡</tspan><tspan dy="4.9">: speed</tspan></text><path d="M330 132L400 132" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M364 139.6L364 164.4" fill="none" stroke="var(--kaki)" stroke-width="1.5" stroke-linejoin="round"/><path d="M364 170L361.1 163L366.9 163Z" fill="var(--kaki)"/><path d="M364 134L366.9 141L361.1 141Z" fill="var(--kaki)"/><text x="364" y="122" text-anchor="middle" fill="var(--kaki)">Δ<tspan font-style="italic">G</tspan>: equilibrium</text><path d="M16 200L16 25.6" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><path d="M16 20L18.9 27L13.1 27Z" fill="var(--ink)"/><text x="24" y="18" font-size="13"><tspan font-style="italic">G</tspan></text></svg>

Eyring :: \(k=\frac{k_BT}{h}e^{-\Delta G^\ddagger/RT}\)
prefactor :: \(6.2\times10^{12}\) per second at 25 °C
1.36 kcal/mol :: factor of 10
overnight :: 24 at room temperature, 30 at 100 °C
### Extras
A + B :: price of the meeting 8 to 10 kcal/mol
hydrogen :: tunneling, \(\kappa\approx1+\frac1{24}(h\nu^\ddagger/k_BT)^2\)

## [practice] Check yourself | try first, then open the answer
? A reaction has \(\Delta G^\ddagger=22\) kcal/mol. What is its half-life at 25 °C, and at 50 °C if \(\Delta G^\ddagger\) stays the same?
: At 25 °C: \(k=6.2\times10^{12}\,e^{-22/0.5925}=4.6\times10^{-4}\) per second, so \(t_{1/2}=0.693/k=1500\) s, about 25 minutes. At 50 °C: \(RT=0.642\), \(k=6.73\times10^{12}\,e^{-34.3}=8.9\times10^{-3}\) per second, and the half-life is 78 s.
? A calculation gives a rate that is 50 times too slow. How large is the error of the barrier? Would you throw the calculation away?
: \(1.36\times\log50=2.3\) kcal/mol. This is within the normal error of a good functional, so no. Use the calculation for comparisons, not for the absolute rate.
? For A + B you find \(\Delta E^\ddagger=+3\) kcal/mol. Estimate \(\Delta G^\ddagger\) at 25 °C for 1 mol/L. Is the reaction fast?
: Add about 10 for the entropy at 1 atm, and subtract 1.9 for the standard state: about 11 to 12 kcal/mol. The rate constant is about \(10^4\) to \(10^5\) L/(mol s). It is fast, but far from the limit set by diffusion.

**思路** 双分子反应先加上“见面费”，再谈快慢。只看 ΔE‡ 会把反应想得太快。
