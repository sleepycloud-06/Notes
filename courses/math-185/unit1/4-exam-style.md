# Exam-style problems | new problems, modelled on the homework and the exams

## How to use this section
Each problem has the form, the difficulty and the traps of a real one. The code beside the answer button names its model, and the number after the code is the problem. All codes are from fall 2026:

- **PS1-26** is the homework of week 1.
- **E1-26** is midterm 1.

A code without “like” means that this is the problem itself.

Write a full solution on paper first: method and reason, the equation, the solution, a check. Then open the answer. More problems, with the whole course mixed, are in the [final review](https://sleepycloud-06.github.io/Notes/courses/math-185/final-review.html).

## [copy] What the keys look for
### Separable equation · 可分离方程
1. 写出 \(g(x)h(y)\) 的分解。
2. 分离变量，注明“设 \(h(y)\ne0\)”。
3. 两边积分，只写一个 \(C\)；对数带绝对值。
4. 解出 \(y\)，常数重命名时写一句。
5. 检查 \(h(c)=0\) 的常数解，说明它是否包含在通解里。
6. 初值：由初值点决定正负号、去绝对值。

### Linear first-order equation · 一阶线性方程
1. 化成标准形式，写出 \(p\)、\(q\)。
2. \(I=e^{\int p}\)，化简（如 \(e^{2\ln x}=x^2\)）。
3. 写出 \((Iy)'=Iq\)。
4. 积分时加 \(C\)，再整体除以 \(I\)。
5. 初值最后代入。

### Mixing problem · 混合问题
1. 定义 \(y(t)\) 和单位。
2. 分别写出流入速率、体积 \(V(t)\)、罐内浓度、流出速率。
3. 列方程和初值。
4. 解，回答题目问的量（某时刻的值或长期极限），带单位。

## Common mistakes | 最常见的丢分点
- **漏常数解：**分离变量时除以了 \(h(y)\)，最后没有把 \(h(c)=0\) 的解加回来。
- **对数和符号：**\(\int\frac{dy}{a-y}=-\ln|a-y|\)；\(\ln|y|\) 不写绝对值会漏掉负解。
- **积分因子：**没先化标准形式；\(C\) 忘了除以 \(I\)。
- **混合问题：**流出用了流入的浓度；体积变化时浓度没写成 \(\frac{y}{V(t)}\)。

## A 30-second check | after every problem
- 把初值代进最终答案：对不对？
- 对答案求一次导，代回方程。
- 长期行为和平衡点的符号表是否一致？
- 混合问题：开始的值、长期的极限和单位说得通吗？

## [practice] Problems
? Solve the logistic equation \(y'=y(1-y)\), \(y(0)=\frac12\). | like PS1-26 1(1) · ★★
: \(\frac1{y(1-y)}=\frac1y+\frac1{1-y}\) (cover-up). Integrate:

\[\ln|y|-\ln|1-y|=x+C\]

so \(\frac{y}{1-y}=Ae^x\). \(y(0)=\frac12\): \(A=1\). Solve \(y=(1-y)e^x\):

\[y=\frac{e^x}{1+e^x}=\frac1{1+e^{-x}}\]

**Check:** \(y\to1\) as \(x\to\infty\), the attracting equilibrium.

**思路** 和 [2.4](#s2-c7) 完全同型，数字更简单。最后用平衡点检查长期行为。

? Solve \(y'=3y-y^2\), \(y(0)=6\). Where is the solution defined, and what is \(\lim_{x\to\infty}y\)? | like PS1-26 1(1)(2) · ★★★
: Separate and use cover-up: \(\frac1{y(3-y)}=\frac13\big(\frac1y+\frac1{3-y}\big)\), so

\[\ln\Big|\frac{y}{3-y}\Big|=3x+C,\qquad y=\frac3{1+ce^{-3x}}\]

\(y(0)=6\): \(1+c=\frac12\), so \(c=-\frac12\):

\[y=\frac3{1-\frac12e^{-3x}}\]

The denominator is 0 at \(e^{-3x}=2\), that is at \(x^*=-\frac{\ln2}3\approx-0.23\). The solution through \((0,6)\) lives on \(x\gt x^*\). It comes down from \(+\infty\) and tends to 3.

**Check:** \(y=6\gt3\), and there \(y'=3y-y^2\lt0\): it falls toward the equilibrium 3.

**思路** \(c\lt0\) 时分母会等于 0，这是和 \(c\gt0\) 的区别。初值在 \(x=0\)，所以取包含 0 的那一段区间。常数解 \(y=0\) 和 \(y=3\) 也要在通解里说明。

? Find the equilibria of \(y'=y^2-9\), decide which attract, and say where the solution with \(y(0)=0\) goes. | like PS1-26 2(b) · ★
: \(y^2-9=(y-3)(y+3)=0\) ⇒ \(y=\pm3\).

Signs: \(y\lt-3\): \(+\) ↑ · \(-3\lt y\lt3\): \(-\) ↓ · \(y\gt3\): \(+\) ↑.

So \(y=-3\) attracts and \(y=3\) repels. \(y(0)=0\) lies between them where \(y'\lt0\): \(y\to-3\).

**思路** 和 [1.7](#s1-c9) 同样的符号表。箭头都指向 \(-3\)，所以它是吸引的。

? \(T'=-k\big(T-R_0-\epsilon t\big)\). Write \(R=R_0+\epsilon t\) for the room temperature. Show that \(y=T-R\) satisfies an autonomous equation, and find \(\lim(T-R)\). | PS1-26 2(d)(e) · ★★
: \(y'=T'-\epsilon=-ky-\epsilon\): autonomous, equilibrium \(y^*=-\frac\epsilon k\), stable since the slope \(-k\lt0\). So \(T-R\to-\frac\epsilon k\).

**思路** PS1-26 第 2(d)(e) 题。室温在上升时，咖啡永远比室温低 \(\frac\epsilon k\)，追不上。

? Solve \(y'+2y=e^{-x}\), \(y(0)=0\). | like E1-26 2(1) · ★★
: \(I=e^{2x}\): \((e^{2x}y)'=e^{x}\) ⇒ \(e^{2x}y=e^x+C\) ⇒ \(y=e^{-x}+Ce^{-2x}\).

\(y(0)=0\): \(1+C=0\) ⇒ \(C=-1\).

\[y=e^{-x}-e^{-2x}\]

**思路** 标准的积分因子题。\(e^{2x}\cdot e^{-x}=e^x\)。

? (a) Solve \(F'+2F=5\sin t\), \(F(0)=-1\). (b) What does \(F\) do for large \(t\), and does this depend on \(F(0)\)? | like E1-26 2(1) · ★★
: (a) \(\mu=e^{2t}\): \((e^{2t}F)'=5e^{2t}\sin t\). By parts twice, \(\int5e^{2t}\sin t\,dt=e^{2t}(2\sin t-\cos t)\). So

\[F=2\sin t-\cos t+Ce^{-2t}\]

\(F(0)=-1+C=-1\) gives \(C=0\): \(F=2\sin t-\cos t\).

**Check:** \(F'+2F=(2\cos t+\sin t)+(4\sin t-2\cos t)=5\sin t\).

(b) It swings with amplitude \(\sqrt{2^2+1^2}=\sqrt5\). Another starting value only changes \(C\), and \(Ce^{-2t}\) dies out. So the long-time behavior does not depend on \(F(0)\).

**思路** 这个初值正好让 \(C=0\)，所以一开始就是稳定的振动。检查时直接代回方程，比检查积分快。
