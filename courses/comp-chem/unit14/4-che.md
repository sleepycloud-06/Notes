# Add a voltage | the computational hydrogen electrode

## The problem and the trick | protons and electrons in pairs
In an electrochemical reaction protons come from the solution and electrons from the electrode. Both are difficult to calculate. In 2004 Nørskov and coworkers found a way to avoid them. At the potential of the standard hydrogen electrode the reaction 2 H^+ + 2 e^{-} <=> {H2} is in equilibrium. So by definition

!copy \(G(\mathrm{H^+})+G(e^-)=\frac12G(\mathrm{H_2})-eU\)

The pair of a proton and an electron can be replaced by half of a hydrogen molecule, which is easy to calculate. The voltage \(U\) enters as a simple shift: each electron that is consumed costs \(eU\) more at a more positive potential. This is the **computational hydrogen electrode**, CHE. If you refer to the reversible hydrogen electrode (RHE), the pH is contained as well.

### 讲解: 计算氢电极（CHE）
质子和电子单独都很难算。但在标准氢电极电位下，H⁺ + e⁻ 和 ½H_2 处于平衡，所以两者的自由能相等：**用 ½H_2 代替 (H⁺ + e⁻)**，电压 U 只是给每个电子加上 −eU。

于是整张电化学自由能图只需要：几个吸附能 + 几个小分子的能量。改变电压 = 每转移一个电子的台阶整体平移 eU。

## A staircase that tilts | the oxygen evolution reaction
Splitting water produces oxygen in four steps, and each releases one proton and one electron:

1. {H2O} -> OH* + H^+ + e^{-}
2. OH* -> O* + H^+ + e^{-}
3. O* + {H2O} -> OOH* + H^+ + e^{-}
4. OOH* -> {O2} + H^+ + e^{-}

(* means bound to the surface.) The whole reaction costs 4.92 eV, so an ideal catalyst has four equal steps of 1.23 eV. A real one does not:

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="236" viewBox="0 0 446 236" role="img" aria-label="Free energy of the four steps of oxygen evolution at 0 V and at 1.23 V: the third step is the highest and sets the overpotential" font-size="13.5" fill="var(--ink)"><path d="M44 204L94 204" fill="none" stroke="var(--muted)" stroke-width="3" stroke-linejoin="round"/><path d="M126 153.6L176 153.6" fill="none" stroke="var(--muted)" stroke-width="3" stroke-linejoin="round"/><path d="M94 204L126 153.6" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M208 99.6L258 99.6" fill="none" stroke="var(--muted)" stroke-width="3" stroke-linejoin="round"/><path d="M176 153.6L208 99.6" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M290 40.2L340 40.2" fill="none" stroke="var(--muted)" stroke-width="3" stroke-linejoin="round"/><path d="M258 99.6L290 40.2" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M372 26.9L422 26.9" fill="none" stroke="var(--muted)" stroke-width="3" stroke-linejoin="round"/><path d="M340 40.2L372 26.9" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M44 204L94 204" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M126 197.9L176 197.9" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M94 204L126 197.9" fill="none" stroke="var(--move)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M208 188.2L258 188.2" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M176 197.9L208 188.2" fill="none" stroke="var(--move)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M290 173L340 173" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M258 188.2L290 173" fill="none" stroke="var(--move)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M372 204L422 204" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M340 173L372 204" fill="none" stroke="var(--move)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><text x="151" y="145.6" text-anchor="middle" font-size="13">OH*</text><text x="233" y="91.6" text-anchor="middle" font-size="13">O*</text><text x="315" y="32.2" text-anchor="middle" font-size="13">OOH*</text><text x="397" y="18.9" text-anchor="middle" font-size="13">O<tspan dy="3.1" font-size="9.6">2</tspan></text><text x="69" y="222" text-anchor="middle" font-size="13">H<tspan dy="3.1" font-size="9.6">2</tspan><tspan dy="-3.1">O</tspan></text><text x="194" y="69" text-anchor="end" fill="var(--muted)" font-size="13.2"><tspan font-style="italic">U</tspan> = 0</text><text x="398" y="222" text-anchor="middle" fill="var(--move)" font-size="13.2"><tspan font-style="italic">U</tspan> = 1.23 V</text><path d="M280 94.8L280 45" fill="none" stroke="var(--kaki)" stroke-width="1.6" stroke-linejoin="round"/><path d="M280 40.2L282.5 46.2L277.5 46.2Z" fill="var(--kaki)"/><path d="M280 99.6L277.5 93.6L282.5 93.6Z" fill="var(--kaki)"/><text x="286" y="76.2" fill="var(--kaki)" font-size="13">1.65: highest</text><path d="M14 214L14 23.6" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><path d="M14 18L16.9 25L11.1 25Z" fill="var(--ink)"/><text x="22" y="16" fill="var(--muted)" font-size="13">Δ<tspan font-style="italic">G</tspan> (eV)</text></svg>

At \(U=0\) all steps go up. Raise the voltage, and each step becomes lower by \(eU\). When the highest step has disappeared, the reaction can run. This voltage is the **limiting potential**, and its distance from 1.23 V is the **theoretical overpotential**:

!copy \(\eta=\max(\Delta G_1,\Delta G_2,\Delta G_3,\Delta G_4)/e-1.23\ \mathrm V\)

### Worked example: Find the overpotential
For an oxide the calculated free energies are 1.40 eV for OH*, 2.90 for O* and 4.55 for OOH* (relative to water, at \(U=0\)).

