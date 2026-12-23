# Complex Fourier series | station 5 · 复傅里叶级数

## What earns the points | PS8-26 4: \(f=1\) on \(|x|\lt\frac\pi2\), 0 elsewhere on \([-\pi,\pi]\)
- **(2):** \(c_0=\frac12\), \(\displaystyle c_n=\frac{\sin(n\pi/2)}{\pi n}\): \(c_{\pm1}=\frac1\pi\), \(c_2=c_4=0\), \(c_3=-\frac1{3\pi}\)
- **(3):** \(c_{-n}=c_n\) ⇒ \(c_ne^{inx}+c_{-n}e^{-inx}=2c_n\cos nx\); at \(x=0\): \(1-\frac13+\frac15-\dots=\frac\pi4\)
- **(4):** the same block on all of \(\mathbb R\): \(\displaystyle c_n=\frac{\hat g(n)}{2\pi}\)
- **(5):** ring: \(u=\sum c_ne^{-n^2t}e^{inx}\to c_0=\frac12\); slowest term \(\frac2\pi e^{-t}\cos x\)

Explained from the beginning: [Unit 5, section 5](https://sleepycloud-06.github.io/Notes/courses/math-185/unit5-fourier-series-heat-wave.html#s5). More problems of this kind: [Unit 5, section 6](https://sleepycloud-06.github.io/Notes/courses/math-185/unit5-fourier-series-heat-wave.html#s6).

### 讲解: 四件事串在一起
这道题把四件事串在一起：算系数、化成实数形式、和傅里叶变换联系、用来解环上的热方程。

第 (3) 问用的是“共轭配对”：\(f\) 是实函数时，第 \(n\) 项和第 \(-n\) 项互为共轭，相加得到实部的 2 倍。

## [copy] Review notes | the steps
### The steps (wide)
① coefficients; \(c_0\) is the average

\[c_n=\frac1{2\pi}\int_{-\pi}^{\pi}f(x)\,e^{-inx}\,dx\]

② tools: \(e^{\pm in\pi}=(-1)^n\), \(e^{in\pi/2}=i^n\), \(\displaystyle \int e^{(a-in)x}dx=\frac{e^{(a-in)x}}{a-in}\)

③ real form (because real \(f\) ⇒ \(c_{-n}=\overline{c_n}\))

\[c_ne^{inx}+c_{-n}e^{-inx}=2\,\mathrm{Re}\big(c_ne^{inx}\big)\]

### Conversion (wide)
\[\begin{aligned}a_n&=2\,\mathrm{Re}\,c_n\\b_n&=-2\,\mathrm{Im}\,c_n\\c_n&=\tfrac12(a_n-ib_n)\end{aligned}\] \[\begin{aligned}f=c_0+\sum_{n\ge1}\big(&a_n\cos nx\\&+b_n\sin nx\big)\end{aligned}\]

### Then (wide)
④ value at a point: \(f(x)\) where the periodic extension is continuous, the average of the two one-sided limits at a jump

⑤ link to the transform: \(\displaystyle c_n=\frac{\hat g(n)}{2\pi}\), \(g=f\) on \((-\pi,\pi)\), \(g=0\) outside

⑥ ring \(u_t=u_{xx}\), periodic in \(x\): \(u=\sum c_ne^{-n^2t}e^{inx}\to c_0\)

**Check:** even \(f\) ⇒ \(c_n\) real; odd ⇒ imaginary; \(c_{-n}=\overline{c_n}\)

## Why these steps | 讲解
① 系数前面是 \(\frac1{2\pi}\)，不是实数形式的 \(\frac1\pi\)。\(c_n\) 的公式里如果有 \(\frac1n\)，\(n=0\) 就要单独积分，\(c_0\) 就是 \(f\) 的平均值。

③ 换算公式：\(\cos\) 的系数是 \(2\,\mathrm{Re}\,c_n\)，\(\sin\) 的系数是 \(-2\,\mathrm{Im}\,c_n\)（注意负号）。来源：

\[\begin{aligned}&2\,\mathrm{Re}\big[(\alpha+i\beta)(\cos nx+i\sin nx)\big]\\&=2\alpha\cos nx-2\beta\sin nx\end{aligned}\]

④ 代点求级数和是常考的一问。要先判断那个点是不是跳跃点：周期延拓后，\(x=\pm\pi\) 处常常有跳跃。

⑥ 环上的热方程：每个模式按 \(e^{-n^2t}\) 衰减，最后只剩 \(c_0\)，也就是平均温度。环是封闭的，热量不会流失。

## Traps
- **Wrong:** using a formula with \(\frac1n\) at \(n=0\). **Right:** \(c_0=\)average, computed separately.
- **Wrong:** \(c_ne^{inx}+c_{-n}e^{-inx}=\mathrm{Re}(c_ne^{inx})\). **Right:** \(2\,\mathrm{Re}\).
- **Wrong:** \(b_n=2\,\mathrm{Im}\,c_n\). **Right:** \(b_n=-2\,\mathrm{Im}\,c_n\).
- **Wrong:** at a jump the series equals \(f\). **Right:** it equals the average of the two sides.

**Check:** \(c_{-n}=\overline{c_n}\); even/odd; \(c_0=\)average; \(c_n=\hat g(n)/2\pi\)

### 讲解: 易错点
第三条的负号来自 \(i\cdot i=-1\)，可以用 \(f=\sin x\) 检查：\(c_1=\frac1{2i}=-\frac i2\)，\(-2\,\mathrm{Im}\,c_1=1\)，确实是 \(\sin x\) 的系数。

## [practice] Model problems | cover the solution first
? \(f=e^x\) on \((-\pi,\pi)\), extended with period \(2\pi\). (a) Find \(c_n\). (b) Write the real series. (c) Use \(x=\pi\) to find \(\sum_{n\ge1}\frac1{1+n^2}\). | like PS8-26 4(2)(3) · ★★★
: (a) no \(\frac1n\) appears, so one formula covers \(n=0\)

\[\begin{aligned}c_n&=\frac1{2\pi}\Big[\frac{e^{(1-in)x}}{1-in}\Big]_{-\pi}^{\pi}\\&=\frac{(-1)^n(e^\pi-e^{-\pi})}{2\pi(1-in)}\\&=\frac{(-1)^n\sinh\pi}{\pi(1-in)}\\&=\frac{(-1)^n\sinh\pi\,(1+in)}{\pi(1+n^2)}\end{aligned}\]

(b) \(a_n=2\,\mathrm{Re}\,c_n\), \(b_n=-2\,\mathrm{Im}\,c_n\):

\[a_n=\frac{2(-1)^n\sinh\pi}{\pi(1+n^2)},\quad b_n=-n\,a_n\] \[\begin{aligned}e^x=\frac{\sinh\pi}{\pi}+\sum_{n\ge1}\big(&a_n\cos nx\\&+b_n\sin nx\big)\end{aligned}\]

(c) at \(x=\pi\) the extension jumps from \(e^\pi\) to \(e^{-\pi}\); the series gives the average \(\cosh\pi\):

\[\cosh\pi=\frac{\sinh\pi}{\pi}\Big[1+\sum_{n\ge1}\frac{2}{1+n^2}\Big]\]

!copy **Answer:** \[\sum_{n\ge1}\frac1{1+n^2}=\frac{\pi\coth\pi-1}{2}\] \(\approx1.077\)

**讲解** (a) 积分 \(e^{(1-in)x}\) 一次就好。\(e^{(1-in)\pi}=e^\pi(-1)^n\)，\(e^{-(1-in)\pi}=e^{-\pi}(-1)^n\)。这里分母是 \(1-in\)，\(n=0\) 时不为 0，所以 \(c_0=\frac{\sinh\pi}\pi\) 也包含在公式里（它确实等于 \(e^x\) 的平均值）。

(b) 分母实数化：乘 \(\frac{1+in}{1+in}\)。实部给 \(\cos\)，虚部取负号再乘 2 给 \(\sin\)。\(c_n\) 既有实部又有虚部，所以级数里 \(\cos\) 和 \(\sin\) 都有，符合 \(e^x\) 既不奇也不偶。

(c) 关键是先判断 \(x=\pi\) 是跳跃点。左极限 \(e^\pi\)，右边（周期延拓回到 \(-\pi\)）是 \(e^{-\pi}\)，平均值是 \(\cosh\pi\)。代入后 \(\cos n\pi=(-1)^n\) 和系数里的 \((-1)^n\) 相乘得 1，\(\sin n\pi=0\)。

? Ring \(-\pi\le x\le\pi\), \(u_t=u_{xx}\), \(u(x,0)=|x|\). Find \(u\), \(\lim_{t\to\infty}u\), and the slowest-decaying term. | like PS8-26 4(5) · ★★
: ① \(c_0=\frac1{2\pi}\int_{-\pi}^{\pi}|x|\,dx=\frac\pi2\); for \(n\ne0\), even ⇒

\[c_n=\frac1\pi\int_0^\pi x\cos nx\,dx=\frac{(-1)^n-1}{\pi n^2}\]

so \(c_n=-\frac{2}{\pi n^2}\) for odd \(n\), and \(c_n=0\) for even \(n\ne0\).

② real form \(2c_n\cos nx\), each mode times \(e^{-n^2t}\):

!copy **Answer:** \[u=\frac\pi2-\frac4\pi\sum_{n\text{ odd}}\frac{e^{-n^2t}\cos nx}{n^2}\]

③ \(u\to\frac\pi2\), the average of \(|x|\); the slowest term is \(-\frac4\pi e^{-t}\cos x\) (\(n=1\))

**Check:** \(x=0\), \(t=0\): \(0=\frac\pi2-\frac4\pi\sum_{\text{odd}}\frac1{n^2}\) ⇒ \(\sum_{\text{odd}}\frac1{n^2}=\frac{\pi^2}8\)

**讲解** 偶函数，\(c_n\) 是实数，只有 \(\cos\)。积分 \(\int_0^\pi x\cos nx\,dx=\frac{(-1)^n-1}{n^2}\) 是要背熟的分部积分结果之一（见公式表）。

长期极限是平均值 \(\frac\pi2\)；衰减最慢的是第一个非零的模式 \(n=1\)，衰减率 \(e^{-t}\)。

补充：这个答案和 PS6-26 里“两端绝热的杆，初始温度 \(x\)”完全一样。因为绝热杆的解用的是偶延拓，而 \(x\) 在 \([0,\pi]\) 上的偶延拓就是 \(|x|\)。
