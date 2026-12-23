# Rules, and the delta function | Lecture 20 · 性质与 δ 函数

## The plan of this lecture | 20.0
- **Question:** How does the transform treat derivatives and products, and how do we get \(f\) back?

1. a transform by parts: \(x\) times a box
2. Rule 1: \(f'\to is\hat f\), the reason transforms solve equations
3. Rule 2: \(xf\to i\hat f'\), redoes [20.1](#s2-c2) with no integral
4. new pairs from old ones
5. inversion needs \(\hat 1=2\pi\delta\) ⇒ the delta function and sifting
6. more rules: shift, modulation, scaling, convolution
7. payoffs: hard integrals, the triangle two ways

### 讲解: 这一讲的思路
这一讲的主线是“性质”。先用分部积分算一个变换，然后发现可以总结成规则：求导变成乘 \(is\)，乘 \(x\) 变成对 \(s\) 求导。有了规则，很多新的变换不用再积分。

第二条线是逆变换：把定义代进逆变换公式，会得到一个不收敛的积分，为了让公式成立，必须引入 δ 函数。最后补充平移、调制、卷积等性质，并用它们算两个漂亮的结果。

## Warm-up: \(f=x\) on \(|x|\le T\) | 20.1
- **Given:** \(f=x\) on \(|x|\le T\), 0 otherwise (odd)
- **Plan:** definition + by parts with \(u=x\), \(v=\frac{e^{-isx}}{-is}\)

\[\begin{aligned}\hat f(s)&=\int_{-T}^{T}x\,e^{-isx}\,dx\\&=\Big[\frac{x\,e^{-isx}}{-is}\Big]_{-T}^{T}\\&\quad+\frac1{is}\int_{-T}^{T}e^{-isx}\,dx\\&=\frac{2iT\cos sT}{s}-\frac{2i\sin sT}{s^2}\\&=i\,\frac{2sT\cos sT-2\sin sT}{s^2}\end{aligned}\]

① boundary term: \(x=\pm T\) gives \(\frac{2T\cos sT}{-is}=\frac{2iT\cos sT}{s}\)

② remaining integral = the box [19.5](#s1-c9), times \(\frac1{is}\)

**Check:** odd \(f\) ⇒ purely imaginary

Next: [20.3](#s2-c4) gets this with no integration

### 讲解: 分部积分的热身
热身题用分部积分。边界项代 \(x=\pm T\)：\(\frac{Te^{-isT}+Te^{isT}}{-is}=\frac{2T\cos sT}{-is}\)，而 \(\frac1{-i}=i\)，所以是 \(\frac{2iT\cos sT}{s}\)。剩下的积分正好是上一讲的盒子 \(\frac{2\sin sT}{s}\)，乘 \(\frac1{is}=-\frac is\)。

\(f=x\) 是奇函数，结果是纯虚数，检查通过。

记住这个答案，[20.3](#s2-c4) 会用一条规则不积分直接得到它。

## Rule 1: derivative → multiply by \(is\) | 20.2
!copy **Rule 1:** \[\widehat{f'}(s)=is\,\hat f(s)\qquad\widehat{f^{(k)}}=(is)^k\hat f\]

- **Proof:** by parts, \(dv=f'\,dx\):

\[\begin{aligned}\widehat{f'}&=\int_{-\infty}^{\infty}f'(x)\,e^{-isx}\,dx\\&=\Big[f\,e^{-isx}\Big]_{-\infty}^{\infty}\\&\quad+is\int_{-\infty}^{\infty}f\,e^{-isx}\,dx\\&=0+is\,\hat f(s)\end{aligned}\]

① boundary term \(=0\) (because \(f\to0\) at \(\pm\infty\))

② sign: \(\frac{d}{dx}e^{-isx}=-is\,e^{-isx}\), times the \(-\) of by-parts ⇒ \(+is\)

**So:** repeat \(k\) times: \((is)^k\); e.g. \(\widehat{f''}=-s^2\hat f\)

Used in [21.1](#s3-c2), [21.4](#s3-c5), [21.9](#s3-c10)

### 讲解: 求导变成乘法
这条规则就是傅里叶变换能解微分方程的原因：方程里的 \(\frac{d}{dx}\)，变换以后变成乘以 \(is\)。求导消失了，只剩代数运算。

证明只有一步分部积分。注意两个细节：\(\frac{d}{dx}e^{-isx}=-is\,e^{-isx}\)，分部积分本身又带一个负号，负负得正，所以是 \(+is\)；边界项为 0 用的是 \(f\) 在两端衰减。这个证明要会写。

求 \(k\) 阶导数就重复 \(k\) 次，得到 \((is)^k\)。比如 \(\widehat{f''}=(is)^2\hat f=-s^2\hat f\)，L21 解 PDE 时天天用。

## Rule 2: multiply by \(x\) → \(i\frac{d}{ds}\) | 20.3
!copy **Rule 2:** \[\widehat{xf}(s)=i\,\frac{d\hat f}{ds}\qquad\widehat{x^nf}=i^n\frac{d^n\hat f}{ds^n}\]

- **Proof:** hide the \(x\) inside an \(s\)-derivative

① \(\frac{d}{ds}e^{-isx}=-ix\,e^{-isx}\) ⇒ \(x\,e^{-isx}=i\frac{d}{ds}e^{-isx}\)

② multiply by \(f\), integrate in \(x\), pull \(\frac{d}{ds}\) out (differentiation under the integral sign)

**Check:** with [20.1](#s2-c2):

\[\begin{aligned}&i\frac{d}{ds}\Big(\frac{2\sin sT}{s}\Big)\\&\quad=i\,\frac{2sT\cos sT-2\sin sT}{s^2}\end{aligned}\]

**So:** same answer, no integration

### 讲解: 和规则一对称
规则 2 和规则 1 是“对称”的：原函数这边求导 ↔ 变换这边乘变量；原函数这边乘变量 ↔ 变换这边求导。

证明的关键是把 \(x\) 藏进对 \(s\) 的导数里，然后把 \(\frac{d}{ds}\) 提到积分外面。这一步叫“积分号下求导”(differentiation under the integral sign)，写证明时要点名。

系数是 \(+i\)，不是 \(-i\)。这是因为变换里用的是 \(e^{-isx}\)。用热身题检查一下：对盒子的变换 \(\frac{2\sin sT}{s}\) 求导再乘 \(i\)，正好得到 [20.1](#s2-c2) 的结果。以后遇到“\(x\) 乘已知函数”，直接求导，省一次分部积分。

## Examples 1 and 2: using the two rules | 20.4 ★★
① \(x\,e^{-a|x|}\) (plan: Rule 2 on the pair [19.7](#s1-c11))

\[\begin{aligned}\widehat{x\,e^{-a|x|}}&=i\frac{d}{ds}\Big(\frac{2a}{a^2+s^2}\Big)\\&=\frac{-4ias}{(a^2+s^2)^2}\end{aligned}\]

② \(\frac{d}{dx}e^{-|x|}=-\mathrm{sgn}(x)\,e^{-|x|}\) (plan: Rule 1 on [19.7](#s1-c11) with \(a=1\))

\[\widehat{\big(e^{-|x|}\big)'}=is\cdot\frac{2}{1+s^2}=\frac{2is}{1+s^2}\]

- **Allowed?:** yes: the proof of Rule 1 only needs \(f\) continuous and decaying; the corner at 0 is fine

**Check:** both functions odd ⇒ both answers purely imaginary

### 讲解: 先认出已知的变换对
这两题是规则的直接应用，关键是先认出“已知的变换对”。

①：\(x\) 乘 \(e^{-a|x|}\)，用规则 2，对 \(\frac{2a}{a^2+s^2}\) 求导：\(\frac{d}{ds}\frac{2a}{a^2+s^2}=\frac{-4as}{(a^2+s^2)^2}\)，再乘 \(i\)。

②：\(e^{-|x|}\) 在 0 点有个“尖角”，导数在那里不存在，可以吗？可以。证明里只用到了函数连续、两端衰减，分部积分照样成立。

写这种题要写出两样东西：用的哪个已知变换对，用的哪条规则。这就是步骤分。

## Inversion leads to \(\delta\) | 20.5
- **Goal:** see why inversion gives \(f\) back

① put \(\hat f(s)=\int f(y)e^{-isy}dy\) into the inversion formula; swap the integrals

\[f(x)=\int_{-\infty}^{\infty}f(y)\,K(x,y)\,dy\] \[K(x,y)=\frac1{2\pi}\int_{-\infty}^{\infty}e^{-i(y-x)s}\,ds\]

② \(K\) diverges (because \(|e^{-i(y-x)s}|=1\); it is \(\frac1{2\pi}\,\hat 1\) at \(y-x\))

③ yet the left side is \(f(x)\) ⇒ \(K\) must pick out \(y=x\)

**So:** name it: \(\hat 1=2\pi\delta\) ⇒ \(K=\delta(y-x)\)

Next: [20.6](#s2-c7) defines \(\delta\) by exactly this property

### 讲解: δ 是怎样出现的
这是讲义 L20 的核心推导：把 \(\hat f\) 的定义代进逆变换公式，交换积分顺序，得到 \(f(x)=\int f(y)K\,dy\)。

问题是 \(K\) 里的积分 \(\int e^{-i(y-x)s}ds\) 根本不收敛：被积函数的模是 1，不衰减。它其实就是常数 1 的傅里叶变换。

可是等式左边是 \(f(x)\)，说明 \(K\) 在积分里的作用是“把 \(y=x\) 处的值挑出来”。讲义干脆给它起名字：\(\hat 1=2\pi\delta\)，于是 \(K=\delta(y-x)\)。δ 函数就是这样被逼出来的，[20.6](#s2-c7) 正式定义它。

## The delta function | 20.6
!copy **Definition: sifting property:** \[\int_{-\infty}^{\infty}f(x)\,\delta(x-a)\,dx=f(a)\]

- **Picture:** 0 away from \(a\), an infinite spike at \(a\), total area 1; not a function you can evaluate

**Consequences, each by sifting**

① \(\hat\delta(s)=\int\delta(x)\,e^{-isx}\,dx=e^{0}=1\)

② \(\widehat{\delta(x-a)}=e^{-ias}\)

③ \(\hat 1=2\pi\,\delta(s)\) (see [20.5](#s2-c6))

**So:** the two extremes of [19.10](#s1-c14): a spike has every frequency equally; a constant has only \(s=0\)

### 讲解: 只在积分里有意义
δ 函数不是普通的函数，它只在积分里有意义：乘一个函数再积分，结果就是那个函数在尖峰位置的值。这叫**筛选性质** (sifting property)。

可以想象成宽度趋于 0、面积始终为 1 的尖峰。L21 会说明，它是越来越窄的高斯函数的极限。

下面三个变换直接用筛选性质：\(\hat\delta=e^{-is\cdot0}=1\)，平移到 \(a\) 就是 \(e^{-ias}\)。\(\hat 1=2\pi\delta(s)\) 是 [20.5](#s2-c6) 的定义。呼应 [19.10](#s1-c14) 的“宽与窄”：最窄的尖峰含所有频率且一样多，最宽的常数只含频率 0。

## Example 3: sifting | 20.7 ★
- **Method:** ① find the spike (bracket \(=0\)) ② inside the range ⇒ plug in; outside ⇒ 0

\[\begin{aligned}&\int_{-\infty}^{\infty}(x^2+1)\,\delta(x-2)\,dx\\&\quad=2^2+1=5\end{aligned}\] \[\int_{-\infty}^{\infty}\cos x\;\delta(x-\pi)\,dx=\cos\pi=-1\] \[\int_{0}^{5}e^{x}\,\delta(x-7)\,dx=0\]

(because the spike at \(x=7\) lies outside \([0,5]\))

### 讲解: 先找尖峰，再看区间
δ 积分的口诀：**先找尖峰在哪里**，也就是让 δ 括号里等于 0 的点；**再看它在不在积分区间里**。在，就把这个点代进其余部分；不在，答案是 0。

第三题是最常见的陷阱。积分区间是 \([0,5]\)，尖峰在 7，区间里 δ 处处为 0，积分就是 0。写一句“the spike at 7 lies outside [0, 5]”，理由就完整了。

## More rules | 20.8
- **Shift:** \(\widehat{f(x-c)}=e^{-ics}\hat f(s)\)
- **Modulation:** \(\widehat{e^{icx}f(x)}=\hat f(s-c)\)
- **Scaling:** \(\widehat{f(bx)}=\frac1{|b|}\hat f\big(\frac sb\big)\)
- **Convolution:** \(\widehat{f*g}=\hat f\,\hat g\), where

\[(f*g)(x)=\int_{-\infty}^{\infty}f(x-y)\,g(y)\,dy\]

- **Proofs:** substitutions:

① shift: \(u=x-c\) ⇒ \(e^{-isx}=e^{-ics}e^{-isu}\)

② modulation: \(e^{icx}e^{-isx}=e^{-i(s-c)x}\) ⇒ evaluate \(\hat f\) at \(s-c\)

③ scaling: \(u=bx\)

Shift used in [20.9](#s2-c10), [21.4](#s3-c5); convolution in [20.11](#s2-c12), [21.6](#s3-c7), L25

### 讲解: 平移和卷积最常用
讲义说平移和卷积这两条在作业里证明，另外两条用同样的换元就能得到。四条都要会用，平移和卷积最常考。

**平移：**函数右移 \(c\)，变换乘 \(e^{-ics}\)。证明就是令 \(u=x-c\)，\(e^{-isx}=e^{-is(u+c)}=e^{-ics}e^{-isu}\)，把 \(e^{-ics}\) 提出来。

**调制：**平移的“镜像”：原函数乘 \(e^{icx}\)，变换就平移 \(c\)。

**卷积：**原函数的卷积，变换是乘积。L21 解带初速度的波动方程、L25 的格林函数都靠它。

## Examples 4 and 5: shift and modulation | 20.9 ★★
① \(e^{-|x-3|}\) (plan: it is \(e^{-|x|}\) moved right by 3 ⇒ shift)

\[\widehat{e^{-|x-3|}}=e^{-3is}\cdot\frac{2}{1+s^2}\]

[19.8](#s1-c12) was the same rule: box on \([0,2]\) = box on \([-1,1]\) moved by 1

② \(e^{-|x|}\cos2x\) (plan: \(\cos2x=\frac12(e^{2ix}+e^{-2ix})\) ⇒ modulation twice)

\[\begin{aligned}\widehat{e^{-|x|}\cos2x}&=\frac1{1+(s-2)^2}\\&\quad+\frac1{1+(s+2)^2}\end{aligned}\]

**So:** multiplying by \(\cos2x\) moves the spectrum to \(s=\pm2\)

### 讲解: 平移乘相位，调制移频率
①：看到 \(x-3\)，就想到平移。\(e^{-|x|}\) 的变换是 \(\frac2{1+s^2}\)，右移 3 就乘 \(e^{-3is}\)。注意符号：右移（\(x-c\)，\(c\gt0\)）对应 \(e^{-ics}\)，负号。

②：乘 \(\cos2x\) 先拆成两个复指数，每一个用调制性质：\(e^{2ix}\) 把变换移到 \(s-2\)，\(e^{-2ix}\) 移到 \(s+2\)，各带系数 \(\frac12\)，和 \(\frac2{1+s^2}\) 的 2 约掉。

直观上：乘 \(\cos2x\) 就是把频率“搬到” \(\pm2\) 附近。原来以 \(s=0\) 为中心的峰，变成以 \(s=\pm2\) 为中心的两个峰。

## Example 6: inversion evaluates integrals | 20.10 ★★★
- **Idea:** a known pair + the inversion formula at a chosen \(x\) = the value of a hard integral

Inversion for \(e^{-|x|}\leftrightarrow\frac2{1+s^2}\):

\[e^{-|x|}=\frac1{2\pi}\int_{-\infty}^{\infty}\frac{2\,e^{isx}}{1+s^2}\,ds\]

① \(x=0\):

\[\int_{-\infty}^{\infty}\frac{ds}{1+s^2}=\pi\]

② \(x=1\) (because \(e^{is}=\cos s+i\sin s\) and the \(\sin\) part is odd ⇒ drops out)

\[\int_{-\infty}^{\infty}\frac{\cos s}{1+s^2}\,ds=\frac\pi e\]

③ the box ([19.5](#s1-c9), \(T=1\)) at \(x=0\):

\[\int_{-\infty}^{\infty}\frac{\sin s}{s}\,ds=\pi\]

### 讲解: 代一个 x，得到一个积分
这是逆变换公式的一个漂亮用法：一个已知的变换对，代入具体的 \(x\)，就变成一个积分的值。这些积分用普通的换元、分部积分很难算。

①：\(x=0\) 时左边是 1，右边是 \(\frac1\pi\int\frac{ds}{1+s^2}\)，所以积分是 \(\pi\)。（这个也可以用 \(\arctan\) 直接验证。）

②：\(x=1\) 时 \(e^{is}=\cos s+i\sin s\)，\(\frac{\sin s}{1+s^2}\) 是奇函数，积分为 0，只剩余弦部分。左边是 \(e^{-1}\)，所以积分是 \(\frac\pi e\)。这个用初等方法根本算不出来。

③：盒子的逆变换在 \(x=0\) 处等于 1，于是 \(1=\frac1{2\pi}\int\frac{2\sin s}{s}ds\)。

## Example 7: the triangle, two ways | 20.11 ★★★
- **Given:** \(f=1-|x|\) on \(|x|\le1\), 0 otherwise

① direct (plan: even ([19.4](#s1-c8)), then by parts once)

\[\begin{aligned}\hat f(s)&=2\int_0^1(1-x)\cos sx\,dx\\&=\frac{2(1-\cos s)}{s^2}=\frac{4\sin^2(s/2)}{s^2}\end{aligned}\]

② by convolution (sliding a box of half-width \(\frac12\) over another, the overlap length is \(1-|x|\))

triangle = box\(_{1/2}\) \(*\) box\(_{1/2}\) ⇒ transform = square ([20.8](#s2-c9)):

\[\hat f=\Big(\frac{2\sin(s/2)}{s}\Big)^2\]

**Check:** the two answers agree; \(\hat f(0)=1=\) area

### 讲解: 卷积几乎不用算
方法 ① 是常规算法：偶函数捷径，再分部积分一次（\(u=1-x\)），边界项两端都是 0，最后用 \(1-\cos s=2\sin^2\frac s2\) 化简。

方法 ② 很巧：把两个半宽为 \(\frac12\) 的盒子叠在一起，让一个滑过另一个，重叠部分的长度正好是 \(1-|x|\)，所以三角形就是盒子和自己的卷积。卷积的变换是乘积，于是答案是盒子变换 \(\frac{2\sin(s/2)}{s}\) 的平方。

两种方法结果一致，这也说明了卷积性质有多好用。检查：\(\hat f(0)=1\)，正好是三角形的面积。

## [copy] In your notebook | 20.12 · the lecture in short
### What each operation does
| on \(f\) | on \(\hat f\) |
|---|---|
| \(f'\) | \(is\,\hat f\) |
| \(x\,f\) | \(i\,\hat f'\) |
| \(f(x-c)\) | \(e^{-ics}\hat f\) |
| \(e^{icx}f\) | \(\hat f(s-c)\) |
| \(f*g\) | \(\hat f\,\hat g\) |
| \(\delta(x-a)\) | \(e^{-ias}\) |
| \(1\) | \(2\pi\delta(s)\) |

sifting: \(\int f(x)\delta(x-a)\,dx=f(a)\), and 0 if \(a\) is outside the range

### Careful
\(\widehat{xf}=+i\hat f'\) (not \(-i\)) · right shift ⇒ \(e^{-ics}\).

## Before you go on | what you should be able to do
- 写出并证明 \(\widehat{f'}=is\hat f\) 和 \(\widehat{xf}=i\hat f'\)。
- 用求导、平移、调制性质由已知变换得到新变换。
- 计算含 \(\delta(x-a)\) 的积分，包括尖峰在区间外的情形。
- 在某一点使用逆变换公式来计算积分。

## [practice] Check yourself | try first, then open the answer
? Evaluate \(\int_{-\infty}^{\infty}(x^3+2)\,\delta(x+1)\,dx\), \(\int_0^\infty e^{-t}\delta(t-2)\,dt\) and \(\int_1^5t^2\,\delta(t-7)\,dt\). | ★
:
- Spike at \(x=-1\): \((-1)^3+2=1\).
- Spike at \(t=2\), inside \((0,\infty)\): \(e^{-2}\).
- Spike at \(t=7\), outside \([1,5]\): \(0\).

**思路** 找让 δ 的括号等于 0 的点，再看它在不在积分区间里。

? Using \(e^{-|x|}\to\frac2{1+s^2}\), find the transforms of \(x\,e^{-|x|}\) and of \(\frac{d}{dx}e^{-|x|}\). | ★★
:
\[\widehat{x\,e^{-|x|}}=i\frac{d}{ds}\frac2{1+s^2}=\frac{-4is}{(1+s^2)^2}\] \[\widehat{\big(e^{-|x|}\big)'}=is\cdot\frac2{1+s^2}=\frac{2is}{1+s^2}\]

Both functions are odd, and both transforms are purely imaginary and odd. ✓

**思路** 乘 \(x\) → \(i\frac{d}{ds}\)；求导 → 乘 \(is\)。不需要积分。

? Use Fourier inversion to evaluate \(\int_{-\infty}^{\infty}\frac{ds}{1+s^2}\) and \(\int_{-\infty}^{\infty}\frac{\cos s}{1+s^2}\,ds\). | ★★
:
\[e^{-|x|}=\frac1{2\pi}\int_{-\infty}^{\infty}\frac{2\,e^{isx}}{1+s^2}\,ds\]

At \(x=0\): \(1=\frac1\pi\int\frac{ds}{1+s^2}\), so the first integral is \(\pi\).

At \(x=1\): \(e^{is}=\cos s+i\sin s\), and the \(\sin s\) part is odd so it integrates to 0. Then \(e^{-1}=\frac1\pi\int\frac{\cos s}{1+s^2}ds\), so the second integral is \(\frac\pi e\).

**思路** 写出 \(e^{-|x|}\) 的逆变换公式，代入 \(x=0\) 和 \(x=1\)。\(\sin\) 的部分是奇函数，积分为 0。

? Find the transforms of \(\cos3x\) and \(\sin2x\). | ★★
: \(\cos3x=\frac12e^{3ix}+\frac12e^{-3ix}\), so

\[\widehat{\cos3x}=\pi\,\delta(s-3)+\pi\,\delta(s+3)\]

\(\sin2x=\frac1{2i}\big(e^{2ix}-e^{-2ix}\big)\) and \(\frac1i=-i\), so

\[\widehat{\sin2x}=-i\pi\,\delta(s-2)+i\pi\,\delta(s+2)\]

**思路** 写成 \(e^{\pm iax}\) 的组合。由 \(\hat1=2\pi\delta(s)\) 和调制性质，\(\widehat{e^{iax}}=2\pi\delta(s-a)\)。
