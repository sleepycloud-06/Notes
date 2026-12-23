# When one configuration is not enough | static correlation

## Twist a double bond | a barrier that every chemist knows
The π bond of ethylene keeps the molecule flat. Turn one {CH2} group by 90°, and the two p orbitals no longer overlap. The π bond is gone, and each carbon keeps one electron. This is how *cis* and *trans* alkenes are converted into each other at high temperature. The measured barrier for ethylene is 65 kcal/mol.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="246" viewBox="0 0 446 246" role="img" aria-label="Twisting ethylene: with a closed shell the energy rises to a sharp peak of 100 kcal/mol at 90 degrees, with separate spins it is 67, CASSCF 74, measured 65" font-size="13.5" fill="var(--ink)"><text x="49" y="204.4" text-anchor="end" fill="var(--muted)" font-size="12.5">0</text><path d="M56 159.5H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="163.9" text-anchor="end" fill="var(--muted)" font-size="12.5">25</text><path d="M56 119.1H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="123.5" text-anchor="end" fill="var(--muted)" font-size="12.5">50</text><path d="M56 78.6H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="83" text-anchor="end" fill="var(--muted)" font-size="12.5">75</text><path d="M56 38.2H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="42.6" text-anchor="end" fill="var(--muted)" font-size="12.5">100</text><path d="M56 200L56 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="56" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">0</text><path d="M149.5 200L149.5 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="149.5" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">45</text><path d="M243 200L243 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="243" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">90</text><path d="M336.5 200L336.5 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="336.5" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">135</text><path d="M430 200L430 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="430" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">180</text><path d="M56 16V200H430" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="243" y="239" text-anchor="middle" fill="var(--muted)" font-size="13">twist of the C=C bond (degrees)</text><text x="54" y="11" fill="var(--muted)" font-size="13">energy (kcal/mol)</text><path d="M56 200L87.2 195.3L118.3 181.4L149.5 158.1L180.7 126L201.4 100L222.2 70.4L232.6 54.2L243 37.4" fill="none" stroke="var(--kaki)" stroke-width="2.2" stroke-linejoin="round"/><path d="M430 200L398.8 195.3L367.7 181.4L336.5 158.1L305.3 126L284.6 100L263.8 70.4L253.4 54.2L243 37.4" fill="none" stroke="var(--kaki)" stroke-width="2.2" stroke-linejoin="round"/><path d="M56 200C61.2 199.2 76.8 198.4 87.2 195.3 97.6 192.2 107.9 187.6 118.3 181.4 128.7 175.2 139.1 167.2 149.5 158.1 159.9 148.9 172 134.9 180.7 126.5 189.3 118.1 194.5 112.8 201.4 107.6 208.4 102.4 217 97.9 222.2 95.3 227.4 92.7 229.1 92.8 232.6 92.1 236.1 91.4 239.5 91.1 243 91.1 246.5 91.1 249.9 91.4 253.4 92.1 256.9 92.8 258.6 92.7 263.8 95.3 269 97.9 277.6 102.4 284.6 107.6 291.5 112.8 296.7 118.1 305.3 126.5 314 134.9 326.1 148.9 336.5 158.1 346.9 167.2 357.3 175.2 367.7 181.4 378.1 187.6 388.4 192.2 398.8 195.3 409.2 198.4 424.8 199.2 430 200" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><text x="257.5" y="36.6" fill="var(--kaki)" font-size="13">both electrons in one orbital</text><text x="243" y="141.7" text-anchor="middle" fill="var(--move)" font-size="13">one spin on each carbon</text><path d="M209.8 94.8L276.2 94.8" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="5 3" stroke-linejoin="round"/><text x="288.7" y="83.5" font-size="13">measured 65</text></svg>
!cap Ethylene with PBE0. The rest of the molecule was kept fixed.

The curve of a normal closed-shell calculation rises to 100 kcal/mol and has a sharp tip at 90°. Nothing in nature has a tip like this. What went wrong?

At 0° the two π electrons sit in the bonding orbital π, and the antibonding orbital π* is far above. At 90° the two orbitals have the same energy. The true wavefunction then contains the configurations \(\pi^2\) and \((\pi^*)^2\) with equal weight. But a closed-shell calculation must choose one of them. It chooses \(\pi^2\) on the left side of the tip and \((\pi^*)^2\) on the right side.

This situation, two or more configurations of similar energy, is called **static correlation** (Unit 3). A single determinant cannot describe it, and the Kohn–Sham method uses a single determinant.

