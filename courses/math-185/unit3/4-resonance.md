# Superposition and resonance | Lecture 10 · 外力、叠加与共振

## The plan of this lecture | 10.0
- **Question:** What about forcing like \(te^{6t}\), \(\cos2t\), sums of these, or forcing that matches a homogeneous solution?

1. warm-up: \(te^{6t}\)
2. periodic forcing: guess both cos and sin
3. the complex way: cos and sin at once
4. superposition: split \(f\), add the answers
5. overlap with \(y_h\): multiply by \(t\)
6. the table of guesses
7. resonance: overlap at a complex root
8. a double overlap: \(t^2\)

### 讲解: 这一讲的思路
这一讲把待定系数法补完整。前三张卡片扩展“能猜的外力”：指数乘多项式、三角函数。然后是两个原则：叠加原理让我们把复杂的外力拆开分别处理；“重合就乘 \(t\)”处理猜测失效的情况。最后看重合在物理上的意义：共振。

学完以后，常系数方程配上指数、多项式、三角函数及它们的乘积和组合，都能解了。

## Warm-up: \(y''-2y'-15y=te^{6t}\) | 10.1 ★★
- **Guess:** \(y_p=(A+Bt)\,e^{6t}\) (because differentiating \(te^{6t}\) gives \(e^{6t}\) and \(te^{6t}\))

① derivatives

