# Linearity, and systems of two equations | Lecture 4 · 线性与方程组

## The plan of this lecture | 4.0
- **Question:** What does “linear” really mean, and how do we solve two linked equations at once?

1. linear = the operator \(T\) respects sums and multiples
2. so solutions look like those of \(A\mathbf{x}=\mathbf{b}\): particular + homogeneous
3. a system as one vector equation \(\mathbf{x}'=A\mathbf{x}\)
4. guess \(e^{\lambda t}\mathbf{v}\) ⇒ an eigenvalue problem
5. solve \(\mathbf{x}'=\left(\begin{smallmatrix}6&2\\2&3\end{smallmatrix}\right)\mathbf{x}\)
6. add an initial condition

### 讲解: 这一讲的思路
这一讲是整门课的转折点。前三讲的方法看起来各管各的，这一讲给出背后的统一原理：线性方程就是线性代数里的 \(A\mathbf{x}=\mathbf{b}\)，只不过“向量”换成了函数。

有了这个原理，后面所有线性问题的解法都一样：先找齐次方程的全部解（由几个独立解张成），再找一个特解，两者相加。这一讲先把它用在方程组上：猜指数解，问题就变成求特征值和特征向量。

## What “linear” means | 4.1
- **View:** the left side as an operation on functions: \(T(y)=y'+p(x)\,y\); the equation is \(T(y)=q(x)\)

!copy **T is linear:** \[T(y_1+y_2)=T(y_1)+T(y_2)\] \[T(cy)=c\,T(y)\]

① check the first (because \((y_1+y_2)'=y_1'+y_2'\))

\[\begin{aligned}T(y_1+y_2)&=(y_1+y_2)'+p\,(y_1+y_2)\\&=(y_1'+py_1)+(y_2'+py_2)\end{aligned}\]

② the second the same way: \((cy)'+p\,cy=c\,(y'+py)\)

**Not linear:** \(T(y)=y^2\): \((y_1+y_2)^2\ne y_1^2+y_2^2\), \((cy)^2\ne cy^2\).

**So:** a linear ODE \(T(y)=q\) is the analogue of \(A\mathbf{x}=\mathbf{b}\)

### 讲解: 线性是“机器”的性质
[1.1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit1-first-order.html#s1-c3) 说“线性”是 \(y\) 及其导数只出现一次方，那是表面特征。真正的意思是：把方程左边看成一个“机器” \(T\)，输入一个函数 \(y\)，输出函数 \(y'+py\)。这个机器保持加法和数乘，和线性代数里的矩阵 \(A\) 一样。

它为什么保持加法和数乘？因为求导本身就是线性的：和的导数等于导数的和，常数可以提出来。乘以 \(p(x)\) 也是线性的。平方就不行。

所以线性方程 \(T(y)=q\) 和 \(A\mathbf{x}=\mathbf{b}\) 是同一类问题，线性代数里关于解的结构的结论可以直接搬过来。二阶方程 \(T(y)=y''+ay'+by\)、方程组 \(T(\mathbf{x})=\mathbf{x}'-A\mathbf{x}\) 同样适用。

## Structure of solutions | 4.2
- **Recall:** solutions of \(A\mathbf{x}=\mathbf{b}\) = one particular solution + all solutions of \(A\mathbf{x}=\mathbf 0\)

!copy **Linear equations:** \[y=y_p+y_h\] \(y_p\): one solution of \(T(y)=q\) · \(y_h\): all solutions of \(T(y)=0\)

① why: if \(T(y)=q\) and \(T(y_p)=q\), then \(T(y-y_p)=q-q=0\) (see [4.1](#s1-c2))

② so \(y-y_p\) is a homogeneous solution: \(y=y_p+y_h\)

**Seen already in L3**

- \(y'+\frac2xy=3\): \(y=x+\frac c{x^2}\)
- \(y'+3x^2y=2e^{-x^3}\): \(y=2xe^{-x^3}+ce^{-x^3}\)
- \(y'+(\cos t)y=\cos t\): \(y=1+ce^{-\sin t}\)

- **Size:** one first-order equation: \(y_h\) spanned by **one** function; \(n\times n\) system or order \(n\): by \(n\)

### 讲解: 通解 = 特解 + 齐次解
这是线性方程最重要的结论：**通解 = 一个特解 + 齐次方程的全部解**。证明只有一行：两个解相减，\(T\) 作用后得 0，所以差是齐次解。

回头看 L3 的三个例子，通解都是这个形状：不带常数的那部分是特解（取 \(c=0\)），带常数的那部分是齐次解。一阶方程的齐次解只需要一个函数（它的倍数就是全部），方程组和高阶方程需要更多个独立函数，个数等于方程的“维数”。

这个结论决定了后面所有题的结构：L5 的非齐次方程组、L9–10 的待定系数法，都是“先求齐次解，再找一个特解”。

## Systems as one vector equation | 4.3
- **Given:** \(x'=6x+2y\), \(y'=2x+3y\) (both functions of \(t\))

① stack them: \(\mathbf{x}(t)=\left(\begin{smallmatrix}x(t)\\y(t)\end{smallmatrix}\right)\), differentiate each entry

\[\begin{pmatrix}x'\\y'\end{pmatrix}=\begin{pmatrix}6&2\\2&3\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix},\quad\text{i.e. }\mathbf{x}'=A\mathbf{x}\]

② linear and homogeneous: \(T(\mathbf{x})=\mathbf{x}'-A\mathbf{x}=\mathbf 0\)

**So:** 2 equations, 2 unknowns ⇒ solutions form a **2-dimensional** space: find 2 independent solutions

!copy **Independence test:** \(\det\big[\,\mathbf{x}_1(t)\ \ \mathbf{x}_2(t)\,\big]\ne0\)

### 讲解: 把两个方程写成一个
方程组里两个未知函数互相牵连：\(x'\) 依赖 \(y\)，\(y'\) 又依赖 \(x\)，不能分开解。把它们排成一个向量，整个方程组就是一个矩阵方程 \(\mathbf{x}'=A\mathbf{x}\)，形式上和 \(y'=ky\) 一样。

它是线性齐次的，所以解的线性组合还是解。2×2 的方程组，解空间是二维的：找到两个独立解 \(\mathbf{x}_1,\mathbf{x}_2\)，通解就是 \(c_1\mathbf{x}_1+c_2\mathbf{x}_2\)。判断独立就把两个解排成矩阵的两列，行列式不为零。

## Guess \(e^{\lambda t}\mathbf{v}\) | 4.4
- **Why:** exponentials are proportional to their own derivatives, which is what \(\mathbf{x}'=A\mathbf{x}\) asks for

① try \(\mathbf{x}=e^{\lambda t}\mathbf{v}\), \(\mathbf{v}\) a constant vector

② \(\mathbf{x}'=\lambda e^{\lambda t}\mathbf{v}\) and \(A\mathbf{x}=e^{\lambda t}A\mathbf{v}\)

③ equal, divide by \(e^{\lambda t}\ne0\): \(A\mathbf{v}=\lambda\mathbf{v}\)

!copy **Eigenvector solutions:** \(e^{\lambda t}\mathbf{v}\) solves \(\mathbf{x}'=A\mathbf{x}\) \(\Leftrightarrow\) \(A\mathbf{v}=\lambda\mathbf{v}\)

- **Plan:** eigenvalues ([T3](#s1-c6)) → eigenvectors → two solutions → independent? → \(c_1\mathbf{x}_1+c_2\mathbf{x}_2\)

### 讲解: 为什么猜指数
为什么猜指数？方程要求 \(\mathbf{x}\) 的导数是 \(\mathbf{x}\) 自己“乘上一个矩阵”。指数函数求导只多一个常数因子，最有希望。

代进去一比较，条件恰好是 \(A\mathbf{v}=\lambda\mathbf{v}\)：\(\lambda\) 是特征值，\(\mathbf{v}\) 是对应的特征向量。于是微分方程问题变成了线性代数问题。两个不同的特征值给出两个解，它们一定独立（不同特征值的特征向量线性无关）。

如果特征值是复数或重根，这个猜测给不出两个实的独立解，L5、L6 分别处理。

## Eigenvalues of a 2×2, fast | tool T3
!copy **Characteristic polynomial:** \[\lambda^2-(\operatorname{tr}A)\,\lambda+\det A=0\] \(\operatorname{tr}A=a+d\), \(\det A=ad-bc\) for \(A=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)\)

① eigenvector from the first row \((a-\lambda,\ b)\) of \(A-\lambda I\):

\[\mathbf{v}=\begin{pmatrix}b\\\lambda-a\end{pmatrix}\quad(b\ne0)\]

(because \((a-\lambda)\,b+b\,(\lambda-a)=0\). If \(b=0\), use the second row: \(\mathbf{v}=\left(\begin{smallmatrix}\lambda-d\\c\end{smallmatrix}\right)\).)

② example \(A=\left(\begin{smallmatrix}6&2\\2&3\end{smallmatrix}\right)\): \(\lambda^2-9\lambda+14=(\lambda-2)(\lambda-7)\)

\(\lambda=2\): \(\mathbf{v}=\left(\begin{smallmatrix}2\\-4\end{smallmatrix}\right)\propto\left(\begin{smallmatrix}1\\-2\end{smallmatrix}\right)\) · \(\lambda=7\): \(\mathbf{v}=\left(\begin{smallmatrix}2\\1\end{smallmatrix}\right)\)

**Check:** \(\lambda_1+\lambda_2=\operatorname{tr}A\): \(2+7=9\) · \(\lambda_1\lambda_2=\det A\): \(14\)

Used in [4.5](#s1-c8), [5.3](#s2-c4), [5.5](#s2-c7), [6.4](#s3-c5), [7.1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s1-c2)

### 讲解: 两个捷径
第 4–7 讲的每道方程组题都要求特征值和特征向量，2×2 的情形有两个捷径，能省很多时间。

**特征多项式：**\(\det(A-\lambda I)\) \(=(a-\lambda)(d-\lambda)-bc\)，展开就是 \(\lambda^2-(a+d)\lambda+(ad-bc)\)。所以只要算迹和行列式。

**特征向量：**\(\lambda\) 是特征值时，\(A-\lambda I\) 的两行成比例，只看第一行就够了。第一行是 \((a-\lambda,\ b)\)，和它“垂直”的向量 \((b,\ \lambda-a)\) 就是特征向量。这个公式对复特征值同样成立（L5 会用）。

算完用迹和行列式检查：两个特征值之和等于迹，之积等于行列式。最后再验证一次 \(A\mathbf{v}=\lambda\mathbf{v}\)，这是最可靠的检查。

## Solving for the constants | tool T5
- **Where:** initial conditions give two linear equations for \(c_1,c_2\)

!copy **Inverse of a 2×2 (ad − bc ≠ 0):** \[\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\]

① example: \(c_1\left(\begin{smallmatrix}1\\-2\end{smallmatrix}\right)+c_2\left(\begin{smallmatrix}2\\1\end{smallmatrix}\right)=\left(\begin{smallmatrix}3\\4\end{smallmatrix}\right)\)

\[\begin{pmatrix}1&2\\-2&1\end{pmatrix}\begin{pmatrix}c_1\\c_2\end{pmatrix}=\begin{pmatrix}3\\4\end{pmatrix}\]

② \(\det=1+4=5\):

\[\begin{pmatrix}c_1\\c_2\end{pmatrix}=\frac15\begin{pmatrix}1&-2\\2&1\end{pmatrix}\begin{pmatrix}3\\4\end{pmatrix}=\begin{pmatrix}-1\\2\end{pmatrix}\]

**Check:** plug back: \(-1\left(\begin{smallmatrix}1\\-2\end{smallmatrix}\right)+2\left(\begin{smallmatrix}2\\1\end{smallmatrix}\right)=\left(\begin{smallmatrix}3\\4\end{smallmatrix}\right)\)

Used in [4.6](#s1-c9), [5.3](#s2-c4), [8.1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s2-c2)

### 讲解: 逆矩阵的口诀
定常数这一步本身不难，但很容易算错。2×2 逆矩阵的口诀：**主对角线交换，副对角线变号，再除以行列式**。

当然也可以直接消元，哪种快用哪种。关键是最后一行：把 \(c_1,c_2\) 代回去检查。行列式不为零保证解唯一；它为零说明两个解不独立，前面一定出了错。

## Example 1: \(\mathbf{x}'=\left(\begin{smallmatrix}6&2\\2&3\end{smallmatrix}\right)\mathbf{x}\) | 4.5 ★★ · lecture notes
① \(\lambda^2-9\lambda+14=0\) ⇒ \(\lambda=2,\ 7\) (see [T3](#s1-c6))

② \(\lambda=2\): \(\mathbf{v}_1=\left(\begin{smallmatrix}1\\-2\end{smallmatrix}\right)\) · \(\lambda=7\): \(\mathbf{v}_2=\left(\begin{smallmatrix}2\\1\end{smallmatrix}\right)\)

③ two solutions

\[\mathbf{x}_1=e^{2t}\begin{pmatrix}1\\-2\end{pmatrix},\quad\mathbf{x}_2=e^{7t}\begin{pmatrix}2\\1\end{pmatrix}\]

④ independent:

\[\det\begin{pmatrix}e^{2t}&2e^{7t}\\-2e^{2t}&e^{7t}\end{pmatrix}=5e^{9t}\ne0\]

!copy **General solution:** \[\mathbf{x}=c_1e^{2t}\begin{pmatrix}1\\-2\end{pmatrix}+c_2e^{7t}\begin{pmatrix}2\\1\end{pmatrix}\]

in components: \(x=c_1e^{2t}+2c_2e^{7t}\), \(y=-2c_1e^{2t}+c_2e^{7t}\)

**Check:** \(A\mathbf{v}_1=\left(\begin{smallmatrix}6-4\\2-6\end{smallmatrix}\right)=\left(\begin{smallmatrix}2\\-4\end{smallmatrix}\right)=2\mathbf{v}_1\)

### 讲解: 用迹和行列式最快
按 [4.4](#s1-c5) 的计划一步一步来。特征多项式用迹 9 和行列式 14 直接写出。特征向量用第一行的捷径：\(\lambda=2\) 时第一行是 \((4,2)\)，与它垂直的是 \((2,-4)\)，化简成 \((1,-2)\)；\(\lambda=7\) 时第一行是 \((-1,2)\)，得 \((2,1)\)。

独立性检查在不同特征值时一定通过，但讲义每次都写，最好也写一行。最后把向量拆成分量，就是“\(x(t)\)、\(y(t)\) 分别是什么”。

别忘了最后一行的检查：算一次 \(A\mathbf{v}\)。特征向量算错是这类题最常见的错误。

## Example 2: add \(\mathbf{x}(0)=\left(\begin{smallmatrix}3\\4\end{smallmatrix}\right)\) | 4.6 ★★
- **Plan:** set \(t=0\) in the general solution; solve for \(c_1,c_2\) ([T5](#s1-c7))

① \(t=0\): \(c_1\left(\begin{smallmatrix}1\\-2\end{smallmatrix}\right)+c_2\left(\begin{smallmatrix}2\\1\end{smallmatrix}\right)=\left(\begin{smallmatrix}3\\4\end{smallmatrix}\right)\)

② \(c_1=-1\), \(c_2=2\)

!copy **Solution:** \[\mathbf{x}=-e^{2t}\begin{pmatrix}1\\-2\end{pmatrix}+2e^{7t}\begin{pmatrix}2\\1\end{pmatrix}\]

**Check:** \(t=0\): \(\left(\begin{smallmatrix}-1+4\\2+2\end{smallmatrix}\right)=\left(\begin{smallmatrix}3\\4\end{smallmatrix}\right)\)

- **Long run:** \(e^{7t}\) outgrows \(e^{2t}\) ⇒ \(\mathbf{x}\approx2e^{7t}\left(\begin{smallmatrix}2\\1\end{smallmatrix}\right)\): the orbit turns toward the direction \(\left(\begin{smallmatrix}2\\1\end{smallmatrix}\right)\) ([6.5](#s3-c6))

### 讲解: 初值给出两个常数
初值条件给出关于 \(c_1,c_2\) 的二元一次方程组，[T5](#s1-c7) 里正好算过：\(c_1=-1\)、\(c_2=2\)。

最后一行很重要，是 L6 画相图的核心想法：\(t\) 很大时 \(e^{7t}\) 远大于 \(e^{2t}\)，解几乎就是 \(2e^{7t}(2,1)\)，所以轨线最终沿着特征向量 \((2,1)\) 的方向跑向无穷。

## [copy] In your notebook | 4.7 · the lecture in short
### Linear ⇒
\(y=y_p+y_h\); sums and multiples of homogeneous solutions are solutions

### \(\mathbf{x}'=A\mathbf{x}\), distinct real eigenvalues
1. \(\lambda^2-(\operatorname{tr}A)\lambda+\det A=0\)
2. eigenvectors; check \(A\mathbf{v}=\lambda\mathbf{v}\)
3. \(\mathbf{x}=c_1e^{\lambda_1t}\mathbf{v}_1+c_2e^{\lambda_2t}\mathbf{v}_2\)
4. initial value: solve for \(c_1,c_2\); check at \(t=0\)

### Careful
the initial condition goes on the full general solution, never on one piece.

## Before you go on | what you should be able to do
- 用 \(T(y_1+y_2)=T(y_1)+T(y_2)\)、\(T(cy)=cT(y)\) 判断一个方程是否线性。
- 证明通解 = 特解 + 齐次解，并在 L3 的例子里指出两部分。
- 把一个方程组写成 \(\mathbf{x}'=A\mathbf{x}\)。
- 推导为什么 \(e^{\lambda t}\mathbf{v}\) 是解当且仅当 \(A\mathbf{v}=\lambda\mathbf{v}\)。
- 解实特征值互不相同的 2×2 方程组，含独立性检查和初值。

## [practice] Check yourself | try first, then open the answer
? Which of these are linear? (a) \(T(y)=y'+x^2y\) (b) \(T(y)=y\,y'\) (c) \(T(y)=y''+3\) (d) \(T(y)(x)=y(2x)\) | ★★
:
- (a) Linear: derivatives and multiplication by \(x^2\) both respect sums and multiples.
- (b) Not linear: \(T(cy)=c^2\,yy'\), not \(c\,yy'\).
- (c) Not linear: \(T(0)=3\), but a linear map sends 0 to 0.
- (d) Linear: \((y_1+y_2)(2x)=y_1(2x)+y_2(2x)\), and multiples come out too.

**思路** 最快的否定方法：看 \(T(0)\) 是不是 0，再看 \(T(cy)\) 是不是 \(cT(y)\)。(d) 看起来奇怪，但线性只问“和”与“倍数”，不问对 \(x\) 做了什么。

? Solve \(\mathbf{x}'=\left(\begin{smallmatrix}1&2\\2&1\end{smallmatrix}\right)\mathbf{x}\) and name the phase portrait. | ★
: \(\operatorname{tr}=2\), \(\det=-3\): \(\lambda^2-2\lambda-3=0\) ⇒ \(\lambda=3,\,-1\).

\(\lambda=3\): \(\mathbf{v}=\left(\begin{smallmatrix}1\\1\end{smallmatrix}\right)\) · \(\lambda=-1\): \(\mathbf{v}=\left(\begin{smallmatrix}1\\-1\end{smallmatrix}\right)\).

\[\mathbf{x}=c_1e^{3t}\begin{pmatrix}1\\1\end{pmatrix}+c_2e^{-t}\begin{pmatrix}1\\-1\end{pmatrix}\]

Opposite signs: saddle node.

**思路** 行列式为负，两个特征值一定异号，直接就知道是鞍点。

? Same system, \(\mathbf{x}(0)=\left(\begin{smallmatrix}3\\1\end{smallmatrix}\right)\). | ★★
: \(c_1+c_2=3\), \(c_1-c_2=1\) ⇒ \(c_1=2\), \(c_2=1\).

\[\mathbf{x}=2e^{3t}\begin{pmatrix}1\\1\end{pmatrix}+e^{-t}\begin{pmatrix}1\\-1\end{pmatrix}\]

**思路** \(t=0\) 代入通解，解二元方程组，最后检查 \(t=0\)。
