# First-order linear equations | Lecture 3 · 一阶线性方程

## The plan of this lecture | 3.0
- **Question:** How do we model a mixing tank, and what do we do when the equation is not separable?

1. warm-up: the tank equation, rate in − rate out
2. solve it; what happens in the long run
3. changing volume ⇒ not separable; standard form
4. the integrating factor: where it comes from
5. examples, easy → hard
6. which method?

### 讲解: 这一讲的思路
这一讲从一个应用题开始：混合问题。体积不变时得到的方程可以分离；体积一变，方程就不可分离了，需要新方法。新方法是积分因子：乘上一个合适的函数，让左边变成一个乘积的导数，然后直接积分。

积分因子适用于所有一阶线性方程，所以这一讲之后，一阶方程的两大类（可分离、线性）都能解了。

## Warm-up: setting up a mixing problem | 3.1
- **Given:** tank with 2 L; sugar water (3 g per 4 L) flows in at 4 L/min; the mixture drains at 4 L/min; 5 g at the start
- **Unknown:** \(y(t)\) = grams of sugar in the tank

!copy **Mixing:** \(y'=(\text{rate in})-(\text{rate out})\)

① rate in \(=(4\ \tfrac{\text L}{\text{min}})(\tfrac34\ \tfrac{\text g}{\text L})=3\) g/min

② volume stays 2 L (4 L in, 4 L out each minute)

③ tank concentration \(=\frac{y}2\) g/L ⇒ rate out \(=4\cdot\frac y2=2y\) g/min

**So:** \(y'=3-2y\), \(y(0)=5\)

**Careful:** the outflow carries the **tank's** concentration \(y/V\), not the inflow's.

### 讲解: 流入减流出
混合问题的方程只有一个原则：**变化率 = 流入速率 − 流出速率**，单位都是“克每分钟”。

流入：流量 × 流入液体的浓度，两个都是已知数。流出：流量 × 罐里的浓度，而罐里的浓度是 \(\frac{y}{V}\)，随时间变化，这正是方程里出现 \(y\) 的原因。

写解答时先定义 \(y(t)\) 和单位，再分别写出流入、体积、浓度、流出，最后合成方程。每一行都是步骤分。

## Solving the tank | 3.2 ★
① separate (because \(y\ne\frac32\); that equilibrium does not satisfy \(y(0)=5\))

\[\frac{dy}{3-2y}=dt\] \[-\tfrac12\ln|3-2y|=t+C\]

② \(|3-2y|=e^{-2t}e^{C}\) ⇒ \(3-2y=Ae^{-2t}\)

③ \(y=\frac12(3-Ae^{-2t})\); \(y(0)=5\): \(5=\frac12(3-A)\) ⇒ \(A=-7\)

!copy **Solution:** \(y=\tfrac12\big(3+7e^{-2t}\big)\)

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="247" viewBox="0 0 360 247" role="img" aria-label="Sugar in the tank against time: it starts at 5 grams and falls toward 3/2" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip24-mixing0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">3</text><path d="M46 190L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="194" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 145.5L348 145.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="149.5" fill="var(--muted)" font-size="12.5" text-anchor="end">1.5</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">3</text><path d="M46 56.5L348 56.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="60.5" fill="var(--muted)" font-size="12.5" text-anchor="end">4.5</text><path d="M46 12L348 12" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="16" fill="var(--muted)" font-size="12.5" text-anchor="end">6</text><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip24-mixing0)"><path d="M53.1 180.8L64.1 173.8M52.1 152.7L65 151M52.5 124.1L64.7 128.7M53.7 96.7L63.5 105.3M54.8 70.3L62.4 80.8M55.5 44.4L61.6 55.9M56.1 18.7L61.1 30.7M78.3 180.8L89.2 173.8M77.3 152.7L90.2 151M77.7 124.1L89.8 128.7M78.9 96.7L88.6 105.3M80 70.3L87.5 80.8M80.7 44.4L86.8 55.9M81.2 18.7L86.3 30.7M103.4 180.8L114.4 173.8M102.5 152.7L115.4 151M102.8 124.1L115 128.7M104 96.7L113.8 105.3M105.1 70.3L112.7 80.8M105.9 44.4L112 55.9M106.4 18.7L111.4 30.7M128.6 180.8L139.6 173.8M127.6 152.7L140.5 151M128 124.1L140.2 128.7M129.2 96.7L139 105.3M130.3 70.3L137.9 80.8M131 44.4L137.1 55.9M131.6 18.7L136.6 30.7M153.8 180.8L164.7 173.8M152.8 152.7L165.7 151M153.2 124.1L165.3 128.7M154.4 96.7L164.1 105.3M155.5 70.3L163 80.8M156.2 44.4L162.3 55.9M156.7 18.7L161.8 30.7M178.9 180.8L189.9 173.8M178 152.7L190.9 151M178.3 124.1L190.5 128.7M179.5 96.7L189.3 105.3M180.6 70.3L188.2 80.8M181.4 44.4L187.5 55.9M181.9 18.7L186.9 30.7M204.1 180.8L215.1 173.8M203.1 152.7L216 151M203.5 124.1L215.7 128.7M204.7 96.7L214.5 105.3M205.8 70.3L213.4 80.8M206.5 44.4L212.6 55.9M207.1 18.7L212.1 30.7M229.3 180.8L240.2 173.8M228.3 152.7L241.2 151M228.7 124.1L240.8 128.7M229.9 96.7L239.6 105.3M231 70.3L238.5 80.8M231.7 44.4L237.8 55.9M232.2 18.7L237.3 30.7M254.4 180.8L265.4 173.8M253.5 152.7L266.4 151M253.8 124.1L266 128.7M255 96.7L264.8 105.3M256.1 70.3L263.7 80.8M256.9 44.4L263 55.9M257.4 18.7L262.4 30.7M279.6 180.8L290.6 173.8M278.6 152.7L291.5 151M279 124.1L291.2 128.7M280.2 96.7L290 105.3M281.3 70.3L288.9 80.8M282 44.4L288.1 55.9M282.6 18.7L287.6 30.7M304.8 180.8L315.7 173.8M303.8 152.7L316.7 151M304.2 124.1L316.3 128.7M305.4 96.7L315.1 105.3M306.5 70.3L314 80.8M307.2 44.4L313.3 55.9M307.7 18.7L312.8 30.7M329.9 180.8L340.9 173.8M329 152.7L341.9 151M329.3 124.1L341.5 128.7M330.5 96.7L340.3 105.3M331.6 70.3L339.2 80.8M332.4 44.4L338.5 55.9M332.9 18.7L337.9 30.7" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M46 145.5L348 145.5" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)" fill="none"/><path d="M45.6 181.4L53 176.4L62.3 171.2L72 166.7L83.6 162.3L96.1 158.6L108.2 155.8L122.1 153.3L134.4 151.6L148.5 150.1L165 148.8L187.3 147.6L207.3 146.9L234 146.3L266.1 145.9L348.4 145.6M45.6 160.5L52.8 158.4L64.1 155.8L72.6 154.2L83.4 152.5L93.7 151.2L106.6 149.9L120.9 148.8L138.8 147.8L170.6 146.7L211.9 146L277.3 145.6L348.4 145.5M45.6 100.6L52.8 106.7L58.9 111.1L63.3 114L68.3 117L72.6 119.3L83.4 124.4L93.7 128.3L106.6 132.2L120.9 135.5L136 138.1L151.7 140.1L169.2 141.7L186.1 142.8L208.9 143.8L234.6 144.5L267.3 145L348.4 145.4M45.6 70.7L49 75.7L53.2 81.3L58.7 87.9L64.1 93.8L67.7 97.4L73.4 102.5L78.8 106.9L83.4 110.3L90.5 114.9L95.1 117.6L104.2 122.2L108.2 124L113.6 126.2L124.3 129.9L131.6 132L139.6 134L148.7 135.9L156.7 137.3L173.8 139.7L192.4 141.5L213.7 142.9L237.7 143.9L271.1 144.7L315.8 145.2L348.4 145.3" fill="none" stroke="var(--muted)" stroke-width="1.5" opacity="0.45"/><path d="M46 41.7L49.1 48L55.4 59.4L59.6 66.3L65.4 74.9L68.5 79.2L74.8 87L80.6 93.3L85.8 98.5L92.1 104L98.4 108.9L104.7 113.2L109.4 116.1L116.8 120.1L122 122.6L128.8 125.5L136.7 128.4L145.6 131.2L154 133.4L159.3 134.6L172.9 137.2L189.1 139.5L210.6 141.6L236.8 143.2L264.6 144.2L301.9 144.9L348 145.2" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="41.7" r="4.5" fill="var(--move)"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t (min)</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y (g)</text></g><path d="M6 235H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="239" fill="var(--ink)" font-size="13"><tspan font-style="italic">y</tspan>(0) = 5</text><path d="M126 235H150" fill="none" style="stroke:var(--arrow)" stroke-width="2" stroke-dasharray="6 4"/><text x="157" y="239" fill="var(--ink)" font-size="13">equilibrium <tspan font-style="italic">y</tspan> = 3/2</text></svg>
!cap Whatever the tank starts with, the sugar tends to \(\frac32\) g.

