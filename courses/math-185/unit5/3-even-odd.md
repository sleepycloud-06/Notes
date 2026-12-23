# Even, odd, sine and cosine series | Lecture 16 · 奇偶性、正弦与余弦级数

## The plan of this lecture | 16.0
- **Question:** How does symmetry save work, and what do we do when \(f\) is given only on \([0,L]\)?

1. warm-up 1: \(f=x\) on \([-\pi,\pi)\)
2. warm-up 2: \(x^2\), and \(\sum\frac1{n^2}=\frac{\pi^2}6\)
3. the even/odd shortcut
4. functions on \([0,L]\): two extensions, two series
5. example: \(4x(1-x)\) on \((0,1)\)
6. which series does a PDE need?

### 讲解: 这一讲的思路
两个热身题本身就是常考的计算，而且揭示了规律：奇函数只有正弦，偶函数只有余弦。由此得到第二个想法：PDE 里的初始条件只定义在杆上 \((0,L)\)，可以自己选择把它延拓成奇函数或偶函数，分别得到正弦级数和余弦级数。用哪个由边界条件决定。

## Warm-up 1: \(f=x\) on \([-\pi,\pi)\), \(L=\pi\) | 16.1 ★★ · lecture notes
① \(x\) is odd ⇒ every \(a_n=0\) (including \(a_0\))

