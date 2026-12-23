=== Part 1 · the topics of the formula sheet | Transforms, steps and complex series

# The Fourier transform | station 1 · 傅里叶变换

## What earns the points
- **PS8-26 1(1a):** \(f=1\) on \([-2,2]\), from the definition: \(\displaystyle \hat f(y)=\frac{2\sin2y}{y}\)
- **PS8-26 1(1b):** \(f'=\delta(x+2)-\delta(x-2)\), so \(\widehat{f'}=e^{2iy}-e^{-2iy}\) \(=2i\sin2y=iy\hat f\) ✓
- **PS8-26 4(4):** block on \(|x|\lt\frac\pi2\): \(\displaystyle \hat g(y)=\frac{2\sin(\pi y/2)}{y}\), and \(\displaystyle c_n=\frac{\hat g(n)}{2\pi}\) ([station 5](#s5))
- **Expect:** one transform from the definition, one rule used instead of an integral, one check

Explained from the beginning: [Unit 6, section 1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit6-fourier-transform.html#s1), [Unit 6, section 2](https://sleepycloud-06.github.io/Notes/courses/math-185/unit6-fourier-transform.html#s2). More problems of this kind: [Unit 6, section 4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit6-fourier-transform.html#s4).

### 讲解: 考过的套路
PS8-26 第 1 题的套路是：先按定义算一个变换，再用另一种方法（求导加 δ 函数）算一遍，验证 \(\widehat{f'}=iy\hat f\)。2026 年期末的第 3 题就是同样的结构，只换了函数（见[最后一节](#s16)）。

所以这一站要练三件事：按定义算得又快又对；会用性质代替积分；会写带跳跃的函数的导数（跳跃处出现 δ）。

## [copy] Review notes | the steps
### The steps (wide)
① integrate over the support only

\[\hat f(y)=\int_{-\infty}^{\infty}f(x)\,e^{-ixy}\,dx\]

② use symmetry when you can

\[\text{even: }\hat f=2\int_0^\infty f\cos xy\,dx\]

\[\text{odd: }\hat f=-2i\int_0^\infty f\sin xy\,dx\]

③ antiderivative \(\displaystyle \frac{e^{-ixy}}{-iy}\); terms at \(\pm\infty\) vanish only because \(f\) decays (say so)

④ simplify: \(e^{i\theta}-e^{-i\theta}=2i\sin\theta\), \(e^{i\theta}+e^{-i\theta}=2\cos\theta\)

⑤ find \(y=0\) separately: \(\hat f(0)=\int f\,dx\)

### Rules that replace an integral (wide)
| \(f\) | \(\hat f\) |
|---|---|
| \(f'(x)\) | \(iy\,\hat f(y)\) |
| \(x\,f(x)\) | \(i\,\hat f\,'(y)\) |
| \(f(x-c)\) | \(e^{-icy}\hat f(y)\) |
| \(e^{icx}f(x)\) | \(\hat f(y-c)\) |
| \(f(bx)\) | \(\frac1{\|b\|}\hat f(y/b)\) |
| \(\delta(x-c)\) | \(e^{-icy}\) |

### Jump rule (wide)
If \(f\) jumps by \(J\) at \(x=c\) (right value minus left value), then \(f'\) contains \(J\,\delta(x-c)\).

## Why these steps | 讲解
① 函数为 0 的地方不用积，积分区间直接缩到函数不为 0 的范围。

② 偶函数的变换是实的偶函数，奇函数的变换是纯虚的奇函数。即使不用这个公式，也可以拿它检查答案。

③ 积分到 \(\pm\infty\) 时，要写一句“因为 \(f\) 衰减，所以端点项为 0”。像 \(e^{-|x|}\) 这样的函数才能这样做。

⑤ 公式算出来常常是 \(\frac{\sin 2y}{y}\) 这种形式，在 \(y=0\) 是 \(\frac00\)。直接用 \(\hat f(0)=\int f\,dx\)，这也是一个检查。

**跳跃规则**是 PS8-26 第 1(1b) 题的核心：函数在某点跳了 \(J\)，导数在那一点就多出一个 \(J\delta\)。方块函数在 \(-2\) 处从 0 跳到 1（\(J=+1\)），在 2 处从 1 跳到 0（\(J=-1\)），所以 \(f'=\delta(x+2)-\delta(x-2)\)。

## Traps
- **Wrong:** \(\int e^{-ixy}dx=\frac{e^{-ixy}}{iy}\). **Right:** The antiderivative is \(\frac{e^{-ixy}}{-iy}\).
- **Wrong:** \(f'=H(x+2)-H(x-2)\) for the box. **Right:** \(f'\) is zero except for \(\delta\) terms at the jumps.
- **Wrong:** “\(\hat f(0)=0\) because \(\sin0=0\)”. **Right:** \(\frac{2\sin2y}y\to4\); compute \(\hat f(0)=\int f\,dx\).
- **Wrong:** forgetting the factor \(i\) in \(x f\to i\hat f\,'\), or the minus sign in \(e^{-icy}\).

**Check:** even ⇒ real; odd ⇒ imaginary; \(\hat f(0)=\)area; \(|\hat f|\) unchanged by a shift

### 讲解: 易错点
这几条都是很常见的丢分点。最后一行的检查，每算完一个变换都过一遍，十秒钟就够。

## [practice] Model problems | cover the solution first
? \(f(x)=e^{-2|x|}\). (a) Find \(\hat f\) from the definition. (b) Find the transform of \(x\,e^{-2|x|}\). (c) Find the transform of \(e^{-2|x-3|}\). | like PS8-26 1(1a) · ★★
: (a) split at 0 (because \(|x|=-x\) for \(x\lt0\))

\[\int_{-\infty}^0e^{(2-iy)x}dx=\frac1{2-iy}\] \[\int_0^\infty e^{-(2+iy)x}dx=\frac1{2+iy}\]

(because \(|e^{(2-iy)x}|=e^{2x}\to0\) as \(x\to-\infty\), and \(|e^{-(2+iy)x}|=e^{-2x}\to0\) as \(x\to\infty\))

\[\hat f(y)=\frac{(2+iy)+(2-iy)}{4+y^2}=\frac4{4+y^2}\]

**Check:** real and even (\(f\) even); \(\hat f(0)=1=\int e^{-2|x|}dx\)

(b) rule \(x f\to i\hat f\,'\), no new integral

\[i\frac{d}{dy}\frac4{4+y^2}=-\frac{8iy}{(4+y^2)^2}\]

**Check:** purely imaginary and odd, as \(x e^{-2|x|}\) is odd

(c) shift by \(c=3\)

\[\widehat{f(x-3)}=e^{-3iy}\cdot\frac4{4+y^2}\]

**讲解** (a) 绝对值必须拆成两段。每一段写一句端点为什么是 0，这是评分会看的地方：\(e^{(2-iy)x}\) 的模是 \(e^{2x}\)，在 \(-\infty\) 趋于 0。

(b)、(c) 题目没要求积分，就用性质：乘 \(x\) 对应求导再乘 \(i\)，平移对应乘相位因子 \(e^{-3iy}\)。平移只改变相位，不改变 \(|\hat f|\)。

两个检查：偶函数 → 实的偶函数；奇函数 → 纯虚的奇函数。(b) 的结果是纯虚的、关于 \(y\) 是奇的，对。

? \(f(x)=x\) for \(|x|\le1\), \(f=0\) otherwise. (a) Find \(\hat f\). (b) Write \(f'\) with \(\delta\) functions and check \(\widehat{f'}=iy\hat f\). | like PS8-26 1(1b) · ★★★
: (a) odd ⇒ \(\hat f=-2i\int_0^1x\sin xy\,dx\); by parts:

\[\begin{aligned}\int_0^1x\sin xy\,dx&=\Big[-\frac{x\cos xy}{y}\Big]_0^1\\&\quad+\int_0^1\frac{\cos xy}{y}dx\\&=-\frac{\cos y}{y}+\frac{\sin y}{y^2}\end{aligned}\] \[\hat f(y)=\frac{2i\,(y\cos y-\sin y)}{y^2}\]

and \(\hat f(0)=\int_{-1}^1x\,dx=0\).

(b) jumps: at \(x=-1\) from 0 to \(-1\) (\(J=-1\)); at \(x=1\) from 1 to 0 (\(J=-1\))

\[\begin{aligned}f'(x)={}&H(x+1)-H(x-1)\\&-\delta(x+1)-\delta(x-1)\end{aligned}\] \[\begin{aligned}\widehat{f'}&=\frac{2\sin y}{y}-e^{iy}-e^{-iy}\\&=\frac{2\sin y}{y}-2\cos y\end{aligned}\] \[\begin{aligned}iy\hat f&=iy\cdot\frac{2i(y\cos y-\sin y)}{y^2}\\&=-2\cos y+\frac{2\sin y}{y}\ \checkmark\end{aligned}\]

**讲解** (a) 奇函数用 \(-2i\int_0^1\)，分部积分一次。\(\hat f(0)=\int_{-1}^1x\,dx=0\)，和公式在 \(y\to0\) 的极限一致。

(b) 是这一站最重要的技巧。\(f'\) 分两部分：函数光滑的部分求导（斜率为 1 的部分，导数是 1，所以是一个方块 \(H(x+1)-H(x-1)\)）；加上每个跳跃点的 \(J\delta\)。

跳跃的方向容易弄错：在 \(x=-1\)，左边是 0，右边是 \(f(-1)=-1\)，所以 \(J=-1-0=-1\)。在 \(x=1\)，左边是 1，右边是 0，\(J=-1\)。两个跳跃都是 \(-1\)，所以两个 δ 前面都是减号。

最后两边相等，说明计算全对。考试时这种“算两遍对上”的检查最有说服力。
