# From energy to free energy | what happens at 25 °C

## Four steps | what each one adds
The electronic energy \(E\) belongs to nuclei that stand still. A flask contains about \(10^{23}\) molecules that move. The way from one to the other has four steps:

!copy
| Step | What is added | Typical size |
|---|---|---|
| \(E\) | the electronic energy at the optimized structure | |
| \(E+\mathrm{ZPE}\) | the zero-point energy, \(\frac12\sum h\nu_i\) | 0 to 5 kcal/mol in a reaction |
| \(H\) | the heat needed to warm it up to 25 °C, and \(pV=RT\) | 0 to 2 |
| \(G=H-TS\) | the entropy | 0 to 1 if the number of molecules stays the same, about 10 if two become one |

Compare with the right quantity. Heats of reaction are differences of \(H\). Equilibrium constants and rates belong to \(G\):

!copy \(\displaystyle K=e^{-\Delta G^\circ/RT}\qquad\) at 25 °C: 1.36 kcal/mol for each factor of 10

### 讲解: E、H、G 别比错
- **E**：核静止时的电子能量，实验测不到；
- **+零点能**：振动的最低能量，C–H 断裂时能差 3–5 kcal/mol；
- **H**：加上升温到 25 °C 吸的热，和**反应热**比较；
- **G = H − TS**：再减去熵项，和**平衡常数、速率**比较。

最常见的错误：把 ΔE 直接和实验的 ΔG 比。如果反应中分子数变化，会差 10 kcal/mol。

## Where the entropy comes from | count the accessible states
Entropy measures over how many states a molecule spreads at a given temperature. Three simple models are enough.

- **Translation:** a particle in a box, the size of the volume per molecule. It depends on the mass and on the pressure.
- **Rotation:** a rigid body with the shape of the molecule. A symmetric molecule has fewer distinguishable positions.
- **Vibration:** the harmonic oscillators of the last sections. Stiff ones are frozen in their lowest state and contribute nothing, soft ones contribute a lot.

In the lab you write these formulas out and get:

!copy
| Entropy at 25 °C, J/(mol K) | Translation | Rotation | Vibration | Sum | Measured |
|---|---|---|---|---|---|
| {N2} | 150.3 | 41.0 | 0.0 | 191.3 | 191.6 |
| {H2O} | 144.8 | 43.8 | 0.0 | 188.6 | 188.8 |
| {CH2O} | 151.2 | 66.9 | 0.4 | 218.5 | 218.8 |

Three textbook formulas and one optimized structure reproduce the tables of thermodynamics to 0.3 J/(mol K). For small, stiff molecules the entropy from a calculation is as good as a measured one.

## Two become one | the price of a meeting
When two molecules join, three translations and three rotations disappear. Six soft vibrations take their place, and they hold much less entropy.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="204" viewBox="0 0 446 204" role="img" aria-label="Two molecules become one: six motions of translation and rotation turn into soft vibrations, and the entropy falls" font-size="13.5" fill="var(--ink)"><circle cx="66" cy="60" r="20" fill="var(--move)" fill-opacity="0.35"/><circle cx="140" cy="60" r="20" fill="var(--arrow)" fill-opacity="0.35"/><text x="66" y="65" text-anchor="middle">A</text><text x="140" y="65" text-anchor="middle">B</text><text x="103" y="65" text-anchor="middle">+</text><path d="M182 60L237.6 60" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round"/><path d="M244 60L236 63.4L236 56.6Z" fill="var(--ink)"/><circle cx="292" cy="60" r="20" fill="var(--move)" fill-opacity="0.35"/><circle cx="330" cy="60" r="20" fill="var(--arrow)" fill-opacity="0.35"/><text x="292" y="65" text-anchor="middle">A</text><text x="330" y="65" text-anchor="middle">B</text><text x="103" y="106" text-anchor="middle" fill="var(--muted)" font-size="13">6 translations</text><text x="103" y="124" text-anchor="middle" fill="var(--muted)" font-size="13">6 rotations</text><text x="311" y="106" text-anchor="middle" fill="var(--muted)" font-size="13">3 translations</text><text x="311" y="124" text-anchor="middle" fill="var(--muted)" font-size="13">3 rotations</text><text x="311" y="142" text-anchor="middle" fill="var(--muted)" font-size="13">+ 6 soft vibrations</text><text x="223" y="178" text-anchor="middle" fill="var(--kaki)">cost at 25 °C: about 10 kcal/mol of free energy</text><text x="223" y="197" text-anchor="middle" fill="var(--muted)" font-size="13">(1 atm; about 8 in a solution of 1 mol/L)</text></svg>

### Worked example: Why is there almost no dimer in water vapor?
Two water molecules attract each other. The calculation with PBE0-D4 gives, in kcal/mol:

| \(\Delta E\) | \(\Delta E+\Delta\mathrm{ZPE}\) | \(\Delta H\) | \(\Delta G\) (1 atm) |
|---|---|---|---|
| −5.38 | −3.19 | −3.72 | +2.53 |

1. **Zero-point energy.** Six new vibrations appear between the two molecules, and each has a zero-point energy. This costs 2.2 kcal/mol.
2. **Entropy.** The difference between \(\Delta G\) and \(\Delta H\) is the entropy term, about 6.2 kcal/mol at 25 °C. Larger molecules lose more, up to about 12, because they had more rotational entropy.
3. **The result is positive.** \(K=e^{-2.53/0.5925}=0.014\) per atm. The vapor above water at 25 °C has a pressure of 0.03 atm, so only about one molecule in a thousand is part of a pair.