② \(x\sin nx\) is even ⇒ twice the integral over \([0,\pi]\); use [T6](#s2-c2)

\[b_n=\frac2\pi\int_0^\pi x\sin nx\,dx=\frac{2(-1)^{n+1}}n\]

!copy **Fourier series:** \[\begin{aligned}x&=2\Big(\sin x-\frac{\sin2x}2\\&\quad+\frac{\sin3x}3-\cdots\Big)\end{aligned}\]

**Check:** at \(x=\pi\) (a jump from \(\pi\) to \(-\pi\)) every term is 0 = the average

### 讲解: 先判断奇偶
先判断奇偶：\(x\) 是奇函数，所以余弦系数全是 0，这一步省掉一半计算。正弦系数用 [T6](#s2-c2) 的积分 \(\int_0^\pi x\sin nx\,dx=\frac{\pi(-1)^{n+1}}n\)，再乘 \(\frac2\pi\)。

周期延拓以后，\(x\) 在 \(\pm\pi\) 处从 \(\pi\) 跳到 \(-\pi\)，是跳跃点；级数在那里等于 0，正好是平均值。下面的图可以看到这个锯齿波的部分和收敛得比较慢（系数按 \(\frac1n\) 减小）。

## Warm-up 2: \(g=x^2\) on \([-\pi,\pi)\) | 16.2 ★★ · lecture notes
① even ⇒ every \(b_n=0\)

② \(a_0=\frac2\pi\int_0^\pi x^2dx=\frac{2\pi^2}3\) ⇒ constant term \(\frac{\pi^2}3\)

③ by parts twice:

\[a_n=\frac2\pi\int_0^\pi x^2\cos nx\,dx=\frac{4(-1)^n}{n^2}\]

!copy **Fourier series:** \[x^2=\frac{\pi^2}3+\sum_{n\ge1}\frac{4(-1)^n}{n^2}\cos nx\]

④ at \(x=\pi\) (continuous), \(\cos n\pi=(-1)^n\): \(\pi^2=\frac{\pi^2}3+\sum\frac4{n^2}\)

!copy **A famous sum:** \(\sum_{n\ge1}\frac1{n^2}=\frac{\pi^2}6\)

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="513" viewBox="0 0 360 513" role="img" aria-label="Partial sums of the Fourier series of x and of x squared with n up to 5. The series of x has jumps, that of x squared does not, and converges faster" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600"><tspan font-style="italic">f</tspan> = <tspan font-style="italic">x</tspan></text><g transform="translate(0 20)"><defs><clipPath id="clip22-explore0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−3π</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2π</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−π</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">π</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2π</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">3π</text><path d="M46 164.6L348 164.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="168.6" fill="var(--muted)" font-size="12.5" text-anchor="end">−3</text><path d="M46 143.4L348 143.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="147.4" fill="var(--muted)" font-size="12.5" text-anchor="end">−2</text><path d="M46 122.2L348 122.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="126.2" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 79.8L348 79.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="83.8" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 58.6L348 58.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="62.6" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 37.4L348 37.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="41.4" fill="var(--muted)" font-size="12.5" text-anchor="end">3</text><path d="M46 101L348 101M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip22-explore0)"><path d="M46 167.6L146.1 35.1M146.7 167.6L246.8 35.1M247.3 167.6L347.5 35.1M348 167.6" fill="none" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)"/><path d="M46 101L49.1 139.8L50.7 154.2L51.2 158L52.8 165.6L53.3 167L53.9 167.8L54.4 168.1L54.9 167.8L55.4 167.1L56.5 164.5L58.1 158.5L61.7 142.8L63.8 137.2L64.9 135.9L65.4 135.5L65.9 135.4L67.5 135.8L70.6 137.7L71.7 137.7L73.3 136.5L75.4 132.7L80.6 118.6L82.7 114.8L84.3 113.4L85.3 113L88.5 113L89.5 112.8L90.6 112.2L91.6 111.1L93.2 108.6L94.8 105.1L97.9 96.9L99.5 93.4L100.5 91.6L101.6 90.3L103.1 89.2L104.2 89L107.3 89L107.9 88.8L108.4 88.6L110 87.2L112.6 82.2L115.7 73.4L117.8 68.1L119.9 64.9L121 64.3L122 64.3L123.6 65.1L124.6 65.9L126.2 66.6L127.3 66.5L128.3 65.5L129.9 62.5L131.5 57.3L135.1 41.3L136.2 37.5L137.2 34.9L138.3 33.9L138.8 34.2L139.3 35L140.4 38.3L141.4 44L142.5 52.1L144.6 74.1L148.2 121.4L149.8 139.8L151.4 154.2L152.4 161.1L153.5 165.6L154.5 167.8L155.1 168.1L155.6 167.8L156.1 167.1L157.2 164.5L159.3 156.2L161.3 146.8L162.9 141L164.5 137.2L165.5 135.9L166.1 135.5L167.1 135.4L168.2 135.8L170.8 137.5L171.3 137.7L172.4 137.7L173.4 137.1L174.5 135.8L176.6 131.4L180.7 119.8L182.8 115.6L183.9 114.2L184.9 113.4L186 113L189.1 113L190.2 112.8L191.8 111.7L193.9 108.6L199.6 94.5L201.7 90.9L202.8 89.8L203.8 89.2L204.9 89L208 89L209.1 88.6L210.1 87.8L211.2 86.4L213.3 82.2L217.4 70.6L219.5 66.2L220.6 64.9L221.6 64.3L222.7 64.3L224.3 65.1L225.8 66.2L226.9 66.6L227.9 66.5L229 65.5L230.6 62.5L231.1 61L232.7 55.2L236.8 37.5L237.9 34.9L238.4 34.2L238.9 33.9L239.5 34.2L240.5 36.4L241.6 40.9L242.6 47.8L244.2 62.2L245.8 80.6L249.4 127.9L251.5 149.9L252.6 158L253.6 163.7L254.1 165.6L255.2 167.8L255.7 168.1L256.2 167.8L256.8 167.1L257.3 166L258.9 160.7L262.5 144.7L264.1 139.5L265.7 136.5L266.7 135.5L267.8 135.4L269.4 136.1L270.4 136.9L272 137.7L273 137.7L274.1 137.1L276.2 133.9L278.3 128.6L281.4 119.8L284 114.8L285.6 113.4L286.7 113L289.8 113L290.9 112.8L291.9 112.2L293.5 110.4L295.6 106.3L299.2 96.9L300.8 93.4L302.9 90.3L304.5 89.2L305.5 89L308.7 89L310.3 88.2L311.3 87.2L313.4 83.4L318.6 69.3L320.7 65.5L322.3 64.3L323.4 64.3L326.5 66.2L328.1 66.6L328.6 66.5L329.1 66.1L330.2 64.8L332.3 59.2L335.9 43.5L337.5 37.5L338 36L339.1 34.2L339.6 33.9L340.1 34.2L340.7 35L341.7 38.3L342.8 44L344.9 62.2L348 101" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text></g><text x="180" y="259" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600"><tspan font-style="italic">f</tspan> = <tspan font-style="italic">x</tspan>²</text><g transform="translate(0 266)"><defs><clipPath id="clip23-explore1"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−3π</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2π</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−π</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">π</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2π</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">3π</text><path d="M46 175.2L348 175.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="179.2" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 145.5L348 145.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="149.5" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 115.8L348 115.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="119.8" fill="var(--muted)" font-size="12.5" text-anchor="end">4</text><path d="M46 86.2L348 86.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="90.2" fill="var(--muted)" font-size="12.5" text-anchor="end">6</text><path d="M46 56.5L348 56.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="60.5" fill="var(--muted)" font-size="12.5" text-anchor="end">8</text><path d="M46 26.8L348 26.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="30.8" fill="var(--muted)" font-size="12.5" text-anchor="end">10</text><path d="M46 175.2L348 175.2M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip23-explore1)"><path d="M46 28.8L51.2 57.7L57.5 88.2L63.8 114.1L66.4 123.6L70.6 137L74.8 148.5L76.9 153.4L80.6 160.9L83.2 165.2L85.8 168.8L87.9 171.1L90 172.9L92.1 174.2L93.7 174.8L95.8 175.2L96.9 175.2L99 174.8L101.6 173.6L103.7 172.1L105.8 170L107.9 167.5L112.1 160.9L114.2 156.8L117.3 149.8L120.5 141.6L125.2 127.1L127.3 119.9L131.5 103.9L133.6 95.1L139.9 65.7L146.7 28.8L152.4 60.4L156.6 81L161.3 101.7L167.6 125.4L171.8 138.6L173.9 144.4L176 149.8L178.6 155.7L180.7 159.9L184.9 166.8L187 169.4L189.1 171.6L190.7 172.9L192.8 174.2L194.4 174.8L196.5 175.2L199.6 174.8L201.2 174.2L203.3 172.9L204.9 171.6L207 169.4L209.1 166.8L211.2 163.6L215.4 155.7L218 149.8L222.2 138.6L226.4 125.4L232.7 101.7L234.8 92.8L239.5 70.9L243.7 49.3L247.3 28.8L254.1 65.7L260.4 95.1L262.5 103.9L266.7 119.9L268.8 127.1L273.5 141.6L277.7 152.2L281.9 160.9L285.6 166.8L288.2 170L290.3 172.1L291.4 172.9L292.9 173.9L295 174.8L297.1 175.2L298.2 175.2L300.3 174.8L301.9 174.2L305 172.1L308.2 168.8L310.3 166L313.4 160.9L315 157.9L319.2 148.5L321.8 141.6L325.5 130.5L330.2 114.1L336.5 88.2L342.8 57.7L348 28.8" fill="none" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)"/><path d="M46 39.5L46.5 39.7L47.6 40.9L49.7 46.9L51.8 56.6L57.5 89.2L59.6 99.3L61.7 107.7L63.8 114.8L69.1 130.8L74.8 148.9L76.9 154.4L79 158.9L81.1 162.4L82.7 164.5L89.5 171.8L92.1 174.3L93.7 175.4L95.8 176.1L97.4 176L99 175.4L100.5 174.3L104.2 170.7L110 164.5L112.1 161.6L114.2 157.9L116.8 151.8L118.9 145.8L122.5 134.1L129.4 113.1L131.5 105.7L133.6 96.9L135.7 86.4L141.9 51.4L144 43.4L145.1 40.9L146.1 39.7L146.7 39.5L147.7 40.2L148.8 42L150.9 49.1L153 59.4L158.7 91.9L161.3 103.7L163.4 111.4L175.5 148.9L178.1 155.7L180.7 160.8L182.8 163.8L184.9 166.3L192.8 174.3L194.4 175.4L196.5 176.1L197.5 176.1L198.6 175.8L199.6 175.4L201.2 174.3L209.1 166.3L211.2 163.8L213.3 160.8L215.9 155.7L218 150.3L220.1 144.1L230.6 111.4L232.7 103.7L235.3 91.9L241 59.4L243.1 49.1L245.2 42L246.3 40.2L247.3 39.5L247.9 39.7L248.9 40.9L250 43.4L252.1 51.4L258.3 86.4L260.4 96.9L262.5 105.7L264.6 113.1L271.5 134.1L275.1 145.8L277.7 153.1L279.8 157.9L280.9 159.9L284 164.5L292.9 173.8L295 175.4L296.6 176L298.2 176.1L300.3 175.4L301.9 174.3L304.5 171.8L310.3 165.7L312.9 162.4L315.5 157.9L317.1 154.4L319.2 148.9L324.9 130.8L330.2 114.8L332.3 107.7L334.4 99.3L336.5 89.2L342.2 56.6L344.3 46.9L346.4 40.9L347.5 39.7L348 39.5" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text></g><path d="M6 501H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="505" fill="var(--ink)" font-size="13">partial sum, n ≤ 5</text><path d="M166 501H190" fill="none" style="stroke:var(--arrow)" stroke-width="2" stroke-dasharray="6 4"/><text x="197" y="505" fill="var(--ink)" font-size="13">periodic extension</text></svg>
!cap The extension of \(x\) jumps, so its series converges slowly. That of \(x^2\) is continuous, and a few terms are enough.

