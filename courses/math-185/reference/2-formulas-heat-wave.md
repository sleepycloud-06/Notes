# Heat, waves and Fourier series | Lectures 14–18

## [copy] Separation, heat, waves, series | Lectures 14–18
### Separation of variables · 分离变量
1. \(u=XT\); divide; both sides \(=\lambda\)
2. BCs → conditions on \(X\)
3. three cases of \(X''=\lambda X\)
4. \(T_n\); add all modes
5. IC → Fourier coefficients

### \(X''=\lambda X\) on \([0,L]\) · 本征函数
- \(X(0)=X(L)=0\): \(\sin\frac{n\pi x}L\), \(n\ge1\)
- \(X'(0)=X'(L)=0\): \(\cos\frac{n\pi x}L\), \(n\ge0\)
- \(X(0)=X'(L)=0\): \(\sin\frac{(2n-1)\pi x}{2L}\)
- \(X'(0)=X(L)=0\): \(\cos\frac{(2n-1)\pi x}{2L}\)

\(\lambda_n=-k_n^2\) where \(X_n\) uses \(k_nx\).

### Heat \(u_t=\alpha^2u_{xx}\) · 热方程
\[u=\sum c_ne^{-\alpha^2n^2\pi^2t/L^2}\sin\frac{n\pi x}L\]

\(c_n=\frac2L\int_0^Lf\sin\frac{n\pi x}L\,dx\). Insulated: cosines and \(\frac{a_0}2\), \(u\to\) average. Ends \(A,B\): subtract \(y=A+(B-A)\frac xL\).

### Wave \(u_{tt}=v^2u_{xx}\) · 波动方程
\[\begin{aligned}u=\sum\big[&a_n\cos\omega_nt\\&+b_n\sin\omega_nt\big]\sin\frac{n\pi x}L\end{aligned}\]

\(\omega_n=\frac{vn\pi}L\); \(a_n\) = sine coefficients of \(f\); \(b_n\omega_n\) = sine coefficients of \(g\). Period \(\frac{2L}v\).

### Fourier series, period \(2L\) · 傅里叶级数
\[a_n=\frac1L\int_{-L}^Lf\cos\frac{n\pi x}L\,dx\] \[b_n=\frac1L\int_{-L}^Lf\sin\frac{n\pi x}L\,dx\]

constant term \(\frac{a_0}2\). Even: \(b_n=0\), \(a_n=\frac2L\int_0^L\). Odd: \(a_n=0\), \(b_n=\frac2L\int_0^L\). At a jump: the average.

### Complex series · 复傅里叶级数
\[c_n=\frac1{2\pi}\int_{-\pi}^\pi f\,e^{-inx}\,dx\]

\(n\in\mathbb Z\); \(c_0=\frac{a_0}2\); \(c_{\pm n}=\frac{a_n\mp ib_n}2\); real \(f\): \(a_n=2\,\mathrm{Re}\,c_n\), \(b_n=-2\,\mathrm{Im}\,c_n\).

### Integrals · 常用积分
- \(\int_0^\pi x\sin nx=\frac{\pi(-1)^{n+1}}n\); \(\int_0^\pi x\cos nx=\frac{(-1)^n-1}{n^2}\)
- \(\sin n\pi=0\), \(\cos n\pi=e^{in\pi}=(-1)^n\)
- \(\int e^{ax}\sin nx=\mathrm{Im}\int e^{(a+in)x}\)
- \(\sum\frac1{n^2}=\frac{\pi^2}6\), \(1-\frac13+\frac15-\cdots=\frac\pi4\)

## [practice] Check yourself | without looking up
? Write the form of the solution: (a) \(u_t=4u_{xx}\), \(u=0\) at \(x=0\) and \(x=2\); (b) \(u_t=u_{xx}\), insulated ends at 0 and \(\pi\); (c) \(u_{tt}=9u_{xx}\), fixed ends at 0 and \(\pi\). | lectures 14–18
: (a) \(\alpha^2=4\), \(L=2\): \[u=\sum_{n\ge1}c_n\,e^{-n^2\pi^2t}\sin\frac{n\pi x}2\]

(b) \[u=\frac{a_0}2+\sum_{n\ge1}a_n\,e^{-n^2t}\cos nx\]

(c) \(v=3\), so \(\omega_n=3n\): \[u=\sum_{n\ge1}\big(a_n\cos3nt+b_n\sin3nt\big)\sin nx\] The sine coefficients of the initial velocity are \(3n\,b_n\), not \(b_n\).
