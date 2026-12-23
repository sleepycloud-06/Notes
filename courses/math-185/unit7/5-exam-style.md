# Exam-style problems | new problems, modelled on the homework and the exams

## How to use this section
Each problem has the form, the difficulty and the traps of a real one. The code beside the answer button names its model, and the number after the code is the problem. All codes are from fall 2026:

- **PS8-26** is the last homework, called “Week 8&9”.

A code without “like” means that this is the problem itself.

Write a full solution on paper first: method and reason, the equation, the solution, a check. Then open the answer. More problems, with the whole course mixed, are in the [final review](https://sleepycloud-06.github.io/Notes/courses/math-185/final-review.html).

## [copy] What the keys look for
### An initial value problem with Laplace · 拉普拉斯解 ODE
1. 写出 \(\mathcal L[y']\)、\(\mathcal L[y'']\) 的公式（带初值），再代入。
2. 解出 \(Y(s)\)，分母先因式分解。
3. 部分分式：写出每个系数怎么来的（遮盖法代入哪个值）。
4. 逐项反变换，每项注明对应表中哪一行。
5. 检查 \(y(0)\)、\(y'(0)\)。

### Steps and impulses · 阶跃和冲激
1. 看到 \(e^{-sT}\)：先求其余部分的反变换，再平移并乘 \(H(t-T)\)。
2. 最终答案写成分段形式：\(t\lt T\) 是什么，\(t\gt T\) 是什么。
3. 检查跳跃：单位冲激让二阶方程的 \(y'\) 跳 1，让一阶方程的 \(y\) 跳 1；阶跃外力下 \(y\)（二阶时还有 \(y'\)）保持连续。

### Green's function · 格林函数
1. 写出定义：\(L(y)=\delta(t-s)\)，零初值。
2. 求 \(G\)（拉普拉斯或参数变易），写上 \(H(t-s)\) 或注明 \(t\gt s\)。
3. \(y_p=\int_0^tG(t,s)f(s)\,ds\)，把只含 \(t\) 的因子提到积分外面。
4. 初值不为零时加上齐次解。
5. 验证 \(y_p(0)=0\)，或代回方程。

## Common mistakes | 最常见的丢分点
- **忘了初值项：**\(\mathcal L[y'']=s^2Y-sy(0)-y'(0)\)，三项一个都不能少。
- **部分分式算错：**拆完以后代一个 \(s\) 值检查，只要十秒钟。
- **时移忘了 \(H\)：**\(e^{-sT}F(s)\) 对应 \(f(t-T)H(t-T)\)。还有陷阱 \(\mathcal L[tH(t-3)]\ne\frac{e^{-3s}}{s^2}\)。
- **两个 \(s\) 混淆：**拉普拉斯变量 \(s\) 和格林函数里的冲击时刻 \(s\) 是两回事。

## A 30-second check | after every problem
- 初值对不对？
- 部分分式：代一个 \(s\) 的值，两边相等吗？
- \(t\lt T\) 时，由 \(H(t-T)\) 带来的部分是 0 吗？
- 格林函数：\(y_p(0)=0\)、\(y_p'(0)=0\) 吗？

## [practice] Problems
? Find \(\mathcal L[e^{-3t}\cos4t]\) and the inverse transform of \(\frac{1}{s^2+4s+13}\). | like PS8-26 2(1b) · ★
: \(\displaystyle \mathcal L[e^{-3t}\cos4t]=\frac{s+3}{(s+3)^2+16}\).

\(s^2+4s+13=(s+2)^2+9\), so

\[\begin{aligned}\frac{1}{(s+2)^2+9}&=\frac13\cdot\frac{3}{(s+2)^2+9}\\&\leftrightarrow\frac13e^{-2t}\sin3t\end{aligned}\]

**思路** 配方，再把分子凑成 \(q=3\)。

? Solve \(y''+4y=0\), \(y(0)=2\), \(y'(0)=-4\) with Laplace. | like PS8-26 2(1) · ★★
: \((s^2+4)Y=2s-4\), so \(\displaystyle Y=\frac{2s}{s^2+4}-2\cdot\frac{2}{s^2+4}\):

\[y=2\cos2t-2\sin2t\]

**思路** 初值项是 \(sy(0)+y'(0)=2s-4\)。分子的常数 \(-4\) 写成 \(-2\cdot2\)。

? Solve \(y'+2y=e^{-2t}\), \(y(0)=1\). | like PS8-26 2(1) · ★★
: \(\displaystyle (s+2)Y=1+\frac1{s+2}\), so \(\displaystyle Y=\frac1{s+2}+\frac1{(s+2)^2}\):

\[y=e^{-2t}+te^{-2t}\]

**思路** 外力的指数和特征根相同，所以出现 \((s+2)^2\)，对应 \(te^{-2t}\)。这就是待定系数法里“乘 \(t\)”的来源。

? Solve \(y''+6y'+9y=0\), \(y(0)=1\), \(y'(0)=0\) with Laplace, and compare with the characteristic equation. | like PS8-26 2(1) · ★★★
: \((s^2+6s+9)Y=s+6\), so

\[Y=\frac{(s+3)+3}{(s+3)^2}=\frac1{s+3}+\frac3{(s+3)^2}\] \[y=e^{-3t}(1+3t)\]

The characteristic equation has the double root \(r=-3\), which gives \((c_1+c_2t)e^{-3t}\): the same form.

**思路** 重根：分子写成 \((s+3)\) 加常数，拆成两项。

? \(y''+2y'+2y=0\), \(y(0)=0\), \(y'(0)=1\). | like PS8-26 2(1b) · ★★★
:
\[(s^2+2s+2)Y=1\] \[Y=\frac1{(s+1)^2+1}\]

\(\frac1{s^2+1}\) is the transform of \(\sin t\), so by the \(s\)-shift with \(a=-1\): \(y=e^{-t}\sin t\).

**思路** 复根：配方 \(s^2+2s+2=(s+1)^2+1\)，再用 \(s\) 平移。

? Write \(f=2\) for \(0\le t\lt3\), \(f=-1\) for \(t\ge3\) with \(H\), and find \(\mathcal L[f]\). | like PS8-26 3(2) · ★
: \(f=2+H(t-3)(-1-2)\) \(=2-3H(t-3)\), so \(\displaystyle \mathcal L[f]=\frac2s-\frac{3e^{-3s}}{s}\).

**思路** 从时刻 3 起加上差值 \(-1-2=-3\)。

? Find \(\mathcal L[t\,H(t-2)]\). | like PS8-26 3 · ★★
: \(t\,H(t-2)=H(t-2)\big[(t-2)+2\big]\), so

\[\mathcal L[t\,H(t-2)]=e^{-2s}\Big(\frac1{s^2}+\frac2s\Big)\]

**思路** 先把 \(t\) 写成 \(t-2\) 的函数，再用时间平移公式。

? Compute \(\int_{-\infty}^{\infty}\cos t\,\delta(t-\pi)\,dt\), \(\int_0^\infty e^{-2t}\delta(t-3)\,dt\), \(\int_{-1}^{1}\delta(t-2)\,dt\). | like PS8-26 3(4) · ★
: \(\cos\pi=-1\); \(e^{-6}\); \(0\) (the spike at 2 is outside \([-1,1]\)).

**思路** δ 积分只看尖峰在不在积分区间内：在，就取函数在尖峰处的值；不在，就是 0。

? Solve \(y'+y=\delta(t-1)\), \(y(0)=0\). What happens to \(y\) at \(t=1\)? | like PS8-26 2(3) · ★★
: \((s+1)Y=e^{-s}\), so \(y=H(t-1)\,e^{-(t-1)}\). For a first-order equation, \(y\) itself jumps, from 0 to 1.

**思路** 一阶方程里，冲击直接加在 \(y'\) 上，积分后 \(y\) 跳 1。和二阶方程（\(y'\) 跳）对比。

? \(y''+4y=1-H(t-\pi)\), \(y(0)=y'(0)=0\). Find \(y\) for \(t\ge\pi\) and explain. | like PS8-26 2(2) · ★★★
: As in [final review 4.1](https://sleepycloud-06.github.io/Notes/courses/math-185/final-review.html#s4-c5) with \(h=\frac14(1-\cos2t)\): \(y=h(t)-H(t-\pi)h(t-\pi)\). Since \(\cos(2t-2\pi)=\cos2t\), \(h(t-\pi)=h(t)\), so

\[y=0\quad\text{for }t\ge\pi\]

The force acts for exactly one period \(\pi\); at that moment \(y(\pi)=0\) and \(y'(\pi)=\frac12\sin2\pi=0\), so the spring is at rest when the force stops.

**思路** 和 [期末复习题 4.1](https://sleepycloud-06.github.io/Notes/courses/math-185/final-review.html#s4-c5) 只差关掉的时刻。推满一个整周期时，弹簧刚好回到原点并且速度为 0，所以之后完全静止。
