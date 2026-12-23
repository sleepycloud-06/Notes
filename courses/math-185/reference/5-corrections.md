# Corrections to the lecture notes | 讲义勘误 · with page numbers

## Lectures 1–10
These places were checked against the pages of the lecture notes. This note uses the corrected versions. The main results of the lecture notes are all right.

- **p. 5 (L1, logistic).** “\(1\lt y(0)\lt4\)” and “\(1\lt y\lt4\)” should be \(0\lt y(0)\lt4\) and \(0\lt y\lt4\); “For \(0\lt y\), \(y'\) is negative” should be \(y\lt0\).
- **p. 10 (L2, harvesting).** “larger than 4” and “between 1 and 4” should use 3, the carrying capacity.
- **p. 12 (L3, tank).** The final answer is \(y=\frac12(3+7e^{-2t})\), not \(\frac12(3+Ae^{-2t})\).
- **p. 26 (L6).** “since our matrix is diagonalizable” should read “is not diagonalizable”.
- **p. 27 (L6).** The determinant expands as \(e^{2t}+2te^{2t}-2te^{2t}=e^{2t}\).
- **p. 36 (L7).** \(W(e^{-t},e^{2t})\): the middle step is \(2e^t-(-e^t)\). \(W(e^{-t}\cos3t,e^{-t}\sin3t)=3e^{-2t}\), not \(6e^{-2t}\).
- **p. 38 (L8 warm-up).** \(y'=6c_1e^{6t}+c_2e^{6t}+6c_2te^{6t}\): the last term needs \(t\).
- **p. 43 (L8).** The notes say critical damping returns to equilibrium more slowly than overdamping. It is the reverse: the slower root of an overdamped spring, \(\frac{-a+\sqrt{a^2-4\omega^2}}2\), is closer to 0 than the critical root \(-\omega\).
- **p. 46 (L9).** \(D^2-2D-15=(D-5)(D+3)\), not \((D+5)(D-3)\); “the result of \((D-3)y\)” should be \((D+3)y\).
- **p. 50 (L10).** “the overall coefficient of \(\cos2t\) to be 1” should be 377.
- **p. 53 (L10).** “\(y_p''-2y_p'=15y_p\)” should be \(y_p''-2y_p'-15y_p=8Ae^{5t}\).

## Lectures 11–18
- **p. 54 (L11 warm-up).** The real part is \(12e^{-2t}\cos t-4e^{-2t}\sin t\); the notes print \(e^{2t}\) in the last term, and the label under the brace says \(\cos3t\) for \(\cos t\).
- **p. 59 (L12 warm-up).** The \(c_2\) integrand is \(\frac1{4s}\cdot16\ln s\), not \(\frac s4\cdot16\ln s\); so \(G(t,s)=\frac{t^2}{4s}-\frac{s^3}{4t^2}\). The values of \(c_1\), \(c_2\), \(y_p\) are right.
- **p. 69 (L14 warm-up, \(k=4\)).** Use \(a_0=1,\ a_1=0\); the notes say \(a_0=0,\ a_1=1\), then compute with \(a_0=1\).
- **p. 81 (end of L15).** \(\sin\frac{n\pi}2\) is 0 for even \(n\) and \(1,-1,1,\dots\) for \(n=1,3,5,\dots\); the notes say 1 for even \(n\) and \(-1\) for odd \(n\).
- **p. 93 (L17, first wave example).** \(\frac22\int_0^1\) should be \(\frac21\int_0^1\).
- **p. 94 (L17, second example).** \(b_nn\pi=2\int_0^15x\sin(n\pi x)\,dx\): the factor 2 is missing (the final \(b_n\) is right). The last paragraph's “\(u_t(x,0)=x\)” means \(5x\).

## Lectures 19–25
- **p. 106 (L19, Example 3).** The transform of \(e^{-a|x|}\) is \(\frac{2a}{a^2+s^2}\), not \(\frac{2s}{a^2+s^2}\).
- **p. 108 (L20).** "\(e^{-isx}\,ex\)" should read \(e^{-isx}\,dx\).
- **pp. 110, 112, 135.** In the inversion formula the integral is over \(s\), so it ends in \(ds\), not \(dx\).
- **p. 124 (L22).** The line deriving the \(t\)-rule starts \(\mathcal L[f(t)]=\int tf(t)e^{-st}dt\); the left side should be \(\mathcal L[t\,f(t)]\).
- **p. 124 (L23 warm-up).** \(e^{ib}e^{-st}\) should be \(e^{ibt}e^{-st}\).
- **p. 129 (L24 warm-up).** Both final formulas have \(+\cos[\omega(t-1)]\); it should be \(-\cos[\omega(t-1)]\).
- **pp. 132–133 (L24).** The impulse responses should carry the factor \(H(t-t_0)\): the system is at rest before the kick.
- **p. 137 (L25).** \(e^{-2t(t-s)}\) should be \(e^{-2(t-s)}\).
- **p. 138 (L25).** The heat equation is written \(u_t=\alpha^2t\,u_{xx}\); it is \(u_t=\alpha^2u_{xx}\). In the convolution formula, the integral should end in \(ds\), not \(dx\).
