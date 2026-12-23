# Constant forcing and complex eigenvalues | Lecture 5 · 非齐次方程组与复特征值

## The plan of this lecture | 5.0
- **Question:** What if the system has a constant forcing term, or the eigenvalues are complex?

1. warm-up: uranium → thorium, a triangular system
2. constant forcing: a constant particular solution
3. full example with an initial value
4. complex eigenvalues: Re and Im are real solutions
5. \(\lambda=\pm2i\)
6. \(\lambda=-1\pm i\sqrt5\)

### 讲解: 这一讲的思路
上一讲解决了最理想的情况：齐次、两个不同的实特征值。这一讲去掉两个限制。

第一，方程组带一个常数外力项 \(\mathbf{b}\)：按 [4.2](#s1-c3) 的结构，只需再找一个特解，而常数特解很容易求。第二，特征值是复数：\(e^{\lambda t}\mathbf{v}\) 仍然是解，但它是复值的；取它的实部和虚部，就得到需要的两个实解。

## Warm-up: uranium → thorium | 5.1 ★★
- **Model:** \(x\) = uranium, \(y\) = thorium; each decays at a rate ∝ its amount; decaying uranium becomes thorium

\[\begin{aligned}x'&=-k_1x\\y'&=k_1x-k_2y\end{aligned}\] \[A=\begin{pmatrix}-k_1&0\\k_1&-k_2\end{pmatrix}\]

① triangular ⇒ eigenvalues on the diagonal: \(-k_1,\ -k_2\)

② \(\lambda=-k_1\): row \(k_1v_1+(k_1-k_2)v_2=0\) ⇒ \(\mathbf{v}_1=\left(\begin{smallmatrix}(k_2-k_1)/k_1\\1\end{smallmatrix}\right)\)

③ \(\lambda=-k_2\): row \((k_2-k_1)v_1=0\) ⇒ \(\mathbf{v}_2=\left(\begin{smallmatrix}0\\1\end{smallmatrix}\right)\) (because \(k_1\ne k_2\))

!copy **General solution:** \[\begin{aligned}\mathbf{x}={}&c_1e^{-k_1t}\begin{pmatrix}\frac{k_2-k_1}{k_1}\\1\end{pmatrix}\\&+c_2e^{-k_2t}\begin{pmatrix}0\\1\end{pmatrix}\end{aligned}\]

**So:** both amounts → 0; thorium \(y=c_1e^{-k_1t}+c_2e^{-k_2t}\) mixes both rates

### 讲解: 先解铀，再解钍
建模：铀只会衰变，所以 \(x'=-k_1x\)；钍一边从铀那里得到（\(+k_1x\)，正是铀减少的量），一边自己衰变（\(-k_2y\)）。

矩阵是下三角的，特征值就是对角线上的元素，不用解二次方程。求特征向量时，用 \(A-\lambda I\) 中不为零的那一行：\(\lambda=-k_1\) 时第一行全是 0，要用第二行。

讲义提到也可以先解 \(x'=-k_1x\)，再把 \(x\) 代入第二个方程，用积分因子解 \(y\)。结果一样，但特征值方法更通用。两种半衰期不同，所以 \(k_1\ne k_2\)，两个特征值不同，解独立。

## Constant forcing | 5.2
- **Given:** \(\mathbf{x}'=A\mathbf{x}+\mathbf{b}\), \(\mathbf{b}\) a constant vector
- **Structure:** \(\mathbf{x}=\mathbf{x}_p+\mathbf{x}_h\) ([4.2](#s1-c3)): \(\mathbf{x}_h\) as in L4; need **one** \(\mathbf{x}_p\)

① try a constant: \(\mathbf{x}_p'=\mathbf 0\) ⇒ \(\mathbf 0=A\mathbf{x}_p+\mathbf{b}\)

!copy **Constant particular solution (det A ≠ 0):** \(\mathbf{x}_p=-A^{-1}\mathbf{b}\)

- **Meaning:** \(\mathbf{x}_p\) is the equilibrium point; the phase portrait is the homogeneous one shifted to \(\mathbf{x}_p\) ([7.1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s1-c2))

### 讲解: 常数外力猜常数解
外力是常数时，最自然的猜测是特解也是常数。常数的导数是零向量，方程就变成普通的线性方程组 \(A\mathbf{x}_p=-\mathbf{b}\)，用逆矩阵解出来。

常数特解有一个几何意义：它是方程组的平衡点，从那里出发就永远不动。整张相图就是齐次方程的相图平移到这个点，L7 的热身题会画出来。

## Example 1: \(\mathbf{x}'=\left(\begin{smallmatrix}2&3\\4&1\end{smallmatrix}\right)\mathbf{x}+\left(\begin{smallmatrix}1\\1\end{smallmatrix}\right)\), \(\mathbf{x}(0)=\left(\begin{smallmatrix}1\\2\end{smallmatrix}\right)\) | 5.3 ★★ · lecture notes
① \(\mathbf{x}_h\): \(\lambda^2-3\lambda-10=0\) ⇒ \(\lambda=-2,\ 5\); \(\mathbf{v}=\left(\begin{smallmatrix}-3\\4\end{smallmatrix}\right),\ \left(\begin{smallmatrix}1\\1\end{smallmatrix}\right)\)

② \(\mathbf{x}_p\): \(A^{-1}=-\frac1{10}\left(\begin{smallmatrix}1&-3\\-4&2\end{smallmatrix}\right)\)

\[\mathbf{x}_p=\frac1{10}\begin{pmatrix}1&-3\\-4&2\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}-\frac15\\-\frac15\end{pmatrix}\]

③ general solution

\[\begin{aligned}\mathbf{x}={}&\begin{pmatrix}-\frac15\\-\frac15\end{pmatrix}+c_1e^{-2t}\begin{pmatrix}-3\\4\end{pmatrix}\\&+c_2e^{5t}\begin{pmatrix}1\\1\end{pmatrix}\end{aligned}\]

④ \(t=0\), move \(\mathbf{x}_p\) across:

\[c_1\begin{pmatrix}-3\\4\end{pmatrix}+c_2\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}\frac65\\\frac{11}5\end{pmatrix}\]

**So:** \(c_1=\frac17\), \(c_2=\frac{57}{35}\)

**Careful:** subtract \(\mathbf{x}_p\) before solving for \(c_1,c_2\); the initial value belongs to the full solution.

### 讲解: 完整的四步
完整的非齐次方程组题分四步：齐次解、特解、相加、定常数。

① 特征向量用捷径：第一行 \((2-\lambda,3)\) 给出 \((3,\lambda-2)\)。\(\lambda=-2\) 得 \((3,-4)\)，等价于 \((-3,4)\)；\(\lambda=5\) 得 \((3,3)\)，即 \((1,1)\)。

② \(\mathbf{x}_p=-A^{-1}\mathbf{b}\)，两个负号抵消，前面变成 \(+\frac1{10}\)。算完可以检查 \(A\mathbf{x}_p=-\mathbf{b}\)：\(\left(\begin{smallmatrix}2&3\\4&1\end{smallmatrix}\right)\left(\begin{smallmatrix}-1/5\\-1/5\end{smallmatrix}\right)=\left(\begin{smallmatrix}-1\\-1\end{smallmatrix}\right)\) ✓。

④ 定常数时，\(t=0\) 处是 \(\mathbf{x}_p+c_1\mathbf{v}_1+c_2\mathbf{v}_2=\mathbf{x}(0)\)，先把 \(\mathbf{x}_p\) 移到右边，再解二元方程组。分数难看是正常的，讲义的答案就是 \(\frac17\) 和 \(\frac{57}{35}\)。

## Complex exponentials | tool T4
!copy **Euler's formula:** \[e^{i\theta}=\cos\theta+i\sin\theta\] \[e^{(\alpha+i\beta)t}=e^{\alpha t}(\cos\beta t+i\sin\beta t)\]

① complex roots of \(r^2+ar+b=0\) when \(a^2\lt4b\):

\[r=-\frac a2\pm i\,\frac{\sqrt{4b-a^2}}2\]

② real and imaginary parts of a product (because \(i^2=-1\))

\[\begin{aligned}&(p+iq)(\cos\beta t+i\sin\beta t)\\&=(p\cos\beta t-q\sin\beta t)\\&\quad+i\,(q\cos\beta t+p\sin\beta t)\end{aligned}\]

Used in [5.5](#s2-c7), [5.6](#s2-c8), [7.6](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s1-c7), [10.3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s4-c4)

### 讲解: 取实部和虚部
复特征值、复特征根的题最后都要从 \(e^{(\alpha+i\beta)t}\) 里取出实部和虚部。欧拉公式把它拆成 \(e^{\alpha t}\) 乘以 \(\cos\) 和 \(\sin\)：实部 \(\alpha\) 决定增长还是衰减，虚部 \(\beta\) 决定振动的快慢。

② 是最容易出错的地方：两个复数相乘，\(iq\) 乘 \(i\sin\beta t\) 得到 \(-q\sin\beta t\)，它属于**实部**。符号错一个，整道题就错了。展开时一项一项写，不要跳步。

## Complex eigenvalues | 5.4
- **Fact:** real \(A\) ⇒ complex eigenvalues come in pairs \(\alpha\pm i\beta\)
- **Still true:** \(\mathbf{x}=e^{(\alpha+i\beta)t}\mathbf{v}\) solves \(\mathbf{x}'=A\mathbf{x}\), but it is complex-valued

!copy **Claim:** \(\mathrm{Re}\,\mathbf{x}\) and \(\mathrm{Im}\,\mathbf{x}\) are two independent **real** solutions

① write \(\mathbf{x}=\mathbf{x}_R+i\mathbf{x}_I\); then \(\mathbf{x}'=A\mathbf{x}\) reads

\[\mathbf{x}_R'+i\,\mathbf{x}_I'=A\mathbf{x}_R+i\,A\mathbf{x}_I\]

② \(A\) real ⇒ compare real and imaginary parts

\[\mathbf{x}_R'=A\mathbf{x}_R,\qquad\mathbf{x}_I'=A\mathbf{x}_I\]

**So:** one eigenvalue \(\alpha+i\beta\) gives both solutions; ignore the conjugate

- **Plan:** eigenvector for \(\alpha+i\beta\) ([T3](#s1-c6)) → expand with Euler ([T4](#s2-c5)) → split into Re and Im

### 讲解: 取实部和虚部
复特征值时，[4.4](#s1-c5) 的推导一个字都不用改，\(e^{\lambda t}\mathbf{v}\) 仍然是解，只是它是复数值的函数。我们要的是实数解。

关键观察：\(A\) 是实矩阵，所以把复解拆成实部加 \(i\) 乘虚部以后，方程两边的实部、虚部可以分别相等。这说明实部和虚部**各自**都满足方程，一个复解就拆出了两个实解，正好是 2×2 方程组需要的个数。

所以共轭特征值 \(\alpha-i\beta\) 不用管：它给出的实部、虚部和这两个解线性相关，没有新信息。

## Example 2: \(\mathbf{x}'=\left(\begin{smallmatrix}1&1\\-5&-1\end{smallmatrix}\right)\mathbf{x}\) | 5.5 ★★ · lecture notes
① \(\operatorname{tr}=0\), \(\det=4\): \(\lambda^2+4=0\) ⇒ \(\lambda=\pm2i\)

② \(\lambda=2i\): \(\mathbf{v}=\left(\begin{smallmatrix}b\\\lambda-a\end{smallmatrix}\right)=\left(\begin{smallmatrix}1\\-1+2i\end{smallmatrix}\right)\)

③ expand \(e^{2it}\mathbf{v}=(\cos2t+i\sin2t)\,\mathbf{v}\):

\[\begin{aligned}&\begin{pmatrix}\cos2t\\-\cos2t-2\sin2t\end{pmatrix}\\&\ +i\begin{pmatrix}\sin2t\\2\cos2t-\sin2t\end{pmatrix}\end{aligned}\]

(because \(i\sin2t\cdot2i=-2\sin2t\) goes to the real part)

!copy **General solution:** \[\begin{aligned}\mathbf{x}={}&c_1\begin{pmatrix}\cos2t\\-\cos2t-2\sin2t\end{pmatrix}\\&+c_2\begin{pmatrix}\sin2t\\2\cos2t-\sin2t\end{pmatrix}\end{aligned}\]

④ \(\mathbf{x}(0)=\left(\begin{smallmatrix}3\\4\end{smallmatrix}\right)\): \(c_1\left(\begin{smallmatrix}1\\-1\end{smallmatrix}\right)+c_2\left(\begin{smallmatrix}0\\2\end{smallmatrix}\right)=\left(\begin{smallmatrix}3\\4\end{smallmatrix}\right)\) ⇒ \(c_1=3\), \(c_2=\frac72\)

**So:** no exponential factor: solutions neither grow nor decay; they repeat (period \(\pi\))

### 讲解: 一个特征向量就够了
② 复特征向量也用第一行的捷径：\(a=1\)、\(b=1\)，\(\lambda-a=2i-1\)。可以验证第二行：\(-5\cdot1+(-1-2i)(-1+2i)\) \(=-5+5=0\) ✓。

③ 是本题的核心计算。第一个分量直接是 \(\cos2t+i\sin2t\)。第二个分量是 \((\cos2t+i\sin2t)(-1+2i)\)，按 [T4](#s2-c5) 的公式展开：实部 \(-\cos2t-2\sin2t\)，虚部 \(2\cos2t-\sin2t\)。一项一项写，最容易错的就是 \(i\cdot i=-1\) 那一项。

特征值实部为 0，解里没有 \(e^{\alpha t}\)，只有 \(\cos2t\)、\(\sin2t\)，所以解是周期的，轨线是闭合曲线（L6 的中心）。

## Example 3: \(\mathbf{x}'=\left(\begin{smallmatrix}-1&-5\\1&-1\end{smallmatrix}\right)\mathbf{x}\) | 5.6 ★★★ · lecture notes
① \(\lambda^2+2\lambda+6=0\) ⇒ \(\lambda=-1\pm i\sqrt5\)

② \(\lambda=-1+i\sqrt5\): \(\mathbf{v}=\left(\begin{smallmatrix}-5\\i\sqrt5\end{smallmatrix}\right)\)

③ split the exponential

\[e^{(-1+i\sqrt5)t}=e^{-t}\big(\cos\sqrt5t+i\sin\sqrt5t\big)\]

④ multiply and split (because \(i\sqrt5\cdot i\sin\sqrt5t=-\sqrt5\sin\sqrt5t\))

\[\mathrm{Re}=e^{-t}\begin{pmatrix}-5\cos\sqrt5t\\-\sqrt5\sin\sqrt5t\end{pmatrix}\] \[\mathrm{Im}=e^{-t}\begin{pmatrix}-5\sin\sqrt5t\\\sqrt5\cos\sqrt5t\end{pmatrix}\]

!copy **General solution:** \(\mathbf{x}=c_1\,\mathrm{Re}+c_2\,\mathrm{Im}\) (the two vectors above)

**So:** \(e^{-t}\to0\) and the trig part is bounded ⇒ every solution → \(\mathbf 0\), turning as it goes

- **Why:** the real part \(-1\) of \(\lambda\) makes \(e^{-t}\); the imaginary part \(\sqrt5\) sets the rotation ([6.1](#s3-c2))

### 讲解: 多了一个整体因子
和上一题相比，多了一个实部 \(-1\)，它变成整体因子 \(e^{-t}\)。③ 先把指数拆成 \(e^{-t}\) 乘 \(e^{i\sqrt5t}\)，后者用欧拉公式。

④ 第一个分量 \(-5(\cos+i\sin)\) 直接分开。第二个分量 \(i\sqrt5(\cos+i\sin)\) \(=-\sqrt5\sin+i\sqrt5\cos\)，实部是负的正弦。

长期行为不需要算出解就能看出：\(e^{-t}\) 趋于 0，三角函数部分有界，所以所有解都趋于原点，同时在转圈，相图是向内的螺旋（L6）。决定“趋于 0 还是无穷”的是特征值的实部。

## [copy] In your notebook | 5.7 · the lecture in short
### x′ = Ax + b
\(\mathbf{x}=\mathbf{x}_p+\mathbf{x}_h\), \(\mathbf{x}_p=-A^{-1}\mathbf{b}\); initial value on the whole thing

### Complex λ = α ± iβ
1. eigenvector \(\mathbf{v}\) for \(\alpha+i\beta\) only
2. \(e^{\alpha t}(\cos\beta t+i\sin\beta t)\,\mathbf{v}\), expand
3. \(\mathbf{x}=c_1\,\mathrm{Re}+c_2\,\mathrm{Im}\)

### Careful
\(i\cdot i=-1\) moves terms between the real and imaginary parts.

## Before you go on | what you should be able to do
- 为铀–钍衰变链写出方程组，并说明每一项的意思。
- 求常数特解 \(\mathbf{x}_p=-A^{-1}\mathbf{b}\)，并验证 \(A\mathbf{x}_p=-\mathbf{b}\)。
- 解带初值的非齐次方程组，定常数前先减去 \(\mathbf{x}_p\)。
- 说明为什么复解的实部、虚部都是解。
- 复特征值时求出两个实解，展开时不弄错符号。

## [practice] Check yourself | try first, then open the answer
? Find the real general solution of \(\mathbf{x}'=\left(\begin{smallmatrix}1&-2\\2&1\end{smallmatrix}\right)\mathbf{x}\); classify and give the direction of rotation. | ★★
: \(\lambda^2-2\lambda+5=0\) ⇒ \(\lambda=1\pm2i\). For \(1+2i\): \(\mathbf{v}=\left(\begin{smallmatrix}-2\\2i\end{smallmatrix}\right)\propto\left(\begin{smallmatrix}1\\-i\end{smallmatrix}\right)\).

\[e^{(1+2i)t}\begin{pmatrix}1\\-i\end{pmatrix}=e^t\begin{pmatrix}\cos2t+i\sin2t\\\sin2t-i\cos2t\end{pmatrix}\]

so

\[\mathbf{x}=c_1e^t\begin{pmatrix}\cos2t\\\sin2t\end{pmatrix}+c_2e^t\begin{pmatrix}\sin2t\\-\cos2t\end{pmatrix}\]

\(\mathrm{Re}\,\lambda=1\gt0\): unstable spiral; \(c=2\gt0\): counterclockwise.

**思路** 特征向量捷径 \((b,\lambda-a)=(-2,2i)\)，除以 \(-2\) 更好算。第二个分量 \(-i(\cos+i\sin)=\sin-i\cos\)。

? Find the constant solution of \(\mathbf{x}'=\left(\begin{smallmatrix}1&2\\0&3\end{smallmatrix}\right)\mathbf{x}+\left(\begin{smallmatrix}1\\3\end{smallmatrix}\right)\). | ★
: Solve \(A\mathbf{x}_p=-\mathbf{b}\): second row \(3y=-3\) ⇒ \(y=-1\); first row \(x+2y=-1\) ⇒ \(x=1\).

\[\mathbf{x}_p=\begin{pmatrix}1\\-1\end{pmatrix}\]

**思路** 三角矩阵不必求逆，从下往上回代。

? Solve \(\mathbf{x}'=\left(\begin{smallmatrix}1&1\\4&1\end{smallmatrix}\right)\mathbf{x}+\left(\begin{smallmatrix}-1\\-4\end{smallmatrix}\right)\), \(\mathbf{x}(0)=\left(\begin{smallmatrix}2\\0\end{smallmatrix}\right)\). | ★★★
: \(\lambda^2-2\lambda-3=0\) ⇒ \(\lambda=3,\,-1\); \(\mathbf{v}=\left(\begin{smallmatrix}1\\2\end{smallmatrix}\right),\ \left(\begin{smallmatrix}1\\-2\end{smallmatrix}\right)\).

\[\begin{aligned}\mathbf{x}_p&=-A^{-1}\mathbf{b}=\frac13\begin{pmatrix}1&-1\\-4&1\end{pmatrix}\begin{pmatrix}-1\\-4\end{pmatrix}\\&=\begin{pmatrix}1\\0\end{pmatrix}\end{aligned}\]

**Check:** \(A\left(\begin{smallmatrix}1\\0\end{smallmatrix}\right)=\left(\begin{smallmatrix}1\\4\end{smallmatrix}\right)=-\mathbf{b}\) ✓.

\(t=0\): \(c_1\left(\begin{smallmatrix}1\\2\end{smallmatrix}\right)+c_2\left(\begin{smallmatrix}1\\-2\end{smallmatrix}\right)=\left(\begin{smallmatrix}2\\0\end{smallmatrix}\right)-\left(\begin{smallmatrix}1\\0\end{smallmatrix}\right)=\left(\begin{smallmatrix}1\\0\end{smallmatrix}\right)\) ⇒ \(c_1=c_2=\frac12\).

\[\mathbf{x}=\begin{pmatrix}1\\0\end{pmatrix}+\tfrac12e^{3t}\begin{pmatrix}1\\2\end{pmatrix}+\tfrac12e^{-t}\begin{pmatrix}1\\-2\end{pmatrix}\]

**思路** 四步：齐次解、常数特解、相加、先减去 \(\mathbf{x}_p\) 再定常数。\(\det A=1-4=-3\)，所以 \(-A^{-1}=\frac13\left(\begin{smallmatrix}1&-1\\-4&1\end{smallmatrix}\right)\)。

? Decay chain: \(x'=-x\), \(y'=x-2y\), \(x(0)=1\), \(y(0)=0\). Find \(x,y\) and the time when \(y\) is largest. | ★★
: \(A=\left(\begin{smallmatrix}-1&0\\1&-2\end{smallmatrix}\right)\): \(\lambda=-1\), \(\mathbf{v}=\left(\begin{smallmatrix}1\\1\end{smallmatrix}\right)\); \(\lambda=-2\), \(\mathbf{v}=\left(\begin{smallmatrix}0\\1\end{smallmatrix}\right)\).

\(\mathbf{x}(0)=\left(\begin{smallmatrix}1\\0\end{smallmatrix}\right)\): \(c_1=1\), \(c_1+c_2=0\) ⇒ \(c_2=-1\).

\[x=e^{-t},\qquad y=e^{-t}-e^{-2t}\]

\(y'=-e^{-t}+2e^{-2t}=0\) ⇒ \(e^{-t}=\frac12\) ⇒ \(t=\ln2\), where \(y=\frac14\).

**思路** [5.1](#s2-c2) 的铀–钍模型取 \(k_1=1\)、\(k_2=2\)。钍先增加后减少，最大值时 \(y'=0\)。
