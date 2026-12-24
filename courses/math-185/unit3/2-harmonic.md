# Harmonic motion and damping | Lecture 8 · 简谐运动与阻尼

## The plan of this lecture | 8.0
- **Question:** How do two initial values pin down a solution, and what does a spring actually do?

1. warm-up: three initial value problems
2. no damping: simple harmonic motion
3. its phase portrait: clockwise ellipses
4. sinusoidal form \(A\sin(\omega t+\varphi)\)
5. example: watch the quadrant
6. damping: three cases
7. see it: what damping does

### 讲解: 这一讲的思路
上一讲得到了三种通解。这一讲先练初值问题，然后回到弹簧：没有阻尼时是简谐运动（复根，实部为 0），加上阻尼后按特征方程的判别式分成三种运动。物理现象和根的三种情况一一对应，这是这一讲最值得理解的地方。

## Warm-up: \(y(0)=1\), \(y'(0)=2\) for three equations | 8.1 ★★
- **Why two:** 2nd order ⇒ two constants ⇒ need \(y(0)\) and \(y'(0)\)
- **Steps:** roots → general \(y\) → \(y'\) → two equations at \(t=0\) → solve

**(a) \(y''-y'-12y=0\)**

\(r=4,\,-3\): \(y=c_1e^{4t}+c_2e^{-3t}\)

\(c_1+c_2=1\), \(4c_1-3c_2=2\) ⇒ \(c_1=\frac57\), \(c_2=\frac27\)

**So:** \(y=\frac57e^{4t}+\frac27e^{-3t}\)

**(b) \(y''-12y'+36y=0\)**

\(r=6\) twice: \(y=(c_1+c_2t)e^{6t}\), \(y'=(6c_1+c_2+6c_2t)e^{6t}\)

\(c_1=1\), \(6c_1+c_2=2\) ⇒ \(c_2=-4\)

**So:** \(y=(1-4t)\,e^{6t}\)

**(c) \(y''-6y'+10y=0\)**

\(r=3\pm i\): \(y=e^{3t}(c_1\cos t+c_2\sin t)\)

\(c_1=1\), \(3c_1+c_2=2\) ⇒ \(c_2=-1\)

**So:** \(y=e^{3t}(\cos t-\sin t)\)

**Careful:** the notes (p. 38) drop a \(t\) in (b): \(y'=6c_1e^{6t}+c_2e^{6t}+6c_2te^{6t}\).

### 讲解: 二阶方程要两个初值
一阶方程有一个常数，所以一个初值就够；二阶方程有两个常数，需要位置和速度两个初值。

三道题的流程完全一样：求根、写通解、求导、在 \(t=0\) 代入两个初值、解出 \(c_1,c_2\)。有两个细节：

- (b) 求导时 \(c_2te^{6t}\) 要用乘积法则，得到 \(c_2e^{6t}+6c_2te^{6t}\)。在 \(t=0\) 时含 \(t\) 的项消失，所以 \(y'(0)=6c_1+c_2\)。
- (c) 求导得 \(y'=e^{3t}\big[(3c_1+c_2)\cos t\) \(+(3c_2-c_1)\sin t\big]\)，在 \(t=0\) 只剩 \(3c_1+c_2\)。

(c) 的答案 \(\cos t-\sin t\) 在 [8.5](#s2-c6) 会化成一个正弦。

## Simple harmonic motion | 8.2
- **Given:** no damping, no forcing: \(y''=-\omega^2y\) (write \(b=\omega^2\) so the roots look clean)

① \(r^2+\omega^2=0\) ⇒ \(r=\pm i\omega\)

② \(e^{i\omega t}=\cos\omega t+i\sin\omega t\) ⇒ Re and Im

!copy **Simple harmonic motion:** \[y=c_1\cos\omega t+c_2\sin\omega t\] period \(\displaystyle \frac{2\pi}\omega\)

**So:** it oscillates forever: nothing takes energy away

### 讲解: 没有阻尼的弹簧
没有阻尼的弹簧：\(y''+\omega^2y=0\)。写成 \(\omega^2\) 是为了让根是干净的 \(\pm i\omega\)，否则会是 \(\pm i\sqrt b\)。

根的实部是 0，所以没有指数因子，解是纯粹的正弦余弦，永远振动下去。物理上就是没有摩擦，能量不损失。\(\omega\) 叫角频率，周期是 \(\frac{2\pi}\omega\)。

## Phase portrait of simple harmonic motion | 8.3
- **Plane:** horizontal: position \(y\) · vertical: velocity \(y'\) ([7.3](#s1-c4))

① \(y=c_1\cos\omega t+c_2\sin\omega t\), \(y'=-c_1\omega\sin\omega t+c_2\omega\cos\omega t\)

② \((y,y')\) runs around an ellipse (a circle if \(\omega=1\)) and returns

③ direction: at \((1,0)\) (stretched, at rest) \(y''=-\omega^2\lt0\) ⇒ \(y'\) turns negative ⇒ moves down ⇒ **clockwise**

**Check:** rule of [6.7](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s3-c8): matrix \(\left(\begin{smallmatrix}0&1\\-\omega^2&0\end{smallmatrix}\right)\), \(c=-\omega^2\lt0\) ⇒ clockwise

- **Read:** top half: moving right · bottom half: moving left · on the vertical axis (\(y=0\)): fastest (passing equilibrium)

Picture: closed curves around the origin, like the center in [6.7](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s3-c8)

### 讲解: 椭圆就是中心
把简谐运动画在“位置–速度”平面上，每个解是一个椭圆，所以相图是一族同心椭圆，也就是 L6 的中心。

为什么是顺时针？从 \((1,0)\) 出发：弹簧被拉到右边 1 的位置，速度为 0。回复力向左，速度变成负的，点往下走。顺着椭圆往下、往左，就是顺时针。

读图：上半平面速度为正，物体往右动；下半平面往左动；穿过纵轴时位置为 0，速度最大；穿过横轴时速度为 0，到达最远点。讲义第二幅图是从 \((1,0)\) 但带初速度出发，椭圆更大：物体先继续往右走一点再弹回来。

## Sinusoidal form | 8.4
- **Claim:** \(c_1\cos\omega t+c_2\sin\omega t\) \(=A\sin(\omega t+\varphi)\)

① angle-sum formula (or the Im of \(Ae^{i(\omega t+\varphi)}\))

\[\begin{aligned}&A\sin(\omega t+\varphi)\\&=A\sin\varphi\cos\omega t+A\cos\varphi\sin\omega t\end{aligned}\]

② match coefficients: \(c_1=A\sin\varphi\), \(c_2=A\cos\varphi\)

!copy **Amplitude and phase:** \[A=\sqrt{c_1^2+c_2^2}\] \[\sin\varphi=\frac{c_1}A,\quad\cos\varphi=\frac{c_2}A\]

- **Meaning:** \(A\) = amplitude (largest \(|y|\)) · \(\varphi\) = phase (shift) · \(\omega\) = frequency

**Careful:** choose \(\varphi\) using the signs of **both** \(\sin\varphi\) and \(\cos\varphi\); \(\tan\varphi=\frac{c_1}{c_2}\) alone cannot tell the quadrant.

### 讲解: 振幅和相位一眼看出
\(c_1\cos+c_2\sin\) 的写法不直观，化成一个正弦后，振幅和相位一眼就能看出来。推导就是正弦的和角公式，把展开式和原式逐项对比。

求 \(A\) 用 \(\sin^2+\cos^2=1\)：\(c_1^2+c_2^2=A^2\)。求 \(\varphi\) 要同时看 \(\sin\varphi\) 和 \(\cos\varphi\) 的符号定象限，这是这类题最常见的错误。只用 \(\tan\varphi\) 会差 \(\pi\)。

讲义也提到可以写成 \(A\cos(\omega t+\varphi)\)，相位不同而已。按题目要求的形式写；没要求时用讲义的 \(A\sin(\omega t+\varphi)\)。

## Example: \(\cos t-\sin t\) in sinusoidal form | 8.5 ★★
① \(c_1=1\), \(c_2=-1\) ⇒ \(A=\sqrt2\)

② \(\sin\varphi=\frac1{\sqrt2}\gt0\), \(\cos\varphi=-\frac1{\sqrt2}\lt0\) ⇒ quadrant II ⇒ \(\varphi=\frac{3\pi}4\)

!copy **Result:** \[\cos t-\sin t=\sqrt2\,\sin\!\Big(t+\frac{3\pi}4\Big)\]

**So:** [8.1](#s2-c2)(c): \(y=\sqrt2\,e^{3t}\sin\big(t+\frac{3\pi}4\big)\)

**Check:** \(t=0\): \(\sqrt2\sin\frac{3\pi}4=1=\cos0-\sin0\)

**Careful:** \(\tan\varphi=-1\) also allows \(\varphi=-\frac\pi4\), which gives \(-1\) at \(t=0\): wrong.

### 讲解: 先定象限，再定角
正弦为正、余弦为负，角在第二象限，所以是 \(\frac{3\pi}4\) 而不是 \(-\frac\pi4\)。最后在 \(t=0\) 代入检查，立刻能发现象限错误。

讲义还给了另一种做法：一开始就把通解写成 \(Ae^{3t}\sin(t+\varphi)\)，直接用初值求 \(A\)、\(\varphi\)。条件是 \(A\sin\varphi=1\)、\(3A\sin\varphi+A\cos\varphi=2\)，解出来一样。

## Damping: three cases | 8.6
- **Given:** \(y''+ay'+\omega^2y=0\), \(a\gt0\)

\[r=\frac{-a\pm\sqrt{a^2-4\omega^2}}2\]

- \(a\gt2\omega\): **overdamped**: two real roots, both negative (because \(\sqrt{a^2-4\omega^2}\lt a\)) \(y=c_1e^{r_1t}+c_2e^{r_2t}\): no oscillation · stable proper node
- \(a=2\omega\): **critically damped**: \(r=-\frac a2\) twice \(y=(c_1+c_2t)e^{-at/2}\) · stable improper node
- \(a\lt2\omega\): **underdamped**: \(r=-\frac a2\pm i\frac\beta2\), \(\beta=\sqrt{4\omega^2-a^2}\) \(y=e^{-at/2}\big(c_1\cos\frac\beta2t+c_2\sin\frac\beta2t\big)\) · stable spiral

**So:** every case → 0; only the underdamped one oscillates, with period \(\frac{4\pi}\beta\) (slower than undamped)

**Careful:** the notes (p. 43) say critical damping returns *more slowly* than overdamping. It is the other way round: an overdamped spring's slow root \(\frac{-a+\sqrt{a^2-4\omega^2}}2\) is closer to 0 than \(-\omega\), so critical damping is the fastest return without oscillation.

### 讲解: 三种根，三种运动
加上阻尼后，特征方程的判别式是 \(a^2-4\omega^2\)，三种根对应三种运动：

- **过阻尼**（阻尼大）：两个负实根，没有 \(\sin\)、\(\cos\)，物体直接慢慢回到平衡位置，不越过去来回摆。
- **临界阻尼**（刚刚好）：重根，是“不振动”的情况里回得最快的。
- **欠阻尼**（阻尼小）：复根，实部 \(-\frac a2\) 让振幅按 \(e^{-at/2}\) 衰减，虚部 \(\frac\beta2\) 让它继续振动，频率比无阻尼时的 \(\omega\) 小一点。

三种情况的实部都是负的，所以都趋于 0，相图分别是稳定结点、稳定退化结点、稳定螺旋点。判断时只要比较 \(a\) 和 \(2\omega\)。L9 的热身题就是从欠阻尼的周期 \(\frac{4\pi}\beta\) 倒推 \(\omega\)。

**注意：**讲义第 43 页说临界阻尼“比过阻尼回得慢”，这和数学结论相反。衰减快慢由最靠近 0 的根决定：临界阻尼的根是 \(-\omega\)；过阻尼时较慢的那个根 \(\frac{-a+\sqrt{a^2-4\omega^2}}2\) 比 \(-\omega\) 更靠近 0，而且 \(a\) 越大越靠近 0。所以过阻尼回得更慢（[8.7](#s2-c8) 的图里可以对比 \(a=2\) 和 \(a=3\)）。理由用根的大小来写。

## See it: what damping does | 8.7
- **Setup:** \(y''+ay'+y=0\) (\(\omega=1\)), released from \(y(0)=1\) at rest

<figure class="fig"><div class="figgrid">
<div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="264" height="220" viewBox="0 0 264 220" role="img" aria-label="The solution of y&#x27;&#x27; + a y&#x27; + y = 0 with a = 0.6: it swings and dies away" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip33-damp00"><rect x="46" y="12" width="206" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M97.5 12L97.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="97.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M149 12L149 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="149" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">8</text><path d="M200.5 12L200.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="200.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">12</text><path d="M252 12L252 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="252" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">16</text><path d="M46 178.4L252 178.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="182.4" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 139.7L252 139.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="143.7" fill="var(--muted)" font-size="12.5" text-anchor="end">−0.5</text><path d="M46 101L252 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 62.3L252 62.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="66.3" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 23.6L252 23.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="27.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 101L252 101" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="206" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip33-damp00)"><path d="M46 19.9L48.4 24.4L53.8 33.4L57.7 39.3L61.1 44L68.9 53.5L72.8 57.6L77.7 62.3L86 69.1L93.8 74.4L103.1 79.6L108 81.9L115.3 84.9L123.1 87.6L127.5 88.9L138.7 91.7L153.4 94.4L166.1 96.1L184.1 97.8L206.1 99.1L225.2 99.8L252 100.3" fill="none" stroke="var(--kaki)" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round"/><path d="M46 182.1L48.4 177.6L53.8 168.6L57.7 162.7L61.1 158L68.9 148.5L72.8 144.4L77.7 139.7L86 132.9L93.8 127.6L103.1 122.4L108 120.1L115.3 117.1L123.1 114.4L127.5 113.1L138.7 110.3L153.4 107.6L166.1 105.9L184.1 104.2L206.1 102.9L225.2 102.2L252 101.7" fill="none" stroke="var(--kaki)" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round"/><path d="M46 23.6L47 23.8L48 24.5L49.9 26.9L51.9 30.8L54.8 38.8L56.3 43.6L60.2 58.1L68.9 92.7L72.8 105.9L74.8 111.6L77.2 117.7L81.1 124.8L83.6 127.7L85.5 129.1L86.5 129.5L88 129.8L90.4 129.5L93.4 127.9L95.3 126.2L97.3 124.1L100.7 119.7L109.9 106L115.8 98.5L118.2 96L122.6 92.6L126.1 91L128.5 90.4L132.9 90.4L135.8 91L138.3 91.8L142.7 93.8L155.8 100.9L160.7 102.9L163.6 103.8L168 104.7L170 104.9L174.9 105L178.8 104.7L185.1 103.7L200.7 100.6L207.6 99.8L212.9 99.5L223.2 99.7L241.7 101.1L252 101.5" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="247" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g></svg><div class="lab">a = 0.6: it swings, and the swings die away</div></div>
<div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="264" height="264" viewBox="0 0 264 264" role="img" aria-label="The same solution in the plane of position and velocity, among other orbits" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="pc36-damp10"><rect x="2" y="2" width="260" height="260"/></clipPath></defs><rect x="2" y="2" width="260" height="260" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><path d="M2 132L262 132M132 2L132 262" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><g clip-path="url(#pc36-damp10)"><path d="M9.9 17L20.1 13M10.5 44.1L19.5 37.9M11.5 71.2L18.5 62.8M12.9 98.1L17.1 87.9M14.3 124.5L15.7 113.5M15.6 150.5L14.4 139.5M16.5 176.3L13.5 165.7M17.1 202.1L12.9 191.9M17.6 227.9L12.4 218.1M17.9 253.7L12.1 244.3M35.6 16L46.4 14M35.9 43L46.1 39M36.7 70.4L45.3 63.6M38.3 97.8L43.7 88.2M40.2 124.4L41.8 113.6M41.7 150.5L40.3 139.5M42.8 176.2L39.2 165.8M43.5 201.9L38.5 192.1M43.9 227.7L38.1 218.3M44.2 253.5L37.8 244.5M61.5 14.8L72.5 15.2M61.5 41.6L72.5 40.4M61.9 69L72.1 65M63.2 97L70.8 89M65.8 124.4L68.2 113.6M68 150.4L66 139.6M69.2 176L64.8 166M69.9 201.7L64.1 192.3M70.3 227.4L63.7 218.6M70.6 253.2L63.4 244.8M87.7 13.6L98.3 16.4M87.6 40.1L98.4 41.9M87.5 67L98.5 67M87.9 95L98.1 91M90.9 124.1L95.1 113.9M94.5 150.3L91.5 139.7M95.9 175.7L90.1 166.3M96.5 201.2L89.5 192.8M96.8 226.9L89.2 219.1M97 252.8L89 245.2M114.1 12.6L123.9 17.4M114 38.7L124 43.3M113.9 65L124.1 69M113.7 91.6L124.3 94.4M113.9 121L124.1 117M121.9 149.7L116.1 140.3M123 174.8L115 167.2M123.3 200.4L114.7 193.6M123.4 226.3L114.6 219.7M123.5 252.2L114.5 245.8M140.5 11.8L149.5 18.2M140.6 37.7L149.4 44.3M140.7 63.6L149.3 70.4M141 89.2L149 96.8M142.1 114.3L147.9 123.7M150.1 143L139.9 147M150.3 172.4L139.7 169.6M150.1 199L139.9 195M150 225.3L140 220.7M149.9 251.4L140.1 246.6M167 11.2L175 18.8M167.2 37.1L174.8 44.9M167.5 62.8L174.5 71.2M168.1 88.3L173.9 97.7M169.5 113.7L172.5 124.3M173.1 139.9L168.9 150.1M176.1 169L165.9 173M176.5 197L165.5 197M176.4 223.9L165.6 222.1M176.3 250.4L165.7 247.6M193.4 10.8L200.6 19.2M193.7 36.6L200.3 45.4M194.1 62.3L199.9 71.7M194.8 88L199.2 98M196 113.6L198 124.4M198.2 139.6L195.8 150.4M200.8 167L193.2 175M202.1 195L191.9 199M202.5 222.4L191.5 223.6M202.5 249.2L191.5 248.8M219.8 10.5L226.2 19.5M220.1 36.3L225.9 45.7M220.5 62.1L225.5 71.9M221.2 87.8L224.8 98.2M222.3 113.5L223.7 124.5M223.8 139.6L222.2 150.4M225.7 166.2L220.3 175.8M227.3 193.6L218.7 200.4M228.1 221L217.9 225M228.4 248L217.6 250M246.1 10.3L251.9 19.7M246.4 36.1L251.6 45.9M246.9 61.9L251.1 72.1M247.5 87.7L250.5 98.3M248.4 113.5L249.6 124.5M249.7 139.5L248.3 150.5M251.1 165.9L246.9 176.1M252.5 192.8L245.5 201.2M253.5 219.9L244.5 226.1M254.1 247L243.9 251" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M180.3 -8.7L190 0.9L194.9 6.1L200.7 12.7L209.3 23.4L216.2 32.9L223.3 43.8L227.3 50.6L231 57.4L235.6 66.9L239.1 75L241.4 81L243.4 86.9L246.3 96.7L248.8 108L250.4 119L251 127.8L251 136.2L250.7 141.1L250 147.4L248.2 156.9L245.4 166.1L243.3 171.2L240.1 177.6L237.4 182L235.4 184.8L231.2 190L226.6 194.6L224.2 196.7L220.5 199.5L216.6 202.1L209.8 205.7L204.1 208L196.8 210.1L189.3 211.4L183.3 211.9L177.2 211.9L171.2 211.5L166.7 210.9L162.2 210L154.9 208.2L150.6 206.8L145.4 204.8L140.3 202.5L133.8 199.1L129.1 196.2L121.8 191.1L113.9 184.3L110.3 180.7L103.9 173.4L98.6 165.8L95.9 161.2L93.6 156.7L91.7 152.2L90.2 147.7L88.9 143L88.3 139.7L87.7 133.5L87.8 128.5L88.2 125.4L89.3 120.8L91 116.4L92.6 113.6L95.5 109.9L99.1 106.8L101.8 105.2L104.7 103.9L107.6 103L110.7 102.4L113.8 102.2L118.4 102.5L123 103.5L127.3 105L132.8 107.9L135.4 109.7L140 113.8L144 118.7L146.3 122.8L147.4 125.6L148.2 128.6L148.5 131.6L148.3 134.7L147.4 137.6L145.7 140.1L144.6 141.1L141.9 142.6L138.9 143.1L135.9 142.8L134.5 142.3L131.7 141L129.3 139.1L127.4 136.7L126.1 134L125.9 132.5L126 130.9L126.5 129.5L127.5 128.4L128.9 127.9L130.5 128L131.9 128.5L133.1 129.4L133.9 130.7L134.3 132.1L133.5 133.4L132 133.3L131.1 132L131.9 131.5" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M126.4 194.6L134.9 196.1L131.6 201.4ZM130.6 106.2L122.0 106.3L124.2 100.5Z" fill="var(--muted)"/><path d="M63.1 272.9L54.7 263.4L45.2 251.5L38.7 242.5L33.6 234.9L26.3 222.8L19.9 210.7L15 200.1L10.3 188.3L6.9 178.1L4.7 170.2L2 157.6L0.8 149.4L0 141.5L-0.3 130L0 122.7L1 114L2.2 107.3L3.8 100.9L5.2 96.3L7.4 90.5L9.3 86.4L13 79.4L17.2 73.1L21.9 67.4L28.3 61.1L35.3 55.8L39.7 53.1L45.8 50L52.1 47.5L57 46L65.2 44.2L75.2 43.2L82 43.2L87 43.5L92 44.1L98.6 45.3L105.1 46.9L113.1 49.5L119.2 52L123.7 54.1L132.3 58.8L136.4 61.4L145.3 67.9L148.9 70.9L155.7 77.4L162.9 85.6L167 91.2L170.6 96.9L172.9 101.1L176.2 108.1L178 113L179.8 119.4L180.9 125.6L181.3 132.3L180.8 138.6L180.2 141.9L178.8 146.4L177.5 149.4L175.9 152.2L174.1 154.8L172 157.1L166.9 161.1L165.5 161.9L161.1 163.7L158.1 164.5L151.8 165.1L147.2 164.8L141.1 163.4L136.7 161.8L132.6 159.7L128.6 157.1L123.8 153L120.6 149.4L117.9 145.6L116.4 142.8L115.2 139.9L114.3 136.9L113.7 132.4L113.9 129.3L114.7 126.3L116.2 123.7L117.2 122.6L119.7 120.8L121.1 120.2L124.1 119.7L125.6 119.7L127.1 119.9L130 120.8L132.7 122.3L135.1 124.2L136.1 125.3L137.8 127.9L138.7 130.7L138.8 132.3L138.6 133.8L137.9 135.1L136.7 136.1L135.3 136.6L133.8 136.5L132.4 136L131.1 135.1L130.1 134L129.5 132.6L129.6 131.1L130.9 130.3L132.3 130.8L132.9 132.2L132 132.5" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M150.3 72.1L142.2 69.4L146.2 64.6ZM127.1 156.3L135.5 157.9L132.2 163.1Z" fill="var(--muted)"/><path d="M140.9 272.4L130.5 266.5L119.3 259.2L110.5 252.7L102.2 245.9L94.4 238.8L85.6 229.9L77.7 220.9L74 216.3L67.2 207L61.2 197.6L56.8 189.8L51.6 178.9L48 169.7L45.2 160.8L43.2 152.5L42.2 146.8L41.5 141.3L41.1 134.2L41.2 127.3L42 119.3L43.2 113.2L44.6 108.2L45.8 104.8L48.7 98.5L51.2 94.2L54.1 90.3L58.2 85.6L61.6 82.5L64 80.7L68.5 77.8L74.9 74.7L81.5 72.6L86.6 71.6L91.8 71L98.7 71L103.9 71.5L109 72.4L112.4 73.2L117.3 74.7L120.5 75.9L126.8 78.7L131.2 81.1L136.8 84.7L143.2 89.7L148.8 95L152 98.6L155.1 102.6L156.9 105.3L160.1 110.7L162.8 116.7L164.7 122.6L165.6 127.4L165.9 132L165.7 135.2L165.2 138.3L163.8 142.9L162.3 145.7L160.5 148.2L158.3 150.4L154.3 152.9L150 154.3L147 154.7L144 154.7L139.6 154L136.5 153L133.6 151.7L129.7 149.2L127.3 147.3L123.2 142.7L120.9 138.7L119.9 135.8L119.4 132.8L119.6 129.7L120 128.3L120.7 126.9L121.6 125.7L122.8 124.7L124.1 124L125.6 123.6L127.1 123.5L130.1 124.1L132.8 125.5L135 127.6L135.8 128.9L136.4 130.3L136.7 131.8L136.5 133.3L135.6 134.5L134.3 135.1L132.8 135L131.4 134.2L130.5 133L130.3 131.5L131.7 130.9L132.6 132L132.3 132.4" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M112.2 73.0L103.8 74.6L104.9 68.5ZM148.3 155.2L154.7 149.5L156.8 155.3Z" fill="var(--muted)"/><path d="M218.7 132L218.3 140L217.7 144.5L216.2 151.6L215.2 155L213.4 159.8L210.5 165.6L206.1 172L202.7 175.8L200.2 178.2L196.1 181.4L190.3 184.9L185.7 186.9L180.9 188.4L176.1 189.5L167.9 190.2L164.5 190.2L159.6 189.8L156.3 189.3L148.3 187.3L145.2 186.3L137.7 183.2L130.7 179.3L125.5 175.7L121.9 172.9L117.2 168.5L114.8 166L109.7 159.7L106.4 154.5L104.1 150.1L101.3 142.7L100 136.6L99.7 131.8L99.9 128.7L100.4 125.7L101.9 121.2L103.4 118.5L106.5 114.9L110.3 112.3L111.8 111.7L116.2 110.5L119.3 110.3L122.4 110.6L125.4 111.2L129.6 112.8L132.3 114.3L134.9 116.1L137.2 118.1L139.3 120.4L141.1 122.9L143.1 127L143.8 130L144 133L143.3 135.9L141.5 138.4L140.3 139.2L138.9 139.8L137.4 140.1L135.8 140L132.9 139.2L130.4 137.5L128.5 135.2L127.8 133.8L127.5 132.3L127.7 130.8L128.6 129.5L130 129L131.4 129.2L132.7 130.1L133.5 131.3L133.4 132.8L131.9 132.8L131.7 131.6" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="218.7" cy="132" r="4" fill="var(--move)"/><path d="M206.5 172.0L208.4 161.9L214.7 165.8Z" fill="var(--move)"/></g><circle cx="132" cy="132" r="4" fill="var(--ink)"/><text x="257" y="126" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">y</text><text x="138" y="17" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y′</text></g></svg><div class="lab">the same motion: a stable spiral</div></div>
<div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="264" height="220" viewBox="0 0 264 220" role="img" aria-label="The solution of y&#x27;&#x27; + a y&#x27; + y = 0 with a = 2: it returns to 0 without crossing, as fast as possible" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip33-damp20"><rect x="46" y="12" width="206" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M97.5 12L97.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="97.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M149 12L149 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="149" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">8</text><path d="M200.5 12L200.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="200.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">12</text><path d="M252 12L252 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="252" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">16</text><path d="M46 178.4L252 178.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="182.4" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 139.7L252 139.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="143.7" fill="var(--muted)" font-size="12.5" text-anchor="end">−0.5</text><path d="M46 101L252 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 62.3L252 62.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="66.3" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 23.6L252 23.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="27.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 101L252 101" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="206" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip33-damp20)"><path d="M46 23.6L47 23.8L48 24.4L49.9 26.5L51.4 28.7L56.3 38.3L64.5 56.3L68.9 64.8L73.3 72.1L77.2 77.6L81.1 82.2L85.5 86.4L88 88.4L90.4 90.1L94.3 92.4L101.2 95.4L108 97.4L114.8 98.7L127 100L136.8 100.5L148 100.8L171.5 101L252 101" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="247" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g></svg><div class="lab">a = 2: critical damping</div></div>
<div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="264" height="264" viewBox="0 0 264 264" role="img" aria-label="The same solution in the plane of position and velocity, among other orbits" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="pc38-damp30"><rect x="2" y="2" width="260" height="260"/></clipPath></defs><rect x="2" y="2" width="260" height="260" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><path d="M2 132L262 132M132 2L132 262" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><g clip-path="url(#pc38-damp30)"><path d="M11.1 11.1L18.9 18.9M10.5 37.8L19.5 44.2M9.6 65.9L20.4 68.1M11.1 96.9L18.9 89.1M14.2 124.4L15.8 113.6M15.5 150.5L14.5 139.5M16.1 176.4L13.9 165.6M16.4 202.3L13.6 191.7M16.6 228.3L13.4 217.7M16.7 254.2L13.3 243.8M37.5 10.7L44.5 19.3M37.1 37.1L44.9 44.9M36.3 64.2L45.7 69.8M35.8 94.7L46.2 91.3M39.9 124.4L42.1 113.6M41.6 150.5L40.4 139.5M42.2 176.4L39.8 165.6M42.6 202.3L39.4 191.7M42.7 228.2L39.3 217.8M42.9 254.2L39.1 243.8M63.9 10.5L70.1 19.5M63.6 36.7L70.4 45.3M63.1 63.1L70.9 70.9M61.8 91.3L72.2 94.7M65.3 124.2L68.7 113.8M67.8 150.4L66.2 139.6M68.4 176.3L65.6 165.7M68.7 202.2L65.3 191.8M68.9 228.2L65.1 217.8M69 254.1L65 243.9M90.2 10.3L95.8 19.7M90 36.4L96 45.6M89.8 62.5L96.2 71.5M89.1 89.1L96.9 96.9M89.1 122.9L96.9 115.1M94.1 150.4L91.9 139.6M94.7 176.2L91.3 165.8M95 202.1L91 191.9M95.1 228.1L90.9 217.9M95.2 254.1L90.8 243.9M116.4 10.1L121.6 19.9M116.4 36.2L121.6 45.8M116.3 62.2L121.7 71.8M116.2 88.3L121.8 97.7M115.1 115.1L122.9 122.9M120.7 150.2L117.3 139.8M121.2 176.1L116.8 165.9M121.3 202L116.7 192M121.3 228L116.7 218M121.4 254L116.6 244M142.6 10L147.4 20M142.7 36L147.3 46M142.7 62L147.3 72M142.8 87.9L147.2 98.1M143.3 113.8L146.7 124.2M148.9 148.9L141.1 141.1M147.8 175.7L142.2 166.3M147.7 201.8L142.3 192.2M147.6 227.8L142.4 218.2M147.6 253.9L142.4 244.1M168.8 9.9L173.2 20.1M168.9 35.9L173.1 46.1M169 61.9L173 72.1M169.3 87.8L172.7 98.2M169.9 113.6L172.1 124.4M174.9 141.1L167.1 148.9M174.9 174.9L167.1 167.1M174.2 201.5L167.8 192.5M174 227.6L168 218.4M173.8 253.7L168.2 244.3M195 9.9L199 20.1M195.1 35.8L198.9 46.2M195.3 61.8L198.7 72.2M195.6 87.7L198.4 98.3M196.2 113.6L197.8 124.4M198.7 139.8L195.3 150.2M202.2 172.7L191.8 169.3M200.9 200.9L193.1 193.1M200.4 227.3L193.6 218.7M200.1 253.5L193.9 244.5M221.1 9.8L224.9 20.2M221.3 35.8L224.7 46.2M221.4 61.7L224.6 72.3M221.8 87.6L224.2 98.4M222.4 113.5L223.6 124.5M224.1 139.6L221.9 150.4M228.2 169.3L217.8 172.7M227.7 199.8L218.3 194.2M226.9 226.9L219.1 219.1M226.5 253.3L219.5 244.7M247.3 9.8L250.7 20.2M247.4 35.7L250.6 46.3M247.6 61.7L250.4 72.3M247.9 87.6L250.1 98.4M248.5 113.5L249.5 124.5M249.8 139.6L248.2 150.4M252.9 167.1L245.1 174.9M254.4 198.1L243.6 195.9M253.5 226.2L244.5 219.8M252.9 252.9L245.1 245.1" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M220.6 -9.2L226 5.1L232.5 23.5L237.5 38.5L242.7 55.6L246.9 71L249.5 81.5L251.6 91.2L253.8 103.5L255.1 112.9L255.9 120.5L256.3 127.4L256.3 135.5L255.9 142.2L254.9 148.8L253.9 153.4L251.8 159.6L249.6 164L247.8 166.6L245.8 169L242.3 172.2L238.2 174.7L233.8 176.4L229.2 177.4L226.1 177.7L221.5 177.7L218.4 177.5L212.3 176.6L206.3 175.1L200.4 173.3L194.4 171.1L187.3 168L180.3 164.6L168.1 157.8L161.6 153.8L150.2 146.1L140.4 138.9L132.4 132.3" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M181.3 165.2L189.9 165.8L187.2 171.4Z" fill="var(--muted)"/><path d="M190.9 -8.9L202.2 19.4L208 35L215.4 56.7L219.6 70.4L222.7 81.5L226.9 99.3L228.6 108.7L230.1 120.1L230.7 130.4L230.6 137.1L229.9 143.6L228.5 149.9L226.9 154.3L225.4 157.2L222.8 160.9L220.6 163.1L219.3 164.1L216.7 165.7L215.3 166.3L212.3 167.4L209.2 168L206.1 168.3L201.4 168.2L195.2 167.3L187.8 165.3L182 163.2L174.9 160.1L163.9 154.4L156 149.6L148.4 144.6L137.4 136.5L132.4 132.3" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M183.1 163.8L191.7 163.3L189.7 169.2Z" fill="var(--muted)"/><path d="M124.6 -8.7L132.8 7.4L140 22.1L150.6 44.7L157.2 59.8L164.9 78.7L169.5 91.4L174.4 107.5L176 113.8L177.3 120.2L177.8 123.5L178.4 131.3L178.2 136L177.7 139.1L176.8 142L175.3 144.8L173.2 147L171.9 147.8L169 148.8L166 149.1L162.9 148.8L160 148.2L157.1 147.3L151.5 144.9L146.1 142L142.2 139.6L138.5 137.1L132.4 132.3" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M165.3 79.9L159.5 73.6L165.3 71.3Z" fill="var(--muted)"/><path d="M27.1 -8.9L71.4 47.2L93.6 76L108.2 95.4L119.4 110.8L126.4 120.9L130.5 127.3L132 130L132.6 131.3L132.5 132.3" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M98.6 82.7L91.3 78.2L96.2 74.4Z" fill="var(--muted)"/><path d="M35.9 273.6L27.1 249.3L20.5 229.4L16.6 216.7L13.2 204.9L9.2 189.4L6.8 178.9L3.9 163.8L1.9 149L1.3 141.8L1 134.7L1 128.3L1.3 123.2L1.8 118.2L2.6 113.4L3.8 108.6L6 102.5L8.2 98.1L11 94.2L12.1 93L14.3 90.9L16.9 88.9L21 86.6L25.2 85.1L28.4 84.4L31.7 84L36.6 83.8L43.1 84.3L47.9 85.1L52.6 86.2L61.6 89.1L68.9 91.9L76 95.1L84.4 99.4L91.2 103.2L101.8 109.7L111.9 116.5L122.9 124.6L131.6 131.7" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M81.9 98.1L73.4 97.3L76.1 91.7Z" fill="var(--muted)"/><path d="M43.4 273.2L38 258.9L31.5 240.5L26.5 225.5L21.3 208.4L17.1 193L14.5 182.5L12.4 172.8L10.2 160.5L8.9 151.1L8.1 143.5L7.7 136.6L7.7 128.5L8.1 121.8L9.1 115.2L10.1 110.6L12.2 104.4L14.4 100L16.2 97.4L18.2 95L21.7 91.8L25.8 89.3L30.2 87.6L34.8 86.6L37.9 86.3L42.5 86.3L45.6 86.5L51.7 87.4L57.7 88.9L63.6 90.7L69.6 92.9L76.7 96L83.7 99.4L95.9 106.2L102.4 110.2L113.8 117.9L123.6 125.1L131.6 131.7" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M82.7 98.8L74.1 98.2L76.8 92.6Z" fill="var(--muted)"/><path d="M73.1 272.9L61.8 244.6L56 229L48.6 207.3L44.4 193.6L41.3 182.5L37.1 164.7L35.4 155.3L33.9 143.9L33.3 133.6L33.4 126.9L34.1 120.4L35.5 114.1L37.1 109.7L38.6 106.8L41.2 103.1L43.4 100.9L44.7 99.9L47.3 98.3L48.7 97.7L51.7 96.6L54.8 96L57.9 95.7L62.6 95.8L68.8 96.7L76.2 98.7L82 100.8L89.1 103.9L100.1 109.6L108 114.4L115.6 119.4L126.6 127.5L131.6 131.7" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M80.9 100.2L72.3 100.7L74.3 94.8Z" fill="var(--muted)"/><path d="M139.4 272.7L131.2 256.6L124 241.9L113.4 219.3L106.8 204.2L99.1 185.3L94.5 172.6L89.6 156.5L88 150.2L86.7 143.8L86.2 140.5L85.6 132.7L85.8 128L86.3 124.9L87.2 122L88.7 119.2L90.8 117L92.1 116.2L95 115.2L98 114.9L101.1 115.2L104 115.8L106.9 116.7L113.9 119.8L117.9 122L123 125.2L129.1 129.6L131.6 131.7" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M98.7 184.1L104.5 190.4L98.7 192.7Z" fill="var(--muted)"/><path d="M236.9 272.9L192.6 216.8L170.4 188L155.8 168.6L144.6 153.2L137.6 143.1L133.5 136.7L132 134L131.4 132.7L131.5 131.7" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M165.4 181.3L172.7 185.8L167.8 189.6Z" fill="var(--muted)"/><path d="M228.1 -9.6L236.9 14.7L243.5 34.6L247.4 47.3L250.8 59.1L254.8 74.6L257.2 85.1L260.1 100.2L262.1 115L262.7 122.2L263 129.3L263 135.7L262.7 140.8L262.2 145.8L261.4 150.6L260.2 155.4L258 161.5L255.8 165.9L253 169.8L251.9 171L249.7 173.1L247.1 175.1L243 177.4L238.8 178.9L235.6 179.6L232.3 180L227.4 180.2L220.9 179.7L216.1 178.9L211.4 177.8L202.4 174.9L195.1 172.1L188 168.9L179.6 164.6L172.8 160.8L162.2 154.3L152.1 147.5L141.1 139.4L132.4 132.3" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M182.1 165.9L190.6 166.7L187.9 172.3Z" fill="var(--muted)"/><path d="M-15.1 -15.1L279.1 279.1" stroke="var(--plum)" stroke-width="2.2" stroke-dasharray="7 5" fill="none"/><path d="M184.8 184.8L194.2 188.9L188.9 194.2ZM79.2 79.2L69.8 75.1L75.1 69.8Z" fill="var(--plum)"/><path d="M218.7 132L218.4 138.4L217.8 143.2L217.1 146.4L215.6 150.9L214.2 153.8L212.5 156.4L210.4 158.7L209.2 159.7L207.9 160.7L205.2 162.1L202.3 163.1L199.2 163.7L196.1 163.9L192.9 163.8L189.8 163.4L183.8 162.1L177.9 160.2L173.6 158.5L168 155.9L158.4 150.7L149.4 145.1L135.9 135.3L132.4 132.3" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="218.7" cy="132" r="4" fill="var(--move)"/><path d="M215.6 152.2L214.4 142.0L221.6 143.8Z" fill="var(--move)"/></g><circle cx="132" cy="132" r="4" fill="var(--ink)"/><text x="257" y="126" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">y</text><text x="138" y="17" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y′</text></g></svg><div class="lab">a stable improper node</div></div>
<div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="264" height="220" viewBox="0 0 264 220" role="img" aria-label="The solution of y&#x27;&#x27; + a y&#x27; + y = 0 with a = 3: it creeps back" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip33-damp40"><rect x="46" y="12" width="206" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M97.5 12L97.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="97.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M149 12L149 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="149" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">8</text><path d="M200.5 12L200.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="200.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">12</text><path d="M252 12L252 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="252" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">16</text><path d="M46 178.4L252 178.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="182.4" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 139.7L252 139.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="143.7" fill="var(--muted)" font-size="12.5" text-anchor="end">−0.5</text><path d="M46 101L252 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 62.3L252 62.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="66.3" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 23.6L252 23.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="27.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 101L252 101" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="206" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip33-damp40)"><path d="M46 23.6L47 23.8L48 24.4L49.4 25.7L50.9 27.5L53.8 31.8L61.1 43.8L67.5 53.3L73.8 61.4L77.2 65.2L81.1 69.1L87 74.2L93.8 79.1L98.2 81.8L102.1 83.9L106.5 86L112.4 88.4L122.6 91.7L128.5 93.2L134.8 94.5L144.1 96.1L159.3 97.9L177.3 99.2L196.4 100L225.2 100.6L252 100.8" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="247" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g></svg><div class="lab">a = 3: overdamped, slower than a = 2</div></div>
<div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="264" height="264" viewBox="0 0 264 264" role="img" aria-label="The same solution in the plane of position and velocity, among other orbits" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="pc40-damp50"><rect x="2" y="2" width="260" height="260"/></clipPath></defs><rect x="2" y="2" width="260" height="260" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><path d="M2 132L262 132M132 2L132 262" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><g clip-path="url(#pc40-damp50)"><path d="M12.5 10.1L17.5 19.9M12.2 36.2L17.8 45.8M11.5 62.8L18.5 71.2M9.5 93L20.5 93M14.1 124.4L15.9 113.6M15.5 150.5L14.5 139.5M15.9 176.4L14.1 165.6M16.1 202.4L13.9 191.6M16.2 228.4L13.8 217.6M16.3 254.3L13.7 243.7M38.7 10L43.3 20M38.5 36.1L43.5 45.9M38.1 62.3L43.9 71.7M36.4 89.9L45.6 96.1M39.7 124.3L42.3 113.7M41.5 150.5L40.5 139.5M42 176.4L40 165.6M42.2 202.4L39.8 191.6M42.3 228.3L39.7 217.7M42.4 254.3L39.6 243.7M64.9 9.9L69.1 20.1M64.8 36L69.2 46M64.5 62.1L69.5 71.9M63.7 88.6L70.3 97.4M64.5 123.9L69.5 114.1M67.7 150.5L66.3 139.5M68.2 176.4L65.8 165.6M68.3 202.3L65.7 191.7M68.4 228.3L65.6 217.7M68.5 254.3L65.5 243.7M91.1 9.9L94.9 20.1M91 35.9L95 46.1M90.9 61.9L95.1 72.1M90.5 88.1L95.5 97.9M87.5 119L98.5 119M93.9 150.4L92.1 139.6M94.3 176.3L91.7 165.7M94.5 202.3L91.5 191.7M94.5 228.3L91.5 217.7M94.6 254.3L91.4 243.7M117.2 9.8L120.8 20.2M117.2 35.8L120.8 46.2M117.2 61.8L120.8 72.2M117.1 87.9L120.9 98.1M116.5 114.1L121.5 123.9M120.3 150.3L117.7 139.7M120.6 176.3L117.4 165.7M120.6 202.2L117.4 191.8M120.7 228.2L117.3 217.8M120.7 254.2L117.3 243.8M143.3 9.8L146.7 20.2M143.3 35.8L146.7 46.2M143.4 61.8L146.6 72.2M143.4 87.7L146.6 98.3M143.7 113.7L146.3 124.3M147.5 149.9L142.5 140.1M146.9 176.1L143.1 165.9M146.8 202.2L143.2 191.8M146.8 228.2L143.2 217.8M146.8 254.2L143.2 243.8M169.4 9.7L172.6 20.3M169.5 35.7L172.5 46.3M169.5 61.7L172.5 72.3M169.7 87.7L172.3 98.3M170.1 113.6L171.9 124.4M176.5 145L165.5 145M173.5 175.9L168.5 166.1M173.1 202.1L168.9 191.9M173 228.1L169 217.9M172.9 254.1L169.1 243.9M195.5 9.7L198.5 20.3M195.6 35.7L198.4 46.3M195.7 61.7L198.3 72.3M195.8 87.6L198.2 98.4M196.3 113.5L197.7 124.5M199.5 140.1L194.5 149.9M200.3 175.4L193.7 166.6M199.5 201.9L194.5 192.1M199.2 228L194.8 218M199.1 254.1L194.9 243.9M221.6 9.7L224.4 20.3M221.7 35.7L224.3 46.3M221.8 61.6L224.2 72.4M222 87.6L224 98.4M222.5 113.5L223.5 124.5M224.3 139.7L221.7 150.3M227.6 174.1L218.4 167.9M225.9 201.7L220.1 192.3M225.5 227.9L220.5 218.1M225.3 254L220.7 244M247.7 9.7L250.3 20.3M247.8 35.6L250.2 46.4M247.9 61.6L250.1 72.4M248.1 87.6L249.9 98.4M248.5 113.5L249.5 124.5M249.9 139.6L248.1 150.4M254.5 171L243.5 171M252.5 201.2L245.5 192.8M251.8 227.8L246.2 218.2M251.5 253.9L246.5 244.1" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M228.3 -9.1L236.9 23.5L244.6 55.7L248.4 73.6L250.7 85.7L253 99.7L254.1 107.9L255.1 116.8L255.8 128.3L255.8 134.8L255.4 141.3L254.8 146L253.7 150.7L252.1 155.1L250.6 157.9L248.7 160.4L246.5 162.5L243.9 164.1L241 165.2L236.5 166L232 166L224.4 165L216.9 163.2L212.4 161.9L197.9 157L173.5 147.9L132.5 132.2" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M187.5 153.1L196.0 153.0L193.9 158.8Z" fill="var(--muted)"/><path d="M195.1 -9.3L202.4 16.2L208.1 37.3L213.1 56.9L218 78L221.7 96.5L224.6 115.5L225.6 128.7L225.6 135.3L225 141.7L224.8 143.2L223 149.2L222.3 150.6L220.6 153.1L218.4 155.2L215.7 156.7L212.7 157.5L211.2 157.7L205.2 157.5L200.6 156.7L191.8 154.3L184.6 151.9L164.6 144.5L132.5 132.2" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M188.4 153.3L197.0 152.6L195.2 158.5Z" fill="var(--muted)"/><path d="M127.1 -8.8L135.6 16.6L145.4 46.9L151.5 66.5L156.4 83.1L159 92.4L163.8 111.8L166.1 124.3L166.7 131.9L166.3 136.5L165.9 137.9L165.2 139.3L164.2 140.4L162.9 141.2L161.4 141.5L158.4 141.3L154 140.2L145.5 137.2L132.5 132.2" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M153.8 74.4L148.6 67.7L154.5 65.9Z" fill="var(--muted)"/><path d="M41 -9.2L56.3 26.5L74.1 65.9L81.4 81L86.6 91.1L91.3 99.6L95.3 106.3L97.9 110.3L102.6 116.3L104.7 118.5L108.2 121.5L112 123.9L114.7 125.2L118.9 127L131.5 131.8" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M86.7 91.3L80.3 85.6L85.8 82.8Z" fill="var(--muted)"/><path d="M-8.4 113.5L-7.2 108.8L-6 105.8L-4.6 103L-2.8 100.3L0.5 97.1L1.8 96.2L4.5 94.8L9 93.4L13.6 92.9L19.8 93.2L25.8 94.1L33.4 95.9L42.3 98.5L49.6 101L72.6 109.3L131.5 131.8" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M75.8 110.6L67.3 110.7L69.4 104.9Z" fill="var(--muted)"/><path d="M35.7 273.1L27.1 240.5L19.4 208.3L15.6 190.4L13.3 178.3L11 164.3L9.9 156.1L8.9 147.2L8.2 135.7L8.2 129.2L8.6 122.7L9.2 118L10.3 113.3L11.9 108.9L13.4 106.1L15.3 103.6L17.5 101.5L20.1 99.9L23 98.8L27.5 98L32 98L39.6 99L47.1 100.8L51.6 102.1L66.1 107L90.5 116.1L131.5 131.8" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M76.5 110.9L68.0 111.0L70.1 105.2Z" fill="var(--muted)"/><path d="M68.9 273.3L61.6 247.8L55.9 226.7L50.9 207.1L46 186L42.3 167.5L39.4 148.5L38.4 135.3L38.4 128.7L39 122.3L39.2 120.8L40 117.8L41 114.8L42.5 112.1L43.4 110.9L45.6 108.8L48.3 107.3L51.3 106.5L52.8 106.3L58.8 106.5L63.4 107.3L72.2 109.7L79.4 112.1L99.4 119.5L131.5 131.8" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M75.6 110.7L67.0 111.4L68.8 105.5Z" fill="var(--muted)"/><path d="M136.9 272.8L128.4 247.4L118.6 217.1L112.5 197.5L107.6 180.9L105 171.6L100.2 152.2L97.9 139.7L97.3 132.1L97.7 127.5L98.1 126.1L98.8 124.7L99.8 123.6L101.1 122.8L102.6 122.5L105.6 122.7L110 123.8L118.5 126.8L131.5 131.8" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M110.2 189.6L115.4 196.3L109.5 198.1Z" fill="var(--muted)"/><path d="M223 273.2L207.7 237.5L189.9 198.1L182.6 183L177.4 172.9L172.7 164.4L168.7 157.7L166.1 153.7L161.4 147.7L159.3 145.5L155.8 142.5L152 140.1L149.3 138.8L145.1 137L132.5 132.2" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M177.3 172.7L183.7 178.4L178.2 181.2Z" fill="var(--muted)"/><path d="M272.4 150.5L271.2 155.2L270 158.2L268.6 161L266.8 163.7L263.5 166.9L262.2 167.8L259.5 169.2L255 170.6L250.4 171.1L244.2 170.8L238.2 169.9L230.6 168.1L221.7 165.5L214.4 163L191.4 154.7L132.5 132.2" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.7"/><path d="M188.2 153.4L196.7 153.3L194.6 159.1Z" fill="var(--muted)"/><path d="M57.8 -62.3L206.2 326.3" stroke="var(--plum)" stroke-width="2.2" stroke-dasharray="7 5" fill="none"/><path d="M158.6 201.7L165.5 209.3L158.6 212.0ZM105.4 62.3L98.5 54.7L105.4 52.0Z" fill="var(--plum)"/><path d="M-62.3 57.8L326.3 206.2" stroke="var(--plum)" stroke-width="2.2" stroke-dasharray="7 5" fill="none"/><path d="M201.7 158.6L212.0 158.6L209.3 165.5ZM62.3 105.4L52.0 105.4L54.7 98.5Z" fill="var(--plum)"/><path d="M218.7 132L218.4 138.4L217.7 143.1L216.4 147.5L215 150.3L213 152.6L210.5 154.4L207.6 155.4L204.6 155.8L201.5 155.8L194 154.5L183.8 151.5L160.9 143.1L132.5 132.2" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="218.7" cy="132" r="4" fill="var(--move)"/><path d="M215.8 150.4L214.7 140.1L221.9 142.0Z" fill="var(--move)"/></g><circle cx="132" cy="132" r="4" fill="var(--ink)"/><text x="257" y="126" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">y</text><text x="138" y="17" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y′</text></g></svg><div class="lab">a stable proper node</div></div>
</div><figcaption>\(y''+ay'+y=0\), released from \(y(0)=1\) at rest. Left: position against time, with the envelope dotted. Right: the same motion in the plane of position and velocity.</figcaption></figure>

**So:** \(a=0\): ellipse ([8.3](#s2-c4)) · \(0\lt a\lt2\): spiral · \(a=2\): fastest return without crossing · \(a\gt2\): slow creep back

### 讲解: 阻尼变大时会发生什么
阻尼 \(a\) 从小到大。每一行先画位置随时间的变化，再画同一个运动的相图。

- \(a=0\)（没有画出）：简谐运动，位置是余弦，相图是闭合的圆，顺时针。
- \(a\) 从 0 增大到 2：振幅衰减得越来越快（虚线包络 \(e^{-at/2}\)），相图从圆变成向内的螺旋。
- \(a=2\)：临界阻尼，曲线不再穿过 0 线。
- \(a\gt2\)：过阻尼，回到 0 反而更慢了，相图是结点。可以对比 \(a=2\) 和 \(a=3\) 时 \(y\) 回到 0 附近的时间。

## [copy] In your notebook | 8.8 · the lecture in short
### Spring y″ + ay′ + ω²y = 0
\(a=0\) :: \(c_1\cos\omega t+c_2\sin\omega t=A\sin(\omega t+\varphi)\)
\(a\lt2\omega\) :: underdamped, period \(\displaystyle\frac{4\pi}{\sqrt{4\omega^2-a^2}}\)
\(a=2\omega\) :: critically damped
\(a\gt2\omega\) :: overdamped

### The main points
- IVP: \(y(0)\) and \(y'(0)\); differentiate the general solution first
- \(A=\sqrt{c_1^2+c_2^2}\); \(\varphi\) from both \(\sin\varphi\) and \(\cos\varphi\)
- phase portrait of a spring: \((y,y')\) plane, clockwise

## Before you go on | what you should be able to do
- 三种根的情况下都能解带 \(y(0)\)、\(y'(0)\) 的初值问题。
- 画出简谐运动的相图，说明为什么是顺时针。
- 把 \(c_1\cos\omega t+c_2\sin\omega t\) 化成 \(A\sin(\omega t+\varphi)\)，象限正确。
- 根据 \(a\) 和 \(2\omega\) 判断阻尼类型，并写出对应的通解和相图类型。

## [practice] Check yourself | try first, then open the answer
? What kind of damping does \(y''+4y'+9y=0\) describe? | ★
: \(\omega=3\), \(a=4\lt2\omega=6\): underdamped. Roots \(-2\pm i\sqrt5\); a stable spiral in the \((y,y')\) plane.

**思路** 比较 \(a\) 和 \(2\omega\)，或者直接看判别式 \(16-36\lt0\)。

? Write \(\cos2t+\sqrt3\sin2t\) as \(A\sin(2t+\varphi)\). | ★★
: \(A\sin\varphi=1\), \(A\cos\varphi=\sqrt3\) ⇒ \(A=2\); \(\sin\varphi=\frac12\), \(\cos\varphi=\frac{\sqrt3}2\) ⇒ \(\varphi=\frac\pi6\).

\[\cos2t+\sqrt3\sin2t=2\sin\!\Big(2t+\frac\pi6\Big)\]

**思路** \(c_1\) 是 \(\cos\) 的系数，对应 \(A\sin\varphi\)；两个值都正，第一象限。

? Solve \(y''+9y=0\), \(y(0)=1\), \(y'(0)=-3\), and write the answer in sinusoidal form. | ★★
: \(y=c_1\cos3t+c_2\sin3t\); \(c_1=1\), \(3c_2=-3\) ⇒ \(c_2=-1\): \(y=\cos3t-\sin3t\).

\(A=\sqrt2\); \(\sin\varphi=\frac1{\sqrt2}\gt0\), \(\cos\varphi=-\frac1{\sqrt2}\lt0\) ⇒ quadrant II, \(\varphi=\frac{3\pi}4\).

\[y=\sqrt2\,\sin\!\Big(3t+\frac{3\pi}4\Big)\]

**思路** 和 [8.5](#s2-c6) 一样要看象限。最后代 \(t=0\) 检查：\(\sqrt2\sin\frac{3\pi}4=1\) ✓。

? An underdamped spring \(y''+4y'+\omega^2y=0\) has period \(\pi\). Find \(\omega\). Then for the undamped spring with \(y(0)=1\), \(y'(0)=2\sqrt2\), find the amplitude and phase. | ★★★
: Roots \(-2\pm i\sqrt{\omega^2-4}\). Period \(\frac{2\pi}{\sqrt{\omega^2-4}}=\pi\) ⇒ \(\omega^2=8\), \(\omega=2\sqrt2\).

Undamped: \(y=A\sin(2\sqrt2t+\varphi)\): \(A\sin\varphi=1\), \(2\sqrt2A\cos\varphi=2\sqrt2\) ⇒ \(A\cos\varphi=1\).

\(A=\sqrt2\), \(\varphi=\frac\pi4\):

\[y=\sqrt2\,\sin\!\Big(2\sqrt2\,t+\frac\pi4\Big)\]

**思路** [9.1](#s3-c2) 的同型题。周期是 \(\frac{2\pi}{\text{根的虚部}}\)。