### 讲解: 静态相关 = 一个行列式不够用
乙烯扭到 90°，π 和 π* 能量相同，真实波函数是 \(\pi^2\) 和 \((\pi^*)^2\) 各占一半。闭壳层计算只能选一个，于是得到一个 100 kcal/mol 的尖峰，实验是 65。

典型场景：断键中途、双自由基、臭氧、第一过渡系金属（3d 轨道能量接近）、金属–金属键。共同特征：**HOMO 和 LUMO 靠得太近**。

## Let the spins separate | the cheap repair
If the spin-up and the spin-down electron are allowed to use different orbitals, one of them moves to the left carbon and the other to the right one. The curve becomes smooth, and the barrier is 67 kcal/mol, close to experiment.

The price is a wavefunction that is no longer a clean singlet. At 90° it has \(\langle S^2\rangle=1.01\), halfway between a singlet (0) and a triplet (2). This is called a **broken-symmetry** solution. The energy is useful, the spin density is not to be taken literally. Unit 12 uses this trick for metals with several unpaired electrons.

The clean alternative is a method that starts from several configurations, such as CASSCF. For ethylene, a CASSCF with the two π orbitals gives 74 kcal/mol. It has the right shape, but it lacks most of the dynamic correlation, so its number is not better. Accurate work combines both (CASPT2, NEVPT2), and it needs experience.

## How to notice it | five warning signs

!copy
| Sign | What to look at |
|---|---|
| small orbital gap | below about 2 eV with a hybrid functional |
| \(\langle S^2\rangle\) not 0 for a singlet | after a calculation with a mixed starting guess |
| two functionals disagree strongly | PBE against a functional with 50% exact exchange |
| \(T_1\) diagnostic above 0.02 | printed by coupled cluster programs |
| spread-out FOD | a cheap test in ORCA: `! FOD` |

The third sign costs nothing, and it is the most useful. **Exact exchange and static correlation do not go well together.** Hartree–Fock is the worst method for {N2} (115 instead of 228 kcal/mol), PBE overshoots, and the hybrids lie between them. In the exchange of a GGA there is a hidden portion of static correlation, because its hole stays close to the electron. The more of it you replace by exact exchange, the more of this portion is lost. If the result depends strongly on the share, the molecule is difficult.

### 讲解: 怎样提前发现
最便宜的检查：用 PBE 和含 50% 精确交换的泛函各算一次，如果差别很大，就要警惕。

原因：GGA 的交换里“偷偷”包含了一部分静态相关（洞比较局域），换成精确交换就丢掉了这部分。所以**静态相关强的体系，精确交换越多越糟**；自相互作用严重的体系，精确交换越多越好。这两个需求互相矛盾，这正是泛函难做的根本原因。

## Two needs that contradict each other | why there is no perfect functional
Look back at sections 3 and 5. A stretched {H2+} needs 100% exact exchange. A stretched {H2} needs none, or something entirely different. Every functional with a fixed recipe is a compromise between these two. This is the deepest reason why no functional is best for everything, and why the question “what is special in my molecule?” comes before the question “which functional?”.

### Worked example: Rate the risk
Rate the static correlation in these cases as low, medium or high.

1. **Hydrolysis of an ester:** low. All bonds are closed shells, and the gaps are large.
2. **Homolytic cleavage of an O–O bond:** high in the middle of the way, low at both ends. Use broken symmetry along the path.
3. **A square-planar palladium complex:** low to medium. 4d orbitals overlap well with the ligands.
4. **An iron(II) complex with weak ligands:** medium to high. The 3d orbitals are close in energy, and several spin states compete.
5. **{Cr2}:** extreme. Even the best methods have trouble with its sixfold bond.

## Common confusions | why each one is tempting
- **“Static correlation is just more correlation.”** It is another kind. Dynamic correlation needs many configurations with tiny weights, static correlation a few with large weights.
- **“The program converged, so one determinant was enough.”** The closed-shell curve of ethylene converges at every angle.
- **“Broken symmetry is an error that must be avoided.”** For a molecule with two separated electrons it is the best that a single determinant can do. But you must know that you are using it.

