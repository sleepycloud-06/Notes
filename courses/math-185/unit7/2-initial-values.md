# Solving equations with the Laplace transform | Lecture 23 · 用拉普拉斯变换解 ODE

## The plan of this lecture | 23.0
- **Question:** How do we solve a constant-coefficient initial value problem with the Laplace transform?

1. finish the table: \(\cos bt\), \(\sin bt\), \(t\sin bt\)
2. \(s\)-shift, needed for complex roots
3. the four-step recipe
4. the recipe on each kind of root: simple, repeated, imaginary, resonance, complex
5. denominator of \(Y\) ⇒ form of the answer

### 讲解: 这一讲的思路
上一讲准备好了表和规则，这一讲把它们组装成解 ODE 的方法。先把表补全（三角函数），再补一个处理复根要用的 \(s\) 平移，然后给出四步法。

例题按特征根的类型排列：单根、重根、纯虚根、共振、复根。每一类在 \(Y(s)\) 的分母上都有固定的样子，所以最后用一张“分母 → 答案”对照表收尾。

## Warm-up: cosine and sine | 23.1
- **Goal:** \(\mathcal L[\cos bt]\) and \(\mathcal L[\sin bt]\)
- **Plan:** one integral for \(e^{ibt}=\cos bt+i\sin bt\), then take real and imaginary parts (because \(\mathcal L\) is linear)