The bond exists, and still the pairs do not form, because there are so many more ways to be apart.

### 讲解: “两个变一个”的熵代价
两个分子结合，失去 3 个平动 + 3 个转动，换来 6 个低频振动，熵大减，25 °C 时代价约 **10 kcal/mol**（1 atm 标准态）。

水二聚体的结合能有 5.4 kcal/mol，但 ΔG 是 +2.5（水分子小，熵代价约 6），所以水蒸气里几乎没有二聚体。催化剂结合底物、超分子组装、双分子反应的势垒，都要付这笔“见面费”。

## Which standard state? | 1.9 kcal/mol that people forget
Programs calculate \(G\) for an ideal gas at 1 atm, which is one molecule in a volume of 24.5 L/mol. Reactions in solution are described with 1 mol/L. Squeezing the gas into the smaller volume costs entropy:

!copy \(\displaystyle\Delta G_{1\,\mathrm{atm}\to1\,\mathrm{M}}=RT\ln24.5=+1.89\ \mathrm{kcal/mol}\ \) for each mole of molecules at 25 °C

If the number of molecules stays the same, the corrections cancel. For A + B -> AB two molecules disappear and one appears, so \(\Delta G\) becomes more favorable by 1.89 kcal/mol. A rate constant that is off by a factor of 24 is often nothing but this forgotten step.

## Common confusions | why each one is tempting
- **“Entropy effects are small corrections.”** For a reaction that changes the number of molecules they are as large as the difference between a fast reaction and none.
- **“\(\Delta G\) is more accurate than \(\Delta E\), because it contains more physics.”** It contains more approximations. When a calculation disagrees with the experiment, look at \(\Delta E\) and at the entropy separately.
- **“The program prints G, so it is the G of my solution.”** It is the G of an ideal gas at 1 atm. The solvent and the standard state are your task (Unit 10).

## [copy] In your notebook | drawings first, then the why
### Four steps
\(E\) :: still nuclei
+ ZPE :: \(\frac12\sum h\nu\)
\(H\) :: + heat to 25 °C + \(RT\); compare with heats of reaction
\(G\) :: \(-TS\); compare with \(K\) and rates
### Two become one
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="204" viewBox="0 0 446 204" role="img" aria-label="Two molecules become one: six motions of translation and rotation turn into soft vibrations, and the entropy falls" font-size="13.5" fill="var(--ink)"><circle cx="66" cy="60" r="20" fill="var(--move)" fill-opacity="0.35"/><circle cx="140" cy="60" r="20" fill="var(--arrow)" fill-opacity="0.35"/><text x="66" y="65" text-anchor="middle">A</text><text x="140" y="65" text-anchor="middle">B</text><text x="103" y="65" text-anchor="middle">+</text><path d="M182 60L237.6 60" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round"/><path d="M244 60L236 63.4L236 56.6Z" fill="var(--ink)"/><circle cx="292" cy="60" r="20" fill="var(--move)" fill-opacity="0.35"/><circle cx="330" cy="60" r="20" fill="var(--arrow)" fill-opacity="0.35"/><text x="292" y="65" text-anchor="middle">A</text><text x="330" y="65" text-anchor="middle">B</text><text x="103" y="106" text-anchor="middle" fill="var(--muted)" font-size="13">6 translations</text><text x="103" y="124" text-anchor="middle" fill="var(--muted)" font-size="13">6 rotations</text><text x="311" y="106" text-anchor="middle" fill="var(--muted)" font-size="13">3 translations</text><text x="311" y="124" text-anchor="middle" fill="var(--muted)" font-size="13">3 rotations</text><text x="311" y="142" text-anchor="middle" fill="var(--muted)" font-size="13">+ 6 soft vibrations</text><text x="223" y="178" text-anchor="middle" fill="var(--kaki)">cost at 25 °C: about 10 kcal/mol of free energy</text><text x="223" y="197" text-anchor="middle" fill="var(--muted)" font-size="13">(1 atm; about 8 in a solution of 1 mol/L)</text></svg>

standard state :: 1 atm -> 1 mol/L: +1.89 kcal/mol per molecule

## [practice] Check yourself | try first, then open the answer
? Check the translational entropy of {N2}, 150.3 J/(mol K), against that of {CH2O}, 151.2. The formula contains the mass as \(\frac32R\ln m\).
: \(\frac32\times8.314\times\ln(30.03/28.01)=0.87\) J/(mol K). The difference of the two numbers is 0.9. The volume and the temperature are the same.
? A ring closes inside one molecule. Will the entropy term be 10 kcal/mol, as for two molecules?
: No. The number of molecules stays the same, so translation and overall rotation hardly change. Only internal rotations are lost, about 1 kcal/mol for each bond that can no longer turn. This is why intramolecular reactions are often fast.

**思路** 先数分子数：变不变，决定熵项是 1 还是 10 kcal/mol 的量级。
? For A + B -> AB a program gives \(\Delta G=+1.0\) kcal/mol at 1 atm and 25 °C. How large is \(\Delta G\) for 1 mol/L, and is the equilibrium on the side of AB?
: \(1.0-1.89=-0.9\) kcal/mol. So \(K=e^{0.9/0.592}=4.6\) L/mol, on the side of AB if both concentrations are around 1 mol/L. At 1 atm it was on the other side. The chemistry is the same. Only the crowd has changed.
? Why do {N2} and {H2O} have no vibrational entropy at 25 °C?
: Their lowest vibrations lie at 2330 and 1595 cm^-1, and the thermal energy corresponds to 207 cm^-1. Practically all molecules are in the lowest vibrational state, and one state means no entropy.