## [copy] In your notebook | drawings first, then the why
### Twisted ethylene
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="246" viewBox="0 0 446 246" role="img" aria-label="Twisting ethylene: with a closed shell the energy rises to a sharp peak of 100 kcal/mol at 90 degrees, with separate spins it is 67, CASSCF 74, measured 65" font-size="13.5" fill="var(--ink)"><text x="49" y="204.4" text-anchor="end" fill="var(--muted)" font-size="12.5">0</text><path d="M56 159.5H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="163.9" text-anchor="end" fill="var(--muted)" font-size="12.5">25</text><path d="M56 119.1H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="123.5" text-anchor="end" fill="var(--muted)" font-size="12.5">50</text><path d="M56 78.6H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="83" text-anchor="end" fill="var(--muted)" font-size="12.5">75</text><path d="M56 38.2H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="42.6" text-anchor="end" fill="var(--muted)" font-size="12.5">100</text><path d="M56 200L56 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="56" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">0</text><path d="M149.5 200L149.5 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="149.5" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">45</text><path d="M243 200L243 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="243" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">90</text><path d="M336.5 200L336.5 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="336.5" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">135</text><path d="M430 200L430 204" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="430" y="217" text-anchor="middle" fill="var(--muted)" font-size="12.5">180</text><path d="M56 16V200H430" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="243" y="239" text-anchor="middle" fill="var(--muted)" font-size="13">twist of the C=C bond (degrees)</text><text x="54" y="11" fill="var(--muted)" font-size="13">energy (kcal/mol)</text><path d="M56 200L87.2 195.3L118.3 181.4L149.5 158.1L180.7 126L201.4 100L222.2 70.4L232.6 54.2L243 37.4" fill="none" stroke="var(--kaki)" stroke-width="2.2" stroke-linejoin="round"/><path d="M430 200L398.8 195.3L367.7 181.4L336.5 158.1L305.3 126L284.6 100L263.8 70.4L253.4 54.2L243 37.4" fill="none" stroke="var(--kaki)" stroke-width="2.2" stroke-linejoin="round"/><path d="M56 200C61.2 199.2 76.8 198.4 87.2 195.3 97.6 192.2 107.9 187.6 118.3 181.4 128.7 175.2 139.1 167.2 149.5 158.1 159.9 148.9 172 134.9 180.7 126.5 189.3 118.1 194.5 112.8 201.4 107.6 208.4 102.4 217 97.9 222.2 95.3 227.4 92.7 229.1 92.8 232.6 92.1 236.1 91.4 239.5 91.1 243 91.1 246.5 91.1 249.9 91.4 253.4 92.1 256.9 92.8 258.6 92.7 263.8 95.3 269 97.9 277.6 102.4 284.6 107.6 291.5 112.8 296.7 118.1 305.3 126.5 314 134.9 326.1 148.9 336.5 158.1 346.9 167.2 357.3 175.2 367.7 181.4 378.1 187.6 388.4 192.2 398.8 195.3 409.2 198.4 424.8 199.2 430 200" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><text x="257.5" y="36.6" fill="var(--kaki)" font-size="13">both electrons in one orbital</text><text x="243" y="141.7" text-anchor="middle" fill="var(--move)" font-size="13">one spin on each carbon</text><path d="M209.8 94.8L276.2 94.8" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="5 3" stroke-linejoin="round"/><text x="288.7" y="83.5" font-size="13">measured 65</text></svg>

why a tip :: at 90° π and π* have the same energy, two configurations are needed
closed shell :: 100 kcal/mol, wrong
separate spins :: 67, \(\langle S^2\rangle=1\); measured 65
### Warning signs
gap, \(\langle S^2\rangle\), \(T_1>0.02\), FOD :: look at them for radicals, metals, breaking bonds
exact exchange :: good against self-interaction, bad for static correlation

## [practice] Check yourself | try first, then open the answer
? Why does the closed-shell curve of ethylene have a tip and not a round top?
: Left of 90° the determinant \(\pi^2\) has the lower energy, right of it \((\pi^*)^2\), which is then the bonding combination. Each curve goes on rising beyond the crossing. The calculation always takes the lower one, and two crossing curves make a corner. In reality the two configurations mix, and mixing rounds the corner.
? To take ozone, {O3}, apart into three atoms costs about 147 kcal/mol. The calculated values are 185 with PBE, 138 with PBE0, 83 with BHandHLYP and −61 with Hartree–Fock. What does this tell you?
: The result depends extremely on the share of exact exchange, so static correlation is strong. Hartree–Fock even claims that ozone is not bound. Two electrons in the π system, one on each end atom, are only weakly coupled, and ozone behaves partly like a biradical.
? A student calculates the O–O bond breaking of a peroxide with a closed shell and finds a barrier of 60 kcal/mol for a reaction that happens at 80 °C. What went wrong?
: At the stretched distance the electrons should separate, one on each O atom. The closed shell forces both into one orbital and makes the energy much too high. The calculation should use separate spins with a mixed starting guess, and \(\langle S^2\rangle\) should be reported. The O–O bonds of common radical initiators need only 30 to 40 kcal/mol.
