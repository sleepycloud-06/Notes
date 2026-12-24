# Green's functions | Lecture 25 · 格林函数

## The plan of this lecture | 25.0
- **Question:** Can one function, the response to a single kick, give the solution for every force?

1. warm-up: periodic functions have a transform made of deltas
2. definition: \(G(t,s)\) = response to a unit kick at time \(s\)
3. superposition: any force is a sum of kicks ⇒ \(y_p=\int G f\,ds\)
4. two ways to find \(G\): Laplace (convolution) and variation of parameters
5. computing \(y_p\), including nonzero initial values
6. the same idea for PDEs; \(G\) as an inverse matrix

### 讲解: 这一讲的思路
上一讲的最后一步说明：任何外力都是许多冲击的叠加。这一讲把它变成一个公式。先定义格林函数（单个冲击的反应），再用叠加得到 \(y_p=\int G(t,s)f(s)\,ds\)，图 [25.4](#s4-c5) 把这个过程画出来。

然后解决“怎么求 \(G\)”：常系数时用拉普拉斯变换，此时积分是卷积；一般情形用 L11 的参数变易公式。最后算例题，并把同样的想法推广到 PDE（热核就是热方程的“格林函数”）。热身题（周期函数的变换）和主线关系不大，是把傅里叶级数和傅里叶变换接起来。

## Warm-up: transform of a periodic function | 25.1
- **Given:** \(f\) with period \(2\pi\) and complex coefficients \(c_n\)

① periodicity + shift rule: substitute \(u=x+2\pi\)

\[\hat f(s)=e^{2\pi is}\hat f(s)\]

② so \(\hat f(s)=0\) unless \(e^{2\pi is}=1\), i.e. \(s=n\in\mathbb Z\)

③ at \(s=n\): infinitely many copies of \(\int_{-\pi}^{\pi}fe^{-inx}dx=2\pi c_n\) ⇒ a spike

!copy **Periodic f:** \[\hat f(s)=\sum_{n=-\infty}^{\infty}2\pi c_n\,\delta(s-n)\]

④ examples, from \(\widehat{e^{iax}}=2\pi\delta(s-a)\):

\[\widehat{\cos x}=\pi\,\delta(s-1)+\pi\,\delta(s+1)\] \[\widehat{\sin x}=-i\pi\,\delta(s-1)+i\pi\,\delta(s+1)\]

\(\cos x\): \(c_{\pm1}=\frac12\); \(\sin x\): \(c_1=-\frac i2\), \(c_{-1}=\frac i2\)

**So:** Fourier series = Fourier transform of a periodic function

### 讲解: 周期函数的变换是一排尖峰
周期函数不衰减，按理说没有傅里叶变换，但有了 δ 函数就可以写出来。

推导的思路：周期函数平移 \(2\pi\) 不变，而平移性质说平移 \(2\pi\) 会让变换乘 \(e^{2\pi is}\)。所以 \(\hat f=e^{2\pi is}\hat f\)，只要 \(s\) 不是整数，\(e^{2\pi is}\ne1\)，\(\hat f(s)\) 就只能是 0。在整数点上，积分是无穷多个周期的贡献叠在一起，变成尖峰，尖峰的大小是 \(2\pi c_n\)。

结论很好理解：周期函数只含整数频率，所以它的变换是“一排尖峰”，尖峰的高度就是傅里叶系数。对它做逆变换，又回到 \(\sum c_ne^{inx}\)。**傅里叶级数是傅里叶变换的特例**，L15–18 和 L19–21 在这里接上了。

例子直接用 \(\widehat{e^{iax}}=2\pi\delta(s-a)\)（由 \(\hat1=2\pi\delta\) 和调制性质）：\(\cos x=\frac12e^{ix}+\frac12e^{-ix}\)，每个 \(\frac12\) 乘 \(2\pi\) 得到 \(\pi\)。

## Definition | 25.2
- **Notation:** \(D=\frac{d}{dt}\): \(y''+3y'+2y=(D^2+3D+2)y\); call the operator \(L\), so the equation is \(L(y)=f(t)\)

!copy **Green's function G(t,s):** the solution of \[L(y)=\delta(t-s)\] with \(y(0)=y'(0)=0\): the response to a unit kick at time \(s\), starting at rest.

- **Examples:** from [24.9](#s3-c10), with \(H\) written out:

\(L=D^2+\omega^2\):

\[G(t,s)=\frac1\omega\sin\big(\omega(t-s)\big)H(t-s)\]

\(L=D^2+3D+2\):

\[\begin{aligned}G(t,s)={}&\big[e^{-(t-s)}-e^{-2(t-s)}\big]\\&\times H(t-s)\end{aligned}\]

**Careful:** in \(G(t,s)\), \(s\) is a time (the kick), not the Laplace variable. The notes use \(s\) for both.

### 讲解: 单个冲击的反应
先引入算子记号：\(D\) 表示求导，方程左边写成 \(L(y)\)，\(L\) 是一个“吃进函数、吐出函数”的线性算子。

**格林函数一句话**：系统在 \(s\) 时刻被单位冲击踢一下，踢之前静止（零初值），之后的运动就是 \(G(t,s)\)。所以它就是上一讲的冲激响应，只是把冲击时刻 \(t_0\) 改名叫 \(s\)。

注意最后一行的提醒：讲义里 \(s\) 有两个意思，一会儿是拉普拉斯变量，一会儿是冲击时刻。在格林函数里它是时间。写的时候心里要分清，必要时自己换个字母。

## Superposition: why \(G\) solves everything | 25.3
- **Claim:** \(L(y)=f\) with zero initial values is solved by \(\int G(t,s)f(s)\,ds\)

1. \(G(t,s)\) solves \(L(y)=\delta(t-s)\) (definition)
2. \(G(t,s)f(s)\) solves \(L(y)=f(s)\,\delta(t-s)\) (because \(L\) is linear)
3. \(\int G(t,s)f(s)\,ds\) solves \(L(y)=\int f(s)\delta(t-s)\,ds\) \(=f(t)\) (add up; [24.14](#s3-c15))

!copy **Solution with y(0) = y′(0) = 0:** \(y_p(t)=\int_0^{t}G(t,s)\,f(s)\,ds\)

(because \(H(t-s)=0\) for \(s\gt t\): later kicks have no effect yet (the notes write \(\int_0^\infty\)))

### 讲解: 把所有反应加起来
这是本讲最重要的三行，要能讲出道理：

1. \(G\) 是单个单位冲击的反应。
2. 冲击强度变成 \(f(s)\)，方程是线性的，反应也乘 \(f(s)\)。
3. 把所有时刻的冲击加起来（对 \(s\) 积分）。右边由 [24.14](#s3-c15) 的恒等式正好拼回 \(f(t)\)，左边就是所有反应之和。

积分上限为什么是 \(t\)？在 \(t\) 时刻，\(s\gt t\) 的冲击还没有发生，不可能有影响，这就是 \(H(t-s)\) 的作用。讲义写 \(\int_0^\infty\)，但它的 \(G\) 没写 \(H\)，两者合起来要理解成 \(\int_0^t\)。

这个解满足零初值。初值不为零时还要加齐次解，见 [25.10](#s4-c11)。

## Picture: a solution built from kicks | 25.4
- **Observe:** \(y''+y=f\), \(f=1\) on \([0,2]\): replace \(f\) by \(N\) kicks of size \(\frac2N\), add their responses

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="532" viewBox="0 0 360 532" role="img" aria-label="A force replaced by 4 and by 20 kicks; the sum of the responses comes closer to the exact solution" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">4 kicks of size 0.5</text><g transform="translate(0 20)"><defs><clipPath id="clip24-green0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M89.1 12L89.1 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="89.1" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M132.3 12L132.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="132.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M175.4 12L175.4 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="175.4" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">6</text><path d="M218.6 12L218.6 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="218.6" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">8</text><path d="M261.7 12L261.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="261.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">10</text><path d="M304.9 12L304.9 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="304.9" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">12</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">14</text><path d="M46 185.8L348 185.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="189.8" fill="var(--muted)" font-size="12.5" text-anchor="end">−2</text><path d="M46 143.4L348 143.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="147.4" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 58.6L348 58.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="62.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 16.2L348 16.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="20.2" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip24-green0)"><path d="M46 101L46 58.6L89.1 58.6L89.1 101L348 101" fill="none" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)"/><path d="M46 101L51.2 101L61.7 91.2L66.4 87.4L70.1 84.8L74.8 82.2L78.5 80.8L82.2 80L86.4 79.8L90.6 80.4L95.3 82L99 83.9L102.1 85.9L105.8 88.7L112.6 94.6L128.8 110.2L133 113.7L137.8 117.1L143.5 120.2L146.7 121.3L149.8 122L151.9 122.2L156.1 122L159.8 121.2L164.5 119.3L168.7 116.9L172.4 114.3L179.2 108.5L189.1 98.8L197.5 91L202.2 87.2L206.4 84.3L210.6 82.1L214.8 80.6L219.5 79.8L223.2 79.9L226.9 80.6L230.6 81.9L235.8 84.7L240 87.6L246.3 92.9L264.1 110L268.8 113.9L272.5 116.6L276.7 119.1L280.9 120.9L286.1 122.1L289.8 122.2L292.4 121.9L294.5 121.4L299.2 119.7L301.9 118.3L306.1 115.6L308.2 114.1L313.4 109.7L329.6 94.1L333.8 90.3L338 87L341.2 84.8L345.9 82.2L348 81.4M46 101L62.3 100.9L68.5 94.8L72.7 91L78.5 86.4L82.7 83.7L85.8 82.1L90 80.6L94.8 79.8L99 80L102.1 80.6L106.3 82.1L110 84.1L114.2 86.8L121 92.4L138.8 109.5L144 113.9L149.3 117.6L154.5 120.3L158.2 121.5L161.3 122.1L166.1 122.1L168.7 121.7L172.9 120.4L176.6 118.6L181.8 115.3L186 112L191.8 106.8L200.1 98.6L208.5 90.8L212.7 87.4L216.9 84.5L221.6 82L225.3 80.7L228.5 80L232.7 79.8L236.8 80.4L241.6 82L245.8 84.2L250 87L257.3 93.1L275.1 110.2L279.8 114.1L284 117.1L287.7 119.2L290.3 120.4L292.9 121.3L297.1 122.1L300.3 122.2L305 121.5L308.2 120.5L312.9 118.2L317.1 115.5L323.4 110.4L339.6 94.8L343.8 91L348 87.6M46 101L72.7 101L73.3 100.7L79 95.1L84.8 89.9L90 85.9L94.2 83.3L98.4 81.4L101.6 80.4L105.8 79.8L110 80L113.6 80.8L116.8 82L120.5 83.9L125.2 87L132 92.6L149.8 109.7L156.1 114.9L159.8 117.4L164 119.7L169.7 121.7L173.4 122.2L177.1 122.1L180.2 121.5L183.9 120.3L187.6 118.5L192.3 115.5L197 111.8L202.8 106.6L210.6 98.9L219.5 90.6L223.7 87.2L226.9 85L231.6 82.4L236.3 80.6L240 79.9L243.7 79.8L248.4 80.6L252.6 82.1L256.8 84.3L261 87.2L263.6 89.2L269.4 94.3L286.1 110.4L290.3 113.9L294.5 116.9L298.7 119.3L303.4 121.2L307.1 122L311.3 122.2L315 121.7L319.2 120.4L321.8 119.2L327.6 115.7L332.8 111.6L336.5 108.3L348 97.1M46 101L83.8 101L91.6 93.4L96.3 89.3L100.5 86.1L105.2 83.2L109.4 81.3L113.6 80.2L116.8 79.8L118.9 79.8L121.5 80.1L124.6 80.9L127.8 82.1L131.5 84L135.7 86.8L143 92.8L160.8 109.9L165.5 113.8L170.3 117.2L173.9 119.3L179.7 121.5L184.4 122.2L188.6 122L192.8 121L196.5 119.5L199.6 117.8L202.8 115.7L207 112.5L213.3 106.9L227.9 92.7L232.1 89.1L237.4 85.2L242.1 82.5L245.8 81L250 80L254.1 79.8L258.9 80.5L261 81.2L265.2 83L269.4 85.5L274.1 89L278.3 92.6L295 108.7L300.3 113.2L303.4 115.6L307.6 118.3L310.8 119.9L313.9 121.1L316.5 121.8L318.6 122.1L321.8 122.2L323.4 122.1L327 121.4L330.2 120.3L334.4 118.2L338.6 115.5L343.8 111.4L348 107.6" fill="none" stroke="var(--muted)" stroke-width="1.5" opacity="0.45"/><path d="M46 101L51.2 101L62.3 90.7L66.4 83.2L73.3 72.3L76.9 64.1L81.1 56.1L83.8 51.9L85.8 47L89 40.6L92.1 35.5L94.2 32.9L96.3 30.9L98.4 29.6L99.5 29.2L101.1 28.9L102.6 29L105.2 30L106.8 31.1L108.4 32.6L110 34.5L112.6 38.3L116.3 45.2L120.5 55.1L125.2 68.3L129.4 81.3L141.4 121.1L146.1 135.6L150.3 147.2L154.5 157L158.7 164.7L160.8 167.7L163.4 170.5L165.5 172L167.6 172.9L168.7 173.1L170.8 172.9L172.4 172.3L174.5 171L176.6 169L179.2 165.5L181.3 162.1L183.4 158.1L187.6 148.6L191.8 137.2L196 124.5L206.4 89.9L212.7 69.9L217.4 56.5L221.6 46.4L225.3 39.2L227.4 35.9L230 32.6L232.1 30.8L234.2 29.5L236.8 28.9L238.9 29.2L240 29.6L242.1 30.9L243.7 32.3L246.3 35.5L248.4 38.7L250 41.6L252.1 45.8L254.7 51.8L258.9 62.9L263.1 75.5L275.6 116.8L281.9 136.4L286.1 147.8L290.3 157.5L292.9 162.5L295 165.9L298.2 169.8L301.3 172.2L302.9 172.8L305 173.1L306.6 172.8L309.2 171.6L310.3 170.8L313.4 167.4L315 165.2L317.1 161.7L321.3 153L325.5 142.4L330.2 128.6L344.3 82.2L348 70.7" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 101L49.1 100.6L51.2 99.8L53.9 98.2L56 96.6L60.2 92.2L64.4 86.6L71.2 75.3L87.9 43.1L92.1 36.2L94.2 33.6L97.4 30.9L100 29.8L102.1 29.7L103.1 29.9L105.8 31.1L108.4 33.3L110.5 35.8L112.1 38.1L116.3 45.8L120.5 55.6L127.3 74.9L144 129L148.2 141.2L150.3 146.7L154.5 156.4L156.6 160.5L158.7 164L160.8 167L163.4 169.8L165.5 171.3L167.1 172L169.7 172.3L172.4 171.6L175 169.8L177.1 167.7L179.2 164.9L181.3 161.5L183.4 157.5L187.6 148.1L191.8 136.8L196 124.2L208.5 83.2L212.7 70.2L217.4 57L221.6 47L223.7 42.7L225.8 39L229 34.5L231.1 32.3L233.7 30.5L235.3 29.9L237.9 29.7L239.5 30.1L241.6 31.3L243.7 33.1L245.8 35.5L247.9 38.5L252.1 46.4L254.7 52.3L258.9 63.3L263.1 75.7L275.6 116.6L281.9 136L286.1 147.3L289.8 155.9L292.9 161.9L295 165.2L297.1 167.9L299.2 170L301.3 171.4L302.9 172.1L305.5 172.3L306.6 172.1L308.7 171.2L310.8 169.6L313.4 166.7L315 164.5L317.1 161L321.3 152.5L325.5 141.9L330.2 128.3L334.4 115.1L344.3 82.4L348 71" fill="none" stroke="var(--plum)" stroke-width="2.3" stroke-dasharray="8 5"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><text x="180" y="259" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">20 kicks of size 0.1</text><g transform="translate(0 266)"><defs><clipPath id="clip24-green1"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M89.1 12L89.1 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="89.1" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M132.3 12L132.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="132.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M175.4 12L175.4 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="175.4" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">6</text><path d="M218.6 12L218.6 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="218.6" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">8</text><path d="M261.7 12L261.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="261.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">10</text><path d="M304.9 12L304.9 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="304.9" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">12</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">14</text><path d="M46 185.8L348 185.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="189.8" fill="var(--muted)" font-size="12.5" text-anchor="end">−2</text><path d="M46 143.4L348 143.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="147.4" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 58.6L348 58.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="62.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 16.2L348 16.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="20.2" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip24-green1)"><path d="M46 101L46 58.6L89.1 58.6L89.1 101L348 101" fill="none" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)"/><path d="M46 101L47 101L49.7 100.4L51.8 99.5L53.9 98.2L56 96.6L58.1 94.6L62.3 89.6L67 82.5L71.2 75.3L75.4 67.5L85.3 48L90 39.4L92.1 36.2L94.2 33.6L96.3 31.6L98.4 30.3L99.5 29.9L101.6 29.6L103.7 30L105.2 30.7L106.8 31.8L108.4 33.3L110 35.1L112.6 38.9L116.3 45.8L120.5 55.6L123.6 64L127.3 74.9L141.4 120.9L146.1 135.3L150.3 146.7L154.5 156.4L158.7 164.1L160.8 167L163.4 169.8L165.5 171.3L167.6 172.2L169.2 172.4L170.8 172.2L172.4 171.6L174.5 170.3L176.6 168.3L179.2 164.9L183.4 157.6L187.6 148.1L191.8 136.8L196 124.2L208.5 83.2L212.7 70.2L217.4 57L221.6 47L223.7 42.7L225.8 39L227.9 35.8L230 33.3L232.1 31.5L234.2 30.2L236.8 29.6L238.9 29.9L241.6 31.2L243.7 33L246.8 36.9L250 42.1L252.1 46.3L254.7 52.3L258.9 63.3L263.1 75.7L275.6 116.6L281.9 136L286.1 147.4L290.3 157L294.5 164.5L296.1 166.7L298.2 169.1L301.3 171.5L303.4 172.2L305.5 172.3L306.6 172.1L308.7 171.2L310.3 170.1L312.9 167.4L315 164.5L317.1 161.1L321.3 152.5L325.5 142L330.2 128.3L334.4 115.1L344.3 82.4L348 71" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 101L49.1 100.6L51.2 99.8L53.9 98.2L56 96.6L60.2 92.2L64.4 86.6L71.2 75.3L87.9 43.1L92.1 36.2L94.2 33.6L97.4 30.9L100 29.8L102.1 29.7L103.1 29.9L105.8 31.1L108.4 33.3L110.5 35.8L112.1 38.1L116.3 45.8L120.5 55.6L127.3 74.9L144 129L148.2 141.2L150.3 146.7L154.5 156.4L156.6 160.5L158.7 164L160.8 167L163.4 169.8L165.5 171.3L167.1 172L169.7 172.3L172.4 171.6L175 169.8L177.1 167.7L179.2 164.9L181.3 161.5L183.4 157.5L187.6 148.1L191.8 136.8L196 124.2L208.5 83.2L212.7 70.2L217.4 57L221.6 47L223.7 42.7L225.8 39L229 34.5L231.1 32.3L233.7 30.5L235.3 29.9L237.9 29.7L239.5 30.1L241.6 31.3L243.7 33.1L245.8 35.5L247.9 38.5L252.1 46.4L254.7 52.3L258.9 63.3L263.1 75.7L275.6 116.6L281.9 136L286.1 147.3L289.8 155.9L292.9 161.9L295 165.2L297.1 167.9L299.2 170L301.3 171.4L302.9 172.1L305.5 172.3L306.6 172.1L308.7 171.2L310.8 169.6L313.4 166.7L315 164.5L317.1 161L321.3 152.5L325.5 141.9L330.2 128.3L334.4 115.1L344.3 82.4L348 71" fill="none" stroke="var(--plum)" stroke-width="2.3" stroke-dasharray="8 5"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><path d="M6 501H30" fill="none" style="stroke:var(--arrow)" stroke-width="2" stroke-dasharray="6 4"/><text x="37" y="505" fill="var(--ink)" font-size="13">force: 1 on [0, 2]</text><path d="M161 501H185" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity=".7"/><text x="192" y="505" fill="var(--ink)" font-size="13">one response per kick</text><path d="M6 520H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="524" fill="var(--ink)" font-size="13">sum of the responses</text><path d="M176 520H200" fill="none" stroke="var(--plum)" stroke-width="2.3" stroke-dasharray="8 5"/><text x="207" y="524" fill="var(--ink)" font-size="13">exact solution</text></svg>
!cap The force is replaced by \(N\) kicks. The more kicks, the closer the sum of their responses comes to the exact solution.

**So:** more, smaller kicks ⇒ the sum tends to \(\int_0^tG(t,s)f(s)\,ds\) (Example 5, [25.9](#s4-c10))

### 讲解: 冲击越密，越接近真解
这张图把 [25.3](#s4-c4) 的想法画出来。外力 \(f\) 在 \([0,2]\) 上等于 1（虚线）。把它换成 \(N\) 个小冲击，每个强度 \(\Delta s=\frac2N\)，作用在各小段的中点 \(s_k\)。

每个冲击产生一条反应曲线 \(\Delta s\,\sin(t-s_k)\)，从自己的时刻开始（淡色线，\(N\le12\) 时画出）。把它们加起来就是粗实线。

冲击越多越密，总和越接近精确解 \(\int_0^tG(t,s)f(s)\,ds\)。积分就是“无穷多个无穷小冲击之和”。

## Constant coefficients: convolution | 25.5
① \(G(t,s)=g(t-s)\) for \(t\gt s\) (because the system does not change in time: a later kick gives the same curve, delayed)

② \(g\) = response to a kick at 0: \(L(y)=\delta(t)\) ⇒ \(p(s)Y=1\) ⇒ \(\displaystyle \mathcal L[g]=\frac1{p(s)}\) (\(p\) = characteristic polynomial)

③ so \(y_p\) is a convolution:

!copy **Convolution:** \[\begin{aligned}y_p(t)&=\int_0^t g(t-s)\,f(s)\,ds\\&=(g*f)(t)\end{aligned}\] \[\mathcal L[f*g]=\mathcal L[f]\;\mathcal L[g]\]

**Check:** agrees with Laplace: zero initial values ⇒ \(p(s)Y=F\) ⇒ \(Y=\frac1{p(s)}F\), a product

| \(L\) | \(g(t)=\mathcal L^{-1}[1/p]\) |
|---|---|
| \(D-a\) | \(e^{at}\) |
| \(D^2+\omega^2\) | \(\frac1\omega\sin\omega t\) |
| \(D^2-\omega^2\) | \(\frac1\omega\sinh\omega t\) |
| \(D^2+3D+2\) | \(e^{-t}-e^{-2t}\) |
| \((D-a)^2\) | \(t\,e^{at}\) |

### 讲解: 晚踢就晚反应
常系数方程有个捷径。系统的性质不随时间变，所以晚一点踢，反应就是同一条曲线晚一点出现：\(G(t,s)=g(t-s)\)。

\(g\) 怎么求？对 \(L(y)=\delta(t)\) 做拉普拉斯变换，零初值，左边是特征多项式 \(p(s)\) 乘 \(Y\)，右边是 1。所以 \(g\) 就是 \(\frac1{p(s)}\) 的反变换。表里每一行都是这样来的，比如 \(\frac1{(s+1)(s+2)}=\frac1{s+1}-\frac1{s+2}\)。

这时特解就是卷积 \(g*f\)。这和拉普拉斯方法完全一致：零初值时 \(p(s)Y=F(s)\)，\(Y=\frac1{p(s)}F(s)\)，两个变换相乘，对应原函数的卷积。这里的卷积只从 0 积到 \(t\)，和傅里叶的卷积（\(-\infty\) 到 \(\infty\)）不同。

## Link with variation of parameters (L11) | 25.6
- **Idea:** the VoP formula already has the form \(\int(\cdots)f(s)\,ds\); the \((\cdots)\) is \(G\)

!copy **Second order, solutions y₁, y₂, Wronskian W:** \(G=\frac{y_1(s)y_2(t)-y_1(t)y_2(s)}{W(s)}\)

**Check:** \(D^2+\omega^2\): \(y_1=\cos\omega t\), \(y_2=\sin\omega t\), \(W=\omega\)

\[\begin{aligned}G&=\frac{\cos\omega s\sin\omega t-\cos\omega t\sin\omega s}{\omega}\\&=\frac1\omega\sin\big(\omega(t-s)\big)\end{aligned}\]

**So:** same as [25.2](#s4-c3) (for \(t\gt s\)); VoP also works for non-constant coefficients

### 讲解: 和 L11 是同一件事
求 \(G\) 的第二种方法来自 L11 的参数变易法。参数变易给出的特解公式本来就是 \(\int(\cdots)f(s)\,ds\) 的形式，被积函数里 \(f(s)\) 前面的那一坨就是 \(G(t,s)\)。

用 \(\cos\)、\(\sin\) 验证一下：分子用正弦差角公式

\[\begin{aligned}\sin(A-B)&=\sin A\cos B\\&\quad-\cos A\sin B\end{aligned}\]

正好得到 \(\sin\omega(t-s)\)，和拉普拉斯方法的结果一致。

两种方法都要会。这个公式对变系数方程也成立（只要知道 \(y_1\)、\(y_2\)），而拉普拉斯方法只适用于常系数。

## Examples 1 and 2: two convolutions | 25.7 ★★
- **Method:** pull every factor that depends only on \(t\) out of the integral; integrate in \(s\)

① the constant 1 with itself

\[1*1=\int_0^t1\cdot1\,ds=t\]

**Check:** \(\frac1s\cdot\frac1s=\frac1{s^2}=\mathcal L[t]\)

② two decaying exponentials (from the lecture notes)

\[\begin{aligned}e^{-t}*e^{-2t}&=\int_0^te^{-(t-s)}e^{-2s}\,ds\\&=e^{-t}\int_0^te^{-s}\,ds\\&=e^{-t}-e^{-2t}\end{aligned}\]

**Check:** \(=g\) for \(D^2+3D+2\), since \(\frac1{s+1}\cdot\frac1{s+2}=\frac1{(s+1)(s+2)}\)

### 讲解: 把只含 t 的因子提出来
卷积积分的标准动作：**把只含 \(t\) 的因子提到积分外面**，剩下的只对 \(s\) 积分。

②：\(e^{-(t-s)}e^{-2s}\) \(=e^{-t}e^{s}e^{-2s}\) \(=e^{-t}e^{-s}\)，\(e^{-t}\) 提出去，\(\int_0^te^{-s}ds=1-e^{-t}\)，乘回来得 \(e^{-t}-e^{-2t}\)。

每次都可以用拉普拉斯变换检查：卷积的变换是乘积。②的结果正好是 \(D^2+3D+2\) 的冲激响应，因为 \(\frac1{(s+1)(s+2)}\) 就是 \(\frac1{s+1}\) 乘 \(\frac1{s+2}\)。

## Examples 3 and 4: two Green's functions at work | 25.8 ★★
① \(y''+y=1\), \(y(0)=y'(0)=0\) (plan: \(g=\sin t\), convolve with 1)

\[\begin{aligned}y&=\int_0^t\sin(t-s)\cdot1\,ds\\&=\Big[\cos(t-s)\Big]_{s=0}^{s=t}=1-\cos t\end{aligned}\]

② \(y''+3y'+2y=e^{-t}\), zero initial values (plan: \(g=e^{-t}-e^{-2t}\))

\[y=\int_0^t\big[e^{-(t-s)}-e^{-2(t-s)}\big]e^{-s}\,ds\]

(pull out \(e^{-t}\) and \(e^{-2t}\):)

\[\begin{aligned}y&=e^{-t}\int_0^tds-e^{-2t}\int_0^te^{s}\,ds\\&=te^{-t}-e^{-2t}\big(e^t-1\big)\\&=te^{-t}-e^{-t}+e^{-2t}\end{aligned}\]

**Check:** \(y(0)=0\); the \(te^{-t}\) appears because the force \(e^{-t}\) matches a homogeneous solution

### 讲解: 用格林函数解两道题
①：\(g=\sin t\)（\(\omega=1\)）。对 \(s\) 积分 \(\sin(t-s)\)：原函数是 \(\cos(t-s)\)（对 \(s\) 求导会多出一个负号，正好抵消）。代 \(s=t\) 得 \(\cos0=1\)，代 \(s=0\) 得 \(\cos t\)。物理意义：恒力推弹簧，在 0 和 2 之间振动。

②：展开后两项分别提出 \(e^{-t}\) 和 \(e^{-2t}\)：\(e^{-(t-s)}e^{-s}=e^{-t}\)（\(s\) 消掉了），\(e^{-2(t-s)}e^{-s}=e^{-2t}e^{s}\)。第一项积分就是 \(t\)，出现 \(te^{-t}\)：外力 \(e^{-t}\) 和齐次解 \(e^{-t}\) 重合，又是“乘 \(t\)”的现象。

**注意：**讲义第 137 页把 \(e^{-2(t-s)}\) 写成了 \(e^{-2t(t-s)}\)，是笔误。

## Example 5: a force that switches off | 25.9 ★★★
- **Given:** \(y''+y=f\), \(f=1\) on \([0,2]\), 0 after; \(y(0)=y'(0)=0\)
- **Plan:** \(g=\sin t\); the integrand vanishes for \(s\gt t\) (future) and for \(s\gt2\) (no force) ⇒ upper limit \(\min(t,2)\)

\[y=\int_0^{\min(t,2)}\sin(t-s)\,ds\] \[y=\begin{cases}1-\cos t&0\le t\le2\\\cos(t-2)-\cos t&t\ge2\end{cases}\]

① after the force stops: free oscillation

\[\begin{aligned}&\cos(t-2)-\cos t\\&\quad=2\sin1\,\sin(t-1)\end{aligned}\]

**So:** amplitude \(2\sin1\approx1.68\) (picture [25.4](#s4-c5))

### 讲解: 积分上限要看两件事
外力在 \(t=2\) 关掉。积分上限要同时考虑两件事：冲击不能晚于 \(t\)（\(s\le t\)），外力在 \(s\gt2\) 时为 0。所以上限是 \(\min(t,2)\)，答案自然分两段。

\(t\le2\)：就是上一题 \(1-\cos t\)。\(t\ge2\)：积分到 2，\([\cos(t-s)]_{s=0}^{s=2}\) \(=\cos(t-2)-\cos t\)。

外力停止以后质点自由振动，用和差化积看振幅：\(2\sin1\approx1.68\)。这正是 [25.4](#s4-c5) 图里总和后半段的样子。也可以用 L24 的方法做：\(f=H(t)-H(t-2)\)，结果一样，可以作为练习。

## Example 6: nonzero initial values | 25.10 ★★★
- **Given:** \(y''+\omega^2y=f\), \(y(0)=a\), \(y'(0)=b\)
- **Plan:** linearity: homogeneous solution carries the initial values; the \(G\)-integral (which starts at rest) carries the force

!copy **Every forced spring:** \[\begin{aligned}y={}&a\cos\omega t+\frac b\omega\sin\omega t\\&+\frac1\omega\int_0^t\sin\big(\omega(t-s)\big)\\&\qquad\times f(s)\,ds\end{aligned}\]

[practice 4.6](#s4-c16) uses this with \(\omega=2\), \(a=1\), \(b=0\), \(f=1\)

### 讲解: 再加一个齐次解
格林函数积分给出的是零初值的解。初值不为零时，再加上一个满足这些初值的齐次解就行：线性方程的解可以叠加，齐次解负责初值，积分负责外力。

这个公式一次性解决了所有“弹簧 + 外力”的题。比如[练习 4.6](#s4-c16)：\(\omega=2\)，\(a=1\)，\(b=0\)，\(f=1\)，代进去算一个积分就完了。

## Fundamental solutions of PDEs | 25.11
- **Idea:** same superposition: solve with a \(\delta\) initial condition (the **fundamental solution**), then add up

**Heat equation ([21.9](https://sleepycloud-06.github.io/Notes/courses/math-185/unit6-fourier-transform.html#s3-c10))**

\[G(x,t)=\frac1{\sqrt{4\pi\alpha^2t}}\,e^{-x^2/4\alpha^2t}\]

① \(G(x-s,t)\) solves it with \(u(x,0)=\delta(x-s)\)

② \(f(x)=\int f(s)\delta(x-s)\,ds\) ⇒ superpose:

\[u(x,t)=\int_{-\infty}^{\infty}G(x-s,t)\,f(s)\,ds\]

**Wave equation**

\(u(x,0)=\delta(x)\), \(u_t=0\) ⇒ \(\frac12[\delta(x-vt)+\delta(x+vt)]\) (d'Alembert)

**Laplace's equation**

Poisson kernel (final homework; [Unit 6, practice 3.7](https://sleepycloud-06.github.io/Notes/courses/math-185/unit6-fourier-transform.html#s3-c15))

### 讲解: PDE 也有同样的想法
同样的叠加思想也适用于 PDE。初始条件是 δ 函数时的解叫**基本解**，它扮演格林函数的角色。

热方程的基本解就是 L21 的热核。初始温度 \(f\) 可以看成很多点热源，\(s\) 处强度为 \(f(s)\)；每个点热源产生平移过的热核 \(G(x-s,t)\)；加起来就是解。这是一个卷积，和[第 6 单元练习 4.5](https://sleepycloud-06.github.io/Notes/courses/math-185/unit6-fourier-transform.html#s4-c5) 的结论（变换以后是乘积）一致。

波动方程的基本解由达朗贝尔公式直接得到：一个尖峰分成两个半高的尖峰，向两边跑。拉普拉斯方程的基本解叫泊松核，讲义说在期末作业里，[第 6 单元练习 3.7](https://sleepycloud-06.github.io/Notes/courses/math-185/unit6-fourier-transform.html#s3-c15) 带你做一遍。

**注意：**讲义第 138 页热方程写成了 \(u_t=\alpha^2t\,u_{xx}\)（多了个 \(t\)），卷积积分末尾写成了 \(dx\)，应该是 \(ds\)。

## Big picture: \(G\) is an inverse matrix | 25.12
**Linear algebra**

\[A\mathbf x=\mathbf b\] \[x_i=\sum_j(A^{-1})_{ij}\,b_j\]

**Differential equation**

\[L(y)=f\] \[y(t)=\int G(t,s)\,f(s)\,ds\]

**So:** \(G(t,s)\) = entry “row \(t\), column \(s\)” of \(L^{-1}\); the sum over \(j\) becomes an integral over \(s\)

### 讲解: 就像乘逆矩阵
最后用线性代数的眼光总结一下。解线性方程组 \(A\mathbf x=\mathbf b\) 就是乘逆矩阵，第 \(i\) 个分量是逆矩阵第 \(i\) 行和 \(\mathbf b\) 的“点积”。

微分方程 \(L(y)=f\) 也是线性方程，只是未知数从向量变成了函数，下标 \(i\)、\(j\) 变成了连续的时间 \(t\)、\(s\)，求和变成积分。格林函数 \(G(t,s)\) 就是 \(L^{-1}\) 的“矩阵元素”。

一句话：**微分算子的逆是一个积分算子，积分核就是格林函数。**理解了这一点，这一讲就真正懂了。

## [copy] In your notebook | 25.13 · the lecture in short
### The main points
1. \(G\): \(L(y)=\delta(t-s)\), \(y(0)=y'(0)=0\)
2. superposition ⇒ \(y_p=\int_0^tG(t,s)f(s)\,ds\)
3. find \(G\): constant coefficients ⇒ \(G=g(t-s)\), \(\mathcal L[g]=\frac1{p(s)}\), \(y_p=g*f\); in general \(G=\frac{y_1(s)y_2(t)-y_1(t)y_2(s)}{W(s)}\)
4. nonzero initial values ⇒ add the homogeneous solution
5. PDE: heat \(u=\int G(x-s,t)f(s)\,ds\); periodic \(f\): \(\hat f=\sum2\pi c_n\delta(s-n)\)

### Careful
stop the integral at \(s=t\) (and where \(f\) ends) · \(t-s\) goes into one factor only: \(g(t-s)f(s)\) or \(g(s)f(t-s)\).

## Before you go on | what you should be able to do
- 写出格林函数的定义，并讲清楚叠加的道理。
- 用拉普拉斯变换（冲激响应）和参数变易公式两种方法求 \(G\)。
- 计算卷积，用 \(y_p=\int_0^tG(t,s)f(s)ds\) 解 \(L(y)=f\)。
- 把周期函数的变换写成一排 δ。
- 用热核写出任意初始温度下的解。

## [practice] Check yourself | try first, then open the answer
? Compute \(1*t\) and \(1*e^{2t}\), and check each with Laplace transforms. | ★
:
\[1*t=\int_0^ts\,ds=\frac{t^2}2\]

**Check:** \(\frac1s\cdot\frac1{s^2}=\frac1{s^3}=\mathcal L\big[\frac{t^2}2\big]\).

\[1*e^{2t}=\int_0^te^{2s}\,ds=\frac{e^{2t}-1}2\]

**Check:** \(\frac1{s(s-2)}=\frac12\big(\frac1{s-2}-\frac1s\big)\). ✓

**思路** \((f*g)(t)=\int_0^tf(t-s)g(s)\,ds\)；\(f=1\) 时就是 \(\int_0^tg(s)\,ds\)。

? Find the Green's function of \(L=D^2-4\). | ★★
:
\[\frac1{s^2-4}=\frac12\cdot\frac2{s^2-4}=\mathcal L\big[\tfrac12\sinh2t\big]\] \[G(t,s)=\tfrac12\sinh\big(2(t-s)\big)\,H(t-s)\]

**思路** \(g=\mathcal L^{-1}\big[\frac{1}{s^2-4}\big]\)，查 \(\sinh\) 那一行，然后 \(G(t,s)=g(t-s)\)。

? Find the Green's function of \(D^2+1\) with the variation-of-parameters formula. | ★★
: The Wronskian is \(W=y_1y_2'-y_2y_1'\):

\[W=\cos^2t+\sin^2t=1\]

so for \(t\gt s\)

\[\begin{aligned}G(t,s)&=\cos s\,\sin t-\cos t\,\sin s\\&=\sin(t-s)\end{aligned}\]

the same as the impulse response found by Laplace.

**思路** \(y_1=\cos t\)，\(y_2=\sin t\)，先算朗斯基行列式 \(W\)。

? Solve \(y''+y=t\), \(y(0)=y'(0)=0\) with the Green's function. | ★★
: With \(u=s\) and \(v=\cos(t-s)\) (note \(\frac{d}{ds}\cos(t-s)=\sin(t-s)\)):

\[\begin{aligned}y&=\int_0^t\sin(t-s)\,s\,ds\\&=\Big[s\cos(t-s)\Big]_0^t\\&\quad-\int_0^t\cos(t-s)\,ds\\&=t-\sin t\end{aligned}\]

**Check:** \(y''+y=\sin t+t-\sin t=t\), \(y(0)=0\), \(y'(0)=1-1=0\). ✓

**思路** \(y=\int_0^t\sin(t-s)\,s\,ds\)，对 \(s\) 分部积分（\(u=s\)）。

? Solve \(y''+3y'+2y=1\), \(y(0)=y'(0)=0\) with the Green's function, and compare with L24 Example 7. | ★★★
:
\[y=\int_0^t\big[e^{-(t-s)}-e^{-2(t-s)}\big]\,ds\] \[\begin{aligned}y&=\big(1-e^{-t}\big)-\tfrac12\big(1-e^{-2t}\big)\\&=\tfrac12-e^{-t}+\tfrac12e^{-2t}\end{aligned}\]

L24 Example 7 had the same force switched on at \(t=1\) instead of 0, and its answer is this one delayed by 1.

**思路** \(G=e^{-(t-s)}-e^{-2(t-s)}\)，两项分别积分。

? Solve \(y''+4y=1\), \(y(0)=1\), \(y'(0)=0\). | ★★★
:
\[y=\cos2t+\frac12\int_0^t\sin\big(2(t-s)\big)\,ds\] \[\begin{aligned}y&=\cos2t+\tfrac14\big(1-\cos2t\big)\\&=\tfrac14+\tfrac34\cos2t\end{aligned}\]

**Check:** \(y''=-3\cos2t\), so \(y''+4y=1\); also \(y(0)=1\) and \(y'(0)=0\). ✓

**思路** 初值不为 0：齐次解 \(\cos2t\) 加上格林函数积分 \(\frac12\int_0^t\sin2(t-s)\,ds\)。

? For \(u_t=\alpha^2u_{xx}\) on \(\mathbb R\): write the solution with \(u(x,0)=\delta(x-3)\), and show that \(u(x,0)=1\) gives \(u=1\) for all \(t\). | ★★
:
\[\begin{aligned}u&=G(x-3,t)\\&=\frac1{\sqrt{4\pi\alpha^2t}}\,e^{-(x-3)^2/4\alpha^2t}\end{aligned}\]

For \(f=1\): \(u=\int_{-\infty}^{\infty}G(x-s,t)\cdot1\,ds=1\), because the heat kernel has total area 1. A uniform temperature stays uniform, as it should.

**思路** 第一问：把热核平移 3。第二问：\(\int G(x-s,t)\,ds\) 是热核的总面积。

? Find \(\mathcal L^{-1}\big[\frac1{s^2(s^2+1)}\big]\) in two ways: partial fractions, and convolution. | ★★★
: Partial fractions: \(\frac1{s^2(s^2+1)}=\frac1{s^2}-\frac1{s^2+1}\), so the answer is \(t-\sin t\).

Convolution: it equals \(t*\sin t\), which is the integral of practice 4.4 (\(\sin t*t\), the same thing):

\[\int_0^t\sin(t-s)\,s\,ds=t-\sin t\]

**思路** \(\frac{1}{s^2(s^2+1)}=\frac1{s^2}\cdot\frac1{s^2+1}\) 是 \(t\) 和 \(\sin t\) 的变换之积。