\[\begin{aligned}y_p'&=(B+6A+6Bt)\,e^{6t}\\y_p''&=(12B+36A+36Bt)\,e^{6t}\end{aligned}\]

② collect \(y_p''-2y_p'-15y_p\):

\(e^{6t}\): \(12B+36A-2B-12A-15A\) \(=9A+10B\)

\(te^{6t}\): \(36B-12B-15B=9B\)

③ match with \(0\cdot e^{6t}+1\cdot te^{6t}\): \(9B=1\), \(9A+10B=0\)

!copy **Particular solution:** \(y_p=\Big(-\frac{10}{81}+\frac t9\Big)e^{6t}\)

**So:** \(y=y_p+c_1e^{5t}+c_2e^{-3t}\)

### 讲解: 同次数的多项式乘同一个指数
外力是多项式乘指数，猜测就是“同次数的完整多项式乘同一个指数”。它结合了上一讲的两种猜测。

计算时把 \(e^{6t}\) 提出来，只处理括号里的多项式，按 \(1\) 和 \(t\) 两种项分别比较。右边没有单独的 \(e^{6t}\) 项，所以它的系数要等于 0。最后的 \(A=-\frac{10}{81}\) 由 \(9A=-10B=-\frac{10}9\) 得到。

## Example 1: \(y''-2y'-15y=377\cos2t\) | 10.2 ★★ · lecture notes
- **Guess:** \(y_p=A\cos2t+B\sin2t\) (because derivatives of \(\cos\) produce \(\sin\))

① \(y_p'=-2A\sin2t+2B\cos2t\), \(y_p''=-4y_p\)

② collect:

\[\begin{aligned}&(-19A-4B)\cos2t\\&+(4A-19B)\sin2t\end{aligned}\]

③ match with \(377\cos2t+0\sin2t\):

\[\begin{aligned}-19A-4B&=377\\4A-19B&=0\end{aligned}\]

!copy **Particular solution:** \(y_p=-19\cos2t-4\sin2t\)

**Careful:** \(f\) has only \(\cos\), but the guess needs \(\sin\) too. Also the notes (p. 50) say the \(\cos2t\) coefficient should be 1: it is 377.

### 讲解: 余弦和正弦要一起猜
三角函数外力的猜测必须**同时包含 \(\cos\) 和 \(\sin\)**，因为 \(-2y'\) 这一项会把 \(\cos\) 变成 \(\sin\)。只猜 \(A\cos2t\) 会得到无解的方程组。

② 的整理：\(\cos2t\) 的系数来自 \(y_p''\) 的 \(-4A\)、\(-2y_p'\) 的 \(-4B\)、\(-15y_p\) 的 \(-15A\)；\(\sin2t\) 的系数来自 \(-4B\)、\(+4A\)、\(-15B\)。解方程组：第二个式子给 \(A=\frac{19}4B\)，代入第一个得 \(B=-4\)、\(A=-19\)。377 就是为了让答案是整数（\(377=19^2+4^2\)）。

## The complex way | 10.3 ★★
- **Idea:** \(377\cos2t=\mathrm{Re}\,(377e^{2it})\): solve with \(377e^{2it}\), then take Re

① guess \(y_p=Ke^{2it}\), \(K\) complex: each \(\frac d{dt}\) multiplies by \(2i\)

\[\big((2i)^2-2(2i)-15\big)K=377\]

② \((-19-4i)\,K=377\) ⇒ multiply by the conjugate:

\[K=\frac{377(-19+4i)}{19^2+4^2}=-19+4i\]

③ expand \((-19+4i)(\cos2t+i\sin2t)\):

\[\begin{aligned}&(-19\cos2t-4\sin2t)\\&+i\,(4\cos2t-19\sin2t)\end{aligned}\]

!copy **Two answers from one computation:** forcing \(377\cos2t\) ⇒ \(y_p=\) Re \(=-19\cos2t-4\sin2t\) forcing \(377\sin2t\) ⇒ \(y_p=\) Im \(=4\cos2t-19\sin2t\)

- **Why:** the equation has real coefficients, so Re and Im of a complex solution solve it with Re and Im of the forcing ([5.4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s2-c6))

### 讲解: 一次算出两个特解
复指数求导比三角函数简单：每求一次导就乘一次 \(2i\)。所以把 \(\cos2t\) 看成 \(e^{2it}\) 的实部，先解复数外力的方程，再取实部。

讲义的做法是猜 \((A+iB)e^{2it}\)，比较实部、虚部得到两个方程。上面用的是等价的捷径：代入后系数就是特征多项式在 \(r=2i\) 处的值 \(-19-4i\)，直接相除，用共轭化简。

额外的好处：同一个复数特解，取虚部就是外力为 \(377\sin2t\) 时的特解，一次算出两个。

## Superposition | 10.4
!copy **Principle of superposition:** \(T(y_1)=f\) and \(T(y_2)=g\) ⇒ \(T(y_1+y_2)=f+g\)

(because \(T\) is linear ([4.1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s1-c2)); likewise \(c_1y_1+c_2y_2\) answers \(c_1f+c_2g\))

① example: \(y''-2y'-15y\) \(=te^{6t}+377\cos2t\)

② add the answers of [10.1](#s4-c2) and [10.2](#s4-c3):

\[\begin{aligned}y_p={}&\Big(-\frac{10}{81}+\frac t9\Big)e^{6t}\\&-19\cos2t-4\sin2t\end{aligned}\]

**So:** split \(f\) into pieces, find a \(y_p\) for each, add; then add \(y_h\) once

### 讲解: 外力拆开，特解相加
叠加原理是线性的直接推论：外力是几项之和时，每一项单独找一个特解，加起来就是总的特解。这样复杂的外力就能拆成表格里的标准形式逐个处理。

注意齐次解只加一次，不是每个小题都加一份。

## When the guess is a homogeneous solution | 10.5 ★★
- **Problem:** \(y''-2y'-15y=e^{5t}\): 5 is a root, so \(Ae^{5t}\) is part of \(y_h\) ⇒ \(T(Ae^{5t})=0\ne e^{5t}\) for every \(A\)

① multiply the guess by \(t\): \(y_p=Ate^{5t}\) (as for repeated roots, [7.7](#s1-c8))

\[\begin{aligned}y_p'&=(A+5At)\,e^{5t}\\y_p''&=(10A+25At)\,e^{5t}\end{aligned}\]

② \(y_p''-2y_p'-15y_p=8Ae^{5t}\) (because the \(t\) terms cancel: \(25-10-15=0\))

③ \(8A=1\) ⇒ \(A=\frac18\)

!copy **Overlap rule:** if the guess solves the homogeneous equation, multiply it by \(t\); by \(t^2\) if it is a double root

**So:** \(y_p=\frac18te^{5t}\)

**Careful:** the notes (p. 53) write \(y_p''-2y_p'=15y_p\); it is \(y_p''-2y_p'-15y_p\).

### 讲解: 唯一的陷阱：重合
这是待定系数法唯一的陷阱。外力 \(e^{5t}\) 本身就是齐次方程的解，代入左边得 0，不管 \(A\) 取多少都不可能等于 \(e^{5t}\)。

办法和重根时一样：乘一个 \(t\)。代入后，含 \(te^{5t}\) 的项一定会抵消（因为 5 是特征根），剩下的常数项决定 \(A\)。

所以做题顺序一定是先求齐次解、看清特征根，再决定猜测。外力是 \(e^{kt}\) 时：\(k\) 不是根，猜 \(Ae^{kt}\)；\(k\) 是单根，猜 \(Ate^{kt}\)；\(k\) 是重根，猜 \(At^2e^{kt}\)。对 \(\cos\omega t\) 同样适用，那时要看 \(i\omega\) 是不是根，见 [10.7](#s4-c8)。

## The table of guesses | 10.6
| Forcing \(f(t)\) | Guess \(y_p\) |
|---|---|
| \(e^{kt}\) | \(Ae^{kt}\) |
| polynomial of degree \(n\) | \(A_0+\dots+A_nt^n\) |
| \(t^ne^{kt}\) | (degree-\(n\) polynomial)\(\,e^{kt}\) |
| \(\cos\omega t\) or \(\sin\omega t\) | \(A\cos\omega t+B\sin\omega t\) or \(Ke^{i\omega t}\), then Re / Im |
| \(e^{\alpha t}\cos\beta t\) | \(e^{\alpha t}(A\cos\beta t+B\sin\beta t)\) |
| a sum | one guess per piece ([10.4](#s4-c5)) |

!copy **Then check overlap:** exponent \(k\) (or \(i\omega\), \(\alpha+i\beta\)) is a root of \(r^2+ar+b\) ⇒ multiply by \(t\); a double root ⇒ \(t^2\)

### 讲解: 规律只有一条
这张表要背。规律只有一条：猜测要包括外力求导后能产生的所有项。表中倒数第二行（指数乘三角函数）讲义没有单独举例，但它就是复指数 \(e^{(\alpha+i\beta)t}\) 的实部，方法和 [10.3](#s4-c4) 一样。

写猜测之前先看特征根是否重合，这一步最容易忘。

## Resonance | 10.7 ★★★
- **Given:** \(y''+4y=\cos\omega t\), \(y(0)=y'(0)=0\); natural frequency 2 (roots \(\pm2i\))

① \(\omega\ne2\): guess \(K\cos\omega t\) ⇒ \((4-\omega^2)K=1\); then fit the initial values

\[y=\frac{\cos\omega t-\cos2t}{4-\omega^2}\quad\text{(bounded)}\]

② \(\omega=2\): \(2i\) is a root ⇒ overlap ⇒ guess \(t(A\cos2t+B\sin2t)\)

\[y=\tfrac14\,t\sin2t\quad\text{(grows without bound)}\]

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="513" viewBox="0 0 360 513" role="img" aria-label="Solutions of y&#x27;&#x27; + 4y = cos(wt) from rest: bounded for w = 1, growing without bound for w = 2" font-size="13" fill="var(--ink)"><text x="180" y="13" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">forcing frequency 1: bounded</text><g transform="translate(0 20)"><defs><clipPath id="clip41-reson0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">5</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">10</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">15</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">20</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">25</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">30</text><path d="M46 190L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="194" fill="var(--muted)" font-size="12.5" text-anchor="end">−8</text><path d="M46 145.5L348 145.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="149.5" fill="var(--muted)" font-size="12.5" text-anchor="end">−4</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 56.5L348 56.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="60.5" fill="var(--muted)" font-size="12.5" text-anchor="end">4</text><path d="M46 12L348 12" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="16" fill="var(--muted)" font-size="12.5" text-anchor="end">8</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip41-reson0)"><path d="M46 101L55.4 97.6L62.3 95.6L69.1 94.2L75.4 93.6L81.7 93.7L84.8 94L90 94.9L99.5 97.5L108.9 100.9L111 100.4L119.9 97.2L126.7 95.3L133 94.1L138.3 93.6L143.5 93.6L147.2 93.9L155.1 95.3L164 97.9L172.4 100.9L172.9 100.9L180.7 98L189.1 95.5L194.9 94.3L201.7 93.6L206.4 93.6L211.2 94L217.4 95.1L226.9 97.8L235.8 101L245.2 97.6L253.6 95.2L258.9 94.2L265.2 93.6L271.5 93.7L279.3 94.8L286.7 96.7L298.7 100.9L299.2 100.9L305.5 98.6L313.4 96.1L316.5 95.3L324.4 93.9L328.1 93.6L334.9 93.7L339.1 94.2L342.8 94.9L348 96.2" fill="none" stroke="var(--kaki)" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round"/><path d="M46 101L55.4 104.4L62.3 106.4L69.1 107.8L75.4 108.4L81.7 108.3L84.8 108L90 107.1L99.5 104.5L108.9 101.1L111 101.6L119.9 104.8L126.7 106.7L133 107.9L138.3 108.4L143.5 108.4L147.2 108.1L155.1 106.7L164 104.1L172.4 101.1L172.9 101.1L180.7 104L189.1 106.5L194.9 107.7L201.7 108.4L206.4 108.4L211.2 108L217.4 106.9L226.9 104.2L235.8 101L245.2 104.4L253.6 106.8L258.9 107.8L265.2 108.4L271.5 108.3L279.3 107.2L286.7 105.3L298.7 101.1L299.2 101.1L305.5 103.4L313.4 105.9L316.5 106.7L324.4 108.1L328.1 108.4L334.9 108.3L339.1 107.8L342.8 107.1L348 105.8" fill="none" stroke="var(--kaki)" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round"/><path d="M46 101L47.5 100.9L49.5 100.4L56.7 97.2L58.8 96.8L60.9 97L62.8 97.7L65 99.1L68.7 102.5L71.3 105.2L74 107.3L76 108.2L78.4 108.4L79.9 108L81.6 107.1L84.3 104.9L88.4 100.7L90.3 99.1L92.6 97.6L94.3 97L96.5 96.8L98.2 97.1L100.4 97.9L105.7 100.4L108.4 101L110.1 101L112.8 100.4L118.1 97.9L120.3 97.1L123 96.8L125.2 97.3L127.4 98.5L130.1 100.7L133.7 104.4L136.9 107.1L138.6 108L139.6 108.3L141.6 108.4L144 107.6L145.7 106.5L153 99.5L155.7 97.7L157.2 97.1L158.7 96.8L160.6 96.9L162.9 97.6L169.3 100.5L171.7 101L173.3 101L176 100.4L183.2 97.2L184.4 96.9L186.3 96.8L189.1 97.6L191.5 99.1L194.7 102L197.8 105.2L200.5 107.3L202.5 108.2L204.9 108.4L206.4 108L208.1 107.1L210.8 104.9L214.6 101L216.8 99.1L219.1 97.6L220.8 97L223 96.8L224.7 97.1L226.9 97.9L232.2 100.4L234.9 101L236.6 101L239.3 100.4L244.1 98.1L246.8 97.1L249.5 96.8L251.7 97.3L253.9 98.5L256.6 100.7L260.4 104.6L263.4 107.1L265.1 108L266.1 108.3L268.1 108.4L270.5 107.6L272.2 106.5L279.5 99.5L282.2 97.7L283.7 97.1L285.3 96.8L287.9 97.1L290.8 98.2L295.8 100.5L298.2 101L299.8 101L302.5 100.4L309.7 97.2L310.9 96.9L312.8 96.8L315.6 97.6L318 99.1L320.7 101.5L324.3 105.2L327 107.3L329 108.2L331.4 108.4L333.1 107.9L335.8 106.2L341.1 101L343.8 98.7L345.8 97.5L348 96.9" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><text x="180" y="259" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">forcing frequency 2, the natural one: resonance</text><g transform="translate(0 266)"><defs><clipPath id="clip41-reson1"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">5</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">10</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">15</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">20</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">25</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">30</text><path d="M46 190L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="194" fill="var(--muted)" font-size="12.5" text-anchor="end">−8</text><path d="M46 145.5L348 145.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="149.5" fill="var(--muted)" font-size="12.5" text-anchor="end">−4</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="105" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 56.5L348 56.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="60.5" fill="var(--muted)" font-size="12.5" text-anchor="end">4</text><path d="M46 12L348 12" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="16" fill="var(--muted)" font-size="12.5" text-anchor="end">8</text><path d="M46 101L348 101" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip41-reson1)"><path d="M46 101L348 17.6" fill="none" stroke="var(--kaki)" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round"/><path d="M46 101L348 184.4" fill="none" stroke="var(--kaki)" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round"/><path d="M46 101L48.9 100.6L52.9 99.1L55.2 98.5L57.1 98.5L58.1 98.7L59.3 99.2L61.3 100.5L67.6 106.5L69.8 107.6L71.7 107.6L73.7 106.4L75.7 104.1L77.9 100.6L80.7 95.4L83.1 91.9L84.9 90.3L85.8 90L86.6 90L87.8 90.6L89 91.8L91 95.1L93 99.8L96.3 108.6L98.3 113L99.5 114.8L100.5 115.9L101.7 116.4L102.4 116.3L103.4 115.6L104.6 114L106.6 109.5L109.3 101L112.4 90.1L114.1 85.5L115.1 83.4L116.1 82L117.1 81.3L117.8 81.3L119 82.1L119.7 83.1L121.7 87.9L124.4 98L128.5 115.6L129.7 119.5L130.7 122.1L131.7 124L132.2 124.6L133.4 125.1L134.3 124.6L135.3 123.2L136.3 120.8L137.3 117.6L139.5 108.2L143.6 86.9L145.8 78L147.3 74.1L148.3 72.8L149.4 72.6L150.4 73.6L151.4 75.6L153.4 82.9L155.1 91.4L158.7 113.4L161.4 126.8L162.4 130.3L163.4 132.6L164.1 133.5L165 133.8L165.8 133.2L167 130.8L168 127.4L169 122.9L171.2 110.1L174.3 88.3L177 72.6L178 68.5L179 65.6L179.7 64.4L180.2 63.9L180.6 63.8L181.6 64.5L182.6 66.7L183.6 70.3L184.8 76.1L186.8 89.2L191.1 122.3L193.1 134.3L194.1 138.5L194.8 140.5L195.8 142.3L196.7 142.5L197.7 141.2L198.7 138.3L199.9 132.9L200.9 126.9L202.9 111.7L206.7 79L208.7 65.3L210.4 57.9L211.4 55.6L212.3 55.1L212.8 55.4L213.8 57.4L215 62L216 67.6L218 82.9L221.8 118.8L223.8 135.4L225 142.9L226 147.5L227 150.4L227.5 151.1L228 151.3L228.9 150.5L230.1 147L231.1 142.1L232.1 135.4L234.8 111.3L238.4 73.9L240.6 56.7L242.1 49.3L243.1 46.8L243.6 46.4L244 46.4L244.5 46.9L245.2 48.4L246.2 52.4L248.2 66.1L250.4 87.5L254 128.2L256.2 147.4L257.2 153.7L258.2 157.9L258.9 159.5L259.2 159.9L259.7 160L260.3 159.5L260.8 158.4L261.8 154.5L262.8 148.5L263.8 140.5L266 117.9L269.6 74.1L271.8 52.7L272.8 45.6L273.8 40.6L274.8 38L275.4 37.6L275.7 37.7L276.2 38.4L276.9 40.3L277.9 45.2L280.1 63.2L282.1 86.5L284.7 121.1L286.4 140.8L287.9 155.1L288.9 162.1L289.9 166.7L290.6 168.3L291 168.7L291.3 168.7L292 168L292.5 166.6L293.5 161.9L294.5 154.7L295.7 143.6L297.2 125.8L301.5 67.1L303.5 45.2L305 34.3L306.2 29.8L306.7 29L307.1 28.9L307.6 29.3L308.1 30.5L309.1 34.9L310.8 48.2L312.8 71.8L316.6 127.3L318.6 152.9L319.6 162.9L320.8 171.6L321.8 176L322.3 177.1L322.8 177.5L323.2 177.3L323.7 176.4L324.7 172.2L325.9 163.8L326.9 153.8L328.9 127.7L333.2 61.7L335.2 37.5L336.9 24.7L337.9 20.9L338.4 20.2L338.8 20.2L339.3 20.8L339.8 22.3L341 28.7L342.5 42.8L344.5 69.6L348 126.4" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">t</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><path d="M6 501H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="505" fill="var(--ink)" font-size="13"><tspan font-style="italic">y</tspan>(<tspan font-style="italic">t</tspan>)</text><path d="M96 501H120" fill="none" stroke="var(--kaki)" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round"/><text x="127" y="505" fill="var(--ink)" font-size="13">envelope</text></svg>
!cap \(y''+4y=\cos\omega t\) from rest. Forced at its own frequency 2, the spring swings further with every cycle.

**So:** **resonance**: forcing at the natural frequency ⇒ amplitude \(\frac t4\to\infty\); near it: large slow beats

### 讲解: 外力正好踩在节拍上
共振是“重合就乘 \(t\)”在复根情形的物理表现。没有阻尼的弹簧固有频率是 2。外力频率不等于 2 时，特解是 \(\frac{\cos\omega t}{4-\omega^2}\)，加上满足初值的齐次解，整体有界。

外力频率恰好等于 2 时，\(\cos2t\) 本身是齐次解，猜测要乘 \(t\)，得到 \(\frac14t\sin2t\)，振幅随时间线性增长，这就是共振。

图里 \(\omega=1\) 是讲义的例子 \(\frac13(\cos t-\cos2t)\)；靠近 2 时出现“拍”，振幅慢慢变大又变小，周期越来越长、峰越来越高；等于 2 时包络变成直线 \(\pm\frac t4\)。

验证 ②：\(y=\frac14t\sin2t\) 时 \(y''=\cos2t-t\sin2t\)，所以 \(y''+4y=\cos2t\) ✓，并且 \(y(0)=y'(0)=0\)。

## Example: a double overlap, \(y''-2y'+y=e^t\) | 10.8 ★★★
① \(r^2-2r+1=(r-1)^2\) ⇒ \(y_h=(c_1+c_2t)e^t\): both \(e^t\) and \(te^t\) overlap

② guess \(y_p=At^2e^t\) (because 1 is a double root)

\[\begin{aligned}y_p'&=A(2t+t^2)\,e^t\\y_p''&=A(2+4t+t^2)\,e^t\end{aligned}\]

③ plug in, factor out \(Ae^t\):

\[\begin{aligned}&(2+4t+t^2)-2(2t+t^2)+t^2\\&=2\end{aligned}\]

so \(y_p''-2y_p'+y_p=2Ae^t\)

④ \(2A=1\) ⇒ \(A=\frac12\)

!copy **General solution:** \(y=\tfrac12t^2e^t+(c_1+c_2t)\,e^t\)

### 讲解: 二重根要乘 t²
1 是二重根，\(e^t\) 和 \(te^t\) 都是齐次解，所以猜 \(Ate^t\) 也不行，要乘 \(t^2\)。代入后 \(t\) 和 \(t^2\) 的项都抵消，只剩常数 \(2A\)。

③ 展开时把 \(e^t\) 提出来，只算方括号里的多项式。

## [copy] In your notebook | 10.9 · the lecture in short
### Particular solutions, complete method
1. \(y_h\) and the roots
2. split \(f\) into pieces (superposition)
3. each piece: guess from the table
4. overlap with a root ⇒ \(\times t\) (double root \(\times t^2\))
5. plug in, match; add all \(y_p\) and \(y_h\); then initial values

- trig forcing: both \(\cos\) and \(\sin\), or \(Ke^{i\omega t}\) and Re / Im
- resonance: \(i\omega\) a root ⇒ \(t\sin\), \(t\cos\) ⇒ unbounded

## Before you go on | what you should be able to do
- 对 \(te^{kt}\)、\(\cos\omega t\)、\(e^{\alpha t}\cos\beta t\) 型外力写出正确的猜测。
- 用复指数一次求出余弦和正弦外力的特解。
- 用叠加原理处理几项之和的外力。
- 判断猜测是否和齐次解重合，并正确乘 \(t\) 或 \(t^2\)。
- 解释共振，并解出 \(y''+4y=\cos2t\)。

## [practice] Check yourself | try first, then open the answer
? Find a particular solution of \(y''-y'-6y=e^{3t}\). | ★★
: 3 is a root ⇒ guess \(Ate^{3t}\). \(y_p'=A(1+3t)e^{3t}\), \(y_p''=A(6+9t)e^{3t}\):

\[A\big[(6+9t)-(1+3t)-6t\big]e^{3t}=5Ae^{3t}\]

\(5A=1\):

\[y_p=\tfrac15te^{3t}\]

**思路** 重合乘 \(t\)。代入后 \(t\) 的项一定抵消。

? Find a particular solution of \(y''+y=3\sin2t\). | ★
: Guess \(A\cos2t+B\sin2t\). No first derivative term, so \(y_p''+y_p=-3y_p\):

\(-3A=0\), \(-3B=3\) ⇒ \(y_p=-\sin2t\).

**思路** 没有 \(y'\) 项时 \(\cos\) 和 \(\sin\) 不混合，\(A=0\)。但一般情况下两个都要猜。

? Use complex exponentials to find a particular solution of \(y''+2y'+2y=10\cos t\). | ★★
: Solve with \(10e^{it}\): \(p(i)=i^2+2i+2=1+2i\).

\[K=\frac{10}{1+2i}=\frac{10(1-2i)}5=2-4i\]

\(\mathrm{Re}\big[(2-4i)(\cos t+i\sin t)\big]\) \(=2\cos t+4\sin t\).

\[y_p=2\cos t+4\sin t\]

**思路** [10.3](#s4-c4) 的方法：代入 \(r=i\) 得到系数，除过去，取实部。

? Solve \(y''-y=e^{2t}+t\). | ★★
: \(y_h=c_1e^t+c_2e^{-t}\). Piece by piece:

- \(e^{2t}\): \((4-1)A=1\) ⇒ \(\frac13e^{2t}\)
- \(t\): guess \(A+Bt\): \(-(A+Bt)=t\) ⇒ \(-t\)

\[y=\tfrac13e^{2t}-t+c_1e^t+c_2e^{-t}\]

**思路** 叠加原理：两项外力分开求特解再相加，齐次解只加一次。

? Solve \(y''+y=\cos2t\), \(y(0)=0\), \(y'(0)=0\). | ★★★
: \(y_p=K\cos2t\): \((1-4)K=1\) ⇒ \(K=-\frac13\).

\(y=-\frac13\cos2t+c_1\cos t+c_2\sin t\); \(y(0)=0\) ⇒ \(c_1=\frac13\); \(y'(0)=c_2=0\).

\[y=\tfrac13(\cos t-\cos2t)\]

**思路** 初值代给完整解 \(y_p+y_h\)，不是只代给 \(y_h\)。

? Write the form of the guess (do not solve): (a) \(y''-y'=5\) (b) \(y''-4y'+4y=te^{2t}\) (c) \(y''+2y'+2y=e^{-t}\cos t\) (d) \(y''+4y=t\sin2t\). | ★★
:
- (a) roots 0, 1; constants overlap ⇒ \(At\) (it gives \(y_p=-5t\))
- (b) 2 is a double root ⇒ \(t^2(A+Bt)\,e^{2t}\)
- (c) roots \(-1\pm i\) ⇒ \(t\,e^{-t}(A\cos t+B\sin t)\)
- (d) \(\pm2i\) are roots ⇒ multiply by \(t\): \[t\big[(A+Bt)\cos2t+(C+Dt)\sin2t\big]\]

**思路** 先按表写出基本猜测，再看指数（或 \(\alpha+i\beta\)）是不是特征根、几重根，决定乘 \(t\) 还是 \(t^2\)。(a) 的外力是常数 \(5=5e^{0t}\)，而 0 是特征根。
