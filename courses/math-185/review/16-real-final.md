# The last problem of the real final | December 2026 · 期末第 3 题

## Why this problem is worth keeping | F26 3
It uses half of the formula sheet in one line of thought: definition → derivative rule → heat equation → Gaussian formula twice → total heat. The homework had the same problem with other numbers (PS8-26 1), and station 2 has the recipe.

Where the steps are explained: [Unit 6, section 3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit6-fourier-transform.html#s3) and [station 2](#s2).

## [copy] The five steps
### Heat on the whole line
1. transform in \(x\): \(\partial_t\hat u=-y^2\hat u\)
2. solve in \(t\) for fixed \(y\): \(\hat u=C(y)e^{-y^2t}\), and \(t=0\) gives \(C(y)=\hat u(y,0)\)
3. put in the starting values
4. invert: match the exponent to find \(a\), then repair the factor in front
5. say: same transform, same function
### Total heat
\(\int u\,dx=\hat u(0,t)=\hat u(0,0)\): it never changes, because \(e^{-y^2t}=1\) at \(y=0\)

## [practice] The problem
? The last problem of the real final, retold. (22 points; the formula sheet was given.) | F26 3
1. *(5)* \(f=1\) for \(-1\le x\lt1\) and 0 otherwise. (a) Compute \(\hat f(y)\) from the definition and write it without \(i\). (b) Compute \(\widehat{f'}\) from \(f'=\delta(x+1)-\delta(x-1)\) and compare with \(iy\hat f\).
2. *(4)* For \(u_t=u_{xx}\) on the whole line, prove \(\hat u(y,t)=\hat u(y,0)\,e^{-y^2t}\).
3. *(7)* Let \(u(x,0)=e^{-x^2}\). (a) Find \(\hat u(y,0)\) and \(\hat u(y,t)\). (b) Find the \(a\) for which \(e^{-y^2/4a}\) is the exponential in \(\hat u(y,t)\), and use the Gaussian formula again to find \(u(x,t)\). (c) Find \(u(0,t)\) and its limit.
4. *(3)* Find the total heat \(\int u\,dx=\hat u(0,t)\) for (3). Does it depend on \(t\)?
5. *(3)* Now let \(u(x,0)=f(x)\) from (1). Write \(\hat u(y,t)\) and find the total heat.
: **(1a)** Only \([-1,1)\) counts:

\[\hat f(y)=\int_{-1}^1e^{-ixy}dx=\frac{e^{-iy}-e^{iy}}{-iy}=\frac{2\sin y}{y}\]

and \(\hat f(0)=\int f\,dx=2\).

**(1b)** \(\int\delta(x-c)\,e^{-ixy}dx=e^{-icy}\), so

\[\widehat{f'}=e^{iy}-e^{-iy}=2i\sin y=iy\cdot\frac{2\sin y}{y}=iy\hat f\ \checkmark\]

**(2)** Transform both sides in \(x\). The time derivative comes out of the integral, and the derivative rule is used twice:

\[\partial_t\hat u=\widehat{u_t}=\widehat{u_{xx}}=(iy)^2\hat u=-y^2\hat u\]

For each fixed \(y\) this is \(F'=-y^2F\), an ordinary equation in \(t\). Its solutions are \(\hat u(y,t)=C(y)\,e^{-y^2t}\). At \(t=0\) the exponential is 1, so \(C(y)=\hat u(y,0)\).

!copy \(\hat u(y,t)=\hat u(y,0)\,e^{-y^2t}\)

**(3a)** The Gaussian formula with \(a=1\):

\[\hat u(y,0)=\sqrt\pi\,e^{-y^2/4},\qquad \hat u(y,t)=\sqrt\pi\,e^{-y^2/4-y^2t}=\sqrt\pi\,e^{-y^2(1+4t)/4}\]

**(3b)** Match the exponents: \(\frac1{4a}=\frac{1+4t}4\), so \(a=\frac1{1+4t}\). The formula for this \(a\) says

\[\widehat{e^{-x^2/(1+4t)}}=\sqrt{\pi(1+4t)}\;e^{-y^2(1+4t)/4}\]

This is \(\sqrt{1+4t}\) times \(\hat u(y,t)\), so \(\hat u(y,t)\) is the transform of \(\frac1{\sqrt{1+4t}}e^{-x^2/(1+4t)}\). Two functions with the same transform are equal:

!copy \(u(x,t)=\frac1{\sqrt{1+4t}}\,e^{-x^2/(1+4t)}\)

**(3c)** \(u(0,t)=\frac1{\sqrt{1+4t}}\to0\).

**(4)** \(\hat u(0,t)=\sqrt\pi\), for every \(t\). The heat spreads out, but none is lost.

**(5)** By (2) with \(\hat u(y,0)=\hat f(y)\):

\[\hat u(y,t)=\frac{2\sin y}{y}\,e^{-y^2t}\]

Total heat: \(\hat u(0,t)=\hat f(0)\cdot1=2\), for every \(t\).

**讲解** 三个最容易卡住的地方：

- **(2) 后半段。**变换以后，\(y\) 只是一个参数，方程是关于 \(t\) 的一阶 ODE，和 \(F'=-kF\) 一样。“常数”可以随 \(y\) 变，所以写成 \(C(y)\)，再代 \(t=0\) 定出 \(C(y)=\hat u(y,0)\)。这两句话就是“证明”的全部内容。
- **(3b) 的系数。**先只看指数，找到 \(a\)；再写出这个 \(a\) 的完整公式；最后比较前面的系数：需要 \(\sqrt\pi\)，公式给 \(\sqrt{\pi(1+4t)}\)，所以要除以 \(\sqrt{1+4t}\)。最后写一句“变换相同，函数就相同”。
- **(5) 的 \(e^{-y^2t}\)。**\(\hat u(y,t)\) 一定带这个因子。总热量不随 \(t\) 变，只是因为代了 \(y=0\)，这个因子变成 1，不是因为它不存在。

整道题的骨架在[第 2 站](#s2)，和 PS8-26 第 1 题几乎一样，只换了数字。