① [22.2](#s1-c3) ③ with \(a=ib\):

\[\begin{aligned}\int_0^\infty e^{ibt}e^{-st}\,dt&=\frac1{s-ib}\\&=\frac{s+ib}{s^2+b^2}\end{aligned}\]

② real part / imaginary part:

!copy **Table:** \[\mathcal L[\cos bt]=\frac{s}{s^2+b^2}\] \[\mathcal L[\sin bt]=\frac{b}{s^2+b^2}\]

**Check:** \(\cos bt=\frac1b(\sin bt)'\) ⇒ \(\frac1b\big(s\cdot\frac{b}{s^2+b^2}-0\big)=\frac{s}{s^2+b^2}\)

③ \(t\)-rule ([22.3](#s1-c4)):

\[\mathcal L[t\sin bt]=\frac{2bs}{(s^2+b^2)^2}\] \[\mathcal L[t\cos bt]=\frac{s^2-b^2}{(s^2+b^2)^2}\]

### 讲解: 一次积分得到两个
讲义的热身题：不分别积 \(\cos\) 和 \(\sin\)（要分部积分两次），而是一次积 \(e^{ibt}\)。它就是 [22.2](#s1-c3) 的指数公式，\(a=ib\)，得到 \(\frac1{s-ib}\)。分母有理化以后，实部就是 \(\cos\) 的变换，虚部就是 \(\sin\) 的变换，因为变换是线性的。

记忆方法：**\(\cos\) 的分子是 \(s\)，\(\sin\) 的分子是 \(b\)**。\(\frac1{s^2+4}\) 对应的是 \(\frac12\sin2t\)，不是 \(\sin2t\)，这是最常见的错误。

最后两个是乘 \(t\) 的规则，共振的题会用到 \(t\sin bt\)。

**注意：**讲义第 124 页把被积函数写成了 \(e^{ib}e^{-st}\)，少了一个 \(t\)，应该是 \(e^{ibt}e^{-st}\)。

## Extra tool: the \(s\)-shift | 23.2
!copy **Not in the notes: justify it in one line:** \(\mathcal L[e^{at}f(t)]=F(s-a)\)

- **Why:** combine the exponentials:

\[\int_0^\infty e^{at}f\,e^{-st}dt=\int_0^\infty f\,e^{-(s-a)t}dt\]

- **Use:** denominators like \((s+1)^2+4\) (complex roots):

\[\mathcal L[e^{-t}\cos2t]=\frac{s+1}{(s+1)^2+4}\] \[\mathcal L[e^{-t}\sin2t]=\frac{2}{(s+1)^2+4}\]

### 讲解: 复根一定用得上
这条讲义里没有，但特征方程有复根时一定要用：分母会是 \((s+1)^2+4\) 这种“配方”的样子，它对应 \(e^{-t}\cos2t\) 和 \(e^{-t}\sin2t\)。

证明只有一行：\(e^{at}\) 和 \(e^{-st}\) 合并成 \(e^{-(s-a)t}\)，也就是把 \(s\) 换成 \(s-a\)。讲义没有这一条，但期末的公式表上有（“first shift”）。

对比 L20 的调制性质：原函数乘指数，变换就平移。两个变换的规律是一样的。

## Partial fractions: cover-up | tool T13
- **Goal:** split \(Y(s)\) into table entries, the last step of every Laplace problem
- **Rule:** coefficient of \(\frac1{s-r}\): **cover** \((s-r)\), set \(s=r\) in what is left

\[\frac1{(s+1)(s+2)}=\frac{A}{s+1}+\frac{B}{s+2}\]

① \(A\): cover \((s+1)\), \(s=-1\): \(A=\frac1{-1+2}=1\)

② \(B\): cover \((s+2)\), \(s=-2\): \(B=\frac1{-2+1}=-1\)

**So:** \(\displaystyle \frac1{(s+1)(s+2)}=\frac1{s+1}-\frac1{s+2}\)

**Check:** \(s=0\): \(\frac12=1-\frac12\)

- **Why:** multiply by \((s+1)\), then \(s=-1\) kills the \(B\) term

### 讲解: 遮盖法要快
讲义里说部分分式“用电脑算”，但简单的情形要会手算，而且要快。拉普拉斯变换解 ODE 的最后一步几乎都要把 \(Y(s)\) 拆成 \(\frac1{s-a}\)、\(\frac1{(s-a)^2}\)、\(\frac{s}{s^2+b^2}\) 这样能直接查表的小块。

**遮盖法为什么对：**把等式两边同乘 \((s+1)\)，得到 \(\frac1{s+2}=A+\frac{B(s+1)}{s+2}\)，再令 \(s=-1\)，含 \(B\) 的项消失，就剩 \(A=\frac1{-1+2}\)。“遮住再代入”就是这一步的简写。

最后代 \(s=0\) 检验一下，十秒钟，能避免整道题白做。

## Repeated and quadratic factors | tool T14
**Repeated factor: \((s-1)^2\) needs two terms**

\[\begin{aligned}&\frac1{(s-1)^2(s-2)}\\&\quad=\frac{A}{s-1}+\frac{B}{(s-1)^2}+\frac{C}{s-2}\end{aligned}\]

① cover-up gives the top power and the simple factor: \(B=\frac1{1-2}=-1\), \(C=\frac1{(2-1)^2}=1\)

② \(\times s\), let \(s\to\infty\): \(0=A+C\) ⇒ \(A=-1\) (because the left side \(\to0\))

**Quadratic factor: numerator \(Bs+C\)**

\[\frac1{s(s^2+\omega^2)}=\frac{A}{s}+\frac{Bs+C}{s^2+\omega^2}\]

③ cover-up: \(A=\frac1{\omega^2}\)

④ \(1=A(s^2+\omega^2)+(Bs+C)s\); compare \(s^2\): \(B=-\frac1{\omega^2}\); compare \(s\): \(C=0\)

!copy **Result:** \[\begin{aligned}&\frac1{s(s^2+\omega^2)}\\&\quad=\frac1{\omega^2}\Big(\frac1s-\frac{s}{s^2+\omega^2}\Big)\end{aligned}\]

Used in [23.4](#s2-c7), [23.6](#s2-c9), [24.5](#s3-c6)

### 讲解: 重根和二次因子
**重根：**\((s-1)^2\) 要配两项，\(\frac{A}{s-1}\) 和 \(\frac{B}{(s-1)^2}\)。遮盖法只能直接给出最高次那一项的系数 \(B\)（遮住整个 \((s-1)^2\) 再代 \(s=1\)）。剩下的 \(A\) 用 ②：两边乘 \(s\) 再令 \(s\to\infty\)，左边趋于 0，右边只剩 \(A+C\)。也可以代一个方便的值，比如 \(s=0\)：\(-\frac12=-A+B-\frac C2\)，结果一样。

**二次因子：**\(s^2+\omega^2\) 在实数范围不能再分解，分子要写成 \(Bs+C\)，然后比较同次项的系数，就是 ④。

方框里的结果在 L24 的热身题里会直接用到：\(\frac1s\) 对应 1，\(\frac{s}{s^2+\omega^2}\) 对应 \(\cos\omega t\)，所以它对应 \(\frac1{\omega^2}(1-\cos\omega t)\)。

**注意：**部分分式算错是拉普拉斯题最常见的出错原因。拆完一定代一个值检验。

## The recipe | 23.3
1. **Transform** both sides; \(Y=\mathcal L[y]\); \(\mathcal L[y']=sY-y(0)\) \(\mathcal L[y'']=s^2Y-sy(0)-y'(0)\) (see [22.3](#s1-c4))
2. **Solve for \(Y\)** (algebra now; the factor in front of \(Y\) is the characteristic polynomial)
3. **Split** by partial fractions ([T13](#s2-c4), [T14](#s2-c5)); complete the square if the roots are complex
4. **Invert** term by term from the table; then check \(y(0)\), \(y'(0)\)

### 讲解: 四步固定顺序
这四步是本讲的全部方法，后面每道例题都按这个顺序写。

第 1 步一定把初值写进去。第 2 步你会发现，\(Y\) 前面的系数正好是特征多项式，比如 \(y''+y'-2y\) 给出 \(s^2+s-2\)，和 L7–9 的特征方程是同一个东西。

和以前的方法比较：以前要先求齐次解，再用待定系数法求特解，最后用初值定常数；拉普拉斯一步到位。代价是部分分式要算对，所以预备工具 [T13](#s2-c4)、[T14](#s2-c5) 要熟。

## Examples 1 and 2: first order | 23.4 ★★
① \(y'=ay\)

- **Transform:** \(sY-y(0)=aY\)
- **Solve:** \(\displaystyle Y=\frac{y(0)}{s-a}\)
- **Invert:** \(y=y(0)\,e^{at}\)

② \(y'+2y=4t\)

- **Transform:** \(\displaystyle sY-y(0)+2Y=\frac4{s^2}\)
- **Solve:** \(\displaystyle Y=\frac{y(0)}{s+2}+\frac4{s^2(s+2)}\)
- **Split:** \(\frac{A}s+\frac{B}{s^2}+\frac{C}{s+2}\): cover-up \(B=\frac4{0+2}=2\), \(C=\frac4{(-2)^2}=1\); \(\times s\), \(s\to\infty\): \(A=-C=-1\) \[\frac4{s^2(s+2)}=\frac2{s^2}-\frac1s+\frac1{s+2}\]
- **Invert:** \(y=\big(y(0)+1\big)e^{-2t}+2t-1\)

### 讲解: 从最简单的开始
①：最简单的一阶方程。注意任意常数自动等于 \(y(0)\)，不用再定。

②：右边 \(4t\) 变换成 \(\frac4{s^2}\)。解出 \(Y\) 后第一项直接查表，第二项要拆。\(s^2\) 是重根，按 [T14](#s2-c5) 的方法：遮盖法得到 \(\frac1{s^2}\) 和 \(\frac1{s+2}\) 的系数，\(\frac1s\) 的系数用“乘 \(s\) 令 \(s\to\infty\)”。

结果里 \(2t-1\) 是特解（以前用待定系数法猜 \(At+B\) 得到的就是它），\((y(0)+1)e^{-2t}\) 是齐次部分，常数已经按初值定好了。

## Example 3: \(y''+y'-2y=0\) | 23.5 ★★ · lecture notes
- **Given:** \(y_0=y(0)\), \(y_1=y'(0)\) left as letters
- **Transform:** \[s^2Y-sy_0-y_1+sY-y_0-2Y=0\]
- **Solve:** \(\displaystyle Y=\frac{sy_0+y_0+y_1}{(s-1)(s+2)}\) (\(s^2+s-2\), roots \(1,-2\))
- **Split:** cover-up at \(s=1\): \(\frac{2y_0+y_1}{3}\); at \(s=-2\): \(\frac{-y_0+y_1}{-3}=\frac{y_0-y_1}3\)
- **Invert:** \[y=\frac{2y_0+y_1}3\,e^{t}+\frac{y_0-y_1}3\,e^{-2t}\]

**Check:** \(t=0\): \(\frac{2y_0+y_1+y_0-y_1}{3}=y_0\)

### 讲解: 初值先用字母
初值用字母 \(y_0\)、\(y_1\) 表示，答案就是一般解。变换时 \(y''\) 带出 \(-sy_0-y_1\)，\(y'\) 带出 \(-y_0\)，一个都别漏。

分母 \((s-1)(s+2)\) 是特征多项式 \(s^2+s-2\) 的分解，根是 1 和 \(-2\)。遮盖法：遮住 \(s-1\)，代 \(s=1\)，分子是 \(y_0+y_0+y_1=2y_0+y_1\)，剩下的分母是 3。

和特征方程法的结果一样，只是 \(c_1\)、\(c_2\) 已经用初值表示好了。代 \(t=0\) 检查：\(\frac{2y_0+y_1+y_0-y_1}3=y_0\)。

## Example 4: \(y''-2y'+y=e^{2t}\), \(y(0)=0\), \(y'(0)=2\) | 23.6 ★★★ · lecture notes
- **Transform:** \(\displaystyle s^2Y-2-2sY+Y=\frac1{s-2}\)
- **Solve:** \(\displaystyle Y=\frac2{(s-1)^2}+\frac1{(s-1)^2(s-2)}\) (repeated root 1)
- **Split:** second piece from [T14](#s2-c5), then combine: \[Y=\frac1{(s-1)^2}-\frac1{s-1}+\frac1{s-2}\]
- **Invert:** \(\frac1{(s-1)^2}\to te^t\) (see [22.6](#s1-c7))

!copy **Answer:** \(y=te^t-e^t+e^{2t}\)

**Check:** \(y(0)=0-1+1=0\), \(y'(0)=1-1+2=2\)

### 讲解: 重根加外力
这道是讲义里最完整的一题：重根加非齐次。

变换：\(y(0)=0\)，所以 \(s^2Y-sy(0)-y'(0)\) 只剩 \(s^2Y-2\)；\(-2y'\) 变成 \(-2sY\)（\(y(0)=0\)）。左边合并成 \((s-1)^2Y-2\)。

第二项的部分分式就是预备工具 [T14](#s2-c5) 算过的：\(-\frac1{s-1}-\frac1{(s-1)^2}+\frac1{s-2}\)。和第一项 \(\frac2{(s-1)^2}\) 合并，\(\frac1{(s-1)^2}\) 的系数是 \(2-1=1\)。

逐项查表：\(\frac1{(s-1)^2}\to te^t\)，\(\frac1{s-1}\to e^t\)，\(\frac1{s-2}\to e^{2t}\)。最后检查两个初值，这一步每次都要做，能发现大部分错误。

## Example 5: \(y''+4y=0\), \(y(0)=1\), \(y'(0)=2\) | 23.7 ★
- **Transform:** \(s^2Y-s-2+4Y=0\)
- **Solve:** \(\displaystyle Y=\frac{s+2}{s^2+4}\) (roots \(\pm2i\))
- **Split:** numerator into an \(s\) part and a constant part: \[Y=\frac{s}{s^2+4}+\frac{2}{s^2+4}\]
- **Invert:** \(y=\cos2t+\sin2t\)

### 讲解: 分子拆成两部分
纯虚根（无阻尼振动）。分母 \(s^2+4\) 不用分解，把分子拆成“\(s\) 的部分”和“常数部分”：\(\frac{s}{s^2+4}\) 是 \(\cos2t\)；常数部分要凑出分子 \(b=2\)，正好是 \(\frac2{s^2+4}=\mathcal L[\sin2t]\)。

如果初速度是 1 而不是 2，常数部分就是 \(\frac1{s^2+4}=\frac12\cdot\frac2{s^2+4}\)，对应 \(\frac12\sin2t\)。

## Example 6: resonance, \(y''+y=\cos t\), \(y(0)=1\), \(y'(0)=0\) | 23.8 ★★★
- **Transform:** \(\displaystyle s^2Y-s+Y=\frac{s}{s^2+1}\)
- **Solve:** \[Y=\frac{s}{s^2+1}+\frac{s}{(s^2+1)^2}\]
- **Invert:** \(\mathcal L[t\sin t]=\frac{2s}{(s^2+1)^2}\) (see [23.1](#s2-c2)) ⇒ second piece \(=\frac12\mathcal L[t\sin t]\)

!copy **Answer:** \(y=\cos t+\frac t2\sin t\)

**So:** forcing at the natural frequency ⇒ \((s^2+1)^2\) ⇒ \(t\sin t\) grows without bound

### 讲解: 分母出现平方就是共振
外力 \(\cos t\) 的频率等于系统的固有频率 1，这就是**共振**。在 \(Y\) 里的表现是分母出现平方 \((s^2+1)^2\)。

\(\frac{s}{(s^2+1)^2}\) 不在基本表里，但 [23.1](#s2-c2) 推过 \(t\sin bt\) 的变换是 \(\frac{2bs}{(s^2+b^2)^2}\)，\(b=1\) 时差一个因子 2，所以是 \(\frac12t\sin t\)。

回忆 L10：用待定系数法时，你得知道“外力和齐次解重合，猜的形式要乘 \(t\)”。拉普拉斯变换会自动产生这个 \(t\)，不用你去记规则。

## Example 7: complex roots, \(y''+2y'+5y=0\), \(y(0)=1\), \(y'(0)=0\) | 23.9 ★★★
- **Transform:** \((s^2+2s+5)Y=s+2\)
- **Solve:** complete the square: \(s^2+2s+5=(s+1)^2+4\) (roots \(-1\pm2i\))
- **Split:** rewrite the numerator in terms of \(s+1\): \[\begin{aligned}Y&=\frac{(s+1)+1}{(s+1)^2+4}\\&=\frac{s+1}{(s+1)^2+4}\\&\quad+\frac12\cdot\frac2{(s+1)^2+4}\end{aligned}\]
- **Invert:** \(s\)-shift with \(a=-1\) ([23.2](#s2-c3)): \[y=e^{-t}\Big(\cos2t+\frac12\sin2t\Big)\]

**Check:** \(y(0)=1\); \(y'(0)=-1+1=0\)

### 讲解: 配方，再平移
特征多项式 \(s^2+2s+5\) 的判别式小于 0，是复根 \(-1\pm2i\)，对应阻尼振动。处理方法分两步：

1. **分母配方**：\((s+1)^2+4\)。
2. **分子也要改写成 \(s+1\) 的形式**：\(s+2=(s+1)+1\)。这一步最容易忘。

然后 \(\frac{s+1}{(s+1)^2+4}\) 就是 \(\frac{s}{s^2+4}\) 把 \(s\) 换成 \(s+1\)，对应 \(e^{-t}\cos2t\)；常数部分凑出分子 2，对应 \(\frac12e^{-t}\sin2t\)。

检查 \(y'(0)\)：

\[\begin{aligned}y'&=-e^{-t}(\cdots)\\&\quad+e^{-t}(-2\sin2t+\cos2t)\end{aligned}\]

代 \(t=0\) 得 \(-1+1=0\)。

## [copy] In your notebook | 23.10 · the lecture in short
### Denominators ⇒ answers
| in \(Y(s)\) | in \(y(t)\) |
|---|---|
| \(\frac1{s-a}\) | \(e^{at}\) (simple root) |
| \(\frac1{(s-a)^2}\) | \(te^{at}\) (repeated root) |
| \(\frac{s}{s^2+b^2}\), \(\frac{b}{s^2+b^2}\) | \(\cos bt\), \(\sin bt\) |
| \((s-a)^2+b^2\) | \(e^{at}\cos bt\), \(e^{at}\sin bt\) |
| \(\frac{s}{(s^2+b^2)^2}\) | \(\frac{t}{2b}\sin bt\) (resonance) |

### Careful
keep \(-sy(0)\) · \(\frac1{s^2+4}=\frac12\mathcal L[\sin2t]\) · complex roots: rewrite the numerator too · check \(y(0)\), \(y'(0)\).

## Before you go on | what you should be able to do
这张“分母 → 答案”的对照表是本讲最有用的东西：看到 \(Y\) 的分母，就知道答案长什么样。

- 用 \(e^{ibt}\) 推出 \(\mathcal L[\cos bt]\) 和 \(\mathcal L[\sin bt]\)。
- 用拉普拉斯变换解一阶、二阶常系数初值问题。
- 处理重根（\(te^{at}\)）和复根（配方 + \(s\) 平移）。

## [practice] Check yourself | try first, then open the answer
? Find the functions whose transforms are \(\frac3s-\frac2{s^3}+\frac1{s+4}\) and \(\frac{2s+3}{s^2+9}\). | ★★
:
\[\begin{aligned}&\mathcal L^{-1}\Big[\frac3s-\frac2{s^3}+\frac1{s+4}\Big]\\&\quad=3-t^2+e^{-4t}\end{aligned}\] \[\frac{2s+3}{s^2+9}=2\cdot\frac{s}{s^2+9}+\frac{3}{s^2+9}\]

so the second function is \(2\cos3t+\sin3t\).

**思路** \(\frac{2}{s^3}=\frac{2!}{s^3}\) 来自 \(t^2\)；第二个拆成 \(\frac{s}{s^2+9}\) 和 \(\frac{3}{s^2+9}\)。

? \(y'-4y=0\), \(y(0)=3\). | ★
:
\[sY-3-4Y=0\;\Longrightarrow\; Y=\frac3{s-4}\]

\(y=3e^{4t}\).

**思路** \(\mathcal L[y']=sY-y(0)\)。

? \(y''-y=0\), \(y(0)=0\), \(y'(0)=1\). | ★★
:
\[s^2Y-1-Y=0\] \[Y=\frac1{(s-1)(s+1)}\]

Cover-up: \(\frac1{(s-1)(s+1)}=\frac{1/2}{s-1}-\frac{1/2}{s+1}\).

\[y=\frac{e^t-e^{-t}}2=\sinh t\]

**思路** 因式分解 \(s^2-1=(s-1)(s+1)\)，再用遮盖法。答案也可以写成 \(\sinh t\)。

? \(y''-3y'+2y=0\), \(y(0)=1\), \(y'(0)=0\). | ★★
:
\[s^2Y-s-3(sY-1)+2Y=0\] \[Y=\frac{s-3}{(s-1)(s-2)}\]

Cover-up: at \(s=1\), \(\frac{1-3}{1-2}=2\); at \(s=2\), \(\frac{2-3}{2-1}=-1\).

\[y=2e^t-e^{2t}\]

**Check:** \(y(0)=1\), \(y'(0)=2-2=0\). ✓

**思路** 注意 \(\mathcal L[-3y']=-3sY+3y(0)\)，符号别丢。

? \(y''+9y=0\), \(y(0)=2\), \(y'(0)=-3\). | ★★
:
\[s^2Y-2s+3+9Y=0\] \[Y=\frac{2s-3}{s^2+9}=2\cdot\frac{s}{s^2+9}-\frac3{s^2+9}\]

\(y=2\cos3t-\sin3t\).

**思路** 分子拆成 \(s\) 的部分和常数部分，常数部分凑成 \(\frac{3}{s^2+9}\)。

? \(y''+4y=\sin t\), \(y(0)=y'(0)=0\). | ★★★
:
\[(s^2+4)Y=\frac1{s^2+1}\] \[\begin{aligned}Y&=\frac1{(s^2+1)(s^2+4)}\\&=\frac13\Big(\frac1{s^2+1}-\frac1{s^2+4}\Big)\end{aligned}\] \[y=\frac13\sin t-\frac16\sin2t\]

Note \(\frac1{s^2+4}\) gives \(\frac12\sin2t\), hence the \(\frac16\).

**思路** \(\frac{1}{(s^2+1)(s^2+4)}\)：把 \(s^2\) 当成一个变量 \(u\)，对 \(\frac{1}{(u+1)(u+4)}\) 用遮盖法。

? \(y''+4y=\cos2t\), \(y(0)=y'(0)=0\). | ★★★
:
\[(s^2+4)Y=\frac{s}{s^2+4}\] \[Y=\frac{s}{(s^2+4)^2}\]

\(\mathcal L[t\sin2t]=\frac{4s}{(s^2+4)^2}\), so \(Y\) is a quarter of it:

\[y=\frac t4\sin2t\]

The amplitude grows linearly: resonance.

**思路** 共振：外力频率 2 等于固有频率 2。分母会出现 \((s^2+4)^2\)，对应 \(t\sin2t\)。

? \(y''+2y'+y=0\), \(y(0)=1\), \(y'(0)=0\). | ★★★
:
\[(s+1)^2Y=s+2\] \[\begin{aligned}Y&=\frac{(s+1)+1}{(s+1)^2}\\&=\frac1{s+1}+\frac1{(s+1)^2}\end{aligned}\]

\(y=e^{-t}+t\,e^{-t}\).

**思路** 重根：分母 \((s+1)^2\)。把分子写成 \((s+1)+1\)。
