# Fourier series | Lecture 15 · 傅里叶级数

## The plan of this lecture | 15.0
- **Question:** How do we write a given periodic \(f\) as a sum of cosines and sines?

1. warm-up: separating a new PDE
2. the formula for period \(2L\)
3. why it works: orthogonality
4. the recipe
5. example: a square wave
6. convergence, and sums of number series

### 讲解: 这一讲的思路
热方程留下的问题是：给定初始温度 \(f\)，怎样把它写成 \(\sum c_n\sin\frac{n\pi x}L\)？更一般地，任何周期函数都能写成余弦和正弦的和，这就是傅里叶级数。它对周期函数的作用，就像泰勒级数对光滑函数的作用。

这一讲给出系数公式，并说明它为什么对：三角函数两两“垂直”，求一个系数就像求向量在某个方向上的分量。

## Integration by parts for Fourier integrals | tool T6
- **Rule:** \(\int u\,dv=uv-\int v\,du\); differentiate the polynomial, integrate the trig function

!copy **Two antiderivatives (k ≠ 0):** \[\begin{aligned}&\int x\sin kx\,dx\\&\quad=-\frac{x\cos kx}k+\frac{\sin kx}{k^2}\end{aligned}\] \[\begin{aligned}&\int x\cos kx\,dx\\&\quad=\frac{x\sin kx}k+\frac{\cos kx}{k^2}\end{aligned}\]

① on \([0,\pi]\) with \(k=n\) (because \(\sin n\pi=0\), \(\cos n\pi=(-1)^n\))

\[\int_0^\pi x\sin nx\,dx=\frac{\pi(-1)^{n+1}}n\] \[\int_0^\pi x\cos nx\,dx=\frac{(-1)^n-1}{n^2}\]

② for \(x^2\): integrate by parts twice (the boundary terms do most of the work)

