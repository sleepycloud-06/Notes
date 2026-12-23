# First-order equations | station 12 · 一阶方程

## What earns the points
- **PS1-26 1:** \(y'=4y-y^2\): equilibria 0 (unstable), 4 (stable); \(\displaystyle y=\frac4{1+ce^{-4x}}\); for \(c\lt0\) the denominator vanishes at \(x^*=\frac14\ln(-c)\): \(y\gt4\) for \(x\gt x^*\), \(y\lt0\) (no biological meaning) for \(x\lt x^*\)
- **PS1-26 2:** \(T'=-k(T-R)\): \(T=R\) stable; with \(R=R_0+\epsilon t\), \(y=T-R\) gives \(y'=-ky-\epsilon\), stable at \(y^*=-\frac\epsilon k\): the coffee lags the room by \(\frac\epsilon k\)
- **E1-26 2(1):** \(F'+F=\cos2t\): \(\mu=e^t\), \(F=\frac15(\cos2t+2\sin2t)+Ce^{-t}\); \(F(0)=\frac15\) ⇒ \(C=0\)

Explained from the beginning: [Unit 1, section 2](https://sleepycloud-06.github.io/Notes/courses/math-185/unit1-first-order.html#s2), [Unit 1, section 3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit1-first-order.html#s3). More problems of this kind: [Unit 1, section 4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit1-first-order.html#s4).

### 讲解: 多半是大题里的一步
一阶方程多半不会单独成题，而是作为大题的一步出现，就像期中一第 2 题先解出外力 \(F\)。所以这一站只需要保证三种方法都熟练、不出错。

## [copy] Review notes | the steps
### The steps (wide)
① separable \(y'=g(x)h(y)\): constant solutions \(h(y_0)=0\) first, then \(\int\frac{dy}{h(y)}=\int g\,dx\)

② linear \(y'+p(x)y=q(x)\): \(\mu=e^{\int p}\), \((\mu y)'=\mu q\), \(y=\frac1\mu\big(\int\mu q\,dx+C\big)\)

③ autonomous \(y'=f(y)\): equilibria \(f(y^*)=0\); stable if \(f'(y^*)\lt0\), unstable if \(f'(y^*)\gt0\)

④ mixing: \(Q'=\text{rate in}-\text{rate out}\), with rate out \(=\frac QV\times\text{outflow}\)

## Why these steps | 讲解
① 分离变量之前先找常数解，因为除以 \(h(y)\) 时会把它们丢掉。

② 积分因子的推导要会写：乘 \(\mu\) 以后左边正好是 \((\mu y)'\)。期中一官方解答就写了这一行。

③ 稳定性看 \(f\) 在平衡点附近的符号：左边为正、右边为负，解从两侧都流向它，就是稳定的。

## Traps
- **Wrong:** dividing by \(h(y)\) and stopping there. **Right:** put the constant solutions \(h(c)=0\) back in.
- **Wrong:** reading off \(p(t)\) before the coefficient of \(y'\) is 1. **Right:** standard form first, then \(\mu=e^{\int p\,dt}\).
- **Wrong:** \(\mu y=\int\mu q\,dt\), and \(+C\) added at the end. **Right:** \(+C\) comes with the integral, so it is divided by \(\mu\) too.
- **Wrong:** \(\ln y\) without absolute value. **Right:** \(\ln|y|\); the initial value decides the sign.

**Check:** the initial value, and the limit for large \(t\) against the equilibria

## [practice] Model problems | cover the solution first
? (a) Solve \(y'+2y=4t\), \(y(0)=1\), and describe \(y\) for large \(t\). (b) Find the equilibria of \(y'=y(3-y)(y-1)\) and their stability. | like PS1-26 · ★★
: (a) \(\mu=e^{2t}\): \((e^{2t}y)'=4te^{2t}\)

\[e^{2t}y=2te^{2t}-e^{2t}+C\] \[y=2t-1+Ce^{-2t}\]

\(y(0)=-1+C=1\) ⇒ \(C=2\):

!copy **Answer (a):** \(y=2t-1+2e^{-2t}\)

**So:** for large \(t\), \(y\approx2t-1\): it follows the ramp \(2t\) with a lag of 1

(b) \(f=y(3-y)(y-1)\): equilibria \(0,1,3\)

| \(y^*\) | \(f'(y^*)\) | stability |
|---|---|---|
| 0 | \(-3\) | stable |
| 1 | \(2\) | unstable |
| 3 | \(-6\) | stable |

**讲解** (a) \(\int4te^{2t}dt\) 用分部积分。长期行为：\(Ce^{-2t}\) 消失，解跟着 \(2t\) 走，但慢 1。这和 PS1-26 第 2 题“室温线性上升时咖啡温度的滞后”是同一个现象：方程可以写成 \(y'=-2(y-2t)\)，滞后量 \(\frac\epsilon k=\frac22=1\)。

(b) 也可以不求导，直接看符号：\(y\) 在 0 和 1 之间时 \(f\lt0\)，在 1 和 3 之间时 \(f\gt0\)，所以 1 是“排斥”的，0 和 3 是“吸引”的。
