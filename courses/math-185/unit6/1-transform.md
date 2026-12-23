# From Fourier series to the transform | Lecture 19 · 傅里叶变换

## The big picture of lectures 19–25 | one idea
- **Idea:** A transform turns **derivatives into multiplication** ([20.2](#s2-c3), [22.3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit7-laplace-green.html#s1-c4)).
- **So:** a differential equation becomes algebra, or a simpler equation.

**The method, every time**

1. **Transform** the equation. \(\frac{d}{dx}\to is\) (Fourier), \(\frac{d}{dt}\to s\) (Laplace)
2. **Solve** the easy problem: algebra, or an ODE in \(t\).
3. **Use the initial data**: Laplace builds it in; for a PDE, transform it too.
4. **Transform back**: inversion, or partial fractions + table.

**Which tool, and why**

- **Fourier:** variable runs over \(-\infty\lt x\lt\infty\) and \(f\) decays at both ends ⇒ heat and wave equations on the whole line (L19–21)
- **Laplace:** variable starts at \(t=0\) with initial values, solutions may grow ⇒ initial value problems, switched-on forces, kicks (L22–24)
- **δ, Green:** any force = sum of kicks ⇒ response to one kick \(G\) gives all: \(y_p=\int G(t,s)f(s)\,ds\) (L24–25)

### 讲解: 换到频率去看
第 19–25 讲只有一个核心想法：**变换**。变换就是换一个角度看函数，从“位置／时间”换到“频率”。在频率的世界里，求导变成了乘法，于是微分方程变成代数方程，或者变成更简单的方程。解完以后再变换回来。上面这四步，后面每一讲都会反复出现。

三个工具分工很清楚：

- **傅里叶变换**管整条直线。L14 的杆有边界，频率只能取整数 \(n\)，所以答案是傅里叶**级数**；没有边界时频率 \(s\) 可以取任何实数，求和就变成积分，这就是傅里叶**变换**。
- **拉普拉斯变换**管 \(t\ge0\) 的初值问题，初始条件会自动进入方程。
- **δ 函数和格林函数**：任何外力都可以看成很多个小冲击。知道系统对一个冲击的反应，加起来就是对任意外力的反应。

**和前面的联系：**拉普拉斯变换解的就是 L7–10 的常系数 ODE；格林函数是 L11 参数变易法的另一种写法；傅里叶变换是 L15–18 傅里叶级数的“连续版本”；整条直线上的热方程、波动方程对应 L14、L17。

## The plan of this lecture | 19.0
- **Question:** How do we write a function on the whole line, which is not periodic, as a sum of waves?

1. periodic \(f\) ⇒ Fourier series, frequencies \(n\in\mathbb Z\) only
2. no period ⇒ every \(s\in\mathbb R\): \(\sum\to\int\)
3. the two formulas: transform and inversion
4. symmetry halves the work and checks answers
5. compute transforms, easy → hard
6. what they show: wide \(f\) ⇔ narrow \(\hat f\)

### 讲解: 这一讲的思路
这一讲的逻辑是一条线：先用一道傅里叶级数的题回忆“周期函数只含整数频率”；然后问，如果函数不是周期的呢？去掉周期以后频率可以取任何实数，求和变成积分，这就得到傅里叶变换的定义。

有了定义，先学一个省力又能检查答案的工具（奇偶性），然后按难度算五个例子。最后用图总结这些例子共同的规律：函数越宽，变换越窄。

## Warm-up: Fourier series of a pulse | 19.1
- **Given:** \(2\pi\)-periodic, \(0\lt T\lt\pi\): \(f=1\) on \(|x|\le T\), \(f=0\) on \(T\lt|x|\lt\pi\)
- **Want:** the coefficients \(c_n\), then the real series

① only \([-T,T]\) counts (because \(f=0\) elsewhere)

\[c_0=\frac1{2\pi}\int_{-T}^{T}dx=\frac T\pi\] \[\begin{aligned}c_n&=\frac1{2\pi}\int_{-T}^{T}e^{-inx}\,dx\\&=-\frac{e^{-inT}-e^{inT}}{2\pi in}=\frac{\sin nT}{n\pi}\end{aligned}\]

(because \(e^{-inT}-e^{inT}=-2i\sin nT\) ([T11](#s1-c5) ②))

② pair the terms \(n\) and \(-n\) (because they are conjugates ⇒ sum \(=2\,\mathrm{Re}\))

\[f(x)=\frac T\pi+\sum_{n\ge1}\frac{2\sin nT}{n\pi}\cos nx\]

**Check:** even pulse ⇒ cosines only

Next: [19.2](#s1-c4) removes the period

### 讲解: 复习：周期函数只有整数频率
热身题是一道复习题，也是 L18 复数形式傅里叶级数的典型题。

①：系数公式本来是 \(\frac1{2\pi}\int_{-\pi}^{\pi}\)，但 \(f\) 只在 \([-T,T]\) 上等于 1，其余是 0，所以积分区间直接缩成 \([-T,T]\)。算 \(c_n\) 时积出 \(\frac{e^{-inx}}{-in}\)，代上下限，再用预备工具 [T11](#s1-c5) 的公式 ② 把指数差化成 \(\sin\)。

②：复数级数 \(\sum c_ne^{inx}\) 里，\(n\) 和 \(-n\) 两项互为共轭，加起来是实部的两倍，也就是 \(2c_n\cos nx\)（这里 \(c_n\) 是实数）。所以实数形式里没有正弦项，这和脉冲是偶函数一致。

记住这个结构：周期函数只含整数频率 \(n\)，系数是 \(c_n\)。下一步把“周期”这个条件去掉。

## From series to transform | 19.2
- **Why:** periodic (or a rod with ends) ⇒ only \(n\in\mathbb Z\); whole line, no ends ⇒ every \(s\in\mathbb R\)

**Series (periodic)**

\[f(x)=\sum_{n=-\infty}^{\infty}c_n\,e^{inx}\] \[c_n=\frac1{2\pi}\int_{-\pi}^{\pi}f(x)\,e^{-inx}\,dx\]

**Transform (whole line)**

\[f(x)=\frac1{2\pi}\int_{-\infty}^{\infty}\hat f(s)\,e^{isx}\,ds\] \[\hat f(s)=\int_{-\infty}^{\infty}f(x)\,e^{-isx}\,dx\]

**So:** \(n\to s\), \(\sum\to\int\), \(c_n\to\hat f(s)\); the \(\frac1{2\pi}\) moves to the inversion

### 讲解: 去掉周期，求和变成积分
为什么有限长的杆得到的是级数？因为边界条件只允许整数频率 \(n\)（比如 \(\sin nx\)）。现在杆无限长，没有边界，任何实数频率 \(s\) 都允许，于是“对 \(n\) 求和”变成“对 \(s\) 积分”。

对照着看这两列：\(\hat f(s)\) 扮演的角色就是 \(c_n\)，它告诉我们频率 \(s\) 的成分有多少；下面那行公式是把所有频率加回去。两边的结构一模一样，只是 \(\frac1{2\pi}\) 换了位置：级数里在系数公式上，变换里在逆变换上。

## Complex numbers | tool T11
- **Why:** every Fourier answer contains \(e^{\pm isx}\); these rules turn it into \(\sin\), \(\cos\).

① \(z+\bar z=2\,\mathrm{Re}\,z\), \(z-\bar z=2i\,\mathrm{Im}\,z\)

② apply ① to \(z=e^{i\theta}\) (because \(\overline{e^{i\theta}}=e^{-i\theta}\))

\[e^{i\theta}+e^{-i\theta}=2\cos\theta\] \[e^{i\theta}-e^{-i\theta}=2i\sin\theta\]

③ \(|e^{i\theta}|=1\) ⇒ \(e^{-isx}\) never decays; convergence must come from \(f\)

④ clear \(i\) from a denominator: multiply by the conjugate

\[\frac1{a+is}=\frac{a-is}{a^2+s^2}\]

Used in [19.5](#s1-c9)–[19.9](#s1-c13), [20.1](#s2-c2), [23.1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit7-laplace-green.html#s2-c2)

### 讲解: 两个共轭指数相加减
傅里叶变换的计算里到处是 \(e^{\pm isx}\)。最常用的是 ②：两个共轭指数相加得 \(2\cos\)，相减得 \(2i\sin\)。几乎每道题最后一步都是用它把答案化成实数形式，比如盒子函数的 \(\frac{e^{-isT}-e^{isT}}{-is}\) 化成 \(\frac{2\sin sT}{s}\)。

③ 很重要：\(e^{-isx}\) 的模永远是 1，它自己不会衰减。所以积分到 \(\pm\infty\) 时，能让上限那一项变成 0 的只能是 \(f\) 本身的衰减。写积分时要说明这一点。

④ 是“分母有理化”：乘以共轭。题目要实部、虚部分开写的时候用它。

## Integrals out to infinity | tool T12
!copy **Exponential (Re c > 0):** \(\int_0^\infty e^{-cx}\,dx=\frac1c\)

(because \(|e^{-cx}|=e^{-(\mathrm{Re}\,c)x}\to0\), so the upper limit gives 0. Typical case: \(c=a+is\).)

!copy **Gaussian:** \[\int_{-\infty}^{\infty}e^{-u^2}\,du=\sqrt\pi\] \[\int_{-\infty}^{\infty}e^{-ax^2}\,dx=\sqrt{\frac\pi a}\]

(the second follows from the first with \(u=\sqrt a\,x\))

**Even / odd on \((-\infty,\infty)\)**

- odd \(f\) ⇒ \(\int f=0\)
- even \(f\) ⇒ \(\int_{-\infty}^\infty f=2\int_0^\infty f\)

Used in [19.4](#s1-c8), [19.6](#s1-c10), [21.1](#s3-c2), [21.3](#s3-c4)

### 讲解: 衰减项在无穷远处为 0
第一个积分是傅里叶变换的发动机。\(c\) 可以是复数，比如 \(c=a+is\)，只要实部大于 0，\(e^{-cx}\) 在无穷远处就趋于 0，上限贡献 0，结果就是 \(\frac1c\)。写的时候别忘了“\(\mathrm{Re}\,c\gt0\)”这个条件，它就是“为什么上限为 0”的理由。

高斯积分 \(\sqrt\pi\) 要背。第二个是第一个换元得到的，L21 求高斯函数的傅里叶变换时，常数就是靠它定出来的。

奇偶性和傅里叶级数时完全一样：奇函数在对称区间上积分为 0，偶函数等于两倍的半边积分。L19 会把它变成求傅里叶变换的捷径。

## Definition | 19.3 · lecture notes
!copy **Fourier transform:** \[\hat f(s)=\int_{-\infty}^{\infty}f(x)\,e^{-isx}\,dx\]

!copy **Fourier inversion:** \[f(x)=\frac1{2\pi}\int_{-\infty}^{\infty}\hat f(s)\,e^{isx}\,ds\]

- **Meaning:** \(\hat f(s)\) = how much of frequency \(s\) is in \(f\); inversion adds the waves back up.

1. sign: \(-\) in the transform, \(+\) in the inversion; \(\frac1{2\pi}\) in the inversion
2. need \(f\to0\) at \(\pm\infty\) (because \(|e^{-isx}|=1\) ([T11](#s1-c5) ③))
3. \(\hat f\) can be complex for real \(f\) ⇒ [19.4](#s1-c8): when it is real

**Careful:** the textbook puts \(\frac1{2\pi}\) in the transform. Use the notes' version.

### 讲解: 两个公式，细节要记准
这两个方框一定要背，而且要背对细节。\(\hat f(s)\) 的意思是：把 \(f\) 拆成许多波 \(e^{isx}\) 时，频率为 \(s\) 的那个波“有多少”。逆变换就是按 \(\hat f(s)\) 的比例把所有频率的波加回去，重新得到 \(f\)。

最容易错的三处，就是上面列的三条：

1. 变换是 \(e^{-isx}\)，逆变换是 \(e^{+isx}\)，\(\frac1{2\pi}\) 在逆变换那边。不同的书约定不同，按讲义的写。
2. 积分到 \(\pm\infty\)，需要 \(f\) 在两端衰减。因为 \(e^{-isx}\) 的模是 1，收敛全靠 \(f\)。
3. \(\hat f\) 一般是复数。只有 \(f\) 是偶函数时它才是实数，见 [19.4](#s1-c8)。

## Even / odd shortcut | 19.4
- **Claim:** symmetry kills one half of \(e^{-isx}=\cos sx-i\sin sx\)

① \(f\) even ⇒ \(f\sin sx\) odd ⇒ its integral is 0 (see [T12](#s1-c6))

!copy **f even ⇒ f̂ real and even:** \(\hat f(s)=2\int_0^\infty f(x)\cos sx\,dx\)

② \(f\) odd ⇒ \(f\cos sx\) odd ⇒ its integral is 0

!copy **f odd ⇒ f̂ imaginary and odd:** \(\hat f(s)=-2i\int_0^\infty f(x)\sin sx\,dx\)

**Check:** use it as a check: even \(f\) but an \(i\) left in \(\hat f\) ⇒ an error

### 讲解: 少算一半
把 \(e^{-isx}\) 拆成 \(\cos sx-i\sin sx\)。\(\cos sx\) 是 \(x\) 的偶函数，\(\sin sx\) 是奇函数。如果 \(f\) 是偶函数，\(f\sin sx\) 是奇函数，积分为 0，只剩余弦部分，而且偶函数的积分可以写成两倍的半边积分。\(f\) 是奇函数时正好反过来，剩下的是 \(-i\) 乘正弦部分。

这个捷径有两个用处：一是计算量减半；二是**免费的检查**。如果你算一个偶函数的变换，结果里还有 \(i\)，那一定算错了。

## Example 1: the box | 19.5 ★ · lecture notes
- **Given:** \(f=1\) on \(|x|\le T\), \(f=0\) otherwise
- **Plan:** definition [19.3](#s1-c7); only \([-T,T]\) contributes

① integrate

\[\hat f(s)=\int_{-T}^{T}e^{-isx}\,dx=\Big[\frac{e^{-isx}}{-is}\Big]_{-T}^{T}\]

② simplify (because \(e^{-isT}-e^{isT}=-2i\sin sT\))

\[\hat f(s)=\frac{e^{-isT}-e^{isT}}{-is}=\frac{2\sin sT}{s}\]

③ \(s=0\) separately (because the formula has \(\frac1s\)): \(\hat f(0)=\int_{-T}^{T}1\,dx=2T\)

!copy **Pair:** \[\text{box on }|x|\le T\ \longrightarrow\ \frac{2\sin sT}{s}\]

**Check:** even ⇒ real; \(\hat f(0)=2T=\) area

Used in [19.8](#s1-c12), [20.1](#s2-c2), [20.10](#s2-c11), [21.6](#s3-c7)

### 讲解: 按定义算
第一道例题按定义算。\(f\) 在 \([-T,T]\) 外面是 0，所以积分只剩这一段。

积分 \(e^{-isx}\) 时注意分母是 \(-is\)，负号最容易丢。代上下限以后分子是 \(e^{-isT}-e^{isT}=-2i\sin sT\)，和分母的 \(-is\) 约掉，得到 \(\frac{2\sin sT}{s}\)。偶函数，结果是实数，检查通过。

最后一行别省：答案里有 \(\frac1s\)，\(s=0\) 要单独说。直接积分得 \(2T\)，也就是盒子的面积，和 \(\frac{2\sin sT}{s}\) 在 \(s\to0\) 时的极限一致。一般地，\(\hat f(0)=\int f\,dx\)，是检查答案的好办法。

## Example 2: one-sided exponential | 19.6 ★ · lecture notes
- **Given:** \(f=e^{-ax}\) for \(x\ge0\), \(f=0\) for \(x\lt0\); \(a\gt0\)
- **Plan:** combine the exponentials, then [T12](#s1-c6) with \(c=a+is\)

① start at 0 (because \(f=0\) for \(x\lt0\))

\[\hat f(s)=\int_0^\infty e^{-(a+is)x}\,dx\]

② use [T12](#s1-c6) (because \(\mathrm{Re}(a+is)=a\gt0\) ⇒ upper limit gives 0)

\[\hat f(s)=\frac1{a+is}=\frac{a-is}{a^2+s^2}\]

**Check:** \(f\) neither even nor odd ⇒ a complex \(\hat f\) is expected

**Careful:** \(e^{-ax}\) on all of \(\mathbb R\) blows up as \(x\to-\infty\): no transform.

### 讲解: 合并指数再积分
这里的函数只在 \(x\ge0\) 上不为零，所以积分从 0 开始。把两个指数合并成 \(e^{-(a+is)x}\)，就是预备工具 [T12](#s1-c6) 的积分，\(c=a+is\)，实部 \(a\gt0\)，结果是 \(\frac1c\)。

注意结果是复数：这个函数既不是偶函数也不是奇函数，所以变换既有实部又有虚部。用共轭把分母化成实数就是最后一个等号。

为什么要“单边”？因为 \(e^{-ax}\) 在 \(x\to-\infty\) 时是爆炸增长的，整条直线上的积分不收敛。这正说明了傅里叶变换要求函数在两端都衰减。

## Example 3: \(e^{-a|x|}\) | 19.7 ★★ · lecture notes
- **Given:** \(g=e^{-a|x|}\), \(a\gt0\)
- **Plan:** remove \(|x|\) by splitting at 0; each half is like [19.6](#s1-c10)

① \(x\lt0\): \(|x|=-x\) ⇒ \(g=e^{ax}\)

\[\begin{aligned}\hat g(s)&=\int_{-\infty}^{0}e^{(a-is)x}\,dx\\&\quad+\int_0^\infty e^{-(a+is)x}\,dx\end{aligned}\]

② each integral by [T12](#s1-c6), then add the conjugate fractions

\[\hat g(s)=\frac1{a-is}+\frac1{a+is}=\frac{2a}{a^2+s^2}\]

!copy **Pair:** \[e^{-a|x|}\ \longrightarrow\ \frac{2a}{a^2+s^2}\]

**Check:** even ⇒ real; \(\hat g(0)=\frac2a=\) area

Used in [20.4](#s2-c5), [20.9](#s2-c10), [20.10](#s2-c11)

### 讲解: 绝对值先拆成两段
带绝对值的函数先去绝对值：\(x\lt0\) 时 \(e^{-a|x|}=e^{ax}\)。左半段积分是 \(\int_{-\infty}^0e^{(a-is)x}dx\)，下限 \(-\infty\) 处因为 \(e^{ax}\to0\) 贡献 0，结果 \(\frac1{a-is}\)。右半段就是上一题。

两个共轭分数相加，分子 \((a+is)+(a-is)=2a\)，分母 \(a^2+s^2\)。这个变换对要背，后面的性质题、反演题都从它出发。

也可以直接用偶函数捷径：\(2\int_0^\infty e^{-ax}\cos sx\,dx\)，结果一样，你可以当作练习。

**注意：**讲义第 106 页把这个结果写成了 \(\frac{2s}{a^2+s^2}\)，那是笔误。正确的是 \(\frac{2a}{a^2+s^2}\)（\(s=0\) 时应该等于面积 \(\frac2a\)）。

## Example 4: a box on \([0,2]\) | 19.8 ★★
- **Given:** \(f=1\) on \(0\le x\le2\), 0 otherwise
- **Plan:** integrate, then factor out the phase of the midpoint \(x=1\)

① integrate

\[\hat f(s)=\int_0^2e^{-isx}\,dx=\frac{1-e^{-2is}}{is}\]

② factor out \(e^{-is}\) (because it makes the bracket symmetric: \(e^{is}-e^{-is}\))

\[\begin{aligned}\hat f(s)&=e^{-is}\cdot\frac{e^{is}-e^{-is}}{is}\\&=e^{-is}\,\frac{2\sin s}{s}\end{aligned}\]

**So:** = (box of [19.5](#s1-c9) with \(T=1\)) \(\times\ e^{-is}\)

- **Why:** it is that box moved right by 1 ⇒ shift rule ([20.8](#s2-c9))

### 讲解: 提出中间的相位
这道题的技巧在第二行：直接积分得到 \(\frac{1-e^{-2is}}{is}\)，看不出是什么。从分子里提出 \(e^{-is}\)，也就是区间中点 \(x=1\) 对应的相位，剩下的 \(e^{is}-e^{-is}=2i\sin s\) 就能化简。

结果是“半宽为 1 的盒子的变换”乘上 \(e^{-is}\)。这不是巧合：\([0,2]\) 上的盒子就是 \([-1,1]\) 上的盒子向右平移 1。下一讲的平移性质说，平移 \(c\) 就是乘 \(e^{-ics}\)。

结果是复数，因为这个盒子关于原点不对称。

## Example 5: a cosine pulse | 19.9 ★★★
- **Given:** \(f=\cos x\) on \(|x|\le\frac\pi2\), 0 otherwise
- **Plan:** even ⇒ [19.4](#s1-c8); turn the product of cosines into a sum; simplify the sines

① shortcut and product formula

\[\begin{aligned}\cos A\cos B=\tfrac12\big[&\cos(A-B)\\&+\cos(A+B)\big]\end{aligned}\]

② integrate each cosine

\[\begin{aligned}\hat f(s)&=2\int_0^{\pi/2}\cos x\cos sx\,dx\\&=\int_0^{\pi/2}\cos(1-s)x\,dx\\&\quad+\int_0^{\pi/2}\cos(1+s)x\,dx\\&=\frac{\sin\frac{(1-s)\pi}2}{1-s}+\frac{\sin\frac{(1+s)\pi}2}{1+s}\end{aligned}\]

③ both sines are \(\cos\frac{\pi s}2\) (because \(\sin(\frac\pi2\pm\theta)=\cos\theta\))

\[\begin{aligned}\hat f(s)&=\cos\frac{\pi s}2\Big(\frac1{1-s}+\frac1{1+s}\Big)\\&=\frac{2\cos\frac{\pi s}2}{1-s^2}\end{aligned}\]

④ \(s=\pm1\) separately (because the denominator vanishes): the limit is \(\frac\pi2\)

**Check:** even ⇒ real; \(\hat f(0)=2=\int_{-\pi/2}^{\pi/2}\cos x\,dx\)

### 讲解: 三个工具一起用
这是一道综合题，三个工具一起用：偶函数捷径、积化和差、诱导公式。

先用捷径，变成 \(2\int_0^{\pi/2}\cos x\cos sx\,dx\)。两个余弦相乘不好积，用积化和差拆成两个单独的余弦，每个都能直接积：\(\int\cos kx\,dx=\frac{\sin kx}{k}\)。

代上限 \(\frac\pi2\) 后，两个正弦看起来不一样，其实都等于 \(\cos\frac{\pi s}2\)：\(\sin\frac{(1-s)\pi}2=\sin(\frac\pi2-\frac{\pi s}2)\)，另一个是 \(\sin(\frac\pi2+\frac{\pi s}2)\)。提出来以后通分，得到漂亮的答案。

别忘了特殊点：\(s=\pm1\) 时分母为 0，原来的积分里 \(\frac{\sin 0}{0}\) 那一项要按 \(\int_0^{\pi/2}1\,dx\) 来算，结果是 \(\frac\pi2\)，也等于公式的极限。

## Wide function, narrow transform | 19.10
- **Observe:** as \(f\) spreads out, \(\hat f\) piles up near \(s=0\)

<figure class="fig"><div class="figgrid">
<div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="264" height="220" viewBox="0 0 264 220" role="img" aria-label="A narrow box" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip10-ftpair00"><rect x="46" y="12" width="206" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−6</text><path d="M80.3 12L80.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="80.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−4</text><path d="M114.7 12L114.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="114.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2</text><path d="M149 12L149 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="149" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M183.3 12L183.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="183.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M217.7 12L217.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="217.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M252 12L252 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="252" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">6</text><path d="M46 166.3L252 166.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="170.3" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 106.9L252 106.9" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="110.9" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 47.6L252 47.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="51.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 166.3L252 166.3M149 12L149 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="206" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip10-ftpair00)"><path d="M46 166.3L141.3 166.3L141.3 47.6L156.7 47.6L156.7 166.3L252 166.3" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="247" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text></g></svg><div class="lab">a narrow box</div></div>
<div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="264" height="220" viewBox="0 0 264 220" role="img" aria-label="Its transform: low and wide" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip13-ftpair10"><rect x="46" y="12" width="206" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−12</text><path d="M80.3 12L80.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="80.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−8</text><path d="M114.7 12L114.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="114.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−4</text><path d="M149 12L149 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="149" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M183.3 12L183.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="183.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M217.7 12L217.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="217.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">8</text><path d="M252 12L252 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="252" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">12</text><path d="M46 190L252 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="194" fill="var(--muted)" font-size="12.5" text-anchor="end">−2</text><path d="M46 156.1L252 156.1" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="160.1" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 122.2L252 122.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="126.2" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 88.3L252 88.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="92.3" fill="var(--muted)" font-size="12.5" text-anchor="end">4</text><path d="M46 54.4L252 54.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="58.4" fill="var(--muted)" font-size="12.5" text-anchor="end">6</text><path d="M46 20.5L252 20.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="24.5" fill="var(--muted)" font-size="12.5" text-anchor="end">8</text><path d="M46 156.1L252 156.1M149 12L149 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="206" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip13-ftpair10)"><path d="M46 158.3L55.3 159.2L65 159.4L70.9 159.1L79.2 158.1L88 156.3L95.3 154.3L118.2 146.6L127 144L136.8 141.9L145.6 141L152.4 141L158.3 141.5L161.2 141.9L169 143.5L179.8 146.6L202.7 154.3L210 156.3L218.8 158.1L227.1 159.1L233 159.4L242.7 159.2L252 158.3" fill="none" stroke="var(--kaki)" stroke-width="2.3" stroke-linejoin="round"/></g><text x="247" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">s</text></g></svg><div class="lab">its transform: low and wide</div></div>
<div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="264" height="220" viewBox="0 0 264 220" role="img" aria-label="A wide box" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip14-ftpair20"><rect x="46" y="12" width="206" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−6</text><path d="M80.3 12L80.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="80.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−4</text><path d="M114.7 12L114.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="114.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2</text><path d="M149 12L149 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="149" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M183.3 12L183.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="183.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M217.7 12L217.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="217.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M252 12L252 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="252" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">6</text><path d="M46 166.3L252 166.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="170.3" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 106.9L252 106.9" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="110.9" fill="var(--muted)" font-size="12.5" text-anchor="end">0.5</text><path d="M46 47.6L252 47.6" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="51.6" fill="var(--muted)" font-size="12.5" text-anchor="end">1</text><path d="M46 166.3L252 166.3M149 12L149 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="206" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip14-ftpair20)"><path d="M46 166.3L110.6 166.3L110.6 47.6L187.4 47.6L187.4 166.3L252 166.3" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text x="247" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">x</text></g></svg><div class="lab">a wide box</div></div>
<div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="264" height="220" viewBox="0 0 264 220" role="img" aria-label="Its transform: high and narrow" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip17-ftpair30"><rect x="46" y="12" width="206" height="178"/></clipPath></defs><path d="M46 12L46 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="46" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−12</text><path d="M80.3 12L80.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="80.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−8</text><path d="M114.7 12L114.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="114.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">−4</text><path d="M149 12L149 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="149" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M183.3 12L183.3 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="183.3" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M217.7 12L217.7 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="217.7" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">8</text><path d="M252 12L252 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="252" y="208" fill="var(--muted)" font-size="12.5" text-anchor="middle">12</text><path d="M46 190L252 190" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="194" fill="var(--muted)" font-size="12.5" text-anchor="end">−2</text><path d="M46 156.1L252 156.1" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="160.1" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 122.2L252 122.2" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="126.2" fill="var(--muted)" font-size="12.5" text-anchor="end">2</text><path d="M46 88.3L252 88.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="92.3" fill="var(--muted)" font-size="12.5" text-anchor="end">4</text><path d="M46 54.4L252 54.4" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="58.4" fill="var(--muted)" font-size="12.5" text-anchor="end">6</text><path d="M46 20.5L252 20.5" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="24.5" fill="var(--muted)" font-size="12.5" text-anchor="end">8</text><path d="M46 156.1L252 156.1M149 12L149 190" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="206" height="178" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip17-ftpair30)"><path d="M46 153.3L47.5 153.3L49.4 153.9L51.4 155.1L54.3 157.4L56.7 158.9L58.2 159.3L59.2 159.3L60.6 159L62.1 158.2L67.5 153.7L68.9 152.8L70.4 152.4L71.4 152.4L72.4 152.6L73.8 153.4L75.3 154.6L78.2 157.7L80.2 159.4L82.1 160.4L83.1 160.5L85.1 159.9L86.5 158.7L89 155.9L90.9 153.4L92.4 151.9L93.8 151L95.3 150.7L96.8 151.2L98.2 152.5L100.2 155.1L104.1 161L106 162.7L107.5 163L109 162.3L110.4 160.6L112.4 157.1L115.3 150.9L117.3 147.7L118.7 146.5L119.7 146.4L120.7 146.9L121.2 147.4L122.6 149.9L124.6 155.1L127 163.1L129.5 169.9L130.9 172.2L131.9 172.6L132.4 172.4L133.4 171.1L134.4 168.6L135.8 162.5L137.3 154L138.3 147L143.1 106.5L145.6 89.8L147 83.4L148 81L148.5 80.4L149 80.2L149.5 80.4L150 81L151 83.4L152.4 89.8L154.9 106.5L159.7 147L160.7 154L162.2 162.5L163.6 168.6L164.6 171.1L165.6 172.4L166.1 172.6L167.1 172.2L168.5 169.9L171 163.1L173.4 155.1L175.4 149.9L176.8 147.4L177.3 146.9L178.3 146.4L179.3 146.5L180.7 147.7L182.7 150.9L185.6 157.1L187.6 160.6L189 162.3L190.5 163L192 162.7L193.9 161L197.8 155.1L199.8 152.5L201.2 151.2L202.7 150.7L204.2 151L205.6 151.9L207.1 153.4L209 155.9L211.5 158.7L212.9 159.9L214.9 160.5L215.9 160.4L217.8 159.4L219.8 157.7L222.7 154.6L224.2 153.4L225.6 152.6L226.6 152.4L227.6 152.4L229.1 152.8L230.5 153.7L235.9 158.2L237.4 159L238.8 159.3L239.8 159.3L241.3 158.9L243.7 157.4L246.6 155.1L248.6 153.9L250.5 153.3L252 153.3" fill="none" stroke="var(--kaki)" stroke-width="2.3" stroke-linejoin="round"/></g><text x="247" y="183" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">s</text></g></svg><div class="lab">its transform: high and narrow</div></div>
</div><figcaption>A narrow function has a wide transform, and the other way round.</figcaption></figure>

**So:** \(f\) wide ⇔ \(\hat f\) narrow and tall at \(s=0\) (\(\hat f(0)=\int f\))

- **Extremes:** constant 1 ⇒ only \(s=0\); a spike \(\delta\) ⇒ every \(s\) equally ([20.6](#s2-c7))

### 讲解: 越窄的函数，频率越宽
规律是：\(f\) 越“宽”，越接近常数，\(\hat f\) 就越集中在 \(s=0\) 附近，而且越高（因为 \(\hat f(0)=\int f\) 是面积）；\(f\) 越“窄”，越像尖峰，\(\hat f\) 就越分散。

原因：变化慢的函数主要由低频的波组成；要拼出一个很窄的尖峰，就需要很多高频的波。两个极端情况：常数 1 只含频率 0；无限窄的尖峰（δ 函数）含所有频率，而且每个频率一样多（\(\hat\delta=1\)）。这两件事下一讲会正式出现。

## [copy] In your notebook | 19.11 · the lecture in short
### Formulas
\[\hat f(s)=\int_{-\infty}^{\infty}f\,e^{-isx}\,dx\] \[f=\frac1{2\pi}\int_{-\infty}^{\infty}\hat f\,e^{isx}\,ds\]

### How to compute a transform
1. split the integral where the formula for \(f\) changes (\(|x|\), a box)
2. integrate with [T12](#s1-c6); say why the ends give 0
3. simplify with [T11](#s1-c5); give \(s=0\) separately
4. check: symmetry ([19.4](#s1-c8)) and \(\hat f(0)=\int f\)

### Pairs
- box \(|x|\le T\): \(\displaystyle \frac{2\sin sT}{s}\)
- \(e^{-ax}\), \(x\ge0\): \(\displaystyle \frac1{a+is}\)
- \(e^{-a|x|}\): \(\displaystyle \frac{2a}{a^2+s^2}\)

### Careful
\(\int e^{-isx}dx=\frac{e^{-isx}}{-is}\) · for \(x\lt0\), \(e^{-a|x|}=e^{+ax}\).

## Before you go on | what you should be able to do
- 写出变换和逆变换公式，符号和 \(2\pi\) 的位置都正确。
- 按定义算出盒子函数、单边指数和 \(e^{-a|x|}\) 的变换。
- 会用奇偶性捷径，并用“实数／纯虚数”检查答案。
- 能把复数形式的傅里叶级数化成实数形式。

## [practice] Check yourself | try first, then open the answer
? Find \(\hat f(s)\) for \(f=3\) on \(|x|\le2\) and \(f=0\) otherwise. | ★
:
\[\begin{aligned}\hat f(s)&=\int_{-2}^{2}3\,e^{-isx}\,dx\\&=3\cdot\frac{e^{-2is}-e^{2is}}{-is}=\frac{6\sin2s}{s}\end{aligned}\]

At \(s=0\): \(\hat f(0)=\int f\,dx=12\), which is also the limit of \(\frac{6\sin2s}{s}\).

**思路** 3 倍的盒子函数（\(T=2\)）。直接积分，最后单独写出 \(s=0\) 的值。

? Compute the transform of \(e^{-3|x|}\) from the definition. | ★★
: For \(x\lt0\), \(e^{-3|x|}=e^{3x}\). The boundary terms at \(\pm\infty\) vanish because \(e^{-3|x|}\to0\).

\[\int_{-\infty}^0e^{(3-is)x}\,dx=\frac1{3-is}\] \[\int_0^\infty e^{-(3+is)x}\,dx=\frac1{3+is}\] \[\begin{aligned}\hat f(s)&=\frac{(3+is)+(3-is)}{9+s^2}\\&=\frac6{9+s^2}\end{aligned}\]

Real and even, as it must be for an even function.

**思路** \(x\lt0\) 时 \(|x|=-x\)。拆成两段积分，每段写出为什么 \(\pm\infty\) 处为 0。

? Find the transform of \(f=1\) on \(0\le x\le1\) (0 otherwise), and write it as a phase factor times a real function. | ★★
:
\[\hat f(s)=\int_0^1e^{-isx}\,dx=\frac{1-e^{-is}}{is}\] \[\begin{aligned}\frac{1-e^{-is}}{is}&=e^{-is/2}\,\frac{e^{is/2}-e^{-is/2}}{is}\\&=e^{-is/2}\cdot\frac{2\sin(s/2)}{s}\end{aligned}\]

This is the box of half-width \(\frac12\) (L19 Example 1, \(T=\frac12\)) shifted right by \(\frac12\), which explains the factor \(e^{-is/2}\). \(\hat f(0)=1\).

**思路** 直接积分；然后提出 \(e^{-is/2}\)，剩下的部分用 \(e^{i\theta}-e^{-i\theta}=2i\sin\theta\)。

? Find the transform of the triangle \(f=1-|x|\) for \(|x|\le1\), \(f=0\) otherwise. | ★★★
:
\[\hat f(s)=2\int_0^1(1-x)\cos sx\,dx\]

By parts with \(u=1-x\), \(dv=\cos sx\,dx\). The boundary term is 0 at both ends:

\[\begin{aligned}\hat f(s)&=\Big[\frac{2(1-x)\sin sx}{s}\Big]_0^1\\&\quad+\frac2s\int_0^1\sin sx\,dx\\&=0+\frac2s\cdot\frac{1-\cos s}{s}\end{aligned}\] \[\hat f(s)=\frac{2(1-\cos s)}{s^2}=\frac{4\sin^2(s/2)}{s^2}\]

using \(1-\cos s=2\sin^2\frac s2\). Check: \(\hat f(0)=1\), the area of the triangle.

**思路** 偶函数，用 \(2\int_0^1(1-x)\cos sx\,dx\)，分部积分一次。另一种方法见 L20 例 7（两个盒子的卷积）。

? Find the transform of \(e^{-a|x|}\cos bx\) (\(a\gt0\)). | ★★★
: With \(g=e^{-a|x|}\) and \(\hat g=\frac{2a}{a^2+s^2}\):

\[\begin{aligned}\hat f(s)&=\tfrac12\hat g(s-b)+\tfrac12\hat g(s+b)\\&=\frac{a}{a^2+(s-b)^2}\\&\quad+\frac{a}{a^2+(s+b)^2}\end{aligned}\]

Two bumps, centred at the frequencies \(s=\pm b\) of the cosine. The answer is real and even, as \(f\) is even.

**思路** \(\cos bx=\frac12(e^{ibx}+e^{-ibx})\)，再用调制性质 \(e^{icx}f\to\hat f(s-c)\)。
