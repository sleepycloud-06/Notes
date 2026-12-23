# Constant coefficients, forcing and resonance | station 10 · 二阶常系数、外力与共振

## What earns the points
- **E1-26 2(1):** \(F'+F=\cos2t\), \(F(0)=\frac15\): \(F=\frac15\cos2t+\frac25\sin2t\) (integrating factor \(e^t\), [station 12](#s12))
- **E1-26 2(2):** \(y''+4y=F\): the guess \(A\cos2t+B\sin2t\) gives \(y_p''+4y_p=0\), so it fails; reason: resonance, \(\pm2i\) are roots
- **E1-26 2(3):** \(y=\frac{1+t}{20}\sin2t-\frac t{10}\cos2t\); unbounded: \(y(n\pi)=-\frac{n\pi}{10}\to-\infty\); amplitude grows like \(\frac{\sqrt5}{20}t\)
- **PS3-26:** distinct, double and complex roots; \(y''+2y'+5y=e^{-t}\): \(y_p=\frac14e^{-t}\); with \(F=5\): \(y\to1\)

Explained from the beginning: [Unit 3, section 1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s1), [Unit 3, section 2](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s2), [Unit 3, section 3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s3), [Unit 3, section 4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s4). More problems of this kind: [Unit 3, section 5](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s5).

### 讲解: 共振是重点
期中一第 2 题考的是共振：外力的频率等于固有频率。普通的猜测代进去左边恒为 0，所以必须乘 \(t\)。官方解答要求写出“为什么普通猜测不行”，以及“振幅随时间线性增长”的物理解释。

## [copy] Review notes | the steps
### The steps (wide)
① roots of \(r^2+ar+b=0\):

| roots | basis of \(y_h\) |
|---|---|
| \(r_1\ne r_2\) real | \(e^{r_1t}\), \(e^{r_2t}\) |
| double \(r\) | \(e^{rt}\), \(te^{rt}\) |
| \(\alpha\pm i\beta\) | \(e^{\alpha t}\cos\beta t\), \(e^{\alpha t}\sin\beta t\) |

② guesses:

- polynomial of degree \(k\) → general polynomial of degree \(k\)
- \(e^{\lambda t}\) → \(Ae^{\lambda t}\)
- \(\cos\omega t\) or \(\sin\omega t\) → \(A\cos\omega t+B\sin\omega t\)
- \(e^{\alpha t}\cos\beta t\) or \(e^{\alpha t}\sin\beta t\) → \(e^{\alpha t}(A\cos\beta t\) \(+B\sin\beta t)\)

③ overlap: if the guess solves the homogeneous equation, multiply by \(t\) (by \(t^2\) for a double root)

### Resonance (no damping) (wide)
\[y''+\omega^2y=F_0\cos\omega t\] \[\Rightarrow\ y_p=\frac{F_0}{2\omega}\,t\sin\omega t\] For \(F_0\sin\omega t\): \(y_p=-\frac{F_0}{2\omega}\,t\cos\omega t\).

### Then (wide)
④ \(y=y_h+y_p\), **then** use the initial values

⑤ \(A\cos\omega t+B\sin\omega t\) \(=R\cos(\omega t-\varphi)\), \(R=\sqrt{A^2+B^2}\)

⑥ \(my''+cy'+ky=0\): \(c^2\lt4mk\) underdamped (oscillates), \(=\) critical, \(\gt\) overdamped

## Why these steps | 讲解
② 外力是 \(\cos\) 时，猜测也要同时写 \(\cos\) 和 \(\sin\)：方程里有 \(y'\) 项时，两者会混在一起。

③ 判断重叠的方法：看外力的“指数”（\(e^{\lambda t}\) 的 \(\lambda\)，或 \(\cos\omega t\) 对应的 \(\pm i\omega\)）是不是特征根。是单根就乘 \(t\)，是重根就乘 \(t^2\)。

共振公式可以直接用，但最好会推：对 \(y=t(A\cos\omega t+B\sin\omega t)\) 有 \(y''+\omega^2y\) \(=2\omega(-A\sin\omega t+B\cos\omega t)\)。

④ 初值必须加在 \(y_h+y_p\) 上，不能只加在 \(y_h\) 上。

## Traps
- **Wrong:** fitting the initial values to \(y_h\) alone. **Right:** fit them to \(y_h+y_p\).
- **Wrong:** forgetting the factor \(t\) when the guess overlaps.
- **Wrong:** guessing only \(A\cos\omega t\) for a cosine force when there is a \(y'\) term.
- **Wrong:** calling a damped system resonant with unbounded growth. **Right:** with damping every solution stays bounded.

**Check:** substitute \(y_p\); \(y(0)\), \(y'(0)\); long-time behavior matches the roots

### 讲解: 易错点
第一条是很常见的错误：先用初值定了 \(c_1,c_2\)，再加上 \(y_p\)，结果不满足初值。

## [practice] Model problems | cover the solution first
? (a) \(y''+9y=6\sin3t\), \(y(0)=y'(0)=0\): solve; is \(y\) bounded? (b) Find a particular solution of \(y''+2y'+9y=6\sin3t\) and the long-time behavior. | like E1-26 2 · ★★★
: (a) roots \(\pm3i\); the forcing frequency is 3 (resonance: \(A\cos3t+B\sin3t\) solves the homogeneous equation)

guess \(t(A\cos3t+B\sin3t)\):

\[y''+9y=6(-A\sin3t+B\cos3t)\]

so \(A=-1\), \(B=0\)

\[y=c_1\cos3t+c_2\sin3t-t\cos3t\]

\(y(0)=c_1=0\); \(y'(0)=3c_2-1=0\) ⇒ \(c_2=\frac13\)

!copy **Answer (a):** \(y=\tfrac13\sin3t-t\cos3t\)

**So:** unbounded: \(y\big(\frac{2\pi k}3\big)=-\frac{2\pi k}3\to-\infty\); the force pushes in phase every cycle

(b) roots \(-1\pm2\sqrt2\,i\); \(3i\) is not a root, so guess \(A\cos3t+B\sin3t\):

\[y''+2y'+9y=6B\cos3t-6A\sin3t\]

so \(A=-1\), \(B=0\)

**So:** \(y_p=-\cos3t\); \(y_h\) decays, so \(y\to-\cos3t\): bounded, amplitude 1

**讲解** (a) 和期中一第 2 题完全同一类。三个要写出来的点：为什么普通猜测失败（共振）；乘 \(t\) 的猜测；无界的证明（取一列具体的时刻，\(y\) 趋于负无穷）。

(b) 加了阻尼以后，\(3i\) 不再是特征根，普通猜测就能用。齐次解按 \(e^{-t}\) 衰减，长期只剩一个振幅固定的振动。这说明阻尼消除了共振的无限增长。
