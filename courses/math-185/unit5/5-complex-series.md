# Complex Fourier series | Lecture 18 · 复傅里叶级数

## The plan of this lecture | 18.0
- **Question:** Can one formula replace \(a_n\) and \(b_n\), and what do the coefficients mean?

1. warm-up: a wave with \(L=\pi\), three set-ups
2. integrating \(e^{ax}\sin nx\) in one step
3. amplitude, phase, complex waves
4. the complex series
5. why: orthogonality of \(e^{inx}\)
6. example: \(f=x\)
7. complex ↔ real
8. what the coefficients measure

### 讲解: 这一讲的思路
由欧拉公式，余弦和正弦都可以用 \(e^{inx}\) 和 \(e^{-inx}\) 表示。换成复指数以后，一个系数公式就能代替 \(a_n\)、\(b_n\) 两个，很多积分也只要一步。这一讲也是 L19 傅里叶变换的直接准备：傅里叶变换就是把这里的求和换成积分。

## Warm-up: \(u_{tt}=16u_{xx}\), \(u(0,t)=0=u(\pi,t)\) | 18.1 ★★★ · lecture notes
- **Set-up:** \(v=4\), \(L=\pi\) ⇒ \(\omega_n=4n\)

\[u=\sum_{n\ge1}\big[a_n\cos4nt+b_n\sin4nt\big]\sin nx\]

**(a) \(f=e^x\), \(g=0\)**

