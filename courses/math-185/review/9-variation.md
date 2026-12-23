# Variation of parameters and Euler equations | station 9 · 参数变易法与欧拉方程

## What earns the points | PS5-26 2: \(y''+y=\sec t\), \(|t|\lt\frac\pi2\)
- **(1):** \(\sec t\) is not a polynomial, exponential, sine or cosine (or a product of these), so there is no guess
- **(2)(3):** \(y_1=\cos t\), \(y_2=\sin t\), \(W=1\); \(u_1=\int-\tan t\,dt=\ln|\cos t|\), \(u_2=t\)
- **(4)(5):** \(y_p=\cos t\ln(\cos t)+t\sin t\); with \(y(0)=1\), \(y'(0)=0\): \(y=\cos t+\cos t\ln(\cos t)+t\sin t\)
- **(6):** as \(t\to\frac\pi2^-\): \(y\to\frac\pi2\) (bounded, since \(s\ln s\to0\)) but \(y'\to+\infty\)

Explained from the beginning: [Unit 4, section 1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit4-variation-and-series.html#s1). More problems of this kind: [Unit 4, section 4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit4-variation-and-series.html#s4).

### 讲解: 固定的出题顺序
参数变易法的题目基本就是这个顺序：说明为什么不能用待定系数法 → 齐次解和 \(W\) → 两个积分 → 特解和通解 → 初值。最后一问常问解的性质（是否有界）。

## [copy] Review notes | the steps
### The steps (wide)
① standard form \(y''+p\,y'+q\,y=f\) (because the formulas assume the coefficient of \(y''\) is 1)

② two independent homogeneous solutions and \(W=y_1y_2'-y_1'y_2\)

③ the formulas:

\[u_1=-\int\frac{y_2f}{W}dt,\qquad u_2=\int\frac{y_1f}{W}dt\]

\(y_p=u_1y_1+u_2y_2\); integration constants only add homogeneous solutions.

### Euler equations \(t^2y''+aty'+by=0\), \(t\gt0\) (wide)
④ try \(y=t^r\): \(r(r-1)+ar+b=0\)

| roots | solutions |
|---|---|
| \(r_1\ne r_2\) real | \(t^{r_1}\), \(t^{r_2}\) |
| double \(r\) | \(t^r\), \(t^r\ln t\) |
| \(\alpha\pm i\beta\) | \(t^\alpha\cos(\beta\ln t)\), \(t^\alpha\sin(\beta\ln t)\) |

## Why these steps | 讲解
① 最常见的错误：欧拉方程 \(t^2y''+\dots=g\) 直接把 \(g\) 当成 \(f\)。必须先除以 \(t^2\)，\(f=g/t^2\)。

③ 负号在 \(u_1\) 上。记法：\(u_1\) 的被积函数里是“另一个解” \(y_2\)，带负号。

④ 欧拉方程的特征方程是 \(r(r-1)+ar+b\)，不是 \(r^2+ar+b\)。重根时第二个解是 \(t^r\ln t\)（对应常系数方程的 \(te^{rt}\)）。

## Traps
- **Wrong:** using the right side before dividing by the coefficient of \(y''\).
- **Wrong:** \(u_1=+\int\frac{y_2f}W\). **Right:** the minus sign belongs to \(u_1\).
- **Wrong:** Euler double root: \(t\cdot t^r\). **Right:** \(t^r\ln t\).

**Check:** substitute \(y_p\) back; it must give \(f\) exactly

### 讲解: 易错点
参数变易法的答案容易验证：把 \(y_p\) 代回原方程。时间紧的时候至少检查最高次项。

## [practice] Model problems | cover the solution first
? Find the general solution of \(\displaystyle y''-2y'+y=\frac{e^t}{t}\), \(t\gt0\). | like PS5-26 2 · ★★★
: ① \(r^2-2r+1=(r-1)^2\): \(y_1=e^t\), \(y_2=te^t\)

\[W=e^t(e^t+te^t)-e^t\cdot te^t=e^{2t}\]

② \(\displaystyle u_1'=-\frac{te^t\cdot e^t/t}{e^{2t}}=-1\), \(\displaystyle u_2'=\frac{e^t\cdot e^t/t}{e^{2t}}=\frac1t\)

③ \(u_1=-t\), \(u_2=\ln t\): \(y_p=-te^t+te^t\ln t\); drop \(-te^t\) (because it is \(-y_2\))

!copy **Answer:** \(y=(c_1+c_2t)\,e^t+t\,e^t\ln t\)

**讲解** 外力 \(\frac{e^t}t\) 不在待定系数法的表里（有 \(\frac1t\)），所以用参数变易法。

重根 \(r=1\)，两个齐次解是 \(e^t\) 和 \(te^t\)。积分都很简单。\(y_p\) 里的 \(-te^t\) 是齐次解，可以并进 \(c_2\)。

? Solve \(t^2y''-3ty'+4y=t^2\), \(t\gt0\). | beyond PS5-26 2 · ★★★
: ① \(r(r-1)-3r+4=(r-2)^2\): \(y_1=t^2\), \(y_2=t^2\ln t\)

② divide by \(t^2\): \(f=1\); \(W=t^2(2t\ln t+t)-2t\cdot t^2\ln t\) \(=t^3\)

③ \(\displaystyle u_1'=-\frac{t^2\ln t}{t^3}=-\frac{\ln t}t\), \(\displaystyle u_2'=\frac{t^2}{t^3}=\frac1t\)

④ \(u_1=-\frac12(\ln t)^2\), \(u_2=\ln t\): \(y_p=-\frac12t^2(\ln t)^2+t^2(\ln t)^2\)

!copy **Answer:** \(y=c_1t^2+c_2t^2\ln t+\tfrac12t^2(\ln t)^2\)

**讲解** ② 这一步决定成败：原方程右边是 \(t^2\)，除以 \(t^2\) 以后 \(f=1\)。如果用 \(f=t^2\)，答案会多出一个 \(t^2\) 因子。

③ \(\int\frac{\ln t}t\,dt=\frac12(\ln t)^2\)（令 \(w=\ln t\)）。
