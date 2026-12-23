# Energies and their size | hartree, kcal/mol, and how much a small difference matters

## The units on your screen | one table to keep
Programs print energies in **hartree** (Eh), the natural unit for electrons. Chemists speak of kcal/mol or kJ/mol, physicists of electron volts, and spectroscopists of wavenumbers. All of them measure the same thing.

!copy
| 1 hartree is | Used for |
|---|---|
| 627.51 kcal/mol | reactions and barriers |
| 2625.5 kJ/mol | the same, in SI units |
| 27.211 eV | electrons, solids, colors |
| 219,475 cm^-1 | vibrations |

Two more are useful every day. One eV is 23.06 kcal/mol. And light with an energy of \(E\) in eV has the wavelength 1240 nm divided by \(E\).

### Worked example: From two outputs to a reaction energy
PBE0 with a medium basis set gives −1.16827 Eh for {H2} and −0.50104 Eh for one hydrogen atom. The bond energy is
\[D_e=2(-0.50104)-(-1.16827)=0.16619\,\mathrm{E_h}\]
Times 627.51 this is **104.3 kcal/mol**; the measured value is 109.5. Keep at least five decimals in hartree, because 0.0001 Eh is already 0.06 kcal/mol.

### 讲解: 单位换算是最常见的低级错误
程序输出的单位是 **hartree**。1 hartree = 627.51 kcal/mol，所以小数点后第 5 位还在影响 0.01 kcal/mol，抄数时**至少保留六位小数**。

三个随手要用的换算：1 eV ≈ 23 kcal/mol；1 kcal/mol = 4.184 kJ/mol；波长(nm) = 1240 / 能量(eV)。

## Small differences of large numbers | why errors must cancel
The total energy of one water molecule is −76.4 hartree, or 48,000 kcal/mol. A hydrogen bond between two of them is worth 5 kcal/mol. You find it by subtracting numbers that are ten thousand times larger.

<svg xmlns="http://www.w3.org/2000/svg" width="452" height="226" viewBox="0 0 452 226" role="img" aria-label="A ladder of energies in kcal/mol: thermal energy 0.6, chemical accuracy 1, hydrogen bond 5, a barrier that is crossed in hours 22, C–C bond 85, all electrons of water 48,000" font-size="13.5" fill="var(--ink)"><path d="M24 118L442 118" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><path d="M68.1 114L68.1 122" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="68.1" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.5">1</text><path d="M144.3 114L144.3 122" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="144.3" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.5">10</text><path d="M220.6 114L220.6 122" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="220.6" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.5">100</text><path d="M296.8 114L296.8 122" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="296.8" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.5">1000</text><path d="M373 114L373 122" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="373" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.5">10<tspan dy="-4.5" font-size="9.2">4</tspan></text><text x="442" y="138" text-anchor="end" fill="var(--muted)" font-size="12.5">kcal/mol</text><path d="M50.8 114L50.8 28" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><circle cx="50.8" cy="118" r="4.2" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><text x="55.8" y="36" font-size="13"><tspan font-style="italic">RT</tspan> at 298 K</text><path d="M68.1 114L68.1 45" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><circle cx="68.1" cy="118" r="4.2" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><text x="73.1" y="53" font-size="13">chemical accuracy</text><path d="M121.4 114L121.4 62" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><circle cx="121.4" cy="118" r="4.2" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><text x="126.4" y="70" font-size="13">hydrogen bond</text><path d="M170.4 114L170.4 79" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><circle cx="170.4" cy="118" r="4.2" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><text x="175.4" y="87" font-size="13">barrier crossed in hours</text><path d="M215.2 114L215.2 96" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><circle cx="215.2" cy="118" r="4.2" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><text x="220.2" y="104" font-size="13">C–C bond</text><path d="M424.9 114L424.9 62" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><circle cx="424.9" cy="118" r="4.2" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><text x="419.9" y="70" text-anchor="end" font-size="13">all electrons of water</text><path d="M56.3 150V158H226.6V150" fill="none" stroke="var(--move)" stroke-width="1.4" stroke-linejoin="round"/><text x="141.5" y="175" text-anchor="middle" fill="var(--move)" font-size="13">chemistry</text><text x="424.9" y="164" text-anchor="end" fill="var(--arrow)" font-size="13">total energies</text><text x="424.9" y="180" text-anchor="end" fill="var(--arrow)" font-size="13">that programs print</text><text x="233" y="212" text-anchor="middle" fill="var(--muted)" font-size="13">You always work with small differences of large numbers.</text><text x="233" y="16" text-anchor="middle" fill="var(--muted)" font-size="12.5">a logarithmic scale: each mark is ten times the one before</text></svg>

