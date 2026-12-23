# Separable equations | Lecture 2 · 可分离方程

## The plan of this lecture | 2.0
- **Question:** Which first-order equations can be solved by separating, and where are the traps?

1. warm-up: check that \(\frac2{1-x^2}\) solves \(y'=xy^2\)
2. the method in five steps
3. \(y'=xy^2\): all solutions
4. logistic equation: partial fractions
5. what the model means; harvesting
6. initial value problem: choosing the sign
7. harvesting, solved

### 讲解: 这一讲的思路
上一讲用分离变量解了 \(y'=y\)。这一讲把它变成一个通用的方法：只要右边能写成“只含 \(x\) 的部分”乘“只含 \(y\) 的部分”，就能分离。

例题按难度排：先是积分直接的 \(y'=xy^2\)；然后是需要部分分式的逻辑斯谛方程；再是初值问题，要用初值决定正负号；最后把带捕捞的种群模型完整解出来。

## Partial fractions: cover-up | tool T1
- **Goal:** integrate \(\frac1{(\text{linear})(\text{linear})}\), the hard step of many separable equations
- **Rule:** coefficient of \(\frac1{y-r}\): **cover** \((y-r)\), set \(y=r\) in what is left

\[\frac1{y(4-y)}=\frac{A}{y}+\frac{B}{4-y}\]

① \(A\): cover \(y\), set \(y=0\): \(A=\frac1{4-0}=\frac14\)

② \(B\): cover \((4-y)\), set \(y=4\): \(B=\frac14\)

**So:** \(\displaystyle \frac1{y(4-y)}=\frac14\Big(\frac1y+\frac1{4-y}\Big)\)

**Check:** \(y=2\): \(\frac14=\frac14\big(\frac12+\frac12\big)\)

**Careful:** \(\int\frac{dy}{4-y}=-\ln|4-y|\) (chain rule: \(\frac{d}{dy}(4-y)=-1\))

Used in [2.4](#s2-c7), [2.7](#s2-c10)

### 讲解: 遮盖法
分离变量以后，左边经常是 \(\frac1{(\cdots)(\cdots)}\) 这种形式，直接积不出来，要先拆成两个简单分式，每个都能积成对数。

**遮盖法为什么对：**等式两边同乘 \(y\)，得到 \(\frac1{4-y}=A+\frac{By}{4-y}\)，再令 \(y=0\)，含 \(B\) 的项消失，剩下 \(A=\frac14\)。“遮住再代入”就是这一步的简写。

拆完代一个值检验，十秒钟。最后一行的负号是这类题最常见的错误：\(\frac1{4-y}\) 的积分是 \(-\ln|4-y|\)，因为对 \(4-y\) 求导会多出一个 \(-1\)。

## Logs, absolute values and constants | tool T2
- **Typical:** last line of a separable problem: \(\ln|y|=F(x)+C\)

① exponentiate: \(|y|=e^{C}e^{F(x)}\)

② drop the bars: \(y=\pm e^Ce^{F(x)}=Ae^{F(x)}\), \(A\ne0\) (because \(\pm e^C\) is any nonzero number)

③ \(A=0\) often gives back the constant solution lost by dividing ⇒ check it

!copy **Relabel:** \(C,\ 2C,\ -C,\ 4C,\ \pm e^C\) are all just “some constant”: give each a new name.

**Careful:** \(\ln y\) instead of \(\ln|y|\) keeps only \(y\gt0\) and loses the negative solutions.

Used in [1.6](#s1-c8), [2.3](#s2-c6), [2.4](#s2-c7), [3.2](#s3-c3)

### 讲解: 去绝对值，换常数
可分离方程的最后几步几乎一模一样：取指数，去绝对值，整理常数。

去绝对值时，\(|y|=e^Ce^{F}\) 说明 \(y\) 等于 \(e^Ce^{F}\) 或者 \(-e^Ce^{F}\)，合起来写成 \(Ae^{F}\)，\(A\) 可以是任何非零数。然后检查 \(A=0\)：它对应的常数解在分离变量时被除掉了，往往正好能并进来。

“重新命名常数”是讲义里每道题都在做的事。\(2C\) 仍然是任意常数，所以直接再叫它 \(C\)。这样写完全可以，但要让读的人看得出你在重命名，比如写“relabel \(4C\) as \(C\)”。

## Warm-up: checking a solution | 2.1
- **Claim:** \(\displaystyle y=\frac2{1-x^2}\) solves \(y'=xy^2\)

① left side (chain rule on \(2(1-x^2)^{-1}\))

\[y'=\frac{4x}{(1-x^2)^2}\]

② right side

\[xy^2=x\cdot\frac4{(1-x^2)^2}=\frac{4x}{(1-x^2)^2}\]

**So:** equal ⇒ it is a solution ✓

Next: [2.3](#s2-c6) finds all solutions of this equation

### 讲解: 两边分别算，再比较
验证就是分别算两边再比较。左边对 \(2(1-x^2)^{-1}\) 用链式法则：\(-1\) 次方带下来是 \(-2(1-x^2)^{-2}\)，再乘内层导数 \(-2x\)，得到 \(\frac{4x}{(1-x^2)^2}\)。

这只说明它是**一个**解。下面用分离变量找出全部的解，会看到它是一族解中 \(C=1\) 的那一个。

## The method | 2.2
- **Separable:** \(y'=g(x)\,h(y)\): (function of \(x\)) × (function of \(y\))

**Separation of variables**

1. \(\displaystyle \frac{dy}{h(y)}=g(x)\,dx\) (needs \(h(y)\ne0\))
2. integrate both sides; one constant \(C\)
3. solve for \(y\) ([T2](#s2-c3))
4. **add back** the constants \(y=c\) with \(h(c)=0\)
5. initial value ⇒ the constant

- **Why ④:** step ① divided by \(h(y)\), so those solutions were never seen

**Check:** separable: \(y'=xy^2\), \(y'=4y-y^2\) (\(g=1\)), \(y'=e^{x-y}=e^x\cdot e^{-y}\)

**Careful:** \(y'=x+y\) is not separable (a sum, not a product) ⇒ [L3](#s3-c4).

### 讲解: 关键是右边能写成乘积
判断可分离的关键是右边能不能拆成**乘积**。\(4y-y^2\) 可以看成 \(1\cdot(4y-y^2)\)，所以也可分离；\(e^{x-y}\) 利用指数法则写成 \(e^x e^{-y}\)；但 \(x+y\) 是和，拆不开。

五步里最容易漏的是第 ④ 步。第 ① 步除以 \(h(y)\) 时默认了 \(h(y)\ne0\)，而 \(h(c)=0\) 的常数 \(y=c\) 本身就是解（代进去两边都是 0），这些解分离变量是“看不见”的，必须最后加回来。有时它能并进通解（取某个常数值），有时不能，要分别说明。

## Example 1: \(y'=xy^2\) | 2.3 ★ · lecture notes
- **Plan:** separate; \(h(y)=y^2\) vanishes at \(y=0\) ⇒ check \(y=0\) at the end

① \(\displaystyle \frac{dy}{y^2}=x\,dx\) (because \(y\ne0\))

② integrate: \(\displaystyle -\frac1y=\frac{x^2}2+C\)

③ solve, then clear the fraction

\[y=-\frac1{\frac{x^2}2+C}=\frac2{-2C-x^2}\]

(relabel \(-2C\) as \(C\))

④ \(y=0\): \(0=x\cdot0\) ✓, and no \(C\) gives 0 ⇒ list it separately

!copy **All solutions:** \(y=\frac2{C-x^2}\quad\text{and}\quad y=0\)

**Check:** \(C=1\) is the warm-up function

### 讲解: 小心负号，别丢掉 y = 0
分离后左边是 \(y^{-2}\)，积分得 \(-y^{-1}\)，注意负号。解出 \(y\) 后分子分母同乘 2，让式子干净一点，再把 \(-2C\) 重新叫作 \(C\)。

第 ④ 步：\(y=0\) 是解，但 \(\frac2{C-x^2}\) 不可能恒等于 0（分子是 2），所以它不在这一族里，答案里必须单独写出来。这一点和 \(y'=y\) 不同，那里 \(y=0\) 正好对应 \(c=0\)。

## Example 2: logistic \(y'=4y-y^2\) | 2.4 ★★ · lecture notes
- **Plan:** separate; partial fractions ([T1](#s2-c2)); solve for \(y\); constants \(y=0,4\) at the end

① \(\displaystyle \frac{dy}{y(4-y)}=dx\) (because \(y\ne0,4\))

② split, then integrate

\[\frac14\Big(\frac1y+\frac1{4-y}\Big)dy=dx\] \[\tfrac14\big(\ln|y|-\ln|4-y|\big)=x+C\]

③ combine the logs, relabel \(4C\) as \(C\), exponentiate

\[\begin{aligned}\ln\Big|\frac{y}{4-y}\Big|&=4x+C\\\frac{y}{4-y}&=Ae^{4x}\end{aligned}\]

④ solve for \(y\)

\[\begin{aligned}y&=(4-y)Ae^{4x}\\y\,(1+Ae^{4x})&=4Ae^{4x}\end{aligned}\]

!copy **All solutions:** \[y=\frac{4Ae^{4x}}{1+Ae^{4x}}\ \ (\text{any }A),\quad y=4\]

- **Why:** \(A=0\) gives \(y=0\), so it joins the family; \(y=4\) does not

**Check:** \(A\gt0\): divide by \(Ae^{4x}\): \(y=\frac4{1+e^{-4x}/A}\to4\), as [1.4](#s1-c6) predicted

### 讲解: 最典型的可分离方程
这是最典型的可分离方程，四个技巧都用上了：部分分式、对数合并、取指数、解出 \(y\)。

② 积分 \(\frac1{4-y}\) 得 \(-\ln|4-y|\)，负号来自链式法则，这是本题最容易错的地方。③ 两个对数相减合成 \(\ln|\frac{y}{4-y}|\)，两边乘 4，把 \(4C\) 再叫作 \(C\)，取指数后 \(\pm e^C\) 记作 \(A\)。

④ 是解 \(y\) 的代数：把含 \(y\) 的项移到一边，提出 \(y\)。

常数解：\(y=0\) 对应 \(A=0\)，可以并进通解；\(y=4\) 在这个式子里取不到（相当于 \(A\to\infty\)），要单独写。最后用极限检查，和 [1.4](#s1-c6) 用符号表得出的结论一致。

## The model, and harvesting | 2.5
- \(4y\): births ∝ population ⇒ growth
- \(-y^2\): crowding; it grows faster than \(y\) ⇒ caps the population

① remove 3 fish per unit time:

\[y'=4y-y^2-3=(y-1)(3-y)\]

② signs: \(y\lt1\): − ↓ · \(1\lt y\lt3\): + ↑ · \(y\gt3\): − ↓

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="250" viewBox="0 0 360 250" role="img" aria-label="Solutions of y&#x27; = (y-1)(3-y): those that start above 1 tend to 3, those that start below 1 die out" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip23-harvest0"><rect x="46" y="12" width="302" height="181"/></clipPath></defs><path d="M46 12L46 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">−1</text><path d="M132.3 12L132.3 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="132.3" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M218.6 12L218.6 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="218.6" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M304.9 12L304.9 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="304.9" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M46 176.5L348 176.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="180.5" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 143.6L348 143.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="147.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 110.7L348 110.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="114.7" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 77.8L348 77.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="81.8" fill="var(--muted)" font-size="12.5" text-anchor="end">3</text><path d="M46 44.9L348 44.9" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="48.9" fill="var(--muted)" font-size="12.5" text-anchor="end">4</text><path d="M46 12L348 12" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="16" fill="var(--muted)" font-size="12.5" text-anchor="end">5</text><path d="M46 176.5L348 176.5M132.3 12L132.3 193" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="181" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip23-harvest0)"><path d="M54.6 174.9L62.5 185.2M52.3 152.4L64.8 156M52.3 130.1L64.9 126.7M52.5 104.7L64.7 100.3M52.1 76.5L65.1 76.8M53.7 46.5L63.5 55.1M55.9 19L61.3 30.9M79.8 174.9L87.7 185.2M77.5 152.4L90 156M77.5 130.1L90 126.7M77.6 104.7L89.9 100.3M77.3 76.5L90.2 76.8M78.9 46.5L88.6 55.1M81.1 19L86.4 30.9M105 174.9L112.9 185.2M102.7 152.4L115.2 156M102.6 130.1L115.2 126.7M102.8 104.7L115 100.3M102.4 76.5L115.4 76.8M104 46.5L113.8 55.1M106.2 19L111.6 30.9M130.1 174.9L138 185.2M127.8 152.4L140.3 156M127.8 130.1L140.4 126.7M128 104.7L140.2 100.3M127.6 76.5L140.6 76.8M129.2 46.5L139 55.1M131.4 19L136.8 30.9M155.3 174.9L163.2 185.2M153 152.4L165.5 156M153 130.1L165.5 126.7M153.1 104.7L165.4 100.3M152.8 76.5L165.7 76.8M154.4 46.5L164.1 55.1M156.6 19L161.9 30.9M180.5 174.9L188.4 185.2M178.2 152.4L190.7 156M178.1 130.1L190.7 126.7M178.3 104.7L190.5 100.3M177.9 76.5L190.9 76.8M179.5 46.5L189.3 55.1M181.7 19L187.1 30.9M205.6 174.9L213.5 185.2M203.3 152.4L215.8 156M203.3 130.1L215.9 126.7M203.5 104.7L215.7 100.3M203.1 76.5L216.1 76.8M204.7 46.5L214.5 55.1M206.9 19L212.3 30.9M230.8 174.9L238.7 185.2M228.5 152.4L241 156M228.5 130.1L241 126.7M228.6 104.7L240.9 100.3M228.3 76.5L241.2 76.8M229.9 46.5L239.6 55.1M232.1 19L237.4 30.9M256 174.9L263.9 185.2M253.7 152.4L266.2 156M253.6 130.1L266.2 126.7M253.8 104.7L266 100.3M253.4 76.5L266.4 76.8M255 46.5L264.8 55.1M257.2 19L262.6 30.9M281.1 174.9L289 185.2M278.8 152.4L291.3 156M278.8 130.1L291.4 126.7M279 104.7L291.2 100.3M278.6 76.5L291.6 76.8M280.2 46.5L290 55.1M282.4 19L287.8 30.9M306.3 174.9L314.2 185.2M304 152.4L316.5 156M304 130.1L316.5 126.7M304.1 104.7L316.4 100.3M303.8 76.5L316.7 76.8M305.4 46.5L315.1 55.1M307.6 19L312.9 30.9M331.5 174.9L339.4 185.2M329.2 152.4L341.7 156M329.1 130.1L341.7 126.7M329.3 104.7L341.5 100.3M328.9 76.5L341.9 76.8M330.5 46.5L340.3 55.1M332.7 19L338.1 30.9" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M46 143.6L348 143.6" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)" fill="none"/><path d="M46 77.8L348 77.8" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)" fill="none"/><path d="M45.7 145.9L64.2 147.1L83.2 149.2L97.1 151.6L107.7 154.2L113.8 156.1L118.6 157.9L127.9 162.3L131.7 164.6L136.5 168L140.5 171.4L144.2 175L148 179.5L151.4 184.3L154.4 189.3L157.3 194.8L161.1 203.9L164.5 214.2L166.3 220.8L168.5 230.2L172.4 251.4L174.4 266.1L176.4 284.5M45.7 144.3L77.3 144.9L102.9 146L114.8 146.8L125.8 147.8L133.7 148.7L142.6 150L151.8 151.7L158.7 153.3L165.3 155.2L172.6 157.8L176.8 159.6L182.6 162.6L187.5 165.6L190.9 168.1L195.1 171.7L199.1 175.8L202.8 180.2L206.2 185.1L209.6 191L212 195.9L214.8 202.6L217.7 210.7L219.3 216L221.5 224.5L224.9 241.1L228.1 262.3L230.5 283.7M45.7 142.9L80.9 142.1L99.1 141.3L113.6 140.4L128.9 139.1L141.3 137.7L154.6 135.8L166.9 133.6L177.6 131.3L189.1 128.4L205.2 123.6L224.7 116.8L261.7 102.8L276 97.9L289.9 93.7L304.4 90L318.9 87L334.4 84.5L348.3 82.8M45.7 135.8L57 133.9L67.5 131.7L77.3 129.3L86.4 126.8L97.1 123.5L112.8 118.1L151.4 103.5L169.5 97.3L178.4 94.6L187.9 92L199.1 89.3L208.4 87.4L221.9 85.1L235.4 83.3L250.1 81.8L264.6 80.7L283.3 79.7L303.2 79L332.4 78.4L348.3 78.3M45.7 107.6L62.2 101.5L74.1 97.5L86.4 93.8L96.6 91.1L111.5 87.8L126.4 85.2L139.7 83.4L153 82L168.3 80.8L182 80L198.7 79.3L220.7 78.7L281.1 78L348.3 77.9M89.2 -78.6L90.6 -62.8L92.4 -46.1L94.4 -31.1L96 -21.1L98.7 -7.7L101.1 2.3L102.7 8L105.3 16L108.3 23.6L111.7 30.7L115.6 37.2L118.4 41.2L122 45.6L126 49.7L129.9 53L133.1 55.4L137.1 58L141.9 60.6L148 63.4L153 65.3L160.5 67.6L169.1 69.7L178.2 71.4L187.2 72.7L199.9 74.1L224.7 75.8L256.7 76.9L298.2 77.5L348.3 77.7M113.8 -80.1L116.6 -50.6L118.4 -36.2L120.2 -24.2L122.4 -12.1L124 -4.7L126.4 4.8L128.5 11.5L131.1 18.9L133.9 25.6L137.5 32.7L141.3 38.8L146.2 45L150.4 49.4L154.4 52.9L158.7 56L163.7 59.1L170.3 62.4L176.6 64.9L181.4 66.5L190.7 69L198.3 70.6L215 73.1L235.8 75L263.8 76.4L304.2 77.3L348.3 77.6" fill="none" stroke="var(--move)" stroke-width="1.7" stroke-linejoin="round"/><text x="341.1" y="70.6" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" font-size="13" paint-order="stroke" text-anchor="end">3 attracts</text><text x="341.1" y="136.4" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" font-size="13" paint-order="stroke" text-anchor="end">1 repels</text></g><text x="343" y="186" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><path d="M6 238H30" fill="none" style="stroke:var(--arrow)" stroke-width="2" stroke-dasharray="6 4"/><text x="37" y="242" fill="var(--ink)" font-size="13">equilibrium</text><path d="M156 238H180" fill="none" stroke="var(--move)" stroke-width="1.7"/><text x="187" y="242" fill="var(--ink)" font-size="13">solutions</text></svg>
!cap Above the threshold 1 the population recovers to 3. Below it, it dies out.

**So:** \(y=3\) attracts: **carrying capacity** · \(y=1\) repels: a threshold

\(y(0)\lt1\) ⇒ dies out · \(y(0)\gt1\) ⇒ \(y\to3\)

**Careful:** the notes (p. 10) say “larger than 4” and “between 1 and 4”: both should be 3.

### 讲解: 出生、竞争和捕捞
逻辑斯谛方程为什么能描述种群：\(4y\) 表示出生数和种群大小成正比；只有这一项的话种群会无限增长。\(-y^2\) 表示环境的限制，种群越大这一项的作用越强，而且比 \(y\) 增长得快，最后把种群压在某个上限。

加上捕捞 \(-3\) 以后，平衡点变成 1 和 3。图上看得很清楚：3 是吸引的，叫环境容纳量（carrying capacity）；1 是排斥的，是一个“门槛”：初始数量低于 1，捕捞比繁殖快，种群灭绝；高于 1，最终都趋于 3。

**注意：**讲义第 10 页写“initial size larger than 4 will decrease”和“between 1 and 4 … increasing”，这里的 4 都应该是 3：平衡点是 1 和 3，不是 4。

## Example 3: \(2xyy'=1+y^2\), \(y(2)=3\) | 2.6 ★★ · lecture notes
- **Plan:** separate; general solution; the initial point fixes the sign and the \(|x|\)

① divide by \(x(1+y^2)\) (because \(1+y^2\gt0\): no constant solutions lost)

\[\frac{2y}{1+y^2}\,dy=\frac{dx}x\]

② integrate (because \(u=1+y^2\), \(du=2y\,dy\))

\[\ln(1+y^2)=\ln|x|+C\]

③ exponentiate: \(1+y^2=A|x|\), \(A=e^C\gt0\) ⇒ \(y=\pm\sqrt{A|x|-1}\)

④ \(y(2)=3\gt0\) ⇒ take \(+\); near \(x=2\), \(|x|=x\)

⑤ \(3=\sqrt{2A-1}\) ⇒ \(9=2A-1\) ⇒ \(A=5\)

!copy **Solution:** \(y=\sqrt{5x-1}\)

**Check:** \(y(2)=3\); \(y'=\frac{5}{2\sqrt{5x-1}}\) ⇒ \(2xyy'=5x=1+y^2\)

### 讲解: 用初值选定正负号
初值问题和求通解只差最后一步，但这一步有讲究。

② 左边用换元 \(u=1+y^2\)。因为 \(1+y^2\) 永远是正的，对数里不用绝对值；右边是 \(\ln|x|\)，绝对值要留着。

③ 开方得到 \(\pm\)。这时不能随便选：初值 \(y(2)=3\) 是正数，所以取正号；初值点 \(x=2\gt0\)，所以在它附近 \(|x|=x\)。正负号和绝对值都由**初值点**决定。

最后求导代回原方程检查，两分钟，值得做。

## Example 4: harvesting, \(y'=(y-1)(3-y)\), \(y(0)=2\) | 2.7 ★★★
- **Plan:** as in [2.4](#s2-c7): separate, partial fractions, then the initial value

① cover-up: at \(y=1\): \(\frac1{3-1}=\frac12\); at \(y=3\): \(\frac1{3-1}=\frac12\)

\[\begin{aligned}&\frac1{(y-1)(3-y)}\\&\quad=\frac12\Big(\frac1{y-1}+\frac1{3-y}\Big)\end{aligned}\]

② integrate, relabel \(2C\) as \(C\)

\[\ln\Big|\frac{y-1}{3-y}\Big|=2x+C\]

③ \(\displaystyle \frac{y-1}{3-y}=Ae^{2x}\); \(y(0)=2\): \(\frac11=A\) ⇒ \(A=1\)

④ \(y-1=(3-y)e^{2x}\) ⇒ \(y(1+e^{2x})=1+3e^{2x}\)

!copy **Solution:** \(y=\frac{1+3e^{2x}}{1+e^{2x}}\)

**Check:** \(y(0)=\frac42=2\); \(x\to\infty\): \(y\to3\); \(x\to-\infty\): \(y\to1\), between the equilibria, as in [2.5](#s2-c8)

### 讲解: 又是一次部分分式
讲义说这道题留作作业，这里完整做一遍，结构和逻辑斯谛方程一模一样。

① 遮盖法两个系数都是 \(\frac12\)。② 积分时 \(\frac1{3-y}\) 又带来负号，所以得到 \(\ln|y-1|-\ln|3-y|\)，合并成一个对数。③ 这里先代初值求 \(A\) 再解 \(y\)，计算更简单。

结果用两种方式检查：初值对不对；长期行为对不对。初值 2 在 1 和 3 之间，解应该往上走、趋向 3；往回看（\(x\to-\infty\)）应该趋向 1。式子正好如此。

## [copy] In your notebook | 2.8 · the lecture in short
### Separable: y′ = g(x) h(y)
separate → integrate (one \(C\)) → solve → add back \(h(c)=0\) → initial value

### The main points
- partial fractions: cover-up, then check one value
- \(\int\frac{dy}{a-y}=-\ln|a-y|\)
- IVP: the initial point picks the \(\pm\) and removes \(|x|\)
- check: differentiate the answer, and compare the long run with the equilibria

### Careful
a constant solution may or may not fit the formula: say which.

## Before you go on | what you should be able to do
- 判断一个一阶方程是否可分离，并写出 \(g(x)\)、\(h(y)\)。
- 完整解出 \(y'=xy^2\)，并说明 \(y=0\) 为什么要单独列出。
- 不看笔记解出逻辑斯谛方程，包括部分分式和解出 \(y\) 的代数。
- 做初值问题时根据初值选正负号、去绝对值。
- 解释捕捞模型里的两个平衡点各代表什么。

## [practice] Check yourself | try first, then open the answer
? Solve \(y'=2xy^2\), \(y(0)=1\). | ★
: \(\frac{dy}{y^2}=2x\,dx\) ⇒ \(-\frac1y=x^2+C\).

\(y(0)=1\): \(-1=C\). So \(-\frac1y=x^2-1\):

\[y=\frac1{1-x^2}\]

(\(y=0\) is also a solution of the equation, but not of this initial value problem.)

**思路** 初值问题可以在解出 \(y\) 之前就代初值求 \(C\)，计算更简单。

? Solve \(\displaystyle y'=\frac xy\), \(y(0)=-2\). | ★★
: \(y\,dy=x\,dx\) ⇒ \(\frac{y^2}2=\frac{x^2}2+C\) ⇒ \(y^2=x^2+C\).

\(y(0)=-2\): \(C=4\). The initial value is negative, so take the negative root:

\[y=-\sqrt{x^2+4}\]

**思路** 开方时由初值的符号决定取负根，和 [2.6](#s2-c9) 一样。

? Solve \(y'=e^{x-y}\), \(y(0)=\ln2\). | ★★
: \(e^{x-y}=e^x\,e^{-y}\), so \(e^y\,dy=e^x\,dx\) ⇒ \(e^y=e^x+C\).

\(y(0)=\ln2\): \(2=1+C\) ⇒ \(C=1\).

\[y=\ln(e^x+1)\]

**思路** 先用指数法则把 \(e^{x-y}\) 写成乘积，才看得出可分离。

? Solve \(y'=xy^2\), \(y(0)=1\). Where does the solution exist? | ★★
: \(y\equiv0\) is a constant solution. Otherwise \(-\frac1y=\frac{x^2}2+C\); \(y(0)=1\) gives \(C=-1\):

\[y=\frac2{2-x^2},\qquad|x|\lt\sqrt2\]

**思路** 解在 \(x=\pm\sqrt2\) 处趋于无穷，所以只在 \((-\sqrt2,\sqrt2)\) 上存在。
