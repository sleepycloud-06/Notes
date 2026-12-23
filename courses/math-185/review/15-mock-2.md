# Mock final 2: the topics of the sheet | 50 points · 模拟期末 2

## How to use this paper | written before the real final
The problems are new. Their form and their points follow the two midterms and the last homework. Give yourself the time of a real exam, write every step, and then open the answers. *(+1)* marks what earns a point.

### 讲解: 每道题考什么
五道题合起来覆盖公式表的每一行：

- 第 1 题：傅里叶变换、求导公式、高斯公式（第 1、2 站）。
- 第 2 题：拉普拉斯变换和第一平移公式，还要先推出表上没有的 \(\mathcal L[e^{at}]\)（第 3 站）。
- 第 3、4 题：\(H\)、\(\delta\) 和第二平移公式（第 4 站）。
- 第 5 题：欧拉公式和复傅里叶级数（第 5 站）。

写的时候按 [满分写法](#s13-c1) 的要求：写出方法和理由，写出变换后的方程，最后检查。

## [practice] The paper
? **Problem 1 (10 points). Fourier transform and heat on a line** Let \(f(x)=e^{-x}\) for \(x\ge0\) and \(f(x)=0\) for \(x\lt0\). | 10 points
- **(a)** *(3)* Compute \(\hat f(y)\) from the definition.
- **(b)** *(2)* Show that \(f'=-f+\delta(x)\), and use the derivative rule to check (a).
- **(c)** *(4)* Solve \(u_t=2u_{xx}\) on \(\mathbb R\) with \(u(x,0)=e^{-x^2/4}\): find \(\hat u(y,t)\) and \(u(x,t)\). When is \(u(0,t)=\frac13\)?
- **(d)** *(1)* Find the total heat \(\int_{-\infty}^{\infty}u\,dx\).
: (a) *(+1)* \(\hat f=\int_0^\infty e^{-(1+iy)x}dx\); *(+1)* the term at \(\infty\) vanishes since \(|e^{-(1+iy)x}|=e^{-x}\); *(+1)* \(\displaystyle \hat f(y)=\frac1{1+iy}\)

(b) *(+1)* \(f\) jumps by \(+1\) at 0 and \(f'=-e^{-x}\) for \(x\gt0\), so \(f'=-f+\delta(x)\)

*(+1)* \(iy\hat f=-\hat f+1\) ⇒ \(\hat f=\frac1{1+iy}\) ✓

(c) *(+1)* \(\partial_t\hat u=-2y^2\hat u\) ⇒ \(\hat u=\hat u(y,0)e^{-2y^2t}\); *(+1)* \(a=\frac14\): \(\hat u(y,0)=2\sqrt\pi\,e^{-y^2}\)

\[\hat u(y,t)=2\sqrt\pi\,e^{-y^2(1+2t)}\]

*(+1)* \(\frac1{4b}=1+2t\), \(b=\frac1{4(1+2t)}\):

\[u(x,t)=\frac1{\sqrt{1+2t}}\,e^{-x^2/(4(1+2t))}\]

*(+1)* \(u(0,t)=\frac1{\sqrt{1+2t}}=\frac13\) ⇔ \(1+2t=9\) ⇔ \(t=4\)

(d) *(+1)* \(\int u\,dx=\hat u(0,t)=2\sqrt\pi\), constant in \(t\)

**评分要点** (b) 和 PS8-26 第 1(1b) 题同一个思路：跳跃处出现 \(\delta\)，跳了多少，\(\delta\) 前面的系数就是多少。这里在 0 处从 0 跳到 1，所以是 \(+\delta(x)\)。

(c) 检查：\(t=0\) 时回到 \(e^{-x^2/4}\)。用结果框公式：\(b=\frac{a}{1+4a\alpha^2t}=\frac{1/4}{1+2t}\)，一致。

丢分对应：(a)(b) → 第 1 站；(c)(d) → 第 2 站。

? **Problem 2 (10 points). The Laplace transform** Solve \(y''+3y'+2y=6e^t\), \(y(0)=y'(0)=0\). | 10 points
- **(a)** *(2)* Derive \(\mathcal L[e^{at}]\) from the formula sheet.
- **(b)** *(2)* Transform the equation and solve for \(\mathcal L[y]\).
- **(c)** *(4)* Use partial fractions to find \(y(t)\).
- **(d)** *(2)* Check: the initial values, and the particular solution \(Ae^t\) from undetermined coefficients.
: (a) *(+1)* \(\mathcal L[1]=\mathcal L[\cos0t]=\frac s{s^2}=\frac1s\); *(+1)* first shift with \(f=1\): \(\mathcal L[e^{at}]=\frac1{s-a}\)

(b) *(+1)* \((s^2+3s+2)\,\mathcal L[y]=\frac6{s-1}\); *(+1)* \(\displaystyle \mathcal L[y]=\frac6{(s-1)(s+1)(s+2)}\)

(c) *(+2)* cover-up at \(s=1,-1,-2\): \(A=\frac6{2\cdot3}=1\), \(B=\frac6{(-2)(1)}=-3\), \(C=\frac6{(-3)(-1)}=2\)

\[\mathcal L[y]=\frac1{s-1}-\frac3{s+1}+\frac2{s+2}\]

*(+2)* by (a):

!copy **Answer:** \(y=e^t-3e^{-t}+2e^{-2t}\)

(d) *(+1)* \(y(0)=1-3+2=0\), \(y'(0)=1+3-4=0\); *(+1)* \(Ae^t\): \(A(1+3+2)=6\), \(A=1\); the other two terms solve the homogeneous equation (roots \(-1,-2\))

**评分要点** (a) 表上没有 \(\mathcal L[e^{at}]\)，所以要写出推导：余弦那一行令 \(\omega=0\) 得 \(\mathcal L[1]\)，再用第一平移公式。

(c) 三个一次因子，用覆盖法最快。(d) 两种检查都很快，建议每次都做。

丢分对应：第 3 站。

? **Problem 3 (12 points). A pulse and a kick** \(y''+2y'+10y=F(t)\), \(y(0)=y'(0)=0\). | 12 points
- **(a)** *(5)* \(F=10\) for \(1\le t\lt2\), \(F=0\) otherwise. Write \(F\) with \(H\), find \(y\), and describe \(y\) on \([0,1)\), \([1,2)\) and \(t\ge2\).
- **(b)** *(4)* \(F=3\,\delta(t-1)\): find \(y\) and the jumps of \(y\) and \(y'\) at \(t=1\).
- **(c)** *(3)* Use \(H'=\delta\) to explain why the answer to (b) is \(\frac3{10}h'(t-1)\,H(t-1)\), where \(H(t-1)\,h(t-1)\) is the response to \(10H(t-1)\) found in (a). Check it.
: (a) *(+1)* \(F=10\big[H(t-1)-H(t-2)\big]\); *(+1)* transform:

\[\mathcal L[y]=\big(e^{-s}-e^{-2s}\big)\frac{10}{s\,\big((s+1)^2+9\big)}\]

*(+1)* partial fractions, completing the square:

\[\begin{aligned}\frac{10}{s(s^2+2s+10)}&=\frac1s-\frac{s+1}{(s+1)^2+9}\\&\quad-\frac13\cdot\frac3{(s+1)^2+9}\end{aligned}\] \[h(t)=1-e^{-t}\big(\cos3t+\tfrac13\sin3t\big)\]

*(+1)* second shift:

\[\begin{aligned}y={}&H(t-1)\,h(t-1)\\&-H(t-2)\,h(t-2)\end{aligned}\]

*(+1)* \(y=0\) on \([0,1)\); on \([1,2)\) it rises toward 1 with a damped wiggle; for \(t\ge2\), \(y=h(t-1)-h(t-2)\to0\)

(b) *(+1)* \(\displaystyle \mathcal L[y]=e^{-s}\cdot\frac{3}{(s+1)^2+9}\); *(+1)* shifts:

\[y=H(t-1)\,e^{-(t-1)}\sin3(t-1)\]

*(+2)* at \(t=1\): \(y\) continuous (\(\sin0=0\)); \(y'\) jumps from 0 to 3, the kick divided by the coefficient 1 of \(y''\)

(c) *(+1)* the equation is linear with constant coefficients and \(\delta(t-1)=\frac{d}{dt}H(t-1)\), so the response to \(3\delta\) is 3 times the derivative of the response to \(H(t-1)\), which is \(\frac1{10}H(t-1)\,h(t-1)\)

*(+2)* \(h'(t)=\frac{10}3e^{-t}\sin3t\), so \(\frac3{10}h'(t-1)=e^{-(t-1)}\sin3(t-1)\): the same as (b) ✓

**评分要点** (a) 一个“开一秒”的脉冲是两个阶跃相减，所以答案是同一个 \(h\) 平移两次再相减。描述 \(t\ge2\) 时要说明趋于 0：外力关掉以后没有新的平衡位置。

(b) 跳跃的数值 3 来自冲击强度 3 除以 \(y''\) 的系数 1。

(c) 求导：

\[\begin{aligned}h'&=e^{-t}\big(\cos3t+\tfrac13\sin3t\big)\\&\quad-e^{-t}\big(-3\sin3t+\cos3t\big)\\&=e^{-t}\big(\tfrac13+3\big)\sin3t\end{aligned}\]

丢分对应：第 4 站。

? **Problem 4 (6 points). \(H\) and \(\delta\)** | 6 points
- **(a)** *(2)* Compute \(\int_{-\infty}^{\infty}(t^2+3t)\,\delta(t+1)\,dt\) and \(\int_0^5e^t\,\delta(t-7)\,dt\).
- **(b)** *(2)* \(g=4\) for \(0\le t\lt3\), \(g=t+1\) for \(t\ge3\). Write \(g\) with \(H\) and find \(\mathcal L[g]\).
- **(c)** *(2)* Compute \(\mathcal L[H(t-c)]\), \(c\ge0\), from the definition and check it with the second shift rule.
: (a) *(+1)* the spike is at \(t=-1\): \(1-3=-2\); *(+1)* the spike at 7 is outside \([0,5]\): \(0\)

(b) *(+1)* add the difference from \(t=3\) on:

\[\begin{aligned}g&=4+H(t-3)\big[(t+1)-4\big]\\&=4+H(t-3)\,(t-3)\end{aligned}\]

*(+1)* \(\displaystyle \mathcal L[g]=\frac4s+\frac{e^{-3s}}{s^2}\) (second shift with \(f=t\), \(\mathcal L[t]=\frac1{s^2}\))

(c) *(+1)* \(\displaystyle \int_c^\infty e^{-st}dt=\frac{e^{-cs}}s\) for \(s\gt0\); *(+1)* second shift with \(f=1\): \(e^{-cs}\mathcal L[1]=\frac{e^{-cs}}s\) ✓

**评分要点** (b) 很巧：\(t+1-4=t-3\)，正好已经是 \(t-3\) 的函数，可以直接用第二平移公式。如果不是这样，要先改写（[表上没有的第 7 条](#s13-c4)）。

(c) 是 PS8-26 第 3(3) 题。

丢分对应：第 4 站。

? **Problem 5 (12 points). Complex Fourier series** \(f=1\) for \(0\lt x\lt\pi\), \(f=0\) for \(-\pi\lt x\lt0\), period \(2\pi\). | 12 points
- **(a)** *(4)* Find \(c_0\) and \(c_n\) for \(n\ne0\).
- **(b)** *(3)* Write the real series. What does it give at \(x=0\)? Use \(x=\frac\pi2\) to find \(1-\frac13+\frac15-\dots\)
- **(c)** *(2)* Let \(g=1\) on \((0,\pi)\) and \(g=0\) elsewhere on \(\mathbb R\). Find \(\hat g\) and check \(c_n=\hat g(n)/2\pi\).
- **(d)** *(3)* On a ring, \(u_t=u_{xx}\) with \(u(x,0)=f\). Find \(u\), \(\lim_{t\to\infty}u\), and the slowest-decaying term.
: (a) *(+1)* \(c_0=\frac1{2\pi}\int_0^\pi dx=\frac12\); *(+1)* for \(n\ne0\):

\[c_n=\frac1{2\pi}\int_0^\pi e^{-inx}dx=\frac{1-e^{-in\pi}}{2\pi\,in}\]

*(+1)* \(e^{-in\pi}=(-1)^n\): \(\displaystyle c_n=\frac{1-(-1)^n}{2\pi in}\); *(+1)* odd \(n\): \(\displaystyle c_n=\frac1{\pi in}=-\frac{i}{\pi n}\); even \(n\ne0\): \(c_n=0\)

(b) *(+1)* for odd \(n\), \(\displaystyle 2\,\mathrm{Re}\big(c_ne^{inx}\big)=\frac{2\sin nx}{\pi n}\):

\[f=\frac12+\frac2\pi\sum_{n\text{ odd}}\frac{\sin nx}{n}\]

*(+1)* \(x=0\) is a jump from 0 to 1: the series gives \(\frac12\), the average

*(+1)* \(x=\frac\pi2\): \(\sin\frac{n\pi}2=1,-1,1,\dots\) for \(n=1,3,5,\dots\):

\[1=\frac12+\frac2\pi\Big(1-\frac13+\frac15-\dots\Big)\]

so \(1-\frac13+\frac15-\dots=\frac\pi4\).

(c) *(+1)* \(\displaystyle \hat g(y)=\int_0^\pi e^{-ixy}dx=\frac{1-e^{-i\pi y}}{iy}\); *(+1)* \(\displaystyle \frac{\hat g(n)}{2\pi}=\frac{1-(-1)^n}{2\pi in}=c_n\) ✓

(d) *(+1)* \(u=\sum c_ne^{-n^2t}e^{inx}\):

\[u=\frac12+\frac2\pi\sum_{n\text{ odd}}\frac{e^{-n^2t}\sin nx}{n}\]

*(+1)* \(u\to\frac12\), the average (heat is conserved on the ring); *(+1)* slowest: \(\frac2\pi e^{-t}\sin x\)

**评分要点** (a) 偶数 \(n\) 时 \(1-(-1)^n=0\)，所以只剩奇数项。\(c_0\) 必须单独算。

(b) 配对：\(c_{-n}=\overline{c_n}=\frac{i}{\pi n}\)，\(-2\,\mathrm{Im}\,c_n=\frac2{\pi n}\) 是 \(\sin nx\) 的系数，\(\mathrm{Re}\,c_n=0\)，所以没有 \(\cos\)。这个函数减去 \(\frac12\) 以后是奇函数，和只有正弦一致。

(d) 环是封闭的，总热量 \(\int_{-\pi}^{\pi}u\,dx=\pi\) 不变，所以平均温度 \(\frac12\) 不变。

丢分对应：第 5 站。

## [copy] Results worth keeping | after you have checked your answers
### Fourier
\(e^{-x}\) for \(x\ge0\) :: \(\hat f=\frac1{1+iy}\), and \(f'=-f+\delta(x)\)
heat \(u_t=2u_{xx}\) from \(e^{-x^2/4}\) :: \(u=\frac1{\sqrt{1+2t}}\,e^{-x^2/(4(1+2t))}\)
block on \((0,\pi)\) :: \(c_0=\frac12\), \(c_n=\frac1{\pi in}\) for odd \(n\), and so \(1-\frac13+\frac15-\cdots=\frac\pi4\)
### Laplace
pulse from 1 to 2 :: two steps: \(h(t-1)H(t-1)-h(t-2)H(t-2)\)
kick \(3\,\delta(t-1)\) into \(y''+2y'+10y\) :: \(e^{-(t-1)}\sin3(t-1)\,H(t-1)\)
function that changes at 3 :: first write it as \(4+H(t-3)\,(\dots)\), with \((\dots)\) in terms of \(t-3\)
