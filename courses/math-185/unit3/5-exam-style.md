# Exam-style problems | new problems, modelled on the homework and the exams

## How to use this section
Each problem has the form, the difficulty and the traps of a real one. The code beside the answer button names its model, and the number after the code is the problem. All codes are from fall 2026:

- **PS3-26** is the homework of week 3.
- **E1-26** is midterm 1.

A code without “like” means that this is the problem itself.

Write a full solution on paper first: method and reason, the equation, the solution, a check. Then open the answer. More problems, with the whole course mixed, are in the [final review](https://sleepycloud-06.github.io/Notes/courses/math-185/final-review.html).

## [copy] What the keys look for
### Second order, homogeneous · 二阶齐次和初值
1. 特征方程，解出根，说明是哪种情况。
2. 写出通解。
3. 求 \(y'\)（重根和复根要用乘积法则）。
4. 代入 \(y(0)\)、\(y'(0)\)，解 \(c_1,c_2\)。
5. 需要时化成 \(A\sin(\omega t+\varphi)\)，象限写理由。

### Undetermined coefficients · 待定系数
1. 先求 \(y_h\)，写出特征根。
2. 外力拆成几项（叠加）。
3. 每项按表写猜测；和特征根重合就乘 \(t\)（二重根乘 \(t^2\)），写一句理由。
4. 代入，按项整理，列出系数方程。
5. \(y=y_p+y_h\)，再代初值。

## Common mistakes | 最常见的丢分点
- **重根：**\(\mathbf{w}\) 解的是 \((A-\lambda I)\mathbf{w}=\mathbf{v}\)，不是 \(=\mathbf 0\)；特征向量跟着 \(te^{\lambda t}\)。
- **相位：**只用 \(\tan\varphi\) 定相位，象限错。
- **待定系数：**三角外力只猜 \(\cos\)；多项式漏低次项；没检查重合；初值只代给 \(y_h\)。

## A 30-second check | after every problem
- 把 \(t=0\) 代进最终答案和它的导数：两个初值对不对？
- 特解：代回方程，至少检查一个系数。
- 无阻尼：周期是 \(\frac{2\pi}\omega\) 吗？有阻尼：长期趋于 0 吗？
- 外力的指数和特征根重合了吗？

## [practice] Problems
? Solve \(y''+4y'+4y=0\), \(y(0)=1\), \(y'(0)=2\). | like PS3-26 1(1)(2) · ★
: Double root \(-2\): \(y=(c_1+c_2t)e^{-2t}\); \(c_1=1\), \(c_2-2c_1=2\) ⇒ \(c_2=4\): \(y=(1+4t)e^{-2t}\).

**思路** PS3-26 第 1(ii) 题。临界阻尼，不振动，回到 0。

? General solution of \(y''+2y'+5y=e^{-t}\). | like PS3-26 2(1) · ★★
: \(y_p=Ae^{-t}\): \(A(1-2+5)=1\), \(A=\frac14\). Roots \(-1\pm2i\):

\[y=e^{-t}(c_1\cos2t+c_2\sin2t)+\tfrac14e^{-t}\]

**思路** \(-1\) 不是特征根（根是 \(-1\pm2i\)），所以不用乘 \(t\)。

? Write the form of \(y_p\) for (i) \(y''-3y'+2y=te^t\); (ii) \(y''-4y=e^{2t}+\cos t\). | like PS3-26 2 · ★★
: (i) roots 1, 2; 1 is a simple root: \(y_p=t(At+B)e^t\). (ii) roots \(\pm2\): \(y_p=Ate^{2t}+C\cos t+D\sin t\).

**思路** 每一部分外力分开判断是否重叠，然后叠加。

? Find a particular solution of \(y''+4y=\cos2t+8\). | like E1-26 2 · ★★★
: Superposition: for \(\cos2t\), resonance gives \(\frac14t\sin2t\); for 8, the constant \(2\).

\[y_p=\tfrac14t\sin2t+2\]

**思路** 共振公式 \(\frac{F_0}{2\omega}t\sin\omega t\)，\(F_0=1\)，\(\omega=2\)。常数项：\(4y=8\)。

? Find a particular solution of \(y''+4y=\cos2t\). | like E1-26 2(2) · ★★
: \(\pm2i\) are roots ⇒ guess \(t(A\cos2t+B\sin2t)\). Plug in: the \(t\) terms cancel and

\[y_p''+4y_p=-4A\sin2t+4B\cos2t\]

so \(A=0\), \(B=\frac14\):

\[y_p=\tfrac14t\sin2t\]

**思路** 共振：外力频率等于固有频率，猜测乘 \(t\)。

? Solve \(y''+y=\sin t\), \(y(0)=0\), \(y'(0)=0\). | like E1-26 2(3) · ★★★
: \(\pm i\) are roots ⇒ guess \(t(A\cos t+B\sin t)\). Plug in:

\[y_p''+y_p=-2A\sin t+2B\cos t=\sin t\]

so \(A=-\frac12\), \(B=0\): \(y_p=-\frac12t\cos t\).

\(y=-\frac12t\cos t+c_1\cos t+c_2\sin t\): \(y(0)=c_1=0\); \(y'(0)=-\frac12+c_2=0\) ⇒ \(c_2=\frac12\).

\[y=\tfrac12\sin t-\tfrac12t\cos t\]

**思路** 共振加初值。\(y_p'(0)=-\frac12\) 不为零，所以 \(c_2\) 要抵消它。
