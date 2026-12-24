# Systems and phase portraits | station 11 · 方程组与相图

## What earns the points
- **E1-26 1:** \(x''+x'-6x=0\) with \(v=x'\): \(A=\begin{pmatrix}0&1\\6&-1\end{pmatrix}\); \(\lambda=2\): \(\begin{pmatrix}1\\2\end{pmatrix}\), \(\lambda=-3\): \(\begin{pmatrix}1\\-3\end{pmatrix}\); saddle, unstable; \(x''+x'-6x=6\) ⇒ \(x_p=-1\), equilibrium \((-1,0)\), same portrait moved
- **PS2-26 1:** \(A=\begin{pmatrix}2&1\\1&2\end{pmatrix}\): \(\lambda=3\) \(\begin{pmatrix}1\\1\end{pmatrix}\), \(\lambda=1\) \(\begin{pmatrix}1\\-1\end{pmatrix}\); \(x=2e^{3t}+e^t\), \(y=2e^{3t}-e^t\), \(\frac yx\to1\); unstable node; with \(a\): \(\lambda=2\pm\sqrt a\): unstable spiral (\(a\lt0\)), unstable node (\(0\lt a\lt4\)), saddle (\(a\gt4\)), never stable
- **PS2-26 2:** \(A=\begin{pmatrix}-1&1\\-4&3\end{pmatrix}\): \(\lambda=1\) double, \(\mathbf{v}=\begin{pmatrix}1\\2\end{pmatrix}\); \(\mathbf{x}_2=te^t\mathbf{v}+e^t\mathbf{w}\) with \((A-I)\mathbf{w}=\mathbf{v}\)
- **PS3-26 1:** in the \((y,y')\)-plane: (i) saddle, (ii) stable improper node, (iii) stable spiral

<svg xmlns="http://www.w3.org/2000/svg" width="360" height="406" viewBox="0 0 360 406" role="img" aria-label="The trace-determinant plane: saddles below the axis, nodes and spirals above it, separated by the parabola det = tr^2/4" font-size="13" fill="var(--ink)"><g transform="translate(0 0)"><defs><clipPath id="clip6-td0"><rect x="46" y="12" width="302" height="318"/></clipPath></defs><path d="M76.2 12L76.2 330" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="76.2" y="348" fill="var(--muted)" font-size="12.5" text-anchor="middle">−4</text><path d="M136.6 12L136.6 330" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="136.6" y="348" fill="var(--muted)" font-size="12.5" text-anchor="middle">−2</text><path d="M197 12L197 330" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="197" y="348" fill="var(--muted)" font-size="12.5" text-anchor="middle">0</text><path d="M257.4 12L257.4 330" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="257.4" y="348" fill="var(--muted)" font-size="12.5" text-anchor="middle">2</text><path d="M317.8 12L317.8 330" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="317.8" y="348" fill="var(--muted)" font-size="12.5" text-anchor="middle">4</text><path d="M46 307.3L348 307.3" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="311.3" fill="var(--muted)" font-size="12.5" text-anchor="end">−6</text><path d="M46 239.1L348 239.1" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="243.1" fill="var(--muted)" font-size="12.5" text-anchor="end">−3</text><path d="M46 171L348 171" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="175" fill="var(--muted)" font-size="12.5" text-anchor="end">0</text><path d="M46 102.9L348 102.9" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="106.9" fill="var(--muted)" font-size="12.5" text-anchor="end">3</text><path d="M46 34.7L348 34.7" stroke="var(--muted)" stroke-opacity="0.18" stroke-width="1" fill="none"/><text x="39" y="38.7" fill="var(--muted)" font-size="12.5" text-anchor="end">6</text><path d="M46 171L348 171M197 12L197 330" stroke="var(--muted)" stroke-opacity="0.6" stroke-width="1.2" fill="none"/><rect x="46" y="12" width="302" height="318" fill="none" stroke="var(--muted)" stroke-opacity="0.3" stroke-width="1"/><g clip-path="url(#clip6-td0)"><rect x="46" y="171" width="302" height="159" fill="var(--move)" fill-opacity="0.12" opacity="0.85"/><path d="M197 171L197 12" stroke="var(--plum)" stroke-width="3" fill="none"/><path d="M46 29L57.5 49.9L66.4 64.9L74.8 78.1L85.8 94.1L93.7 104.6L103.1 116.2L113.1 127.2L122.5 136.5L128.8 142.1L137.2 148.8L147.2 155.6L156.6 160.9L163.4 164L169.7 166.4L176 168.3L180.7 169.4L185.5 170.2L190.7 170.8L194.4 171L203.3 170.8L213.3 169.4L222.2 167.1L233.2 162.9L239.5 159.8L245.8 156.2L252.6 151.8L256.8 148.8L262.5 144.3L271.5 136.5L280.9 127.2L290.9 116.2L300.3 104.6L308.2 94.1L319.2 78.1L327.6 64.9L336.5 49.9L348 29" fill="none" stroke="var(--kaki)" stroke-width="2.3" stroke-linejoin="round"/><text x="52" y="30.2" fill="var(--muted)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke">stable</text><text x="342" y="30.2" fill="var(--muted)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke" text-anchor="end">unstable</text><text x="148.7" y="102.9" fill="var(--muted)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke" text-anchor="middle">spiral</text><text x="245.3" y="102.9" fill="var(--muted)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke" text-anchor="middle">spiral</text><text x="52" y="141.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke">node</text><text x="343.5" y="163" fill="var(--muted)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke" text-anchor="end">node</text><text x="52" y="216.4" fill="var(--muted)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke">saddle</text><text x="204.6" y="66.5" fill="var(--muted)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke">center</text><circle cx="166.8" cy="307.3" r="4.5" stroke="var(--surface)" stroke-width="1.5" style="fill:var(--arrow)"/><text x="158.3" y="300.5" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke" text-anchor="end">E1-26</text><circle cx="227.2" cy="307.3" r="4.5" stroke="var(--surface)" stroke-width="1.5" style="fill:var(--arrow)"/><text x="235.7" y="300.5" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke">W3 i</text><circle cx="317.8" cy="102.9" r="4.5" stroke="var(--surface)" stroke-width="1.5" style="fill:var(--arrow)"/><text x="317.8" y="131.2" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke" text-anchor="middle">W2</text><circle cx="317.8" cy="284.6" r="4.5" stroke="var(--surface)" stroke-width="1.5" style="fill:var(--arrow)"/><text x="309.3" y="277.8" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke" text-anchor="end">W2 a=9</text><circle cx="257.4" cy="148.3" r="4.5" stroke="var(--surface)" stroke-width="1.5" style="fill:var(--arrow)"/><text x="248.9" y="140.3" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke" text-anchor="end">W2 P2</text><circle cx="76.2" cy="80.1" r="4.5" stroke="var(--surface)" stroke-width="1.5" style="fill:var(--arrow)"/><text x="84.7" y="73.3" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke">W3 ii</text><circle cx="136.6" cy="57.4" r="4.5" stroke="var(--surface)" stroke-width="1.5" style="fill:var(--arrow)"/><text x="145.1" y="50.6" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" font-size="13" font-weight="600" paint-order="stroke">W3 iii</text></g><text x="343" y="323" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" font-size="12.5" paint-order="stroke" text-anchor="end">tr A</text></g><path d="M6 375H30" fill="none" stroke="var(--kaki)" stroke-width="2.3"/><text x="37" y="379" fill="var(--ink)" font-size="13">det = ¼ tr² (double λ)</text><path d="M191 375H215" fill="none" stroke="var(--plum)" stroke-width="3"/><text x="222" y="379" fill="var(--ink)" font-size="13">centers (tr = 0)</text><circle cx="18" cy="394" r="4.5" style="fill:var(--arrow)"/><text x="37" y="398" fill="var(--ink)" font-size="13">matrices from the homework and midterm 1</text></svg>
!cap Trace and determinant alone decide the type. The dots are matrices from midterm 1 (E1-26) and the homework of weeks 2 and 3 (PS2-26, PS3-26).

Explained from the beginning: [Unit 2, section 1](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s1), [Unit 2, section 2](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s2), [Unit 2, section 3](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s3). More problems of this kind: [Unit 2, section 4](https://sleepycloud-06.github.io/Notes/courses/math-185/unit2-systems.html#s4).

### 讲解: 一张图看懂分类
图把以前所有考过的矩阵画在“迹–行列式平面”上。横轴是 \(\mathrm{tr}A=\lambda_1+\lambda_2\)，纵轴是 \(\det A=\lambda_1\lambda_2\)。因为特征方程是 \(\lambda^2-(\mathrm{tr}A)\lambda+\det A=0\)，平衡点的类型只由这两个数决定：

- \(\det\lt0\)（下半平面）：两个特征值异号，鞍点。期中一、PS2-26 的 \(a=9\)、PS3-26 1(i) 都在这里。
- \(\det\gt0\)：两个特征值同号或共轭复数。左边 \(\mathrm{tr}\lt0\) 稳定，右边不稳定。
- 抛物线上方 \(\det\gt\frac14\mathrm{tr}^2\)：复特征值，螺旋；下方是结点（proper node）；在抛物线上是重特征值（improper node，PS2-26 第 2 题、PS3-26 1(ii)）。
- 纵轴正半轴 \(\mathrm{tr}=0\)：中心（无阻尼的振动）。

考试时仍然要写出特征值，但这张图可以用来快速检查分类。

## [copy] Review notes | the steps
### The steps (wide)
① characteristic equation:

\[\lambda^2-(\mathrm{tr}A)\lambda+\det A=0\]

② real \(\lambda_1\ne\lambda_2\): \(\mathbf{x}=c_1e^{\lambda_1t}\mathbf{v}_1+c_2e^{\lambda_2t}\mathbf{v}_2\)

③ complex \(\lambda=\alpha\pm i\beta\): \(\mathbf{x}=c_1\,\mathrm{Re}(e^{\lambda t}\mathbf{v})+c_2\,\mathrm{Im}(e^{\lambda t}\mathbf{v})\)

④ double \(\lambda\), one eigenvector: \(\mathbf{x}_2=te^{\lambda t}\mathbf{v}+e^{\lambda t}\mathbf{w}\), \((A-\lambda I)\mathbf{w}=\mathbf{v}\)

⑤ classify:

- real, opposite signs → saddle (unstable)
- real, both \(\lt0\) → stable (proper) node; both \(\gt0\) → unstable (proper) node
- \(\alpha\pm i\beta\): \(\alpha\lt0\) → stable spiral; \(\alpha\gt0\) → unstable spiral
- \(\pm i\beta\) → center
- double, one eigenvector → improper node

⑥ \(x''+px'+qx=0\) ⇔ \(A=\begin{pmatrix}0&1\\-q&-p\end{pmatrix}\), eigenvectors \(\begin{pmatrix}1\\\lambda\end{pmatrix}\)

⑦ \(\mathbf{x}'=A\mathbf{x}+\mathbf{b}\): equilibrium \(\mathbf{x}^*=-A^{-1}\mathbf{b}\); the portrait is the same, moved to \(\mathbf{x}^*\)

⑧ sketch: eigenlines with arrows (out if \(\lambda\gt0\), in if \(\lambda\lt0\)); for a spiral, find the direction from \(\mathbf{x}'\) at a point such as \((1,0)\)

## Why these steps | 讲解
③ 复特征值只需要一个特征向量，取 \(e^{\lambda t}\mathbf{v}\) 的实部和虚部就得到两个实解。

④ PS2-26 第 2 题推导过：只猜 \(te^{\lambda t}\mathbf{v}\) 会多出一项 \(e^{\lambda t}\mathbf{v}\)，所以要加上 \(e^{\lambda t}\mathbf{w}\) 来抵消，条件就是 \((A-\lambda I)\mathbf{w}=\mathbf{v}\)。

⑥ 二阶方程化成的方程组，特征方程和原来的特征方程完全一样，特征向量一定是 \((1,\lambda)\)，因为沿着它 \(v=x'=\lambda x\)。

⑤ 名称按讲义：两个同号的不同实根叫 proper node，只有一个特征向量的重根叫 improper node；讲义有时也把鞍点叫 saddle node、把中心叫 center node。考试写 saddle、spiral、node 这些词就够了。

⑧ 鞍点：轨线沿着稳定的特征直线进来，沿着不稳定的特征直线出去。结点：靠近原点时轨线和 \(|\lambda|\) 较小的那条特征直线相切。螺旋：旋转方向不能猜，要在一个点上算 \(\mathbf{x}'\)。

## Traps
- **Wrong:** classifying by the trace alone. **Right:** check \(\det\) first (\(\det\lt0\) is always a saddle).
- **Wrong:** guessing the direction of a spiral. **Right:** compute \(\mathbf{x}'\) at one point.
- **Wrong:** \(\mathbf{x}^*=A^{-1}\mathbf{b}\). **Right:** \(\mathbf{x}^*=-A^{-1}\mathbf{b}\) (solve \(A\mathbf{x}+\mathbf{b}=0\)).

**Check:** \(\lambda_1+\lambda_2=\mathrm{tr}A\), \(\lambda_1\lambda_2=\det A\); \(A\mathbf{v}=\lambda\mathbf{v}\); initial value

### 讲解: 易错点
特征值的和等于迹、积等于行列式，这是检查特征值最快的方法。

## [practice] Model problems | cover the solution first
? \(\mathbf{x}'=A\mathbf{x}\), \(A=\begin{pmatrix}1&-5\\1&-3\end{pmatrix}\). Classify the origin, find the direction of rotation, and solve with \(\mathbf{x}(0)=\begin{pmatrix}1\\0\end{pmatrix}\). | like E1-26 1(2)–(4) · ★★★
: ① \(\mathrm{tr}A=-2\), \(\det A=-3+5=2\): \(\lambda^2+2\lambda+2=0\), \(\lambda=-1\pm i\)

**So:** stable spiral (\(\alpha=-1\lt0\))

② at \((1,0)\): \(\mathbf{x}'=A\begin{pmatrix}1\\0\end{pmatrix}=\begin{pmatrix}1\\1\end{pmatrix}\), moving up on the positive \(x\)-axis ⇒ counterclockwise

③ \(\lambda=-1+i\): the second row of \(A-\lambda I\) is \(\big(1,\,-2-i\big)\) ⇒ \(\mathbf{v}=\begin{pmatrix}2+i\\1\end{pmatrix}\)

④ \(e^{(-1+i)t}\mathbf{v}\) \(=e^{-t}(\cos t+i\sin t)\begin{pmatrix}2+i\\1\end{pmatrix}\):

\[\mathrm{Re}=e^{-t}\begin{pmatrix}2\cos t-\sin t\\\cos t\end{pmatrix}\] \[\mathrm{Im}=e^{-t}\begin{pmatrix}\cos t+2\sin t\\\sin t\end{pmatrix}\]

⑤ \(\mathbf{x}(0)=c_1\begin{pmatrix}2\\1\end{pmatrix}+c_2\begin{pmatrix}1\\0\end{pmatrix}=\begin{pmatrix}1\\0\end{pmatrix}\) ⇒ \(c_1=0\), \(c_2=1\)

!copy **Answer:** \[x=e^{-t}(\cos t+2\sin t)\] \[y=e^{-t}\sin t\]

**Check:** \(\mathbf{x}(0)=(1,0)\); \(y'=x-3y\) holds; spirals into the origin counterclockwise

**讲解** ① 用迹和行列式写特征方程最快。\(\alpha=-1\) 决定稳定，\(\beta=1\) 决定旋转的快慢。

② 旋转方向：在正 \(x\) 轴上取一点，速度的 \(y\) 分量为正，所以逆时针。

③ 用第二行求特征向量最省事：\(1\cdot v_1+(-2-i)v_2=0\)，取 \(v_2=1\)。

④ 展开乘积，分别取实部和虚部。⑤ 在 \(t=0\) 时实部是 \((2,1)\)，虚部是 \((1,0)\)，所以初值 \((1,0)\) 正好就是虚部。

? \(x''+cx'+4x=0\), \(c\ge0\). Write the system and classify the origin for every \(c\). | like PS2-26 1(5) · ★★
: ① \(A=\begin{pmatrix}0&1\\-4&-c\end{pmatrix}\), \(\lambda^2+c\lambda+4=0\), \(\displaystyle \lambda=\frac{-c\pm\sqrt{c^2-16}}2\)

- \(c=0\): \(\lambda=\pm2i\) → center
- \(0\lt c\lt4\): complex, real part \(-\frac c2\lt0\) → stable spiral
- \(c=4\): \(\lambda=-2\) double → stable improper node
- \(c\gt4\): two negative real roots → stable node

**So:** underdamped ↔ spiral, critical ↔ improper node, overdamped ↔ proper node

**讲解** PS2-26 第 1(5) 题就是这种带参数的分类。判断的关键是判别式 \(c^2-16\) 的符号。

这个分类也把第 10 站的阻尼分类和相图联系起来：欠阻尼在相图里是螺旋，临界阻尼是 improper node，过阻尼是 proper node。
