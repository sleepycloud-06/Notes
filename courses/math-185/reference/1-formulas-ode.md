# Ordinary differential equations | Lectures 1–13

## [copy] First and second order, systems | Lectures 1–10
### Which method? · 先分类
- \(y'=g(x)\,h(y)\): separate; add back \(h(c)=0\)
- \(y'+p(x)\,y=q(x)\): integrating factor
- \(\mathbf{x}'=A\mathbf{x}+\mathbf{b}\): eigenvalues; \(\mathbf{x}_p=-A^{-1}\mathbf{b}\)
- \(y''+ay'+by=f\): roots for \(y_h\); table for \(y_p\)
- picture: equilibria and signs (1st order), phase portrait (systems)

Initial values always go on the full solution \(y_p+y_h\).

### First order · 一阶方程
1. Separable: \(\frac{dy}{h(y)}=g\,dx\), integrate (one \(C\)), solve, add back constant solutions.
2. Linear: standard form, then

\[I=e^{\int p\,dx},\quad (Iy)'=Iq\] \[y=\frac1I\Big(\int Iq\,dx+C\Big)\]

Equilibria of \(y'=f(y)\): \(f(c)=0\); the sign of \(f\) on each side decides attract or repel.

### Mixing · 混合问题
\[y'=\text{rate in}-\text{rate out}\]

- rate in = flow in × inflow concentration
- rate out = flow out × \(\frac{y}{V(t)}\)
- \(V(t)=V_0+(\text{in}-\text{out})\,t\)

### Linearity · 线性
\(T(y_1+y_2)=T(y_1)+T(y_2)\), \(T(cy)=cT(y)\)

\[y=y_p+y_h\]

Superposition: \(T(y_1)=f\), \(T(y_2)=g\) ⇒ \(T(y_1+y_2)=f+g\).

Dimension of \(y_h\): 1 for a first-order equation, 2 for second order or a 2×2 system.

### Systems \(\mathbf{x}'=A\mathbf{x}\) · 方程组
- \(\lambda^2-(\operatorname{tr}A)\lambda+\det A=0\); \(\mathbf{v}=\left(\begin{smallmatrix}b\\\lambda-a\end{smallmatrix}\right)\)
- real \(\lambda_1\ne\lambda_2\): \(c_1e^{\lambda_1t}\mathbf{v}_1+c_2e^{\lambda_2t}\mathbf{v}_2\)
- complex: Re and Im of \(e^{\lambda t}\mathbf{v}\), one \(\lambda\) only
- repeated, one \(\mathbf{v}\): \(e^{\lambda t}\mathbf{w}+te^{\lambda t}\mathbf{v}\), \((A-\lambda I)\mathbf{w}=\mathbf{v}\)
- independent: \(\det[\mathbf{x}_1\ \mathbf{x}_2]\ne0\)

### Phase portraits · 相图
- real, same sign: proper node
- real, opposite signs: saddle
- repeated, one eigenvector: improper node
- \(\pm i\beta\): center · \(\alpha\pm i\beta\): spiral
- stable \(\Leftrightarrow\) all \(\mathrm{Re}\,\lambda\lt0\)
- turn: \(c\gt0\) counterclockwise, \(c\lt0\) clockwise
- \(\mathbf{x}'=A\mathbf{x}+\mathbf{b}\): same picture centred at \(\mathbf{x}_p\)

### Second order, homogeneous · 二阶齐次
\(r^2+ar+b=0\) (= the system \(\left(\begin{smallmatrix}0&1\\-b&-a\end{smallmatrix}\right)\))

- \(r_1\ne r_2\): \(c_1e^{r_1t}+c_2e^{r_2t}\)
- \(\alpha\pm i\beta\): \(e^{\alpha t}(c_1\cos\beta t+c_2\sin\beta t)\)
- \(r\) twice: \((c_1+c_2t)e^{rt}\)

\(W=y_1y_2'-y_1'y_2\ne0\) ⇒ independent.

### Harmonic motion · 振动
\[y''+ay'+\omega^2y=0\]

- \(a=0\): \(c_1\cos\omega t+c_2\sin\omega t\), period \(\frac{2\pi}\omega\)
- \(=A\sin(\omega t+\varphi)\): \(A=\sqrt{c_1^2+c_2^2}\), \(\sin\varphi=\frac{c_1}A\), \(\cos\varphi=\frac{c_2}A\)
- \(a\gt2\omega\) over · \(a=2\omega\) critical · \(a\lt2\omega\) under
- underdamped period \(\frac{4\pi}{\sqrt{4\omega^2-a^2}}\)

### Undetermined coefficients · 待定系数 (wide)
| \(f(t)\) | guess |
|---|---|
| \(e^{kt}\) | \(Ae^{kt}\) |
| poly, degree \(n\) | full poly, degree \(n\) |
| \(t^ne^{kt}\) | (poly \(n\))\(\,e^{kt}\) |
| \(\cos\omega t\), \(\sin\omega t\) | \(A\cos\omega t+B\sin\omega t\) |
| \(e^{\alpha t}\cos\beta t\) | \(e^{\alpha t}(A\cos+B\sin)\) |

Overlap with a root: \(\times t\) (double root \(\times t^2\)).

Complex way: for \(f=e^{i\omega t}\), \(y_p=\frac{e^{i\omega t}}{p(i\omega)}\) with \(p(r)=r^2+ar+b\); then Re or Im.

### 2×2 tools · 工具
\[\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\]

- \(\lambda_1+\lambda_2=\operatorname{tr}A\), \(\lambda_1\lambda_2=\det A\)
- cover-up for \(\frac1{(y-r_1)(y-r_2)}\)

\[e^{(\alpha+i\beta)t}=e^{\alpha t}(\cos\beta t+i\sin\beta t)\]

## [copy] Variation of parameters, Euler equations, power series | Lectures 11–13
### Which method? · 先分类
- constant coefficients, \(f\) in the table: undetermined coefficients
- any other \(f\) (\(\sec\), \(\ln\), \(\frac1t\)): variation of parameters
- \(t^2y''+aty'+by\): Euler, try \(t^r\)
- other variable coefficients: power series
- linear PDE on \(0\lt x\lt L\): separate variables

### Variation of parameters · 参数变易法
standard form \(y''+a(t)y'+b(t)y=f\); \(W=y_1y_2'-y_1'y_2\)

\[c_1=-\int\frac{y_2f}W\,dt,\quad c_2=\int\frac{y_1f}W\,dt\]

\(y_p=c_1y_1+c_2y_2\). Green's function:

\[G(t,s)=\frac{y_1(s)y_2(t)-y_1(t)y_2(s)}{W(s)}\]

### Euler equations · 欧拉方程
\(t^2y''+aty'+by=0\): \(r(r-1)+ar+b=0\)

- \(r_1\ne r_2\): \(t^{r_1}\), \(t^{r_2}\)
- \(r\) twice: \(t^r\), \(t^r\ln t\)
- \(\alpha\pm i\beta\): \(t^\alpha\cos(\beta\ln t)\), \(t^\alpha\sin(\beta\ln t)\)

### Series solutions · 幂级数解
- \(y''\to\sum(n+2)(n+1)a_{n+2}x^n\); \(y'\to\sum(n+1)a_{n+1}x^n\)
- \(xy\to\sum_{n\ge1}a_{n-1}x^n\): separate \(x^0\) equation
- \(xy'\to\sum na_nx^n\); \(x^2y''\to\sum n(n-1)a_nx^n\)
- solve for the highest index; \(a_0=y(0)\), \(a_1=y'(0)\)
- Airy: \(a_2=0\), \(a_{n+2}=\frac{a_{n-1}}{(n+2)(n+1)}\)
- Legendre: \(a_{n+2}=\frac{[n(n+1)-k(k+1)]a_n}{(n+2)(n+1)}\)

## [practice] Check yourself | which method?
? Name the method, and the first step: (a) \(y'=x^2(1+y^2)\) (b) \(y'+\frac yx=x^2\) (c) \(y''+9y=\cos3t\) (d) \(y''+9y=\sec3t\) (e) \(t^2y''+ty'-y=0\) (f) \(y''-xy'+y=0\) | lectures 1–13
:
- (a) Separate: \(\frac{dy}{1+y^2}=x^2dx\).
- (b) Integrating factor: \(I=x\), so \((xy)'=x^3\).
- (c) Undetermined coefficients. \(\pm3i\) are roots, so guess \(t(A\cos3t+B\sin3t)\).
- (d) Variation of parameters: \(\sec\) is not in the table. \(W=3\).
- (e) Euler: \(r(r-1)+r-1=r^2-1=0\), so \(t\) and \(\frac1t\).
- (f) Power series: the coefficient \(-x\) is neither constant nor of Euler's form.
