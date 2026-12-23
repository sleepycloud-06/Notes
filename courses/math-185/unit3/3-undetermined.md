# Undetermined coefficients | Lecture 9 · 待定系数法

## The plan of this lecture | 9.0
- **Question:** How do we find one particular solution of \(y''+ay'+by=f(t)\)?

1. warm-up: from a period to amplitude and phase
2. the pendulum: a nonlinear equation made linear
3. operators: \(D=\frac d{dt}\), factor like a polynomial
4. repeated integration: slow, but it shows \(y_p+y_h\)
5. the fast way: guess the shape of \(y_p\)
6. exponential forcing
7. polynomial forcing

### 讲解: 这一讲的思路
齐次方程已经会解了，按 [4.2](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s1-c3)，非齐次方程只差一个特解 \(y_p\)。这一讲给出两种找特解的办法。

逐次积分把二阶方程拆成两个一阶线性方程，用 L3 的积分因子各解一次。它什么外力都能处理，但很慢，讲义只用它来说明结构。待定系数法快得多：根据外力的样子猜特解的形状，系数待定，代进去比较系数。这一讲先做指数和多项式，L10 做其余情形。

## Warm-up: period → \(\omega\) → amplitude and phase | 9.1 ★★★
- **Given:** underdamped, damping \(a=2\), period \(\pi\). Undamped version with \(y(0)=3\), \(y'(0)=3\sqrt{15}\).
- **Want:** amplitude and phase of the undamped motion

① roots of \(r^2+2r+\omega^2=0\):

\[\begin{aligned}r&=-1\pm i\,\frac{\sqrt{4\omega^2-4}}2\\&=-1\pm i\sqrt{\omega^2-1}\end{aligned}\]

② period \(\frac{2\pi}{\sqrt{\omega^2-1}}=\pi\) ⇒ \(\sqrt{\omega^2-1}=2\) ⇒ \(\omega=\sqrt5\)

③ undamped: \(y=A\sin(\sqrt5t+\varphi)\); the initial values give

\[\begin{aligned}A\sin\varphi&=3\\\sqrt5\,A\cos\varphi&=3\sqrt{15}\end{aligned}\]

④ so \(A\cos\varphi=3\sqrt3\) ⇒ \(A=\sqrt{9+27}=6\)

⑤ \(\sin\varphi=\frac12\gt0\), \(\cos\varphi=\frac{\sqrt3}2\gt0\) ⇒ \(\varphi=\frac\pi6\)

!copy **Result:** \(y=6\sin\!\Big(\sqrt5\,t+\frac\pi6\Big)\)

**Check:** \(y(0)=6\cdot\frac12=3\); \(y'(0)=6\sqrt5\cdot\frac{\sqrt3}2=3\sqrt{15}\)

### 讲解: 倒着用公式
这道题考的是“倒着用”公式：已知周期，反推参数。

① 欠阻尼时根是复数，虚部决定振动的频率。② 周期是 \(\frac{2\pi}{\text{虚部}}\)，令它等于 \(\pi\)，解出 \(\omega^2=5\)。

③ 去掉阻尼后是简谐运动，直接用 \(A\sin(\sqrt5t+\varphi)\) 的形式。求导得 \(y'=\sqrt5A\cos(\sqrt5t+\varphi)\)，代入 \(t=0\)。④⑤ 和 [8.4](#s2-c5) 一样，先求 \(A\)，再用两个三角函数值的符号定 \(\varphi\)。

从结果还能读出：最大位移 6（振幅），最大速度 \(6\sqrt5\)（\(y'\) 的振幅）。

## The pendulum | 9.2
- **Model:** angle \(y(t)\) from straight down: \(y''=-\sin y\) (nonlinear)

① small angles: \(\sin y\approx y\) (first Taylor polynomial at 0)

② \(y''=-y\): simple harmonic motion

**So:** small swings are approximately \(A\sin(t+\varphi)\)

- **Point:** harmonic motion describes small oscillations near a stable equilibrium in general, not only springs

**Careful:** valid only near \(y=0\); large swings need the nonlinear equation.

### 讲解: 小角度时才是线性的
单摆方程 \(y''=-\sin y\) 是非线性的（\(y\) 在 \(\sin\) 里），一般解不出来。但摆角小的时候 \(\sin y\approx y\)，方程近似成 \(y''=-y\)，就是简谐运动。

这是“用线性方程近似非线性方程”的典型例子，也说明了为什么简谐运动到处都有：任何在稳定平衡点附近的小振动，线性化以后都是它。

## Differential operators | 9.3
- **Notation:** \(D=\frac d{dt}\): \(Dy=y'\), \(D^2y=y''\)

① \(y''-2y'-15y\) \(=(D^2-2D-15)\,y\)

② factor like the polynomial \(r^2-2r-15=(r-5)(r+3)\):

!copy **Factored operator:** \(D^2-2D-15=(D-5)(D+3)\)

③ check: first \(D+3\), then \(D-5\)

\[\begin{aligned}&(D-5)(y'+3y)\\&=y''+3y'-5y'-15y\\&=y''-2y'-15y\ ✓\end{aligned}\]

**Careful:** the notes (p. 46) first write \((D+5)(D-3)\), and later “\((D-3)y\)”: it is \((D-5)(D+3)\) and \((D+3)y\).

### 讲解: 求导是一个算子
把求导看成一个“算子” \(D\)，方程左边就是一个关于 \(D\) 的多项式作用在 \(y\) 上。常系数时这个多项式可以像普通多项式一样因式分解，因式就来自特征方程的根：根 5 对应 \(D-5\)，根 \(-3\) 对应 \(D+3\)。

**注意：**讲义第 46 页先写成了 \((D+5)(D-3)\)，展开是 \(D^2+2D-15\)，不对；紧接着的计算用的却是正确的 \((D-5)(D+3)\)。同一页还有一处 “\((D-3)y\)” 应为 \((D+3)y\)。以上面的为准。

## Repeated integration: \(y''-2y'-15y=e^{6t}\) | 9.4 ★★
- **Plan:** \((D-5)(D+3)y=e^{6t}\): undo \(D-5\), then undo \(D+3\); each is a first-order linear ODE ([3.4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit1-first-order.html#s3-c5))

① let \(g=(D+3)y\); then \((D-5)g=e^{6t}\), i.e. \(g'-5g=e^{6t}\)

② \(I=e^{-5t}\): \(g=e^{5t}\int e^{t}\,dt=e^{6t}+c_1e^{5t}\)

③ now \(y'+3y=e^{6t}+c_1e^{5t}\); \(I=e^{3t}\):

\[\begin{aligned}y&=e^{-3t}\int\big(e^{9t}+c_1e^{8t}\big)\,dt\\&=\tfrac19e^{6t}+c_1e^{5t}+c_2e^{-3t}\end{aligned}\]

(relabel \(\frac{c_1}8\) as \(c_1\))

!copy **Structure:** \[y=\underbrace{\tfrac19e^{6t}}_{y_p}+\underbrace{c_1e^{5t}+c_2e^{-3t}}_{y_h}\]

**So:** works for any \(f\), but slow ⇒ next, a faster way for nice \(f\)

### 讲解: 一层一层剥开
因式分解后，方程是“先作用 \(D+3\)，再作用 \(D-5\)”。把中间结果 \(g=(D+3)y\) 当作新的未知函数，它满足一个一阶线性方程，用积分因子解出来（带一个常数）。再解 \(y'+3y=g\)，又是一个一阶线性方程（又带一个常数）。两次积分，所以叫逐次积分。

结果正好是“特解 + 齐次解”：两个常数都在齐次解里，\(\frac19e^{6t}\) 不带常数，是特解。这验证了 [4.2](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s1-c3) 的结构。

讲义说之后不会再用这个方法，因为太慢。但理解它有好处：它说明对任何外力，特解都一定存在。

## Undetermined coefficients: the idea | 9.5
- **Plan:** \(y=y_h+y_p\); \(y_h\) from the roots; for \(y_p\), **guess the shape of \(f\)** with unknown coefficients, plug in, match
- **Why:** derivatives of exponentials, polynomials, \(\sin\) and \(\cos\) stay in the same family, so the left side has the same shape as the guess

!copy **Rule:** guess = same type as \(f\), including every term that differentiating can produce

- **Order:** ① \(y_h\) first (you will need its roots, [10.5](#s4-c6)) ② guess ③ plug in ④ match coefficients ⑤ \(y=y_p+y_h\), then initial values

### 讲解: 外力是什么样，就猜什么样
待定系数法的想法：既然外力是 \(e^{6t}\)，而左边是 \(y\) 的导数的组合，那么 \(y_p\) 大概也是 \(e^{6t}\) 的倍数，因为指数求导以后还是自己的倍数。系数不知道，就设成 \(A\)，代进去让两边相等，解出 \(A\)。

猜的时候要把求导可能产生的项都包括进去：\(t^2\) 求导会产生 \(t\) 和常数，所以要猜完整的二次多项式；\(\cos\) 求导会产生 \(\sin\)，所以两个都要有。

建议每次都先求齐次解，因为 L10 会讲到：如果猜的形式恰好是齐次解，要乘 \(t\)，这要看特征根才知道。

## Example 1: \(y''-2y'-15y=e^{6t}\) | 9.6 ★ · lecture notes
① \(y_h=c_1e^{5t}+c_2e^{-3t}\); \(6\) is not a root

② guess \(y_p=Ae^{6t}\): \(y_p'=6Ae^{6t}\), \(y_p''=36Ae^{6t}\)

③ \((36A-12A-15A)\,e^{6t}=9Ae^{6t}\); set it equal to \(e^{6t}\) ⇒ \(A=\frac19\)

!copy **General solution:** \(y=\tfrac19e^{6t}+c_1e^{5t}+c_2e^{-3t}\)

**Check:** same as [9.4](#s3-c5), in three lines

- **Shortcut:** (not in the notes) \(f=e^{kt}\), \(k\) not a root ⇒ \(A=\frac1{k^2+ak+b}\): \(\frac1{36-12-15}=\frac19\)

### 讲解: 约掉指数，只剩一次方程
代入后每一项都含 \(e^{6t}\)，约掉以后就是关于 \(A\) 的一次方程。和逐次积分得到的特解完全一样，但快得多。

最后一行的快捷公式：把 \(e^{kt}\) 代入左边，相当于把 \(r=k\) 代入特征多项式。所以只要 \(k\) 不是特征根，\(A\) 就是特征多项式在 \(k\) 处的值的倒数。平时写完整步骤，这个公式用来检查。

## Example 2: \(y''-2y'-15y=-7t+30t^2\) | 9.7 ★★ · lecture notes
① guess \(y_p=A+Bt+Ct^2\) (because \(t^2\) differentiates to \(t\) and constants)

② \(y_p'=B+2Ct\), \(y_p''=2C\); plug in and group:

\[\begin{aligned}&(2C-2B-15A)\\&+(-4C-15B)\,t-15C\,t^2\end{aligned}\]

③ match with \(0-7t+30t^2\), top power first:

\(t^2\): \(-15C=30\) ⇒ \(C=-2\)

\(t\): \(-4C-15B=-7\) ⇒ \(8-15B=-7\) ⇒ \(B=1\)

\(1\): \(2C-2B-15A=0\) ⇒ \(-6-15A=0\) ⇒ \(A=-\frac25\)

!copy **General solution:** \(y=-\tfrac25+t-2t^2+c_1e^{5t}+c_2e^{-3t}\)

**Check:** constant term: \(2(-2)-2(1)-15(-\frac25)\) \(=-4-2+6=0\)

### 讲解: 多项式要猜完整
右边是二次多项式，猜完整的二次多项式 \(A+Bt+Ct^2\)。即使右边没有常数项，也要猜常数 \(A\)，因为 \(y_p\) 的导数会产生常数，需要它来抵消。

代入后按 \(t\) 的幂次整理，三个系数分别和右边相等，得到三元一次方程组。**从最高次开始解**：最高次的方程只含 \(C\)，然后依次代入，像三角方程组一样。

讲义的答案写作 \(-\frac6{15}\)，就是 \(-\frac25\)。

## [copy] In your notebook | 9.8 · the lecture in short
### Undetermined coefficients
1. \(y_h\) from the roots
2. guess \(y_p\) shaped like \(f\), all terms
3. plug in, match coefficients
4. \(y=y_p+y_h\); initial values last

- \(f=e^{kt}\): guess \(Ae^{kt}\)
- \(f\) = polynomial of degree \(n\): guess the full polynomial of degree \(n\)
- \(D\)-factoring: roots ↔ factors; repeated integration proves \(y_p+y_h\)
- underdamped period \(\frac{2\pi}{\mathrm{Im}\,r}\); undamped: \(A\sin(\omega t+\varphi)\)

## Before you go on | what you should be able to do
- 从欠阻尼的周期倒推 \(\omega\)，再用初值求振幅和相位。
- 解释单摆方程怎样线性化成简谐运动。
- 用 \(D\) 写出并分解一个常系数方程。
- 对指数外力和多项式外力，写出正确的猜测并解出系数。

## [practice] Check yourself | try first, then open the answer
? Find a particular solution of \(y''-y'-6y=e^{2t}\). | ★
: Roots 3, \(-2\); 2 is not a root. Guess \(Ae^{2t}\): \((4-2-6)A=1\) ⇒ \(A=-\frac14\).

\[y_p=-\tfrac14e^{2t}\]

**思路** 先确认 2 不是特征根，再猜 \(Ae^{2t}\)。

? Find a particular solution of \(y''+3y'+2y=4t\). | ★
: The forcing has degree 1, so guess the full polynomial \(y_p=At+B\). Then \(y_p'=A\), \(y_p''=0\):

\[3A+2(At+B)=4t\ \Rightarrow\ 2A=4,\quad 3A+2B=0\]

So \(A=2\), \(B=-3\): \(y_p=2t-3\).

**思路** 猜测要带常数项 \(B\)，虽然右边没有常数。先比较 \(t\) 的系数，再比较常数。

? Find a particular solution of \(y''-y'-6y=t^2\). | ★★
: Guess \(A+Bt+Ct^2\). The left side is

\[\begin{aligned}&(2C-B-6A)\\&+(-2C-6B)\,t-6C\,t^2\end{aligned}\]

\(t^2\): \(C=-\frac16\) · \(t\): \(B=-\frac C3=\frac1{18}\) · \(1\): \(A=\frac{2C-B}6=-\frac7{108}\).

\[y_p=-\tfrac7{108}+\tfrac1{18}t-\tfrac16t^2\]

**思路** 完整的二次多项式，从最高次往下解。