### 讲解: 两次分部积分
③ 两次分部积分：\(\int x^2\cos nx\,dx\) \(=\frac{x^2\sin nx}n+\frac{2x\cos nx}{n^2}\) \(-\frac{2\sin nx}{n^3}\)。在 \([0,\pi]\) 上只有中间一项留下：\(\frac{2\pi(-1)^n}{n^2}\)，乘 \(\frac2\pi\) 得 \(\frac{4(-1)^n}{n^2}\)。

④ 选 \(x=\pi\) 是因为 \(\cos n\pi=(-1)^n\) 和系数里的 \((-1)^n\) 相乘得 1，级数变成正项级数。\(x^2\) 延拓后在 \(\pi\) 处连续，所以级数等于 \(\pi^2\)。

图里对比 \(x\) 和 \(x^2\)：\(x\) 有跳跃，系数按 \(\frac1n\) 减小，收敛慢；\(x^2\) 和 \(|x|\) 连续，系数按 \(\frac1{n^2}\) 减小，几项就很像了。

## The even/odd shortcut | 16.3
- **\(f\) even:** \(f\sin\) is odd ⇒ \(b_n=0\); \(f\cos\) is even ⇒ half the interval:

\[a_n=\frac2L\int_0^Lf(x)\cos\frac{n\pi x}L\,dx\]

