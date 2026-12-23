# Initial value problems with the Laplace transform | station 3 · 拉普拉斯变换解初值问题

## What earns the points | PS8-26 2(1)
- **Problem:** \(y''+4y'+8y=0\), \(y(0)=1\), \(y'(0)=0\), first with the characteristic equation, then with Laplace
- **Transform:** \((s^2+4s+8)Y=s+4\)
- **Split:** \[Y=\frac{s+2}{(s+2)^2+4}+\frac{2}{(s+2)^2+4}\]
- **Answer:** \(y=e^{-2t}(\cos2t+\sin2t)\), the same as from \(r=-2\pm2i\)

Explained from the beginning: [Unit 7, section 1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit7-laplace-green.html#s1), [Unit 7, section 2](https://sleepycloud-06.github.io/Notes/courses/math-185/unit7-laplace-green.html#s2). More problems of this kind: [Unit 7, section 5](https://sleepycloud-06.github.io/Notes/courses/math-185/unit7-laplace-green.html#s5).

### 讲解: 难点在拆分
拉普拉斯变换把“解微分方程”变成“解代数方程，再查表”。考试的难点几乎都在中间那一步：把 \(Y(s)\) 拆成表里有的形状。

分母是二次式时只有三种情况：两个不同实根 → 部分分式；重根 → \(\frac{A}{s-r}+\frac{B}{(s-r)^2}\)；复根 → 配方成 \((s+p)^2+q^2\)，分子也改写成 \((s+p)\) 加常数。

## [copy] Review notes | the steps
### The steps (wide)
① transform both sides, keeping the initial values:

\[\mathcal L[y']=sY-y(0)\] \[\mathcal L[y'']=s^2Y-sy(0)-y'(0)\]

② solve for \(Y\):

\[Y=\frac{\text{initial-value terms}+\mathcal L[F]}{s^2+as+b}\]

③ split the fraction by the type of denominator:

| denominator | write \(Y\) as |
|---|---|
| \((s-r_1)(s-r_2)\) | \(\frac{A}{s-r_1}+\frac{B}{s-r_2}\) |
| \((s-r)^2\) | \(\frac{A}{s-r}+\frac{B}{(s-r)^2}\) |
| \((s+p)^2+q^2\) | \(\frac{A(s+p)+Bq}{(s+p)^2+q^2}\) |
| extra factor \(s\) | add \(\frac{C}{s}\) |

④ invert with the table and the \(s\)-shift: \(F(s-a)\leftrightarrow e^{at}f(t)\)

| \(f(t)\) | \(F(s)\) |
|---|---|
| \(1\), \(t^n\) | \(\frac1s\), \(\frac{n!}{s^{n+1}}\) |
| \(e^{at}\), \(te^{at}\) | \(\frac1{s-a}\), \(\frac1{(s-a)^2}\) |
| \(\cos\omega t\) | \(\frac{s}{s^2+\omega^2}\) |
| \(\sin\omega t\) | \(\frac{\omega}{s^2+\omega^2}\) |
| \(e^{-pt}\cos qt\) | \(\frac{s+p}{(s+p)^2+q^2}\) |
| \(e^{-pt}\sin qt\) | \(\frac{q}{(s+p)^2+q^2}\) |

⑤ check \(y(0)\), \(y'(0)\); compare with the roots of \(r^2+ar+b=0\)

## Why these steps | 讲解
① 初值项最容易漏：\(\mathcal L[y'']\) 后面要减 \(sy(0)\) 和 \(y'(0)\) 两项。

③ 复根的情况，分子必须写成 \((s+p)\) 的倍数加 \(q\) 的倍数：\((s+p)\) 那部分给 \(\cos\)，\(q\) 那部分给 \(\sin\)。如果分子只有常数 \(c\)，写成 \(\frac cq\cdot\frac{q}{(s+p)^2+q^2}\)。

④ \(s\) 平移的方向：分母里是 \(s+2\)，对应 \(e^{-2t}\)（不是 \(e^{2t}\)）。记法：\(\frac1{s-a}\leftrightarrow e^{at}\)，所以 \(s+2=s-(-2)\)，\(a=-2\)。

⑤ 分母 \(s^2+as+b\) 正好是特征多项式，它的根决定了答案里出现哪些函数。这是一个很好的检查。

## Traps
- **Wrong:** \(\mathcal L[y'']=s^2Y\). **Right:** \(s^2Y-sy(0)-y'(0)\).
- **Wrong:** \(\frac{1}{(s+2)^2+4}\leftrightarrow e^{-2t}\sin2t\). **Right:** \(\frac12e^{-2t}\sin2t\): the table has \(q\) on top.
- **Wrong:** \(\frac{s}{(s+1)^2+4}\leftrightarrow e^{-t}\cos2t\). **Right:** write \(s=(s+1)-1\) first.
- **Wrong:** \(\frac1{s+2}\leftrightarrow e^{2t}\). **Right:** \(e^{-2t}\).

**Check:** \(y(0)\), \(y'(0)\); exponents match the roots; long-time limit equals the equilibrium

### 讲解: 易错点
后三条都是查表前没有把式子整理成表里的形状。规则很简单：分母是 \((s+p)^2+q^2\) 时，分子只能有 \((s+p)\) 和 \(q\) 两种成分。

## [practice] Model problems | cover the solution first
? Solve \(y''-y'-6y=0\), \(y(0)=1\), \(y'(0)=2\) with the Laplace transform. | like PS8-26 2(1b) · ★★
: ① transform:

\[(s^2Y-s-2)-(sY-1)-6Y=0\] \[(s^2-s-6)\,Y=s+1\]

② \(s^2-s-6=(s-3)(s+2)\); cover-up:

\[\frac{s+1}{(s-3)(s+2)}=\frac{4/5}{s-3}+\frac{1/5}{s+2}\]

(because \(A=\frac{3+1}{3+2}=\frac45\), \(B=\frac{-2+1}{-2-3}=\frac15\))

!copy **Answer:** \(y=\tfrac45e^{3t}+\tfrac15e^{-2t}\)

**Check:** \(y(0)=1\), \(y'(0)=\frac{12}5-\frac25=2\); roots \(3,-2\) of \(r^2-r-6\)

**讲解** 这是 PS3-26 第 1(i) 题的方程，用拉普拉斯重做一遍。部分分式用“覆盖法”：求 \(A\) 时把 \(s-3\) 盖住，剩下的式子代 \(s=3\)。

最后检查两个初值，并且确认指数 \(3\) 和 \(-2\) 正好是特征方程的根。

? Solve \(y''+2y'+5y=5\), \(y(0)=y'(0)=0\), and find \(\lim_{t\to\infty}y\). | like PS8-26 2(1b)(2) · ★★★
: ① \(\displaystyle (s^2+2s+5)\,Y=\frac5s\) ⇒ \(\displaystyle Y=\frac{5}{s(s^2+2s+5)}\)

② partial fractions:

\[\frac{5}{s(s^2+2s+5)}=\frac As+\frac{Bs+C}{s^2+2s+5}\] \[5=A(s^2+2s+5)+(Bs+C)s\]

(because \(s=0\): \(A=1\); \(s^2\): \(A+B=0\), \(B=-1\); \(s\): \(2A+C=0\), \(C=-2\))

③ complete the square and split the numerator:

\[\begin{aligned}Y&=\frac1s-\frac{s+2}{(s+1)^2+4}\\&=\frac1s-\frac{s+1}{(s+1)^2+4}\\&\quad-\frac12\cdot\frac{2}{(s+1)^2+4}\end{aligned}\]

!copy **Answer:** \(y=1-e^{-t}\cos2t-\tfrac12e^{-t}\sin2t\)

**Check:** \(y(0)=0\); \(y'(0)=1-1=0\); \(y\to1\), and \(5y=5\) is the equilibrium

**讲解** PS8-26 第 2(2b) 题就是这种拆法：常数外力带来一个 \(\frac1s\)，和二次式乘在一起。

② 求系数：先代 \(s=0\) 得 \(A\)，再比较 \(s^2\) 和 \(s\) 的系数。

③ 分子 \(s+2\) 要拆成 \((s+1)+1\)：前一部分给 \(\cos\)，后一部分的 1 写成 \(\frac12\cdot2\) 给 \(\sin\)。

长期行为：两个衰减项消失，\(y\to1\)。检查：令 \(y''=y'=0\)，方程变成 \(5y=5\)。
