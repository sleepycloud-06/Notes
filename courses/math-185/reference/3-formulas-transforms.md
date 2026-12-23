# Transforms and Green's functions | Lectures 19–25

## [copy] Fourier, Laplace, Green | Lectures 19–25
### Fourier transform · 定义
\[\hat f(s)=\int_{-\infty}^{\infty}f(x)\,e^{-isx}\,dx\] \[f(x)=\frac1{2\pi}\int_{-\infty}^{\infty}\hat f(s)\,e^{isx}\,ds\]

Even \(f\): \(\hat f=2\int_0^\infty f\cos sx\,dx\), real. Odd \(f\): \(\hat f=-2i\int_0^\infty f\sin sx\,dx\), imaginary.

### Fourier pairs · 常用变换对
- Box \(|x|\le T\): \(\displaystyle \frac{2\sin sT}{s}\)
- \(e^{-a|x|}\): \(\displaystyle \frac{2a}{a^2+s^2}\)
- \(e^{-ax}\) for \(x\ge0\) only: \(\displaystyle \frac1{a+is}\)
- \(e^{-ax^2}\): \(\sqrt{\pi/a}\;e^{-s^2/4a}\)
- \(\delta(x-a)\): \(e^{-ias}\); \(1\): \(2\pi\delta(s)\)
- \(\cos ax\): \(\pi[\delta(s-a)+\delta(s+a)]\)
- Periodic: \(\sum2\pi c_n\delta(s-n)\)

### Fourier rules · 性质
- \(f'\to is\,\hat f\), \(f^{(k)}\to(is)^k\hat f\)
- \(x\,f\to i\,\hat f'(s)\)
- \(f(x-c)\to e^{-ics}\hat f(s)\)
- \(e^{icx}f\to\hat f(s-c)\)
- \(f(bx)\to\frac1{|b|}\hat f(s/b)\)
- \(f*g\to\hat f\,\hat g\)

Here \((f*g)(x)\) \(=\int_{-\infty}^{\infty}f(x-y)g(y)\,dy\).

### Delta and step · δ 与阶跃
\[\int_a^bf(t)\,\delta(t-t_0)\,dt=f(t_0)\]

if \(a\lt t_0\lt b\), and 0 if \(t_0\) is outside.

- \(H'(t)=\delta(t)\)
- \(f(t)=\int f(s)\,\delta(t-s)\,ds\)
- \(\hat\delta=1\), \(\mathcal L[\delta(t-t_0)]=e^{-st_0}\)

### PDEs on the whole line · 整条直线
Wave \(u_{tt}=v^2u_{xx}\), \(u=f\), \(u_t=g\) at \(t=0\):

\[\begin{aligned}u={}&\tfrac12\big[f(x+vt)+f(x-vt)\big]\\&+\frac1{2v}\int_{x-vt}^{x+vt}g(z)\,dz\end{aligned}\]

Heat \(u_t=\alpha^2u_{xx}\), \(u=f\) at \(t=0\):

\[G=\frac{e^{-x^2/4\alpha^2t}}{\sqrt{4\pi\alpha^2t}}\] \[u=\int_{-\infty}^{\infty}G(x-s,t)\,f(s)\,ds\]

### Laplace table · 拉普拉斯变换表 (wide)
| \(f(t)\) | \(\mathcal L[f](s)\) |
|---|---|
| \(1\) | \(\displaystyle \frac1s\) |
| \(t^n\) | \(\displaystyle \frac{n!}{s^{n+1}}\) |
| \(e^{at}\) | \(\displaystyle \frac1{s-a}\) |
| \(t\,e^{at}\) | \(\displaystyle \frac1{(s-a)^2}\) |
| \(\cos bt\) | \(\displaystyle \frac{s}{s^2+b^2}\) |
| \(\sin bt\) | \(\displaystyle \frac{b}{s^2+b^2}\) |
| \(\cosh bt\) | \(\displaystyle \frac{s}{s^2-b^2}\) |
| \(\sinh bt\) | \(\displaystyle \frac{b}{s^2-b^2}\) |
| \(t\sin bt\) | \(\displaystyle \frac{2bs}{(s^2+b^2)^2}\) |
| \(H(t-T)\) | \(\displaystyle \frac{e^{-sT}}s\) |
| \(\delta(t-t_0)\) | \(e^{-st_0}\) |

### Laplace rules · 性质
\[\mathcal L[y']=sY-y(0)\] \[\mathcal L[y'']=s^2Y-sy(0)-y'(0)\] \[\mathcal L[tf]=-F'(s)\] \[\mathcal L[f(t-T)H(t-T)]=e^{-sT}F\] \[\mathcal L[f*g]=F\,G\]

Here \((f*g)(t)=\int_0^tf(t-s)g(s)\,ds\). Extra, not in the notes: \(\mathcal L[e^{at}f]=F(s-a)\).

### Initial value problem by Laplace · 解题步骤
1. Transform, with the initial values.
2. Solve for \(Y\).
3. Partial fractions, or complete the square.
4. Invert term by term; for \(e^{-sT}\), shift and multiply by \(H(t-T)\).
5. Check \(y(0)\) and \(y'(0)\).

### Green's functions · 格林函数
\(G(t,s)\) solves \(L(y)=\delta(t-s)\) with \(y(0)=y'(0)=0\).

\[y_p(t)=\int_0^tG(t,s)\,f(s)\,ds\]

Constant coefficients: \(G=g(t-s)\), \(\mathcal L[g]=\frac1{p(s)}\), \(y_p=g*f\).

\[G=\frac{y_1(s)y_2(t)-y_1(t)y_2(s)}{W(s)}\]

### Partial fractions · 部分分式
- Simple factor \(s-r\): cover it, set \(s=r\).
- Repeated \((s-r)^2\): cover-up gives the \(\frac1{(s-r)^2}\) coefficient; get the \(\frac1{s-r}\) one by multiplying by \(s\) and letting \(s\to\infty\), or by plugging in a value.
- Quadratic: numerator \(Bs+C\); compare coefficients.
- Check by plugging in one value of \(s\).

## [practice] Check yourself | without looking up
? Give the Fourier transforms of (a) \(e^{-3|x|}\), (b) the function that is 1 for \(3\le x\le5\) and 0 otherwise, (c) \(x\,e^{-x^2}\). | lectures 19–21
: (a) \(\displaystyle \frac6{9+s^2}\)

(b) The box \(|x|\le1\), moved right by 4: \(\displaystyle e^{-4is}\,\frac{2\sin s}{s}\)

(c) Multiplying by \(x\) gives \(i\frac{d}{ds}\): \(\displaystyle i\frac{d}{ds}\big(\sqrt\pi\,e^{-s^2/4}\big)=-\frac{i\sqrt\pi}2\,s\,e^{-s^2/4}\)

? Which functions have the Laplace transforms (a) \(\displaystyle \frac1{(s+2)^2}\), (b) \(\displaystyle \frac{e^{-3s}}s\), (c) \(\displaystyle \frac s{s^2+4s+13}\)? | lectures 22–24
: (a) \(t\,e^{-2t}\)

(b) \(H(t-3)\)

(c) Complete the square: \(\displaystyle \frac{(s+2)-2}{(s+2)^2+9}\), so \(e^{-2t}\big(\cos3t-\frac23\sin3t\big)\)