1. **The steps:** 1.40; \(2.90-1.40=1.50\); \(4.55-2.90=1.65\); \(4.92-4.55=0.37\).
2. **The highest** is the third one, 1.65 eV.
3. **Overpotential:** \(1.65-1.23=0.42\) V.
4. **Check the scaling relation:** \(4.55-1.40=3.15\) eV, as expected. The best possible value for this difference: \(3.15/2=1.58\) for each of the two steps in between, so at least 0.35 V. This oxide is already close to the limit of its class.

## What the model leaves out | and why it still works
- **Barriers.** The CHE knows only the stable states. The real barriers between them come on top. For trends this is often good enough, because lower steps usually have lower barriers.
- **The water.** Hydrogen bonds stabilize OH* and OOH* by 0.2 to 0.6 eV. A correction from one or two real water molecules is common.
- **The field** at the electrode, which matters for {CO2} reduction.
- **The true state of the surface.** At high potentials metals are oxidized. First find out which surface exists at this voltage and pH (surface **Pourbaix diagram**), then study the reaction on it.

## Common confusions | why each one is tempting
- **“The theoretical overpotential can be compared with the measured one.”** The measured one depends on the current, the amount of catalyst and the area. Compare trends.
- **“The step with the highest \(\Delta G\) is the slowest step.”** It is the step that sets the potential. The slowest step can be another one with a high barrier.
- **“I calculate {O2} with PBE for the last step.”** PBE has a large error for {O2}. Its energy is therefore taken from water, hydrogen and the measured 4.92 eV.

## [copy] In your notebook | drawings first, then the why
### The staircase
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="236" viewBox="0 0 446 236" role="img" aria-label="Free energy of the four steps of oxygen evolution at 0 V and at 1.23 V: the third step is the highest and sets the overpotential" font-size="13.5" fill="var(--ink)"><path d="M44 204L94 204" fill="none" stroke="var(--muted)" stroke-width="3" stroke-linejoin="round"/><path d="M126 153.6L176 153.6" fill="none" stroke="var(--muted)" stroke-width="3" stroke-linejoin="round"/><path d="M94 204L126 153.6" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M208 99.6L258 99.6" fill="none" stroke="var(--muted)" stroke-width="3" stroke-linejoin="round"/><path d="M176 153.6L208 99.6" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M290 40.2L340 40.2" fill="none" stroke="var(--muted)" stroke-width="3" stroke-linejoin="round"/><path d="M258 99.6L290 40.2" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M372 26.9L422 26.9" fill="none" stroke="var(--muted)" stroke-width="3" stroke-linejoin="round"/><path d="M340 40.2L372 26.9" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M44 204L94 204" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M126 197.9L176 197.9" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M94 204L126 197.9" fill="none" stroke="var(--move)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M208 188.2L258 188.2" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M176 197.9L208 188.2" fill="none" stroke="var(--move)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M290 173L340 173" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M258 188.2L290 173" fill="none" stroke="var(--move)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><path d="M372 204L422 204" fill="none" stroke="var(--move)" stroke-width="3" stroke-linejoin="round"/><path d="M340 173L372 204" fill="none" stroke="var(--move)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linejoin="round"/><text x="151" y="145.6" text-anchor="middle" font-size="13">OH*</text><text x="233" y="91.6" text-anchor="middle" font-size="13">O*</text><text x="315" y="32.2" text-anchor="middle" font-size="13">OOH*</text><text x="397" y="18.9" text-anchor="middle" font-size="13">O<tspan dy="3.1" font-size="9.6">2</tspan></text><text x="69" y="222" text-anchor="middle" font-size="13">H<tspan dy="3.1" font-size="9.6">2</tspan><tspan dy="-3.1">O</tspan></text><text x="194" y="69" text-anchor="end" fill="var(--muted)" font-size="13.2"><tspan font-style="italic">U</tspan> = 0</text><text x="398" y="222" text-anchor="middle" fill="var(--move)" font-size="13.2"><tspan font-style="italic">U</tspan> = 1.23 V</text><path d="M280 94.8L280 45" fill="none" stroke="var(--kaki)" stroke-width="1.6" stroke-linejoin="round"/><path d="M280 40.2L282.5 46.2L277.5 46.2Z" fill="var(--kaki)"/><path d="M280 99.6L277.5 93.6L282.5 93.6Z" fill="var(--kaki)"/><text x="286" y="76.2" fill="var(--kaki)" font-size="13">1.65: highest</text><path d="M14 214L14 23.6" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><path d="M14 18L16.9 25L11.1 25Z" fill="var(--ink)"/><text x="22" y="16" fill="var(--muted)" font-size="13">Δ<tspan font-style="italic">G</tspan> (eV)</text></svg>

CHE :: {H+} + e^{-} = ½{H2} − \(eU\)
limiting step :: the highest \(\Delta G\) at \(U=0\)
overpotential :: \(\Delta G_{\max}/e-1.23\) V for oxygen
missing :: barriers, water, field, true surface

## [practice] Check yourself | try first, then open the answer
? For the evolution of hydrogen the only intermediate is H*, with \(\Delta G_H=-0.15\) eV. How large is the theoretical overpotential?
: The first step is downhill by 0.15 eV, the second uphill by 0.15 eV. The overpotential is 0.15 V.
? In the worked example the voltage is 1.23 V. Which steps are still uphill, and by how much?
: Each step becomes lower by 1.23 eV: 0.17, 0.27, 0.42 and −0.86 eV. The first three are still uphill.
? Why does the CHE need no solvation energy of the proton, which caused so much trouble in Unit 10?
: The equilibrium at the hydrogen electrode is used as the definition of zero. The proton in water and the electron in the metal are together equal to ½{H2} in the gas. The difficult terms never appear.
