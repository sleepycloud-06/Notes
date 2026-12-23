# Exam-style problems | new problems, modelled on the homework and the exams

## How to use this section
Each problem has the form, the difficulty and the traps of a real one. The code beside the answer button names its model, and the number after the code is the problem. All codes are from fall 2026:

- **PS5-26** is the homework of week 5.
- **E2-26** is midterm 2.

A code without “like” means that this is the problem itself.

Write a full solution on paper first: method and reason, the equation, the solution, a check. Then open the answer. More problems, with the whole course mixed, are in the [final review](https://sleepycloud-06.github.io/Notes/courses/math-185/final-review.html).

## [copy] What the keys look for
### Variation of parameters · 参数变易法
1. 化成标准形式，写出 \(f\)。
2. 写出 \(y_1,y_2\)，算 \(W\)。
3. 写出 \(c_1'=-\frac{y_2f}W\)、\(c_2'=\frac{y_1f}W\)，化简后积分。
4. \(y_p=c_1y_1+c_2y_2\)，删去齐次项。
5. 写出通解，有初值再定常数。

### Euler equation · 欧拉方程
1. 写出 \(a,b\) 和 \(r(r-1)+ar+b=0\)。
2. 按三种根写齐次解（\(t^r\ln t\)、\(t^\alpha\cos(\beta\ln t)\)）。
3. 有外力时先除以 \(t^2\)，再用参数变易法。

### Power series · 幂级数解
1. 写出每一项的求和并换指标，标明起点。
2. 单独写出低次方程（\(x^0\) 等）。
3. 写出递推公式，解出最大下标。
4. 从 \(a_0,a_1\) 算出要求的项，分成 \(y_1,y_2\)。
5. 能认出的函数写出名字。

## Common mistakes | 最常见的丢分点
- **参数变易法：**没化标准形式；\(c_1'\) 漏负号；\(W\) 算错。
- **欧拉方程：**把 \(r(r-1)\) 写成 \(r^2\)；重根时漏 \(\ln t\)。
- **幂级数：**换了幂次没换起点；漏 \(x^0\) 方程；递推解错了系数。

## A 30-second check | after every problem
- 特解：代回方程，至少检查一项。
- 参数变易法：方程先化成标准形式了吗？
- 级数解：把前三项代回方程，低次系数应为 0。
- \(a_0=y(0)\)，\(a_1=y'(0)\) 用对了吗？

## [practice] Problems
? Solve \(y''-4y=0\), \(y(0)=0\), \(y'(0)=2\) by power series and identify the sum. | like E2-26 1 · ★
: \(\displaystyle a_{n+2}=\frac{4a_n}{(n+2)(n+1)}\); \(a_1=2\), \(a_3=\frac43\), \(a_5=\frac4{15}\); even terms 0:

\[y=2x+\frac43x^3+\frac4{15}x^5+\dots=\sinh2x\]

**思路** 和期中二第 1 题同一类。\(\sinh2x=\sum\frac{(2x)^{2k+1}}{(2k+1)!}\)。特征方程 \(r=\pm2\) 也给出 \(\sinh2x\)。

? \(y''-x^2y=0\): find the recursion and \(y_1\), \(y_2\) up to \(x^9\). | like PS5-26 1(7) · ★★★
: \(x^0\): \(2a_2=0\). \(x^1\): \(6a_3=0\). For \(n\ge2\): \(\displaystyle a_{n+2}=\frac{a_{n-2}}{(n+2)(n+1)}\).

\[y_1=1+\frac{x^4}{12}+\frac{x^8}{672}+\dots\] \[y_2=x+\frac{x^5}{20}+\frac{x^9}{1440}+\dots\]

**思路** \(x^2y\) 从 \(n=2\) 开始，所以 \(x^0\) 和 \(x^1\) 两个方程要单独写。递推跳 4 步。

? Which method fits? (a) \(y''+4y=te^{2t}\) (b) \(y''+4y=\tan2t\) (c) \(y''+ty=0\) (d) \(t^2y''+5ty'+4y=0\) | like PS5-26 2(1) · ★
:
- (a) undetermined coefficients: \((A+Bt)e^{2t}\)
- (b) variation of parameters: \(\tan\) is not in the table
- (c) power series ([13.4](#s3-c5))
- (d) Euler: \(r^2+4r+4=0\), \(y=C_1t^{-2}+C_2t^{-2}\ln t\)

**思路** 只看两点：系数是不是常数（或欧拉型）；外力是不是多项式、指数、正余弦及其乘积。

? Which method: (i) \(y''+4y=te^{2t}\); (ii) \(y''+4y=\frac1t\); (iii) \(t^2y''-ty'+y=t\)? | like PS5-26 2(1) · ★
: (i) undetermined coefficients, \(y_p=(At+B)e^{2t}\); (ii) variation of parameters; (iii) Euler for \(y_h\) (double root \(r=1\): \(t\), \(t\ln t\)), then variation of parameters with \(f=\frac1t\).

**思路** 待定系数法只适用于常系数方程，而且外力只能是多项式、指数、正弦余弦以及它们的乘积。

? Find a particular solution of \(y''+y=\tan t\), \(|t|\lt\frac\pi2\). | like PS5-26 2(2)–(4) · ★★
: \(W=1\). \(u_1'=-\sin t\tan t=\cos t-\sec t\), so \(u_1=\sin t-\ln(\sec t+\tan t)\); \(u_2'=\sin t\), so \(u_2=-\cos t\).

\[y_p=-\cos t\,\ln(\sec t+\tan t)\]

**思路** \(-\frac{\sin^2t}{\cos t}=-\frac{1-\cos^2t}{\cos t}\) \(=\cos t-\sec t\)。\(\sin t\cos t\) 的两项互相抵消。

? (a) Solve \(y''+4y=4\sec2t\), \(y(0)=y'(0)=0\), for \(|t|\lt\frac\pi4\). (b) Does \(y\) stay bounded as \(t\to\frac\pi4^-\)? Does \(y'\)? | like PS5-26 2(5)(6) · ★★★
: (a) \(y_1=\cos2t\), \(y_2=\sin2t\), \(W=2\), \(f=4\sec2t\):

\[c_1=-\int\frac{\sin2t\cdot4\sec2t}2\,dt=\ln(\cos2t)\] \[c_2=\int\frac{\cos2t\cdot4\sec2t}2\,dt=2t\]

\[y_p=\cos2t\,\ln(\cos2t)+2t\sin2t\]

\(y_p(0)=0\) and \(y_p'(0)=0\), so this is already the solution.

(b) Put \(s=\cos2t\to0^+\). Then \(s\ln s\to0\), and \(y\to0+\frac\pi2\cdot1=\frac\pi2\): bounded.

\[y'=-2\sin2t\,\ln(\cos2t)+4t\cos2t\to+\infty\]

because \(\ln(\cos2t)\to-\infty\). So \(y'\) is not bounded.

**思路** 和 \(y''+y=\sec t\) 同样的步骤，注意 \(W=2\)。有界性用 \(s\ln s\to0\) 说明。求 \(y'\) 时有两项 \(\sin2t\) 正好抵消，只剩一个 \(\ln\) 项发散。
