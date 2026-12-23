# Heat and waves on the whole line | Lecture 21 · 整条直线上的 PDE

## The plan of this lecture | 21.0
- **Question:** How do we solve the wave and heat equations on the whole line?

1. one more pair: the Gaussian (needed for heat); \(\delta\) as its limit
2. the method: transform in \(x\) ⇒ ODE in \(t\) ⇒ invert; wave equation ⇒ d'Alembert
3. add an initial velocity (uses the box and convolution)
4. examples, including the full method
5. same method on the heat equation ⇒ the heat kernel

### 讲解: 这一讲的思路
这一讲把前两讲的工具用到 PDE 上。先补一个变换对：高斯函数。热方程的解里会出现高斯，所以要先准备好它；顺便看到 δ 是高斯的极限。

然后是本讲的核心方法：只对 \(x\) 做变换，PDE 变成关于 \(t\) 的 ODE，解完再变回来。先用在波动方程上得到达朗贝尔公式，加上初速度以后用到盒子和卷积；再用同样的方法解热方程，得到热核。

## The Gaussian, via an ODE | 21.1
- **Goal:** \(\widehat{e^{-ax^2}}\); the direct integral is hard
- **Plan:** find an ODE for \(f\), then transform the ODE ([20.2](#s2-c3), [20.3](#s2-c4))

① \(f=e^{-ax^2}\) ⇒ \(f'=-2ax\,f\)

② transform: Rule 1 on the left, Rule 2 on the right

\[is\,\hat f=-2a\cdot i\,\frac{d\hat f}{ds}\]

③ cancel \(i\): a first-order ODE in \(s\); separate variables

\[\frac{d\hat f}{ds}=-\frac{s}{2a}\,\hat f\;\Longrightarrow\;\hat f=C\,e^{-s^2/4a}\]

④ \(C=\hat f(0)=\int e^{-ax^2}dx=\sqrt{\pi/a}\) (see [T12](#s1-c6))

!copy **Pair (memorize):** \[e^{-ax^2}\ \longrightarrow\ \sqrt{\frac\pi a}\;e^{-s^2/4a}\]

**So:** a Gaussian's transform is a Gaussian; large \(a\) (narrow \(f\)) ⇒ wide transform

### 讲解: 用方程代替积分
高斯函数直接积分算不出来（要配方再做复数平移，超出课程范围）。讲义用了一个聪明的办法：先找 \(f\) 满足的微分方程，再对方程做变换。

\(f'=-2axf\) 左边是导数，用规则 1 变成 \(is\hat f\)；右边是 \(x\) 乘 \(f\)，用规则 2 变成 \(-2a\cdot i\hat f'\)。两边约掉 \(i\)，得到 \(\hat f\) 满足的一阶 ODE，分离变量就解出 \(Ce^{-s^2/4a}\)。

常数 \(C\) 用 \(s=0\) 定：\(\hat f(0)\) 就是 \(f\) 的积分，也就是预备工具 [T12](#s1-c6) 的高斯积分。

结论要背：高斯的变换还是高斯。而且又一次看到“宽 ↔ 窄”：\(a\) 大，\(f\) 窄，变换里的 \(e^{-s^2/4a}\) 就宽。这和 [19.10](#s1-c14) 的规律一致。

## Example 1: the Gaussian family | 21.2 ★★
- **Start:** \(a=1\): \(\widehat{e^{-x^2}}=\sqrt\pi\,e^{-s^2/4}\)

① shift by 2 (see [20.8](#s2-c9))

\[\widehat{e^{-(x-2)^2}}=\sqrt\pi\,e^{-2is}e^{-s^2/4}\]

② Rule 2 (see [20.3](#s2-c4))

\[\begin{aligned}\widehat{x\,e^{-x^2}}&=i\frac{d}{ds}\big(\sqrt\pi e^{-s^2/4}\big)\\&=-\frac{i\sqrt\pi\,s}{2}\,e^{-s^2/4}\end{aligned}\]

③ ★★★ Rule 2 twice (because \(i^2=-1\))

\[\begin{aligned}\widehat{x^2e^{-x^2}}&=-\frac{d^2}{ds^2}\big(\sqrt\pi e^{-s^2/4}\big)\\&=\sqrt\pi\Big(\frac12-\frac{s^2}4\Big)e^{-s^2/4}\end{aligned}\]

**Check:** ③ at \(s=0\): \(\frac{\sqrt\pi}2=\int x^2e^{-x^2}dx\)

### 讲解: 一个变换对变出一族
有了高斯变换对，再配合上一讲的性质，可以得到一整族变换。

①：\(x-2\) 是右移 2，乘 \(e^{-2is}\)。

②：\(x\) 乘高斯，对 \(\sqrt\pi e^{-s^2/4}\) 求导得 \(-\frac s2\sqrt\pi e^{-s^2/4}\)，再乘 \(i\)。

③：\(x^2\) 就是规则 2 用两次，前面的系数是 \(i^2=-1\)。二阶导数用乘积法则：\(\frac{d^2}{ds^2}e^{-s^2/4}=\big(-\frac12+\frac{s^2}4\big)e^{-s^2/4}\)，乘 \(-1\) 得到上面的结果。检查：\(s=0\) 时应等于 \(\int x^2e^{-x^2}dx=\frac{\sqrt\pi}2\)，对上了。

## \(\delta\) as a limit of Gaussians | 21.3
- **Claim:** \(\hat 1=2\pi\delta\) ([20.5](#s2-c6)) is a limit of [21.1](#s3-c2)

① as \(a\to0^+\): \(e^{-ax^2}\to1\) (flatter and flatter)

② its transform \(\sqrt{\pi/a}\,e^{-s^2/4a}\): taller and narrower at \(s=0\)

③ area always \(2\pi\) ([T12](#s1-c6) with \(\frac1{4a}\) in place of \(a\))

\[\hat 1=\lim_{a\to0^+}\sqrt{\frac\pi a}\,e^{-s^2/4a}=2\pi\,\delta(s)\]

### 讲解: 越窄的高斯越像 δ
这一步给 L20 那个“起名字”的定义 \(\hat 1=2\pi\delta\) 一个直观的解释。

让高斯越来越平，它趋于常数 1；同时它的变换越来越高、越来越窄，但面积不变（用 [T12](#s1-c6) 的高斯积分，这里 \(\frac1{4a}\) 代替 \(a\)）：

\[\int\sqrt{\tfrac\pi a}\,e^{-s^2/4a}ds=\sqrt{\tfrac\pi a}\cdot\sqrt{4\pi a}=2\pi\]

一个面积固定、宽度趋于 0 的尖峰，就是 δ 函数的样子。所以常数 1 的变换是 \(2\pi\delta(s)\)。

反过来理解 δ：0 以外处处为 0，在 0 处是无穷高的尖峰，总面积是 1。

## Wave equation on \(\mathbb R\) | 21.4
- **Given:** \(u_{tt}=v^2u_{xx}\) on \(-\infty\lt x\lt\infty\); \(u(x,0)=f(x)\), \(u_t(x,0)=0\)
- **Plan:** transform in \(x\) only (because \(x\) runs over \(\mathbb R\); \(t\ge0\) carries the initial data)

1. transform in \(x\), frequency \(y\): \(\hat u(y,t)=\int u\,e^{-iyx}dx\)
2. \(\widehat{u_{tt}}=\hat u_{tt}\), \(\widehat{u_{xx}}=(iy)^2\hat u\) (Rule 1) ⇒ \(\hat u_{tt}=-v^2y^2\hat u\), an ODE in \(t\) with \(y\) constant
3. solve: \(\hat u=c_1e^{ivyt}+c_2e^{-ivyt}\)
4. initial data: \(\hat u(y,0)=\hat f\), \(\hat u_t(y,0)=0\) ⇒ \(c_1=c_2=\frac12\hat f\)
5. invert: \(e^{\pm ivyt}\hat f\) is a shifted \(f\) (see [20.8](#s2-c9))

!copy **d'Alembert:** \(u=\tfrac12f(x+vt)+\tfrac12f(x-vt)\)

**So:** two half-height copies of \(f\): one moving left, one moving right, speed \(v\)

### 讲解: 只对 x 做变换
**为什么只对 \(x\) 做变换？**傅里叶变换要求变量取遍 \((-\infty,\infty)\)，\(x\) 正好是；\(t\) 只从 0 开始，而且要用 \(t=0\) 的初始条件，所以 \(t\) 不动。为了不和 \(s\) 混，讲义把这里的频率记作 \(y\)。

第 2 步：对 \(t\) 的导数和对 \(x\) 的积分无关，直接穿过去；对 \(x\) 的每次求导变成一个 \(iy\)。于是 PDE 变成关于 \(t\) 的 ODE，\(y\) 在里面只是个常数。这是常系数二阶 ODE，特征根 \(\pm ivy\)。

第 4 步：初始条件也要变换。初速度为 0 推出 \(c_1=c_2\)，再由 \(c_1+c_2=\hat f\) 得各为一半。

第 5 步：\(e^{ivyt}\hat f(y)\) 是什么的变换？平移性质：\(e^{-icy}\hat f\) 对应 \(f(x-c)\)，取 \(c=-vt\) 就是 \(f(x+vt)\)。所以答案是两个半高的波。

**和 L17 对比：**有限长的弦，答案是 \(\sin nx\) 的级数；无限长的弦，所有频率都允许，答案是积分，算出来就是达朗贝尔公式。

## Picture: two waves moving apart | 21.5
- **Observe:** \(v=1\), released from rest: the start shape splits in two

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="532" viewBox="0 0 360 532" role="img" aria-label="A bump splits in two halves, one moves left and one moves right with speed 1" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">t = 0.9</text><g transform="translate(0 20)"><defs><clipPath id="clip18-dal0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−10</text><path d="M121.5 12L121.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="121.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−5</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M272.5 12L272.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="272.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">5</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">10</text><path d="M46 169.5L348 169.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="173.5" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 32.5L348 32.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="36.5" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 169.5L348 169.5M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip18-dal0)"><path d="M46 169.5L156.7 169.4L160.6 169.1L163.2 168.6L165.6 167.7L167.9 166.2L169.4 164.7L170.6 163.1L172.4 159.9L173.6 157.1L175.9 150.2L177.7 142.9L179.5 133.8L182.1 118.1L189.4 62.8L191.7 48.3L193.2 40.8L194.4 36.4L195.6 33.6L196.2 32.9L197 32.5L197.8 32.9L198.4 33.6L199.6 36.4L200.8 40.8L202.3 48.3L204.6 62.8L211.9 118.1L214.5 133.8L216.3 142.9L218.1 150.2L220.4 157.1L221.6 159.9L223.4 163.1L224.6 164.7L226.1 166.2L228.4 167.7L230.8 168.6L233.4 169.1L237.3 169.4L348 169.5" fill="none" stroke="var(--muted)" stroke-width="1.5" opacity="0.45"/><path d="M46 169.5L145.1 169.4L151.1 168.8L154.6 167.7L157 166.3L159.9 163.5L162.6 159.3L164.4 155.5L167 148.6L168.5 143.8L174.3 121.7L178.1 108.9L179.6 105.1L180.5 103.4L181.7 101.8L183.1 101L184.5 101.3L185.7 102.5L187.2 105.1L188.7 108.9L191 116.1L198.2 143.3L200.6 150.8L202.7 156.2L204.2 159.3L206.8 163.3L208.6 165.3L209.8 166.3L212.7 167.9L215.7 168.8L218.6 169.2L228 169.5L348 169.5" fill="none" stroke="var(--kaki)" stroke-width="2.3" stroke-linejoin="round"/><path d="M46 169.5L166 169.5L175.4 169.2L178.3 168.8L181.3 167.9L184.2 166.3L185.4 165.3L187.2 163.3L189.8 159.3L191.3 156.2L193.4 150.8L195.8 143.3L203 116.1L205.3 108.9L206.8 105.1L207.7 103.4L208.9 101.8L209.5 101.3L210.3 101L211.5 101.2L212.9 102.5L214.4 105.1L215.9 108.9L217.4 113.5L220 122.8L225.5 143.8L227 148.6L229.9 156.2L232.3 160.9L234.1 163.5L237 166.3L239.4 167.7L242.9 168.8L248.9 169.4L348 169.5" fill="none" stroke="var(--plum)" stroke-width="2.3" stroke-dasharray="8 5"/><path d="M46 169.5L145.1 169.4L151.1 168.8L153.4 168.2L155.8 167.1L158.2 165.3L160.5 162.7L162.6 159.3L164.4 155.5L167 148.6L168.2 144.8L170.6 136.2L175.7 116.3L178.4 107.3L180.2 102.7L181.7 100L183.1 98.5L184.3 97.9L186 98.1L187.5 99.2L193.8 107L195.5 108.2L197 108.6L198.1 108.4L200.2 107L201.4 105.7L205.9 99.8L208 98.1L208.6 97.9L210.3 98.1L212.3 100L214.4 104.1L216.2 109.1L218.3 116.3L224.9 141.7L227 148.6L229.6 155.5L231.4 159.3L234.1 163.5L237 166.3L239.4 167.7L242.9 168.8L248.9 169.4L348 169.5" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">u</text></g><text x="180" y="259" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">t = 3</text><g transform="translate(0 266)"><defs><clipPath id="clip18-dal1"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−10</text><path d="M121.5 12L121.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="121.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−5</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M272.5 12L272.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="272.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">5</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">10</text><path d="M46 169.5L348 169.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="173.5" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 32.5L348 32.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="36.5" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 169.5L348 169.5M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip18-dal1)"><path d="M46 169.5L156.7 169.4L160.6 169.1L163.2 168.6L165.6 167.7L167.9 166.2L169.4 164.7L170.6 163.1L172.4 159.9L173.6 157.1L175.9 150.2L177.7 142.9L179.5 133.8L182.1 118.1L189.4 62.8L191.7 48.3L193.2 40.8L194.4 36.4L195.6 33.6L196.2 32.9L197 32.5L197.8 32.9L198.4 33.6L199.6 36.4L200.8 40.8L202.3 48.3L204.6 62.8L211.9 118.1L214.5 133.8L216.3 142.9L218.1 150.2L220.4 157.1L221.6 159.9L223.4 163.1L224.6 164.7L226.1 166.2L228.4 167.7L230.8 168.6L233.4 169.1L237.3 169.4L348 169.5" fill="none" stroke="var(--muted)" stroke-width="1.5" opacity="0.45"/><path d="M46 169.5L113.3 169.4L119.4 168.8L121.7 168.2L124.1 167.1L126.5 165.3L128.9 162.5L130.9 159.3L132.7 155.5L134.5 150.8L136.8 143.8L143.8 117.2L146.4 108.9L147.9 105.1L148.8 103.4L150 101.8L150.6 101.3L151.4 101L152.8 101.3L154 102.5L155.5 105.1L157 108.9L159.3 116.1L166.6 143.8L169.5 152.5L171 156.2L173.4 160.9L176.3 164.7L179.3 167.1L181.7 168.2L184 168.8L186.9 169.2L196.2 169.5L348 169.5" fill="none" stroke="var(--kaki)" stroke-width="2.3" stroke-linejoin="round"/><path d="M46 169.5L197.8 169.5L207.1 169.2L210 168.8L212.3 168.2L214.7 167.1L217.7 164.7L220.6 160.9L223 156.2L224.5 152.5L227.4 143.8L234.4 117.2L237 108.9L238.5 105.1L239.4 103.4L240.6 101.8L241.2 101.3L242 101L243.4 101.3L244.6 102.5L246.1 105.1L247.6 108.9L249.9 116.1L257.2 143.8L259.5 150.8L261.3 155.5L263.1 159.3L265.1 162.5L267.5 165.3L269.9 167.1L272.3 168.2L274.6 168.8L280.7 169.4L348 169.5" fill="none" stroke="var(--plum)" stroke-width="2.3" stroke-dasharray="8 5"/><path d="M46 169.5L113.3 169.4L119.4 168.8L121.7 168.2L124.1 167.1L126.5 165.3L128.9 162.5L130.9 159.3L132.7 155.5L134.5 150.8L136.8 143.8L143.8 117.2L146.4 108.9L147.9 105.1L148.8 103.4L150 101.8L150.6 101.3L151.4 101L152.8 101.3L154 102.5L155.5 105.1L157 108.9L159.3 116.1L166.6 143.8L169.5 152.5L171 156.2L173.4 160.9L176.3 164.7L179.3 167.1L181.7 168.2L185.2 169L190.1 169.4L203.9 169.4L207.1 169.2L210.9 168.6L213.5 167.7L215.9 166.3L217.7 164.7L220 161.8L221.5 159.3L223.3 155.5L225.1 150.8L228.6 139.6L234.4 117.2L237.9 106.5L239.4 103.4L240.3 102.1L241.4 101.2L242.6 101L243.4 101.3L244 101.8L245.2 103.4L246.1 105.1L247.6 108.9L249.9 116.1L257.2 143.8L259.5 150.8L261.3 155.5L263.1 159.3L265.1 162.5L267.5 165.3L269.9 167.1L272.3 168.2L274.6 168.8L280.7 169.4L348 169.5" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">u</text></g><path d="M6 501H30" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity=".7"/><text x="37" y="505" fill="var(--ink)" font-size="13">start f(x)</text><path d="M136 501H160" fill="none" stroke="var(--kaki)" stroke-width="2.3"/><text x="167" y="505" fill="var(--ink)" font-size="13">½ f(x + t), moving left</text><path d="M6 520H30" fill="none" stroke="var(--plum)" stroke-width="2.3" stroke-dasharray="8 5"/><text x="37" y="524" fill="var(--ink)" font-size="13">½ f(x − t), moving right</text><path d="M186 520H210" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="217" y="524" fill="var(--ink)" font-size="13">u, their sum</text></svg>
!cap The start shape splits into two halves. One moves left, one moves right, both with speed 1.

**So:** shapes travel unchanged; no ends ⇒ no reflection

### 讲解: 一分为二，各走一边
初始形状（灰色）一分为二：一半向左走，另一半（虚线）向右走，速度都是 \(v=1\)，形状不变。最粗的线是两者之和，就是弦真正的样子。

时间很小时两半重叠，和还是一个峰；时间大了就分成两个独立的、高度一半的波。

无限长的弦没有端点，不会反射，所以两个波一去不回。这和有限长的弦很不一样：那里波碰到端点会反射回来，运动是周期的（L17）。

## With initial velocity \(u_t(x,0)=g(x)\) | 21.6
① step 4 of [21.4](#s3-c5) changes: \(\hat u=A\cos vyt+B\sin vyt\), with \(A=\hat f\), \(B\,vy=\hat g\)

\[\hat u=\hat f(y)\cos(vyt)+\hat g(y)\,\frac{\sin(vyt)}{vy}\]

② first term: as in [21.4](#s3-c5) ⇒ \(\frac12[f(x+vt)+f(x-vt)]\)

③ second term: \(\frac{\sin(vyt)}{vy}\) = transform of a box of height \(\frac1{2v}\) on \(|x|\le vt\) ([19.5](#s1-c9), \(T=vt\)); a product ⇒ convolution with that box (see [20.8](#s2-c9))

!copy **d'Alembert, full:** \[\begin{aligned}u(x,t)={}&\frac{f(x+vt)+f(x-vt)}2\\&+\frac1{2v}\int_{x-vt}^{x+vt}g(z)\,dz\end{aligned}\]

**Check:** \(t=0\) gives \(f\); \(u_t(x,0)=\frac1{2v}\big(vg+vg\big)=g\)

### 讲解: 初速度变成一个积分
有初速度时，第 4 步的初始条件变成 \(\hat u_t(y,0)=\hat g(y)\)。把通解写成 \(A\cos vyt+B\sin vyt\) 更方便：\(A=\hat f\)，\(B\cdot vy=\hat g\)。

第一项和刚才一样，给出两个半高的波。第二项 \(\hat g\cdot\frac{\sin vyt}{vy}\) 怎么反变换？认出 \(\frac{\sin vyt}{vy}\)：它是 [19.5](#s1-c9) 盒子变换 \(\frac{2\sin sT}{s}\) 取 \(T=vt\) 再乘 \(\frac1{2v}\)。两个变换相乘，对应原函数的卷积；\(g\) 和一个盒子卷积，就是把 \(g\) 在盒子范围内积分，即 \(\frac1{2v}\int_{x-vt}^{x+vt}g\)。

最后一行的检查值得写上：\(t=0\) 时积分区间长度为 0；对 \(t\) 求导用微积分基本定理，上下限各贡献 \(vg(x)\)。

## Examples 2 and 3: from a shape, from a push | 21.7 ★★
① \(u_{tt}=9u_{xx}\), \(u(x,0)=e^{-x^2}\), \(u_t=0\) (plan: read off \(v=3\), use [21.4](#s3-c5))

\[u=\tfrac12e^{-(x-3t)^2}+\tfrac12e^{-(x+3t)^2}\]

at \(t=2\): two bumps of height \(\frac12\) at \(x=\pm6\)

② \(u_{tt}=u_{xx}\), \(u(x,0)=0\), \(u_t(x,0)=2xe^{-x^2}\) (plan: only the integral term of [21.6](#s3-c7), \(v=1\))

\[\begin{aligned}u&=\frac12\int_{x-t}^{x+t}2z\,e^{-z^2}\,dz\\&=\frac12\Big[e^{-(x-t)^2}-e^{-(x+t)^2}\Big]\end{aligned}\]

(because \(-e^{-z^2}\) is an antiderivative of \(2ze^{-z^2}\))

### 讲解: 先读出 v
①：直接套公式。第一件事是读出 \(v\)：方程是 \(u_{tt}=9u_{xx}\)，所以 \(v^2=9\)，\(v=3\)，不是 9。然后把 \(f\) 里的 \(x\) 换成 \(x\mp3t\)。

②：只有初速度，只用积分那一项，\(v=1\)，系数 \(\frac1{2v}=\frac12\)。积分时注意 \(2ze^{-z^2}\) 的原函数是 \(-e^{-z^2}\)，代上下限：\(-e^{-(x+t)^2}+e^{-(x-t)^2}\)。

结果的形状：一个正的波向右走，一个负的波向左走，正好是初速度 \(2xe^{-x^2}\)（右边向上推、左边向下推）造成的。

## Example 4: the full method | 21.8 ★★★
- **Given:** \(u_{tt}=4u_{xx}\), \(u(x,0)=e^{-x^2}\), \(u_t(x,0)=0\); use the Fourier transform in \(x\)

1. transform: \(\hat u_{tt}=4(iy)^2\hat u=-4y^2\hat u\)
2. solve: \(\hat u=A(y)\cos2yt\) \(+\,B(y)\sin2yt\)
3. initial data: \(\hat u(y,0)=\sqrt\pi\,e^{-y^2/4}=A\) (see [21.1](#s3-c2)); \(\hat u_t(y,0)=2yB=0\) ⇒ \(B=0\)
4. rewrite: \(\hat u=\sqrt\pi\,e^{-y^2/4}\) \(\cdot\,\frac12\big(e^{2iyt}+e^{-2iyt}\big)\)
5. invert by the shift rule: \(e^{\pm2iyt}\hat f\) ↔ \(f(x\pm2t)\)

\[u=\tfrac12e^{-(x+2t)^2}+\tfrac12e^{-(x-2t)^2}\]

**Check:** \(t=0\): \(\frac12e^{-x^2}+\frac12e^{-x^2}=e^{-x^2}\)

### 讲解: 五步都要写出来
如果题目说“用傅里叶变换解”，就不能只写达朗贝尔公式的结果，必须把五步写出来。上面就是标准写法，每一行都有理由。

第 3 步要真的算出 \(\hat f\)：\(e^{-x^2}\) 的变换是 \(\sqrt\pi e^{-y^2/4}\)（高斯 \(a=1\)）。第 4 步把 \(\cos2yt\) 写回复指数，是为了第 5 步能用平移性质。

最后代 \(t=0\) 检查：两项都是 \(\frac12e^{-x^2}\)，加起来是 \(e^{-x^2}\)。

## Heat equation on \(\mathbb R\) | 21.9
- **Given:** \(u_t=\alpha^2u_{xx}\), \(u(x,0)=\delta(x)\): total heat 1 at the single point 0
- **Plan:** the method of [21.4](#s3-c5); now the ODE in \(t\) is first order

① transform: \(\hat u_t=-\alpha^2y^2\hat u\) ⇒ \(\hat u=Ce^{-\alpha^2y^2t}\)

② initial data: \(\hat\delta=1\) ⇒ \(C=1\)

③ invert: \(e^{-\alpha^2y^2t}\) is a Gaussian in \(y\) ⇒ read [21.1](#s3-c2) backwards

!copy **Heat kernel:** \[G(x,t)=\frac1{\sqrt{4\pi\alpha^2t}}\;e^{-x^2/4\alpha^2t}\]

- \(\int G\,dx=1\) for all \(t\gt0\) ⇒ heat is conserved
- peak \(\frac1{\sqrt{4\pi\alpha^2t}}\) drops, width grows like \(\sqrt t\)
- \(t\to0^+\): \(G\to\delta(x)\)
- any start \(f\): \(u=\int G(x-s,t)\,f(s)\,ds\) (see [25.11](https://sleepycloud-06.github.io/Notes/courses/math-185/unit7-laplace-green.html#s4-c12))

### 讲解: 从一个热点开始
初始条件 \(u(x,0)=\delta(x)\) 的意思是：总热量 1 全部集中在 \(x=0\) 这一个点上。

步骤和波动方程一样，只是关于 \(t\) 的 ODE 是一阶的：\(\hat u_t=-\alpha^2y^2\hat u\)，解是指数衰减。δ 的变换是 1，所以常数是 1。

反变换时认出 \(e^{-\alpha^2y^2t}\) 是高斯 \(\sqrt{\pi/a}\,e^{-y^2/4a}\) 的样子：需要 \(\frac1{4a}=\alpha^2t\)，即 \(a=\frac1{4\alpha^2t}\)，再把系数 \(\sqrt{\pi/a}\) 除掉，就得到方框里的热核。

四条性质的物理意义：热量守恒（面积始终是 1）；热量扩散（尖峰变低、变宽）；开始时就是那个点热源；任何初始温度都是很多点热源的叠加。

**和有限长的杆对比：**那里解是 \(\sum c_ne^{-\alpha^2n^2t}\sin nx\)，这里是 \(\frac1{2\pi}\int e^{-\alpha^2y^2t}e^{iyx}dy\)，结构一样，频率 \(y\) 取代了 \(n\)。

## Picture: the heat kernel spreading | 21.10
- **Observe:** \(\alpha=1\), as time goes on: the peak drops, the curve widens, the area stays 1

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="247" viewBox="0 0 360 247" role="img" aria-label="The heat kernel: a narrow peak that becomes lower and wider, always with area 1" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip19-hk0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−6</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−4</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">6</text><path d="M46 190L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="194" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 147.6L348 147.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="151.6" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 105.2L348 105.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="109.2" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 62.9L348 62.9" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="66.9" fill="var(--muted)" font-size="12.5" text-anchor="end">1.5</text><path d="M46 20.5L348 20.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="24.5" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip19-hk0)"><path d="M46 190L165.5 190L169.2 189.8L171.8 189.3L174.5 188.1L176.6 186.1L179.2 181.3L181.3 174.8L182.3 170.5L183.4 165.3L185.5 152.6L191.2 107.8L193.3 93.9L194.4 88.7L195.4 85.1L196.5 83.3L197 83.1L197.5 83.3L198.6 85.1L199.6 88.7L200.7 93.9L202.8 107.8L208.5 152.6L210.6 165.3L211.7 170.5L212.7 174.8L214.8 181.3L217.4 186.1L219.5 188.1L222.2 189.3L224.8 189.8L228.5 190L348 190M46 190L136.2 189.9L145.6 189.3L150.3 188.5L153 187.8L156.6 186.4L159.3 185L164 181.5L166.6 178.9L169.2 175.9L172.4 171.7L176.6 165.3L182.8 155.1L187 149.1L189.1 146.6L192.3 143.8L194.9 142.5L196.5 142.2L199.1 142.5L200.7 143.2L202.8 144.6L204.9 146.6L207 149.1L211.2 155.1L217.4 165.3L221.6 171.7L224.8 175.9L227.4 178.9L230 181.5L233.7 184.3L237.4 186.4L241 187.8L243.7 188.5L248.4 189.3L257.8 189.9L348 190M46 190L71.7 190L93.2 189.7L107.9 189L121 187.6L129.9 186L140.4 183.3L148.8 180.5L165.5 173.8L178.1 169.2L184.4 167.5L188.6 166.7L194.9 166.1L202.2 166.3L205.4 166.7L211.7 168L220.1 170.6L245.2 180.5L253.6 183.3L264.1 186L273 187.6L286.1 189L300.8 189.7L322.3 190L348 190" fill="none" stroke="var(--muted)" stroke-width="1.5" opacity="0.45"/><path d="M46 190L153.5 190L160.8 189.6L164 189L167.1 187.8L168.2 187.2L170.3 185.5L172.4 183.1L174.5 179.8L176.6 175.5L179.2 168.4L181.3 161.5L188.6 132.7L191.2 123.7L193.3 118.3L194.4 116.4L195.4 115.1L197 114.4L198.6 115.1L199.6 116.4L200.7 118.3L202.8 123.7L205.4 132.7L212.7 161.5L214.8 168.4L217.4 175.5L219.5 179.8L221.6 183.1L223.7 185.5L225.8 187.2L226.9 187.8L230 189L233.2 189.6L240.5 190L348 190" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">G</text></g><path d="M6 235H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="239" fill="var(--ink)" font-size="13">G(x, t) at t = 0.1</text><path d="M166 235H190" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity=".7"/><text x="197" y="239" fill="var(--ink)" font-size="13">t = 0.05, 0.25, 1</text></svg>
!cap The peak drops and the curve widens, but the area stays 1.

**So:** time ×4 ⇒ width ×2: width \(\propto\sqrt t\)

### 讲解: 峰变低，面积不变
时间很短时，热核是一个又高又窄的尖峰（接近 δ）；时间变长，峰变低、变宽。峰值在变，但面积始终是 1，热量没有丢失。

三条淡色曲线是 \(t=0.05,\,0.25,\,1\) 时的样子，可以对比宽度：时间变成 4 倍，宽度变成 2 倍，这就是“宽度按 \(\sqrt t\) 增长”。

## Example 5: a Gaussian starting temperature | 21.11 ★★★
- **Given:** \(u_t=\alpha^2u_{xx}\), \(u(x,0)=e^{-x^2}\)
- **Plan:** transform the start, multiply by \(e^{-\alpha^2y^2t}\), recognize a Gaussian's transform

① \(\hat u=\hat f\cdot e^{-\alpha^2y^2t}\), combine the exponents

\[\begin{aligned}\hat u&=\sqrt\pi\,e^{-y^2/4}\,e^{-\alpha^2y^2t}\\&=\sqrt\pi\,e^{-y^2(1+4\alpha^2t)/4}\end{aligned}\]

② match \(e^{-y^2/4b}\): \(b=\frac1{1+4\alpha^2t}\); fix the constant

\[\begin{aligned}\hat u&=\sqrt b\cdot\sqrt{\pi/b}\,e^{-y^2/4b}\\&=\sqrt b\cdot\widehat{e^{-bx^2}}\end{aligned}\]

③ invert:

\[u(x,t)=\frac1{\sqrt{1+4\alpha^2t}}\;e^{-x^2/(1+4\alpha^2t)}\]

**Check:** \(t=0\) gives \(e^{-x^2}\); \(\int u\,dx=\sqrt\pi\) for all \(t\)

### 讲解: 高斯进，高斯出
这是热方程最典型的综合题。思路：变换初始条件，乘上衰减因子 \(e^{-\alpha^2y^2t}\)，然后把结果“凑”成某个高斯函数的变换。

凑的方法：两个指数合并后是 \(e^{-y^2/4b}\) 的形式，其中 \(\frac1{4b}=\frac{1+4\alpha^2t}4\)，解出 \(b\)。\(e^{-bx^2}\) 的变换是 \(\sqrt{\pi/b}\,e^{-y^2/4b}\)，现在的系数是 \(\sqrt\pi\)，差一个因子 \(\sqrt b\)。所以 \(u=\sqrt b\,e^{-bx^2}\)。

技巧总结：**只要变换后是 \(e^{-(\text{常数})y^2}\)，就用高斯变换对反着读。**两个检查都要会：\(t=0\) 回到初始条件；总热量 \(\int u\,dx\) 不随时间变。

## [copy] In your notebook | 21.12 · the lecture in short
### The PDE method on \(\mathbb R\)
1. transform in \(x\) only; \(\partial_x\to iy\)
2. solve the ODE in \(t\) (\(y\) is a constant)
3. transform the initial data, find the constants
4. invert: shift rule, Gaussian pair, or convolution
5. check \(t=0\)

- wave: \(\frac12[f(x+vt)+f(x-vt)]\) \(+\,\frac1{2v}\int_{x-vt}^{x+vt}g\)
- heat: \(G=\frac{e^{-x^2/4\alpha^2t}}{\sqrt{4\pi\alpha^2t}}\), \(u=\int G(x-s,t)f(s)\,ds\)

### Careful
\(u_{tt}=4u_{xx}\) means \(v=2\) · \(e^{+iyc}\hat f\) ↔ \(f(x+c)\), a left shift.

## Before you go on | what you should be able to do
- 由 \(f'=-2axf\) 推出高斯函数的变换。
- 对 \(x\) 做变换，把波动方程或热方程化成关于 \(t\) 的 ODE。
- 写出达朗贝尔公式（有、无初速度），并说明两个行波。
- 推导热核并说出它的性质。

## [practice] Check yourself | try first, then open the answer
? Find the transforms of \(e^{-x^2}\), \(e^{-(x-2)^2}\) and \(x\,e^{-x^2}\). | ★★
:
\[\widehat{e^{-x^2}}=\sqrt\pi\,e^{-s^2/4}\] \[\widehat{e^{-(x-2)^2}}=\sqrt\pi\,e^{-2is}\,e^{-s^2/4}\] \[\begin{aligned}\widehat{x\,e^{-x^2}}&=i\frac{d}{ds}\big(\sqrt\pi e^{-s^2/4}\big)\\&=-\frac{i\sqrt\pi\,s}2\,e^{-s^2/4}\end{aligned}\]

**思路** 高斯变换对取 \(a=1\)；第二个用平移，第三个用乘 \(x\) 的规则。

? Find the transform of \(e^{-x^2/2}\) from the differential equation it satisfies, without using the Gaussian formula. | ★★★
: \(f=e^{-x^2/2}\) satisfies \(f'=-x\,f\). Transform both sides:

\[is\,\hat f=-i\,\frac{d\hat f}{ds}\;\Longrightarrow\;\frac{d\hat f}{ds}=-s\,\hat f\]

So \(\hat f=Ce^{-s^2/2}\), with \(C=\hat f(0)=\int e^{-x^2/2}dx=\sqrt{2\pi}\):

\[\widehat{e^{-x^2/2}}=\sqrt{2\pi}\;e^{-s^2/2}\]

Up to the constant, this Gaussian is its own transform.

**思路** \(f'=-xf\)。左边用规则 1，右边用规则 2，得到 \(\hat f\) 的一阶 ODE；常数用 \(\hat f(0)=\int f\,dx\) 确定。

? Solve \(u_{tt}=4u_{xx}\) on \(\mathbb R\) with \(u(x,0)=\frac1{1+x^2}\), \(u_t(x,0)=0\). | ★
:
\[\begin{aligned}u=\frac12\Big[&\frac1{1+(x-2t)^2}\\&+\frac1{1+(x+2t)^2}\Big]\end{aligned}\]

Two half-height bumps moving apart at speed 2.

**思路** \(v^2=4\)，所以 \(v=2\)；没有初速度，直接用达朗贝尔公式。

? Solve \(u_{tt}=4u_{xx}\) with \(u(x,0)=0\), \(u_t(x,0)=\frac1{1+x^2}\). | ★★
:
\[\begin{aligned}u&=\frac14\int_{x-2t}^{x+2t}\frac{dz}{1+z^2}\\&=\tfrac14\arctan(x+2t)\\&\quad-\tfrac14\arctan(x-2t)\end{aligned}\]

**Check:** \(u(x,0)=0\), and \(u_t(x,0)=\frac14\cdot\frac{2+2}{1+x^2}=\frac1{1+x^2}\). ✓

**思路** 只有初速度项 \(\frac1{2v}\int_{x-vt}^{x+vt}g(z)\,dz\)；\(\frac1{1+z^2}\) 的原函数是 \(\arctan z\)。

? Check directly that the heat kernel \(G=\frac1{\sqrt{4\pi\alpha^2t}}e^{-x^2/4\alpha^2t}\) satisfies \(u_t=\alpha^2u_{xx}\). | ★★★
:
\[G_t=G\Big(-\frac1{2t}+\frac{x^2}{4\alpha^2t^2}\Big)\] \[G_x=-\frac{x}{2\alpha^2t}\,G\] \[G_{xx}=G\Big(\frac{x^2}{4\alpha^4t^2}-\frac1{2\alpha^2t}\Big)\]

Multiplying the last line by \(\alpha^2\) gives exactly \(G_t\). ✓

**思路** 先取对数再求导更快：\(\ln G=-\frac12\ln(4\pi\alpha^2t)-\frac{x^2}{4\alpha^2t}\)，于是 \(G_t=G\cdot(\ln G)_t\)。

? Derive d'Alembert's formula for \(u_{tt}=v^2u_{xx}\), \(u(x,0)=f\), \(u_t(x,0)=0\) with the Fourier transform in \(x\). | ★★
: 1. \(\hat u_{tt}=v^2(iy)^2\hat u=-v^2y^2\hat u\).
2. \(\hat u=c_1e^{ivyt}+c_2e^{-ivyt}\), with \(y\) treated as a constant.
3. \(\hat u(y,0)=\hat f\) gives \(c_1+c_2=\hat f\); \(\hat u_t(y,0)=0\) gives \(c_1=c_2\). So \(c_1=c_2=\frac12\hat f\).
4. By the shift rule, \(e^{ivty}\hat f\) is the transform of \(f(x+vt)\), and \(e^{-ivty}\hat f\) of \(f(x-vt)\).

\[u=\tfrac12f(x+vt)+\tfrac12f(x-vt)\]

**思路** 五步：变换 → ODE → 通解 → 初始条件 → 用平移性质逆变换。这是标准的推导题。

? (Final homework topic.) Solve Laplace's equation \(u_{xx}+u_{yy}=0\) for \(y\gt0\), with \(u(x,0)=\delta(x)\) and \(u\) bounded. | ★★★
:
\[-k^2\hat u+\hat u_{yy}=0\]

So \(\hat u=Ae^{-|k|y}+Be^{|k|y}\). Boundedness forces \(B=0\), and \(\hat u(k,0)=\hat\delta=1\) gives \(A=1\). Invert, splitting at \(k=0\) as in L19 Example 3:

\[\begin{aligned}u&=\frac1{2\pi}\int_{-\infty}^{\infty}e^{-y|k|}e^{ikx}\,dk\\&=\frac1{2\pi}\Big(\frac1{y-ix}+\frac1{y+ix}\Big)\end{aligned}\] \[u(x,y)=\frac{y}{\pi(x^2+y^2)}\]

This is the **Poisson kernel**, the fundamental solution for the half-plane. It has area 1 for every \(y\gt0\) and becomes \(\delta(x)\) as \(y\to0^+\).

**思路** 对 \(x\) 做傅里叶变换，频率用 \(k\)（这里 \(y\) 是空间变量）。得到关于 \(y\) 的二阶 ODE，舍去 \(y\to\infty\) 时增长的解。
