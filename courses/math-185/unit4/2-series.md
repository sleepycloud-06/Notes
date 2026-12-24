# Solutions as power series | Lecture 12 · 幂级数解

## The plan of this lecture | 12.0
- **Question:** How do we solve a linear ODE whose coefficients depend on \(x\) and which is not an Euler equation?

1. warm-up: Euler + variation of parameters + Green's function
2. the idea: \(y=\sum a_nx^n\), match every power
3. shifting indices: the conversion table
4. the recipe
5. \(y''+9y=0\): two chains
6. \(y''-6y'+9y=0\): a three-term recursion

### 讲解: 这一讲的思路
常系数方程有特征方程，欧拉方程可以猜 \(t^r\)，但像 \(y''-xy=0\) 这样的方程两种都不行。幂级数法是通用的办法：把解设成 \(\sum a_nx^n\)，未知数变成无穷多个系数，方程给出它们之间的递推关系。

这一讲先用两个已经会解的常系数方程练习方法，好检查答案；下一讲再用到真正需要它的方程上。

## Warm-up: \(t^2y''+ty'-4y=16t^2\ln t\) | 12.1 ★★★
① Euler: \(r(r-1)+r-4=r^2-4\) ⇒ \(y_1=t^{-2}\), \(y_2=t^2\)

② standard form: \(f=16\ln t\); \(W=t^{-2}\cdot2t-(-2t^{-3})\cdot t^2=\frac4t\)

③ \(\displaystyle c_1'=-\frac{t^2\cdot16\ln t}{4/t}=-4t^3\ln t\)

\(c_1=-t^4\ln t+\frac{t^4}4\) (by parts)

④ \(\displaystyle c_2'=\frac{t^{-2}\cdot16\ln t}{4/t}=\frac{4\ln t}t\) ⇒ \(c_2=2(\ln t)^2\)

⑤ \(y_p=c_1t^{-2}+c_2t^2\); drop the homogeneous \(\frac{t^2}4\):

\[y_p=-t^2\ln t+\frac{t^2}4+2t^2(\ln t)^2\]

!copy **Particular solution:** \(y_p=2t^2(\ln t)^2-t^2\ln t\)

⑥ Green's function ([11.10](#s1-c13)) with \(W(s)=\frac4s\):

\[G(t,s)=\frac{t^2}{4s}-\frac{s^3}{4t^2}\]

**Careful:** the notes (p. 59) write the \(c_2\) integrand as \(\frac s4\cdot16\ln s\); it is \(\frac1{4s}\cdot16\ln s\). Their \(c_1\), \(c_2\) and \(y_p\) are right.

### 讲解: 两个方法的综合题
这是 L11 两个方法的综合题。① 欧拉方程，特征方程 \(r^2-4=0\)。② 除以 \(t^2\) 后 \(f=16\ln t\)，不是 \(16t^2\ln t\)。

③ \(\int t^3\ln t\,dt\) 分部积分：\(u=\ln t\)，\(dv=t^3dt\)，得 \(\frac{t^4\ln t}4-\frac{t^4}{16}\)，乘 \(-4\)。④ \(\int\frac{\ln t}t\,dt=\frac{(\ln t)^2}2\)（换元 \(u=\ln t\)）。⑤ \(\frac{t^2}4\) 是齐次解 \(y_2\) 的倍数，删掉。

⑥ 把 \(y_1(s)=s^{-2}\)、\(y_2(t)=t^2\) 等代入 [11.10](#s1-c13) 的公式，分子除以 \(\frac4s\) 就是乘 \(\frac s4\)。

## The idea | 12.2
- **Assume:** \(y=\sum_{n\ge0}a_nx^n\) with unknown coefficients

① plug into the ODE and rewrite everything as one sum \(\sum(\cdots)\,x^n\)

!copy **Key fact:** a power series equals 0 for all \(x\) \(\Leftrightarrow\) every coefficient is 0

② so: one equation for each power \(x^n\) ⇒ a **recursion** for \(a_n\)

③ \(a_0=y(0)\) and \(a_1=y'(0)\) stay free: the two constants of a second-order equation

### 讲解: 无穷多个未知数的待定系数法
可以把它看成“有无穷多个未知数的待定系数法”。代入以后，方程左边是一个幂级数，右边是 0。一个幂级数恒等于 0，当且仅当每个系数都是 0，所以“方程成立”变成“每个 \(x^n\) 的系数为 0”，由此得到系数之间的递推公式。

二阶方程的通解有两个任意常数，在这里就是 \(a_0\) 和 \(a_1\)：递推公式决定不了它们，它们决定后面所有的系数。

## Shifting indices | 12.3
- **Goal:** write every term with the power **exactly \(x^n\)**, so the sums can be added

① example: \(y''=\sum_{n\ge2}n(n-1)a_nx^{n-2}\); replace \(n\) by \(n+2\):

\[y''=\sum_{n\ge0}(n+2)(n+1)\,a_{n+2}\,x^n\]

| Term | As \(\sum(\cdots)x^n\) |
|---|---|
| \(y\) | \(\sum_{n\ge0}a_nx^n\) |
| \(y'\) | \(\sum_{n\ge0}(n+1)a_{n+1}x^n\) |
| \(y''\) | \(\sum_{n\ge0}(n+2)(n+1)a_{n+2}x^n\) |
| \(xy\) | \(\sum_{n\ge1}a_{n-1}x^n\) |
| \(x^2y\) | \(\sum_{n\ge2}a_{n-2}x^n\) |
| \(xy'\) | \(\sum_{n\ge0}n\,a_nx^n\) |
| \(x^2y''\) | \(\sum_{n\ge0}n(n-1)a_nx^n\) |

!copy **Rule:** to turn \(x^{n-2}\) into \(x^n\): replace \(n\) by \(n+2\) everywhere and lower the start by 2

### 讲解: 让每个求和都是同一个幂次
只有所有求和的幂次都是同一个 \(x^n\)，才能合并成一个求和、读出“\(x^n\) 的系数”。换指标就是做这件事。口诀：**幂次统一成 \(x^n\)，下标和起点跟着变**。

表格的后两行（\(xy'\)、\(x^2y''\)）幂次本来就是 \(x^n\)，不用换指标；它们的前一两项是 0，所以从 \(n=0\) 开始写也没关系。\(xy\) 和 \(x^2y\) 不一样，它们**真的**从 \(n=1\)、\(n=2\) 开始，这会产生下面要单独处理的低次方程。

## The recipe | 12.4
**Series solution**

1. convert every term with the table
2. a sum that starts later (like \(xy\)): write the \(x^0\) equation (and \(x^1\) if needed) separately
3. general \(n\): total coefficient of \(x^n\) = 0; solve for the **highest index**: the recursion
4. \(a_0\), \(a_1\) free; compute several coefficients
5. group by \(a_0\) and \(a_1\): \(y=a_0y_1+a_1y_2\); name the functions if you can

**Careful:** shifting the power but not the starting index; skipping the separate \(x^0\) equation.

### 讲解: 低次项要单独写
第 2 步最容易漏。例如 \(y''\) 的求和从 \(n=0\) 开始，\(xy\) 从 \(n=1\) 开始：\(n=0\) 那一项只有 \(y''\) 有贡献，要单独写成一个方程（[13.2](#s3-c3) 的艾里方程就是这样得到 \(a_2=0\) 的）。

第 3 步解出下标最大的系数，比如 \(a_{n+2}=\cdots\)，这样才能从 \(a_0,a_1\) 一步步往后算。

第 5 步：令 \(a_0=1,a_1=0\) 得到 \(y_1\)，令 \(a_0=0,a_1=1\) 得到 \(y_2\)，两者独立，通解是它们的组合。

## Power series to recognize | tool T10
!copy **Know these by sight:** \[e^x=\sum_{n\ge0}\frac{x^n}{n!}\] \[\cos x=\sum_{n\ge0}\frac{(-1)^nx^{2n}}{(2n)!}\] \[\sin x=\sum_{n\ge0}\frac{(-1)^nx^{2n+1}}{(2n+1)!}\]

- **Clues:** \(n!\) ⇒ exponential · even powers, \((2n)!\), alternating ⇒ \(\cos\) · odd powers, \((2n+1)!\), alternating ⇒ \(\sin\)
- **Facts:** \(y=\sum a_nx^n\) ⇒ \(a_0=y(0)\), \(a_1=y'(0)\)

Used in [12.5](#s2-c7), [12.6](#s2-c8), [13.1](#s3-c2)

### 讲解: 看分母认函数
幂级数解算出系数以后，题目常问“这是什么函数”。看分母：有 \(n!\) 想到指数函数；只有偶次幂、正负交替、分母 \((2n)!\) 想到余弦；只有奇次幂、分母 \((2n+1)!\) 想到正弦。比如系数是 \(\frac{3^n}{n!}\)，就是 \(e^{3x}\)。

\(a_0=y(0)\)、\(a_1=y'(0)\) 这一点回答了“\(a_0\)、\(a_1\) 怎么知道”：没有初值时它们就是两个任意常数，给了初值就直接读出来。

## Example 1: \(y''+9y=0\) | 12.5 ★★ · lecture notes
① both sums start at \(n=0\):

\[\sum_{n\ge0}\big[(n+2)(n+1)a_{n+2}+9a_n\big]x^n=0\]

② recursion

\[a_{n+2}=\frac{-9\,a_n}{(n+2)(n+1)}\]

③ it jumps by 2: even coefficients from \(a_0\), odd from \(a_1\)

\[\begin{aligned}a_{2k}&=\frac{(-1)^k3^{2k}}{(2k)!}\,a_0\\a_{2k+1}&=\frac{(-1)^k3^{2k}}{(2k+1)!}\,a_1\end{aligned}\]

!copy **General solution:** \(y=a_0\cos3x+\frac{a_1}3\sin3x\)

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="513" viewBox="0 0 360 513" role="img" aria-label="Partial sums of the power series of cos 3x with 4 and with 9 terms: more terms follow the cosine further from 0" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">4 terms (degree 6)</text><g transform="translate(0 20)"><defs><clipPath id="clip13-series0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−3</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−1</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">3</text><path d="M46 190L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="194" fill="var(--muted)" font-size="12.5" text-anchor="end">−3</text><path d="M46 160.3L348 160.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="164.3" fill="var(--muted)" font-size="12.5" text-anchor="end">−2</text><path d="M46 130.7L348 130.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="134.7" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 71.3L348 71.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="75.3" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 41.7L348 41.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="45.7" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 12L348 12" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="16" fill="var(--muted)" font-size="12.5" text-anchor="end">3</text><path d="M46 101L348 101M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip13-series0)"><path d="M46 128L47.6 126.8L50.2 124.2L52.3 121.7L56 116.6L60.2 109.8L70.6 91.6L76.9 81.9L81.1 76.9L83.2 74.9L84.8 73.7L85.8 73L87.9 72L91.1 71.3L94.2 71.7L96.9 72.8L101.1 75.9L103.7 78.7L107.9 84.2L110 87.4L116.3 98L122.5 109.1L128.8 119L130.9 121.8L135.1 126.4L137.2 128.1L139.3 129.4L141.9 130.4L144.6 130.7L147.7 130.1L149.3 129.4L151.4 128.1L155.1 124.8L157.2 122.4L161.9 115.8L168.2 105.4L176 91.6L180.7 84.2L182.8 81.3L186.5 76.9L189.1 74.5L193.3 72L196.5 71.3L199.6 71.7L201.7 72.5L204.9 74.5L207.5 76.9L211.2 81.3L215.4 87.4L220.1 95.2L230 112.5L233.7 118.2L236.8 122.4L238.9 124.8L242.6 128.1L244.7 129.4L246.3 130.1L249.4 130.7L251 130.6L253.1 130.1L254.7 129.4L256.8 128.1L258.9 126.4L263.1 121.8L267.3 115.9L271.5 109.1L277.7 98L284 87.4L288.2 81.3L292.4 76.4L296.1 73.4L297.7 72.5L299.8 71.7L302.9 71.3L306.1 72L308.2 73L310.8 74.9L313.9 78L317.1 81.9L323.4 91.6L333.8 109.8L338 116.6L341.7 121.7L343.8 124.2L346.4 126.8L348 128" fill="none" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)"/><path d="M46 368L110 368L110.5 366.3L113.6 304.1L115.7 271.1L117.8 243.6L119.9 221.1L122.5 198.7L124.6 184.7L126.7 173.5L128.8 164.7L130.9 157.7L133 152.3L134.6 149L137.2 144.7L140.9 140.2L148.8 132.8L151.4 130.1L157.2 123.1L164 112.7L176 91.6L180.7 84.2L182.8 81.3L186.5 76.9L189.1 74.5L193.3 72L196.5 71.3L197.5 71.3L200.7 72L203.8 73.7L207.5 76.9L211.2 81.3L213.3 84.2L218 91.6L230 112.7L236.8 123.1L242.6 130.1L245.2 132.8L253.1 140.2L256.8 144.7L259.4 149L261 152.3L263.1 157.7L265.2 164.7L267.3 173.5L269.4 184.7L271.5 198.7L274.1 221.1L276.2 243.6L278.3 271.1L280.4 304.1L283.5 366.3L284 368L348 368" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><text x="180" y="259" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">9 terms (degree 16)</text><g transform="translate(0 266)"><defs><clipPath id="clip13-series1"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−3</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−1</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">3</text><path d="M46 190L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="194" fill="var(--muted)" font-size="12.5" text-anchor="end">−3</text><path d="M46 160.3L348 160.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="164.3" fill="var(--muted)" font-size="12.5" text-anchor="end">−2</text><path d="M46 130.7L348 130.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="134.7" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 71.3L348 71.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="75.3" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 41.7L348 41.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="45.7" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 12L348 12" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="16" fill="var(--muted)" font-size="12.5" text-anchor="end">3</text><path d="M46 101L348 101M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip13-series1)"><path d="M46 128L47.6 126.8L50.2 124.2L52.3 121.7L56 116.6L60.2 109.8L70.6 91.6L76.9 81.9L81.1 76.9L83.2 74.9L84.8 73.7L85.8 73L87.9 72L91.1 71.3L94.2 71.7L96.9 72.8L101.1 75.9L103.7 78.7L107.9 84.2L110 87.4L116.3 98L122.5 109.1L128.8 119L130.9 121.8L135.1 126.4L137.2 128.1L139.3 129.4L141.9 130.4L144.6 130.7L147.7 130.1L149.3 129.4L151.4 128.1L155.1 124.8L157.2 122.4L161.9 115.8L168.2 105.4L176 91.6L180.7 84.2L182.8 81.3L186.5 76.9L189.1 74.5L193.3 72L196.5 71.3L199.6 71.7L201.7 72.5L204.9 74.5L207.5 76.9L211.2 81.3L215.4 87.4L220.1 95.2L230 112.5L233.7 118.2L236.8 122.4L238.9 124.8L242.6 128.1L244.7 129.4L246.3 130.1L249.4 130.7L251 130.6L253.1 130.1L254.7 129.4L256.8 128.1L258.9 126.4L263.1 121.8L267.3 115.9L271.5 109.1L277.7 98L284 87.4L288.2 81.3L292.4 76.4L296.1 73.4L297.7 72.5L299.8 71.7L302.9 71.3L306.1 72L308.2 73L310.8 74.9L313.9 78L317.1 81.9L323.4 91.6L333.8 109.8L338 116.6L341.7 121.7L343.8 124.2L346.4 126.8L348 128" fill="none" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)"/><path d="M46 -166L51.2 -166L51.8 -164.4L53.3 -116.2L55.4 -65.1L57.5 -26L59.1 -3.1L61.7 25.5L63.8 41.5L66.4 55.3L68.5 62.5L70.6 67.2L71.7 68.8L72.7 70L74.8 71.5L76.9 72.1L78.5 72.1L81.1 71.7L86.4 70.4L90.6 70.2L93.2 70.7L95.3 71.5L97.4 72.7L99.5 74.3L103.7 78.6L107.9 84.2L112.1 90.8L122.5 109.1L126.7 115.9L130.9 121.8L134.6 125.9L137.2 128.1L139.3 129.4L140.9 130.1L144 130.7L145.6 130.6L147.7 130.1L150.3 128.8L153 126.8L155.1 124.8L157.2 122.4L160.3 118.2L164 112.5L176 91.6L180.7 84.2L183.9 79.9L187 76.4L190.2 73.7L193.3 72L196.5 71.3L197.5 71.3L200.7 72L203.8 73.7L207.5 76.9L211.2 81.3L215.4 87.4L220.1 95.2L230 112.5L233.7 118.2L236.8 122.4L238.9 124.8L241 126.8L243.7 128.8L246.3 130.1L248.4 130.6L250 130.7L253.1 130.1L254.7 129.4L256.8 128.1L258.9 126.4L263.1 121.8L267.3 115.9L271.5 109.1L281.9 90.8L286.1 84.2L290.3 78.6L294.5 74.3L296.6 72.7L298.7 71.5L301.3 70.6L303.4 70.2L306.1 70.2L308.7 70.6L314.4 72L317.1 72.1L319.2 71.5L320.2 70.9L321.3 70L322.3 68.8L323.4 67.2L325.5 62.5L327.6 55.3L328.6 50.5L330.2 41.5L332.3 25.5L334.4 3.5L336.5 -26L338.6 -65.1L340.7 -116.2L342.2 -164.4L342.8 -166L348 -166" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><path d="M6 501H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="505" fill="var(--ink)" font-size="13">partial sum</text><path d="M126 501H150" fill="none" style="stroke:var(--arrow)" stroke-width="2" stroke-dasharray="6 4"/><text x="157" y="505" fill="var(--ink)" font-size="13">cos 3<tspan font-style="italic">x</tspan></text></svg>
!cap More terms follow the cosine further away from 0.

**Check:** matches the characteristic equation: \(r=\pm3i\)

### 讲解: 偶数项和奇数项各走各的
\(a_{n+2}\) 只由 \(a_n\) 决定，所以系数分成两条互不相关的链：\(a_0\to a_2\to a_4\to\cdots\) 和 \(a_1\to a_3\to\cdots\)。

③ 怎么得到通项：每走一步乘 \(\frac{-9}{(n+2)(n+1)}\)，走 \(k\) 步后分母连乘成 \((2k)!\)，分子是 \((-9)^k=(-1)^k3^{2k}\)。这正是 \(\cos3x\) 的系数；奇数链多一个 \(\frac13\)，是 \(\frac13\sin3x\)。

看图：部分和先在 \(x=0\) 附近和 \(\cos3x\) 吻合，项数越多吻合的范围越大。这个级数对所有 \(x\) 收敛。

## Example 2: \(y''-6y'+9y=0\), \(y(0)=1\), \(y'(0)=3\) | 12.6 ★★ · lecture notes
① coefficient of \(x^n\):

\[\begin{aligned}&(n+2)(n+1)a_{n+2}\\&\quad-6(n+1)a_{n+1}+9a_n=0\end{aligned}\]

② recursion, three terms:

\[a_{n+2}=\frac{6a_{n+1}}{n+2}-\frac{9a_n}{(n+2)(n+1)}\]

③ \(a_0=1\), \(a_1=3\): \(a_2=9-\frac92=\frac{3^2}{2!}\), \(a_3=9-\frac92=\frac{3^3}{3!}\), …

④ pattern \(a_n=\frac{3^n}{n!}\)

!copy **Solution:** \(y=\sum_{n\ge0}\frac{(3x)^n}{n!}=e^{3x}\)

- **Note:** \(a_0\) and \(a_1\) both feed every later coefficient: no separate chains

### 讲解: 递推里有三项
\(y'\) 换成 \(\sum(n+1)a_{n+1}x^n\)，所以递推同时含 \(a_{n+2},a_{n+1},a_n\)，不能分成两条链。做法不变：从给定的 \(a_0,a_1\) 出发依次算，观察规律。

③ \(a_2\)：\(n=0\) 时 \(a_2=\frac{6\cdot3}2-\frac{9\cdot1}2=\frac92\)。\(a_3\)：\(n=1\) 时 \(a_3=\frac{6\cdot\frac92}3-\frac{9\cdot3}6\) \(=9-\frac92=\frac92=\frac{27}6\)。规律是 \(\frac{3^n}{n!}\)，就是 \(e^{3x}\)。和特征方程（\(r=3\) 重根）的答案一致。

如果题目只要求“前几项”，算到要求的项就停，不必找通项。

## [copy] In your notebook | 12.7 · the lecture in short
### Series method
\(y=\sum a_nx^n\) → convert to \(x^n\) → coefficient of \(x^n\) = 0 → recursion → \(a_0,a_1\) free

### The main points
- shift: \(n\to n+2\) moves \(x^{n-2}\) to \(x^n\) and the start from 2 to 0
- solve the recursion for the highest index
- \(y=a_0y_1+a_1y_2\); recognize \(e^x\), \(\cos\), \(\sin\) from the coefficients

## Before you go on | what you should be able to do
- 用参数变易法解欧拉方程加外力，并写出格林函数。
- 把 \(y''\)、\(xy\)、\(xy'\)、\(x^2y''\) 写成 \(x^n\) 的求和。
- 推出递推公式，从 \(a_0,a_1\) 算出前几项。
- 把答案分成 \(y_1\)、\(y_2\)，认出 \(e^x\)、\(\cos\)、\(\sin\) 的级数。

## [practice] Check yourself | try first, then open the answer
? Write \(\sum_{n\ge1}n\,a_n\,x^{n+1}\) as a sum with \(x^n\), and give its first two terms. | ★
: Replace \(n\) by \(n-1\) everywhere, also in the starting value:

\[\sum_{n\ge1}n\,a_n\,x^{n+1}=\sum_{n\ge2}(n-1)\,a_{n-1}\,x^n=a_1x^2+2a_2x^3+\cdots\]

**思路** 三个地方一起换：指数、系数、起点。写出前两项对照原来的求和，是最快的检查：\(n=1\) 给 \(a_1x^2\)。

? Solve \(y''-xy'-y=0\) by a power series. Identify one solution in closed form. | ★★
: Every sum starts at \(n=0\): \((n+2)(n+1)a_{n+2}-na_n-a_n=0\), so

\[a_{n+2}=\frac{a_n}{n+2}\]

\(a_0=1,a_1=0\): \(a_2=\frac12\), \(a_4=\frac18\), \(a_6=\frac1{48}\); \(a_{2k}=\frac1{2^kk!}\):

\[y_1=\sum_{k\ge0}\frac{(x^2/2)^k}{k!}=e^{x^2/2}\]

\(a_0=0,a_1=1\):

\[y_2=x+\frac{x^3}3+\frac{x^5}{15}+\frac{x^7}{105}+\cdots\]

**思路** \(xy'\) 的求和从 \(n=0\) 写起也没关系（首项为 0），所以没有单独的低次方程。\(\frac1{2^kk!}\) 让人想到 \(e^{(\cdot)}\) 的级数，变量是 \(\frac{x^2}2\)。

? Identify \(\sum\frac{(-1)^nx^{2n}}{(2n)!}\), \(\sum\frac{x^{2n}}{2^nn!}\), \(\sum\frac{x^{2n+1}}{(2n+1)!}\). | ★★
: \(\cos x\); \(e^{x^2/2}\); \(\sinh x\).

**思路** 第二个：\(e^z=\sum\frac{z^n}{n!}\)，令 \(z=\frac{x^2}2\)。