This sounds hopeless, and it would be, if the errors were random. They are not. Most of the total energy, and most of its error, comes from the electrons close to the nuclei. These hardly change in a reaction. So the error is almost the same on both sides, and it disappears in the difference. This is **error cancellation**, and all of computational chemistry lives from it.

It works only if both sides are treated in the same way: same functional, same basis set, same grid, and if possible bonds of the same kind on both sides. This is the reason behind many rules that will come later.

### 讲解: 误差抵消是整个领域的生命线
水分子的总能量约 48000 kcal/mol，而一个氢键只有 5 kcal/mol，等于“称一艘船，船上有人和没人各称一次，求人的体重”。

之所以可行，是因为误差绝大部分来自内层电子，反应前后几乎不变，相减时**抵消**了。前提是两边用**完全相同**的设置。只要一边换了泛函、基组或格点，误差就不再抵消，结果可能差几十 kcal/mol。

## How much is one kcal/mol? | the thermal scale
At room temperature every degree of freedom carries thermal energy of the size of \(RT\), which is 0.59 kcal/mol. Differences much smaller than this do not matter in a flask. Differences larger than this decide everything, because the energy stands in an exponent. If two forms differ by \(\Delta G\), their ratio at equilibrium is
\[\frac{[\mathrm A]}{[\mathrm B]}=e^{-\Delta G/RT}\]

!copy At 298 K: every **1.36 kcal/mol** is a factor of **10**, in an equilibrium and in a rate.

For this reason 1 kcal/mol is called **chemical accuracy**. It is the goal of a good calculation, and it still means a factor of five in a rate.

<svg xmlns="http://www.w3.org/2000/svg" width="430" height="240" viewBox="0 0 430 240" role="img" aria-label="Half-life of a first-order reaction at 298 K against its barrier: 15 kcal/mol gives 0.01 seconds, 20 kcal/mol one minute, 25 kcal/mol 3 days, 30 kcal/mol 35 years" font-size="13.5" fill="var(--ink)"><path d="M56 184.4H414" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="188.8" text-anchor="end" fill="var(--muted)" font-size="12.5">1 µs</text><path d="M56 155.8H414" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="160.2" text-anchor="end" fill="var(--muted)" font-size="12.5">1 ms</text><path d="M56 127.1H414" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="131.5" text-anchor="end" fill="var(--muted)" font-size="12.5">1 s</text><path d="M56 93.1H414" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="97.5" text-anchor="end" fill="var(--muted)" font-size="12.5">1 h</text><path d="M56 79.9H414" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="84.3" text-anchor="end" fill="var(--muted)" font-size="12.5">1 day</text><path d="M56 55.5H414" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="59.9" text-anchor="end" fill="var(--muted)" font-size="12.5">1 year</text><path d="M56 194L56 198" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="56" y="211" text-anchor="middle" fill="var(--muted)" font-size="12.5">10</text><path d="M137.4 194L137.4 198" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="137.4" y="211" text-anchor="middle" fill="var(--muted)" font-size="12.5">15</text><path d="M218.7 194L218.7 198" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="218.7" y="211" text-anchor="middle" fill="var(--muted)" font-size="12.5">20</text><path d="M300.1 194L300.1 198" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="300.1" y="211" text-anchor="middle" fill="var(--muted)" font-size="12.5">25</text><path d="M381.5 194L381.5 198" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="381.5" y="211" text-anchor="middle" fill="var(--muted)" font-size="12.5">30</text><path d="M56 16V194H414" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="235" y="233" text-anchor="middle" fill="var(--muted)" font-size="13">barrier Δ<tspan font-style="italic">G</tspan><tspan dy="-4.7" font-size="9.6">‡</tspan><tspan dy="4.7"> (kcal/mol)</tspan></text><text x="54" y="11" fill="var(--muted)" font-size="13">half-life at 25 °C</text><path d="M56 180.8L414 26.7" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><path d="M267.5 89.8L267.5 108.9" fill="none" stroke="var(--arrow)" stroke-width="1.5" stroke-linejoin="round"/><path d="M267.5 108.9L223.1 108.9" fill="none" stroke="var(--arrow)" stroke-width="1.5" stroke-linejoin="round"/><text x="275.5" y="100.9" fill="var(--arrow)">2.7 kcal/mol lower:</text><text x="275.5" y="117.9" fill="var(--arrow)">100 times faster</text></svg>
!cap How long half of the molecules need to cross a barrier at 25 °C.

