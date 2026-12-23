# Counting electrons with a magnet | Weller 7.16(c), 22.8 · magnetic moments

## Unpaired electrons make a magnet | Weller 7.16(c)
Every unpaired electron is a tiny magnet. A substance with unpaired electrons is pulled into a magnetic field: it is **paramagnetic**. If all electrons are paired, it is pushed out weakly: **diamagnetic**. You can measure this with a balance and a magnet.

The strength is given as the magnetic moment μ. If only the spin counts:

!copy Spin-only formula: μ = √(n(n + 2)) μ_B, with n unpaired electrons

<svg xmlns="http://www.w3.org/2000/svg" width="285.3" height="60" viewBox="0 0 285.3 60" role="img" aria-label="Table. n, 1, 2, 3, 4, 5; μ / μB, 1.73, 2.83, 3.87, 4.90, 5.92" font-size="13" fill="var(--ink)"><text x="13" y="20.5" font-size="12" fill="var(--muted)" font-weight="700">n</text><text x="86" y="20.5" text-anchor="middle" font-size="12" fill="var(--muted)" font-weight="700">1</text><text x="129.9" y="20.5" text-anchor="middle" font-size="12" fill="var(--muted)" font-weight="700">2</text><text x="173.7" y="20.5" text-anchor="middle" font-size="12" fill="var(--muted)" font-weight="700">3</text><text x="217.5" y="20.5" text-anchor="middle" font-size="12" fill="var(--muted)" font-weight="700">4</text><text x="261.4" y="20.5" text-anchor="middle" font-size="12" fill="var(--muted)" font-weight="700">5</text><path d="M2 30L283.3 30" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="13" y="48.5" font-weight="700">μ / μ<tspan dy="3.4" font-size="9.6">B</tspan></text><text x="86" y="48.5" text-anchor="middle">1.73</text><text x="129.9" y="48.5" text-anchor="middle">2.83</text><text x="173.7" y="48.5" text-anchor="middle">3.87</text><text x="217.5" y="48.5" text-anchor="middle">4.90</text><text x="261.4" y="48.5" text-anchor="middle">5.92</text></svg>

A trick for a quick check: μ is a little less than n + 1.

### Worked example: From the magnet to the structure
A complex {[Co(L)6]^2+} has μ = 1.8 μ_B. What is its configuration?

1. **n from μ:** 1.8 is close to 1.73, so **one** unpaired electron.
2. **d count:** {Co^2+} is d^7. High spin would have three unpaired electrons (3.87).
3. **Answer:** **low spin**, t_{2g}^6 e_g^1. L must be a strong-field ligand.

### Worked example: Tetrahedral or square planar?
{[NiCl4]^2-} is paramagnetic with two unpaired electrons, {[Ni(CN)4]^2-} is diamagnetic. Both are d^8.

1. **Tetrahedral d^8:** e^4 t_2^4, two unpaired electrons.
2. **Square planar d^8:** the four lower orbitals are full, d_{x²−y²} is empty: none.
3. **Answer:** {[NiCl4]^2-} is **tetrahedral**, {[Ni(CN)4]^2-} **square planar**. A magnet replaces an X-ray machine.

### 讲解: 磁矩题的三步
一、由 μ 反推 n（快速估计：μ 略小于 n + 1）。二、由氧化态得到 d 电子数。三、对照高自旋、低自旋、四面体、平面四方各有几个单电子，找出吻合的那个。

d^8 的磁性最有用：四面体有 2 个单电子（顺磁），平面四方没有（抗磁）。

## When the spin is not alone | Weller 7.16(c)
Measured moments often differ a little from the formula. The electron can also circle around the nucleus, and this movement makes a magnet too. In a complex it is mostly blocked, but not completely if the t_{2g} level is unevenly filled.

So high-spin {Co^2+} in an octahedron has 4.7 to 5.2 μ_B instead of 3.87, and low-spin {Fe^3+} about 2.3 instead of 1.73. For half-filled and filled sets, as in {Mn^2+} or {Cr^3+}, the formula fits very well. For lanthanides it fails completely, because there the orbital motion is not blocked at all.

