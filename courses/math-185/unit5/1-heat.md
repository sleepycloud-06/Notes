# The heat equation | Lecture 14 · 热方程与分离变量法

## The plan of this lecture | 14.0
- **Question:** How does the temperature in a rod change, and how do we solve a PDE at all?

1. the problem and what each part says
2. separate: \(u=X(x)T(t)\) ⇒ two ODEs
3. which conditions move to \(X\)
4. three cases for \(X''=\lambda X\)
5. modes, then add them all
6. the initial condition
7. example: \(4x(1-x)\)
8. insulated ends
9. nonzero end temperatures

### 讲解: 这一讲的思路
偏微分方程的未知函数有两个变量。分离变量法的想法是：先只找形如“\(x\) 的函数 × \(t\) 的函数”的特殊解，偏微分方程就拆成两个常微分方程，用前面学过的方法解；边界条件挑出可以用的解；最后把它们全部加起来，用初始条件定系数。

最后一步需要把初始温度写成正弦级数，这正是第 15–16 讲傅里叶级数要解决的问题。

## The problem | 14.1
\[\begin{gathered}u_t=\alpha^2u_{xx},\quad0\lt x\lt L\\u(0,t)=0=u(L,t)\\u(x,0)=f(x)\end{gathered}\]

- \(u(x,t)\): temperature at position \(x\), time \(t\), in a rod with insulated sides
- **PDE:** at a hot spot \(u_{xx}\lt0\) ⇒ \(u_t\lt0\): peaks cool, valleys warm; \(\alpha^2\) = how well it conducts
- **BC:** both ends held at temperature 0, for all \(t\)
- **IC:** the starting profile \(f(x)\)
- **Linear:** PDE and BCs are linear and homogeneous ⇒ sums of solutions are solutions

### 讲解: 热从高处流向低处
\(u_{xx}\) 是温度曲线的弯曲程度。峰顶处曲线向下弯，\(u_{xx}\lt0\)，方程说 \(u_t\lt0\)：峰顶降温。谷底相反。热量从热处流向冷处，温度分布被逐渐“抹平”。

三类条件各管一件事：方程管杆内部；边界条件（BC）管两端；初始条件（IC）给出 \(t=0\) 时的温度。