The figure is worth remembering. A reaction with a barrier of 15 kcal/mol is over before you look. At 20 kcal/mol it takes about a minute, at 25 a few days, and at 30 it does not happen at room temperature.

### Worked example: Is 0.5 kcal/mol a real preference?
A calculation finds product A more stable than product B by 0.5 kcal/mol. The predicted ratio is \(e^{0.5/0.593}=2.3\), so 70% A and 30% B. But a typical error of the method is 1 to 2 kcal/mol. With an error of 1 the true ratio may lie anywhere between 1 : 2 and 13 : 1. The honest answer is: both form, and the calculation cannot say which one more.

### 讲解: 1.4 kcal/mol 就是十倍
室温下 \(RT\) = 0.59 kcal/mol。能量差在指数上，所以每 **1.36 kcal/mol 对应 10 倍**，平衡常数和速率都是这样。记住这个数，很多判断可以心算：能垒低 2.7，快 100 倍；低 4.1，快 1000 倍。

“化学精度”指 1 kcal/mol，听起来很准，但换成速率仍有约 5 倍的误差。所以计算结果差 0.5 kcal/mol 时，不要下结论说“A 更稳定”。

能垒的感觉：15 瞬间完成，20 一分钟，25 几天，30 室温下不反应。

## Common confusions | why each one is tempting
- **“−76.3775 and −76.3745 are the same.”** The difference is 0.003 hartree, almost 2 kcal/mol.
- **“kcal/mol is the energy of one molecule.”** It is the energy of a mole of molecules. For one molecule use eV; the number for a mole follows with 23.06.
- **“Twice the energy difference, twice the ratio.”** The energy stands in the exponent, so the ratio is squared.

