# Exam-style problems | new problems, modelled on the homework and the exams

## How to use this section
Each problem has the form, the difficulty and the traps of a real one. The code beside the answer button names its model, and the number after the code is the problem. All codes are from fall 2026:

- **PS5-26** is the homework of week 5.
- **PS6-26** is the homework of week 6.
- **PS8-26** is the last homework, called “Week 8&9”.
- **E2-26** is midterm 2.

A code without “like” means that this is the problem itself.

Write a full solution on paper first: method and reason, the equation, the solution, a check. Then open the answer. More problems, with the whole course mixed, are in the [final review](https://sleepycloud-06.github.io/Notes/courses/math-185/final-review.html).

## [copy] What the keys look for
### Separation of variables · 分离变量
1. 代入 \(u=XT\)，写出两边等于 \(\lambda\) 的理由。
2. 写出 \(X\)、\(T\) 的方程和 \(X\) 的边界条件。
3. 三种情况都写，说明哪些只有零解。
4. 写出 \(\lambda_n\)、\(X_n\)、\(T_n\)，叠加。

### Heat equation · 热方程
1. 边界值非零：先求稳态 \(y\)，令 \(w=u-y\)。
2. 通解；绝热时写出常数项 \(\frac{a_0}2\)。
3. 初始条件 → 正弦或余弦系数；已经是正弦和的直接读出。
4. 写出最终答案和长期行为。

### Fourier coefficients · 傅里叶系数
1. 写出周期和 \(L\)；先判断奇偶。
2. \(a_0\) 单独算。
3. 分段积分，分部积分写清楚。
4. 用 \(\cos n\pi=(-1)^n\) 化简，按奇偶分情况。
5. 写出级数和前几项；求和题先说明该点收敛到什么。

### Wave equation · 波动方程
1. 写出 \(v\)、\(L\)、\(\omega_n\) 和通解。
2. \(a_n\) 来自 \(f\)。
3. \(b_n\omega_n\) 来自 \(g\)，写出除以 \(\omega_n\) 的一步。
4. 写出最终级数。

### Complex Fourier series · 复傅里叶级数
1. 写出 \(c_n\) 公式（\(e^{-inx}\)）。
2. \(c_0\) 单独算。
3. 化简 \(e^{\pm in\pi}=(-1)^n\)、\(\frac1i=-i\)。
4. 需要时换算成 \(a_n,b_n\) 作检查。

## Common mistakes | 最常见的丢分点
- **分离变量：**只写 \(\lambda\lt0\) 一种情况；把初始条件当成边界条件转移给 \(X\)。
- **热方程：**绝热时漏 \(\frac{a_0}2\)；非零边界没先减稳态；指数里漏 \(\alpha^2\) 或 \(L^2\)。
- **傅里叶系数：**把周期当成 \(L\)；用一般公式代 \(n=0\)；分部积分符号错。
- **波动方程：**\(b_n\) 忘了除以 \(\omega_n\)。
- **复级数：**指数漏负号；\(c_0\) 没单独算；\(b_n=-2\,\mathrm{Im}\,c_n\) 漏负号。

## A 30-second check | after every problem
- \(t=0\) 时是否等于 \(f\)？边界上是否满足条件？
- 奇函数不应有 \(a_n\)，偶函数不应有 \(b_n\)；代 \(n=1\) 粗算一次。
- 常数项等于一个周期上的平均值吗？
- 长期行为：热方程趋于 0、平均值或稳态；波动方程的周期是 \(\frac{2L}v\)。

## [practice] Problems
? \(u_t=3u_{xx}\), \(u(0,t)=u(\pi,t)=0\), \(u(x,0)=4\sin2x-\sin5x\). | like E2-26 2(2) · ★
:
\[u=4e^{-12t}\sin2x-e^{-75t}\sin5x\]

**思路** \(\alpha^2=3\)，第 \(n\) 个模态衰减为 \(e^{-3n^2t}\)。初值已经是正弦的和，直接读系数。

? \(u_t=u_{xx}\), insulated ends on \([0,\pi]\), \(u(x,0)=1+\cos^2x\). Find \(u\) and the limit. | like PS6-26 1 · ★★
: \(1+\cos^2x=\frac32+\frac12\cos2x\), already a cosine series:

\[u=\tfrac32+\tfrac12e^{-4t}\cos2x\to\tfrac32\]

**思路** 先用倍角公式化成余弦的和。极限 \(\frac32\) 是初始温度的平均值。

? Steady states: (i) \(u_t=u_{xx}\), \(u(0)=2\), \(u(L)=5\); (ii) \(u_t=u_{xx}-u\), \(u(0)=1\), \(u(L)=0\). | like PS5-26 1(2) · ★★
: (i) \(y''=0\): \(y=2+\frac{3x}L\).

(ii) \(y''=y\): \(y=Ae^x+Be^{-x}\) with the end values gives \(\displaystyle y=\frac{\sinh(L-x)}{\sinh L}\).

**思路** (ii) 是 PS5-26 第 1(2) 题。用 \(\sinh(L-x)\) 直接满足 \(y(L)=0\)，再除以 \(\sinh L\) 使 \(y(0)=1\)。

? \(u_t=u_{xx}\), \(u(0,t)=0\), \(u_x(\pi,t)=0\), \(u(x,0)=\sin\frac x2+\sin\frac{5x}2\). | like PS6-26 1(4) · ★★★
: \(X(0)=0\) ⇒ \(X=\sin kx\); \(X'(\pi)=k\cos k\pi=0\) ⇒ \(k=\frac{2n-1}2\). The data are the modes \(k=\frac12\) and \(k=\frac52\):

\[u=e^{-t/4}\sin\tfrac x2+e^{-25t/4}\sin\tfrac{5x}2\]

**思路** 一端固定、一端绝热。本征值是 \(k^2=\frac14,\frac94,\frac{25}4,\dots\)，衰减率是 \(e^{-k^2t}\)。

? Which series goes with (i) fixed ends, (ii) insulated ends, (iii) a ring? | like PS6-26 1(5) · ★
: (i) sine series (odd extension); (ii) cosine series (even extension), including the constant; (iii) the full series on \([-\pi,\pi]\), real or complex.

**思路** 本征函数决定级数：\(\sin nx\) 在端点为 0，\(\cos nx\) 的导数在端点为 0，环上两者都要。

? \(f=1\) on \([0,\pi]\): find the sine series and the cosine series. What does \(x=\frac\pi2\) give? | like PS6-26 1(2) · ★★
: \(b_n=\frac2\pi\cdot\frac{1-(-1)^n}{n}\): \(\displaystyle 1=\frac4\pi\sum_{\text{odd}}\frac{\sin nx}{n}\) for \(0\lt x\lt\pi\). The cosine series is just \(1\).

At \(x=\frac\pi2\), \(\sin\frac{n\pi}2=1,-1,1,\dots\) for \(n=1,3,5,\dots\): \(1-\frac13+\frac15-\dots=\frac\pi4\).

**思路** 常数的偶延拓还是常数，所以余弦级数只有一项。正弦级数在 \(x=0,\pi\) 两端给 0。

? \(f=\cos x\) on \([0,\pi]\): write \(F_o\) and find the sine series. | like E2-26 2(4) · ★★★
: \(F_o(x)=-\cos x\) for \(-\pi\le x\lt0\). With \(\cos x\sin nx\) \(=\frac12[\sin(n+1)x+\sin(n-1)x]\): \(b_1=0\), \(b_n=0\) for odd \(n\), and for even \(n\)

\[b_n=\frac2\pi\cdot\frac{2n}{n^2-1}=\frac{4n}{\pi(n^2-1)}\]

**思路** 积化和差后分别积分，\(n=1\) 要单独看（\(\sin0x=0\)）。奇延拓在 0 处从 \(-1\) 跳到 1，所以这个正弦级数在 \(x=0\) 收敛到 0。

? For \(f=x\) on \([0,\pi]\), what do the sine and cosine series give at \(x=\pi\), and why? | PS6-26 1(2c) · ★★
: Cosine series: \(\pi\), since the even extension \(|x|\) is continuous at \(\pi\). Sine series: \(0\), since the odd extension jumps from \(\pi\) to \(-\pi\) at \(x=\pi\) and the series gives the average.

**思路** PS6-26 第 1(2c) 题。先画出两种延拓再判断，比直接看级数可靠。

? Insulated ends: \(u_t=u_{xx}\), \(u_x(0,t)=u_x(\pi,t)=0\), \(u(x,0)=x\). | PS6-26 1(5) · ★★
: \(X'(0)=X'(\pi)=0\): \(\lambda=0\) gives \(X_0=1\); \(\lambda=-n^2\) gives \(X_n=\cos nx\). \(T_n=e^{-n^2t}\).

Cosine coefficients of \(x\): \(a_0=\pi\), \(a_n=\frac{2((-1)^n-1)}{\pi n^2}\).

\[u=\frac\pi2-\frac4\pi\sum_{n\text{ odd}}\frac{e^{-n^2t}\cos nx}{n^2}\]

\(u\to\frac\pi2\), the average of \(x\) on \((0,\pi)\).

**思路** 绝热用余弦，\(\lambda=0\) 的常数解不能漏。

? \(f=1\) on \(|x|\lt a\) (\(0\lt a\lt\pi\)), 0 elsewhere on \([-\pi,\pi]\). Find \(c_n\), check \(c_n=\hat g(n)/2\pi\), and find the ring limit. | like PS8-26 4 · ★★★
: \(c_0=\frac{2a}{2\pi}=\frac a\pi\); \(\displaystyle c_n=\frac1{2\pi}\cdot\frac{e^{-ina}-e^{ina}}{-in}=\frac{\sin na}{\pi n}\).

\(\displaystyle \hat g(y)=\frac{2\sin ay}{y}\), so \(\displaystyle \frac{\hat g(n)}{2\pi}=\frac{\sin na}{\pi n}=c_n\) ✓ (and \(\frac{\hat g(0)}{2\pi}=\frac a\pi=c_0\)).

Ring: \(u\to c_0=\frac a\pi\), the fraction of the ring that started at temperature 1.

**思路** PS8-26 第 4 题是 \(a=\frac\pi2\) 的情况。两个积分其实是同一个积分，所以 \(c_n\) 就是 \(\hat g\) 在整数点的取样再除以 \(2\pi\)。