## When neighbors talk to each other | Weller 22.8
If metal ions are linked by bridges, their spins can feel each other. Parallel order in the whole solid is **ferromagnetism** (iron, {CrO2}): a permanent magnet. Opposite order is **antiferromagnetism** (MnO, NiO): the moments cancel when it is cold. In copper(II) acetate two {Cu^2+} ions sit close together, and their two unpaired electrons pair up at low temperature, although each ion alone is d^9.

<svg xmlns="http://www.w3.org/2000/svg" width="430" height="168" viewBox="0 0 430 168" role="img" aria-label="Order of neighboring spins. Ferromagnetic: all parallel. Antiferromagnetic: alternating and equal, the sum is zero. Ferrimagnetic: alternating but unequal, a moment is left over" font-size="13.5" fill="var(--ink)"><path d="M36 48L36 26" fill="none" stroke="var(--move)" stroke-width="2.2"/><path d="M36 20L40 28L32 28Z" fill="var(--move)"/><path d="M66 48L66 26" fill="none" stroke="var(--move)" stroke-width="2.2"/><path d="M66 20L70 28L62 28Z" fill="var(--move)"/><path d="M96 48L96 26" fill="none" stroke="var(--move)" stroke-width="2.2"/><path d="M96 20L100 28L92 28Z" fill="var(--move)"/><path d="M126 48L126 26" fill="none" stroke="var(--move)" stroke-width="2.2"/><path d="M126 20L130 28L122 28Z" fill="var(--move)"/><path d="M156 48L156 26" fill="none" stroke="var(--move)" stroke-width="2.2"/><path d="M156 20L160 28L152 28Z" fill="var(--move)"/><path d="M186 48L186 26" fill="none" stroke="var(--move)" stroke-width="2.2"/><path d="M186 20L190 28L182 28Z" fill="var(--move)"/><text x="224" y="35" font-weight="700">ferromagnetic</text><text x="224" y="52" font-size="12" fill="var(--muted)">iron, CrO<tspan dy="3.1" font-size="8.9">2</tspan></text><path d="M36 96L36 74" fill="none" stroke="var(--move)" stroke-width="2.2"/><path d="M36 68L40 76L32 76Z" fill="var(--move)"/><path d="M66 68L66 90" fill="none" stroke="var(--arrow)" stroke-width="2.2"/><path d="M66 96L62 88L70 88Z" fill="var(--arrow)"/><path d="M96 96L96 74" fill="none" stroke="var(--move)" stroke-width="2.2"/><path d="M96 68L100 76L92 76Z" fill="var(--move)"/><path d="M126 68L126 90" fill="none" stroke="var(--arrow)" stroke-width="2.2"/><path d="M126 96L122 88L130 88Z" fill="var(--arrow)"/><path d="M156 96L156 74" fill="none" stroke="var(--move)" stroke-width="2.2"/><path d="M156 68L160 76L152 76Z" fill="var(--move)"/><path d="M186 68L186 90" fill="none" stroke="var(--arrow)" stroke-width="2.2"/><path d="M186 96L182 88L190 88Z" fill="var(--arrow)"/><text x="224" y="83" font-weight="700">antiferromagnetic</text><text x="224" y="100" font-size="12" fill="var(--muted)">MnO, NiO</text><path d="M36 144L36 122" fill="none" stroke="var(--move)" stroke-width="2.2"/><path d="M36 116L40 124L32 124Z" fill="var(--move)"/><path d="M66 123L66 131" fill="none" stroke="var(--arrow)" stroke-width="2.2"/><path d="M66 137L62 129L70 129Z" fill="var(--arrow)"/><path d="M96 144L96 122" fill="none" stroke="var(--move)" stroke-width="2.2"/><path d="M96 116L100 124L92 124Z" fill="var(--move)"/><path d="M126 123L126 131" fill="none" stroke="var(--arrow)" stroke-width="2.2"/><path d="M126 137L122 129L130 129Z" fill="var(--arrow)"/><path d="M156 144L156 122" fill="none" stroke="var(--move)" stroke-width="2.2"/><path d="M156 116L160 124L152 124Z" fill="var(--move)"/><path d="M186 123L186 131" fill="none" stroke="var(--arrow)" stroke-width="2.2"/><path d="M186 137L182 129L190 129Z" fill="var(--arrow)"/><text x="224" y="131" font-weight="700">ferrimagnetic</text><text x="224" y="148" font-size="12" fill="var(--muted)">Fe<tspan dy="3.1" font-size="8.9">3</tspan><tspan dy="-3.1">O</tspan><tspan dy="3.1" font-size="8.9">4</tspan></text></svg>
!cap Three ways to order the spins of neighboring ions.

