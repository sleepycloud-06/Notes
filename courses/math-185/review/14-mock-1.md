# Mock final 1: the whole course | 50 points · 模拟期末 1

## How to use this paper | written before the real final
The problems are new. Their form and their points follow the two midterms and the last homework. Give yourself the time of a real exam, write every step, and then open the answers. *(+1)* marks what earns a point.

### 讲解: 每道题考什么
五道题的分值和结构参照两次期中（每题若干小问，后面的小问用到前面的结果）。

- 第 1 题对应第 1、2 站（PS8-26 第 1 题的结构）。
- 第 2 题对应第 3、4 站（PS8-26 第 2、3 题）。
- 第 3 题对应第 5 站（PS8-26 第 4 题）。
- 第 4 题对应第 6、7 站（期中二第 2 题）。
- 第 5 题对应第 10、11 站（期中一）。

写的时候按 [满分写法](#s13-c1) 的五条要求：写出方法和理由，写出变换后的方程，最后做检查。

## [practice] The paper
? **Problem 1 (10 points). Fourier transform and heat on a line** Let \(f(x)=e^{-|x|}\), and \(\hat f(y)=\int_{-\infty}^{\infty}f(x)e^{-ixy}dx\). | 10 points
- **(a)** *(3)* Compute \(\hat f(y)\) from the definition.
- **(b)** *(2)* Show that \(f''=f-2\delta(x)\), and use \(\widehat{f''}=(iy)^2\hat f\) to check (a).
- **(c)** *(4)* Solve \(u_t=u_{xx}\) on \(\mathbb R\) with \(u(x,0)=e^{-x^2/2}\): find \(\hat u(y,t)\), then \(u(x,t)\). When is \(u(0,t)=\frac12u(0,0)\)?
- **(d)** *(1)* Find \(\int_{-\infty}^{\infty}u(x,t)\,dx\) for this \(u\). Does it depend on \(t\)?
: (a) *(+1)* split at 0; *(+1)* both integrals with the reason the terms at \(\pm\infty\) vanish; *(+1)* combine

\[\begin{aligned}\hat f&=\int_{-\infty}^0e^{(1-iy)x}dx+\int_0^\infty e^{-(1+iy)x}dx\\&=\frac1{1-iy}+\frac1{1+iy}\end{aligned}\] \[\hat f(y)=\frac{2}{1+y^2}\]

(b) *(+1)* \(f'=-\mathrm{sgn}(x)e^{-|x|}\) jumps from \(+1\) to \(-1\) at 0 (\(J=-2\)), and \(f''=e^{-|x|}\) away from 0, so \(f''=f-2\delta\)

*(+1)* \((iy)^2\hat f=\hat f-2\) ⇒ \(\hat f(1+y^2)=2\) ✓

(c) *(+1)* \(\partial_t\hat u=-y^2\hat u\) ⇒ \(\hat u=\hat u(y,0)e^{-y^2t}\); *(+1)* \(a=\frac12\): \(\hat u(y,0)=\sqrt{2\pi}\,e^{-y^2/2}\)

\[\hat u(y,t)=\sqrt{2\pi}\,e^{-y^2(1+2t)/2}\]

*(+1)* \(\frac1{4b}=\frac{1+2t}2\), \(b=\frac1{2(1+2t)}\):

\[u(x,t)=\frac{1}{\sqrt{1+2t}}\,e^{-x^2/(2(1+2t))}\]

*(+1)* \(u(0,t)=\frac1{\sqrt{1+2t}}=\frac12\) ⇔ \(t=\frac32\)

(d) *(+1)* \(\int u\,dx=\hat u(0,t)=\sqrt{2\pi}\), independent of \(t\)

**评分要点** (a) 没有说明 \(\pm\infty\) 处为什么是 0，通常扣 1 分。(b) 的关键是 \(f'\) 在 0 处的跳跃 \(J=-1-1=-2\)。(c) 最常见的丢分：求逆时没有改前面的系数，用 \(t=0\) 检查。

丢分对应：(a)(b) → 第 1 站；(c)(d) → 第 2 站。

? **Problem 2 (12 points). A damped oscillator, \(y''+2y'+5y=F(t)\)** | 12 points
- **(a)** *(3)* \(F=0\), \(y(0)=0\), \(y'(0)=2\): solve with the Laplace transform and compare with the characteristic equation.
- **(b)** *(4)* \(F=5H(t-1)\), \(y(0)=y'(0)=0\): find \(y(t)\). What is \(y\) for \(t\lt1\)? Find \(\lim_{t\to\infty}y\) and check it against the equation.
- **(c)** *(3)* \(F=\delta(t-1)\), \(y(0)=y'(0)=0\): find \(y(t)\) and the jumps of \(y\) and \(y'\) at \(t=1\).
- **(d)** *(2)* Write \(r(t)=t\) for \(0\le t\lt2\), \(r(t)=2\) for \(t\ge2\) using \(H\), and find \(\mathcal L[r]\).
: (a) *(+1)* \((s^2+2s+5)Y=2\); *(+1)* \(\displaystyle Y=\frac{2}{(s+1)^2+4}\) ⇒ \(y=e^{-t}\sin2t\); *(+1)* roots \(-1\pm2i\) give \(e^{-t}(c_1\cos2t+c_2\sin2t)\), and the initial values give the same \(y\)

(b) *(+1)* \(\displaystyle Y=e^{-s}\cdot\frac{5}{s\,(s^2+2s+5)}\)

*(+1)* as in [problem 3.2](#s3-c5):

\[\frac{5}{s(s^2+2s+5)}=\frac1s-\frac{s+2}{(s+1)^2+4}\] \[h(t)=1-e^{-t}\big(\cos2t+\tfrac12\sin2t\big)\]

*(+1)* \(y=H(t-1)\,h(t-1)\): \(y=0\) for \(t\lt1\)

*(+1)* \(y\to1\); check: \(y''=y'=0\) gives \(5y=5\)

(c) *(+1)* transform and split:

\[\begin{aligned}Y&=\frac{e^{-s}}{(s+1)^2+4}\\&=e^{-s}\cdot\frac12\cdot\frac{2}{(s+1)^2+4}\end{aligned}\] \[y=H(t-1)\cdot\tfrac12e^{-(t-1)}\sin2(t-1)\]

*(+1)* \(g(t)=\frac12e^{-t}\sin2t\): \(g(0)=0\) ⇒ \(y\) continuous; *(+1)* \(g'(0)=1\) ⇒ \(y'\) jumps by 1

(d) *(+1)* \(r=t-H(t-2)\,(t-2)\); *(+1)* \(\displaystyle \mathcal L[r]=\frac1{s^2}-\frac{e^{-2s}}{s^2}\)

**评分要点** (b) 平移后要写出 \(h(t-1)\)，指数也要写成 \(e^{-(t-1)}\)。(c) 跳跃的数值：\(y''\) 的系数是 1，冲击强度是 1，所以 \(y'\) 跳 1。可以顺便验证 \(g=\frac15h'\)：对冲击的响应是对单位阶跃响应的导数。

(d) 斜坡在 2 之后变平，相当于减去一个从 2 开始的斜坡 \((t-2)H(t-2)\)。

丢分对应：(a) → 第 3 站；(b)(c)(d) → 第 4 站。

? **Problem 3 (10 points). Complex Fourier series** Let \(f(x)=x^2\) on \([-\pi,\pi]\), extended with period \(2\pi\). | 10 points
- **(a)** *(4)* Find \(c_0\) and \(c_n\) for \(n\ne0\).
- **(b)** *(3)* Write the series in real form, and use \(x=\pi\) to find \(\sum_{n\ge1}\frac1{n^2}\).
- **(c)** *(3)* On a ring, \(u_t=u_{xx}\) with \(u(x,0)=x^2\). Find \(u(x,t)\), \(\lim_{t\to\infty}u\), and the slowest-decaying term.
: (a) *(+1)* \(c_0=\frac1{2\pi}\int_{-\pi}^{\pi}x^2dx=\frac{\pi^2}3\); *(+1)* even ⇒ \(c_n=\frac1\pi\int_0^\pi x^2\cos nx\,dx\)

*(+2)* by parts twice, \(\int_0^\pi x^2\cos nx\,dx=\frac{2\pi(-1)^n}{n^2}\):

\[c_n=\frac{2(-1)^n}{n^2}\quad(n\ne0)\]

(b) *(+1)* \(c_{-n}=c_n\) real ⇒ pair to \(2c_n\cos nx\):

\[x^2=\frac{\pi^2}3+\sum_{n\ge1}\frac{4(-1)^n}{n^2}\cos nx\]

*(+1)* at \(x=\pi\) the extension is continuous (value \(\pi^2\)); *(+1)* \(\cos n\pi=(-1)^n\):

\[\pi^2=\frac{\pi^2}3+4\sum_{n\ge1}\frac1{n^2}\] \[\sum_{n\ge1}\frac1{n^2}=\frac{\pi^2}6\]

(c) *(+1)* each mode times \(e^{-n^2t}\):

\[u=\frac{\pi^2}3+\sum_{n\ge1}\frac{4(-1)^n}{n^2}e^{-n^2t}\cos nx\]

*(+1)* \(u\to\frac{\pi^2}3\), the average of \(x^2\); *(+1)* slowest: \(-4e^{-t}\cos x\)

**评分要点** (a) \(c_0\) 必须单独算，因为 \(c_n\) 的公式里有 \(\frac1{n^2}\)。(b) 代 \(x=\pi\) 之前要说明这一点不是跳跃点（\(x^2\) 在 \(\pm\pi\) 处的值相同）。

检查：\(f'=2x\) 的系数应该是 \(in\,c_n=\frac{2i(-1)^n}{n}\)，正好是 \(x\) 的系数 \(\frac{i(-1)^n}{n}\) 的两倍。

丢分对应：第 5 站；分部积分的结果见第 7 站的积分表。

? **Problem 4 (8 points). Heat on an interval** \(u_t=4u_{xx}\), \(0\lt x\lt\pi\), \(u(0,t)=u(\pi,t)=0\), \(u(x,0)=1\). | 8 points
- **(a)** *(3)* Separate variables and find \(X_n\), \(T_n\); justify the values of \(k\).
- **(b)** *(3)* Find \(u(x,t)\).
- **(c)** *(2)* Find \(\lim_{t\to\infty}u\) and approximate \(u(\frac\pi2,t)\) for large \(t\).
: (a) *(+1)* \(u=XT\): \(\frac{T'}{4T}=\frac{X''}{X}=-k^2\) (each side depends on one variable only)

*(+1)* \(X=A\cos kx+B\sin kx\); \(X(0)=0\) ⇒ \(A=0\); \(X(\pi)=B\sin k\pi=0\) with \(B\ne0\) for a nonzero solution ⇒ \(k=n\)

*(+1)* \(X_n=\sin nx\), \(T_n=e^{-4n^2t}\), \(n=1,2,\dots\)

(b) *(+1)* \(u=\sum b_ne^{-4n^2t}\sin nx\), \(b_n=\frac2\pi\int_0^\pi\sin nx\,dx=\frac{2(1-(-1)^n)}{\pi n}\)

*(+2)* \(b_n=\frac4{\pi n}\) for odd \(n\), 0 for even \(n\):

\[u=\frac4\pi\sum_{n\text{ odd}}\frac{e^{-4n^2t}\sin nx}{n}\]

(c) *(+1)* \(u\to0\), the temperature of the ends; *(+1)* \(u(\frac\pi2,t)\approx\frac4\pi e^{-4t}\) (the \(n=1\) term dominates)

**评分要点** (a) 必须写出“\(B\ne0\)”这句理由，这是期中二官方解答的给分点。(b) 初值 1 不是有限个正弦的和，要积分求系数。(c) 长期由衰减最慢的 \(n=1\) 项主导，\(\sin\frac\pi2=1\)。

丢分对应：(a)(c) → 第 6 站；(b) → 第 7 站。

? **Problem 5 (10 points). Systems and resonance** | 10 points
- **(a)** *(2)* Write \(x''+2x'-3x=0\) as a system for \((x,v)\), \(v=x'\).
- **(b)** *(3)* Find the eigenvalues, eigenvectors and the general solution.
- **(c)** *(2)* Classify the origin and describe the phase portrait.
- **(d)** *(1)* For \(x''+2x'-3x=3\), find the equilibrium in the \((x,v)\)-plane.
- **(e)** *(2)* Find a particular solution of \(y''+y=\cos t\). Are the solutions bounded?
: (a) *(+2)* \(x'=v\), \(v'=3x-2v\): \(A=\begin{pmatrix}0&1\\3&-2\end{pmatrix}\)

(b) *(+1)* \(\lambda^2+2\lambda-3=(\lambda+3)(\lambda-1)=0\); *(+1)* \(\lambda=1\): \(\begin{pmatrix}1\\1\end{pmatrix}\), \(\lambda=-3\): \(\begin{pmatrix}1\\-3\end{pmatrix}\)

*(+1)* general solution:

\[\begin{pmatrix}x\\v\end{pmatrix}=c_1e^t\begin{pmatrix}1\\1\end{pmatrix}+c_2e^{-3t}\begin{pmatrix}1\\-3\end{pmatrix}\]

(c) *(+1)* real eigenvalues of opposite sign ⇒ saddle, unstable; *(+1)* outward along \(v=x\), inward along \(v=-3x\); other trajectories come in parallel to \(v=-3x\) and leave parallel to \(v=x\); they move right where \(v\gt0\)

(d) *(+1)* constant \(x_p\): \(-3x_p=3\), \(x_p=-1\); equilibrium \((-1,0)\)

(e) *(+1)* resonance (\(\pm i\) are roots): \(y_p=\frac t2\sin t\); *(+1)* unbounded, since the amplitude \(\frac t2\) grows

**评分要点** (c) 描述相图时要说清三件事：类型和稳定性、两条特征直线上的方向、其他轨线怎么走。这正是期中一第 1(4) 题官方解答的写法。

(e) 要写出“共振”这个理由。

丢分对应：(a)–(d) → 第 11 站；(e) → 第 10 站。

## [copy] Results worth keeping | after you have checked your answers
### Fourier and heat
\(e^{-|x|}\) :: \(\hat f=\frac2{1+y^2}\), and \(f''=f-2\delta(x)\)
heat from \(e^{-x^2/2}\) :: \(u=\frac1{\sqrt{1+2t}}\,e^{-x^2/(2(1+2t))}\)
\(x^2\) on \([-\pi,\pi]\) :: \(c_0=\frac{\pi^2}3\), \(c_n=\frac{2(-1)^n}{n^2}\), and so \(\sum\frac1{n^2}=\frac{\pi^2}6\)
rod that starts at 1, ends held at 0 :: \(\frac4\pi\sum\frac1n\,e^{-4n^2t}\sin nx\) over odd \(n\), for \(u_t=4u_{xx}\)
### Oscillators
step \(5H(t-1)\) into \(y''+2y'+5y\) :: \(h(t-1)\,H(t-1)\) with \(h=1-e^{-t}(\cos2t+\frac12\sin2t)\)
kick \(\delta(t-1)\) into the same :: \(\frac12e^{-(t-1)}\sin2(t-1)\,H(t-1)\)
\(y''+y=\cos t\) :: \(y_p=\frac t2\sin t\): resonance