**So:** \(y\to\frac32\) g = inflow concentration × volume \(=\frac34\cdot2\)

**Careful:** the notes (p. 12) write \(\frac12(3+Ae^{-2t})\) at the end; with \(A=-7\) it is \(\frac12(3+7e^{-2t})\).

### 讲解: 只含 y，所以可以分离
\(y'=3-2y\) 右边只含 \(y\)，可以分离。积分 \(\frac1{3-2y}\) 时，内层导数是 \(-2\)，所以前面是 \(-\frac12\)。

长期行为不用解方程也能看出来：\(y'=3-2y\) 的平衡点是 \(\frac32\)，而且是吸引的。物理上也说得通：时间长了，罐里的糖水浓度会和流入的一样，\(\frac34\) g/L，乘以 2 L 就是 \(\frac32\) g。三种方法得出同一个数，这是很好的检查。

这个方程其实也是线性的（\(y'+2y=3\)），用下面的积分因子同样能解，见 [3.9](#s3-c10)。

## When the volume changes | 3.3
- **Given:** now 4 L/min in, 3 L/min out ⇒ the volume grows by 1 L/min

① the concentration \(\frac{y}{V(t)}\) has a varying denominator; the notes take \(V=t\) and get an equation like this one (its 2 belongs to an outflow of 2 L/min; with 3 L/min it would be \(\frac3t\))

\[y'=3-\frac2t\,y\]

② \(3-\frac2ty\) is not (function of \(t\)) × (function of \(y\)) ⇒ **not separable**

!copy **First-order linear, standard form:** \(y'+p(x)\,y=q(x)\)

example: \(y'+\frac2xy=3\): \(p=\frac2x\), \(q=3\)

**Careful:** standard form needs coefficient 1 on \(y'\): divide \(xy'+2y=x^3\) by \(x\) first.

### 讲解: 体积一变，就不可分离了
体积变化时，罐里的浓度是 \(\frac{y}{V(t)}\)，流出速率里同时出现 \(y\) 和 \(t\)，而且是“\(t\) 的函数乘 \(y\)”再和常数**相加**，拆不成乘积，分离变量失效。

但它仍然是线性的：\(y\) 和 \(y'\) 都是一次的。所有一阶线性方程都能写成标准形式 \(y'+p(x)y=q(x)\)，下一张卡片给出通用解法。

化标准形式时先让 \(y'\) 的系数变成 1。比如 \(xy'+2y=x^3\) 要先除以 \(x\)，得到 \(p=\frac2x\)、\(q=x^2\)。不除就套公式是常见错误。

## The integrating factor | 3.4
- **Idea:** multiply by \(I(x)\) so that the left side becomes one derivative \((Iy)'\)

① want \(Iy'+pIy=(Iy)'=I'y+Iy'\) ⇒ need \(I'=pI\)

② that is separable: \(I=e^{\int p\,dx}\) (any one antiderivative will do)

③ multiply the equation by \(I\): \((Iy)'=Iq\)

④ integrate: \(Iy=\int Iq\,dx+C\) (this is where the constant goes)

!copy **Formula:** \[I=e^{\int p\,dx}\] \[y=\frac1I\Big(\int Iq\,dx+C\Big)\]

**Careful:** the \(C\) is divided by \(I\) too: \(y=\frac1I\int Iq\,dx+\frac CI\).

Used in [3.5](#s3-c6)–[3.8](#s3-c9), [9.4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s3-c5)

### 讲解: 凑成乘积法则
积分因子的想法：左边 \(y'+py\) 很像乘积法则的一半。乘积法则说 \((Iy)'=I'y+Iy'\)。如果把方程乘上 \(I\)，左边是 \(Iy'+pIy\)，要它等于 \(I'y+Iy'\)，只需 \(I'=pI\)。

\(I'=pI\) 本身是可分离方程，解是 \(I=e^{\int p\,dx}\)。这里只要**一个** \(I\)，不需要加常数，也不需要绝对值（比如 \(e^{2\ln x}=x^2\) 就够了）。

乘上 \(I\) 后，左边是 \((Iy)'\)，两边直接积分，常数 \(C\) 加在这一步，然后整体除以 \(I\)。推荐每次都按 ①–④ 的顺序写，而不是直接套最后的公式，这样不容易丢掉 \(C\) 或放错位置。

## Example 1: \(y'+\frac2xy=3\) | 3.5 ★ · lecture notes
- **Given:** \(p=\frac2x\), \(q=3\) (take \(x\gt0\))

① \(I=e^{\int\frac2x dx}=e^{2\ln x}=x^2\)

② \((x^2y)'=3x^2\) ⇒ \(x^2y=x^3+C\)

!copy **General solution:** \(y=x+\frac C{x^2}\)

**Check:** \(y'=1-\frac{2C}{x^3}\); \(y'+\frac2xy=1-\frac{2C}{x^3}+2+\frac{2C}{x^3}=3\)

- **Notice:** \(x\) solves the equation; \(\frac C{x^2}\) solves \(y'+\frac2xy=0\) ⇒ [4.2](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s1-c3)

### 讲解: 三步走
标准的三步：找 \(p\)，算 \(I\)，积分再除以 \(I\)。\(e^{2\ln x}=e^{\ln x^2}=x^2\) 这种化简要熟练。

代回检验时，\(\frac{2C}{x^3}\) 两项正好抵消，说明 \(C\) 取什么都行，这是通解应有的样子。

最后一行是下一讲的伏笔：通解分成两块，\(x\) 是原方程的一个解（特解），\(\frac C{x^2}\) 是右边换成 0 的方程的全部解（齐次解）。

## Example 2: \(y'+3x^2y=2e^{-x^3}\) | 3.6 ★★ · lecture notes
① \(I=e^{\int3x^2dx}=e^{x^3}\)

② \((e^{x^3}y)'=e^{x^3}\cdot2e^{-x^3}=2\) (because \(I\) cancels the exponential in \(q\))

③ \(e^{x^3}y=2x+C\)

!copy **General solution:** \(y=e^{-x^3}(2x+C)\)

**So:** particular \(2xe^{-x^3}\) + homogeneous \(Ce^{-x^3}\)

### 讲解: 右边是特意设计好的
这道题的右边乘上积分因子后变成常数 2，积分非常简单。出题人经常这样设计：\(q\) 里含有 \(e^{-\int p}\)，乘上 \(I\) 正好抵消。看到这种结构，就知道方向对了。

## Example 3: \(y'+(\cos t)\,y=\cos t\) | 3.7 ★★ · lecture notes
① \(I=e^{\int\cos t\,dt}=e^{\sin t}\)

② \((e^{\sin t}y)'=e^{\sin t}\cos t\)

③ \(e^{\sin t}y=e^{\sin t}+C\) (because \(u=\sin t\), \(du=\cos t\,dt\))

!copy **General solution:** \(y=1+Ce^{-\sin t}\)

**So:** \(C=0\): \(y=1\) is a constant solution, which was not obvious at the start

**Check:** \(y=1\): \(0+\cos t\cdot1=\cos t\)

### 讲解: 用换元积分
积分 \(e^{\sin t}\cos t\) 用换元 \(u=\sin t\)。结果里 \(C=0\) 给出常数解 \(y=1\)：回头看方程，\(y=1\) 时左边是 \(\cos t\)，正好等于右边。

这个方程也可以写成 \(y'=\cos t\,(1-y)\)，所以它其实也可分离。两种方法得到同一个答案，可以互相检查。

## Example 4: an initial value problem | 3.8 ★★★ · lecture notes
- **Given:** \(\displaystyle y'-\frac1{x^2}\,y=\frac1{x^2}\,e^{-2/x}\), \(y(1)=0\)

① \(p=-\frac1{x^2}\) ⇒ \(I=e^{1/x}\) (because \(\int-x^{-2}\,dx=x^{-1}\))

② \(\displaystyle (e^{1/x}y)'=\frac1{x^2}\,e^{-1/x}\)

③ \(\displaystyle\int\frac{e^{-1/x}}{x^2}\,dx=e^{-1/x}+C\) (because \(\frac{d}{dx}e^{-1/x}=\frac{e^{-1/x}}{x^2}\))

④ \(y=e^{-1/x}\big(e^{-1/x}+C\big)\)

⑤ \(y(1)=0\): \(e^{-1}(e^{-1}+C)=0\) ⇒ \(C=-e^{-1}\)

!copy **Solution:** \(y=e^{-2/x}-e^{-1}e^{-1/x}\)

**Check:** \(y(1)=e^{-2}-e^{-2}=0\)

### 讲解: 看出一个导数
这是讲义第 4 讲的热身题，放在这里是因为它正好是积分因子最难的一类：积分需要看出一个导数。

② 乘上 \(e^{1/x}\) 后右边是 \(\frac1{x^2}e^{1/x}e^{-2/x}=\frac1{x^2}e^{-1/x}\)。③ 这个积分要认出 \(\frac1{x^2}\) 正好是 \(-\frac1x\) 的导数，所以原函数就是 \(e^{-1/x}\)（也可以换元 \(u=-\frac1x\)）。

初值问题的常数一定在除以 \(I\) **之后**、写出完整解之后再求。

## [copy] In your notebook | 3.9 · the lecture in short
### Which method?
Separable :: \(y'=g(x)h(y)\) ⇒ separate (L2)
Linear :: \(y'+p(x)y=q(x)\) ⇒ integrating factor
Both :: \(y'=3-2y\) is both; \(I=e^{2t}\) also works: \((e^{2t}y)'=3e^{2t}\)

### Integrating factor, every time
1. standard form (coefficient 1 on \(y'\))
2. \(I=e^{\int p}\), no constant
3. \((Iy)'=Iq\); integrate, \(+C\)
4. divide by \(I\); then the initial value

### Mixing
\(y'=\) in − out · out = flow × \(\frac{y}{V(t)}\)

## Before you go on | what you should be able to do
- 为混合问题列出方程和初值，包括体积变化的情形。
- 把一阶线性方程化成标准形式，写出 \(p\)、\(q\)。
- 说出积分因子 \(I=e^{\int p}\) 是怎么推出来的。
- 用积分因子解通解和初值问题，常数放对位置。
- 看到一个一阶方程，判断该用分离变量还是积分因子。

## [practice] Check yourself | try first, then open the answer
? Solve \(y'=y+x\). | ★
: Standard form \(y'-y=x\): \(p=-1\), \(I=e^{-x}\).

\[(e^{-x}y)'=xe^{-x}\]

By parts, \(\int xe^{-x}dx=-xe^{-x}-e^{-x}+C\). Divide by \(e^{-x}\):

\[y=-x-1+Ce^x\]

**思路** 右边是和，不可分离；但它是线性的。注意 \(p=-1\)（移项后的系数），积分因子是 \(e^{-x}\)。

? Solve \(xy'+2y=x^3\) for \(x\gt0\). | ★★
: Divide by \(x\): \(y'+\frac2xy=x^2\). \(I=x^2\):

\[(x^2y)'=x^4\ \Longrightarrow\ x^2y=\frac{x^5}5+C\] \[y=\frac{x^3}5+\frac C{x^2}\]

**思路** 先化标准形式，\(q=x^2\) 而不是 \(x^3\)。这是最常见的错误。

? A 100 L tank holds water with 10 g of salt. Brine with 0.5 g/L flows in at 2 L/min; the mixture leaves at 2 L/min. Find the salt \(y(t)\) and its long-run value. | ★★
: Rate in \(=2\cdot0.5=1\) g/min. Volume stays 100 L, so rate out \(=2\cdot\frac y{100}=\frac y{50}\).

\[y'=1-\frac y{50},\qquad y(0)=10\]

Linear (or separable): \(y=50+Ce^{-t/50}\); \(y(0)=10\) ⇒ \(C=-40\).

\[y=50-40e^{-t/50}\ \to\ 50\text{ g}\]

**思路** 流入、体积、浓度、流出四行写清楚。极限 50 g 就是流入浓度 0.5 g/L 乘体积 100 L。

? A tank starts with 10 L of pure water. Brine with 2 g/L enters at 3 L/min; the mixture leaves at 2 L/min. Find the salt \(y(t)\). | ★★★
: \(V(t)=10+t\). Rate in \(=6\); rate out \(=2\cdot\frac{y}{10+t}\):

\[y'+\frac2{10+t}\,y=6,\quad y(0)=0\]

\(I=e^{2\ln(10+t)}=(10+t)^2\):

\[\big((10+t)^2y\big)'=6(10+t)^2\] \[(10+t)^2y=2(10+t)^3+C\]

\(y(0)=0\): \(0=2000+C\) ⇒ \(C=-2000\).

\[y=2(10+t)-\frac{2000}{(10+t)^2}\]

**思路** 体积随时间变化，浓度是 \(\frac{y}{10+t}\)，方程不可分离，用积分因子。这是 [3.3](#s3-c4) 那种情形的完整版本。

? A 100 L tank of water; brine with 3 g/L flows in at 2 L/min, the mixture flows out at 2 L/min. Find the salt \(Q(t)\) if \(Q(0)=0\). | ★★
: \(Q'=6-\frac{2Q}{100}=6-\frac Q{50}\). Linear, \(\mu=e^{t/50}\):

\[Q=300\big(1-e^{-t/50}\big)\to300\text{ g}\]

**思路** 体积不变，流出的浓度是 \(\frac Q{100}\)。极限 300 g 对应浓度 3 g/L，和流入的盐水一样。
