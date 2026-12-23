# Steps and impulses | station 4 · 阶跃与冲激

## What earns the points | PS8-26, \(y''+4y'+8y=F\), zero initial values
- **2(2) step:** \(F=H(t-2)\): \(\displaystyle Y=e^{-2s}\cdot\frac{1}{s\,((s+2)^2+4)}\); with \(h(t)=\frac18\big[1-e^{-2t}(\cos2t+\sin2t)\big]\), \(y=H(t-2)\,h(t-2)\); \(y=0\) for \(t\lt2\); \(y\to\frac18\)
- **2(3) kick:** \(F=\delta(t-2)\): \(y=H(t-2)\cdot\frac12e^{-2(t-2)}\sin2(t-2)\); \(g(2)=0\), \(g'(2)=1\); \(g(t)=h'(t-2)\)
- **3:** sketch \(H(t-2)\), \(1-H(t-2)\), \(H(t-1)-H(t-3)\); \(3\) on \([1,4)\) is \(3[H(t-1)-H(t-4)]\); \(\mathcal L[H(t-c)]=\frac{e^{-cs}}s\); \(\int(t^2+1)\delta(t-2)dt=5\); \(\int_0^t\delta(\tau-c)d\tau=H(t-c)\)

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="513" viewBox="0 0 360 513" role="img" aria-label="Response of y&#x27;&#x27; + 4y&#x27; + 8y to a step and to a kick at t = 2. The step keeps y and y&#x27; continuous; the kick makes y&#x27; jump by 1" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">step force H(t − 2)</text><g transform="translate(0 20)"><defs><clipPath id="clip4-resp0"><rect x="52" y="12" width="296" height="178"/></clipPath></defs><path d="M52 12L52 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="52" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M101.3 12L101.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="101.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M150.7 12L150.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="150.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M200 12L200 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="200" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">3</text><path d="M249.3 12L249.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="249.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M298.7 12L298.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="298.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">5</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">6</text><path d="M52 166.8L348 166.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="45" y="170.8" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M52 128.1L348 128.1" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="45" y="132.1" fill="var(--muted)" font-size="12.5" text-anchor="end">0.05</text><path d="M52 89.4L348 89.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="45" y="93.4" fill="var(--muted)" font-size="12.5" text-anchor="end">0.1</text><path d="M52 50.7L348 50.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="45" y="54.7" fill="var(--muted)" font-size="12.5" text-anchor="end">0.15</text><path d="M52 166.8L348 166.8" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="52" y="12" width="296" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip4-resp0)"><path d="M52 70L348 70" stroke="var(--kaki)" stroke-width="1.8" stroke-dasharray="2 5" stroke-linecap="round" fill="none"/><path d="M52 166.8L150.7 166.8L152.2 166.4L153.2 165.8L154.8 164.4L156.8 161.7L158.4 159.2L161.5 153.1L165.6 143.6L171.7 128.1L178.9 110.7L182.5 102.9L185.6 96.8L190.2 88.8L194.3 82.9L197.9 78.6L201 75.5L204.6 72.6L206.7 71.2L209.8 69.5L212.8 68.2L216.4 67.1L220.6 66.3L225.2 65.9L231.9 65.9L242.7 66.8L262.7 68.9L282.7 70L292.5 70.2L348 70.1" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 166.8L150.7 166.8L152.7 137.1L154.8 112.4L157.3 87.8L159.4 72.6L160.9 63.5L163 54.3L164.5 49.2L165.6 46.6L167.1 43.9L168.7 42.4L170.2 42L171.2 42.3L172.8 43.4L174.3 45.3L176.4 48.9L180 57.3L183.6 67.6L194.3 102.2L197.9 113.2L201.5 123.4L204.6 131.4L208.7 140.7L212.8 148.7L216.4 154.5L220 159.3L223.6 163.1L226.7 165.8L231.3 168.7L236 170.6L240.6 171.7L246.3 172.2L251.4 172.1L257 171.6L279.1 168.6L295.1 167.2L311.5 166.6L325.9 166.5L348 166.7" fill="none" stroke="var(--plum)" stroke-width="2.3" stroke-dasharray="8 5"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text></g><text x="180" y="259" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">unit kick δ(t − 2)</text><g transform="translate(0 266)"><defs><clipPath id="clip5-resp1"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">3</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">5</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">6</text><path d="M46 157.5L348 157.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="161.5" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 125L348 125" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="129" fill="var(--muted)" font-size="12.5" text-anchor="end">0.25</text><path d="M46 92.6L348 92.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="96.6" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 60.1L348 60.1" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="64.1" fill="var(--muted)" font-size="12.5" text-anchor="end">0.75</text><path d="M46 27.6L348 27.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="31.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 157.5L348 157.5" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip5-resp1)"><path d="M46 157.5L146.7 157.5L148.2 153.7L150.3 149.4L152.4 145.8L154.5 142.9L157.7 139.7L159.3 138.6L161.9 137.3L165 136.6L167.6 136.6L170.8 137.1L176.6 139.1L182.3 141.9L193.3 147.8L199.1 150.5L205.4 153L213.8 155.5L219 156.6L225.3 157.5L232.1 158.1L238.9 158.4L253.1 158.4L272 157.9L299.8 157.5L348 157.5" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 157.5L146.1 157.5M146.7 27.6L150.3 62.7L154.5 96.3L158.7 123.2L161.3 136.9L163.4 146.3L165.5 154.4L167.6 161.3L169.7 167.1L171.8 171.9L173.9 175.8L175 177.4L176 178.8L178.1 181.1L180.7 183.1L182.8 184L184.9 184.5L187.6 184.5L189.7 184.1L191.8 183.4L194.9 182L199.1 179.6L214.3 169.3L219.5 166.2L223.2 164.3L227.9 162.2L233.7 160.1L238.4 158.8L244.7 157.6L251.5 156.8L258.9 156.4L273 156.4L295 157.1L316.5 157.5L348 157.6" fill="none" stroke="var(--plum)" stroke-width="2.3" stroke-dasharray="8 5"/><circle cx="146.7" cy="157.5" r="4.5" fill="var(--surface)" stroke="var(--plum)" stroke-width="2"/><circle cx="146.7" cy="27.6" r="4.5" fill="var(--plum)"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text></g><path d="M6 501H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="505" fill="var(--ink)" font-size="13">y(t)</text><path d="M81 501H105" fill="none" stroke="var(--plum)" stroke-width="2.3" stroke-dasharray="8 5"/><text x="112" y="505" fill="var(--ink)" font-size="13">y′(t)</text><path d="M156 501H180" fill="none" stroke="var(--kaki)" stroke-width="1.8" stroke-dasharray="2 5" stroke-linecap="round"/><text x="187" y="505" fill="var(--ink)" font-size="13">new equilibrium 1/8</text></svg>
!cap \(y''+4y'+8y\) from rest. A step changes only the acceleration at \(t=2\). A kick makes \(y'\) jump by 1.

