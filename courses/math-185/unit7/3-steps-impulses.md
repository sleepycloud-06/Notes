# Steps and impulses | Lecture 24 · 阶跃与冲激

## The plan of this lecture | 24.0
- **Question:** How do we handle a force that switches on at time \(T\), or a sudden kick?

1. switch-on \(H(t-T)\) ⇒ factor \(e^{-sT}\) = delay by \(T\) (time-shift rule)
2. using the rule both ways, and its trap
3. an ODE with a switched-on force
4. a kick = \(\delta(t-t_0)\) = derivative of a switch
5. impulse response: velocity jumps by 1
6. harder examples
7. any force = sum of kicks ⇒ Lecture 25

### 讲解: 这一讲的思路
这一讲处理两类“不光滑”的外力：在某一时刻打开的力 \(H(t-T)\)，和一瞬间的冲击 \(\delta(t-t_0)\)。两者的变换都带 \(e^{-s(\cdot)}\) 这样的因子，它的意思是“延迟”，所以第一件事是时移规则。

接着先解阶跃外力的方程（讲义热身题），再引入冲击，得到冲激响应；最后的 [24.14](#s3-c15) 是通向格林函数的桥：任何外力都是很多冲击的叠加。

## The Heaviside step function | 24.1
\[H(t)=\begin{cases}1&t\gt0\\0&t\lt0\end{cases}\]

- **Meaning:** \(H(t-T)\): a signal switched on at time \(T\)

!copy **Transform (from [22.2](#s1-c3) ②):** \(\mathcal L[H(t-T)]=\frac{e^{-sT}}{s}\)

\(T=0\): \(\frac1s\), same as \(\mathcal L[1]\) ∵ they agree for \(t\ge0\)

**So:** the factor \(e^{-sT}\) means “delay by \(T\)”; [24.2](#s3-c3) makes this a rule

### 讲解: 一个开关
\(H\) 就是一个开关：\(t\lt0\) 关着，\(t\gt0\) 开着。\(H(t-T)\) 把开关的时刻挪到 \(T\)。

它的变换上一讲已经算过（[22.2](#s1-c3) ②），只是当时没起名字。注意 \(e^{-sT}\) 这个因子，它代表“延迟 \(T\)”，这一讲的所有东西都围绕它。

\(H(t)\) 和常数 1 的变换一样，因为拉普拉斯变换只看 \(t\ge0\)，在那里两者相等。

## The time-shift rule | 24.2
!copy **Time shift (T ≥ 0):** \[\begin{aligned}&\mathcal L\big[f(t-T)\,H(t-T)\big]\\&\quad=e^{-sT}\,\mathcal L[f]\end{aligned}\]

- **Proof:** integrand is 0 before \(T\); substitute \(u=t-T\):

\[\begin{aligned}&\int_T^\infty f(t-T)\,e^{-st}\,dt\\&\quad=\int_0^\infty f(u)\,e^{-s(u+T)}\,du\\&\quad=e^{-sT}\,\mathcal L[f]\end{aligned}\]

- **Backwards:** **\(e^{-sT}F(s)\)**: ① invert \(F\) to get \(f\) ② replace \(t\) by \(t-T\) ③ multiply by \(H(t-T)\)

**Careful:** the notes write \(\mathcal L[f(t-T)]=e^{-sT}\mathcal L[f]\) without \(H\). Always write the \(H\).

### 讲解: 推迟并且关掉前面
时移规则：把函数整体向右推迟 \(T\)，并且在 \(T\) 之前关掉，变换就乘 \(e^{-sT}\)。证明就是换元 \(u=t-T\)，\(e^{-st}=e^{-sT}e^{-su}\)，把 \(e^{-sT}\) 提出来。

这条规则最常用的是**反方向**：解 ODE 时，\(Y(s)\) 里出现 \(e^{-sT}\)，就先不管它，求出其余部分的反变换 \(f(t)\)，然后把 \(t\) 换成 \(t-T\)，再乘 \(H(t-T)\)。

为什么一定要乘 \(H\)？没有它，\(f(t-T)\) 在 \(t\lt T\) 时也有值，等于说外力还没来系统就已经动了。讲义里的公式省略了 \(H\)，讲义自己在热身题结尾也承认应该写上。按正确的写。

## Examples 1 and 2: the rule, forwards and backwards | 24.3 ★★
① forwards (because both are already “function of \(t-T\)” × \(H(t-T)\))

\[\mathcal L[(t-3)H(t-3)]=\frac{e^{-3s}}{s^2}\] \[\mathcal L[e^{t-1}H(t-1)]=\frac{e^{-s}}{s-1}\]

② backwards: \(\frac1{s^2+1}\to\sin t\), then shift by 2

\[\mathcal L^{-1}\Big[\frac{e^{-2s}}{s^2+1}\Big]=\sin(t-2)\,H(t-2)\]

### 讲解: 正着用，倒着用
①：两个函数都已经写成“\(t-T\) 的函数乘 \(H(t-T)\)”的样子，直接用规则：\((t-3)\) 对应 \(f(t)=t\)，变换 \(\frac1{s^2}\)；\(e^{t-1}\) 对应 \(f=e^t\)，变换 \(\frac1{s-1}\)。各乘 \(e^{-sT}\)。

②：反方向。先去掉 \(e^{-2s}\)，\(\frac1{s^2+1}\) 是 \(\sin t\)；再把 \(t\) 换成 \(t-2\)，乘 \(H(t-2)\)。意思是：\(t=2\) 之前是 0，之后是一个从 0 开始的正弦。

## Example 3: the classic trap | 24.4 ★★
- **Given:** \(\mathcal L[t\,H(t-3)]\)
- **Problem:** the rule needs a function of \(t-3\); \(t\) is not ⇒ \(\ne\frac{e^{-3s}}{s^2}\)
- **Fix:** rewrite \(t=(t-3)+3\), then apply the rule to each term

\[\begin{aligned}\mathcal L[t\,H(t-3)]={}&\mathcal L\big[(t-3)H(t-3)\big]\\&+3\,\mathcal L\big[H(t-3)\big]\\={}&e^{-3s}\Big(\frac1{s^2}+\frac3s\Big)\end{aligned}\]

**So:** in general \(\mathcal L[g(t)H(t-T)]\) \(=e^{-sT}\mathcal L[g(t+T)]\)

### 讲解: 先改写成 t − 3 的函数
这是最常见的陷阱。时移规则要求乘 \(H(t-3)\) 的函数是 **\(t-3\) 的函数**。\(t\) 不是 \(t-3\)，不能直接套。

办法：把它改写成 \(t-3\) 的形式，\(t=(t-3)+3\)，拆成两项，每一项都符合规则：\((t-3)H(t-3)\) 给 \(\frac{e^{-3s}}{s^2}\)，\(3H(t-3)\) 给 \(\frac{3e^{-3s}}s\)。

一般地，\(g(t)H(t-T)\) 的变换是 \(e^{-sT}\mathcal L[g(t+T)]\)。

## Warm-up: \(y''+\omega^2y=H(t-1)\) | 24.5 · lecture notes
- **Transform:** \[s^2Y-sy(0)-y'(0)+\omega^2Y=\frac{e^{-s}}{s}\]
- **Solve:** \[Y=\frac{s\,y(0)+y'(0)}{s^2+\omega^2}+\frac{e^{-s}}{s(s^2+\omega^2)}\]

① first piece (initial values): \(y(0)\cos\omega t+\frac{y'(0)}\omega\sin\omega t\)

② second piece (the force): drop \(e^{-s}\); [T14](#s2-c5) gives \(\frac1{\omega^2}(1-\cos\omega t)\); then shift by 1 ([24.2](#s3-c3))

!copy **Answer:** \[\begin{aligned}y={}&y(0)\cos\omega t+\frac{y'(0)}\omega\sin\omega t\\&+\frac1{\omega^2}\big[1-\cos\omega(t-1)\big]\\&\quad\times H(t-1)\end{aligned}\]

**Check:** at \(t=1\) the bracket is \(1-\cos0=0\) ⇒ position continuous, as it must be for a finite force

**Typo in the notes:** \(+\cos[\omega(t-1)]\); the check above shows it must be \(-\).

### 讲解: 突然加上的恒力
讲义的热身题：一个弹簧，在 \(t=1\) 时突然加上一个恒力。

右边 \(H(t-1)\) 变换成 \(\frac{e^{-s}}s\)。解出 \(Y\) 后分两部分：初值部分 ① 直接查表；外力部分 ② 先忽略 \(e^{-s}\)，用预备工具里算好的部分分式得到 \(\frac1{\omega^2}(1-\cos\omega t)\)，再时移：\(t\) 换成 \(t-1\)，乘 \(H(t-1)\)。

**讲义的笔误**：讲义第 129 页写成了 \(1+\cos\)。怎么判断正负？在 \(t=1\) 时外力刚开始，位置不可能突然跳变（有限的力只能改变加速度），所以方括号在 \(t=1\) 必须等于 0。\(1-\cos0=0\) 对，\(1+\cos0=2\) 错。这种“物理检查”非常有用。

## Picture: a force that switches on | 24.6
- **Observe:** [24.5](#s3-c6) with \(y(0)=y'(0)=0\): nothing before \(t=1\), then oscillation about \(\frac1{\omega^2}\)

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="266" viewBox="0 0 360 266" role="img" aria-label="A spring at rest gets a constant force at t = 1. From then on it swings around the new rest position" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip20-step0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">6</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">8</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">10</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">12</text><path d="M46 182.3L348 182.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="186.3" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 143.6L348 143.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="147.6" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 104.9L348 104.9" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="108.9" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 66.2L348 66.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="70.2" fill="var(--muted)" font-size="12.5" text-anchor="end">1.5</text><path d="M46 27.5L348 27.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="31.5" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 182.3L348 182.3" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip20-step0)"><path d="M46 182.3L71.2 182.3L71.2 104.9L348 104.9" fill="none" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)"/><path d="M46 147.9L348 147.9" stroke="var(--kaki)" stroke-width="1.8" stroke-dasharray="2 5" stroke-linecap="round" fill="none"/><path d="M46 182.3L72.2 182.2L74.3 181.7L75.4 181.2L77.5 179.9L79.6 178.1L81.7 175.8L84.3 172.3L88.5 165.5L92.7 157.7L103.1 136.5L109.4 125.4L113.1 120.3L115.7 117.4L117.8 115.7L119.9 114.4L122.5 113.6L124.6 113.5L126.2 113.8L127.8 114.4L129.4 115.3L131.5 116.9L133.6 119L135.7 121.6L139.9 127.9L142.5 132.5L146.7 140.6L156.6 160.7L160.8 168.2L162.9 171.5L165.5 175.1L167.6 177.5L169.7 179.4L172.4 181.2L174.5 182L176.6 182.3L179.2 181.9L182.3 180.3L185.5 177.6L187.6 175.2L191.8 169.1L196 161.8L208.5 136.6L212.7 128.9L214.8 125.5L218.5 120.3L221.6 117L223.7 115.3L225.3 114.4L226.9 113.8L228.5 113.5L230 113.5L231.6 113.8L233.7 114.6L236.3 116.4L240 120.2L243.7 125.3L245.8 128.7L252.1 140.5L258.3 153.4L262.5 161.6L266.7 169L268.8 172.2L273 177.5L275.6 179.8L277.7 181.2L279.8 182L281.9 182.3L284.6 181.9L285.6 181.5L288.8 179.5L290.9 177.6L293.5 174.5L295.6 171.6L298.2 167.5L301.9 160.9L311.8 140.8L316.5 131.7L320.7 124.7L322.8 121.7L324.9 119.1L327 117L329.6 115L332.3 113.8L333.8 113.5L335.4 113.5L337.5 113.9L339.1 114.6L340.7 115.6L342.8 117.3L345.9 120.8L348 123.7" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><path d="M6 235H30" fill="none" style="stroke:var(--arrow)" stroke-width="2" stroke-dasharray="6 4"/><text x="37" y="239" fill="var(--ink)" font-size="13">force H(t − 1)</text><path d="M136 235H160" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="167" y="239" fill="var(--ink)" font-size="13">response y(t)</text><path d="M6 254H30" fill="none" stroke="var(--kaki)" stroke-width="1.8" stroke-dasharray="2 5" stroke-linecap="round"/><text x="37" y="258" fill="var(--ink)" font-size="13">new rest position 1/ω²</text></svg>
!cap A constant force that starts at \(t=1\), here with \(\omega=1.5\).

**So:** a step changes the acceleration only: \(y\) and \(y'\) stay continuous (smooth start at \(t=1\))

### 讲解: 绕着新的平衡位置振动
这是 [24.5](#s3-c6) 在 \(y(0)=y'(0)=0\) 时的图。长虚线是外力：\(t=1\) 时从 0 跳到 1。实线是位移。

三件事要看清楚：

1. \(t\lt1\) 什么都不发生（因子 \(H(t-1)\)）。
2. 之后质点围绕**新的平衡位置** \(\frac1{\omega^2}\)（点线）振动，在 0 和 \(\frac2{\omega^2}\) 之间。新平衡位置就是 \(\omega^2y=1\) 的解。
3. 曲线在 \(t=1\) 处是**光滑**地离开 0 的：外力是阶跃，改变的是加速度，位置和速度都连续。对比下面冲激的图，那里会出现折角。

弹簧越硬（\(\omega\) 越大），新平衡位置越低，振动越快。

## The delta function as an impulse | 24.7
- **Idea:** \(H\) is flat except for a jump of 1 at 0 ⇒ its derivative is a spike of area 1

\[H'(t)=\delta(t)\] \[\frac{d}{dt}H(t-t_0)=\delta(t-t_0)\]

- **Meaning:** \(\delta(t-t_0)\) = an **impulse**: a kick of total size 1, all at time \(t_0\); \(m\,\delta(t-t_0)\) is a kick of size \(m\)

!copy **Sifting with limits:** \(\int_a^b f(t)\,\delta(t-t_0)\,dt=f(t_0)\)

if \(a\lt t_0\lt b\); the integral is 0 if \(t_0\notin[a,b]\)

(sifting \(e^{-st}\) on \([0,\infty)\) ⇒)

!copy **Transform (t₀ > 0):** \(\mathcal L[\delta(t-t_0)]=e^{-st_0}\)

### 讲解: 跳跃的导数
\(H\) 在 0 处跳了 1，其他地方是平的，所以它的导数在 0 以外都是 0，在 0 处是一个无穷高、面积为 1 的尖峰，也就是 \(\delta\)。

物理上：\(H(t-T)\) 是从 \(T\) 开始一直作用的力；\(\delta(t-t_0)\) 是在 \(t_0\) 那一瞬间的“猛击”，总冲量是 1，比如锤子敲一下。

筛选性质加上积分上下限：尖峰在区间里，取值；不在，得 0。拉普拉斯变换就是 \(f=e^{-st}\) 在 \([0,\infty)\) 上筛选，得到 \(e^{-st_0}\)。又出现了 \(e^{-st_0}\)：冲击发生在 \(t_0\)，就带一个“延迟 \(t_0\)”的因子。

## Example 4: integrals with \(\delta\) | 24.8 ★
- **Method:** locate the spike, then check it is inside the range ([20.7](https://sleepycloud-06.github.io/Notes/courses/math-185/unit6-fourier-transform.html#s2-c8))

\[\int_0^\infty e^{-2t}\,\delta(t-3)\,dt=e^{-6}\] \[\int_0^\infty t\,\delta(t+1)\,dt=0\]

(because the second spike is at \(t=-1\), outside \([0,\infty)\))

### 讲解: 只看尖峰在不在里面
第一题：尖峰在 \(t=3\)，在 \([0,\infty)\) 里，代入得 \(e^{-6}\)。

第二题：\(\delta(t+1)\) 的尖峰在让 \(t+1=0\) 的地方，即 \(t=-1\)，不在积分区间里，答案是 0。不要看到 \(t+1\) 就代 \(t=1\)。

## Impulse responses | 24.9 · lecture notes
- **Question:** a system at rest gets one unit kick at \(t_0\). How does it move?

① spring at rest (\(y(0)=y'(0)=0\)), kicked at \(t_0\):

\[y''+\omega^2y=\delta(t-t_0)\] \[Y=\frac{e^{-st_0}}{s^2+\omega^2}\] \[y=\frac1\omega\sin\big(\omega(t-t_0)\big)\,H(t-t_0)\]

② damped, at rest:

\[y''+3y'+2y=\delta(t-t_0)\] \[\begin{aligned}Y&=\frac{e^{-st_0}}{(s+1)(s+2)}\\&=e^{-st_0}\Big(\frac1{s+1}-\frac1{s+2}\Big)\end{aligned}\] \[y=\big[e^{-(t-t_0)}-e^{-2(t-t_0)}\big]H(t-t_0)\]

**So:** at \(t_0\): position unchanged, **velocity jumps by 1**; afterwards free motion

### 讲解: 踢一下会怎样
系统一开始静止，在 \(t_0\) 时被踢一下，它怎么动？这个解叫**冲激响应** (impulse response)，下一讲的格林函数就是它。

①：\(\delta(t-t_0)\) 变换成 \(e^{-st_0}\)，初值都是 0，所以 \(Y=\frac{e^{-st_0}}{s^2+\omega^2}\)。\(\frac1{s^2+\omega^2}\) 是 \(\frac1\omega\sin\omega t\)，再时移 \(t_0\)。

②：先用遮盖法拆开，再逐项时移。

**冲击做了什么？**位置没变（\(\sin0=0\)），速度从 0 跳到 1：\(\frac{d}{dt}\frac1\omega\sin\omega(t-t_0)=\cos\omega(t-t_0)\)，在 \(t_0\) 处等于 1。单位冲量（质量为 1）就是速度改变 1。之后系统自由运动。

**注意：**讲义第 132–133 页的冲激响应没写 \(H(t-t_0)\)。没有它，公式会说“踢之前就在动”，所以要写上。

## Picture: the response to a kick | 24.10
- **Observe:** the response is one fixed curve, delayed to start at \(t_0\), and 0 before it

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="513" viewBox="0 0 360 513" role="img" aria-label="The response to a unit kick at t = 2: zero before, then a swing, without and with damping" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">no damping</text><g transform="translate(0 20)"><defs><clipPath id="clip22-kick0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">6</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">8</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">10</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">12</text><path d="M46 170.9L348 170.9" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="174.9" fill="var(--muted)" font-size="12.5" text-anchor="end">−0.5</text><path d="M46 139.1L348 139.1" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="143.1" fill="var(--muted)" font-size="12.5" text-anchor="end">−0.25</text><path d="M46 107.4L348 107.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="111.4" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 75.6L348 75.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="79.6" fill="var(--muted)" font-size="12.5" text-anchor="end">0.25</text><path d="M46 43.8L348 43.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="47.8" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 107.4L348 107.4" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip22-kick0)"><path d="M96.3 107.4L96.3 31.4" stroke-width="2.4" style="stroke:var(--arrow)" fill="none"/><path d="M91.3 32.4L96.3 23.4L101.3 32.4Z" style="fill:var(--arrow)"/><path d="M46 107.4L96.3 107.4L103.1 74.6L105.2 66L107.3 58.6L109.4 52.5L111.5 47.9L112.6 46.2L113.6 45L115.2 43.9L116.3 43.8L117.3 44.1L118.4 44.8L119.9 46.7L121 48.5L122 50.7L123.1 53.3L125.2 59.6L127.3 67.2L131.5 85.6L141.9 136.9L144 145.8L146.1 153.7L147.7 158.8L150.3 165.4L152.4 168.9L154 170.4L155.1 170.9L156.1 170.9L157.2 170.5L159.3 168.3L161.9 163.3L164 157.5L166.1 150.3L170.3 132.6L180.7 81.1L184.9 63.6L186.5 58.2L189.1 50.9L191.2 46.9L192.3 45.4L193.9 44.1L194.9 43.8L196 43.9L197.5 44.9L198.6 46.1L200.7 49.8L202.8 55L205.4 63.6L207 69.7L211.2 88.6L217.4 120L221.6 139.7L223.7 148.3L225.8 155.8L227.9 162L230 166.6L231.6 169L232.7 170.1L234.2 170.9L235.3 170.9L236.3 170.4L237.4 169.5L238.4 168.2L240 165.4L241.6 161.7L243.7 155.5L245.8 147.9L250 129.6L259.9 80.6L262.5 69.3L264.6 61.4L266.7 54.7L268.8 49.5L269.9 47.5L270.9 46L272.5 44.4L273.5 43.9L275.1 43.9L276.2 44.5L278.3 47L280.4 51.2L282.5 56.9L284.6 64L288.8 81.7L299.2 133.1L301.3 142.4L305 156.2L307.6 163.5L309.7 167.7L311.8 170.2L312.9 170.8L313.9 170.9L315 170.6L316.5 169.4L317.6 168L319.2 165.2L321.3 160L323.4 153.3L325.5 145.4L327.6 136.4L335.9 95.2L340.1 75.5L342.2 66.8L344.3 59.2L346.4 53L348 49.3" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><text x="180" y="259" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">with damping</text><g transform="translate(0 266)"><defs><clipPath id="clip23-kick1"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">6</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">8</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">10</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">12</text><path d="M46 172.2L348 172.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="176.2" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 127.7L348 127.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="131.7" fill="var(--muted)" font-size="12.5" text-anchor="end">0.1</text><path d="M46 83.2L348 83.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="87.2" fill="var(--muted)" font-size="12.5" text-anchor="end">0.2</text><path d="M46 38.7L348 38.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="42.7" fill="var(--muted)" font-size="12.5" text-anchor="end">0.3</text><path d="M46 172.2L348 172.2" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip23-kick1)"><path d="M96.3 172.2L96.3 33.3" stroke-width="2.4" style="stroke:var(--arrow)" fill="none"/><path d="M91.3 34.3L96.3 25.3L101.3 34.3Z" style="fill:var(--arrow)"/><path d="M46 172.2L96.3 172.2L98.4 139.5L100 120L103.1 91.7L105.2 79.1L107.3 70.4L108.9 66L110 63.9L111.5 61.9L113.1 61L114.7 61.1L116.3 61.9L118.4 64L121 67.8L125.2 75.7L137.2 101.8L144 115.4L150.3 126.2L152.4 129.5L156.6 135.4L162.9 142.9L165.5 145.6L169.2 149L173.4 152.4L177.6 155.3L182.8 158.4L186.5 160.2L191.2 162.2L197.5 164.4L205.9 166.6L218.5 168.8L234.2 170.4L246.3 171.1L269.9 171.8L297.7 172.1L348 172.2" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><path d="M6 501H30" fill="none" style="stroke:var(--arrow)" stroke-width="2.4"/><text x="37" y="505" fill="var(--ink)" font-size="13">unit kick δ(<tspan font-style="italic">t</tspan> − 2)</text><path d="M156 501H180" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="187" y="505" fill="var(--ink)" font-size="13">response</text></svg>
!cap The response is 0 before the kick and starts with a corner. Above: \(y''+4y\). Below: \(y''+3y'+2y\).

**So:** a corner at \(t_0\) (slope 0 → 1) = the velocity jump; compare the smooth start in [24.6](#s3-c7)

### 讲解: 踢之前什么都不发生
箭头是冲击的时刻，图里 \(t_0=2\)。曲线是冲激响应。

如果改变 \(t_0\)，曲线的形状不随 \(t_0\) 改变，只是整体平移，而且 \(t_0\) 之前恒为 0，这就是因子 \(H(t-t_0)\)。

再看 \(t_0\) 处的**折角**：斜率从 0 突然变成 1，这是“速度跳 1”的样子。和 [24.6](#s3-c7) 的阶跃响应对比，那里是光滑的。

两个系统：无阻尼的 \(y''+4y\) 一直振动，\(\frac12\sin2(t-t_0)\)；有阻尼的 \(y''+3y'+2y\) 冲上去再慢慢回到 0。

## Example 5: a first-order kick | 24.11 ★★
- **Given:** \(y'+2y=\delta(t-1)\), \(y(0)=0\)
- **Transform:** \((s+2)Y=e^{-s}\)
- **Solve:** \(\displaystyle Y=\frac{e^{-s}}{s+2}\)
- **Invert:** \(\frac1{s+2}\to e^{-2t}\), shift by 1:

\[y=e^{-2(t-1)}\,H(t-1)\]

**So:** first order: \(y\) itself jumps by 1

### 讲解: 一阶方程的解自己会跳
一阶方程的冲激：\(\frac1{s+2}\) 是 \(e^{-2t}\)，时移 1。

注意和二阶的区别：二阶方程里冲击让**速度**跳 1；一阶方程里方程本身就是 \(y'=\cdots\)，冲击让 \(y\) **本身**跳 1。这里 \(y\) 在 \(t=1\) 从 0 跳到 1，然后指数衰减。用这个可以快速检查答案。

## Example 6: a kick that stops the motion | 24.12 ★★★
- **Given:** \(y''+y=\delta(t-\pi)\), \(y(0)=0\), \(y'(0)=1\)
- **Transform:** \(s^2Y-1+Y=e^{-\pi s}\)
- **Solve:** \[Y=\frac1{s^2+1}+\frac{e^{-\pi s}}{s^2+1}\]
- **Invert:** \(y=\sin t+\sin(t-\pi)\,H(t-\pi)\); use \(\sin(t-\pi)=-\sin t\):

\[y=\begin{cases}\sin t&t\lt\pi\\0&t\gt\pi\end{cases}\]

- **Why:** at \(t=\pi\): \(y=0\), \(y'=\cos\pi=-1\); the kick adds \(+1\) ⇒ \(y'=0\) ⇒ rest forever

### 讲解: 踢得正好就停下来
这道题的初值不是 0，所以 \(Y\) 有两部分：初速度 1 带来的 \(\frac1{s^2+1}\)，和冲击带来的 \(\frac{e^{-\pi s}}{s^2+1}\)。

化简以后答案很戏剧：\(t\gt\pi\) 时 \(y\) 恒为 0，质点停住了！物理解释：\(t=\pi\) 时质点正好经过 0，速度是 \(\cos\pi=-1\)；冲击给速度加 1，速度变成 0。位置 0、速度 0，以后就一直静止。

这种题答案一定要写成分段形式，阅卷时一眼就能看懂。

## Example 7: a step into a damped system | 24.13 ★★★
- **Given:** \(y''+3y'+2y=H(t-1)\), \(y(0)=y'(0)=0\)
- **Solve:** \(\displaystyle Y=\frac{e^{-s}}{s(s+1)(s+2)}\)
- **Split:** cover-up three times: \(\frac1{s(s+1)(s+2)}=\frac{1/2}{s}-\frac1{s+1}+\frac{1/2}{s+2}\) ⇒ \(\frac12-e^{-t}+\frac12e^{-2t}\)
- **Invert:** shift by 1:

\[\begin{aligned}y=\Big[&\frac12-e^{-(t-1)}\\&+\frac12e^{-2(t-1)}\Big]H(t-1)\end{aligned}\]

**Check:** \(t=1\): bracket \(=0\) and its slope \(=0\) (a step: \(y\), \(y'\) continuous); \(t\to\infty\): \(y\to\frac12\), where \(2y=1\)

### 讲解: 三次遮盖法
三个不同的一次因子，遮盖法三次：遮 \(s\) 代 0 得 \(\frac1{1\cdot2}\)；遮 \(s+1\) 代 \(-1\) 得 \(\frac1{(-1)(1)}=-1\)；遮 \(s+2\) 代 \(-2\) 得 \(\frac1{(-2)(-1)}=\frac12\)。

然后整体时移 1。检查三件事：\(t=1\) 时方括号是 \(\frac12-1+\frac12=0\)（位置连续）；导数在 \(t=1\) 也是 0（速度连续，因为是阶跃不是冲击）；\(t\to\infty\) 趋于新平衡位置 \(\frac12\)。

[练习 4.5](#s4-c16) 会用格林函数再算一次同类的题，你会看到两种方法结果一致。

## Functions as sums of impulses | 24.14
\[f(t)=\int_{-\infty}^{\infty}f(s)\,\delta(t-s)\,ds\]

(sifting in \(s\): the spike is at \(s=t\))

- **Read:** \(f\) = impulses at every time \(s\), of strength \(f(s)\)

**So:** response to one impulse + linearity ⇒ response to any \(f\) ([25.3](#s4-c4))

### 讲解: 任何函数都是冲击的和
这是作业里的一个恒等式，用筛选性质马上能验证：对 \(s\) 积分，尖峰在 \(s=t\)，取出 \(f(t)\)。

它的意义比计算更重要：任何函数都可以看成一连串冲击的叠加，\(s\) 时刻的冲击强度是 \(f(s)\)。方程是线性的，所以只要知道系统对**一个**冲击的反应，就能把所有冲击的反应加起来，得到对任意外力的反应。这就是下一讲格林函数的出发点。

## [copy] In your notebook | 24.15 · the lecture in short
### The main points
- \(H(t-T)\to\frac{e^{-sT}}s\), \(\delta(t-t_0)\to e^{-st_0}\)
- \(f(t-T)H(t-T)\) \(\leftrightarrow\ e^{-sT}F(s)\)
- \(H'=\delta\); sifting gives 0 if the spike is outside

| force | what jumps at that time |
|---|---|
| step, 2nd order | \(y''\) only |
| impulse, 2nd order | \(y'\) by 1 |
| impulse, 1st order | \(y\) by 1 |

### Careful
always write \(H(t-T)\) · \(\mathcal L[tH(t-3)]\ne\frac{e^{-3s}}{s^2}\) · nonzero initial values add their own terms · answer piecewise.

## Before you go on | what you should be able to do
- 双向使用时移规则，并且永远带上 \(H(t-T)\)。
- 计算 \(\int_a^bf(t)\delta(t-t_0)dt\)，求 \(\mathcal L[\delta(t-t_0)]\)。
- 解阶跃或冲激驱动的方程，并写成分段答案。
- 解释为什么单位冲激让速度（一阶时是 \(y\)）跳 1。

## [practice] Check yourself | try first, then open the answer
? Find \(\mathcal L[H(t-2)]\), \(\mathcal L[\delta(t-5)]\), \(\mathcal L[(t-4)^2H(t-4)]\) and \(\mathcal L[t\,H(t-1)]\). | ★
:
\[\mathcal L[H(t-2)]=\frac{e^{-2s}}s\] \[\mathcal L[\delta(t-5)]=e^{-5s}\] \[\mathcal L[(t-4)^2H(t-4)]=\frac{2e^{-4s}}{s^3}\] \[\mathcal L[t\,H(t-1)]=e^{-s}\Big(\frac1{s^2}+\frac1s\Big)\]

**思路** 最后一个是陷阱：先写 \(t=(t-1)+1\)。

? Invert \(\frac{e^{-\pi s}}{s^2+1}\) and \(\frac{e^{-2s}}{s(s+1)}\). | ★★
: \(\frac1{s^2+1}\to\sin t\), so the first is

\[\begin{aligned}&\sin(t-\pi)H(t-\pi)\\&\quad=-\sin t\;H(t-\pi)\end{aligned}\]

\(\frac1{s(s+1)}=\frac1s-\frac1{s+1}\to1-e^{-t}\), so the second is

\[\big(1-e^{-(t-2)}\big)H(t-2)\]

**思路** 先不管 \(e^{-sT}\)，求其余部分的反变换，再平移并乘 \(H\)。

? \(y'+3y=2\,\delta(t-2)\), \(y(0)=1\). | ★★
:
\[sY-1+3Y=2e^{-2s}\] \[Y=\frac1{s+3}+\frac{2e^{-2s}}{s+3}\] \[y=e^{-3t}+2e^{-3(t-2)}H(t-2)\]

At \(t=2\), \(y\) jumps up by 2, the strength of the kick.

**思路** 初值不为 0，所以有两部分：齐次的衰减，加上 \(t=2\) 时的冲击（强度 2）。

? \(y'+y=H(t-1)\), \(y(0)=0\). | ★★
:
\[(s+1)Y=\frac{e^{-s}}s\] \[Y=\frac{e^{-s}}{s(s+1)}\] \[y=\big(1-e^{-(t-1)}\big)H(t-1)\]

\(y\) stays continuous (a step force cannot make \(y\) jump) and rises towards 1.

**思路** \(Y=\frac{e^{-s}}{s(s+1)}\)，和练习 3.2 第二个一样的部分分式。

? \(y''+4y=\delta(t-\frac\pi2)\), \(y(0)=1\), \(y'(0)=0\). Write the answer piecewise. | ★★★
:
\[s^2Y-s+4Y=e^{-\pi s/2}\] \[Y=\frac{s}{s^2+4}+\frac{e^{-\pi s/2}}{s^2+4}\] \[y=\cos2t+\tfrac12\sin\big(2t-\pi\big)H\big(t-\tfrac\pi2\big)\] \[y=\begin{cases}\cos2t&t\lt\frac\pi2\\\cos2t-\frac12\sin2t&t\gt\frac\pi2\end{cases}\]

**Check:** at \(t=\frac\pi2\) the slope jumps from \(-2\sin\pi=0\) to \(0+1=1\).

**思路** 齐次部分来自初值，冲击部分来自 \(\frac{e^{-\pi s/2}}{s^2+4}\)。最后用 \(\sin(2t-\pi)=-\sin2t\) 化简。

? \(y''+4y=H(t-1)\), \(y(0)=y'(0)=0\). | ★★★
:
\[\begin{aligned}Y&=\frac{e^{-s}}{s(s^2+4)}\\&=\frac{e^{-s}}4\Big(\frac1s-\frac{s}{s^2+4}\Big)\end{aligned}\] \[y=\tfrac14\big[1-\cos2(t-1)\big]H(t-1)\]

**思路** 就是 L24 热身题 \(\omega=2\) 的情形。部分分式 \(\frac{1}{s(s^2+4)}=\frac14\big(\frac1s-\frac{s}{s^2+4}\big)\)。

? \(y'+y=f\) with \(f=1\) for \(1\lt t\lt2\) and \(f=0\) otherwise; \(y(0)=0\). | ★★★
:
\[Y=\frac{e^{-s}-e^{-2s}}{s(s+1)}\] \[\begin{aligned}y={}&\big(1-e^{-(t-1)}\big)H(t-1)\\&-\big(1-e^{-(t-2)}\big)H(t-2)\end{aligned}\] \[y=\begin{cases}0&t\lt1\\1-e^{-(t-1)}&1\lt t\lt2\\e^{-(t-2)}-e^{-(t-1)}&t\gt2\end{cases}\]

It rises while the force is on and decays after it switches off.

**思路** “开了又关”的外力写成 \(H(t-1)-H(t-2)\)。每一项都用练习 3.4 的结果，最后分三段写。