## [copy] In your notebook | drawings first, then the why
### Sizes
<svg xmlns="http://www.w3.org/2000/svg" width="452" height="226" viewBox="0 0 452 226" role="img" aria-label="A ladder of energies in kcal/mol: thermal energy 0.6, chemical accuracy 1, hydrogen bond 5, a barrier that is crossed in hours 22, C–C bond 85, all electrons of water 48,000" font-size="13.5" fill="var(--ink)"><path d="M24 118L442 118" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><path d="M68.1 114L68.1 122" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="68.1" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.5">1</text><path d="M144.3 114L144.3 122" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="144.3" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.5">10</text><path d="M220.6 114L220.6 122" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="220.6" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.5">100</text><path d="M296.8 114L296.8 122" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="296.8" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.5">1000</text><path d="M373 114L373 122" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="373" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.5">10<tspan dy="-4.5" font-size="9.2">4</tspan></text><text x="442" y="138" text-anchor="end" fill="var(--muted)" font-size="12.5">kcal/mol</text><path d="M50.8 114L50.8 28" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><circle cx="50.8" cy="118" r="4.2" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><text x="55.8" y="36" font-size="13"><tspan font-style="italic">RT</tspan> at 298 K</text><path d="M68.1 114L68.1 45" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><circle cx="68.1" cy="118" r="4.2" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><text x="73.1" y="53" font-size="13">chemical accuracy</text><path d="M121.4 114L121.4 62" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><circle cx="121.4" cy="118" r="4.2" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><text x="126.4" y="70" font-size="13">hydrogen bond</text><path d="M170.4 114L170.4 79" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><circle cx="170.4" cy="118" r="4.2" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><text x="175.4" y="87" font-size="13">barrier crossed in hours</text><path d="M215.2 114L215.2 96" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><circle cx="215.2" cy="118" r="4.2" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><text x="220.2" y="104" font-size="13">C–C bond</text><path d="M424.9 114L424.9 62" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><circle cx="424.9" cy="118" r="4.2" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><text x="419.9" y="70" text-anchor="end" font-size="13">all electrons of water</text><path d="M56.3 150V158H226.6V150" fill="none" stroke="var(--move)" stroke-width="1.4" stroke-linejoin="round"/><text x="141.5" y="175" text-anchor="middle" fill="var(--move)" font-size="13">chemistry</text><text x="424.9" y="164" text-anchor="end" fill="var(--arrow)" font-size="13">total energies</text><text x="424.9" y="180" text-anchor="end" fill="var(--arrow)" font-size="13">that programs print</text><text x="233" y="212" text-anchor="middle" fill="var(--muted)" font-size="13">You always work with small differences of large numbers.</text><text x="233" y="16" text-anchor="middle" fill="var(--muted)" font-size="12.5">a logarithmic scale: each mark is ten times the one before</text></svg>

RT :: 0.59 kcal/mol at 298 K
factor 10 :: 1.36 kcal/mol
hydrogen bond :: 5 kcal/mol
C–C bond :: 85 kcal/mol
### Barrier and time at 25 °C
15 kcal/mol :: 10 ms
20 kcal/mol :: 1 minute
25 kcal/mol :: 3 days
30 kcal/mol :: 35 years
### Why it works at all
errors cancel :: the inner electrons are the same on both sides
condition :: same functional, basis set and settings everywhere

## [practice] Check yourself | try first, then open the answer
? Convert: (a) 0.0100 Eh into kcal/mol; (b) a vibration of 1700 cm^-1 into kcal/mol; (c) an absorption at 400 nm into eV and kcal/mol.
: (a) 0.0100 × 627.51 = **6.28 kcal/mol**.

(b) 1700/219,475 = 0.00775 Eh, so **4.86 kcal/mol**.

(c) 1240/400 = **3.10 eV**, and 3.10 × 23.06 = **71.5 kcal/mol**. Visible light has about the energy of a weak bond, which is why it can start reactions.
? Two transition states lead to two products. Their free energies differ by 2.0 kcal/mol. What product ratio do you expect at 25 °C, and at −78 °C?
: At 298 K, \(RT=0.593\) and the ratio is \(e^{2.0/0.593}=29\), so 97 : 3. At 195 K, \(RT=0.388\) and the ratio is \(e^{2.0/0.388}=170\), so 99.4 : 0.6. Cooling makes the selectivity better, because the same difference counts for more.

**思路** 能量差不变，温度降低时 \(RT\) 变小，指数变大。这就是为什么不对称合成常在 −78 °C 做。
? A student optimizes the reactant with one basis set and the product with a larger one, “to be more accurate where it matters”, and finds a reaction energy of −45 kcal/mol. The measured value is −8. What happened?
: The larger basis set lowers the total energy of the product by many kcal/mol for reasons that have nothing to do with the reaction. On the side of the reactant the same lowering is missing, so nothing cancels. Both sides must use the same basis set.
