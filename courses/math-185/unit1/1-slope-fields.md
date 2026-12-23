# What a differential equation says | Lecture 1 · 微分方程与斜率场

## The big picture of lectures 1–10 | one idea
- **Idea:** A **linear** equation behaves like \(A\mathbf{x}=\mathbf{b}\): all solutions = one particular solution + all homogeneous solutions ([4.2](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s1-c3)).
- **Guess:** constant coefficients ⇒ try exponentials: \(\frac{d}{dt}e^{\lambda t}=\lambda e^{\lambda t}\), so calculus becomes algebra ([4.4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s1-c5), [7.4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s1-c5)).

**Three kinds of equations**

- **1st order:** \(y'=g(x)h(y)\): separate (L2) · \(y'+p\,y=q\): integrating factor (L3)
- **Systems:** \(\mathbf{x}'=A\mathbf{x}\): eigenvalues → \(e^{\lambda t}\mathbf{v}\) (L4–6); the picture is a phase portrait (L6)
- **2nd order:** \(y''+ay'+by=f\): roots of \(r^2+ar+b\) give \(y_h\) (L7–8); a guess shaped like \(f\) gives \(y_p\) (L9–10)

**The same three cases, over and over**

- **Real:** \(\lambda_1\ne\lambda_2\): \(e^{\lambda_1t}\), \(e^{\lambda_2t}\) ⇒ node or saddle
- **Complex:** \(\alpha\pm i\beta\): \(e^{\alpha t}\cos\beta t\), \(e^{\alpha t}\sin\beta t\) ⇒ center or spiral
- **Repeated:** \(\lambda\) twice: \(e^{\lambda t}\), \(te^{\lambda t}\) ⇒ improper node

### 讲解: 线性，和猜指数函数
第 1–10 讲是整门课的地基，后面每一讲都在用这里的方法：L11 的参数变易法是在求特解；L13–18 解热方程、波动方程，最后都落到常系数 ODE；L23 用拉普拉斯变换解的，正是 L7–10 的方程。所以这一部分的目标很明确：方法熟练，计算准确。

这十讲只有一个贯穿始终的想法：**线性**。线性方程的解和线性代数里 \(A\mathbf{x}=\mathbf{b}\) 的解结构完全一样：一个特解，加上齐次方程的全部解。所以每道题都分两半做：先求齐次解，再找一个特解。

第二个想法是**猜指数函数**。指数函数求导以后还是自己的倍数，代进常系数方程，微分就变成了乘以 \(\lambda\)，方程变成代数方程（特征方程）。代数方程的根只有三种情况：两个不同实根、一对复根、重根。方程组和二阶方程都按这三种情况分类，相图的形状也由它决定。上面最后三行要记住，后面会一再用到。

## The plan of this lecture | 1.0
- **Question:** What is a differential equation, and what do its solutions look like before we can solve it?

1. words: ODE / PDE, order, linear, homogeneous
2. a solution is a function; check one by substituting
3. slope fields: the equation draws the tangents
4. equilibria: constant solutions that attract or repel
5. see it: slope fields and starting values
6. first method: separate variables, \(y'=y\)
7. example: \(y'=y^2-4\)

### 讲解: 这一讲的思路
这一讲先建立语言，再建立直觉。先学给方程分类的几个词，因为解法由类型决定；再学两个不用解方程就能看出解的样子的工具：斜率场和平衡解。最后用分离变量真正把 \(y'=y\) 的**全部**解求出来，下一讲把这个方法推广。

## Vocabulary | 1.1
- **ODE:** unknown function of one variable, \(y(x)\): ordinary derivatives
- **PDE:** unknown function of several variables, \(u(x,t)\): partial derivatives
- **Order:** the highest derivative that appears
- **Linear:** \(y,y',y'',\dots\) appear only to the **first power**: not squared, not inside \(\sin\), not multiplied together. Coefficients may depend on \(x\).
- **Homo­geneous:** (linear eq.) every term contains \(y\); a term with no \(y\) is a forcing term ⇒ inhomogeneous

| Equation | Type |
|---|---|
| \(y'=y\) | 1st order, linear, homogeneous |
| \(y'=y+x\) | 1st order, linear, inhomogeneous |
| \(y'=\sin y\), \((y')^2=y\) | 1st order, nonlinear |
| \(y''=ky\) | 2nd order, linear, homogeneous |
| \(u_t=\alpha\,u_{xx}\) | linear PDE (heat) |

**Check:** \(y''+xy=\sin x\): 2nd order, linear (\(x\) is a coefficient), inhomogeneous (\(\sin x\) has no \(y\))

**Careful:** “linear” is about \(y\), not \(x\): \(x^2y'+e^xy=0\) is linear; \(yy'=x\) is not.

Precise meaning of “linear”: [4.1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s1-c2)

### 讲解: 先分类，再选方法
分类不是为了背名词，而是因为**解法由类型决定**：一阶可分离用分离变量，一阶线性用积分因子，常系数线性用特征方程。看到题先分类，方法就定了。

判断线性时只看未知函数 \(y\) 和它的导数：它们只能以一次方出现，不能平方、不能放进 \(\sin\) 或 \(e^{(\cdot)}\) 里、不能互相相乘。自变量 \(x\) 怎么出现都没关系，\(x^2y'\)、\(e^xy\) 都是线性的。

“齐次”只对线性方程有意义：把所有含 \(y\) 的项移到左边，右边剩下的只含 \(x\) 的部分叫外力项（forcing）。外力项是 0 就是齐次。

课程后半部分几乎只研究线性方程，因为非线性方程一般解不出来。实际应用里常用线性方程去近似非线性方程，L9 的单摆就是例子。

## What a solution is | 1.2
- **Goal:** find **all** functions that make the equation true
- **Check:** substitute the function and compare both sides

① \(x=\sin t\), \(y=\cos t\) solve \(x'=y\), \(y'=-x\):

\(x'=\cos t=y\) ✓ · \(y'=-\sin t=-x\) ✓

② \(y=ce^x\) solves \(y'=y\) for **every** constant \(c\): \(y'=ce^x=y\) ✓

**So:** one equation, a whole family of solutions; an **initial value** picks one

\(y(0)=2\) ⇒ \(2=ce^0\) ⇒ \(c=2\), \(y=2e^x\)

**Careful:** checking that \(ce^x\) works does not show that every solution looks like this. That needs a method: [1.6](#s1-c8).

### 讲解: 解是一个函数，不是一个数
微分方程的解是一个**函数**，不是一个数。“解方程”的意思是找出所有满足方程的函数。

验证一个函数是不是解很机械：求导，代进去，两边相等就是。这一步可以用来检查任何答案（比如 L2 的热身题）。

最后一行要分清两件事：**“\(ce^x\) 是解”**和**“所有解都是 \(ce^x\)”**。第一句验证就能说明；第二句要用方法推出来，[1.6](#s1-c8) 就是在做这件事。初值条件的作用是从一族解里挑出一个，一阶方程需要一个初值，二阶方程需要两个（L8）。

## Slope fields | 1.3
- **Idea:** \(y'=f(x,y)\) gives the **slope** of the solution through every point \((x,y)\)
- **Draw:** at grid points, a short segment with slope \(f(x,y)\)
- **Read:** solution curves follow the segments

① \(y'=y\): slope = height

along \(y=1\): slope 1 · along \(y=2\): slope 2 · along \(y=0\): flat

② through \((0,1)\): the higher it gets, the steeper it climbs

**So:** looks exponential, and it is: \(y=e^x\); through \((0,2)\): \(y=2e^x\)

- **Note:** if \(f\) depends only on \(y\), slopes are equal along every horizontal line

Try it in [1.5](#s1-c7)

### 讲解: 每一点画一小段切线
斜率场的想法很简单：方程告诉我们每一点的导数，也就是解曲线经过那一点时切线的斜率。在网格上每个点画一小段这样斜率的线段，解曲线就是“顺着这些线段走”的曲线。

以 \(y'=y\) 为例，斜率等于纵坐标：越高越陡，在 \(y=0\) 上是水平的。从 \((0,1)\) 出发顺着走，曲线越爬越陡，正是指数函数的样子。没有解方程，就已经知道解大致长什么样。

右边如果不含 \(x\)（这种方程叫自治方程），同一条水平线上的斜率都相同，画起来特别快。下一张卡片的平衡解就是在这类方程上讨论的。

## Equilibria and stability | 1.4
- **Given:** \(y'=f(y)\) (no \(x\) on the right)

!copy **Equilibrium solution:** \(y=c\) constant is a solution \(\Leftrightarrow f(c)=0\)

(constant ⇒ \(y'=0\), so the equation asks \(0=f(c)\))

① \(f\gt0\) ⇒ \(y\) increases; \(f\lt0\) ⇒ \(y\) decreases

② logistic: \(y'=4y-y^2=y(4-y)\); equilibria \(y=0,\ 4\)

| \(y\) | \(\lt0\) | \(0\) | \((0,4)\) | \(4\) | \(\gt4\) |
|---|---|---|---|---|---|
| \(f(y)\) | − | 0 | + | 0 | − |
| \(y\) | ↓ | — | ↑ | — | ↓ |

**So:** \(y=4\) **attracts** (stable); \(y=0\) **repels** (unstable)

\(y(0)\gt0\) ⇒ \(y\to4\) · \(y(0)\lt0\) ⇒ \(y\to-\infty\)

The notes have range slips on p. 5: see [typos](https://sleepycloud-06.github.io/Notes/courses/math-185/reference.html#s5)

### 讲解: 导数为 0 的常数解
平衡解是不随时间变化的解。常数的导数是 0，所以只要解 \(f(c)=0\)。

判断稳定性只看 \(f\) 的**符号**：\(f\gt0\) 的区间里 \(y\) 往上走，\(f\lt0\) 的区间里往下走。把平衡点标在数轴上，每个区间标一个箭头（这叫相线，phase line），就能看出每个平衡点是吸引还是排斥：两边箭头都指向它，就是吸引（稳定）；都背离它，就是排斥（不稳定）。

逻辑斯谛方程：\(0\lt y\lt4\) 时往上走，\(y\gt4\) 时往下走，所以 4 是吸引的；\(y\lt0\) 时往下走，没有更低的平衡点可以停，于是一直减到 \(-\infty\)。

**注意：**讲义第 5 页这里有几处笔误：“\(1\lt y(0)\lt4\)” 和 “\(1\lt y\lt4\)” 应为 \(0\lt y(0)\lt4\)、\(0\lt y\lt4\)；“For \(0\lt y\), \(y'\) is negative” 应为 \(y\lt0\)。按上面的符号表来记。

## See it: slope fields and starting values | 1.5
<svg xmlns="http://www.w3.org/2000/svg" width="360" height="538" viewBox="0 0 360 538" role="img" aria-label="Slope fields of y&#x27; = y and of the logistic equation y&#x27; = 4y - y^2, with solution curves. In the first every solution runs away from 0; in the second the solutions tend to 4 and leave 0" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600"><tspan font-style="italic">y</tspan>′ = <tspan font-style="italic">y</tspan></text><g transform="translate(0 20)"><defs><clipPath id="clip21-sfx0"><rect x="46" y="12" width="302" height="181"/></clipPath></defs><path d="M46 12L46 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2</text><path d="M121.5 12L121.5 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="121.5" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">−1</text><path d="M197 12L197 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M272.5 12L272.5 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="272.5" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M348 12L348 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M46 193L348 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="197" fill="var(--muted)" font-size="12.5" text-anchor="end">−4</text><path d="M46 147.8L348 147.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="151.8" fill="var(--muted)" font-size="12.5" text-anchor="end">−2</text><path d="M46 102.5L348 102.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="106.5" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 57.2L348 57.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="61.2" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 12L348 12" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="16" fill="var(--muted)" font-size="12.5" text-anchor="end">4</text><path d="M46 102.5L348 102.5M197 12L197 193" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="181" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip21-sfx0)"><path d="M54 175.4L63.1 184.7M53.2 150.5L63.9 157.9M52.4 126.3L64.7 130.5M52.1 102.5L65.1 102.5M52.4 78.7L64.7 74.5M53.2 54.5L63.9 47.1M54 29.6L63.1 20.3M79.2 175.4L88.3 184.7M78.4 150.5L89.1 157.9M77.6 126.3L89.9 130.5M77.3 102.5L90.3 102.5M77.6 78.7L89.9 74.5M78.4 54.5L89.1 47.1M79.2 29.6L88.3 20.3M104.4 175.4L113.5 184.7M103.6 150.5L114.3 157.9M102.8 126.3L115.1 130.5M102.4 102.5L115.4 102.5M102.8 78.7L115.1 74.5M103.6 54.5L114.3 47.1M104.4 29.6L113.5 20.3M129.5 175.4L138.6 184.7M128.7 150.5L139.4 157.9M127.9 126.3L140.2 130.5M127.6 102.5L140.6 102.5M127.9 78.7L140.2 74.5M128.7 54.5L139.4 47.1M129.5 29.6L138.6 20.3M154.7 175.4L163.8 184.7M153.9 150.5L164.6 157.9M153.1 126.3L165.4 130.5M152.8 102.5L165.8 102.5M153.1 78.7L165.4 74.5M153.9 54.5L164.6 47.1M154.7 29.6L163.8 20.3M179.9 175.4L189 184.7M179.1 150.5L189.8 157.9M178.3 126.3L190.6 130.5M177.9 102.5L190.9 102.5M178.3 78.7L190.6 74.5M179.1 54.5L189.8 47.1M179.9 29.6L189 20.3M205 175.4L214.1 184.7M204.2 150.5L214.9 157.9M203.4 126.3L215.7 130.5M203.1 102.5L216.1 102.5M203.4 78.7L215.7 74.5M204.2 54.5L214.9 47.1M205 29.6L214.1 20.3M230.2 175.4L239.3 184.7M229.4 150.5L240.1 157.9M228.6 126.3L240.9 130.5M228.3 102.5L241.3 102.5M228.6 78.7L240.9 74.5M229.4 54.5L240.1 47.1M230.2 29.6L239.3 20.3M255.4 175.4L264.5 184.7M254.6 150.5L265.3 157.9M253.8 126.3L266.1 130.5M253.4 102.5L266.4 102.5M253.8 78.7L266.1 74.5M254.6 54.5L265.3 47.1M255.4 29.6L264.5 20.3M280.5 175.4L289.6 184.7M279.7 150.5L290.4 157.9M278.9 126.3L291.2 130.5M278.6 102.5L291.6 102.5M278.9 78.7L291.2 74.5M279.7 54.5L290.4 47.1M280.5 29.6L289.6 20.3M305.7 175.4L314.8 184.7M304.9 150.5L315.6 157.9M304.1 126.3L316.4 130.5M303.8 102.5L316.8 102.5M304.1 78.7L316.4 74.5M304.9 54.5L315.6 47.1M305.7 29.6L314.8 20.3M330.9 175.4L340 184.7M330.1 150.5L340.8 157.9M329.3 126.3L341.6 130.5M328.9 102.5L341.9 102.5M329.3 78.7L341.6 74.5M330.1 54.5L340.8 47.1M330.9 29.6L340 20.3" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M46 102.5L348 102.5" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)" fill="none"/><path d="M45.6 107.1L56.1 107.7L72.8 109L89.3 110.6L103.6 112.3L116.3 114.1L126.5 115.8L136.6 117.7L148.5 120.3L160.6 123.4L170 126.2L179.3 129.3L189.6 133.2L199.2 137.4L209.7 142.6L222.8 150.2L228.4 153.9L236.9 160L244.7 166.3L252.6 173.3L258.6 179.2L267.1 188.3L272.9 195.2L280.6 205.1L290 218.8L295.5 227.5L303.9 242.3L310.4 254.8L313.6 261.4L318.8 272.8L323.4 283.6M45.6 104.3L84.3 105.5L111 106.8L137.2 108.6L161.2 110.9L184.1 113.9L194.6 115.6L205.3 117.6L223 121.6L240.5 126.6L254.2 131.4L269.7 138L283.8 145.3L292.4 150.5L299.5 155.2L305.9 159.9L313.8 166.2L325.5 176.9L330.7 182.2L335.7 187.7L341.8 194.8L348.4 203.3M45.6 101L81.4 100.1L109.4 99L139 97.3L163.4 95.3L175.9 94L189.6 92.3L209.5 89.2L224.8 86.2L241.7 82.1L251.4 79.3L258.2 77.1L265.3 74.6L273.7 71.3L282.2 67.6L292.6 62.4L300.5 58L307.1 53.9L314.4 49L325.9 40.2L332.9 34.1L340.6 26.8L348.4 18.5M45.6 97.9L56.1 97.3L72.8 96L89.3 94.4L103.6 92.7L116.3 90.9L126.5 89.2L136.6 87.3L148.5 84.7L160.6 81.6L170 78.8L179.3 75.7L189.6 71.8L199.2 67.6L209.7 62.4L222.8 54.8L228.4 51.1L236.9 45L244.7 38.7L252.6 31.7L258.6 25.8L267.1 16.7L272.9 9.8L280.6 -0.1L290 -13.8L295.5 -22.5L303.9 -37.3L310.4 -49.8L313.6 -56.4L318.8 -67.8L323.4 -78.6M45.6 95.8L69 93.4L84.7 91.3L95.3 89.6L115.7 85.6L128.3 82.5L136.2 80.3L145.5 77.4L156.3 73.5L165.4 69.8L172.6 66.5L181.7 61.9L190 57.2L196.2 53.3L202.2 49.2L209.9 43.5L220.2 34.9L224.2 31.2L231.6 23.8L236.5 18.6L242.5 11.6L250.2 1.9L253.2 -2.2L265.5 -20.7L270.9 -29.9L275.3 -37.9L280.2 -47.2L284.2 -55.4L290.4 -69L294.6 -78.9" fill="none" stroke="var(--muted)" stroke-width="1.5" opacity="0.45"/><path d="M45.6 99.5L82.2 97.6L99.8 96.3L114.1 95L137.2 92.3L146.9 90.9L164.2 87.9L176.1 85.4L186.7 82.8L195.4 80.4L206.5 76.9L216.1 73.4L224 70.2L229.8 67.6L240.5 62.3L250.2 56.8L254.2 54.3L265.1 46.8L271.7 41.7L280.4 34.3L285.4 29.6L295.3 19.4L299.1 15.1L305.9 6.8L311.8 -0.9L321 -14.4L325.7 -21.8L331.5 -31.8L337.3 -42.6L342.4 -52.6L348.4 -65.6" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="197" cy="79.9" r="4.5" fill="var(--move)"/></g><text x="343" y="186" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><text x="180" y="262" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600"><tspan font-style="italic">y</tspan>′ = 4<tspan font-style="italic">y</tspan> − <tspan font-style="italic">y</tspan>²</text><g transform="translate(0 269)"><defs><clipPath id="clip22-sfx1"><rect x="46" y="12" width="302" height="181"/></clipPath></defs><path d="M46 12L46 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">−1</text><path d="M106.4 12L106.4 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="106.4" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">−0.5</text><path d="M166.8 12L166.8 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="166.8" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M227.2 12L227.2 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="227.2" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.5</text><path d="M287.6 12L287.6 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="287.6" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M348 12L348 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="211" fill="var(--muted)" font-size="12.5" text-anchor="middle">1.5</text><path d="M46 193L348 193" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="197" fill="var(--muted)" font-size="12.5" text-anchor="end">−2</text><path d="M46 147.8L348 147.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="151.8" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 102.5L348 102.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="106.5" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 57.2L348 57.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="61.2" fill="var(--muted)" font-size="12.5" text-anchor="end">4</text><path d="M46 12L348 12" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="16" fill="var(--muted)" font-size="12.5" text-anchor="end">6</text><path d="M46 147.8L348 147.8M166.8 12L166.8 193" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="181" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip22-sfx1)"><path d="M54.9 174.7L62.3 185.4M52.2 152.8L64.9 155.7M52.8 131.3L64.4 125.4M53.4 106.4L63.8 98.6M52.8 79.6L64.4 73.7M52.2 49.3L64.9 52.2M54.9 19.6L62.3 30.3M80.1 174.7L87.4 185.4M77.4 152.8L90.1 155.7M77.9 131.3L89.6 125.4M78.5 106.4L89 98.6M77.9 79.6L89.6 73.7M77.4 49.3L90.1 52.2M80.1 19.6L87.4 30.3M105.2 174.7L112.6 185.4M102.6 152.8L115.3 155.7M103.1 131.3L114.7 125.4M103.7 106.4L114.1 98.6M103.1 79.6L114.7 73.7M102.6 49.3L115.3 52.2M105.2 19.6L112.6 30.3M130.4 174.7L137.8 185.4M127.7 152.8L140.4 155.7M128.3 131.3L139.9 125.4M128.9 106.4L139.3 98.6M128.3 79.6L139.9 73.7M127.7 49.3L140.4 52.2M130.4 19.6L137.8 30.3M155.6 174.7L162.9 185.4M152.9 152.8L165.6 155.7M153.4 131.3L165.1 125.4M154 106.4L164.5 98.6M153.4 79.6L165.1 73.7M152.9 49.3L165.6 52.2M155.6 19.6L162.9 30.3M180.7 174.7L188.1 185.4M178.1 152.8L190.8 155.7M178.6 131.3L190.2 125.4M179.2 106.4L189.6 98.6M178.6 79.6L190.2 73.7M178.1 49.3L190.8 52.2M180.7 19.6L188.1 30.3M205.9 174.7L213.3 185.4M203.2 152.8L215.9 155.7M203.8 131.3L215.4 125.4M204.4 106.4L214.8 98.6M203.8 79.6L215.4 73.7M203.2 49.3L215.9 52.2M205.9 19.6L213.3 30.3M231.1 174.7L238.4 185.4M228.4 152.8L241.1 155.7M228.9 131.3L240.6 125.4M229.5 106.4L240 98.6M228.9 79.6L240.6 73.7M228.4 49.3L241.1 52.2M231.1 19.6L238.4 30.3M256.2 174.7L263.6 185.4M253.6 152.8L266.3 155.7M254.1 131.3L265.7 125.4M254.7 106.4L265.1 98.6M254.1 79.6L265.7 73.7M253.6 49.3L266.3 52.2M256.2 19.6L263.6 30.3M281.4 174.7L288.8 185.4M278.7 152.8L291.4 155.7M279.3 131.3L290.9 125.4M279.9 106.4L290.3 98.6M279.3 79.6L290.9 73.7M278.7 49.3L291.4 52.2M281.4 19.6L288.8 30.3M306.6 174.7L313.9 185.4M303.9 152.8L316.6 155.7M304.4 131.3L316.1 125.4M305 106.4L315.5 98.6M304.4 79.6L316.1 73.7M303.9 49.3L316.6 52.2M306.6 19.6L313.9 30.3M331.7 174.7L339.1 185.4M329.1 152.8L341.8 155.7M329.6 131.3L341.2 125.4M330.2 106.4L340.6 98.6M329.6 79.6L341.2 73.7M329.1 49.3L341.8 52.2M331.7 19.6L339.1 30.3" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M46 147.8L348 147.8" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)" fill="none"/><path d="M46 57.2L348 57.2" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)" fill="none"/><path d="M45.8 147.8L82.2 147.9L119.9 148.4L144.7 149.3L161.2 150.5L170.8 151.6L179.1 152.9L190.2 155.4L195.4 157L200.4 158.9L207.3 162.2L210.3 164L215.3 167.6L219.8 171.6L222.6 174.6L225.6 178.4L227.8 181.6L230.8 186.7L234.9 195.2L237.3 201.5L239.7 209L241.3 214.9L243.5 224.3L245.3 233.5L247.5 247.2L250 266.4L251.8 284.8M45.8 147.6L76.2 147.5L102 147.1L123.1 146.4L135.6 145.7L149.7 144.5L162.2 142.9L175.1 140.5L185.9 137.7L196 134.3L205.7 130.2L211.3 127.4L220.2 122.4L224.8 119.5L236.1 111.8L260.4 93.7L271.3 86.2L279.5 81.1L288.4 76.3L293 74.1L299.9 71.2L308.3 68.2L314.8 66.3L321.6 64.6L333.7 62.3L348.2 60.5M45.8 146.1L53.9 145.7L66.9 144.6L76.2 143.5L85.3 142.1L93.7 140.4L102.8 138.1L110.6 135.6L118.7 132.5L124.7 129.8L131.8 126.2L138.2 122.5L144.9 118.3L159.4 108.1L174.2 96.9L181.3 91.8L188.7 86.7L196.4 81.9L204.9 77.2L213.5 73.1L221.6 69.9L230.8 66.9L239.9 64.6L249.5 62.7L263.8 60.7L275.7 59.6L292.2 58.6L309.3 58L348.2 57.5M45.8 143.1L58.3 140.9L71 137.7L76.6 135.9L84.1 133.1L90.7 130.2L96.3 127.4L105.2 122.4L114.7 116.3L123.7 109.9L142.8 95.6L148.7 91.4L158.3 84.9L164.6 81.1L173.4 76.3L181.5 72.6L188.9 69.7L198 66.8L206.7 64.6L218.7 62.3L231.6 60.6L248.1 59.2L263.8 58.4L285 57.8L318.4 57.4L348.2 57.3M133.6 -79L136.2 -53.8L138 -40.3L139.8 -29.2L142 -18L144 -9.6L148.3 4.3L150.5 10L152.5 14.5L156.3 21.6L158.9 25.6L163 30.7L166.2 34.1L169.8 37.3L174 40.4L179.3 43.5L184.1 45.8L188.7 47.6L196.2 49.9L204 51.7L209.7 52.7L225.2 54.6L244.7 55.9L270.1 56.7L303.1 57.1L348.2 57.2M145.7 -78.8L148.3 -53.7L151.3 -32.6L152.7 -24.8L154.9 -14.4L156.9 -6.5L159.1 0.8L161.2 6.5L164.4 14.1L167.8 20.6L171.2 25.9L174.2 29.8L178.5 34.3L181.9 37.3L185.5 40L189.3 42.4L194.2 44.9L199.4 47.1L204.4 48.8L211.9 50.8L216.1 51.7L224.4 53.1L233.2 54.2L243.3 55.1L254.6 55.8L277.3 56.6L302.9 57L348.2 57.2" fill="none" stroke="var(--muted)" stroke-width="1.5" opacity="0.45"/><path d="M45.8 147.2L60.9 146.9L76.6 146.3L91.1 145.4L102 144.4L112.2 143.1L120.1 141.8L126.9 140.4L135.6 138.2L144.7 135.3L152.1 132.4L159.8 128.9L167.8 124.6L175.3 120.1L181.9 115.7L190.8 109.4L212.5 93.2L218.9 88.7L225.2 84.6L231.6 80.7L237.3 77.6L245.3 73.7L252.6 70.7L262.6 67.3L271.3 65L279.3 63.3L292 61.3L306.3 59.8L317.8 59L332.9 58.3L348.2 57.9" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="166.8" cy="125.1" r="4.5" fill="var(--move)"/></g><text x="343" y="186" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><path d="M6 507H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="511" fill="var(--ink)" font-size="13">solution with y(0) = 1</text><path d="M196 507H220" fill="none" style="stroke:var(--arrow)" stroke-width="2" stroke-dasharray="6 4"/><text x="227" y="511" fill="var(--ink)" font-size="13">equilibrium</text><path d="M6 526H30" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity=".7"/><text x="37" y="530" fill="var(--ink)" font-size="13">other solutions</text></svg>
!cap Slope fields: every short segment has the slope that the equation gives at that point, and the solutions follow the segments.

**So:** solutions follow the segments and never cross an equilibrium line

### 讲解: 看初值怎样决定去向
上图是 \(y'=y\)：每个初值对应一条曲线 \(y(0)\,e^x\)，正的往上翻，负的往下翻，\(y(0)=0\) 就是那条虚线（平衡解）。

下图是逻辑斯谛方程：只要 \(y(0)\gt0\)，不管从 4 的上方还是下方出发，最后都贴近 \(y=4\)；\(y(0)\lt0\) 的曲线一路往下掉。这就是 [1.4](#s1-c6) 用符号表推出来的结论。

为什么曲线不会穿过平衡线？因为每一点只有一个斜率（方程足够光滑时，过每一点的解是唯一的）。如果一条解穿过 \(y=4\)，在交点处就会有两条不同的解经过同一点，这不可能。

## Separating variables: all solutions of \(y'=y\) | 1.6
- **Want:** **all** solutions, not just \(e^x\)
- **Plan:** treat \(dy\), \(dx\) like numbers; put \(y\) on one side, \(x\) on the other; integrate

① \(\displaystyle \frac{dy}{dx}=y\) ⇒ \(\displaystyle \frac{dy}{y}=dx\) (divided by \(y\): needs \(y\ne0\) ⇒ check \(y=0\) at the end)

② integrate: \(\ln|y|=x+C\) (one constant is enough)

③ \(|y|=e^Ce^x\) ⇒ \(y=Ae^x\), \(A\ne0\) (see [T2](#s2-c3))

④ \(y=0\) also solves \(y'=y\); it is the case \(A=0\)

!copy **General solution:** \[y'=y\Leftrightarrow y=ce^x\] \(c\) any constant

**Check:** \(y(0)=2\) ⇒ \(c=2\): \(y=2e^x\), the curve seen in [1.3](#s1-c5)

Next: [2.2](#s2-c5) does this for every \(y'=g(x)h(y)\)

### 讲解: 第一个真正的解法
分离变量是第一个真正的解法：把 \(\frac{dy}{dx}\) 当作分数，把含 \(y\) 的都移到一边、含 \(x\) 的移到另一边，然后两边分别积分。

三个细节都要写清楚：

1. 除以 \(y\) 时默认了 \(y\ne0\)，所以 \(y=0\) 这个解会被漏掉，最后要单独检查并加回来。
2. \(\frac1y\) 的原函数是 \(\ln|y|\)，不是 \(\ln y\)。写成 \(\ln y\) 会漏掉负的解。
3. 两边积分只加一个常数：左边的常数可以移到右边合并。

最后得到 \(y=Ae^x\)（\(A\ne0\)）和 \(y=0\)。允许 \(A=0\) 就把两者合成一句：\(y=ce^x\)，\(c\) 是任意常数。这才证明了“所有解都是 \(ce^x\)”。

## Example: \(y'=y^2-4\) | 1.7 ★
- **Want:** equilibria, their stability, and where \(y(0)=0\) and \(y(0)=3\) go

① \(f(y)=(y-2)(y+2)=0\) ⇒ \(y=-2,\ 2\)

② signs: \(y\lt-2\): \(+\) ↑ · \(-2\lt y\lt2\): \(-\) ↓ · \(y\gt2\): \(+\) ↑

**So:** \(y=-2\) attracts; \(y=2\) repels

③ \(y(0)=0\): between them, decreasing ⇒ \(y\to-2\)

④ \(y(0)=3\): above 2, increasing, nothing above to stop it ⇒ \(y\to\infty\)

- **Shortcut:** (not in the notes) \(f'(c)\lt0\) ⇒ attracts; \(f'(c)\gt0\) ⇒ repels: \(f'(-2)=-4\), \(f'(2)=4\) ✓

### 讲解: 和逻辑斯谛方程一样分析
步骤和逻辑斯谛方程完全一样：因式分解找平衡点，每个区间判断符号，画箭头。

\(y(0)=0\) 在 \(-2\) 和 \(2\) 之间，这里 \(f\lt0\)，解往下走，被 \(-2\) 接住。\(y(0)=3\) 在 2 上方，\(f\gt0\)，往上走，上面没有平衡点，所以无界增长。

最后一行的导数判别法是个快捷方式：平衡点处 \(f\) 从正变负（\(f'\lt0\)），左边往上、右边往下，都指向它，所以吸引。用符号表写理由最稳妥，导数判别法可以用来检查。

## [copy] In your notebook | 1.8 · the lecture in short
### Words
order · linear (first powers of \(y,y',\dots\)) · homogeneous (no forcing term)

### Equilibria of \(y'=f(y)\)
1. solve \(f(c)=0\)
2. sign of \(f\) on each interval → arrows
3. arrows point in: attracts; point out: repels

### Separation, first look
1. divide and multiply to separate; note what you divided by
2. integrate, one constant, \(\ln|y|\)
3. solve for \(y\); add back lost constant solutions

### Careful
“\(ce^x\) is a solution” ≠ “every solution is \(ce^x\)”.

## Before you go on | what you should be able to do
- 说出一个方程的阶，判断线性与否、齐次与否。
- 代入验证一个函数（或一组函数）是不是解。
- 看斜率场画出过某点的解曲线的大致形状。
- 找出 \(y'=f(y)\) 的平衡解，用符号表判断吸引或排斥，并说出长期行为。
- 用分离变量解 \(y'=ky\)，并说明 \(y=0\) 和绝对值的处理。

## [practice] Check yourself | try first, then open the answer
? Classify: (a) \(y''+xy=\sin x\) (b) \(yy'=x\) (c) \(x^2y'+e^xy=0\) (d) \(y'''-y=t\). | ★
:
- (a) 2nd order, linear, inhomogeneous.
- (b) 1st order, nonlinear (\(y\) times \(y'\)).
- (c) 1st order, linear, homogeneous.
- (d) 3rd order, linear, inhomogeneous.

**思路** 只看 \(y\) 和它的导数：一次方、不相乘就是线性；有不含 \(y\) 的项就是非齐次。系数里有 \(x\)、\(e^x\) 不影响线性。

? For \(y'=x-y\): (a) Along which lines are all the slopes equal? (b) One of these lines is itself a solution. Which one? | ★★
: (a) The slope is \(m\) where \(x-y=m\), so along every line \(y=x-m\).

(b) A line \(y=x-m\) has slope 1, and the equation gives the slope \(m\) there. They agree for \(m=1\): \(y=x-1\).

**Check:** \(y'=1\) and \(x-y=x-(x-1)=1\).

**思路** 斜率场里斜率相同的线叫等斜线。这里等斜线是一族平行线，其中一条的方向正好和它上面的小线段一致，所以它本身就是解。

? Find the equilibria of \(y'=4y-y^3\) and decide which attract. Where does the solution with \(y(0)=-0.1\) go? | ★★
: \(4y-y^3=y(2-y)(2+y)=0\) ⇒ \(y=-2,\ 0,\ 2\).

Signs: \(y\lt-2\): \(+\) ↑ · \(-2\lt y\lt0\): \(-\) ↓ · \(0\lt y\lt2\): \(+\) ↑ · \(y\gt2\): \(-\) ↓.

So \(-2\) and \(2\) attract, and 0 repels. From \(-0.1\) the solution falls to \(-2\).

**思路** 每个区间代一个数看符号就行，例如 \(y=-1\)：\(-4+1=-3\lt0\)。0 是排斥的，所以离 0 再近，也会被推走。
