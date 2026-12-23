# Power series solutions | station 8 · 幂级数解

## What earns the points
- **E2-26 1:** \(y''+a^2y=0\), \(y(0)=1\), \(y'(0)=0\): \(\displaystyle c_{n+2}=-\frac{a^2c_n}{(n+2)(n+1)}\); odd \(c_n=0\); \(y=1-\frac{a^2x^2}{2}+\frac{a^4x^4}{24}-\dots=\cos ax\), the same as from \(r=\pm ia\)
- **PS5-26 1(7):** \(y''-xy=0\): \(a_2=0\), \(\displaystyle a_{n+2}=\frac{a_{n-1}}{(n+1)(n+2)}\); \(y_1=1+\frac{x^3}6+\frac{x^6}{180}+\dots\), \(y_2=x+\frac{x^4}{12}+\frac{x^7}{504}+\dots\); \(y=y_1+cy_2\) with \(c=-\frac{y_1(L)}{y_2(L)}\approx-1.08\) for \(L=1\)

Explained from the beginning: [Unit 4, section 2](https://sleepycloud-06.github.io/Notes/courses/math-185/unit4-variation-and-series.html#s2), [Unit 4, section 3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit4-variation-and-series.html#s3). More problems of this kind: [Unit 4, section 4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit4-variation-and-series.html#s4).

### 讲解: 两种方法互相印证
期中二第 1 题的结构：先用特征方程解，再用幂级数解，最后认出两者是同一个函数。这种“用两种方法做、互相印证”的题型值得多练。

PS5-26 的方程系数里有 \(x\)，没有封闭解，只能写前几项。这里的关键是 \(x^0\) 的方程要单独写（得到 \(a_2=0\)），以及递推是跳 3 步的。

## [copy] Review notes | the steps
### The steps (wide)
① \(y=\sum a_nx^n\), \(y'=\sum na_nx^{n-1}\), \(y''=\sum n(n-1)a_nx^{n-2}\)

② rewrite every sum with \(x^n\):

| term | as a sum of \(x^n\) |
|---|---|
| \(y''\) | \(\sum_{n\ge0}(n+2)(n+1)a_{n+2}x^n\) |
| \(xy'\) | \(\sum_{n\ge0}na_nx^n\) |
| \(xy\) | \(\sum_{n\ge1}a_{n-1}x^n\) |
| \(x^2y\) | \(\sum_{n\ge2}a_{n-2}x^n\) |

③ powers where some sums have not started yet give separate equations (e.g. \(x^0\): \(2a_2=0\))

④ general \(n\): the recursion; \(a_0=y(0)\) and \(a_1=y'(0)\) are free

⑤ \(y_1\): \(a_0=1,a_1=0\); \(y_2\): \(a_0=0,a_1=1\); recognize \(e^x,\cos,\sin,\cosh,\sinh,e^{\pm x^2/2}\)

⑥ check by substituting the first few terms

## Why these steps | 讲解
② 平移下标的规则：想要 \(x^n\)，就看原来的指数比 \(n\) 多了还是少了多少。例如 \(xy=\sum a_kx^{k+1}\)，令 \(n=k+1\)，系数变成 \(a_{n-1}\)，求和从 \(n=1\) 开始。

③ 各个和的起点不一样时，起点之前的那几个幂次要单独列方程。这是丢分最多的地方。

⑤ 认出级数的方法：算出通项（比如 \(a_{2k}=\frac{(-1)^k}{2^kk!}\)），和已知级数对照。

## Traps
- **Wrong:** shifting \(xy=\sum a_kx^{k+1}\) to \(\sum a_{n-1}x^n\) but keeping the start at \(n=0\). **Right:** it starts at \(n=1\).
- **Wrong:** forgetting the \(x^0\) equation (Airy: \(2a_2=0\)).
- **Wrong:** mixing up \(y_1,y_2\). **Right:** \(a_0=y(0)\), \(a_1=y'(0)\).

**Check:** substitute the first terms; compare with the characteristic equation when the coefficients are constant

### 讲解: 易错点
写递推之前，先把每个和平移后的起点写出来，再决定哪些幂次要单独处理。

## [practice] Model problems | cover the solution first
? \(y''+xy'+y=0\). Find the recursion, \(y_1\) and \(y_2\) up to \(x^7\), and identify \(y_1\). | like PS5-26 1(7) · ★★★
: ① by the table, the coefficient of \(x^n\) (all sums start at \(n=0\)):

\[(n+2)(n+1)a_{n+2}+na_n+a_n=0\] \[a_{n+2}=-\frac{a_n}{n+2}\quad(n\ge0)\]

② \(a_0=1,a_1=0\): \(a_2=-\frac12\), \(a_4=\frac18\), \(a_6=-\frac1{48}\); odd terms 0

\[y_1=1-\frac{x^2}2+\frac{x^4}8-\frac{x^6}{48}+\dots\]

③ \(a_0=0,a_1=1\): \(a_3=-\frac13\), \(a_5=\frac1{15}\), \(a_7=-\frac1{105}\)

\[y_2=x-\frac{x^3}3+\frac{x^5}{15}-\frac{x^7}{105}+\dots\]

④ \(a_{2k}=\frac{(-1)^k}{2\cdot4\cdots2k}=\frac{(-1)^k}{2^kk!}\) ⇒ \(y_1=e^{-x^2/2}\)

**Check:** \(y=e^{-x^2/2}\): \(y'=-xy\), \(y''=(x^2-1)y\); so \(y''+xy'+y\) \(=(x^2-1-x^2+1)y=0\)

**讲解** ① 这里三个和平移后都从 \(n=0\) 开始（\(xy'\) 在 \(n=0\) 时那一项本来就是 0），所以没有单独的低次方程，一个递推覆盖全部。

④ 认出 \(y_1\)：分母 \(2\cdot4\cdot6\cdots\) 就是 \(2^kk!\)，正好是 \(e^{-x^2/2}\) 的级数。最后代回方程检查。

额外的观察：方程可以写成 \((y'+xy)'=0\)，这也解释了为什么 \(e^{-x^2/2}\) 是解。
