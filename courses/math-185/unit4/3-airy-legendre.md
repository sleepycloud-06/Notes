# The Airy and Legendre equations | Lecture 13 · 艾里方程与勒让德方程

## The plan of this lecture | 13.0
- **Question:** What do series give for equations with no closed-form solution?

1. warm-up: the same recursion from other starting values
2. Airy \(y''-xy=0\): an \(x^0\) equation, a jump of 3
3. the two Airy solutions
4. example: \(y''+xy=0\)
5. Legendre: one recursion for all \(n\)
6. when the series stops: polynomials
7. the grand strategy for second-order equations

### 讲解: 这一讲的思路
上一讲的方程都能用特征方程解，幂级数只是另一种做法。这一讲的方程系数里有 \(x\)，没有特征方程，幂级数是唯一的办法，而且答案可能不是任何熟悉的函数，级数本身就是答案。

勒让德方程有一个特别的现象：对整数 \(k\)，一条系数链会在某处变成 0，于是得到多项式解。

## Warm-up: \(y''-6y'+9y=0\), \(y(0)=0\), \(y'(0)=1\) | 13.1 ★★
- **Use:** the recursion of [12.6](#s2-c8) with \(a_0=0\), \(a_1=1\)

① \(a_2=\frac{6\cdot1}2-0=3\), \(a_3=\frac{6\cdot3}3-\frac{9\cdot1}6=\frac92\), …

② pattern \(\displaystyle a_n=\frac{3^{n-1}}{(n-1)!}\) for \(n\ge1\)

\[y=\sum_{n\ge1}\frac{3^{n-1}x^n}{(n-1)!}=x\sum_{m\ge0}\frac{(3x)^m}{m!}\]

!copy **Solution:** \(y=xe^{3x}\)

**Check:** the second solution for the repeated root \(r=3\)

### 讲解: 提出一个 x 再认级数
同一个递推公式，换一组初值，得到另一个解。认出级数的关键一步是提出一个 \(x\)，并令 \(m=n-1\)：剩下的正是 \(e^{3x}\) 的级数。和重根时第二个解 \(te^{3t}\) 一致。

## Airy equation \(y''-xy=0\) | 13.2
① convert with the table; \(xy\) starts at \(n=1\):

\[\begin{aligned}&\sum_{n\ge0}(n+2)(n+1)a_{n+2}\,x^n\\&\quad-\sum_{n\ge1}a_{n-1}\,x^n=0\end{aligned}\]

② \(x^0\): only the first sum has it ⇒ \(2a_2=0\) ⇒ \(a_2=0\)

③ \(x^n\), \(n\ge1\):

!copy **Recursion:** \(a_{n+2}=\frac{a_{n-1}}{(n+2)(n+1)}\)

④ the index jumps by 3: three chains

\(a_0\to a_3\to a_6\) · \(a_1\to a_4\to a_7\) · \(a_2\to a_5\to\cdots\) all 0

### 讲解: 起点不同的第一个例子
这是第一个“起点不同”的例子。\(y''\) 换指标后从 \(n=0\) 开始，\(xy=\sum a_nx^{n+1}\) 换成 \(x^n\) 后从 \(n=1\) 开始。所以 \(x^0\) 这一项只有第一个求和有，单独得到 \(a_2=0\)。漏掉这一步，就不知道 \(a_2\) 是多少。

递推里 \(a_{n+2}\) 和 \(a_{n-1}\) 下标差 3，所以系数分成三条链。第三条链从 \(a_2=0\) 出发，全是 0；另两条分别由 \(a_0\)、\(a_1\) 决定。

## The Airy solutions | 13.3
① \(a_0=1,\ a_1=0\):

\[y_1=1+\frac{x^3}{3\cdot2}+\frac{x^6}{6\cdot5\cdot3\cdot2}+\cdots\]

② \(a_0=0,\ a_1=1\):

\[y_2=x+\frac{x^4}{4\cdot3}+\frac{x^7}{7\cdot6\cdot4\cdot3}+\cdots\]

!copy **General solution:** \(y=a_0y_1+a_1y_2\), \(a_0=y(0)\), \(a_1=y'(0)\)

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="247" viewBox="0 0 360 247" role="img" aria-label="The two Airy solutions: they oscillate for negative x and grow for positive x" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip14-airy0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−10</text><path d="M96.3 12L96.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="96.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−8</text><path d="M146.7 12L146.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="146.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−6</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−4</text><path d="M247.3 12L247.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="247.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2</text><path d="M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="297.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M46 173.8L348 173.8" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="177.8" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 141.5L348 141.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="145.5" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 109.1L348 109.1" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="113.1" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 76.7L348 76.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="80.7" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 44.4L348 44.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="48.4" fill="var(--muted)" font-size="12.5" text-anchor="end">3</text><path d="M46 12L348 12" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="16" fill="var(--muted)" font-size="12.5" text-anchor="end">4</text><path d="M46 141.5L348 141.5M297.7 12L297.7 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip14-airy0)"><path d="M46 147.9L53 133.6L56.3 128.4L58.7 125.8L59.7 125.1L61.3 124.5L63.1 124.6L64.7 125.4L66.5 127L69.6 131.1L71.8 135L78.8 149L80.4 151.8L82.8 155.3L84.9 157.4L87.1 158.7L87.9 158.9L90.1 158.7L91.5 158L92.9 156.9L94.9 154.6L96.5 152.3L99 148.2L106.6 133.5L110.2 127.9L111.6 126.2L113.8 124.3L115.3 123.6L117.5 123.3L119.3 123.8L120.9 124.8L122.9 126.7L124.5 128.7L129.6 136.9L136.4 149.6L139.4 154.3L141.2 156.6L143.8 159L145.9 160.1L147.7 160.5L148.9 160.4L151.3 159.5L152.7 158.5L154.3 157L156.9 153.8L160.2 148.9L169.6 132.4L172 128.8L174.2 126L176.1 124.1L178.5 122.3L179.7 121.7L181.5 121.2L183.3 121.2L184.9 121.6L187.1 122.7L189.6 124.7L192.2 127.5L197.2 134.6L204.4 146.5L208.9 153.2L212.1 157.3L214.9 160.2L217.5 162.2L220.6 163.6L222.4 164L224.6 164L226.8 163.5L229.2 162.4L231.8 160.6L234.9 157.9L236.5 156.2L240.7 151.1L249.7 138.5L258.8 126.6L261.6 123.4L264.8 120.2L268.3 117.2L271.5 114.9L273.3 113.8L277.9 111.6L281.4 110.5L284.6 109.8L288.6 109.3L292.2 109.1L302.5 109.1L306.5 108.9L311.2 108.3L314.2 107.6L317.6 106.4L322.6 103.7L325.9 101.2L328.7 98.4L332.1 94.1L335.5 88.6L338.9 81.6L342.2 73.4L344.6 65.9L348 53.1L351 39.1L353 28" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 155.3L48.4 160.2L50 162.5L51.6 164L52.8 164.5L54.1 164.5L55.7 163.7L56.9 162.5L59.1 159.2L61.5 154.1L68.5 135L71.2 128.3L73.2 124L75.2 120.7L76.8 118.9L78.4 117.9L79.2 117.7L80.4 117.8L82 118.7L84.1 120.9L86.9 125.8L90.3 133.9L97.9 154.1L101.4 161L103.4 163.8L105.2 165.4L106.8 166L108.6 165.8L110.2 164.8L112.2 162.6L114.3 159.4L115.9 156.2L120.1 146.1L125.9 131L128.1 126L130 122.5L132 119.4L134 117.2L136 116L137.6 115.8L139.8 116.6L141.8 118.4L144.3 121.7L145.5 123.8L149.1 131.4L158.7 154.8L162.6 162.1L164.8 165.2L167.2 167.5L168.4 168.2L169.8 168.6L171.8 168.4L173 167.9L174.5 166.9L176.1 165.3L177.3 163.8L179.9 159.7L183.9 151.7L193.8 129.2L196.6 123.6L198.8 119.8L201.4 116.2L204 113.6L206.5 112.2L207.5 111.9L209.3 111.8L211.5 112.4L214.1 114.1L216.3 116.3L219.8 120.9L224.8 129.7L234.6 149.8L239.3 158.7L243.7 165.9L245.9 168.9L248.3 171.7L251 174.1L253 175.5L255.2 176.6L257.2 177.2L260.6 177.4L262.4 177.1L265.1 176.2L267.1 175.2L270.1 173.2L273.3 170.5L280.2 163.4L295.3 144.6L310.4 125L317 115.7L321.2 109.1L325.5 101.6L328.9 94.7L333.1 84.6L336.5 74.8L340.8 60L342.6 52.5L345.2 40.2L348.2 23.4L350.8 6.1L353 -11" fill="none" stroke="var(--kaki)" stroke-width="2.3" stroke-linejoin="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text><text x="53" y="27" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke">y</text></g><path d="M6 235H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="239" fill="var(--ink)" font-size="13"><tspan font-style="italic">y</tspan>₁</text><path d="M86 235H110" fill="none" stroke="var(--kaki)" stroke-width="2.3"/><text x="117" y="239" fill="var(--ink)" font-size="13"><tspan font-style="italic">y</tspan>₂</text></svg>
!cap For \(x\lt0\) the solutions oscillate, for \(x\gt0\) they grow: the sign of the coefficient \(x\) decides.

- **Read:** \(x\lt0\): \(y''=-|x|\,y\), a spring that stiffens to the left ⇒ faster and faster oscillation · \(x\gt0\): \(y''\) has the sign of \(y\) ⇒ growth

### 讲解: 每次跳三步
每走一步乘 \(\frac1{(n+2)(n+1)}\)：从 \(a_0\) 到 \(a_3\) 是 \(n=1\)，除以 \(3\cdot2\)；到 \(a_6\) 是 \(n=4\)，再除以 \(6\cdot5\)。分母就是这些两两相乘的积。

这两个级数对所有 \(x\) 收敛，但不是任何初等函数（它们叫艾里函数）。写出递推公式和前几项就是完整的答案。

**\(a_0\)、\(a_1\) 怎么知道：**它们由初值决定，\(a_0=y(0)\)，\(a_1=y'(0)\)。没有初值时就保留为任意常数，令 \((a_0,a_1)=(1,0)\) 和 \((0,1)\) 分别得到 \(y_1\)、\(y_2\)。

## Example: \(y''+xy=0\) | 13.4 ★★★
- **Plan:** as in [13.2](#s3-c3); only one sign changes

① \(x^0\): \(a_2=0\) · \(x^n\), \(n\ge1\):

\[a_{n+2}=\frac{-a_{n-1}}{(n+2)(n+1)}\]

② \(a_0=1,a_1=0\): \(a_3=-\frac16\), \(a_6=-\frac{a_3}{30}=\frac1{180}\)

③ \(a_0=0,a_1=1\): \(a_4=-\frac1{12}\), \(a_7=-\frac{a_4}{42}=\frac1{504}\)

!copy **Two solutions:** \[y_1=1-\frac{x^3}6+\frac{x^6}{180}-\cdots\] \[y_2=x-\frac{x^4}{12}+\frac{x^7}{504}-\cdots\]

**So:** \(y=a_0y_1+a_1y_2\); the same with \(t\) in place of \(x\) solves \(y''+ty=0\)

### 讲解: 只差一个符号
和艾里方程只差一个符号：\(+xy\) 移到递推公式里变成 \(-a_{n-1}\)，所以系数正负交替。

计算 \(a_6\)：\(n=4\)，\(a_6=\frac{-a_3}{6\cdot5}=\frac{1/6}{30}=\frac1{180}\)。计算 \(a_7\)：\(n=5\)，\(a_7=\frac{-a_4}{7\cdot6}=\frac{1/12}{42}=\frac1{504}\)。

\(y''+ty=0\) 就是同一个方程，自变量换了个名字。图像上它和艾里方程左右对调：\(t\gt0\) 时振荡，\(t\lt0\) 时增长。

## Legendre equation | 13.5
\[(1-x^2)\,y''-2x\,y'+k(k+1)\,y=0\]

① convert the four terms:

\(y''\to\sum(n+2)(n+1)a_{n+2}x^n\) · \(-x^2y''\to-\sum n(n-1)a_nx^n\)

\(-2xy'\to-\sum2n\,a_nx^n\) · \(k(k+1)y\to\sum k(k+1)a_nx^n\)

② coefficient of \(x^n\); use \(n(n-1)+2n=n(n+1)\):

!copy **Recursion (all n ≥ 0):** \[a_{n+2}=\frac{\big[n(n+1)-k(k+1)\big]\,a_n}{(n+2)(n+1)}\]

- **Note:** the notes write \(n=0,1\) separately: \(a_2=\frac{-k(k+1)a_0}2\), \(a_3=\frac{[2-k(k+1)]a_1}6\); the formula covers them

### 讲解: 分子可以因式分解
勒让德方程有四项，转换以后全部从 \(n=0\) 开始（\(x^2y''\) 和 \(xy'\) 的前几项本来就是 0），所以没有单独的低次方程，一个递推公式对所有 \(n\) 成立。

\(-x^2y''\) 和 \(-2xy'\) 的系数合并：\(n(n-1)+2n\) \(=n^2+n=n(n+1)\)。这一步化简让下一张卡片的观察一目了然。

## Polynomial solutions | 13.6
- **Observe:** \(n=k\) ⇒ the bracket is 0 ⇒ \(a_{k+2}=0\), and then \(a_{k+4}=a_{k+6}=\cdots=0\)

① the chain containing \(a_k\) stops ⇒ a polynomial of degree \(k\)

② switch the other chain off: \(k\) even: \(a_0=1,a_1=0\) · \(k\) odd: \(a_0=0,a_1=1\)

③ ★ \(k=2\): \(k(k+1)=6\); \(a_2=\frac{(0-6)}2=-3\), \(a_4=\frac{(6-6)}{12}a_2=0\)

| \(k\) | polynomial solution |
|---|---|
| 1 | \(x\) |
| 2 | \(1-3x^2\) |
| 3 | \(x-\frac53x^3\) |
| 4 | \(1-10x^2+\frac{35}3x^4\) |

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="247" viewBox="0 0 360 247" role="img" aria-label="The polynomial solutions of the Legendre equation for k = 1, 2, 3, 4 between -1 and 1" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip15-legendre0"><rect x="46" y="12" width="302" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−1</text><path d="M121.5 12L121.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="121.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−0.5</text><path d="M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M272.5 12L272.5 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="272.5" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0.5</text><path d="M348 12L348 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="348" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">1</text><path d="M46 182.9L348 182.9" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="186.9" fill="var(--muted)" font-size="12.5" text-anchor="end">−2</text><path d="M46 147.3L348 147.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="151.3" fill="var(--muted)" font-size="12.5" text-anchor="end">−1</text><path d="M46 111.7L348 111.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="115.7" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 76.1L348 76.1" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="80.1" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 40.5L348 40.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="44.5" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 111.7L348 111.7M197 12L197 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip15-legendre0)"><path d="M46 147.3L348 76.1" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 182.9L55.4 169.9L66.4 155.9L72.7 148.4L80.6 139.5L89 130.7L94.2 125.5L100 120.1L107.3 113.7L117.8 105.4L128.8 97.8L137.2 92.8L145.6 88.4L154.5 84.5L161.3 82L171.8 79L181.3 77.2L187 76.5L193.3 76.1L202.8 76.2L212.7 77.2L222.2 79L232.7 82L242.6 85.8L252.6 90.5L261 95.2L271.5 102L280.4 108.6L290.9 117.3L299.8 125.5L309.2 135L317.1 143.6L327.6 155.9L338.6 169.9L348 182.9" fill="none" stroke="var(--kaki)" stroke-width="2.3" stroke-linejoin="round"/><path d="M46 87.9L53.3 94.5L60.7 100.2L69.1 105.8L76.9 110.2L84.3 113.6L91.6 116.4L100.5 119L109.4 120.8L119.9 122L126.2 122.3L137.8 122.1L149.3 121.1L159.3 119.7L170.8 117.6L183.4 114.9L212.7 108L232.1 104.1L245.2 102.2L252.6 101.5L259.9 101.1L271.5 101.2L281.4 102.1L291.9 104L295.6 104.9L301.9 106.8L310.8 110.2L321.3 115.4L327.6 119.2L336.5 125.5L343.3 131.1L348 135.4" fill="none" stroke="var(--plum)" stroke-width="2.3" stroke-dasharray="8 5"/><path d="M46 16.7L51.2 47.2L54.9 65.7L57.5 77.5L61.7 94.3L63.8 101.7L66.4 110.1L70.1 120.4L72.7 126.7L76.4 134.2L80.6 141L83.2 144.3L87.4 148.4L90 150.1L92.1 151.2L94.2 151.9L97.9 152.4L100 152.3L102.6 151.8L105.8 150.7L107.9 149.7L112.6 146.8L118.4 142.1L125.2 135.4L129.4 130.8L146.1 111.1L154.5 101.6L163.4 92.6L169.7 87.2L175.5 83.1L178.6 81.2L181.8 79.6L184.9 78.3L189.1 77L194.9 76.1L199.1 76.1L201.7 76.4L204.9 77L210.1 78.7L213.3 80.1L218.5 83.1L222.2 85.6L226.4 88.9L232.7 94.6L241.6 103.9L247.9 111.1L260.4 126L268.8 135.4L275.6 142.1L281.4 146.8L284 148.5L287.7 150.5L290.3 151.5L294 152.3L297.7 152.3L300.8 151.6L302.9 150.7L306.1 148.8L310.3 144.9L312.9 141.7L315.5 137.8L319.2 131.2L321.3 126.7L325.5 116.2L327.6 110.1L332.3 94.3L336.5 77.5L338.6 68.1L342.8 47.2L348 16.7" fill="none" stroke="var(--move2)" stroke-width="2.6" stroke-dasharray="1 4.5" stroke-linecap="round"/></g><text x="343" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text></g><path d="M6 235H30" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round"/><text x="37" y="239" fill="var(--ink)" font-size="13">k = 1</text><path d="M90 235H114" fill="none" stroke="var(--kaki)" stroke-width="2.3"/><text x="121" y="239" fill="var(--ink)" font-size="13">k = 2</text><path d="M174 235H198" fill="none" stroke="var(--plum)" stroke-width="2.3" stroke-dasharray="8 5"/><text x="205" y="239" fill="var(--ink)" font-size="13">k = 3</text><path d="M258 235H282" fill="none" stroke="var(--move2)" stroke-width="2.6" stroke-dasharray="1 4.5" stroke-linecap="round"/><text x="289" y="239" fill="var(--ink)" font-size="13">k = 4</text></svg>
!cap The polynomial solutions for \(k=1\) to 4.

**Careful:** for \(k=4\) the notes (p. 69) say \(a_0=0,a_1=1\) but then compute with \(a_0=1\): use \(a_0=1,a_1=0\).

### 讲解: 级数什么时候会停
递推公式的分子 \(n(n+1)-k(k+1)\) 在 \(n=k\) 时为 0，于是 \(a_{k+2}=0\)，同一条链后面的系数也都是 0：级数在 \(x^k\) 处截断，变成 \(k\) 次多项式。

只有和 \(k\) 奇偶性相同的那条链会截断，另一条仍然是无穷级数。所以要多项式解，就把另一条链关掉：\(k\) 是偶数时令 \(a_1=0\)，\(k\) 是奇数时令 \(a_0=0\)。

\(k=4\)：\(a_2=\frac{-20}{2}=-10\)，\(a_4=\frac{(6-20)(-10)}{12}=\frac{35}3\)，\(a_6=0\)。图里的多项式按首项系数为 1 缩放；标准的勒让德多项式 \(P_k\) 是它们的常数倍。

## The grand strategy | 13.7
- **Goal:** solve \(y''+a(t)y'+b(t)y=f(t)\)

**Four steps**

1. one homogeneous solution: constant coefficients, Euler, or series
2. a second, independent one, the same way (reduction of order also works; not required)
3. a particular solution: undetermined coefficients or variation of parameters
4. \(y=y_p+C_1y_1+C_2y_2\); then initial values

### 讲解: 看到题先问四个问题
这是第 1–13 讲关于二阶线性方程的总结，看到一道题按这四步判断用什么方法：系数是常数吗？是欧拉型吗？外力在表里吗？

讲义提到的“降阶法”（已知一个解求另一个）这门课不要求，了解即可。

## [copy] In your notebook | 13.8 · the lecture in short
### The main points
- a sum that starts at \(n=1\) ⇒ a separate \(x^0\) equation
- recursion jumping by \(m\) ⇒ \(m\) chains
- Airy: \(a_2=0\), \(a_{n+2}=\frac{a_{n-1}}{(n+2)(n+1)}\); a series can be the final answer
- Legendre: \(a_{n+2}=\frac{[n(n+1)-k(k+1)]a_n}{(n+2)(n+1)}\); the chain of \(a_k\) stops

## Before you go on | what you should be able to do
- 写出艾里方程的 \(x^0\) 方程和递推公式，说明为什么 \(a_2=0\)。
- 求 \(y''\pm xy=0\) 两个解的前三个非零项。
- 给定 \(k\)，求勒让德方程的多项式解，并选对 \(a_0,a_1\)。
- 说出二阶线性方程的四步总体策略。

## [practice] Check yourself | try first, then open the answer
? For the Hermite equation \(y''-2xy'+2ky=0\), find the recursion and the polynomial solutions for \(k=2\) and \(k=3\). | ★★★
: Coefficient of \(x^n\):

\[(n+2)(n+1)a_{n+2}+2(k-n)a_n=0\] \[a_{n+2}=\frac{2(n-k)\,a_n}{(n+2)(n+1)}\]

The factor vanishes at \(n=k\).

\(k=2\), \(a_0=1,a_1=0\): \(a_2=-2\), \(a_4=0\) ⇒ \(y=1-2x^2\).

\(k=3\), \(a_0=0,a_1=1\): \(a_3=-\frac23\), \(a_5=0\) ⇒ \(y=x-\frac23x^3\).

**思路** 和勒让德方程一样：找让分子为 0 的 \(n\)，同奇偶的链截断成多项式，另一条链关掉。[15.1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit5-fourier-series-heat-wave.html#s2-c5) 分离出来的 \(X\) 方程就是这一类。

? Find the polynomial solution of the Legendre equation with \(k=5\). | ★★
: \(k(k+1)=30\), \(k\) odd ⇒ \(a_0=0\), \(a_1=1\):

\[\begin{aligned}a_3&=\frac{2-30}6=-\frac{14}3\\a_5&=\frac{12-30}{20}\Big(-\frac{14}3\Big)=\frac{21}5\\a_7&=\frac{30-30}{42}\,a_5=0\end{aligned}\] \[y=x-\frac{14}3x^3+\frac{21}5x^5\]

**思路** 递推公式里 \(n=1\) 时分子 \(1\cdot2-30\)，\(n=3\) 时 \(3\cdot4-30\)，\(n=5\) 时为 0。

? Show that \(y''-xy=0\) forces \(a_2=0\), and find \(a_3,a_4\) in terms of \(a_0,a_1\). | ★★
: \(xy=\sum_{n\ge1}a_{n-1}x^n\) has no \(x^0\) term, so the \(x^0\) equation is \(2a_2=0\).

For \(n\ge1\): \(a_{n+2}=\frac{a_{n-1}}{(n+2)(n+1)}\). So \(a_3=\frac{a_0}6\) and \(a_4=\frac{a_1}{12}\).

**思路** 起点不同的求和要单独写 \(x^0\) 方程。这是 [13.2](#s3-c3) 的核心步骤。
