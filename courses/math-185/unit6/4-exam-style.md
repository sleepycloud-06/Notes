# Exam-style problems | new problems, modelled on the homework and the exams

## How to use this section
Each problem has the form, the difficulty and the traps of a real one. The code beside the answer button names its model, and the number after the code is the problem. All codes are from fall 2026:

- **PS8-26** is the last homework, called “Week 8&9”.
- **F26** is the final.

A code without “like” means that this is the problem itself.

Write a full solution on paper first: method and reason, the equation, the solution, a check. Then open the answer. More problems, with the whole course mixed, are in the [final review](https://sleepycloud-06.github.io/Notes/courses/math-185/final-review.html).

## [copy] What the keys look for
### A Fourier transform · 计算傅里叶变换
1. 写出定义 \(\hat f(s)=\int f(x)e^{-isx}dx\)。
2. 按 \(f\) 的分段把积分拆开（\(|x|\) 要分 \(x\lt0\)、\(x\gt0\)）。
3. 代上下限时写一句为什么 \(\pm\infty\) 处为 0（“因为 \(e^{-ax}\to0\)”）。
4. 用 \(e^{i\theta}\pm e^{-i\theta}\) 化成 \(\sin\)、\(\cos\)。
5. 单独写出 \(s=0\) 的值。
6. 用奇偶性检查：偶函数 → 实数，奇函数 → 纯虚数。

### Rules and δ integrals · 用性质求变换、δ 积分
1. 写出你用的已知变换对（比如 \(e^{-|x|}\to\frac{2}{1+s^2}\)）。
2. 写出用的是哪条性质（求导、乘 \(x\)、平移、调制）。
3. δ 积分：写“尖峰在 \(t=t_0\)，在/不在积分区间内”，再给答案。

### A PDE on the whole line · 整条直线上的 PDE
1. 只对 \(x\) 做傅里叶变换，写出 \(\hat u\) 满足的 ODE。
2. 说明 \(y\) 在这个 ODE 里是常数，解出 \(\hat u\)。
3. 变换初始条件，确定常数。
4. 逆变换：用平移、高斯变换对或卷积，写出每一步的依据。
5. 代回 \(t=0\) 检查初始条件。

## Common mistakes | 最常见的丢分点
- **符号和 \(2\pi\)：**变换用 \(e^{-isx}\)，逆变换用 \(e^{+isx}\) 和 \(\frac1{2\pi}\)。\(\widehat{xf}=+i\hat f'\)，\(\mathcal L[tf]=-F'\)。
- **\(s=0\) 没讨论：**答案里有 \(\frac1s\) 时，要写出 \(s=0\) 的值。
- **答案没化简：**题目要实函数时，不要留下 \(e^{ix}\)；用欧拉公式化成 \(\sin\)、\(\cos\)。
- **理由没写：**“上限为 0 因为……”、“积分号下求导”、“\(y\) 视为常数”，这些一句话的理由经常是步骤分。

## A 30-second check | after every problem
- \(\hat f(0)=\int f\,dx\)（面积）对不对？
- 偶函数的变换是实数，奇函数的变换是纯虚数。
- PDE：\(t=0\) 时是否回到初始条件？
- 热方程：总热量 \(\hat u(0,t)\) 不随时间变。

## [practice] Problems
? Find \(\hat f\) for \(f=2\) on \(|x|\le3\), \(0\) otherwise. | like PS8-26 1(1a) · ★
:
\[\begin{aligned}\hat f(y)&=\int_{-3}^{3}2e^{-ixy}dx=2\cdot\frac{e^{-3iy}-e^{3iy}}{-iy}\\&=\frac{4\sin3y}{y}\end{aligned}\]

\(\hat f(0)=12\), the area \(2\times6\).

**思路** 2 倍的方块函数，半宽 3。最后单独写 \(\hat f(0)\)。

? \(f=e^{-x}\) for \(x\ge0\), \(f=0\) for \(x\lt0\). Find \(\hat f\), then the transform of \(f(x-2)\). | like PS8-26 1(1a) · ★★
:
\[\hat f(y)=\int_0^\infty e^{-(1+iy)x}dx=\frac1{1+iy}\]

(the term at \(\infty\) vanishes since \(|e^{-(1+iy)x}|=e^{-x}\)). By the shift rule, \(\displaystyle f(x-2)\to\frac{e^{-2iy}}{1+iy}\).

**思路** 既不是奇函数也不是偶函数，所以变换是复数，既有实部又有虚部。平移只乘相位因子。

? Using \(\widehat{e^{-x^2}}=\sqrt\pi\,e^{-y^2/4}\), find the transform of \(x\,e^{-x^2}\) in two ways. | like PS8-26 1(1) · ★★
: Rule \(xf\to i\hat f\,'\):

\[i\frac{d}{dy}\big(\sqrt\pi e^{-y^2/4}\big)=-\frac{i\sqrt\pi\,y}{2}e^{-y^2/4}\]

Rule \(f'\to iy\hat f\): \((e^{-x^2})'=-2x e^{-x^2}\), so \(-2\,\widehat{xe^{-x^2}}=iy\sqrt\pi e^{-y^2/4}\), the same answer.

**思路** 两个性质给出同一个结果，正好互相检查。

? The triangle \(f=1-|x|\) for \(|x|\le1\) (0 otherwise): find \(f''\) as a sum of \(\delta\)'s and use it to get \(\hat f\). | like PS8-26 1(1b) · ★★★
: \(f'=1\) on \((-1,0)\), \(-1\) on \((0,1)\), 0 outside. Its jumps: \(+1\) at \(-1\), \(-2\) at 0, \(+1\) at 1:

\[f''=\delta(x+1)-2\delta(x)+\delta(x-1)\] \[(iy)^2\hat f=e^{iy}-2+e^{-iy}=2\cos y-2\] \[\hat f(y)=\frac{2(1-\cos y)}{y^2},\qquad\hat f(0)=1\]

**思路** 三角形本身连续，但它的导数是阶梯函数，有三个跳跃。对导数再用一次跳跃规则，变换就不用积分了。检查：\(y\to0\) 时 \(1-\cos y\approx\frac{y^2}2\)，结果趋于 1，等于三角形的面积。

? Transform the heat equation \(u_t=\alpha^2u_{xx}\), \(u(x,0)=f(x)\), in \(x\) and find \(\hat u(y,t)\). What happens to high frequencies? | like PS8-26 1(2a) · ★★
:
\[\hat u_t=\alpha^2(iy)^2\hat u=-\alpha^2y^2\,\hat u\]

So \(\hat u=C(y)e^{-\alpha^2y^2t}\), and \(t=0\) gives \(C(y)=\hat f(y)\):

\[\hat u(y,t)=\hat f(y)\,e^{-\alpha^2y^2t}\]

The factor \(e^{-\alpha^2y^2t}\) kills large \(|y|\) fastest, so the temperature profile gets smoother, just like \(e^{-\alpha^2n^2t}\) in the finite-rod series. Since \(e^{-\alpha^2y^2t}\) is the transform of the heat kernel, the convolution rule gives \(u=G*f\).

**思路** 和 L22 热身一样，只是初始条件变成 \(\hat f\)。对 \(t\) 是一阶 ODE。

? Solve \(u_t=u_{xx}\) on \(\mathbb R\) with \(u(x,0)=e^{-x^2}\). | F26 3(3) · ★
:
\[\hat u=\sqrt\pi\,e^{-y^2/4}e^{-y^2t}=\sqrt\pi\,e^{-y^2(1+4t)/4}\]

so \(b=\frac1{1+4t}\):

\[u=\frac{1}{\sqrt{1+4t}}\,e^{-x^2/(1+4t)}\]

Total heat \(\sqrt\pi\).

**思路** 结果框公式中 \(a=1\)、\(\alpha=1\)。

? Solve \(u_t=u_{xx}\) on \(\mathbb R\) with \(u(x,0)=e^{-2x^2}\). | like PS8-26 1(2b)–(2d) · ★★★
:
\[\begin{aligned}\hat u&=\sqrt{\tfrac\pi2}\,e^{-y^2/8}\,e^{-y^2t}\\&=\sqrt{\tfrac\pi2}\,e^{-y^2(1+8t)/8}\end{aligned}\]

Choose \(b\) with \(\frac1{4b}=\frac{1+8t}8\), that is \(b=\frac2{1+8t}\). Since \(e^{-bx^2}\) has transform \(\sqrt{\pi/b}\,e^{-y^2/4b}\),

\[\hat u=\sqrt{\tfrac b2}\cdot\widehat{e^{-bx^2}}=\frac1{\sqrt{1+8t}}\,\widehat{e^{-bx^2}}\] \[u(x,t)=\frac1{\sqrt{1+8t}}\,e^{-2x^2/(1+8t)}\]

**Check:** \(u(x,0)=e^{-2x^2}\), and \(\int u\,dx=\sqrt{\pi/2}\) for all \(t\).

**思路** \(\hat f\) 用 \(a=2\) 的高斯；乘 \(e^{-y^2t}\) 以后，把结果凑成某个 \(e^{-bx^2}\) 的变换的常数倍。

? \(u_t=u_{xx}\), \(u(x,0)=3\) for \(|x|\le1\), 0 otherwise. Write \(\hat u(y,t)\) (do not invert) and the total heat. | like PS8-26 1(2f) · ★★
:
\[\hat u(y,t)=\frac{6\sin y}{y}\,e^{-y^2t}\]

Total heat \(=\hat u(0,t)=\lim_{y\to0}\frac{6\sin y}{y}=6\), which is \(\int u(x,0)\,dx\).

**思路** 和 PS8-26 第 1(2f) 题同一类。总热量就是初始面积 \(3\times2\)。

? Heat with loss: \(u_t=u_{xx}-u\) on \(\mathbb R\), \(u(x,0)=e^{-x^2/4}\). Find \(u\) and the total heat. | like PS8-26 1(2) · ★★★
: \(\partial_t\hat u=-(y^2+1)\hat u\), so \(\hat u=\hat u(y,0)\,e^{-t}e^{-y^2t}\). The factor \(e^{-t}\) does not depend on \(y\), so it passes through the inverse transform:

\[u=e^{-t}\cdot\frac{e^{-x^2/(4(1+t))}}{\sqrt{1+t}}\]

Total heat \(=\hat u(0,t)=2\sqrt\pi\,e^{-t}\): it decays, because \(-u\) removes heat.

**思路** 多出来的 \(-u\) 项在变换后变成 \(-\hat u\)，只多乘一个 \(e^{-t}\)。这和 PS5-26 第 1 题的“散热”项是同一个意思，只是这里在整条直线上。

? \(u_{tt}=9u_{xx}\), \(u(x,0)=\frac1{1+x^2}\), \(u_t(x,0)=0\). Find \(u\) and \(u(0,t)\). | like PS8-26 1(2) · ★★
:
\[\begin{aligned}u={}&\frac{1/2}{1+(x-3t)^2}\\&+\frac{1/2}{1+(x+3t)^2}\end{aligned}\]

\(u(0,t)=\frac1{1+9t^2}\).

**思路** \(v=3\)，没有初速度，直接用达朗贝尔公式。