Used in [16.1](#s3-c2), [16.2](#s3-c3), [16.5](#s3-c6), [17.6](#s4-c7)

### 讲解: 多项式求导，三角函数积分
傅里叶系数几乎都是“多项式 × 三角函数”的积分。分部积分时把多项式当 \(u\)（求导后次数降低），三角函数当 \(dv\)。一次分部积分处理 \(x\)，两次处理 \(x^2\)。

这两个原函数值得记住，或者至少能在 30 秒内推出来。在 \([0,\pi]\) 上代入上下限时，\(\sin n\pi\) 全部为 0，只剩 \(\cos n\pi=(-1)^n\) 那一项，结果很干净。

符号最容易错：\(\int\sin kx\,dx=-\frac{\cos kx}k\)，有负号；\(\int\cos kx\,dx=\frac{\sin kx}k\)，没有负号。

## Values at multiples of \(\pi\) | tool T7
!copy **n an integer:** \(\sin n\pi=0\) · \(\cos n\pi=(-1)^n\) · \(e^{in\pi}=(-1)^n\) \(1-(-1)^n=\begin{cases}0&n\text{ even}\\2&n\text{ odd}\end{cases}\)

① half-multiples repeat every 4:

| \(n\bmod4\) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| \(\sin\frac{n\pi}2\) | 0 | 1 | 0 | −1 |
| \(\cos\frac{n\pi}2\) | 1 | 0 | −1 | 0 |

② so \(\sin\frac{n\pi}2\) is \(0\) for even \(n\) and \(1,-1,1,\dots\) for \(n=1,3,5,\dots\)

Used in [15.6](#s2-c10), [17.1](#s4-c2)

### 讲解: 化简的最后一步
傅里叶系数算到最后一步几乎都要化简这些值。\(1-(-1)^n\) 这种写法特别常见：它说明偶数项为 0，奇数项是 2，答案通常写成“对奇数 \(n\) 是 …，偶数 \(n\) 为 0”。

当积分限是 \(\frac L2\) 这类点时，会出现 \(\sin\frac{n\pi}2\)、\(\cos\frac{n\pi}2\)，它们不能写成 \((-1)^n\)，周期是 4。可以保留原样，或者按 \(n\) 除以 4 的余数列表。

## Even and odd functions | tool T8
- **Even:** \(f(-x)=f(x)\): \(x^2\), \(|x|\), \(\cos kx\), constants
- **Odd:** \(f(-x)=-f(x)\): \(x\), \(x^3\), \(\sin kx\)
- **Products:** even·even = even · odd·odd = even · even·odd = odd

!copy **Symmetric integrals:** \[\int_{-L}^Lf\,dx=\begin{cases}2\int_0^Lf\,dx&f\text{ even}\\0&f\text{ odd}\end{cases}\]

① any \(f\) = even part + odd part, e.g. \(x+x^2\)

Used in [16.3](#s3-c4)

### 讲解: 像正负号相乘
乘积的奇偶性和正负号相乘的规律一样：把“偶”看成 \(+\)，“奇”看成 \(-\)。奇函数在对称区间上的积分是 0，因为左右两半正好抵消。

这条规则在第 16 讲直接省掉一半的傅里叶系数：奇函数的余弦系数全是 0，偶函数的正弦系数全是 0。

## Warm-up: separate \(u_t=u_{xx}-2xu_x\) | 15.1 ★★
① \(u=XT\): \(XT'=X''T-2xX'T\)

② divide by \(XT\); \(t\) on the left, \(x\) on the right:

\[\frac{T'}T=\frac{X''-2xX'}X=\lambda\]

!copy **Two ODEs:** \(T'=\lambda T,\qquad X''-2xX'=\lambda X\)

- **Note:** the \(X\) equation has a variable coefficient ⇒ series (L12–13; it is Hermite's equation, [Unit 4, practice 3.1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit4-variation-and-series.html#s3-c11))

**Careful:** separation fails if some coefficient mixes \(x\) and \(t\), e.g. a term \(xt\,u\).

### 讲解: 同样的分离步骤
步骤和热方程完全一样：代入 \(XT\)，除以 \(XT\)，含 \(t\) 的放一边，含 \(x\) 的放另一边，两边都等于 \(\lambda\)。这里 \(-2xu_x\) 的系数只含 \(x\)，可以归到右边。

得到的 \(X\) 方程系数里有 \(x\)，用幂级数解，前面两讲的方法正好用上。如果方程里有同时含 \(x\) 和 \(t\) 的系数，怎么移都分不开，这个方法就不适用。

## The formula | 15.2
- **Given:** \(f\) with period \(2L\)

\[\begin{aligned}f(x)=\frac{a_0}2+\sum_{n=1}^\infty\Big(&a_n\cos\frac{n\pi x}L\\&+b_n\sin\frac{n\pi x}L\Big)\end{aligned}\]

!copy **Coefficients:** \[a_n=\frac1L\int_{-L}^Lf(x)\cos\frac{n\pi x}L\,dx\] \[b_n=\frac1L\int_{-L}^Lf(x)\sin\frac{n\pi x}L\,dx\]

- \(L\): **half** the period: period 2 ⇒ \(L=1\); period \(2\pi\) ⇒ \(L=\pi\)
- \(\frac{a_0}2\): the average of \(f\) over one period; writing it as \(\frac{a_0}2\) lets one formula cover \(n=0\)

### 讲解: 把和弦拆成单音
把一个周期函数拆成不同频率的余弦和正弦，就像把一个和弦拆成单个的音。\(a_n\)、\(b_n\) 告诉你每个频率的成分有多少。

**\(L\) 是半周期**，把周期直接当成 \(L\) 是最常见的错误之一。

常数项应该是平均值 \(\frac1{2L}\int_{-L}^Lf\,dx\)，而按 \(a_n\) 的公式 \(a_0=\frac1L\int_{-L}^Lf\,dx\) 正好是它的 2 倍，所以写成 \(\frac{a_0}2\)。

## Why it works: orthogonality | 15.3
- **Write:** \(C_n=\cos\frac{n\pi x}L\), \(S_n=\sin\frac{n\pi x}L\); integrals over \([-L,L]\)

\[\int C_nC_m\,dx=\begin{cases}0&n\ne m\\L&n=m\ge1\\2L&n=m=0\end{cases}\] \[\int S_nS_m\,dx=\begin{cases}0&n\ne m\\L&n=m\end{cases}\] \[\int S_nC_m\,dx=0\]

① multiply the series by \(C_m\) and integrate

② every term is 0 except \(n=m\): \(\int fC_m\,dx=a_mL\)

**So:** \(a_m=\frac1L\int fC_m\,dx\); the same with \(S_m\) gives \(b_m\)

- **Picture:** like \(v_1=\mathbf v\cdot\mathbf e_1\) for \(\mathbf v=v_1\mathbf e_1+v_2\mathbf e_2+v_3\mathbf e_3\): \(\int fg\,dx\) is a dot product for functions

### 讲解: 函数也能像向量一样投影
在三维空间里，要求 \(\mathbf v\) 在 \(\mathbf e_1\) 方向的分量，只需和 \(\mathbf e_1\) 做点积，因为另外两个基向量和 \(\mathbf e_1\) 垂直，那两项都是 0。

函数也一样：把 \(\int_{-L}^Lfg\,dx\) 当作 \(f\) 和 \(g\) 的“点积”。不同的 \(C_n\)、\(S_m\) 两两“垂直”（积分为 0）。把级数两边乘 \(C_m\) 再积分，其他项全部消失，只剩 \(a_m\int C_m^2\,dx=a_mL\)。

所以系数公式不用死记：记住“乘上对应的余弦或正弦，再积分，除以 \(L\)”，就能推出来。复傅里叶级数（[18.5](#s5-c6)）也是同一个道理。

## The recipe | 15.4
**Fourier coefficients**

1. find the period \(2L\), so \(L\)
2. \(a_0\) on its own (no trig in the integrand)
3. \(a_n\), \(b_n\): split a piecewise \(f\); by parts for \(x\cdot\)trig ([T6](#s2-c2))
4. simplify with \(\sin n\pi=0\), \(\cos n\pi=(-1)^n\) ([T7](#s2-c3))
5. write the series; list the first nonzero terms as a check

**Careful:** the general \(a_n\) usually divides by \(n\), so it cannot give \(a_0\).

### 讲解: 常数项单独算
按这五步写。第 2 步单独算 \(a_0\) 是因为一般的 \(a_n\) 算出来分母里常有 \(n\)，代 \(n=0\) 没有意义。第 3 步：分段函数在 \(f=0\) 的那一段积分为 0，只积非零部分。

还有一个省力的办法：先判断奇偶性（[16.3](#s3-c4)），能省一半计算。

## Example: a square wave | 15.5 ★★ · lecture notes
- **Given:** \(f=0\) on \([-1,0)\), \(f=1\) on \([0,1)\), period 2 ⇒ \(L=1\)

① on \([-1,0)\) the integrand is 0: only \(\int_0^1\) remains

\[\begin{aligned}a_0&=\int_0^11\,dx=1\\a_n&=\int_0^1\cos n\pi x\,dx=0\\b_n&=\int_0^1\sin n\pi x\,dx=\frac{1-(-1)^n}{n\pi}\end{aligned}\]

② \(b_n=\frac2{n\pi}\) for odd \(n\), 0 for even \(n\)

!copy **Fourier series:** \[\begin{aligned}f(x)&=\frac12+\frac2\pi\Big(\sin\pi x\\&\quad+\frac{\sin3\pi x}3\\&\quad+\frac{\sin5\pi x}5+\cdots\Big)\end{aligned}\]

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="513" viewBox="0 0 360 513" role="img" aria-label="Partial sums of the Fourier series of a square wave with 4 and 25 sine terms; the overshoot at the jumps does not go away" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">4 sine terms</text><g transform="translate(0 20)"><defs><clipPath id="clip20-square0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−3</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−1</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">3</text><path d="M46 150.4L348 150.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="154.4" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 51.6L348 51.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="55.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 150.4L348 150.4M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip20-square0)"><path d="M46 150.4L95.8 150.4M96.3 51.6L146.1 51.6M146.7 150.4L196.5 150.4M197 51.6L246.8 51.6M247.3 150.4L297.1 150.4M297.7 51.6L347.5 51.6M348 150.4" fill="none" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)"/><path d="M46 101L47 117.2L49.1 144.2L50.7 156L51.2 158L51.8 159.2L52.3 159.6L52.8 159.2L53.3 158.3L53.9 156.9L55.4 151.5L57 146.8L57.5 145.9L58.1 145.3L58.6 145.1L59.1 145.3L60.2 146.6L63.3 153.3L64.4 154.5L64.9 154.6L65.4 154.5L65.9 154.1L67 152.6L69.6 147.7L70.6 146.7L71.2 146.6L71.7 146.7L72.2 147.1L73.3 148.5L74.8 151.6L76.4 154.1L76.9 154.5L78 154.5L79.6 152.4L81.1 148.8L82.7 145.8L83.2 145.3L83.8 145.1L84.3 145.3L85.3 146.8L86.4 149.7L87.9 155.3L89 158.3L89.5 159.2L90 159.6L90.6 159.2L91.6 156L92.7 149.1L93.2 144.2L94.8 124.9L98.4 70L100 52.9L101.1 46L102.1 42.8L102.6 42.4L103.7 43.7L107.3 55.2L108.4 56.7L108.9 56.9L110 56.2L110.5 55.4L113.6 48.7L114.7 47.5L115.2 47.4L116.3 47.9L116.8 48.6L119.9 54.3L121 55.3L121.5 55.4L122 55.3L123.1 54.3L125.7 49.4L126.7 47.9L127.3 47.5L128.3 47.5L129.4 48.7L129.9 49.6L133 56.2L134.1 56.9L134.6 56.7L135.7 55.2L139.3 43.7L140.4 42.4L140.9 42.8L141.4 44L142.5 49L144.6 70L148.2 124.9L150.3 149.1L151.4 156L151.9 158L152.4 159.2L153 159.6L153.5 159.2L154 158.3L155.1 155.3L156.6 149.7L157.7 146.8L158.7 145.3L159.3 145.1L159.8 145.3L160.8 146.6L163.4 152.4L164.5 154L165 154.5L165.5 154.6L166.1 154.5L166.6 154.1L168.2 151.6L169.7 148.5L170.8 147.1L171.3 146.7L171.8 146.6L172.4 146.7L173.4 147.7L176 152.6L177.1 154.1L177.6 154.5L178.6 154.5L179.2 154L180.2 152.4L182.8 146.6L183.9 145.3L184.4 145.1L184.9 145.3L185.5 145.9L186 146.8L187.6 151.5L189.1 156.9L190.2 159.2L190.7 159.6L191.2 159.2L191.8 158L192.8 153L194.4 138.5L196 117.2L198 84.8L200.1 57.8L201.7 46L202.2 44L202.8 42.8L203.3 42.4L203.8 42.8L204.9 45.1L206.4 50.5L208 55.2L208.5 56.1L209.1 56.7L209.6 56.9L210.1 56.7L211.2 55.4L214.3 48.7L215.4 47.5L215.9 47.4L216.4 47.5L216.9 47.9L218 49.4L220.6 54.3L221.6 55.3L222.2 55.4L222.7 55.3L223.2 54.9L224.3 53.5L225.8 50.4L227.4 47.9L227.9 47.5L229 47.5L230.6 49.6L232.1 53.2L233.7 56.2L234.2 56.7L234.8 56.9L235.3 56.7L236.3 55.2L237.4 52.3L238.9 46.7L240 43.7L240.5 42.8L241 42.4L241.6 42.8L242.6 46L243.7 52.9L244.2 57.8L245.8 77.1L249.4 132L251 149.1L252.1 156L252.6 158L253.1 159.2L253.6 159.6L254.7 158.3L258.3 146.8L259.4 145.3L259.9 145.1L261 145.8L261.5 146.6L264.6 153.3L265.7 154.5L266.2 154.6L267.3 154.1L267.8 153.4L270.9 147.7L272 146.7L272.5 146.6L273 146.7L274.1 147.7L276.7 152.6L277.7 154.1L278.3 154.5L279.3 154.5L280.4 153.3L280.9 152.4L284 145.8L285.1 145.1L285.6 145.3L286.7 146.8L290.3 158.3L291.4 159.6L291.9 159.2L292.4 158L293.5 153L295.6 132L299.2 77.1L301.3 52.9L302.4 46L302.9 44L303.4 42.8L304 42.4L304.5 42.8L305 43.7L306.1 46.7L307.6 52.3L308.7 55.2L309.7 56.7L310.3 56.9L310.8 56.7L311.8 55.4L314.4 49.6L315.5 48L316 47.5L316.5 47.4L317.1 47.5L317.6 47.9L319.2 50.4L320.7 53.5L321.8 54.9L322.3 55.3L322.8 55.4L323.4 55.3L324.4 54.3L327 49.4L328.1 47.9L328.6 47.5L329.6 47.5L330.2 48L331.2 49.6L333.8 55.4L334.9 56.7L335.4 56.9L335.9 56.7L337 55.2L338.6 50.5L340.1 45.1L340.7 43.7L341.2 42.8L341.7 42.4L342.2 42.8L342.8 44L343.3 46L344.9 57.8L347 84.8L348 101" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="96.3" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="146.7" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="197" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="247.3" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="297.7" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="348" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text></g><text x="180" y="259" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">25 sine terms</text><g transform="translate(0 266)"><defs><clipPath id="clip20-square1"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−3</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−1</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">3</text><path d="M46 150.4L348 150.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="154.4" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 51.6L348 51.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="55.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 150.4L348 150.4M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip20-square1)"><path d="M46 150.4L95.8 150.4M96.3 51.6L146.1 51.6M146.7 150.4L196.5 150.4M197 51.6L246.8 51.6M247.3 150.4L297.1 150.4M297.7 51.6L347.5 51.6M348 150.4" fill="none" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)"/><path d="M46 101L46.5 145.4L47 159.2L47.6 150.3L48.1 145.8L48.6 151.2L49.1 153.5L49.7 149.4L50.2 148.3L50.7 151.5L51.2 152.1L51.8 149.3L52.3 149.2L52.8 151.5L53.3 151.4L53.9 149.4L54.4 149.8L54.9 151.5L55.4 150.9L56 149.4L57 151.4L58.1 149.5L59.1 151.3L60.2 149.6L61.2 151.2L61.7 150.2L62.3 149.8L62.8 150.8L63.3 151L63.8 150L64.4 149.9L64.9 150.9L65.4 150.9L65.9 149.9L66.4 150.1L67 151L67.5 150.7L68 149.9L68.5 150.2L69.1 151.1L70.1 149.8L71.2 151.1L72.2 149.8L72.7 150.6L73.3 151.1L73.8 150.2L74.3 149.9L74.8 150.7L75.4 151L75.9 150.1L76.4 149.9L76.9 150.9L77.5 150.9L78 149.9L78.5 150L79 151L79.6 150.8L80.1 149.8L80.6 150.2L81.1 151.2L81.7 150.6L82.2 149.6L83.2 151.3L84.3 149.5L85.3 151.4L85.8 150.2L86.4 149.4L86.9 150.9L87.4 151.5L87.9 149.8L88.5 149.4L89 151.4L89.5 151.5L90 149.2L90.6 149.3L91.1 152.1L91.6 151.5L92.1 148.3L92.7 149.4L93.2 153.5L93.7 151.2L94.2 145.8L94.8 150.3L95.3 159.2L95.8 145.4L96.9 56.6L97.4 42.8L97.9 51.7L98.4 56.2L99 50.8L99.5 48.5L100 52.6L100.5 53.7L101.1 50.5L101.6 49.9L102.1 52.7L102.6 52.8L103.1 50.5L103.7 50.6L104.2 52.6L104.7 52.2L105.2 50.5L105.8 51.1L106.3 52.6L107.3 50.6L108.4 52.5L109.4 50.7L110.5 52.4L111.5 50.8L112.1 51.8L112.6 52.2L113.1 51.2L113.6 51L114.2 52L114.7 52.1L115.2 51.1L115.7 51.1L116.3 52.1L116.8 51.9L117.3 51L117.8 51.3L118.4 52.1L118.9 51.8L119.4 50.9L120.5 52.2L121.5 50.9L122.5 52.2L123.6 50.9L124.1 51.8L124.6 52.1L125.2 51.3L125.7 51L126.2 51.9L126.7 52.1L127.3 51.1L127.8 51.1L128.3 52.1L128.8 52L129.4 51L129.9 51.2L130.4 52.2L130.9 51.8L131.5 50.8L132.5 52.4L133.6 50.7L134.6 52.5L135.7 50.6L136.7 52.6L137.2 51.1L137.8 50.5L138.3 52.2L138.8 52.6L139.3 50.6L139.9 50.5L140.4 52.8L140.9 52.7L141.4 49.9L141.9 50.5L142.5 53.7L143 52.6L143.5 48.5L144 50.8L144.6 56.2L145.1 51.7L145.6 42.8L146.1 56.6L147.2 145.4L147.7 159.2L148.2 150.3L148.8 145.8L149.3 151.2L149.8 153.5L150.3 149.4L150.9 148.3L151.4 151.5L151.9 152.1L152.4 149.3L153 149.2L153.5 151.5L154 151.4L154.5 149.4L155.1 149.8L155.6 151.5L156.1 150.9L156.6 149.4L157.2 150.2L157.7 151.4L158.7 149.5L159.8 151.3L160.8 149.6L161.3 150.6L161.9 151.2L162.4 150.2L162.9 149.8L163.4 150.8L164 151L164.5 150L165 149.9L165.5 150.9L166.1 150.9L166.6 149.9L167.1 150.1L167.6 151L168.2 150.7L168.7 149.9L169.2 150.2L169.7 151.1L170.3 150.6L170.8 149.8L171.8 151.1L172.9 149.8L173.9 151.1L174.5 150.2L175 149.9L175.5 150.7L176 151L176.6 150.1L177.1 149.9L177.6 150.9L178.1 150.9L178.6 149.9L179.2 150L179.7 151L180.2 150.8L180.7 149.8L181.3 150.2L181.8 151.2L182.8 149.6L183.9 151.3L184.9 149.5L186 151.4L187 149.4L187.6 150.9L188.1 151.5L188.6 149.8L189.1 149.4L189.7 151.4L190.2 151.5L190.7 149.2L191.2 149.3L191.8 152.1L192.3 151.5L192.8 148.3L193.3 149.4L193.9 153.5L194.4 151.2L194.9 145.8L195.4 150.3L196 159.2L196.5 145.4L197.5 56.6L198 42.8L198.6 51.7L199.1 56.2L199.6 50.8L200.1 48.5L200.7 52.6L201.2 53.7L201.7 50.5L202.2 49.9L202.8 52.7L203.3 52.8L203.8 50.5L204.3 50.6L204.9 52.6L205.4 52.2L205.9 50.5L206.4 51.1L207 52.6L208 50.6L209.1 52.5L210.1 50.7L211.2 52.4L212.2 50.8L212.7 51.8L213.3 52.2L213.8 51.2L214.3 51L214.8 52L215.4 52.1L215.9 51.1L216.4 51.1L216.9 52.1L217.4 51.9L218 51L218.5 51.3L219 52.1L219.5 51.8L220.1 50.9L221.1 52.2L222.2 50.9L223.2 52.2L223.7 51.4L224.3 50.9L224.8 51.8L225.3 52.1L225.8 51.3L226.4 51L226.9 51.9L227.4 52.1L227.9 51.1L228.5 51.1L229 52.1L229.5 52L230 51L230.6 51.2L231.1 52.2L231.6 51.8L232.1 50.8L232.7 51.4L233.2 52.4L234.2 50.7L235.3 52.5L236.3 50.6L236.8 51.8L237.4 52.6L237.9 51.1L238.4 50.5L238.9 52.2L239.5 52.6L240 50.6L240.5 50.5L241 52.8L241.6 52.7L242.1 49.9L242.6 50.5L243.1 53.7L243.7 52.6L244.2 48.5L244.7 50.8L245.2 56.2L245.8 51.7L246.3 42.8L246.8 56.6L247.9 145.4L248.4 159.2L248.9 150.3L249.4 145.8L250 151.2L250.5 153.5L251 149.4L251.5 148.3L252.1 151.5L252.6 152.1L253.1 149.3L253.6 149.2L254.1 151.5L254.7 151.4L255.2 149.4L255.7 149.8L256.2 151.5L256.8 150.9L257.3 149.4L258.3 151.4L259.4 149.5L260.4 151.3L261.5 149.6L262.5 151.2L263.1 150.2L263.6 149.8L264.1 150.8L264.6 151L265.2 150L265.7 149.9L266.2 150.9L266.7 150.9L267.3 149.9L267.8 150.1L268.3 151L268.8 150.7L269.4 149.9L269.9 150.2L270.4 151.1L271.5 149.8L272.5 151.1L273.5 149.8L274.6 151.1L275.1 150.2L275.6 149.9L276.2 150.7L276.7 151L277.2 150.1L277.7 149.9L278.3 150.9L278.8 150.9L279.3 149.9L279.8 150L280.4 151L280.9 150.8L281.4 149.8L281.9 150.2L282.5 151.2L283.5 149.6L284.6 151.3L285.6 149.5L286.7 151.4L287.7 149.4L288.2 150.9L288.8 151.5L289.3 149.8L289.8 149.4L290.3 151.4L290.9 151.5L291.4 149.2L291.9 149.3L292.4 152.1L292.9 151.5L293.5 148.3L294 149.4L294.5 153.5L295 151.2L295.6 145.8L296.1 150.3L296.6 159.2L297.1 145.4L298.2 56.6L298.7 42.8L299.2 51.7L299.8 56.2L300.3 50.8L300.8 48.5L301.3 52.6L301.9 53.7L302.4 50.5L302.9 49.9L303.4 52.7L304 52.8L304.5 50.5L305 50.6L305.5 52.6L306.1 52.2L306.6 50.5L307.1 51.1L307.6 52.6L308.2 51.8L308.7 50.6L309.7 52.5L310.8 50.7L311.8 52.4L312.3 51.4L312.9 50.8L313.4 51.8L313.9 52.2L314.4 51.2L315 51L315.5 52L316 52.1L316.5 51.1L317.1 51.1L317.6 52.1L318.1 51.9L318.6 51L319.2 51.3L319.7 52.1L320.2 51.8L320.7 50.9L321.3 51.4L321.8 52.2L322.8 50.9L323.9 52.2L324.9 50.9L325.5 51.8L326 52.1L326.5 51.3L327 51L327.6 51.9L328.1 52.1L328.6 51.1L329.1 51.1L329.6 52.1L330.2 52L330.7 51L331.2 51.2L331.7 52.2L332.3 51.8L332.8 50.8L333.8 52.4L334.9 50.7L335.9 52.5L337 50.6L338 52.6L338.6 51.1L339.1 50.5L339.6 52.2L340.1 52.6L340.7 50.6L341.2 50.5L341.7 52.8L342.2 52.7L342.8 49.9L343.3 50.5L343.8 53.7L344.3 52.6L344.9 48.5L345.4 50.8L345.9 56.2L346.4 51.7L347 42.8L347.5 56.6L348 101" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="96.3" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="146.7" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="197" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="247.3" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="297.7" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/><circle cx="348" cy="101" r="3.2" fill="var(--surface)" stroke-width="1.8" style="stroke:var(--arrow)"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text></g><path d="M6 501H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="505" fill="var(--ink)" font-size="13">partial sum</text><path d="M126 501H150" fill="none" style="stroke:var(--arrow)" stroke-width="2" stroke-dasharray="6 4"/><text x="157" y="505" fill="var(--ink)" font-size="13">square wave</text></svg>
!cap At a jump the sums pass through the middle (open dots). The overshoot beside it gets narrower, but not lower.

### 讲解: 只积不为 0 的一段
分段函数：\(f=0\) 那一段贡献 0，只积 \([0,1)\)。\(\int_0^1\sin n\pi x\,dx=\frac{-\cos n\pi x}{n\pi}\Big|_0^1\) \(=\frac{1-(-1)^n}{n\pi}\)。余弦系数全是 0，因为 \(\sin n\pi=0\)。

对比两张图，项数增加时：远离跳跃点的地方部分和越来越接近方波；在跳跃点，部分和穿过中点 \(\frac12\)（空心点）。跳跃点旁边的过冲（约 9%）不会消失，只会变窄，这叫吉布斯现象，这门课只提一下。

## Convergence, and sums of number series | 15.6
!copy **Where the series converges:** \(f\) continuous at \(x\) ⇒ the series gives \(f(x)\) a jump at \(x\) ⇒ the average of the left and right limits

① ★★ square wave at \(x=\frac12\), where \(f=1\)

② \(\sin\frac{n\pi}2\): 0 for even \(n\); \(1,-1,1,\dots\) for \(n=1,3,5,\dots\) ([T7](#s2-c3))

\[1=\frac12+\frac2\pi\Big(1-\frac13+\frac15-\cdots\Big)\]

!copy **Leibniz series:** \(\frac\pi4=1-\frac13+\frac15-\frac17+\cdots\)

**Check:** at the jump \(x=0\) every sine is 0: the series gives \(\frac12\), the average of 0 and 1

**Careful:** the notes (p. 81) say \(\sin\frac{n\pi}2\) is 1 for even \(n\) and −1 for odd \(n\); see ②.

### 讲解: 跳跃点取平均值
收敛规则：连续点收敛到函数值，跳跃点收敛到左右极限的平均值。周期延拓以后，区间端点 \(\pm L\) 也可能是跳跃点，要检查。

常考题型是“用傅里叶级数求某个级数的和”：选一个让 \(\sin\) 或 \(\cos\) 取简单值的点（\(x=0\)、\(\frac L2\)、\(L\)）代入，先判断级数在这一点收敛到什么，再整理出要求的和。

**注意：**讲义第 81 页对 \(\sin\frac{n\pi}2\) 的描述有误。正确的是：偶数 \(n\) 时为 0，奇数 \(n\) 时按 \(1,-1,1,\dots\) 交替，所以才得到交错级数。

## [copy] In your notebook | 15.7 · the lecture in short
### Period 2L
\(a_n=\frac1L\int_{-L}^Lf\cos\frac{n\pi x}L\), \(b_n=\frac1L\int_{-L}^Lf\sin\frac{n\pi x}L\), constant term \(\frac{a_0}2\)

### The main points
- orthogonality: multiply by one basis function and integrate
- \(L\) is half the period; \(a_0\) separately
- jumps: the average; plug in a point to sum a number series

## Before you go on | what you should be able to do
- 对给定的线性 PDE 分离变量，写出 \(X\)、\(T\) 的方程。
- 用正交性解释系数公式。
- 计算分段函数的 \(a_0\)、\(a_n\)、\(b_n\)。
- 说出级数在跳跃点收敛到什么，并用代入一点的方法求数项级数的和。

## [practice] Check yourself | try first, then open the answer
? Find the Fourier series of \(|x|\) on \([-\pi,\pi]\), extended with period \(2\pi\). Evaluate it at \(x=0\). | ★★
: Even ⇒ \(b_n=0\); \(a_0=\frac2\pi\int_0^\pi x\,dx=\pi\);

\[\begin{aligned}a_n&=\frac2\pi\int_0^\pi x\cos nx\,dx\\&=\frac{2((-1)^n-1)}{\pi n^2}\end{aligned}\] \[\begin{aligned}|x|&=\frac\pi2-\frac4\pi\Big(\cos x\\&\quad+\frac{\cos3x}9+\frac{\cos5x}{25}+\cdots\Big)\end{aligned}\]

At \(x=0\) (continuous): \(\sum_{n\text{ odd}}\frac1{n^2}=\frac{\pi^2}8\).

**思路** 偶函数只有余弦；用 [T6](#s2-c2) 的 \(\int_0^\pi x\cos nx\)。

? \(f=-1\) on \((-\pi,0)\), \(f=1\) on \((0,\pi)\). Find its Fourier series and evaluate it at \(x=\frac\pi2\) and \(x=0\). | ★★
: Odd ⇒ \(a_n=0\); \(b_n=\frac2\pi\int_0^\pi\sin nx\,dx=\frac{2(1-(-1)^n)}{n\pi}\).

\[\begin{aligned}f&=\frac4\pi\Big(\sin x+\frac{\sin3x}3\\&\quad+\frac{\sin5x}5+\cdots\Big)\end{aligned}\]

At \(\frac\pi2\): \(\frac\pi4=1-\frac13+\frac15-\cdots\). At the jump \(x=0\): 0, the average of \(-1\) and 1.

**思路** 奇函数只有正弦。求和题先判断这一点是不是跳跃点。

? \(f=2\) on \((-1,0)\) and \(f=x\) on \([0,1)\), with period 2. What does its Fourier series give at \(x=0,\ \frac12,\ 1,\ \frac52\)? What is the constant term? | ★★
:
- \(x=0\): a jump from 2 to 0, so the average, \(1\).
- \(x=\frac12\): continuous there, so \(\frac12\).
- \(x=1\): from the left 1. From the right it repeats the start at \(-1\), so 2. The average is \(\frac32\).
- \(x=\frac52=\frac12+2\): the same as \(x=\frac12\), so \(\frac12\).

The constant term is the average of \(f\) over one period: \(\frac12\big(2+\frac12\big)=\frac54\).

**思路** 不用算任何系数。先画周期延拓的图，再看每个点是连续点还是跳跃点。端点 \(x=1\) 最容易错：右边的值要到下一个周期的开头去找。
