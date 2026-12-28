# Variation of parameters and Euler equations | Lecture 11 · 参数变易法

## The big picture of lectures 11–18 | one idea
- **Idea:** linear ⇒ build solutions from simple pieces and **add them up**; then fit the conditions

**Q1 · ODEs that L7–10 cannot solve (L11–13)**

- \(y_h\): constant coefficients (L7) · Euler \(t^2y''+aty'+by\) ([11.8](#s1-c11)) · power series (L12–13)
- \(y_p\): undetermined coefficients (L9–10) · variation of parameters, any \(f\) (L11)

**Q2 · Heat and wave equations (L14–18)**

1. separate: \(u=X(x)\,T(t)\) ⇒ two ODEs
2. boundary conditions ⇒ only \(X_n=\sin\frac{n\pi x}L\) survive
3. add all modes ⇒ an infinite series
4. initial condition ⇒ Fourier coefficients (L15–18)

- **Again:** \(X''=\lambda X\) has three cases, \(\lambda\gt0\), \(\lambda=0\), \(\lambda\lt0\): the same real / repeated / complex split as in L4–8

### 讲解: 拆成简单的块，再加起来
这一部分回答两个问题。第一，L7–10 的方法只能解常系数方程、外力还得是指数、多项式、正余弦这一类。外力是 \(\sec t\)、\(\ln t\) 时用**参数变易法**；系数随 \(t\) 变化时，欧拉方程用 \(t^r\)，其他的用**幂级数**。

第二，偏微分方程（热方程、波动方程）。办法是**分离变量**：把解拆成“只含 \(x\) 的函数 × 只含 \(t\) 的函数”，偏微分方程就变成两个常微分方程。边界条件挑出一族正弦函数，把它们全部加起来，再用初始条件定系数，这一步需要**傅里叶级数**。

两个问题背后是同一个想法：方程是线性的，所以可以先找简单的解，再叠加。这和 L4 的“通解 = 特解 + 齐次解”是一回事。

这一部分也是第 19–25 讲的基础：傅里叶变换是傅里叶级数的连续版本，L25 的格林函数就是参数变易法的积分公式（[11.10](#s1-c13)）。

## The plan of this lecture | 11.0
- **Question:** How do we find \(y_p\) when \(f\) is not in the guess table, and how do we solve equations whose coefficients are powers of \(t\)?

1. warm-up: complex guesses, overlap, superposition
2. where undetermined coefficients stops working
3. the idea: let the constants vary
4. derivation, and the formulas
5. the recipe
6. two examples
7. Euler equations: try \(t^r\)
8. Euler + variation of parameters
9. preview: Green's functions

### 讲解: 这一讲的思路
待定系数法很快，但只对常系数方程、只对“表里有的”外力有效。参数变易法没有这个限制：只要知道两个齐次解，任何外力都能求特解，代价是要做两个积分。

后半讲是欧拉方程，它是系数随 \(t\) 变化、但仍然能直接解的一类方程。最后一张卡片说明参数变易法的结果可以写成一个积分公式，这就是 L25 的格林函数。

## Complex exponentials | tool T9
!copy **From Euler's formula:** \[\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}2\] \[\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}\]

① \(\frac1i=-i\) · \(\frac1{a+ib}=\frac{a-ib}{a^2+b^2}\) (multiply by the conjugate)

② \(\int e^{cx}dx=\frac{e^{cx}}c\) also for complex \(c\ne0\)

③ so \(e^{ax}\sin nx=\mathrm{Im}\,e^{(a+in)x}\) integrates in one step ([18.2](https://sleepycloud-06.github.io/Notes/courses/math-185/unit5-fourier-series-heat-wave.html#s5-c3))

### 讲解: 两个核心技巧
L11 的热身题和 L18 的复傅里叶级数都要用复指数。核心技巧只有两个：把三角函数写成复指数的实部或虚部，因为指数函数求导、积分都只多一个常数；最后把分母化成实数，分子分母同乘共轭。

## Warm-up: \(y''+9y=\sin3t+160e^{-2t}\cos t\) | 11.1 ★★
- **Plan:** superposition: one \(y_p\) per piece; use complex forcing for each (L10, [10.3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s4-c4))

**Piece 1: \(\sin3t=\mathrm{Im}\,e^{3it}\)**

① \(3i\) is a root of \(r^2+9\) ⇒ overlap ⇒ guess \(y_p=Ate^{3it}\)

\[\begin{aligned}y_p'&=(A+3iAt)\,e^{3it}\\y_p''&=(6iA-9At)\,e^{3it}\end{aligned}\]

② \(y_p''+9y_p=6iA\,e^{3it}=e^{3it}\) ⇒ \(A=\frac1{6i}=-\frac i6\)

③ take the imaginary part:

\[\begin{aligned}&\mathrm{Im}\big[-\tfrac i6\,t(\cos3t+i\sin3t)\big]\\&=-\tfrac16t\cos3t\end{aligned}\]

**Piece 2: \(e^{-2t}\cos t=\mathrm{Re}\,e^{(-2+i)t}\)**

④ not a root; \((-2+i)^2+9=12-4i\)

\[\begin{aligned}B&=\frac{160}{12-4i}=\frac{160(12+4i)}{160}\\&=12+4i\end{aligned}\]

⑤ \(\mathrm{Re}\big[(12+4i)\,e^{-2t}(\cos t+i\sin t)\big]\)

!copy **Particular solution:** \[\begin{aligned}y_p={}&-\tfrac16t\cos3t\\&+e^{-2t}(12\cos t-4\sin t)\end{aligned}\]

**Careful:** the notes (p. 54) print \(4e^{2t}\sin t\); it is \(4e^{-2t}\sin t\).

### 讲解: 三个旧工具合在一起
热身题把 L10 的三个工具合在一起：叠加原理把外力拆成两块；每块换成复指数；第一块和齐次解重合，所以乘 \(t\)。

② 代入时含 \(t\) 的项 \(-9At+9At\) 抵消，这是“重合乘 \(t\)”一定会发生的事。\(\frac1{6i}\) 化简用 \(\frac1i=-i\)。③ 外力是 \(\sin\)，所以取**虚部**：\(-\frac i6t\cdot\cos3t\) 的虚部是 \(-\frac16t\cos3t\)。

④ 第二块用 [10.3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s4-c4) 的捷径：系数就是特征多项式在 \(-2+i\) 处的值 \(12-4i\)，直接相除。外力是 \(\cos\)，取**实部**：\(12\cos t-4\sin t\)。

**注意：**讲义第 54 页最后一项印成了 \(4e^{2t}\sin t\)，指数应该是 \(-2t\)；同一页括号下的标注写的 \(\cos3t\) 应为 \(\cos t\)。

## Where undetermined coefficients stops | 11.2
- **Works:** constant coefficients, and \(f\) built from polynomials, \(e^{kt}\), \(\cos\), \(\sin\) (sums and products)
- **Fails:** \(f=\sec t,\ \tan t,\ \ln t,\ \frac1t,\ \frac{e^t}{t+1}\): derivatives keep producing new kinds of functions
- **Fails:** coefficients that depend on \(t\), e.g. \(t^2y''-ty'-3y=t\)
- **Want:** a method for **any** continuous \(f\), given two homogeneous solutions \(y_1,y_2\)

### 讲解: 哪些外力猜不出来
待定系数法的前提是：猜测的函数求导以后还在同一族里，比如 \(e^{kt}\) 的导数还是 \(e^{kt}\)。\(\sec t\) 的导数是 \(\sec t\tan t\)，再求导又出现新的函数，永远封闭不了，所以猜不出形状。

参数变易法换了一个思路：不猜形状，而是从齐次解出发去“修改”它。它需要的只有两个齐次解。

## The idea: let the constants vary | 11.3
- **Given:** \(y''+a(t)y'+b(t)y=f(t)\); homogeneous solutions \(y_1,y_2\)

① \(c_1y_1+c_2y_2\) solves the equation with \(f=0\)

② try the same form with **functions** in place of constants:

\[y_p=c_1(t)\,y_1+c_2(t)\,y_2\]

③ two unknown functions, one equation ⇒ room for one extra condition; choose

!copy **Extra condition:** \(c_1'y_1+c_2'y_2=0\)

- **Why:** it removes the \(c'\) terms from \(y_p'\), so \(y_p''\) contains only first derivatives of \(c_1,c_2\)

### 讲解: 让常数变起来
名字的意思就是“让常数变起来”：齐次通解里的 \(c_1,c_2\) 换成函数 \(c_1(t),c_2(t)\)，希望适当选择后能产生外力 \(f\)。

两个未知函数只要满足一个方程，所以还可以自由加一个条件。选 \(c_1'y_1+c_2'y_2=0\) 是为了让计算变简单：求 \(y_p'\) 时含 \(c'\) 的项正好就是这一组，令它为 0，\(y_p'\) 就和常数时的形式一样，\(y_p''\) 里也不会出现 \(c''\)。

## Derivation | 11.4
① with the extra condition:

\[y_p'=c_1y_1'+c_2y_2'\] \[y_p''=c_1y_1''+c_2y_2''+c_1'y_1'+c_2'y_2'\]

② plug into \(y''+ay'+by\) and group by \(c_1\), \(c_2\):

\[\begin{aligned}&c_1\,(y_1''+ay_1'+by_1)\\&+c_2\,(y_2''+ay_2'+by_2)\\&+c_1'y_1'+c_2'y_2'=f\end{aligned}\]

③ the brackets are 0 (because \(y_1,y_2\) are homogeneous solutions) ⇒ \(c_1'y_1'+c_2'y_2'=f\)

④ with the extra condition, a 2×2 system with determinant \(W\):

\[\begin{pmatrix}y_1&y_2\\y_1'&y_2'\end{pmatrix}\begin{pmatrix}c_1'\\c_2'\end{pmatrix}=\begin{pmatrix}0\\f\end{pmatrix}\]

!copy **Variation of parameters:** \[c_1'=-\frac{y_2\,f}W,\qquad c_2'=\frac{y_1\,f}W\] \(W=y_1y_2'-y_1'y_2\)

**Careful:** \(f\) is the right side of the **standard form**, with coefficient 1 on \(y''\).

### 讲解: 每一步都有用意
推导的每一步都有用意：① 因为加了额外条件，\(y_p'\) 很干净；② 代入后按 \(c_1\)、\(c_2\) 整理，括号里正好是 \(y_1\)、\(y_2\) 代入齐次方程的结果；③ 所以括号都是 0，只剩 \(c_1'y_1'+c_2'y_2'=f\)。

两个条件合起来是关于 \(c_1',c_2'\) 的线性方程组，系数矩阵的行列式正是朗斯基行列式 \(W\)（它不为 0，因为 \(y_1,y_2\) 独立）。用克莱姆法则（或 L4 里的逆矩阵口诀）解出公式。

记忆方法：右端向量是 \((0,f)\)；\(c_1'\) 带负号，分子用的是“另一个”解 \(y_2\)。

## The recipe | 11.5
**Every time**

1. standard form \(y''+a(t)y'+b(t)y=f(t)\); read off \(f\)
2. \(y_1,y_2\) and \(W=y_1y_2'-y_1'y_2\)
3. \(c_1=-\int\frac{y_2f}W\,dt\), \(c_2=\int\frac{y_1f}W\,dt\) (no constants needed)
4. \(y_p=c_1y_1+c_2y_2\); drop any homogeneous terms
5. \(y=y_p+C_1y_1+C_2y_2\)

- **Why ③:** constants of integration only add \(C_1y_1+C_2y_2\), which step ⑤ adds anyway

### 讲解: 第一步最容易漏
按这五步写。第 1 步最容易漏：原方程如果是 \(t^2y''+\cdots\)，一定先除以 \(t^2\)，\(f\) 也要跟着除。

第 4 步：算出的 \(y_p\) 里常常含有 \(y_1\) 或 \(y_2\) 的倍数，它们本来就在齐次解里，可以删掉，答案更简洁（不删也不算错）。

## Example 1: \(\displaystyle y''-2y'+y=\frac{e^t}{t+1}\) | 11.6 ★★ · lecture notes
① \(r=1\) twice: \(y_1=e^t\), \(y_2=te^t\), \(W=e^{2t}\)

② \(c_1'\), then divide out:

\[\begin{aligned}c_1'&=-\frac{te^t}{e^{2t}}\cdot\frac{e^t}{t+1}=-\frac t{t+1}\\&=-1+\frac1{t+1}\end{aligned}\]

\(c_1=-t+\ln|t+1|\)

③ \(\displaystyle c_2'=\frac{e^t}{e^{2t}}\cdot\frac{e^t}{t+1}=\frac1{t+1}\) ⇒ \(c_2=\ln|t+1|\)

④ combine:

\[\begin{aligned}y_p={}&(-t+\ln|t+1|)\,e^t\\&+\ln|t+1|\cdot te^t\end{aligned}\]

!copy **General solution:** \[\begin{aligned}y={}&(1+t)\,e^t\ln|t+1|\\&+C_1e^t+C_2te^t\end{aligned}\]

- **Why:** the \(-te^t\) from ④ is homogeneous, so it was absorbed into \(C_2te^t\)

### 讲解: 先做多项式除法
② \(\frac{t}{t+1}\) 不能直接积，先做一次多项式除法：\(\frac t{t+1}=1-\frac1{t+1}\)。指数因子 \(e^t\cdot e^t/e^{2t}\) 全部抵消，这在常系数方程里很常见。

④ 合并 \(e^t\ln|t+1|\) 和 \(te^t\ln|t+1|\) 得到 \((1+t)e^t\ln|t+1|\)，剩下的 \(-te^t\) 是齐次解，删掉。

## Example 2: \(y''+y=\sec t\) on \((-\frac\pi2,\frac\pi2)\) | 11.7 ★★ · from PS5-26
① \(y_1=\cos t\), \(y_2=\sin t\), \(W=\cos^2t+\sin^2t=1\)

② \(c_1'=-\sin t\sec t=-\tan t\) ⇒ \(c_1=\ln(\cos t)\) (because \(\cos t\gt0\) here)

③ \(c_2'=\cos t\sec t=1\) ⇒ \(c_2=t\)

!copy **Particular solution:** \(y_p=\cos t\,\ln(\cos t)+t\sin t\)

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="247" viewBox="0 0 360 247" role="img" aria-label="The solution of y&#x27;&#x27; + y = sec t with y(0) = 1, y&#x27;(0) = 0: it rises to pi/2 as t tends to pi/2, with a vertical tangent" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip12-vop0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M57.5 12L57.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="57.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−π/2</text><path d="M130.4 12L130.4 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="130.4" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−0.75</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M263.6 12L263.6 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="263.6" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.75</text><path d="M336.5 12L336.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="336.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">π/2</text><path d="M46 168.3L348 168.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="172.3" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 114L348 114" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="118" fill="var(--muted)" font-size="12.5" text-anchor="end">1.25</text><path d="M46 59.8L348 59.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="63.8" fill="var(--muted)" font-size="12.5" text-anchor="end">1.5</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip12-vop0)"><path d="M46 44.4L348 44.4" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)" fill="none"/><text x="197" y="36.8" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" font-size="13" paint-order="stroke" text-anchor="middle">y = π/2</text><path d="M57.5 44.4L58.9 59L61.8 76.9L64.7 89.9L68.1 101.9L71.5 111.6L73.9 117.4L77.3 124.6L80.7 130.7L83.6 135.2L86.5 139.2L90.4 143.8L96.2 149.5L100.1 152.6L105.4 156.1L111.7 159.4L117.1 161.6L122.4 163.3L125.3 164.1L133.5 165.8L143.7 167.1L158.2 168L174.2 168.3L228 168.2L244 167.6L255.6 166.5L260.5 165.8L268.7 164.1L276.9 161.6L282.3 159.4L285.2 158L291.5 154.3L293.9 152.6L297.8 149.5L303.6 143.8L307.5 139.2L310.4 135.2L313.3 130.7L316.7 124.6L320.1 117.4L322.5 111.6L325.9 101.9L327.8 95.4L329.3 89.9L332.2 76.9L335.1 59L336.5 44.4" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="57.5" cy="44.4" r="3.5" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="336.5" cy="44.4" r="3.5" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><path d="M6 235H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="239" fill="var(--ink)" font-size="13"><tspan font-style="italic">y</tspan> with <tspan font-style="italic">y</tspan>(0) = 1, <tspan font-style="italic">y</tspan>′(0) = 0</text><path d="M216 235H240" fill="none" style="stroke:var(--arrow)" stroke-width="2" stroke-dasharray="6 4"/><text x="247" y="239" fill="var(--ink)" font-size="13"><tspan font-style="italic">y</tspan> = π/2</text></svg>
!cap The forcing blows up at both ends, but the solution stays bounded.

**So:** \(y=\cos t+\cos t\ln(\cos t)+t\sin t\) \(\to\frac\pi2\) at both ends, although \(\sec t\to\infty\)

### 讲解: 接近端点时仍然有界
\(\sec t\) 不在待定系数法的表里，只能用参数变易法。\(\int-\tan t\,dt=\ln|\cos t|\)，在 \((-\frac\pi2,\frac\pi2)\) 上 \(\cos t\gt0\)，绝对值可以去掉。

图里是初值 \(y(0)=1\)、\(y'(0)=0\) 的解（作业里的那一问）。外力在区间两端趋于无穷，但解是有界的：\(\cos t\ln(\cos t)\to0\)，\(t\sin t\to\frac\pi2\)，所以两端趋于 \(\frac\pi2\)（空心点）。

## Euler equations | 11.8
- **Form:** \(t^2y''+a\,ty'+b\,y=0\), \(t\gt0\): the power of \(t\) matches the order of the derivative

① try \(y=t^r\): each term becomes a multiple of \(t^r\)

\[\big[r(r-1)+ar+b\big]\,t^r=0\]

!copy **Euler characteristic equation:** \(r(r-1)+ar+b=0\)

- \(r_1\ne r_2\): \(y=C_1t^{r_1}+C_2t^{r_2}\)
- **\(r\) twice:** \(y=C_1t^r+C_2t^r\ln t\)
- \(\alpha\pm i\beta\): \(y=C_1t^\alpha\cos(\beta\ln t)\) \(+C_2t^\alpha\sin(\beta\ln t)\)
- **Why:** (notes, homework) \(x=\ln t\) turns it into \(y''+(a-1)y'+by=0\) in \(x\), and \(e^{rx}=t^r\), \(xe^{rx}=t^r\ln t\)

### 讲解: 次数和阶数相配，所以猜幂函数
欧拉方程的特点是每一项里 \(t\) 的次数和导数的阶数一样，所以猜 \(t^r\)：求一次导次数降 1，乘 \(t\) 又升回来，每项都变成 \(t^r\) 的倍数。

特征方程是 \(r(r-1)+ar+b=0\)，**注意是 \(r(r-1)\)，不是 \(r^2\)**。三种根对应三种解，和常系数方程一一对应，只是 \(e^{rt}\) 换成 \(t^r\)，\(t\) 换成 \(\ln t\)。

为什么是这样：讲义的做法是换元 \(x=\ln t\)，欧拉方程变成常系数方程，解完再换回来，\(e^{rx}=t^r\)、\(xe^{rx}=t^r\ln t\)。两种做法结果一样，直接猜 \(t^r\) 更快。

## Example 3: \(t^2y''-ty'-3y=t\) | 11.9 ★★★ · lecture notes
① Euler, \(a=-1\), \(b=-3\): \(r^2-2r-3=(r-3)(r+1)\) ⇒ \(y_1=t^{-1}\), \(y_2=t^3\)

② standard form: divide by \(t^2\) ⇒ \(f=\frac1t\)

③ \(W=t^{-1}\cdot3t^2-(-t^{-2})\cdot t^3=4t\)

④ \(\displaystyle c_1'=-\frac{t^3\cdot\frac1t}{4t}=-\frac t4\) ⇒ \(\displaystyle c_1=-\frac{t^2}8\)

⑤ \(\displaystyle c_2'=\frac{t^{-1}\cdot\frac1t}{4t}=\frac1{4t^3}\) ⇒ \(\displaystyle c_2=-\frac1{8t^2}\)

⑥ \(y_p=-\frac{t^2}8\cdot t^{-1}-\frac1{8t^2}\cdot t^3=-\frac t4\)

!copy **General solution:** \(y=-\frac t4+\frac{C_1}t+C_2t^3\)

**Check:** \(t^2\cdot0-t\cdot(-\frac14)-3(-\frac t4)\) \(=\frac t4+\frac{3t}4=t\)

### 讲解: 欧拉方程加参数变易
这道题把本讲两部分合起来：先用欧拉方程求齐次解，再用参数变易法求特解。

② 是关键：参数变易法的公式要求 \(y''\) 的系数是 1，所以外力从 \(t\) 变成 \(\frac t{t^2}=\frac1t\)。忘了这一步，被积函数就差一个 \(t^2\) 因子，积出来的答案完全不同。

最后一定代回检验：\(y_p=-\frac t4\) 是一次函数，检验非常快。

## Preview: Green's functions | 11.10
① write \(c_1,c_2\) as integrals from \(t_0\) to \(t\), and combine:

\[y_p(t)=\int_{t_0}^tG(t,s)\,f(s)\,ds\]

!copy **Green's function:** \[G(t,s)=\frac{y_1(s)\,y_2(t)-y_1(t)\,y_2(s)}{W(s)}\]

- **Point:** \(G\) depends only on the equation, not on \(f\): one \(G\), every forcing

Worked example: [12.1](#s2-c2) · full story: L25

### 讲解: 两个积分合成一个
把参数变易法的两个积分合并成一个：\(y_1(t)\int-\frac{y_2f}W+y_2(t)\int\frac{y_1f}W\) 写成同一个积分，被积函数里除了 \(f(s)\) 的部分就是 \(G(t,s)\)。

格林函数的意义：它只由齐次解决定，换一个外力 \(f\)，只要重新做一次积分。L25 会从 \(\delta\) 函数的角度重新得到它。

## [copy] In your notebook | 11.11 · the lecture in short
### Variation of parameters
standard form → \(y_1,y_2,W\) → \(c_1=-\int\frac{y_2f}W\), \(c_2=\int\frac{y_1f}W\) → \(y_p=c_1y_1+c_2y_2\)

### Euler t²y″ + aty′ + by = 0
\(r(r-1)+ar+b=0\): \(t^{r}\); repeated: \(t^r\ln t\); complex: \(t^\alpha\cos(\beta\ln t)\), \(t^\alpha\sin(\beta\ln t)\)

### Careful
divide by the coefficient of \(y''\) before reading off \(f\).

## Before you go on | what you should be able to do
- 用复指数、叠加和“重合乘 \(t\)”求热身题的特解。
- 推导参数变易法的两个公式，说出额外条件的作用。
- 对 \(\sec t\)、\(\frac{e^t}{t+1}\) 这类外力求特解。
- 解欧拉方程的三种根的情况。
- 欧拉方程加外力时，先化标准形式再用参数变易法。

## [practice] Check yourself | try first, then open the answer
? Compute \(W(\cos2t,\sin2t)\). | ★
: \(W=\cos2t\cdot2\cos2t\) \(-(-2\sin2t)\sin2t=2\).

**思路** \(W\ne0\)，所以两个解线性无关。

? Solve \(t^2y''+3ty'+y=0\) for \(t\gt0\). | ★
: \(r(r-1)+3r+1\) \(=r^2+2r+1=0\) ⇒ \(r=-1\) twice:

\[y=C_1t^{-1}+C_2t^{-1}\ln t\]

**思路** 重根时第二个解乘 \(\ln t\)（对应常系数方程里乘 \(t\)，因为 \(x=\ln t\)）。

? Solve \(y''-2y'+y=e^t/t^2\) for \(t\gt0\). | ★★
: \(r=1\) twice: \(y_1=e^t\), \(y_2=te^t\), \(W=e^{2t}\), \(f=\frac{e^t}{t^2}\).

\(c_1'=-\frac{y_2f}W=-\frac1t\), \(c_2'=\frac{y_1f}W=\frac1{t^2}\):

\[c_1=-\ln t,\qquad c_2=-\frac1t\]

\(y_p=-e^t\ln t-e^t\); drop \(-e^t\).

\[y=-e^t\ln t+C_1e^t+C_2te^t\]

**思路** \(\frac1{t^2}\) 不在待定系数法的表里，用参数变易法。指数因子全部约掉，积分很简单。

? Solve \(t^2y''-2ty'+2y=t^3\) for \(t\gt0\). | ★★
: Euler, \(a=-2\), \(b=2\): \(r^2-3r+2=0\) ⇒ \(y_1=t\), \(y_2=t^2\).

Standard form: \(f=t\). \(W=t\cdot2t-1\cdot t^2=t^2\).

\[\begin{aligned}c_1&=-\int\frac{t^2\cdot t}{t^2}\,dt=-\frac{t^2}2\\c_2&=\int\frac{t\cdot t}{t^2}\,dt=t\end{aligned}\]

\(y_p=-\frac{t^3}2+t^3=\frac{t^3}2\):

\[y=\frac{t^3}2+C_1t+C_2t^2\]

**思路** \(t^2y''\)、\(ty'\)、\(y\) 的结构说明是欧拉方程。外力除以 \(t^2\) 后是 \(t\)。

? Solve \(t^2y''+ty'-y=t\) for \(t\gt0\). | ★★★
: \(r^2-1=0\) ⇒ \(y_1=t\), \(y_2=t^{-1}\). \(f=\frac1t\); \(W=t\cdot(-t^{-2})-1\cdot t^{-1}=-\frac2t\).

\[\begin{aligned}c_1&=\int\frac{-t^{-1}\cdot t^{-1}}{-2/t}\,dt=\frac{\ln t}2\\c_2&=\int\frac{t\cdot t^{-1}}{-2/t}\,dt=-\frac{t^2}4\end{aligned}\]

\(y_p=\frac{t\ln t}2-\frac t4\); drop \(-\frac t4\):

\[y=\frac{t\ln t}2+C_1t+\frac{C_2}t\]

**思路** 外力 \(t\) 本身就是齐次解，所以出现 \(t\ln t\)，和共振时出现 \(t\cos\) 是同一个现象。

? Solve \(t^2y''+ty'+4y=0\), \(t\gt0\). | ★★
: \(r(r-1)+r+4=r^2+4=0\), \(r=\pm2i\):

\[y=c_1\cos(2\ln t)+c_2\sin(2\ln t)\]

**思路** 复根 \(0\pm2i\)：\(t^0\) 乘 \(\cos(2\ln t)\)、\(\sin(2\ln t)\)。