① \(b_n=0\); \(a_n\) via [18.2](#s5-c3):

\[\begin{aligned}a_n&=\frac2\pi\int_0^\pi e^x\sin nx\,dx\\&=\frac{2n\big(1-e^\pi(-1)^n\big)}{\pi(1+n^2)}\end{aligned}\]

**(b) \(f=0\), \(g=30(\pi-x)\)**

② \(a_n=0\); \(\int_0^\pi(\pi-x)\sin nx\,dx=\frac\pi n\) (see [T6](#s2-c2))

\[4n\,b_n=\frac2\pi\cdot30\cdot\frac\pi n=\frac{60}n\] \[b_n=\frac{15}{n^2}\]

**(c) both**

③ add the two solutions (linear: \(a_n\) from (a), \(b_n\) from (b))

### 讲解: 完整练一遍 L17 的方法
这是 L17 方法的完整练习。先代入 \(v=4\)、\(L=\pi\) 写出通解，然后每种初始条件分别处理。

(a) 的积分 \(\int_0^\pi e^x\sin nx\,dx\) 用分部积分要做两次，下一张卡片给出一步的做法。(b) 求出 \(g\) 的正弦系数 \(\frac{60}n\) 以后，别忘了除以 \(\omega_n=4n\)。(c) 两个初始条件同时给出时，\(a_n\) 和 \(b_n\) 互不影响，直接组合。

## Integrating with \(e^{(a+in)x}\) | 18.2
- **Idea:** \(e^x\sin nx=\mathrm{Im}\,e^{(1+in)x}\), and exponentials integrate in one step

\[\begin{aligned}&\int_0^\pi e^x\sin nx\,dx\\&=\mathrm{Im}\int_0^\pi e^{(1+in)x}\,dx\\&=\mathrm{Im}\,\frac{e^{(1+in)\pi}-1}{1+in}\\&=\mathrm{Im}\,\frac{\big((-1)^ne^\pi-1\big)(1-in)}{1+n^2}\\&=\frac{n\big(1-(-1)^ne^\pi\big)}{1+n^2}\end{aligned}\]

- **Steps:** combine exponents · integrate · \(e^{in\pi}=(-1)^n\) · multiply by the conjugate · take Im (Re for \(\cos\))

### 讲解: 用复指数代替两次分部积分
\(\int e^{ax}\sin nx\,dx\) 用分部积分要做两次，最后还要解一个方程。换个思路：它是 \(e^{(a+in)x}\) 积分的虚部，而指数函数一步就能积。

最后一步要把分母化成实数：分子分母同乘共轭 \(1-in\)。分子 \(\big((-1)^ne^\pi-1\big)(1-in)\) 的虚部是 \(-n\big((-1)^ne^\pi-1\big)\)。求 \(\int e^{ax}\cos nx\,dx\) 时取实部（[练习 5.6](#s5-c12)）。

## Amplitude, phase, complex waves | 18.3
① each time factor in sinusoidal form (L8, [8.4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s2-c5)):

\[\begin{aligned}&a_n\cos\omega_nt+b_n\sin\omega_nt\\&=A_n\sin(\omega_nt+\varphi_n)\end{aligned}\]

- **Read:** \(\omega_n\) = frequency of piece \(n\) · \(A_n=\sqrt{a_n^2+b_n^2}\) = how strongly it contributes

② complex form (\(L=\pi\)): view each sine as an imaginary part; \(c_n=A_ne^{i\varphi_n}\) is the **complex amplitude**

\[u\ \leftrightarrow\ \sum_nc_n\,e^{in(x+vt)}\]

- **Point:** allowing \(n\lt0\) makes the bookkeeping symmetric ⇒ next card

### 讲解: 从模态到行波
这张卡片是讲义里的过渡：先把每个模态写成一个正弦 \(A_n\sin(\omega_nt+\varphi_n)\)，振幅 \(A_n\) 表示频率 \(\omega_n\) 的成分有多强。任何“周期性的数据”都可以拆成一组不同频率的波，傅里叶系数给出每个频率的强度。

复数写法把振幅和相位合成一个复数 \(c_n=A_ne^{i\varphi_n}\)，物理书里常见这种写法。重点是下面的复傅里叶级数公式和换算，这一张理解意思即可。

## The complex Fourier series | 18.4
!copy **Period 2π:** \[f(x)=\sum_{n=-\infty}^\infty c_n\,e^{inx}\] \[c_n=\frac1{2\pi}\int_{-\pi}^\pi f(x)\,e^{-inx}\,dx\]

- **Period \(2L\):** use \(e^{in\pi x/L}\) and \(c_n=\frac1{2L}\int_{-L}^Lf(x)\,e^{-in\pi x/L}\,dx\)
- **Note:** \(n\) runs over **all** integers · minus sign inside the integral · \(c_0\) = average, compute it separately

### 讲解: 一个公式代替三个
因为 \(\cos nx\)、\(\sin nx\) 都要用 \(e^{inx}\) 和 \(e^{-inx}\) 两个来表示，所以 \(n\) 要取遍所有整数，正负一起才能拼出实的余弦和正弦。

**公式里是 \(e^{-inx}\)，有负号**，原因见下一张卡片。\(c_0=\frac1{2\pi}\int f\,dx\) 是平均值；一般公式里常有 \(\frac1n\)，所以 \(c_0\) 要单独算。

## Why: orthogonality of \(e^{inx}\) | 18.5
\[\int_{-\pi}^\pi e^{inx}\,e^{-imx}\,dx=\begin{cases}2\pi&n=m\\0&n\ne m\end{cases}\]

① the integrand is \(e^{i(n-m)x}\); for \(n\ne m\) its antiderivative \(\frac{e^{i(n-m)x}}{i(n-m)}\) has the same value at \(\pm\pi\)

② multiply the series by \(e^{-imx}\), integrate: only \(2\pi c_m\) survives

- **Why \(-\):** the complex “dot product” conjugates the second function: \(\overline{e^{imx}}=e^{-imx}\)

### 讲解: 乘共轭再积分
和 [15.3](#s2-c7) 同一个道理：把级数两边乘上某一个基函数再积分，其他项都消失。复数的情形要乘的是共轭 \(e^{-imx}\)，因为 \(e^{inx}\cdot e^{-imx}=e^{i(n-m)x}\) 在 \(n\ne m\) 时积分为 0，在 \(n=m\) 时等于 1，积分是 \(2\pi\)。

① 为什么积分为 0：\(e^{ik\pi}\) 和 \(e^{-ik\pi}\) 都等于 \((-1)^k\)，上下限的值相同，相减为 0。

## Example: \(f=x\) on \([-\pi,\pi]\) | 18.6 ★★ · lecture notes
① \(c_0=\frac1{2\pi}\int_{-\pi}^\pi x\,dx=0\)

② \(n\ne0\), by parts with \(u=x\), \(dv=e^{-inx}dx\):

\[\begin{aligned}c_n&=\frac1{2\pi}\Big[\frac{-x\,e^{-inx}}{in}\Big]_{-\pi}^\pi\\&\quad+\frac1{2\pi in}\int_{-\pi}^\pi e^{-inx}\,dx\\&=\frac1{2\pi}\cdot\frac{-2\pi(-1)^n}{in}+0\end{aligned}\]

!copy **Coefficients:** \[c_n=\frac{i(-1)^n}n\ \ (n\ne0)\] \[c_0=0\]

### 讲解: 边界项和奇函数
边界项：\(x=\pi\) 和 \(x=-\pi\) 处 \(e^{\mp in\pi}=(-1)^n\)，代入得 \(\frac{-\pi(-1)^n-\pi(-1)^n}{in}=\frac{-2\pi(-1)^n}{in}\)。剩下的积分是 \(e^{-inx}\) 在一个周期上的积分，为 0（[18.5](#s5-c6)）。

最后用 \(\frac1i=-i\)：\(\frac{-(-1)^n}{in}=\frac{i(-1)^n}n\)。下一张卡片把它换回实系数作检查。

## Complex ↔ real | 18.7
① substitute \(\cos nx=\frac{e^{inx}+e^{-inx}}2\), \(\sin nx=\frac{e^{inx}-e^{-inx}}{2i}\) and collect:

!copy **Conversion (n ≥ 1):** \[c_0=\frac{a_0}2,\quad c_{\pm n}=\frac{a_n\mp ib_n}2\] \[a_n=c_n+c_{-n}\] \[b_n=i\,(c_n-c_{-n})\]

② real \(f\): \(c_{-n}=\overline{c_n}\) ⇒ \(a_n=2\,\mathrm{Re}\,c_n\), \(b_n=-2\,\mathrm{Im}\,c_n\)

**Check:** \(f=x\): \(c_n=\frac{i(-1)^n}n\) ⇒ \(a_n=0\), \(b_n=\frac{-2(-1)^n}n=\frac{2(-1)^{n+1}}n\), as in [16.1](#s3-c2)

### 讲解: 换算不用死记
换算公式不用死记：把 \(a_n\cos nx+b_n\sin nx\) 里的余弦、正弦换成复指数，整理 \(e^{inx}\) 和 \(e^{-inx}\) 前面的系数，一行就推出来（注意 \(\frac1{2i}=-\frac i2\)）。

实函数的 \(c_{-n}\) 是 \(c_n\) 的共轭，所以只需要 \(n\ge0\) 的一半。\(b_n=-2\,\mathrm{Im}\,c_n\) 有负号，容易忘。用 [16.1](#s3-c2) 的结果检查，一致。

## What the coefficients measure | 18.8
- \(|c_n|\): how strongly frequency \(n\) appears in \(f\)
- **Decay:** jumps ⇒ \(|c_n|\sim\frac1n\) (slow) · continuous with corners ⇒ \(\frac1{n^2}\) · smoother ⇒ faster

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="759" viewBox="0 0 360 759" role="img" aria-label="The sizes of the complex Fourier coefficients for n from -10 to 10, for f = x, a square wave and f = e^x" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600"><tspan font-style="italic">f</tspan> = <tspan font-style="italic">x</tspan></text><g transform="translate(0 20)"><defs><clipPath id="clip29-spectrum0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M57.2 12L57.2 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="57.2" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−10</text><path d="M127.1 12L127.1 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="127.1" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−5</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M266.9 12L266.9 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="266.9" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">5</text><path d="M336.8 12L336.8 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="336.8" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">10</text><path d="M46 190L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="194" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 112.6L348 112.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="116.6" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 35.2L348 35.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="39.2" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip29-spectrum0)"><rect x="52.7" y="174.5" width="8.9" height="15.5" fill="var(--move)"/><rect x="66.7" y="172.8" width="8.9" height="17.2" fill="var(--move)"/><rect x="80.7" y="170.7" width="8.9" height="19.3" fill="var(--move)"/><rect x="94.7" y="167.9" width="8.9" height="22.1" fill="var(--move)"/><rect x="108.6" y="164.2" width="8.9" height="25.8" fill="var(--move)"/><rect x="122.6" y="159" width="8.9" height="31" fill="var(--move)"/><rect x="136.6" y="151.3" width="8.9" height="38.7" fill="var(--move)"/><rect x="150.6" y="138.4" width="8.9" height="51.6" fill="var(--move)"/><rect x="164.6" y="112.6" width="8.9" height="77.4" fill="var(--move)"/><rect x="178.5" y="35.2" width="8.9" height="154.8" fill="var(--move)"/><rect x="206.5" y="35.2" width="8.9" height="154.8" fill="var(--move)"/><rect x="220.5" y="112.6" width="8.9" height="77.4" fill="var(--move)"/><rect x="234.5" y="138.4" width="8.9" height="51.6" fill="var(--move)"/><rect x="248.5" y="151.3" width="8.9" height="38.7" fill="var(--move)"/><rect x="262.4" y="159" width="8.9" height="31" fill="var(--move)"/><rect x="276.4" y="164.2" width="8.9" height="25.8" fill="var(--move)"/><rect x="290.4" y="167.9" width="8.9" height="22.1" fill="var(--move)"/><rect x="304.4" y="170.7" width="8.9" height="19.3" fill="var(--move)"/><rect x="318.4" y="172.8" width="8.9" height="17.2" fill="var(--move)"/><rect x="332.3" y="174.5" width="8.9" height="15.5" fill="var(--move)"/></g><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">|cₙ|</text></g><text x="180" y="259" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">square wave</text><g transform="translate(0 266)"><defs><clipPath id="clip30-spectrum1"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M57.2 12L57.2 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="57.2" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−10</text><path d="M127.1 12L127.1 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="127.1" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−5</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M266.9 12L266.9 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="266.9" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">5</text><path d="M336.8 12L336.8 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="336.8" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">10</text><path d="M46 190L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="194" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 128.1L348 128.1" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="132.1" fill="var(--muted)" font-size="12.5" text-anchor="end">0.2</text><path d="M46 66.2L348 66.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="70.2" fill="var(--muted)" font-size="12.5" text-anchor="end">0.4</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip30-spectrum1)"><rect x="66.7" y="179.1" width="8.9" height="10.9" fill="var(--move)"/><rect x="94.7" y="175.9" width="8.9" height="14.1" fill="var(--move)"/><rect x="122.6" y="170.3" width="8.9" height="19.7" fill="var(--move)"/><rect x="150.6" y="157.2" width="8.9" height="32.8" fill="var(--move)"/><rect x="178.5" y="91.5" width="8.9" height="98.5" fill="var(--move)"/><rect x="192.5" y="35.2" width="8.9" height="154.8" fill="var(--kaki)"/><rect x="206.5" y="91.5" width="8.9" height="98.5" fill="var(--move)"/><rect x="234.5" y="157.2" width="8.9" height="32.8" fill="var(--move)"/><rect x="262.4" y="170.3" width="8.9" height="19.7" fill="var(--move)"/><rect x="290.4" y="175.9" width="8.9" height="14.1" fill="var(--move)"/><rect x="318.4" y="179.1" width="8.9" height="10.9" fill="var(--move)"/></g><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">|cₙ|</text></g><text x="180" y="505" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600"><tspan font-style="italic">f</tspan> = <tspan font-style="italic">e</tspan>ˣ</text><g transform="translate(0 512)"><defs><clipPath id="clip31-spectrum2"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M57.2 12L57.2 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="57.2" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−10</text><path d="M127.1 12L127.1 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="127.1" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−5</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M266.9 12L266.9 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="266.9" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">5</text><path d="M336.8 12L336.8 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="336.8" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">10</text><path d="M46 190L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="194" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 105.8L348 105.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="109.8" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 21.6L348 21.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="25.6" fill="var(--muted)" font-size="12.5" text-anchor="end">4</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip31-spectrum2)"><rect x="52.7" y="174.6" width="8.9" height="15.4" fill="var(--move)"/><rect x="66.7" y="172.9" width="8.9" height="17.1" fill="var(--move)"/><rect x="80.7" y="170.8" width="8.9" height="19.2" fill="var(--move)"/><rect x="94.7" y="168.1" width="8.9" height="21.9" fill="var(--move)"/><rect x="108.6" y="164.6" width="8.9" height="25.4" fill="var(--move)"/><rect x="122.6" y="159.6" width="8.9" height="30.4" fill="var(--move)"/><rect x="136.6" y="152.5" width="8.9" height="37.5" fill="var(--move)"/><rect x="150.6" y="141.1" width="8.9" height="48.9" fill="var(--move)"/><rect x="164.6" y="120.8" width="8.9" height="69.2" fill="var(--move)"/><rect x="178.5" y="80.6" width="8.9" height="109.4" fill="var(--move)"/><rect x="192.5" y="35.2" width="8.9" height="154.8" fill="var(--kaki)"/><rect x="206.5" y="80.6" width="8.9" height="109.4" fill="var(--move)"/><rect x="220.5" y="120.8" width="8.9" height="69.2" fill="var(--move)"/><rect x="234.5" y="141.1" width="8.9" height="48.9" fill="var(--move)"/><rect x="248.5" y="152.5" width="8.9" height="37.5" fill="var(--move)"/><rect x="262.4" y="159.6" width="8.9" height="30.4" fill="var(--move)"/><rect x="276.4" y="164.6" width="8.9" height="25.4" fill="var(--move)"/><rect x="290.4" y="168.1" width="8.9" height="21.9" fill="var(--move)"/><rect x="304.4" y="170.8" width="8.9" height="19.2" fill="var(--move)"/><rect x="318.4" y="172.9" width="8.9" height="17.1" fill="var(--move)"/><rect x="332.3" y="174.6" width="8.9" height="15.4" fill="var(--move)"/></g><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">|cₙ|</text></g><rect x="12" y="741" width="12" height="11" fill="var(--move)"/><text x="37" y="751" fill="var(--ink)" font-size="13">|cₙ|, n ≠ 0</text><rect x="132" y="741" width="12" height="11" fill="var(--kaki)"/><text x="157" y="751" fill="var(--ink)" font-size="13">c₀, the average</text></svg>
!cap The sizes \(|c_n|\) for \(-10\le n\le10\).

**So:** real \(f\): \(|c_{-n}|=|c_n|\), so the bars are symmetric

### 讲解: 看出每个频率的大小
图里是 \(-10\le n\le10\) 的 \(|c_n|\)（区间 \([-\pi,\pi]\)；方波在 \((-\pi,0)\) 上为 0，\((0,\pi)\) 上为 1）。中间颜色不同的柱是 \(c_0\)，即平均值；\(f=x\) 的平均值是 0。

三个函数周期延拓后都有跳跃，所以系数都按 \(\frac1n\) 减小。这就是 L19 傅里叶变换的出发点：把“每个频率有多少”从离散的 \(n\) 推广到连续的频率。

## [copy] In your notebook | 18.9 · the lecture in short
### Complex series, period 2π
\(f=\sum_{-\infty}^\infty c_ne^{inx}\), \(c_n=\frac1{2\pi}\int_{-\pi}^\pi fe^{-inx}\,dx\); \(c_0\) separately

### The main points
- \(a_n=2\,\mathrm{Re}\,c_n\), \(b_n=-2\,\mathrm{Im}\,c_n\) for real \(f\)
- \(\int e^{ax}\sin nx=\mathrm{Im}\int e^{(a+in)x}\); \(e^{in\pi}=(-1)^n\)
- wave: \(b_n\omega_n\) = sine coefficients of \(g\)

## Before you go on | what you should be able to do
- 解 \(u_{tt}=16u_{xx}\) 热身题的三种情形。
- 用 \(e^{(a+in)x}\) 计算 \(\int e^{ax}\sin nx\) 或 \(\int e^{ax}\cos nx\)。
- 由公式算 \(c_n\)，包括单独算 \(c_0\)。
- 在 \(c_n\) 和 \(a_n,b_n\) 之间换算。

## [practice] Check yourself | try first, then open the answer
? Find all nonzero \(c_n\) for \(f=3-2\cos2x+4\sin x\). | ★
: \(\cos2x=\frac{e^{2ix}+e^{-2ix}}2\), \(\sin x=\frac{e^{ix}-e^{-ix}}{2i}\):

\(c_0=3\), \(c_{\pm2}=-1\), \(c_1=\frac4{2i}=-2i\), \(c_{-1}=2i\).

**思路** 已经是有限和，不用积分，用欧拉公式直接读。检查 \(c_{-1}=\overline{c_1}\)。

? \(f=x\) on \((-\pi,\pi)\): find \(c_n\) and the real series. | ★★
: \(c_0=0\). For \(n\ne0\), by parts: \(\displaystyle c_n=\frac{i(-1)^n}{n}\) (purely imaginary, \(f\) odd).

\(\displaystyle b_n=-2\,\mathrm{Im}\,c_n=\frac{2(-1)^{n+1}}{n}\):

\[x=\sum_{n\ge1}\frac{2(-1)^{n+1}}{n}\sin nx\]

**思路** 奇函数 → \(c_n\) 纯虚 → 只有 \(\sin\)。和第 16 讲里 \(x\) 的正弦级数一致。

? A real function has \(c_3=2-i\). Find \(c_{-3}\) and the \(\cos3x\), \(\sin3x\) terms. | ★★
: \(c_{-3}=\overline{c_3}=2+i\). \(a_3=2\,\mathrm{Re}\,c_3=4\), \(b_3=-2\,\mathrm{Im}\,c_3=2\): the terms are \(4\cos3x+2\sin3x\).

**思路** 直接套换算公式。也可以展开 \(2\,\mathrm{Re}\big[(2-i)(\cos3x+i\sin3x)\big]\) 检查。

? Compute \(\int_0^\pi e^{2x}\cos nx\,dx\) with complex exponentials. | ★★
:
\[\begin{aligned}&\mathrm{Re}\int_0^\pi e^{(2+in)x}\,dx=\mathrm{Re}\,\frac{e^{(2+in)\pi}-1}{2+in}\\&=\mathrm{Re}\,\frac{\big((-1)^ne^{2\pi}-1\big)(2-in)}{4+n^2}\\&=\frac{2\big((-1)^ne^{2\pi}-1\big)}{4+n^2}\end{aligned}\]

**思路** \(\cos\) 取实部；分母乘共轭化成实数。

? \(f=0\) on \((-\pi,0)\), \(f=1\) on \((0,\pi)\). Find \(c_n\) and convert to the real series. | ★★
: \(c_0=\frac12\). For \(n\ne0\):

\[c_n=\frac1{2\pi}\int_0^\pi e^{-inx}\,dx=\frac{1-(-1)^n}{2\pi in}\]

\(=\frac{-i}{\pi n}\) for odd \(n\). Then \(a_n=2\,\mathrm{Re}\,c_n=0\), \(b_n=-2\,\mathrm{Im}\,c_n=\frac2{\pi n}\) (odd \(n\)):

\[f=\frac12+\frac2\pi\Big(\sin x+\frac{\sin3x}3+\cdots\Big)\]

**思路** \(c_0\) 单独算；最后换回实级数检查，和 [15.5](#s2-c9) 的方波一致（这里 \(L=\pi\)）。

? Find the complex Fourier series of \(f=e^x\) on \((-\pi,\pi)\). | ★★★
:
\[\begin{aligned}c_n&=\frac1{2\pi}\int_{-\pi}^\pi e^{(1-in)x}\,dx\\&=\frac{e^{(1-in)\pi}-e^{-(1-in)\pi}}{2\pi(1-in)}\\&=\frac{(-1)^n(e^\pi-e^{-\pi})}{2\pi(1-in)}\end{aligned}\] \[c_n=\frac{\sinh\pi}\pi\cdot\frac{(-1)^n(1+in)}{1+n^2}\]

This also covers \(n=0\): \(c_0=\frac{\sinh\pi}\pi\), the average of \(e^x\).

**思路** 被积函数合并成一个指数 \(e^{(1-in)x}\) 再积分；\(e^{\mp in\pi}=(-1)^n\)，最后乘共轭。
