# Exam-style problems | new problems, modelled on the homework and the exams

## How to use this section
Each problem has the form, the difficulty and the traps of a real one. The code beside the answer button names its model, and the number after the code is the problem. All codes are from fall 2026:

- **PS2-26** is the homework of week 2.
- **PS3-26** is the homework of week 3.
- **E1-26** is midterm 1.

A code without “like” means that this is the problem itself.

Write a full solution on paper first: method and reason, the equation, the solution, a check. Then open the answer. More problems, with the whole course mixed, are in the [final review](https://sleepycloud-06.github.io/Notes/courses/math-185/final-review.html).

## [copy] What the keys look for
### System · 方程组
1. 特征多项式（迹、行列式），解出 \(\lambda\)。
2. 特征向量，验证 \(A\mathbf{v}=\lambda\mathbf{v}\)。
3. 复数：只取一个 \(\lambda\)，展开，分实部、虚部。
4. 重根：解 \((A-\lambda I)\mathbf{w}=\mathbf{v}\)。
5. 写一行独立性（行列式）。
6. 非齐次：\(\mathbf{x}_p=-A^{-1}\mathbf{b}\)，验证 \(A\mathbf{x}_p=-\mathbf{b}\)。
7. 初值代入完整解，最后检查 \(t=0\)。

### Phase portrait · 相图
1. 写出特征值，说出类型和稳定性。
2. 实特征值：画特征直线，标箭头（正出负进）。
3. 其他轨线：\(t\to-\infty\) 沿小特征值方向，\(t\to\infty\) 沿大特征值方向。
4. 复特征值：画螺旋或椭圆，用 \(c\) 的符号定转向。
5. 非齐次：整张图平移到 \(\mathbf{x}_p\)。

## Common mistakes | 最常见的丢分点
- **特征向量算错：**不验证 \(A\mathbf{v}=\lambda\mathbf{v}\)。
- **复数展开：**\(i\cdot i=-1\) 那一项放错了实部、虚部。
- **重根：**\(\mathbf{w}\) 解的是 \((A-\lambda I)\mathbf{w}=\mathbf{v}\)，不是 \(=\mathbf 0\)；特征向量跟着 \(te^{\lambda t}\)。
- **相图：**箭头方向、转向画错；退化结点画成两条特征直线。

## A 30-second check | after every problem
- 把 \(t=0\) 代进最终答案：两个分量都对吗？
- 特征值：和等于迹，积等于行列式。
- 特征向量：验证 \(A\mathbf{v}=\lambda\mathbf{v}\)。
- 长期行为和特征值的符号是否一致？

## [practice] Problems
? Classify the origin: \(\begin{pmatrix}3&2\\2&0\end{pmatrix}\), \(\begin{pmatrix}-2&1\\-1&-2\end{pmatrix}\), \(\begin{pmatrix}1&1\\0&1\end{pmatrix}\). | like PS2-26 1(4) · ★
: \(\det=-4\lt0\): saddle. \(\mathrm{tr}=-4\), \(\det=5\), \(\mathrm{tr}^2-4\det=-4\lt0\): stable spiral (\(\lambda=-2\pm i\)). \(\lambda=1\) double with one eigenvector: unstable improper node.

**思路** 先看 \(\det\) 的符号，再看 \(\mathrm{tr}\) 的符号，最后看 \(\mathrm{tr}^2-4\det\) 的符号。

? \(\mathbf{x}'=\begin{pmatrix}1&2\\2&1\end{pmatrix}\mathbf{x}\), \(\mathbf{x}(0)=\begin{pmatrix}1\\3\end{pmatrix}\). Solve and find \(\lim y/x\). | like PS2-26 1(1)–(3) · ★★
: \(\lambda=3\): \(\begin{pmatrix}1\\1\end{pmatrix}\); \(\lambda=-1\): \(\begin{pmatrix}1\\-1\end{pmatrix}\). \(c_1+c_2=1\), \(c_1-c_2=3\) ⇒ \(c_1=2\), \(c_2=-1\):

\[x=2e^{3t}-e^{-t},\quad y=2e^{3t}+e^{-t}\]

so \(\frac yx\to1\).

**思路** 和 PS2-26 第 1 题同一类。长期由最大的特征值 3 主导，所以 \(\mathbf{x}\) 趋于 \((1,1)\) 方向。

? For each real \(a\), classify \(\mathbf{x}'=\left(\begin{smallmatrix}a&1\\-4&a\end{smallmatrix}\right)\mathbf{x}\). | like PS2-26 1(5) · ★★★
: \((a-\lambda)^2+4=0\) ⇒ \(\lambda=a\pm2i\).

- \(a\lt0\): stable spiral
- \(a=0\): center
- \(a\gt0\): unstable spiral

Always clockwise, since \(c=-4\lt0\).

**思路** 特征值的虚部固定为 \(\pm2\)，实部是 \(a\)。实部的符号决定螺旋向内、向外或闭合。

? \(A=\begin{pmatrix}3&1\\-1&1\end{pmatrix}\): find two independent solutions. | like PS2-26 2 · ★★
: \(\mathrm{tr}=4\), \(\det=4\): \(\lambda=2\) double. \(A-2I=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}\): \(\mathbf{v}=\begin{pmatrix}1\\-1\end{pmatrix}\); \((A-2I)\mathbf{w}=\mathbf{v}\) gives \(\mathbf{w}=\begin{pmatrix}1\\0\end{pmatrix}\).

\[\mathbf{x}_1=e^{2t}\begin{pmatrix}1\\-1\end{pmatrix}\] \[\mathbf{x}_2=e^{2t}\Big[t\begin{pmatrix}1\\-1\end{pmatrix}+\begin{pmatrix}1\\0\end{pmatrix}\Big]\]

**思路** 和 PS2-26 第 2 题同一类。\(\mathbf{w}\) 不唯一，\(\mathbf{w}+k\mathbf{v}\) 都可以。

? \(x''-x'-2x=4\): find the equilibrium in the \((x,v)\)-plane and its type. | like E1-26 1(5) · ★★
: Constant \(x_p\): \(-2x_p=4\), \(x_p=-2\); equilibrium \((-2,0)\). Roots of \(r^2-r-2\): \(2,-1\): a saddle, unstable.

**思路** 期中一第 1(5) 题的做法：常数外力只平移平衡点，相图形状不变。

? Write \(y''+3y'+2y=0\) as a system and name its phase portrait. Which kind of damping is it? | like PS3-26 1(3)(4) · ★★
:
\[\begin{pmatrix}y\\y'\end{pmatrix}'=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}\begin{pmatrix}y\\y'\end{pmatrix}\]

\(\lambda^2+3\lambda+2=0\) ⇒ \(\lambda=-1,\,-2\): stable proper node. \(a=3\gt2\omega=2\sqrt2\): overdamped.

**思路** [7.3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit3-second-order.html#s1-c4) 的改写；矩阵的特征多项式就是特征方程。