- **Who passes the message on?** Mostly the ligand between the two ions. A filled orbital of {O^2-} touches both metals. Its electron near the first metal pairs with that metal’s spin, so the other electron, near the second metal, points the opposite way, and the second metal answers with the opposite spin again. This is **superexchange**, and it makes neighbors antiparallel.
- **Ferrimagnetism:** the spins alternate, but they are not equal, so a moment is left. Magnetite, {Fe3O4}, is the oldest known magnet.
- **Temperature** destroys order. Above the **Curie temperature** T_C a ferromagnet is an ordinary paramagnet. Above the **Néel temperature** T_N the same is true for an antiferromagnet (MnO: 122 K).
- **A test:** the susceptibility of a paramagnet falls steadily when it is heated. That of an antiferromagnet first *rises* up to T_N and then falls.

### 讲解: 三种磁有序
**铁磁**：相邻自旋同向，磁矩相加；**反铁磁**：相邻自旋反向且相等，互相抵消；**亚铁磁**：反向但大小不等，还剩一部分，如 {Fe3O4}。

相邻金属离子一般隔着 {O^2-}，靠它“传话”（**超交换**），结果通常是反向。

温度高了，有序就被破坏：铁磁体在居里温度 T_C 以上、反铁磁体在奈尔温度 T_N 以上，都变成普通的顺磁体。

## Common confusions | why each one is tempting
- **“μ tells the number of d electrons.”** It tells the number of *unpaired* electrons.
- **“1.73 means one d electron.”** d^1, d^9, low-spin d^5 and low-spin d^7 all give 1.73.
- **“A diamagnetic complex has no d electrons.”** It may have d^{10}, low-spin d^6 or square-planar d^8.

## [copy] In your notebook | drawings first, then the why
### Magnetic moment
!copy Spin-only formula: μ = √(n(n + 2)) μ_B

one to five unpaired :: 1.73, 2.83, 3.87, 4.90, 5.92
quick check :: a little less than n + 1

### Zero unpaired electrons
typical cases :: d^0, d^{10}, low-spin d^6, square-planar d^8

## [practice] Check yourself | try first, then open the answer
? Predict μ (spin only): {[V(OH2)6]^3+}, {[FeF6]^3-}, {[Fe(CN)6]^3-}, {[Cu(NH3)4]^2+}, {[Zn(NH3)4]^2+}. | n first
: d^2: **2.83**. d^5 high spin: **5.92**. d^5 low spin, n = 1: **1.73**. d^9: **1.73**. d^{10}: **0**.

? {K4[Mn(NCS)6]} has μ = 6.0, {K4[Mn(CN)6]} 1.8 μ_B. Give both configurations. | same metal, two ligands
: {Mn^2+} d^5. 6.0 means five unpaired electrons: **t_{2g}^3 e_g^2** (NCS is weak). 1.8 means one: **t_{2g}^5** ({CN-} is strong).

? A square-planar and a tetrahedral form of {[NiBr2(PR3)2]} are in equilibrium in solution. The average moment is 2.0 μ_B. The tetrahedral form alone has 3.2. What fraction is tetrahedral? (Average μ^2, not μ.) | a mixture
: μ^2 = x × 3.2^2 + (1 − x) × 0. x = 4.0/10.2 = **0.39**, about 39%.

? {[Cr(OH2)6]^2+} has μ = 4.8, but the acetate {[Cr2(O2CCH3)4(OH2)2]} is diamagnetic, although it also contains {Cr^2+}. Suggest why. | look ahead
: High-spin d^4 has four unpaired electrons. In the acetate two {Cr^2+} ions stand side by side, 236 pm apart, and share all eight electrons in a **quadruple bond** (Unit 12). All electrons are paired.