**So:** a step keeps \(y\) and \(y'\) continuous; a kick keeps \(y\) continuous and makes \(y'\) jump by 1

Explained from the beginning: [Unit 7, section 3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit7-laplace-green.html#s3). More problems of this kind: [Unit 7, section 5](https://sleepycloud-06.github.io/Notes/courses/math-185/unit7-laplace-green.html#s5).

### 讲解: 阶跃和冲击的区别
PS8-26 第 2 题后两问是这一站的模板：同一个阻尼振子，一次加阶跃外力，一次加冲击。

上图是阶跃，下图是冲击，看 \(t=2\) 那一刻：

- **阶跃**：外力从 0 变成 1，改变的是加速度 \(y''\)。所以 \(y\) 和 \(y'\) 都连续，曲线平滑地离开 0，最后停在新的平衡位置 \(\frac18\)（令 \(y''=y'=0\) 得 \(8y=1\)）。
- **冲击**：δ 在一瞬间给了一个冲量，速度 \(y'\) 立刻从 0 跳到 1（虚线从空心点跳到实心点），位置 \(y\) 来不及变，所以 \(y\) 连续但有一个折角。之后在阻尼作用下回到 0。

还有一个关系：δ 是 \(H\) 的导数，所以对冲击的响应是对阶跃的响应的导数，\(g(t)=h'(t-2)\)。

## [copy] Review notes | the steps
### The steps (wide)
① write the force with \(H\):

- \(A\) on \([a,b)\), 0 elsewhere: \(A\big[H(t-a)-H(t-b)\big]\)
- \(f\) before \(c\), \(g\) from \(c\) on: \(f+H(t-c)\,(g-f)\)

② transform with the time shift (\(c\ge0\)):

\[\mathcal L[H(t-c)f(t-c)]=e^{-cs}F(s)\] \[\mathcal L[\delta(t-c)]=e^{-cs}\]

(for \(H(t-c)\,g(t)\), first write \(g(t)=g\big((t-c)+c\big)\) as a function of \(t-c\))

③ solve for \(Y\); group the terms by \(e^{-cs}\)

④ invert each group **without** \(e^{-cs}\) to get \(h(t)\); the group with \(e^{-cs}\) gives \(H(t-c)\,h(t-c)\)

⑤ checks at \(t=c\) and as \(t\to\infty\):

- step \(H(t-c)\): \(y\) and \(y'\) continuous (only \(y''\) jumps)
- kick \(k\,\delta(t-c)\) in \(my''+\dots\): \(y\) continuous, \(y'\) jumps by \(\frac km\)
- first order \(y'+ay=k\,\delta(t-c)\): \(y\) jumps by \(k\)

## Why these steps | 讲解
① 第二行的意思是：先写原来的 \(f\)，从时刻 \(c\) 起加上差值 \(g-f\)。例如“\(t\lt3\) 时为 2，之后为 \(-1\)”写成 \(2-3H(t-3)\)。

② 时间平移公式要求 \(f\) 本身也平移了。如果是 \(H(t-2)\,t\)，先把 \(t\) 写成 \((t-2)+2\)，这样就是 \(H(t-2)\) 乘一个关于 \(t-2\) 的函数。

③④ \(e^{-cs}\) 不参与部分分式，先把它放在一边，把剩下的部分求逆得到 \(h(t)\)，最后把 \(h\) 里所有的 \(t\) 都换成 \(t-c\)，再乘 \(H(t-c)\)。

⑤ 跳跃条件是考试的常见问法（PS8-26 第 2(3c) 题）。原理：把方程从 \(c^-\) 积到 \(c^+\)，有限的外力积分为 0，δ 的积分为 \(k\)，所以 \(m\,y'\) 跳了 \(k\)。

## Traps
- **Wrong:** \(\mathcal L[H(t-2)\,t]=\frac{e^{-2s}}{s^2}\). **Right:** \(t=(t-2)+2\) gives \(e^{-2s}\big(\frac1{s^2}+\frac2s\big)\).
- **Wrong:** \(H(t-c)\,h(t)\). **Right:** \(H(t-c)\,h(t-c)\): every \(t\) in \(h\) is shifted, including in \(e^{-2t}\).
- **Wrong:** partial fractions with \(e^{-cs}\) inside. **Right:** set \(e^{-cs}\) aside.
- **Wrong:** “\(y\) jumps at the kick”. **Right:** for second order, only \(y'\) jumps.

**Check:** \(y\) before \(c\) is the solution without the force; jump conditions at \(c\); limit = equilibrium

### 讲解: 易错点
第一条和第二条是这一站最常见的错误，都是平移没做完整。写完答案后代入 \(t=c\)，检查跳跃条件，通常就能发现问题。

## [practice] Model problems | cover the solution first
? \(y''+4y=f(t)\), \(y(0)=y'(0)=0\), where \(f=1\) for \(0\le t\lt\frac\pi2\) and \(f=0\) for \(t\ge\frac\pi2\). Find \(y\) and describe the motion for \(t\ge\frac\pi2\). | like PS8-26 2(2) · ★★★
: ① \(f=1-H\big(t-\tfrac\pi2\big)\)

② \(\displaystyle (s^2+4)\,Y=\frac{1-e^{-\pi s/2}}{s}\)

③ \(\displaystyle \frac1{s(s^2+4)}=\frac14\Big[\frac1s-\frac{s}{s^2+4}\Big]\) ⇒ \(h(t)=\frac14(1-\cos2t)\)

④ \(y=h(t)-H\big(t-\tfrac\pi2\big)\,h\big(t-\tfrac\pi2\big)\); since \(\cos(2t-\pi)=-\cos2t\):

\[\begin{aligned}y={}&\tfrac14(1-\cos2t)\\&-H\big(t-\tfrac\pi2\big)\cdot\tfrac14(1+\cos2t)\end{aligned}\]

!copy **Answer:** \[y=\begin{cases}\frac14(1-\cos2t),&0\le t\lt\frac\pi2\\-\frac12\cos2t,&t\ge\frac\pi2\end{cases}\]

**Check:** at \(t=\frac\pi2\): both pieces give \(y=\frac12\) and \(y'=0\) (step ⇒ continuous)

**So:** after the force stops, free oscillation about 0 with amplitude \(\frac12\)

**讲解** 外力在 \(\frac\pi2\) 时关掉，相当于从 1 减去一个从 \(\frac\pi2\) 开始的阶跃。

③ 部分分式：\(\frac1{s(s^2+4)}\) 的 \(\frac1s\) 系数是 \(\frac14\)（代 \(s=0\)），另一项的系数由通分得到。

④ 平移时，\(h(t-\frac\pi2)=\frac14\big(1-\cos(2t-\pi)\big)\) \(=\frac14(1+\cos2t)\)。两段相减得 \(-\frac12\cos2t\)。

检查：在接口处位置和速度都对上，符合“阶跃不会让 \(y\)、\(y'\) 跳跃”。物理上，外力推了半个周期，留下振幅 \(\frac12\) 的自由振动。[第 7 单元练习 5.10](https://sleepycloud-06.github.io/Notes/courses/math-185/unit7-laplace-green.html#s5-c5) 是推满一个周期的情况，结果完全不同。

? \(y''+2y'+2y=\delta(t-\pi)\), \(y(0)=1\), \(y'(0)=-1\). Find \(y\) and the jumps of \(y\), \(y'\) at \(t=\pi\). | like PS8-26 2(3) · ★★★
: ① transform:

\[\begin{aligned}&(s^2Y-s+1)+2(sY-1)\\&\quad+2Y=e^{-\pi s}\end{aligned}\] \[(s^2+2s+2)\,Y=(s+1)+e^{-\pi s}\]

② \(s^2+2s+2=(s+1)^2+1\):

\[Y=\frac{s+1}{(s+1)^2+1}+e^{-\pi s}\frac{1}{(s+1)^2+1}\]

③ invert; the second term shifts \(e^{-t}\sin t\) by \(\pi\):

\[\begin{aligned}y={}&e^{-t}\cos t\\&+H(t-\pi)\,e^{-(t-\pi)}\sin(t-\pi)\end{aligned}\]

(because \(\sin(t-\pi)=-\sin t\): for \(t\gt\pi\), \(y=e^{-t}\cos t-e^{\pi-t}\sin t\))

④ at \(t=\pi\): \(y\) continuous (\(y(\pi)=-e^{-\pi}\)); \(y'\) jumps from \(e^{-\pi}\) to \(e^{-\pi}+1\)

**讲解** 非零初值和外力分开处理：初值部分 \(\frac{s+1}{(s+1)^2+1}\) 给出 \(e^{-t}\cos t\)，冲击部分给出平移后的 \(e^{-t}\sin t\)。

③ 平移时 \(e^{-t}\) 也要变成 \(e^{-(t-\pi)}\)，这是常见错误。

④ \(y''\) 的系数是 1，冲击强度是 1，所以 \(y'\) 跳 1。可以直接用公式验证：\(t\lt\pi\) 时 \(y'=-e^{-t}(\cos t+\sin t)\)，在 \(\pi\) 处等于 \(e^{-\pi}\)；冲击之后多出来的那一项在 \(\pi^+\) 处的导数是 1。