- **\(f\) odd:** \(f\cos\) is odd ⇒ \(a_n=0\) (also \(a_0\)); \(f\sin\) is even:

\[b_n=\frac2L\int_0^Lf(x)\sin\frac{n\pi x}L\,dx\]

- **Neither:** split into even + odd parts, e.g. \(x+x^2\) ([practice 3.3](#s3-c10))

### 讲解: 一半的系数不用算
理由只用 [T8](#s2-c4)：奇 × 偶 = 奇，在对称区间上积分为 0；奇 × 奇 = 偶，积分等于半区间上的两倍。所以奇函数只有正弦，偶函数只有余弦和常数。

先判断奇偶性能省一半计算，也能少出错：如果算出来一个奇函数有非零的 \(a_n\)，一定是算错了。

## Functions given only on \([0,L]\) | 16.4
- **Situation:** a PDE gives \(f\) only for \(0\lt x\lt L\) (the rod); we may choose its values on \((-L,0)\)
- **Odd ext.:** ⇒ **Fourier sine series** \(\sum b_n\sin\frac{n\pi x}L\), \(b_n=\frac2L\int_0^Lf\sin\frac{n\pi x}L\)
- **Even ext.:** ⇒ **Fourier cosine series** \(\frac{a_0}2+\sum a_n\cos\frac{n\pi x}L\), \(a_n=\frac2L\int_0^Lf\cos\frac{n\pi x}L\)

**So:** both equal \(f\) on \((0,L)\); they differ outside

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="513" viewBox="0 0 360 513" role="img" aria-label="The function x on [0, L] extended as an odd function and as an even function, with the sine and the cosine partial sums" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">odd extension: sine series</text><g transform="translate(0 20)"><defs><clipPath id="clip25-ext0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−3π</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2π</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−π</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">π</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2π</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">3π</text><path d="M46 164.6L348 164.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="168.6" fill="var(--muted)" font-size="12.5" text-anchor="end">−3</text><path d="M46 143.4L348 143.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="147.4" fill="var(--muted)" font-size="12.5" text-anchor="end">−2</text><path d="M46 122.2L348 122.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="126.2" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 79.8L348 79.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="83.8" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 58.6L348 58.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="62.6" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 37.4L348 37.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="41.4" fill="var(--muted)" font-size="12.5" text-anchor="end">3</text><path d="M46 101L348 101M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip25-ext0)"><rect x="197" y="12" width="50.3" height="178" fill="var(--move)" fill-opacity="0.12" opacity="0.85"/><path d="M46 167.6L146.1 35.1M146.7 167.6L246.8 35.1M247.3 167.6L347.5 35.1M348 167.6" fill="none" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)"/><path d="M46 101L48.6 139.9L50.2 157L51.2 164.5L51.8 167L52.3 168.7L52.8 169.6L53.3 169.7L53.9 169.2L54.9 166.5L56 162.1L57.5 154.2L59.6 144.9L60.7 141.8L61.7 140.1L62.8 139.5L63.3 139.6L65.9 141.9L67 142.6L68 142.7L69.1 141.9L70.1 140.2L71.2 137.7L74.8 127L76.9 122.7L78 121.7L79 121.2L82.2 121.5L83.2 121.2L84.3 120.4L86.4 116.9L90 107.5L92.1 103.3L93.2 102L94.2 101.3L95.3 101L97.9 100.9L99 100.4L100 99.4L101.1 97.8L102.1 95.7L105.2 87.6L106.8 84L108.4 81.6L109.4 80.8L110.5 80.5L112.6 80.8L114.2 80.6L115.2 79.9L116.3 78.5L118.4 73.6L122 63L122.5 61.8L123.6 60.1L124.6 59.3L125.7 59.4L127.3 60.6L128.8 62.1L129.9 62.5L130.9 61.9L131.5 61.2L132.5 58.8L133.6 55.2L137.2 37.6L138.3 33.9L138.8 32.8L139.3 32.3L139.9 32.4L140.4 33.3L140.9 35L142.5 45L144.6 69.1L148.2 125.4L150.3 152L151.9 164.5L152.4 167L153.5 169.6L154 169.7L154.5 169.2L155.1 168.1L155.6 166.5L159.8 146.8L161.3 141.8L162.4 140.1L163.4 139.5L164 139.6L167.6 142.6L168.7 142.7L169.7 141.9L170.8 140.2L171.3 139L172.4 136.3L176 125.7L177.6 122.7L178.6 121.7L179.7 121.2L182.8 121.5L183.9 121.2L184.9 120.4L186 118.9L187.6 115.7L191.2 106.3L193.3 102.6L194.4 101.6L195.4 101.1L198 101L199.1 100.7L200.1 100L201.2 98.7L202.8 95.7L206.4 86.3L208.5 82.3L209.1 81.6L210.6 80.6L211.2 80.5L214.3 80.8L215.4 80.3L216.4 79.3L218 76.3L221.6 65.7L222.7 63L223.2 61.8L224.3 60.1L225.3 59.3L226.4 59.4L229.5 62.1L230.6 62.5L231.6 61.9L232.1 61.2L233.2 58.8L234.8 52.9L236.8 42.5L238.4 35.5L238.9 33.9L240 32.3L240.5 32.4L241.6 35L242.6 40.9L243.7 50L245.8 76.6L249.4 132.9L250.5 146.3L251.5 157L252.6 164.5L253.1 167L253.6 168.7L254.1 169.6L254.7 169.7L255.2 169.2L256.2 166.5L257.3 162.1L260.4 146.8L261.5 143.2L262.5 140.8L263.1 140.1L264.1 139.5L265.2 139.9L266.7 141.4L268.3 142.6L269.4 142.7L270.4 141.9L271.5 140.2L272 139L275.6 128.4L277.7 123.5L278.8 122.1L279.8 121.4L281.4 121.2L283.5 121.5L284.6 121.2L285.6 120.4L287.2 118L288.8 114.4L291.9 106.3L292.9 104.2L294 102.6L295 101.6L296.1 101.1L298.7 101L299.8 100.7L300.8 100L301.9 98.7L304 94.5L307.6 85.1L309.7 81.6L310.8 80.8L311.8 80.5L315 80.8L316 80.3L317.1 79.3L319.2 75L322.8 64.3L323.9 61.8L324.9 60.1L326 59.3L327 59.4L328.1 60.1L330.2 62.1L331.2 62.5L332.3 61.9L332.8 61.2L334.4 57.1L334.9 55.2L338 39.9L339.1 35.5L340.1 32.8L340.7 32.3L341.2 32.4L341.7 33.3L342.2 35L342.8 37.5L343.8 45L345.4 62.1L348 101" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text></g><text x="180" y="259" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">even extension: cosine series</text><g transform="translate(0 266)"><defs><clipPath id="clip26-ext1"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−3π</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2π</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−π</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">π</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2π</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">3π</text><path d="M46 164.6L348 164.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="168.6" fill="var(--muted)" font-size="12.5" text-anchor="end">−3</text><path d="M46 143.4L348 143.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="147.4" fill="var(--muted)" font-size="12.5" text-anchor="end">−2</text><path d="M46 122.2L348 122.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="126.2" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 79.8L348 79.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="83.8" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 58.6L348 58.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="62.6" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 37.4L348 37.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="41.4" fill="var(--muted)" font-size="12.5" text-anchor="end">3</text><path d="M46 101L348 101M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip26-ext1)"><rect x="197" y="12" width="50.3" height="178" fill="var(--move)" fill-opacity="0.12" opacity="0.85"/><path d="M46 34.4L96.3 101L146.7 34.4L197 101L247.3 34.4L297.7 101L348 34.4" fill="none" stroke-width="1.8" stroke-dasharray="6 4" style="stroke:var(--arrow)"/><path d="M46 36.7L47 36.8L48.1 37.3L49.7 38.7L50.7 39.9L52.8 42.8L57.5 50.1L59.6 52.9L67 61.8L74.8 72.9L83.8 83.9L90 93.4L92.1 96.2L94.2 98.1L96.3 98.8L97.9 98.4L99 97.7L101.6 94.9L107.3 86.1L109.4 83.2L116.3 75L124.6 63.2L133.6 52.2L141.9 39.9L144 37.7L145.6 36.8L147.2 36.7L148.8 37.3L151.4 39.9L153.5 42.8L158.7 50.8L160.8 53.6L168.2 62.5L173.9 70.7L178.1 76.3L183.4 82.5L186 86.1L190.7 93.4L192.8 96.2L194.9 98.1L197 98.8L199.1 98.1L201.2 96.2L203.3 93.4L208 86.1L210.6 82.5L215.9 76.3L220.1 70.7L225.8 62.5L234.8 51.5L240.5 42.8L243.1 39.3L245.2 37.3L246.3 36.8L247.9 36.7L248.9 37L250 37.7L252.1 39.9L260.4 52.2L269.4 63.2L277.7 75L284.6 83.2L286.7 86.1L292.4 94.9L295 97.7L296.1 98.4L297.7 98.8L299.8 98.1L301.9 96.2L304 93.4L309.7 84.6L319.2 72.9L327 61.8L334.4 52.9L336.5 50.1L342.2 41.3L343.3 39.9L344.3 38.7L345.9 37.3L347 36.8L348 36.7" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text></g><path d="M6 501H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="505" fill="var(--ink)" font-size="13">partial sum, n ≤ 6</text><path d="M166 501H190" fill="none" style="stroke:var(--arrow)" stroke-width="2" stroke-dasharray="6 4"/><text x="197" y="505" fill="var(--ink)" font-size="13">extension</text></svg>
!cap The function \(x\), given only on the shaded interval. The two series agree there and differ outside.

### 讲解: 补成奇函数或偶函数
补成奇函数（奇延拓）得到只有正弦的级数；补成偶函数（偶延拓）得到只有常数和余弦的级数。系数公式就是 [16.3](#s3-c4) 的半区间公式，不需要真的写出延拓后的函数。

图中阴影是 \(f\) 本来定义的区间。对 \(f=x\)：正弦级数重建的奇延拓是有跳跃的锯齿波；余弦级数重建的偶延拓是连续的三角波。两者在阴影里都等于 \(x\)。

## Example: \(f=4x(1-x)\) on \((0,1)\), \(L=1\) | 16.5 ★★ · lecture notes
① pieces (by parts):

\[\int_0^1x\sin n\pi x\,dx=\frac{-(-1)^n}{n\pi}\] \[\begin{aligned}&\int_0^1x^2\sin n\pi x\,dx\\&=\frac{-(-1)^n}{n\pi}+\frac{2\big((-1)^n-1\big)}{(n\pi)^3}\end{aligned}\]

② subtract and multiply by \(2\cdot4\):

!copy **Sine series coefficients:** \(b_n=\frac{16\big(1-(-1)^n\big)}{\pi^3n^3}\)

③ cosine series, the same way:

!copy **Cosine series coefficients:** \[a_0=\frac43\] \[a_n=\frac{-8\big(1+(-1)^n\big)}{\pi^2n^2}\]

Used in [14.7](#s1-c8) (heat) and [17.5](#s4-c6) (wave)

### 讲解: 正弦级数的完整计算
把 \(4x(1-x)=4x-4x^2\) 拆开，分别用分部积分。\(x\) 的积分一次分部积分，\(x^2\) 两次。② 两项相减时，\(\frac{-(-1)^n}{n\pi}\) 抵消，只剩 \(\frac{2(1-(-1)^n)}{(n\pi)^3}\)，乘 \(2\cdot4=8\) 得到结果。

结果只对奇数 \(n\) 非零：\(b_n=\frac{32}{\pi^3n^3}\)。系数按 \(\frac1{n^3}\) 减小，所以级数收敛很快（第一项就很接近抛物线）。这个结果在热方程和波动方程的例子里都会用到。

## Which series does a PDE need? | 16.6
- **Ends at 0:** \(X_n=\sin\frac{n\pi x}L\) ⇒ sine series of the initial data
- **Insulated:** \(X_n=\cos\frac{n\pi x}L\) ⇒ cosine series, with \(\frac{a_0}2\)
- **Rule:** the boundary conditions choose \(X_n\); \(X_n\) chooses the series

### 讲解: 由边界条件决定
不要背“热方程用正弦级数”，而是看 \(X_n\)：初始条件要写成 \(\sum c_nX_n\)，所以 \(X_n\) 是正弦就用正弦级数，是余弦就用余弦级数。题目直接说 “Fourier sine series” 时，就用 \(b_n=\frac2L\int_0^Lf\sin\frac{n\pi x}L\,dx\)。

## [copy] In your notebook | 16.7 · the lecture in short
### The main points
- odd \(f\): only \(b_n\); even \(f\): only \(a_n\); both with \(\frac2L\int_0^L\)
- \(f\) on \([0,L]\): odd extension → sine series; even → cosine series
- \(x^2=\frac{\pi^2}3+\sum\frac{4(-1)^n}{n^2}\cos nx\) ⇒ \(\sum\frac1{n^2}=\frac{\pi^2}6\)
- the PDE's \(X_n\) decides which series

## Before you go on | what you should be able to do
- 算出 \(x\) 和 \(x^2\) 在 \([-\pi,\pi)\) 上的傅里叶级数。
- 用奇偶性判断哪些系数为 0。
- 求 \([0,L]\) 上函数的正弦级数和余弦级数。
- 代入一点求数项级数的和。

## [practice] Check yourself | try first, then open the answer
? Find the Fourier sine series of \(f(x)=x\) on \((0,1)\). | ★
:
\[b_n=2\int_0^1x\sin n\pi x\,dx=\frac{-2(-1)^n}{n\pi}\]

Valid on \((0,1)\):

\[x=\frac2\pi\sum_{n\ge1}\frac{(-1)^{n+1}}n\sin n\pi x\]

**思路** 正弦级数用 \(\frac2L\int_0^L\)，\(L=1\)；一次分部积分。

? Find the Fourier cosine series of \(f(x)=1-x\) on \((0,1)\). | ★★
: \(a_0=2\int_0^1(1-x)\,dx=1\). By parts:

\[\begin{aligned}a_n&=2\int_0^1(1-x)\cos n\pi x\,dx\\&=\frac{2(1-(-1)^n)}{n^2\pi^2}\end{aligned}\] \[1-x=\frac12+\frac4{\pi^2}\sum_{n\text{ odd}}\frac{\cos n\pi x}{n^2}\]

**思路** 余弦级数，\(a_0\) 单独算。边界项 \((1-x)\sin n\pi x\) 在两端都是 0。

? Write down the Fourier series of \(x+x^2\) on \([-\pi,\pi)\) without integrating. | ★★
: Coefficients are linear in \(f\): add the series of [16.1](#s3-c2) and 16.2.

\[\begin{aligned}x+x^2={}&\frac{\pi^2}3+\sum_{n\ge1}\frac{4(-1)^n}{n^2}\cos nx\\&+\sum_{n\ge1}\frac{2(-1)^{n+1}}n\sin nx\end{aligned}\]

**思路** 奇部分 \(x\) 给正弦，偶部分 \(x^2\) 给余弦。
