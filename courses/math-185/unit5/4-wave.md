# The wave equation | Lecture 17 · 波动方程

## The plan of this lecture | 17.0
- **Question:** How does a string fixed at both ends vibrate?

1. warm-up: sine and cosine series of a piecewise \(f\)
2. the problem: position and velocity at \(t=0\)
3. separation: the same \(X_n\), a new \(T_n\)
4. matching both initial conditions
5. example: a plucked string
6. example: with a starting velocity
7. heat versus wave

### 讲解: 这一讲的思路
波动方程的解法和热方程几乎一样，唯一的区别是时间方程变成二阶的：\(T''\) 代替 \(T'\)。所以每个模态不再衰减，而是永远振动；初始条件也多了一个（初始速度），对应时间部分多出的一组系数。

## Warm-up: a piecewise function | 17.1 ★★★ · lecture notes
- **Given:** \(f=0\) on \((0,1]\), \(f=2-x\) on \((1,2)\); \(L=2\), so \(\frac2L=1\)

① only \(\int_1^2\) survives; by parts with \(u=2-x\):

\[\begin{aligned}b_n&=\int_1^2(2-x)\sin\frac{n\pi x}2\,dx\\&=\frac2{\pi^2n^2}\Big(\pi n\cos\frac{n\pi}2+2\sin\frac{n\pi}2\Big)\end{aligned}\]

② cosine series:

\[a_0=\int_1^2(2-x)\,dx=\frac12\] \[\begin{aligned}a_n=-\frac2{\pi^2n^2}\Big(&\pi n\sin\frac{n\pi}2\\&+2\cos n\pi-2\cos\frac{n\pi}2\Big)\end{aligned}\]

**Check:** \(n=1\): \(b_1=\frac4{\pi^2}\) (directly: \(\frac2{\pi^2}(0+2)\))

- **Note:** \(\sin\frac{n\pi}2\), \(\cos\frac{n\pi}2\) stay as they are; they repeat every 4 ([T7](#s2-c3))

### 讲解: 分段函数分段积
分段函数按定义拆开积分，\(f=0\) 的一段贡献 0。\(L=2\) 时公式前面的 \(\frac2L=1\)。

分部积分：\(u=2-x\)，\(dv=\sin\frac{n\pi x}2\,dx\)，\(v=-\frac2{n\pi}\cos\frac{n\pi x}2\)。下限 \(x=1\) 处出现 \(\cos\frac{n\pi}2\)，上限 \(x=2\) 处 \(u=0\)；再积一次得到 \(\sin\frac{n\pi}2\) 那一项。

积分限不在 \(L\) 的整数倍时，答案会含 \(\sin\frac{n\pi}2\)、\(\cos\frac{n\pi}2\)，不能化成 \((-1)^n\)。保留原样就是完整答案。

## The problem | 17.2
\[\begin{gathered}u_{tt}=v^2u_{xx},\quad0\lt x\lt L\\u(0,t)=0=u(L,t)\\u(x,0)=f(x),\quad u_t(x,0)=g(x)\end{gathered}\]

- \(u\): vertical displacement of a string fixed at both ends
- **Two ICs:** second order in \(t\) ⇒ starting position \(f\) and starting velocity \(g\)

### 讲解: 弯得越厉害，拉力越大
\(u_{tt}\) 是加速度，\(u_{xx}\) 是弦的弯曲程度：弯得越厉害，张力把它拉回去的力越大。这和弹簧 \(y''=-ky\) 是一个道理，所以解会振动。

时间上是二阶方程，和弹簧一样需要两个初始条件：初始位置和初始速度。

## Separation | 17.3
① \(u=XT\), divide by \(v^2XT\):

\[\frac{T''}{v^2T}=\frac{X''}X=\lambda\]

② same \(X\) problem as heat ⇒ \(\lambda_n=-\frac{n^2\pi^2}{L^2}\), \(X_n=\sin\frac{n\pi x}L\)

③ time: \(T_n''+\big(\frac{vn\pi}L\big)^2T_n=0\): simple harmonic motion

!copy **General solution:** \[\begin{aligned}u=\sum_{n=1}^\infty\Big[&a_n\cos\frac{vn\pi t}L\\&+b_n\sin\frac{vn\pi t}L\Big]\sin\frac{n\pi x}L\end{aligned}\]

### 讲解: 空间部分完全相同
空间部分和热方程完全相同：同样的 \(X''=\lambda X\)、同样的边界条件，结果也是 \(\sin\frac{n\pi x}L\)。区别只在时间部分：\(T''=-\omega_n^2T\) 是弹簧方程，解是 \(\cos\omega_nt\) 和 \(\sin\omega_nt\)，其中 \(\omega_n=\frac{vn\pi}L\)。

每个时间部分有两个系数 \(a_n,b_n\)，下一张卡片用两个初始条件分别确定。

## Matching the initial conditions | 17.4
① position, \(t=0\): \(\sum a_n\sin\frac{n\pi x}L=f\)

\[a_n=\frac2L\int_0^Lf(x)\sin\frac{n\pi x}L\,dx\]

② velocity: differentiate in \(t\), then \(t=0\) (chain rule gives the factor \(\frac{vn\pi}L\))

\[u_t(x,0)=\sum b_n\,\frac{vn\pi}L\,\sin\frac{n\pi x}L=g\]

!copy **Velocity coefficients:** \[b_n\cdot\frac{vn\pi}L=\frac2L\int_0^Lg(x)\sin\frac{n\pi x}L\,dx\]

**Careful:** \(b_n\) is the sine coefficient of \(g\) **divided by** \(\frac{vn\pi}L\).

### 讲解: 别忘了乘 ωₙ
记 \(\omega_n=\frac{vn\pi}L\)。对 \(t\) 求导再令 \(t=0\)：余弦项变成 \(-a_n\omega_n\sin0=0\)，正弦项变成 \(b_n\omega_n\cos0=b_n\omega_n\)。所以 \(g\) 的正弦系数是 \(b_n\omega_n\)，求 \(b_n\) 还要再除以 \(\omega_n\)。这是波动方程题最常见的错误。

\(a_n\) 只由 \(f\) 决定，\(b_n\) 只由 \(g\) 决定，两组分开算。

## Example 1: a plucked string | 17.5 ★★ · lecture notes
- **Given:** \(u_{tt}=u_{xx}\), \(L=1\), \(f=4x(1-x)\), \(g=0\)

① \(g=0\) ⇒ \(b_n=0\)

② \(a_n\) = sine coefficients of \(4x(1-x)\) ([16.5](#s3-c6)) \(=\frac{16(1-(-1)^n)}{n^3\pi^3}\)

!copy **Solution:** \[u=\frac{32}{\pi^3}\sum_{n\text{ odd}}\frac{\cos(n\pi t)\sin(n\pi x)}{n^3}\]

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="513" viewBox="0 0 360 513" role="img" aria-label="A plucked string at t = 0.3 and t = 0.8: at the second time it is on the other side" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">t = 0.3</text><g transform="translate(0 20)"><defs><clipPath id="clip27-wave0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M121.5 12L121.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="121.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.25</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.5</text><path d="M272.5 12L272.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="272.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.75</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M46 179.5L348 179.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="183.5" fill="var(--muted)" font-size="12.5" text-anchor="end">−1.5</text><path d="M46 153.4L348 153.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="157.4" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 127.2L348 127.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="131.2" fill="var(--muted)" font-size="12.5" text-anchor="end">−0.5</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 74.8L348 74.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="78.8" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 48.6L348 48.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="52.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 22.5L348 22.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="26.5" fill="var(--muted)" font-size="12.5" text-anchor="end">1.5</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip27-wave0)"><path d="M46 101L53.5 95.9L62.6 90.1L73.2 83.8L86.8 76.5L95.8 72.1L104.9 68.1L121.5 61.7L135.1 57.4L142.6 55.4L153.2 53L159.3 51.9L169.8 50.3L177.4 49.5L187.9 48.8L197 48.6L206.1 48.8L216.6 49.5L224.2 50.3L234.8 51.9L240.8 53L251.4 55.4L258.9 57.4L272.5 61.7L280.1 64.5L292.1 69.4L298.2 72.1L310.3 78.1L320.8 83.8L331.4 90.1L342 96.9L348 101" fill="none" stroke="var(--muted)" stroke-width="1.5" opacity="0.45"/><path d="M46 101L135.6 76.1L145.7 73.5L157.7 71L171.8 68.9L184.9 67.8L193 67.5L205.1 67.6L220.2 68.7L232.2 70.3L244.3 72.6L258.4 76.1L348 101" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="101" r="3.5" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="348" cy="101" r="3.5" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">u</text></g><text x="180" y="259" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">t = 0.8</text><g transform="translate(0 266)"><defs><clipPath id="clip27-wave1"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M121.5 12L121.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="121.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.25</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.5</text><path d="M272.5 12L272.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="272.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.75</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M46 179.5L348 179.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="183.5" fill="var(--muted)" font-size="12.5" text-anchor="end">−1.5</text><path d="M46 153.4L348 153.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="157.4" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 127.2L348 127.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="131.2" fill="var(--muted)" font-size="12.5" text-anchor="end">−0.5</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 74.8L348 74.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="78.8" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 48.6L348 48.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="52.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 22.5L348 22.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="26.5" fill="var(--muted)" font-size="12.5" text-anchor="end">1.5</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip27-wave1)"><path d="M46 101L53.5 95.9L62.6 90.1L73.2 83.8L86.8 76.5L95.8 72.1L104.9 68.1L121.5 61.7L135.1 57.4L142.6 55.4L153.2 53L159.3 51.9L169.8 50.3L177.4 49.5L187.9 48.8L197 48.6L206.1 48.8L216.6 49.5L224.2 50.3L234.8 51.9L240.8 53L251.4 55.4L258.9 57.4L272.5 61.7L280.1 64.5L292.1 69.4L298.2 72.1L310.3 78.1L320.8 83.8L331.4 90.1L342 96.9L348 101" fill="none" stroke="var(--muted)" stroke-width="1.5" opacity="0.45"/><path d="M46 101L108.4 127L117.5 130.5L128.5 134.2L137.6 136.9L146.7 139.2L160.8 142L168.8 143.2L175.9 144L181.9 144.5L194 145L204 144.9L212.1 144.5L225.2 143.2L237.3 141.3L243.3 140.1L256.4 136.9L267.5 133.6L281.6 128.6L348 101" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="101" r="3.5" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="348" cy="101" r="3.5" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">u</text></g><path d="M6 501H30" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity=".7"/><text x="37" y="505" fill="var(--ink)" font-size="13">starting position</text><path d="M151 501H175" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="182" y="505" fill="var(--ink)" font-size="13"><tspan font-style="italic">u</tspan>(<tspan font-style="italic">x</tspan>, <tspan font-style="italic">t</tspan>)</text></svg>
!cap The plucked string flips down and comes back, with period 2.

**So:** the string flips down and back with period \(\frac{2L}v=2\)

**Careful:** the notes (p. 93) write \(\frac22\int_0^1\); with \(L=1\) it is \(\frac21\int_0^1\).

### 讲解: 只有余弦项
初始速度为 0，所以只有余弦项。系数就是 [16.5](#s3-c6) 算过的正弦系数，直接引用。

弦从抛物线形状往下翻到对称的位置，再翻回来，周期是 2。第一项 \(\cos\pi t\sin\pi x\) 占绝对主导（系数按 \(\frac1{n^3}\) 减小）。

## Example 2: the same \(f\), with \(g=5x\) | 17.6 ★★ · lecture notes
① \(a_n\) unchanged (they come from \(f\))

② \(v=L=1\): the factor is \(n\pi\); use [16.5](#s3-c6)①:

\[\begin{aligned}b_n\cdot n\pi&=2\int_0^15x\sin n\pi x\,dx\\&=\frac{-10(-1)^n}{n\pi}\end{aligned}\]

!copy **Velocity coefficients:** \(b_n=\frac{-10(-1)^n}{n^2\pi^2}\)

**So:** together:

\[\begin{aligned}u=\sum\big[&a_n\cos n\pi t\\&+b_n\sin n\pi t\big]\sin n\pi x\end{aligned}\]

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="513" viewBox="0 0 360 513" role="img" aria-label="The same string with the initial velocity 5x: the right side moves up first, and the motion is not symmetric" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">t = 0.3</text><g transform="translate(0 20)"><defs><clipPath id="clip27-wave50"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M121.5 12L121.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="121.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.25</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.5</text><path d="M272.5 12L272.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="272.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.75</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M46 179.5L348 179.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="183.5" fill="var(--muted)" font-size="12.5" text-anchor="end">−1.5</text><path d="M46 153.4L348 153.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="157.4" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 127.2L348 127.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="131.2" fill="var(--muted)" font-size="12.5" text-anchor="end">−0.5</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 74.8L348 74.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="78.8" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 48.6L348 48.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="52.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 22.5L348 22.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="26.5" fill="var(--muted)" font-size="12.5" text-anchor="end">1.5</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip27-wave50)"><path d="M46 101L53.5 95.9L62.6 90.1L73.2 83.8L86.8 76.5L95.8 72.1L104.9 68.1L121.5 61.7L135.1 57.4L142.6 55.4L153.2 53L159.3 51.9L169.8 50.3L177.4 49.5L187.9 48.8L197 48.6L206.1 48.8L216.6 49.5L224.2 50.3L234.8 51.9L240.8 53L251.4 55.4L258.9 57.4L272.5 61.7L280.1 64.5L292.1 69.4L298.2 72.1L310.3 78.1L320.8 83.8L331.4 90.1L342 96.9L348 101" fill="none" stroke="var(--muted)" stroke-width="1.5" opacity="0.45"/><path d="M46 101L142.6 49.1L158.7 41.5L172.8 35.8L183.9 32L194 29L203 26.7L213.1 24.6L222.2 23.1L234.2 21.7L247.3 20.9L253.4 20.8L255.4 20.8L257.4 21.2L259.4 22.6L264.4 27.2L281.6 42.2L348 101" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="101" r="3.5" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="348" cy="101" r="3.5" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">u</text></g><text x="180" y="259" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">t = 0.8</text><g transform="translate(0 266)"><defs><clipPath id="clip27-wave51"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M121.5 12L121.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="121.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.25</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.5</text><path d="M272.5 12L272.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="272.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.75</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M46 179.5L348 179.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="183.5" fill="var(--muted)" font-size="12.5" text-anchor="end">−1.5</text><path d="M46 153.4L348 153.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="157.4" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 127.2L348 127.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="131.2" fill="var(--muted)" font-size="12.5" text-anchor="end">−0.5</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 74.8L348 74.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="78.8" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 48.6L348 48.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="52.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 22.5L348 22.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="26.5" fill="var(--muted)" font-size="12.5" text-anchor="end">1.5</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip27-wave51)"><path d="M46 101L53.5 95.9L62.6 90.1L73.2 83.8L86.8 76.5L95.8 72.1L104.9 68.1L121.5 61.7L135.1 57.4L142.6 55.4L153.2 53L159.3 51.9L169.8 50.3L177.4 49.5L187.9 48.8L197 48.6L206.1 48.8L216.6 49.5L224.2 50.3L234.8 51.9L240.8 53L251.4 55.4L258.9 57.4L272.5 61.7L280.1 64.5L292.1 69.4L298.2 72.1L310.3 78.1L320.8 83.8L331.4 90.1L342 96.9L348 101" fill="none" stroke="var(--muted)" stroke-width="1.5" opacity="0.45"/><path d="M46 101L97.3 86.7L100.4 86L104.4 84.7L105.4 84.5L106.4 84.6L107.4 84.8L108.4 85.3L112.4 87.8L124.5 94.2L141.6 102.2L157.7 108.5L173.8 113.6L188.9 117.3L203 119.8L217.1 121.4L232.2 122.1L244.3 121.9L252.4 121.4L266.5 119.8L275.5 118.3L287.6 115.7L348 101" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="101" r="3.5" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="348" cy="101" r="3.5" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">u</text></g><path d="M6 501H30" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity=".7"/><text x="37" y="505" fill="var(--ink)" font-size="13">starting position</text><path d="M151 501H175" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="182" y="505" fill="var(--ink)" font-size="13"><tspan font-style="italic">u</tspan>(<tspan font-style="italic">x</tspan>, <tspan font-style="italic">t</tspan>)</text></svg>
!cap With the initial velocity \(5x\) the right side moves up faster, and the motion is no longer symmetric.

**Careful:** the notes (p. 94) drop the factor 2 in front of the integral (their final \(b_n\) is right), and later write \(u_t(x,0)=x\) for \(5x\).

### 讲解: 位置和速度各管一半
\(a_n\) 和上一题一样，因为初始位置没变；新的初始速度只影响 \(b_n\)。先算 \(5x\) 的正弦系数 \(\frac{-10(-1)^n}{n\pi}\)，再除以 \(n\pi\)。

看图：右边一开始往上的速度更大，弦的运动不再对称，一个隆起向左传过去再回来。

## Heat versus wave | 17.7
|  | heat | wave |
|---|---|---|
| time ODE | \(T'=-\alpha^2k_n^2T\) | \(T''=-v^2k_n^2T\) |
| each mode | decays | oscillates |
| initial data | temperature | position, velocity |
| long run | 0 (or the average) | repeats, period \(\frac{2L}v\) |

- **Both:** \(X_n=\sin k_nx\), \(k_n=\frac{n\pi}L\)
- **Meaning:** each term is a standing wave; mode \(n\) vibrates \(n\) times as fast as mode 1 (overtones)

### 讲解: 一个衰减，一个振荡
热方程的模态是衰减的指数，所以温度最后变平；波动方程的模态是振荡的正弦余弦，永远不停（没有阻尼）。

每一项“\(\sin\frac{n\pi x}L\) × 振荡”是一个驻波：形状固定，只是上下摆动。第 \(n\) 个模态的频率是第一个的 \(n\) 倍（泛音），这是琴弦声音和谐的原因。经过时间 \(\frac{2L}v\)，所有模态同时回到起点，所以整根弦的运动是周期的。

## [copy] In your notebook | 17.8 · the lecture in short
### Wave solution
\[\begin{aligned}u=\sum\big[&a_n\cos\omega_nt\\&+b_n\sin\omega_nt\big]\sin\frac{n\pi x}L\end{aligned}\] \(\omega_n=\frac{vn\pi}L\) \(a_n\) = sine coefficients of \(f\) · \(b_n\omega_n\) = sine coefficients of \(g\)

### The main points
- piecewise \(f\): integrate only the nonzero pieces
- modes oscillate forever; period \(\frac{2L}v\)

## Before you go on | what you should be able to do
- 算出分段函数的正弦、余弦级数系数。
- 分离变量写出波动方程的通解。
- 由 \(f\) 求 \(a_n\)，由 \(g\) 求 \(b_n\)，记得除以 \(\omega_n\)。
- 比较热方程和波动方程的解的长期行为。

## [practice] Check yourself | try first, then open the answer
? \(u_{tt}=4u_{xx}\), \(u(0,t)=u(\pi,t)=0\), \(u(x,0)=\sin3x\), \(u_t(x,0)=6\sin2x\). | ★★
: \(v=2\), \(L=\pi\):

\[u=\sum\big[a_n\cos2nt+b_n\sin2nt\big]\sin nx\]

\(a_3=1\), others 0. \(u_t(x,0)=\sum2nb_n\sin nx\) \(=6\sin2x\) ⇒ \(4b_2=6\), \(b_2=\frac32\).

\[u=\cos6t\,\sin3x+\tfrac32\sin4t\,\sin2x\]

**思路** 位置和速度都已经是正弦，直接对比；求 \(b_n\) 别忘了因子 \(2n\)。

? \(u_{tt}=u_{xx}\), \(L=\pi\), \(u(x,0)=0\), \(u_t(x,0)=1\). | ★★
: \(a_n=0\); \(nb_n=\frac2\pi\int_0^\pi\sin nx\,dx=\frac{2(1-(-1)^n)}{n\pi}\):

\[u=\frac4\pi\sum_{n\text{ odd}}\frac{\sin nt\,\sin nx}{n^2}\]

**思路** 初始位置为 0，所以只有正弦项；先求 1 的正弦系数，再除以 \(n\)。

? \(u_{tt}=u_{xx}\), \(L=1\), \(u(x,0)=0\), \(u_t(x,0)=\sin\pi x+2\sin3\pi x\). | ★★★
: \(\omega_n=n\pi\); \(a_n=0\). \(b_1\pi=1\), \(b_3\cdot3\pi=2\):

\[u=\frac{\sin\pi t\,\sin\pi x}\pi+\frac{2\sin3\pi t\,\sin3\pi x}{3\pi}\]

**思路** 速度已经是正弦的和，读出系数后除以 \(\omega_n\)。代 \(t=0\) 检查：位置为 0，速度正好是给定的 \(g\)。

? Separate \(u_{tt}=u_{xx}-u\) with \(u(0,t)=u(\pi,t)=0\). Which frequencies appear? | ★★
: \(\frac{T''}T=\frac{X''}X-1\); \(X_n=\sin nx\), \(\lambda=-n^2\) ⇒ \(T''=-(n^2+1)T\).

\[\begin{aligned}T_n={}&a_n\cos\sqrt{n^2+1}\,t\\&+b_n\sin\sqrt{n^2+1}\,t\end{aligned}\]

Frequencies \(\sqrt2,\sqrt5,\sqrt{10},\dots\): not whole multiples of the lowest.

**思路** 多出来的 \(-u\) 只改变时间方程的频率。和 \(u_{tt}=u_{xx}\) 的 \(1,2,3,\dots\) 不同，这些频率不成整数倍，所以运动不是周期的。