最后一行是整个方法能用的前提：方程和边界条件都是线性**齐次**的（边界值是 0），所以解可以叠加。边界值不是 0 时要先处理，见 [14.9](#s1-c10)。

## Separate the variables | 14.2
① try \(u=X(x)\,T(t)\): \(XT'=\alpha^2X''T\)

② divide by \(\alpha^2XT\):

\[\frac{T'}{\alpha^2T}=\frac{X''}X\]

③ left depends only on \(t\), right only on \(x\) ⇒ both equal one constant \(\lambda\)

!copy **Two ODEs:** \(T'=\alpha^2\lambda\,T,\qquad X''=\lambda X\)

### 讲解: 两边只能是同一个常数
③ 为什么两边一定是常数：左边只和 \(t\) 有关，右边只和 \(x\) 有关，而两边对所有 \(x,t\) 都相等。固定 \(t\)、只改变 \(x\)，左边不变，所以右边不随 \(x\) 变；同理左边不随 \(t\) 变。两边只能是同一个常数，记作 \(\lambda\)。

这个步骤对其他线性 PDE 也一样：代入 \(XT\)，除以 \(XT\)，把含 \(t\) 的放一边、含 \(x\) 的放另一边（[15.1](#s2-c5) 有一个例子）。

## Which conditions move to \(X\) | 14.3
① \(u(0,t)=X(0)\,T(t)=0\) for all \(t\)

② \(T\equiv0\) would give \(u\equiv0\) ⇒ so \(X(0)=0\); likewise \(X(L)=0\)

③ the IC does **not** split: \(X(x)T(0)=f(x)\) only if \(f\) happens to be a multiple of one \(X\)

**So:** BCs now, on \(X\); the IC last, after adding solutions

### 讲解: 边界条件先用，初始条件最后用
边界条件对所有 \(t\) 成立，所以能“转移”到 \(X\) 上：\(X(0)T(t)=0\) 对每个 \(t\) 都成立，要么 \(X(0)=0\)，要么 \(T\) 恒为 0（那 \(u\equiv0\)，没意义）。

初始条件只在一个时刻成立，而且右边是一个任意函数 \(f\)，一个 \(X\) 一般凑不出来。所以要先把很多个解叠加，再用初始条件定叠加系数。这个顺序不能反。

## Three cases for \(X''=\lambda X\), \(X(0)=X(L)=0\) | 14.4
- \(\lambda\gt0\): \(X=c_1e^{\sqrt\lambda x}+c_2e^{-\sqrt\lambda x}\); \(X(0)=0\) ⇒ \(c_2=-c_1\); \(X(L)=0\) ⇒ \(c_1=0\) (because \(e^{\sqrt\lambda L}\ne e^{-\sqrt\lambda L}\))
- \(\lambda=0\): \(X=c_1+c_2x\): a line that is 0 at both ends ⇒ \(X=0\)
- \(\lambda=-k^2\): \(X=c_1\cos kx+c_2\sin kx\); \(X(0)=0\) ⇒ \(c_1=0\); \(X(L)=0\) ⇒ \(\sin kL=0\) ⇒ \(k=\frac{n\pi}L\)

!copy **Eigenvalues and eigenfunctions, n = 1, 2, 3, …:** \[\lambda_n=-\frac{n^2\pi^2}{L^2},\qquad X_n=\sin\frac{n\pi x}L\]

- **Why \(n\ge1\):** \(n=0\) gives \(X=0\); negative \(n\) only flips the sign of \(\sin\)

### 讲解: 只有正弦能两端为 0
三种情况都要写，并说明前两种只有零解。直觉：指数函数和直线都不能在两端同时为 0（除非恒为 0），只有来回振荡的正弦可以。

写成 \(\lambda=-k^2\) 是为了让解的形式简单：\(X''=-k^2X\) 的解就是 \(\cos kx\)、\(\sin kx\)，和 L8 的简谐运动一样。

结论：只有一串特定的 \(\lambda\) 能让 \(X\) 不为零，对应的 \(X_n\) 是半个、一个、一个半……正弦波，正好卡在两端。

## Modes, then add them all | 14.5
① \(T'=\alpha^2\lambda_nT\) ⇒ \(T_n=e^{-\alpha^2n^2\pi^2t/L^2}\)

② each \(u_n=T_nX_n\) solves the PDE and the BCs

③ linear and homogeneous ⇒ add them (superposition)

!copy **General solution:** \[u=\sum_{n=1}^\infty c_n\,e^{-\alpha^2n^2\pi^2t/L^2}\sin\frac{n\pi x}L\]

- **Read:** mode \(n\): fixed shape \(\sin\frac{n\pi x}L\), amplitude decaying like \(e^{-n^2(\cdots)t}\); higher \(n\) dies faster

### 讲解: 形状不变，只是变矮
每一项叫一个“模态”（mode）：形状不变，只是高度按指数衰减。指数里有 \(n^2\)，所以起伏越多的模态衰减越快，第 2 个比第 1 个快 4 倍，第 3 个快 9 倍。很快只剩第一项，温度分布像一个慢慢变矮的半个正弦波。

叠加以后得到一个无穷级数，里面的系数 \(c_n\) 还没定，下一步用初始条件。

## The initial condition | 14.6
① \(t=0\): \(\sum c_n\sin\frac{n\pi x}L=f(x)\)

!copy **Sine coefficients of f (L15–16):** \(c_n=\frac2L\int_0^Lf(x)\sin\frac{n\pi x}L\,dx\)

② ★ shortcut: if \(f\) is already a sum of sines, read the \(c_n\) off

\(u_t=2u_{xx}\), \(L=\pi\), \(f=5\sin x-3\sin4x\): \(c_1=5\), \(c_4=-3\), others 0

\[u=5e^{-2t}\sin x-3e^{-32t}\sin4x\]

**Check:** mode 4 decays with \(\alpha^2n^2=2\cdot16=32\)

### 讲解: 初始温度决定系数
令 \(t=0\)，指数因子都变成 1，剩下 \(f=\sum c_n\sin\frac{n\pi x}L\)：\(c_n\) 就是 \(f\) 的傅里叶正弦系数。公式的来历在 [15.3](#s2-c7)（正交性），这里先记住结果。

如果初始温度本身就是几个正弦的和，直接对比系数，不用积分。这类题很常见。注意 \(L=\pi\) 时 \(\sin\frac{n\pi x}L=\sin nx\)，时间因子是 \(e^{-\alpha^2n^2t}\)。

## Example: \(u_t=u_{xx}\), \(L=1\), \(f=4x(1-x)\) | 14.7 ★★ · lecture notes
① sine coefficients (computed in [16.5](#s3-c6)):

\[c_n=\frac{16\big(1-(-1)^n\big)}{\pi^3n^3}\]

② \(=\frac{32}{\pi^3n^3}\) for odd \(n\), 0 for even \(n\)

!copy **Solution:** \[u=\frac{32}{\pi^3}\sum_{n\text{ odd}}\frac{e^{-n^2\pi^2t}\sin n\pi x}{n^3}\]

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="513" viewBox="0 0 360 513" role="img" aria-label="Two temperature profiles, at the start and a little later. With ends held at 0 the profile sinks; with insulated ends it flattens toward its average" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">ends held at 0</text><g transform="translate(0 20)"><defs><clipPath id="clip17-heat0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M121.5 12L121.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="121.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.25</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.5</text><path d="M272.5 12L272.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="272.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.75</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M46 176.3L348 176.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="180.3" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 142.1L348 142.1" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="146.1" fill="var(--muted)" font-size="12.5" text-anchor="end">0.25</text><path d="M46 107.8L348 107.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="111.8" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 73.6L348 73.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="77.6" fill="var(--muted)" font-size="12.5" text-anchor="end">0.75</text><path d="M46 39.4L348 39.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="43.4" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 176.3L348 176.3" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip17-heat0)"><path d="M46 176.3L55.4 159.7L66.4 141.7L74.8 129L83.2 117.1L92.1 105.4L98.4 97.7L105.2 89.9L109.4 85.4L119.4 75.5L126.7 69L137.2 60.8L145.6 55.2L156.1 49.4L160.8 47.2L167.1 44.7L176 42L184.4 40.3L193.9 39.4L200.1 39.4L203.3 39.6L209.6 40.3L215.4 41.4L224.3 43.8L233.2 47.2L241.6 51.3L247.9 54.9L252.6 57.9L256.8 60.8L263.1 65.6L272 73.1L278.3 79L288.8 89.9L297.7 100.2L310.3 116.4L319.2 129L327.6 141.7L338.6 159.7L348 176.3" fill="none" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)"/><path d="M46 176.3L65.3 152.6L75 141.1L83.4 131.4L94.3 119.5L104.6 109L111.8 102.1L117.9 96.7L128.1 88.3L135.4 83L143.8 77.5L150.5 73.7L157.1 70.4L162 68.3L171.6 64.9L178.3 63.2L184.9 62L189.1 61.5L194 61.2L200 61.2L204.9 61.5L209.1 62L215.7 63.2L220.6 64.4L228.4 66.9L236.9 70.4L247.1 75.7L252 78.6L258.6 83L265.9 88.3L276.1 96.7L282.2 102.1L289.4 109L299.7 119.5L310.6 131.4L319 141.1L328.7 152.6L348 176.3" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">u</text></g><text x="180" y="259" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">insulated ends</text><g transform="translate(0 266)"><defs><clipPath id="clip18-heat1"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M121.5 12L121.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="121.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.5</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M272.5 12L272.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="272.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1.5</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M46 176.3L348 176.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="180.3" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 142.1L348 142.1" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="146.1" fill="var(--muted)" font-size="12.5" text-anchor="end">0.25</text><path d="M46 107.8L348 107.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="111.8" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 73.6L348 73.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="77.6" fill="var(--muted)" font-size="12.5" text-anchor="end">0.75</text><path d="M46 39.4L348 39.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="43.4" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 176.3L348 176.3" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip18-heat1)"><path d="M46 142.1L348 142.1" stroke="var(--kaki)" stroke-width="1.8" stroke-dasharray="2 5" stroke-linecap="round" fill="none"/><path d="M46 176.3L197 176.3M197.5 39.9L348 176.3" fill="none" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)"/><path d="M46 176.3L96.1 176.3L110 176.1L120.9 175.6L131.2 174.5L136 173.6L144.5 171.2L148.7 169.5L154.7 166.3L160.2 162.6L165 158.6L170.4 153.3L174.7 148.6L180.1 141.9L201.8 112.4L208.5 104.5L213.3 99.6L218.1 95.6L222.4 92.9L224.8 91.7L229.6 90.1L233.8 89.5L238.1 89.6L241.1 90.1L244.1 90.9L250.2 93.4L256.2 96.7L261.6 100.3L269.5 106.2L280.4 115.1L294.8 127.3L304.5 135.1L311.2 140L320.8 146.2L328.1 149.9L335.3 152.6L338.9 153.5L343.2 154.2L348 154.5" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">u</text></g><path d="M6 501H30" fill="none" style="stroke:var(--arrow)" stroke-width="2" stroke-dasharray="6 4"/><text x="37" y="505" fill="var(--ink)" font-size="13">start, <tspan font-style="italic">f</tspan></text><path d="M101 501H125" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="132" y="505" fill="var(--ink)" font-size="13"><tspan font-style="italic">u</tspan>(<tspan font-style="italic">x</tspan>, <tspan font-style="italic">t</tspan>) at <tspan font-style="italic">t</tspan> = 0.02</text><path d="M261 501H285" fill="none" stroke="var(--kaki)" stroke-width="1.8" stroke-dasharray="2 5" stroke-linecap="round"/><text x="292" y="505" fill="var(--ink)" font-size="13">average</text></svg>
!cap Above: \(4x(1-x)\) with both ends held at 0. Below: the ramp of [17.1](#s4-c2) in an insulated rod; it flattens toward its average.

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="247" viewBox="0 0 360 247" role="img" aria-label="Decay of the first three modes: mode 2 dies four times as fast as mode 1, mode 3 nine times as fast" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip19-decay0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.1</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.2</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.3</text><path d="M46 190L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="194" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 147.6L348 147.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="151.6" fill="var(--muted)" font-size="12.5" text-anchor="end">0.25</text><path d="M46 105.2L348 105.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="109.2" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 62.9L348 62.9" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="66.9" fill="var(--muted)" font-size="12.5" text-anchor="end">0.75</text><path d="M46 20.5L348 20.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="24.5" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip19-decay0)"><path d="M46 20.5L55.4 35.5L63.8 47.7L70.6 56.9L79 67.4L85.8 75.3L92.1 82.2L100.5 90.7L105.2 95.2L113.6 102.7L122.5 110L128.8 114.8L135.1 119.3L144 125.2L150.3 129.1L161.3 135.3L167.6 138.6L180.7 144.8L190.2 148.8L202.2 153.4L219.5 159.1L229.5 162L241 165L258.3 168.9L275.6 172.2L290.3 174.6L316.5 178.1L331.2 179.7L348 181.2" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 20.5L49.1 40.2L51.2 52L53.3 62.9L57.5 82.2L59.6 90.7L63.8 105.7L68.5 120L72.2 129.4L76.4 138.6L81.1 147.3L85.8 154.5L90 159.9L96.3 166.5L99 168.8L104.7 173.1L111 176.8L117.3 179.7L122.5 181.6L126.7 182.9L134.6 184.8L141.9 186.1L150.3 187.2L167.6 188.6L192.3 189.5L225.3 189.9L348 190" fill="none" stroke="var(--kaki)" stroke-width="2.3" stroke-linejoin="round"/><path d="M46 20.5L47 35.5L49.1 61.6L51.2 83.3L53.3 101.3L55.4 116.3L57.5 128.7L59.6 139.1L61.7 147.7L63.8 154.8L66.4 162.1L69.6 168.9L72.7 174L75.9 177.9L79 180.8L83.2 183.7L85.8 185L89.5 186.4L93.2 187.4L97.9 188.3L106.3 189.2L119.9 189.8L138.3 190L348 190" fill="none" stroke="var(--plum)" stroke-width="2.3" stroke-dasharray="8 5"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text></g><path d="M6 235H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="239" fill="var(--ink)" font-size="13">n = 1</text><path d="M90 235H114" fill="none" stroke="var(--kaki)" stroke-width="2.3"/><text x="121" y="239" fill="var(--ink)" font-size="13">n = 2</text><path d="M174 235H198" fill="none" stroke="var(--plum)" stroke-width="2.3" stroke-dasharray="8 5"/><text x="205" y="239" fill="var(--ink)" font-size="13">n = 3</text></svg>
!cap The decay factor \(e^{-n^2\pi^2t}\) of the first three modes. The higher modes are gone almost at once.

**So:** soon \(u\approx\frac{32}{\pi^3}e^{-\pi^2t}\sin\pi x\)

### 讲解: 一道完整的热方程题
完整的热方程题：分离变量得到通解（[14.5](#s1-c6)），初始条件给出 \(c_n\)（需要 [16.5](#s3-c6) 的积分），代回去。偶数项系数为 0，所以只剩奇数 \(n\)。

第一张图对比两种边界条件。两端保持 0 度时一切衰减到 0；两端绝热时热量出不去，温度趋于初始温度的平均值（[14.8](#s1-c9)）。下面用的是 [17.1](#s4-c2) 的分段函数：左半段一开始是冷的，会先升温。

第二张图解释了为什么温度曲线很快变得平滑：高频模态衰减得极快。

## Insulated ends and other conditions | 14.8
- **Insulated:** no heat flows through the end ⇒ \(u_x=0\) there ⇒ \(X'=0\) there

| ends | \(X_n\) | \(n\) |
|---|---|---|
| both at 0 | \(\sin\frac{n\pi x}L\) | \(1,2,\dots\) |
| both insulated | \(\cos\frac{n\pi x}L\) | \(0,1,\dots\) |
| 0 left, insulated right | \(\sin\frac{(2n-1)\pi x}{2L}\) | \(1,2,\dots\) |
| insulated left, 0 right | \(\cos\frac{(2n-1)\pi x}{2L}\) | \(1,2,\dots\) |

① both insulated: \(\lambda=0\) now gives \(X_0=1\) ⇒ a constant term

\[u=\frac{a_0}2+\sum_{n\ge1}a_n\,e^{-\alpha^2n^2\pi^2t/L^2}\cos\frac{n\pi x}L\]

② \(a_n=\frac2L\int_0^Lf\cos\frac{n\pi x}L\,dx\) (cosine coefficients)

**So:** \(u\to\frac{a_0}2=\frac1L\int_0^Lf\,dx\): the average starting temperature

### 讲解: 只有 X 的问题要重做
边界条件变了，只有 \(X\) 的问题要重做三种情况，其他步骤都一样。绝热的意思是两端没有热量流过，热流和 \(u_x\) 成正比，所以条件是 \(u_x=0\)。

两端绝热时，\(\lambda=0\) 不再只有零解：\(X=c_1+c_2x\)，\(X'(0)=X'(L)=0\) 只要求 \(c_2=0\)，常数 \(X_0=1\) 可以。所以级数里多了常数项 \(\frac{a_0}2\)，**不要漏掉**。\(\lambda=-k^2\) 时得到 \(\cos\)，正好需要余弦级数（[16.4](#s3-c5)）。

物理意义：热量出不去，总热量守恒，温度最后变得均匀，等于初始温度的平均值。表格后两行是一端固定、一端绝热的情形，做法相同。

## Nonzero end temperatures | 14.9 ★★ · from PS5-26
- **Given:** \(u(0,t)=A\), \(u(L,t)=B\): the BCs are not homogeneous, so modes cannot be added directly

① steady state: \(u_t=0\) ⇒ \(y''=0\), \(y(0)=A\), \(y(L)=B\)

\[y(x)=A+(B-A)\frac xL\]

② \(w=u-y\) solves \(w_t=\alpha^2w_{xx}\) with \(w=0\) at both ends and \(w(x,0)=f-y\)

③ solve for \(w\) as before; \(u=y+w\to y\)

**Example**

\(u_t=u_{xx}\), \(u(0,t)=0\), \(u(\pi,t)=\pi\), \(u(x,0)=x+3\sin2x\)

\(y=x\); \(w(x,0)=3\sin2x\) ⇒ \(w=3e^{-4t}\sin2x\)

!copy **Solution:** \(u=x+3e^{-4t}\sin2x\)

### 讲解: 先减掉稳态
两端温度不是 0 时，两个解相加以后边界值会变成 \(2A\)，叠加失效。办法是先减掉稳态解：稳态就是不随时间变化的温度分布，\(u_t=0\) 使方程变成 \(y''=0\)，解是连接两端温度的直线。

\(w=u-y\) 满足同样的热方程（因为 \(y''=0\)），而且两端是 0，就回到了标准问题；初始条件也要减掉 \(y\)。最后答案是 \(u=y+w\)，时间长了趋于稳态 \(y\)。

例子里 \(A=0\)、\(B=\pi\)、\(L=\pi\)，稳态 \(y=x\)；减掉后初始条件正好是一个正弦，直接读出系数。

## [copy] In your notebook | 14.10 · the lecture in short
### Separation of variables, every time
1. \(u=XT\); divide; both sides \(=\lambda\)
2. BCs → conditions on \(X\)
3. three cases → \(\lambda_n\), \(X_n\)
4. \(T_n\); add all \(u_n\)
5. IC → Fourier coefficients

- ends at 0: sine series; insulated: cosine series with \(\frac{a_0}2\)
- nonzero ends: subtract the steady state first

## Before you go on | what you should be able to do
- 分离变量，说明为什么两边等于同一个常数。
- 写出 \(X''=\lambda X\) 三种情况的完整讨论。
- 写出热方程的级数解，并用初始条件定系数（包括直接读出的情形）。
- 处理绝热边界（常数项）和非零边界（稳态解）。

## [practice] Check yourself | try first, then open the answer
? \(u_t=2u_{xx}\), \(u(0,t)=u(\pi,t)=0\), \(u(x,0)=5\sin x-3\sin4x\). | ★
: \(u=\sum c_ne^{-2n^2t}\sin nx\). The initial data is already a sine series: \(c_1=5\), \(c_4=-3\).

\[u=5e^{-2t}\sin x-3e^{-32t}\sin4x\]

**思路** 初始条件是正弦的和，直接对比系数，不用积分。

? \(u_t=u_{xx}\), \(u(0,t)=u(\pi,t)=0\), \(u(x,0)=1\). | ★★
:
\[c_n=\frac2\pi\int_0^\pi\sin nx\,dx=\frac{2(1-(-1)^n)}{n\pi}\]

\(=\frac4{n\pi}\) for odd \(n\), 0 for even \(n\):

\[u=\frac4\pi\sum_{n\text{ odd}}\frac{e^{-n^2t}\sin nx}n\]

**思路** 标准的正弦系数积分；\(1-(-1)^n\) 按奇偶写开。

? Separate \(u_t=u_{xx}+u\) with \(u(0,t)=u(\pi,t)=0\). Write the general solution. What happens as \(t\to\infty\)? | ★★
: \(\frac{T'}T=\frac{X''}X+1\); with \(\frac{X''}X=\lambda\): \(X_n=\sin nx\), \(\lambda=-n^2\), \(T_n=e^{(1-n^2)t}\).

\[u=\sum_{n\ge1}c_n\,e^{(1-n^2)t}\sin nx\]

The \(n=1\) term is constant in time; the rest decay: \(u\to c_1\sin x\).

**思路** 多出来的 \(+u\) 只改变时间方程，空间部分和标准热方程一样。

? \(u_t=u_{xx}\), \(u(0,t)=2\), \(u(1,t)=0\), \(u(x,0)=2-2x+\sin\pi x\). | ★★
: Steady state: \(y=2-2x\). \(w=u-y\): ends 0, \(w(x,0)=\sin\pi x\) ⇒ \(w=e^{-\pi^2t}\sin\pi x\).

\[u=2-2x+e^{-\pi^2t}\sin\pi x\]

**思路** 边界值不是 0：先求稳态，再解 \(w\)。

? \(u_t=u_{xx}\) with \(u(0,t)=0\) and an insulated right end \(u_x(\pi,t)=0\). Find \(X_n\) and the general solution. | ★★★
: \(\lambda\ge0\): only \(X=0\). \(\lambda=-k^2\): \(X(0)=0\) ⇒ \(X=\sin kx\); \(X'(\pi)=k\cos k\pi=0\) ⇒ \(k=n-\frac12\).

\[X_n=\sin\frac{(2n-1)x}2\] \[T_n=e^{-(2n-1)^2t/4}\] \[u=\sum_{n\ge1}c_n\,e^{-(2n-1)^2t/4}\sin\frac{(2n-1)x}2\]

with \(c_n=\frac2\pi\int_0^\pi f(x)\sin\frac{(2n-1)x}2\,dx\).

**思路** 边界条件变了，只重做 \(X\) 的三种情况。\(\cos k\pi=0\) 要求 \(k\pi\) 是 \(\frac\pi2\) 的奇数倍。系数公式同样来自正交性（这些正弦在 \([0,\pi]\) 上两两正交，平方积分为 \(\frac\pi2\)）。
