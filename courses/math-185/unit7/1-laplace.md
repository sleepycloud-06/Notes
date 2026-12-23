# The Laplace transform | Lecture 22 · 拉普拉斯变换

## The plan of this lecture | 22.0
- **Question:** ODE solutions often grow and come with initial values. Which transform handles that?

1. why Fourier fails ⇒ integrate over \(t\ge0\) against \(e^{-st}\)
2. the basic table, from the definition
3. rules: derivative (brings in \(f(0)\)), multiply by \(t\)
4. compared with Fourier: the new \(-f(0)\)
5. using table + rules

Next lecture: [23.3](#s2-c6) turns this into a recipe for ODEs

### 讲解: 这一讲的思路
这一讲从一个问题出发：傅里叶变换处理不了增长的函数。拉普拉斯变换的定义就是为了解决这一点。

接下来的顺序是：先用定义推出一张基本表，再推出规则（最重要的是导数规则，它把初值带进方程），然后和傅里叶变换对比，看清楚“新”的东西只有 \(-f(0)\) 这一项。最后用表和规则算几个变换，为下一讲解 ODE 做准备。

## Why a new transform | 22.1
- **Problem:** \(y'=y\) has solutions \(ce^t\), which grow ⇒ \(\int_{-\infty}^\infty ce^te^{-isx}\) diverges: Fourier fails
- **Fix:** ① integrate only over \(t\ge0\) (where initial value problems live) ② use the real factor \(e^{-st}\), which decays and beats \(e^{at}\) once \(s\gt a\)

!copy **Laplace transform:** \[\mathcal L[f](s)=\int_0^\infty f(t)\,e^{-st}\,dt\]

- only \(t\ge0\) matters
- exists for \(s\) large: \(f\sim e^{at}\) ⇒ need \(s\gt a\)
- notation: \(\mathcal L[f]\) or \(F(s)\); \(\mathcal L[y]=Y(s)\); no \(i\), no \(2\pi\)

### 讲解: 增长的函数怎么办
傅里叶变换要求函数在两端都衰减，可 ODE 的解经常是增长的，比如 \(y'=y\) 的解 \(ce^t\)。所以需要一个新的变换。

拉普拉斯变换做了两个改变：第一，只积分 \(t\ge0\) 这一半，正好适合“从 \(t=0\) 开始”的初值问题；第二，用实数因子 \(e^{-st}\) 代替 \(e^{-isx}\)，它自己会衰减。只要 \(s\) 足够大，\(e^{-st}\) 就能压住 \(f\) 的增长。

变换的结果是 \(s\) 的函数，常写成大写字母：\(y\) 的变换写成 \(Y(s)\)，\(f\) 的写成 \(F(s)\)。它的角色和 \(\hat f\) 一样。

## The basic table, derived | 22.2
- **Plan:** definition; the upper limit gives 0 whenever the exponent is negative

① constant (\(s\gt0\))

\[\begin{aligned}\mathcal L[1]&=\int_0^\infty e^{-st}\,dt\\&=\Big[-\frac{e^{-st}}{s}\Big]_0^\infty=\frac1s\end{aligned}\]

② switched on at \(T\) (1 for \(t\ge T\), 0 before; \(H(t-T)\) in L24): start at \(T\)

\[\int_T^\infty e^{-st}\,dt=\frac{e^{-sT}}{s}\]

③ exponential (\(s\gt a\) ⇒ \(a-s\lt0\))

\[\begin{aligned}\mathcal L[e^{at}]&=\int_0^\infty e^{(a-s)t}\,dt\\&=\Big[\frac{e^{(a-s)t}}{a-s}\Big]_0^\infty=\frac1{s-a}\end{aligned}\]

④ \(t\), by parts (because boundary term 0 at both ends (\(e^{-st}\) at \(\infty\), the factor \(t\) at 0))

\[\begin{aligned}\mathcal L[t]&=\Big[-\frac{t\,e^{-st}}{s}\Big]_0^\infty+\frac1s\int_0^\infty e^{-st}dt\\&=\frac1{s^2}\end{aligned}\]

### 讲解: 四个结果都用定义推一遍
这四个结果都要会用定义推导。

①：上限代 \(\infty\) 时 \(e^{-st}\to0\)，这需要 \(s\gt0\)。

②：信号在 \(T\) 之前是 0，积分从 \(T\) 开始。\(T=0\) 时退化成 ①。

③：两个指数合并成 \(e^{(a-s)t}\)，只有 \(a-s\lt0\) 时上限才是 0，所以要写“for \(s\gt a\)”。结果是 \(\frac1{s-a}\)，注意是减号：\(e^{2t}\to\frac1{s-2}\)，\(e^{-3t}\to\frac1{s+3}\)。

④：分部积分，\(u=t\)，\(dv=e^{-st}dt\)。边界项两端都是 0：\(\infty\) 处因为 \(e^{-st}\)，0 处因为因子 \(t\)。剩下的积分就是 ①。

## Rules | 22.3
!copy **Derivative:** \(\mathcal L[f']=s\,\mathcal L[f]-f(0)\)

- **Proof:** by parts; the boundary term is \(0-f(0)\) because the integral starts at 0

\[\begin{aligned}\mathcal L[f']&=\int_0^\infty f'(t)\,e^{-st}\,dt\\&=\Big[f\,e^{-st}\Big]_0^\infty+s\int_0^\infty f\,e^{-st}\,dt\\&=-f(0)+s\,\mathcal L[f]\end{aligned}\]

!copy **Second derivative: apply the rule twice:** \[\mathcal L[f'']=s^2\mathcal L[f]-s\,f(0)-f'(0)\]

!copy **Multiply by t:** \(\mathcal L[t\,f]=-\frac{d}{ds}\,\mathcal L[f]\)

(because \(t\,e^{-st}=-\frac{d}{ds}e^{-st}\); differentiate under the integral sign)

**So:** powers of \(t\) with no new integrals:

\[\mathcal L[t^2]=-\frac{d}{ds}\frac1{s^2}=\frac2{s^3}\] \[\mathcal L[t^n]=\frac{n!}{s^{n+1}}\]

### 讲解: 初值自动进入方程
**最重要的公式**是第一个方框。证明还是分部积分，和傅里叶规则 1 一模一样，只有边界项不同：下限是 0 而不是 \(-\infty\)，\(f(0)\) 不会消失，于是多出 \(-f(0)\)。

二阶导数把一阶公式用两次（把 \(f''\) 看成 \((f')'\)）：

\[\begin{aligned}\mathcal L[f'']&=s\,\mathcal L[f']-f'(0)\\&=s\big(s\mathcal L[f]-f(0)\big)-f'(0)\end{aligned}\]

三项一个都不能少，尤其是中间的 \(-sf(0)\)。

乘 \(t\) 的规则对应傅里叶的规则 2，也是积分号下求导，但这里有负号。有了它，\(t^n\) 不用再分部积分，一路求导下去就是 \(\frac{n!}{s^{n+1}}\)。

**注意：**讲义第 124 页推导这条规则时，左边写成了 \(\mathcal L[f(t)]\)，应该是 \(\mathcal L[t\,f(t)]\)。

## Compare with Fourier | 22.4
**Fourier**

\[\widehat{f'}=is\,\hat f\] \[\widehat{xf}=i\,\hat f'\]

**Laplace**

\[\mathcal L[f']=s\mathcal L[f]-f(0)\] \[\mathcal L[tf]=-\tfrac{d}{ds}\mathcal L[f]\]

- **Same:** derivative ⇒ multiply by the variable; multiply by the variable ⇒ derivative
- **New:** \(-f(0)\) (because the integral starts at 0, not \(-\infty\))

**So:** **initial conditions enter the equation automatically**

### 讲解: 两套规则对照着记
把两个变换的规则并排写，你会发现它们几乎一样：求导变成乘变量，乘变量变成求导。

唯一的新东西是 \(-f(0)\)。它来自分部积分的下限 \(t=0\)。正是这一项让初始条件 \(y(0)\)、\(y'(0)\) 自动进入方程，所以拉普拉斯变换特别适合解初值问题：不用先求通解再定常数，L23 会看到。

## Examples 1 and 2: reading the table both ways | 22.5 ★
① linearity: term by term from [22.2](#s1-c3)

\[\mathcal L[5+3t-2e^{-t}]=\frac5s+\frac3{s^2}-\frac2{s+1}\]

② \(\sinh bt=\frac12(e^{bt}-e^{-bt})\) (plan: two exponentials, then combine)

\[\begin{aligned}\mathcal L[\sinh bt]&=\frac12\Big(\frac1{s-b}-\frac1{s+b}\Big)\\&=\frac{b}{s^2-b^2}\end{aligned}\]

same way: \(\displaystyle \mathcal L[\cosh bt]=\frac{s}{s^2-b^2}\)

Used in [25.5](#s4-c6) (\(D^2-\omega^2\))

### 讲解: 查表和倒查
①：拉普拉斯变换是线性的，逐项查表：常数 5 给 \(\frac5s\)，\(3t\) 给 \(\frac3{s^2}\)，\(-2e^{-t}\) 给 \(-\frac2{s+1}\)。

②：双曲函数写成指数，用两次 \(\frac1{s-a}\)，通分。和三角函数比一比：\(\sin bt\to\frac{b}{s^2+b^2}\)（下一讲），双曲正弦只是分母的加号变成减号。这个在 L25 求 \(D^2-\omega^2\) 的格林函数时会用到。

## Example 3: multiply by \(t\) | 22.6 ★★
- **Plan:** \(t\)-rule on \(\mathcal L[e^{at}]=\frac1{s-a}\)

\[\mathcal L[t\,e^{2t}]=-\frac{d}{ds}\Big(\frac1{s-2}\Big)=\frac1{(s-2)^2}\] \[\mathcal L[t^2e^{-t}]=\frac{d^2}{ds^2}\Big(\frac1{s+1}\Big)=\frac2{(s+1)^3}\]

(because two factors of \(t\) ⇒ \((-1)^2=+1\))

!copy **Pair (repeated roots):** \(t\,e^{at}\ \longrightarrow\ \frac1{(s-a)^2}\)

Used in [23.6](#s2-c9), [25.5](#s4-c6)

### 讲解: 乘 t 就求导加负号
\(t\) 乘一个已知函数，就对那个函数的变换求导再加负号。\(\frac{d}{ds}(s-2)^{-1}=-(s-2)^{-2}\)，负负得正。

\(t^2\) 就用两次，两个负号抵消，变成二阶导数。

方框里这一对非常重要：下一讲遇到特征方程有重根时，\(Y(s)\) 里会出现 \(\frac1{(s-a)^2}\)，它对应的就是 \(te^{at}\)。这和 L7 里重根时“多乘一个 \(t\)”是同一件事。

## Example 4: a transform with no integral | 22.7 ★★★
- **Idea:** transform an equation that \(f\) satisfies, as in [21.1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit6-fourier-transform.html#s3-c2)

① \(f=e^{at}\) satisfies \(f'=af\), \(f(0)=1\)

② transform with the derivative rule:

\[s\,F-1=a\,F\;\Longrightarrow\;F=\frac1{s-a}\]

Same idea: [practice 1.4](#s1-c11) (\(\sin bt\))

### 讲解: 不积分也能求变换
这是 L21 高斯那个技巧的拉普拉斯版本：不直接积分，而是对函数满足的微分方程做变换。左边用导数规则，\(f(0)=1\) 带进来，右边就是 \(aF\)，解一个一次方程就完了。

它的好处是不用担心积分怎么算。比如 \(\sin bt\) 满足 \(f''=-b^2f\)，\(f(0)=0\)，\(f'(0)=b\)，同样两行就能得到它的变换，这是[练习 1.4](#s1-c11)。

## [copy] In your notebook | 22.8 · the lecture in short
### The main points
| \(f(t)\) | \(F(s)\) |
|---|---|
| \(1\) | \(\displaystyle \frac1s\) |
| \(t^n\) | \(\displaystyle \frac{n!}{s^{n+1}}\) |
| \(e^{at}\) | \(\displaystyle \frac1{s-a}\) |
| \(t\,e^{at}\) | \(\displaystyle \frac1{(s-a)^2}\) |

- \(\mathcal L[f']=sF-f(0)\)
- \(\mathcal L[f'']=s^2F-sf(0)-f'(0)\)
- \(\mathcal L[tf]=-F'(s)\)

### Careful
don't drop \(-f(0)\) or \(-sf(0)\) · \(e^{at}\to\frac1{s-a}\), not \(\frac1{s+a}\) · the \(t\)-rule has a minus sign.

## Before you go on | what you should be able to do
- 用定义推出 \(\mathcal L[1]\)、\(\mathcal L[e^{at}]\)、\(\mathcal L[t]\)，并说明对哪些 \(s\) 成立。
- 证明 \(\mathcal L[f']=s\mathcal L[f]-f(0)\)，写出 \(\mathcal L[f'']\)。
- 用 \(\mathcal L[tf]=-\frac{d}{ds}\mathcal L[f]\) 求 \(\mathcal L[t^n]\) 和 \(\mathcal L[te^{at}]\)。

## [practice] Check yourself | try first, then open the answer
? Find \(\mathcal L[4-2t+3e^{5t}]\). | ★
:
\[\frac4s-\frac2{s^2}+\frac3{s-5}\qquad(s\gt5)\]

**思路** 线性，逐项查表。

? Find \(\mathcal L[t^3]\) and \(\mathcal L[\cos3t-2\sin3t]\). | ★
:
\[\mathcal L[t^3]=\frac{3!}{s^4}=\frac6{s^4}\] \[\mathcal L[\cos3t-2\sin3t]=\frac{s-6}{s^2+9}\]

**思路** \(t^n\to\frac{n!}{s^{n+1}}\)；\(\sin bt\) 的分子是 \(b\)。

? Find \(\mathcal L[t\,e^{-3t}]\) and \(\mathcal L[t\cos t]\). | ★★
:
\[\mathcal L[t\,e^{-3t}]=-\frac{d}{ds}\frac1{s+3}=\frac1{(s+3)^2}\] \[\begin{aligned}\mathcal L[t\cos t]&=-\frac{d}{ds}\frac{s}{s^2+1}\\&=-\frac{(s^2+1)-2s^2}{(s^2+1)^2}\\&=\frac{s^2-1}{(s^2+1)^2}\end{aligned}\]

**思路** 乘 \(t\) → \(-\frac{d}{ds}\)。第二个用商的求导法则。

? Find \(\mathcal L[\sin bt]\) without integrating, using \(f''=-b^2f\), \(f(0)=0\), \(f'(0)=b\). | ★★★
:
\[s^2F-s\cdot0-b=-b^2F\] \[(s^2+b^2)F=b\] \[F=\frac{b}{s^2+b^2}\]

**思路** 和 L22 例 4 一样：对 \(f\) 满足的方程做变换，代入初值，解出 \(F\)。

? Prove \(\mathcal L[t^n]=\frac{n!}{s^{n+1}}\) for all \(n\ge0\). | ★★★
: Base case: \(\mathcal L[1]=\frac1s=\frac{0!}{s}\). If \(\mathcal L[t^n]=\frac{n!}{s^{n+1}}\), then

\[\begin{aligned}\mathcal L[t^{n+1}]&=-\frac{d}{ds}\big(n!\,s^{-(n+1)}\big)\\&=\frac{(n+1)!}{s^{n+2}}\end{aligned}\]

**思路** 数学归纳法，每一步用 \(\mathcal L[tf]=-\frac{d}{ds}\mathcal L[f]\)。
