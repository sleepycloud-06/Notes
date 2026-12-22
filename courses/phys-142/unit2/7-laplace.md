# Poisson's and Laplace's equations | Purcell 2.11–2.12 · Schey chapter IV · one equation for the potential

## One equation for the potential | Purcell 2.11–2.12
You now know two things about a static field: it is the slope of a potential, and its divergence is \(\rho/\epsilon_0.\) Put the first into the second, and there is one equation with one unknown.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="176" viewBox="0 0 330 176" role="img" aria-label="The potential along a line. Where there is no charge the graph is straight; where the charge density is positive it bends downward" font-size="14" fill="var(--ink)"><path d="M20 150H314" fill="none" stroke="var(--ink)" stroke-width="1.4"/><rect x="120" y="20" width="86" height="130" fill="var(--kaki)" fill-opacity="0.16"/><path d="M24 118L120 60L125.7 56.8L134.3 53L142.9 50.3L151.5 48.8L157.3 48.4L163 48.6L171.6 49.8L180.2 52.2L188.8 55.7L194.5 58.7L200.3 62.2L310 144.3" fill="none" stroke="var(--move)" stroke-width="2.6"/><text x="163" y="168" fill="var(--kaki)" text-anchor="middle"><tspan font-style="italic">ρ</tspan> &gt; 0</text><text x="76" y="122" fill="var(--muted)" text-anchor="middle" font-size="13"><tspan font-style="italic">ρ</tspan> = 0:</text><text x="76" y="138" fill="var(--muted)" text-anchor="middle" font-size="13">straight</text><text x="268" y="56" fill="var(--muted)" text-anchor="middle" font-size="13"><tspan font-style="italic">ρ</tspan> = 0:</text><text x="268" y="72" fill="var(--muted)" text-anchor="middle" font-size="13">straight</text><text x="163" y="104" fill="var(--kaki)" text-anchor="middle" font-size="14">∇²<tspan font-style="italic">φ</tspan> &lt; 0</text><text x="16" y="24" font-size="15"><tspan font-style="italic">φ</tspan></text></svg>
!cap In one dimension \(\nabla^2\phi\) is the curvature of the graph. Positive charge bends it downward; without charge it is straight.

With \(\mathbf{E}=-\nabla\phi,\) the law \(\nabla\cdot\mathbf{E}=\rho/\epsilon_0\) becomes **Poisson's equation**, \(\nabla^2\phi=-\rho/\epsilon_0.\) Where there is no charge, this is **Laplace's equation**, \(\nabla^2\phi=0.\)

The symbol \(\nabla^2,\) the **Laplacian**, is the divergence of the gradient. In Cartesian coordinates it is simply the sum of the three second derivatives. If \(\phi\) depends on \(r\) only, use the radial formula of [section 5](#s5) with \(F_r=d\phi/dr.\) In a cylinder this gives \(\cfrac1r\cfrac{d}{dr}\Big(r\cfrac{d\phi}{dr}\Big).\)

!copy \(\nabla^2\phi=\cfrac{\partial^2\phi}{\partial x^2}+\cfrac{\partial^2\phi}{\partial y^2}+\cfrac{\partial^2\phi}{\partial z^2}=-\cfrac{\rho}{\epsilon_0}\)

!copy For \(\phi(r){:}\) \(\nabla^2\phi=\cfrac{1}{r^2}\cfrac{d}{dr}\Big(r^2\cfrac{d\phi}{dr}\Big)\)

### Worked example: Two potentials, checked
**Inside the ball,** \(\phi=\cfrac{kQ(3R^2-r^2)}{2R^3}{:}\) \(r^2\phi'=-\cfrac{kQr^3}{R^3},\) so \(\nabla^2\phi=-\cfrac{3kQ}{R^3}=-\cfrac{\rho}{\epsilon_0},\) as it should be.

**\(\phi=V_0\sin(\pi x/a)\,e^{-\pi y/a}{:}\)** the \(x\) part gives \(-(\pi/a)^2\phi\) and the \(y\) part \(+(\pi/a)^2\phi.\) They cancel, so this solves Laplace's equation.

### 讲解: 整个静电学压缩成一个方程
把两条定律合起来：\(\mathbf{E}=-\nabla\phi\) 代进 \(\nabla\cdot\mathbf{E}=\rho/\epsilon_0\text{，}\)就得到**泊松方程**。它把整个静电学压缩成一个关于标量 \(\phi\) 的方程：给出电荷分布 \(\rho\text{，}\)解出 \(\phi\text{，}\)再求梯度就有电场。

没有电荷的区域（导体之间的空间、真空），方程变成**拉普拉斯方程** \(\nabla^2\phi=0\text{。}\)第 3 单元讲导体时，问题就变成“在给定边界上的电势下解拉普拉斯方程”。

例题里的第二个电势是一种典型的解：一个方向上振荡，另一个方向上指数衰减，两个二阶导数一正一负正好抵消。这种“分离变量”的解法以后在数学课里会系统学，这里只要会验证它满足方程。

## No hills and no valleys | Purcell 2.12
Stretch a rubber sheet over a bent wire frame. Between the wires it has no bumps and no hollows. Every point lies at the average height of the points around it. The potential in empty space behaves in the same way.

<svg xmlns="http://www.w3.org/2000/svg" width="320" height="168" viewBox="0 0 320 168" role="img" aria-label="A sphere around a point P with a charge q outside it. The average of the potential over the sphere equals the potential at P" font-size="14" fill="var(--ink)"><circle cx="100" cy="88" r="58" fill="var(--move)" fill-opacity="0.12" stroke="var(--move)" stroke-width="1.8"/><circle cx="100" cy="88" r="3.6" fill="var(--ink)"/><text x="92" y="106" text-anchor="end">P</text><circle cx="272" cy="88" r="12" fill="var(--kaki)"/><text x="272" y="93" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><text x="272" y="118" text-anchor="middle"><tspan font-style="italic">q</tspan></text><path d="M100 88L259 88" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><text x="200" y="82" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan></text><path d="M100 88L59.4 46.6" stroke="var(--ink)" stroke-width="1.2"/><text x="72" y="72" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><text x="162" y="32" fill="var(--move)" font-size="13">near side: <tspan font-style="italic">φ</tspan> higher</text><path d="M160 36L149.9 59" stroke="var(--move)" stroke-width="1"/><text x="8" y="162" fill="var(--move)" font-size="13">far side: <tspan font-style="italic">φ</tspan> lower</text></svg>
!cap The charge \(q\) is outside the sphere. The near side has a higher \(\phi,\) the far side a lower one, and the average is exactly the value at the center.

This is the **averaging property**. Take any sphere that encloses no charge. The average of \(\phi\) over the sphere equals the value at its center.

Now suppose that \(\phi\) had a maximum somewhere in empty space. That value would be higher than everything around it, and so higher than the average. This is impossible, and the same goes for a minimum. A single point with \(E=0\) in empty space is therefore always a saddle. In one dimension the rule is easy to see. Laplace's equation then says that the graph of \(\phi\) is a straight line, and on a straight line every value is the average of its two neighbors.

### The argument: Can electrostatic forces alone hold a charge in stable equilibrium?
No. For a charge \(+Q\) to be stable at a point P, its energy \(Q\phi\) must rise in every direction from P. The potential of the other charges would need a minimum at P, where there is no charge.

But the average of that potential over a small sphere around P equals its value at P. It cannot be higher than that at every point of the sphere. So there is always a direction in which the charge can escape. This is Earnshaw's theorem. For a negative charge, exchange minimum and maximum.

### 讲解: 平均值性质和恩肖定理
拉普拉斯方程的解有一个非常漂亮的性质：**任一点的值等于它周围任一球面上的平均值**。一维的情形最好理解：\(\phi''=0\) 的解是直线，直线上每一点的值都是左右两点的平均。

平均值性质立刻推出：没有电荷的地方，电势**不可能有极大值或极小值**，因为极大值一定比周围的平均值大。回头看第 2 节的四张图：电荷之间零场的那一点都是马鞍点，不是山顶也不是谷底。

这就是**恩肖定理**：只靠静电力，没法把一个电荷稳定地关在某处。要想稳定，那一点的势能必须是极小值，可是电势没有极小值。离子阱之所以要用交变电场，就是这个原因。Purcell 2.25 “Never trapped” 讲的就是这件事。

## Common confusions | why each one is tempting
- **“Positive charge gives positive \(\nabla^2\phi.\)”** Think of the peak of \(\phi\) at a positive charge. The graph bends downward there, so \(\nabla^2\phi\) is negative.
- **“For a function of \(r,\) \(\nabla^2\phi=d^2\phi/dr^2.\)”** The growing area is missing again. Use the radial formula with its factors \(r^2.\)
- **“Laplace's equation means that \(\phi\) is constant.”** It means that the curvatures in the different directions cancel. A saddle is the typical case.
- **“The averaging property holds for every sphere.”** Only if the sphere encloses no charge.

## [copy] In your notebook | drawings first, then the why
### Poisson and Laplace
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="155" viewBox="0 0 330 176" role="img" aria-label="The potential along a line. Where there is no charge the graph is straight; where the charge density is positive it bends downward" font-size="14" fill="var(--ink)"><path d="M20 150H314" fill="none" stroke="var(--ink)" stroke-width="1.4"/><rect x="120" y="20" width="86" height="130" fill="var(--kaki)" fill-opacity="0.16"/><path d="M24 118L120 60L125.7 56.8L134.3 53L142.9 50.3L151.5 48.8L157.3 48.4L163 48.6L171.6 49.8L180.2 52.2L188.8 55.7L194.5 58.7L200.3 62.2L310 144.3" fill="none" stroke="var(--move)" stroke-width="2.6"/><text x="163" y="168" fill="var(--kaki)" text-anchor="middle"><tspan font-style="italic">ρ</tspan> &gt; 0</text><text x="76" y="122" fill="var(--muted)" text-anchor="middle" font-size="13"><tspan font-style="italic">ρ</tspan> = 0:</text><text x="76" y="138" fill="var(--muted)" text-anchor="middle" font-size="13">straight</text><text x="268" y="56" fill="var(--muted)" text-anchor="middle" font-size="13"><tspan font-style="italic">ρ</tspan> = 0:</text><text x="268" y="72" fill="var(--muted)" text-anchor="middle" font-size="13">straight</text><text x="163" y="104" fill="var(--kaki)" text-anchor="middle" font-size="14">∇²<tspan font-style="italic">φ</tspan> &lt; 0</text><text x="16" y="24" font-size="15"><tspan font-style="italic">φ</tspan></text></svg>

Poisson :: \(\nabla^2\phi=-\rho/\epsilon_0\)
Laplace :: \(\nabla^2\phi=0\) where \(\rho=0\)
radial :: \(\cfrac{1}{r^2}\cfrac{d}{dr}\Big(r^2\cfrac{d\phi}{dr}\Big)\)
comes from :: \(\mathbf{E}=-\nabla\phi\) and \(\nabla\cdot\mathbf{E}=\rho/\epsilon_0\)

### Averages
<svg xmlns="http://www.w3.org/2000/svg" width="282" height="148" viewBox="0 0 320 168" role="img" aria-label="A sphere around a point P with a charge q outside it. The average of the potential over the sphere equals the potential at P" font-size="14" fill="var(--ink)"><circle cx="100" cy="88" r="58" fill="var(--move)" fill-opacity="0.12" stroke="var(--move)" stroke-width="1.8"/><circle cx="100" cy="88" r="3.6" fill="var(--ink)"/><text x="92" y="106" text-anchor="end">P</text><circle cx="272" cy="88" r="12" fill="var(--kaki)"/><text x="272" y="93" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text><text x="272" y="118" text-anchor="middle"><tspan font-style="italic">q</tspan></text><path d="M100 88L259 88" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><text x="200" y="82" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan></text><path d="M100 88L59.4 46.6" stroke="var(--ink)" stroke-width="1.2"/><text x="72" y="72" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><text x="162" y="32" fill="var(--move)" font-size="13">near side: <tspan font-style="italic">φ</tspan> higher</text><path d="M160 36L149.9 59" stroke="var(--move)" stroke-width="1"/><text x="8" y="162" fill="var(--move)" font-size="13">far side: <tspan font-style="italic">φ</tspan> lower</text></svg>

rule :: no charge inside: average of \(\phi\) over a sphere = value at its center
so :: no maximum or minimum in empty space, only saddles
Earnshaw :: no stable equilibrium with electrostatic forces alone

## [practice] Check yourself | try first, then open the answer

? For each potential, find \(\mathbf{E}\) and the charge density \(\rho\) that produces it: (a) \(\phi=Axyz;\) (b) \(\phi=A(x^2+y^2+z^2).\) | from the potential to the charge
: (a) \(\mathbf{E}=-\nabla\phi=-A\,(yz,\ xz,\ xy).\) Differentiate \(\phi\) twice with respect to \(x,\) and you get 0. The same holds for \(y\) and \(z.\) So \(\nabla^2\phi=0,\) and there is no charge.

(b) \(\mathbf{E}=-2A\,(x,\ y,\ z)=-2A\,\mathbf{r}.\) Each second derivative is \(2A,\) so \(\nabla^2\phi=6A\) and \(\rho=-6\epsilon_0A,\) the same everywhere.

Check (b) with Gauss's law. The flux through a sphere of radius \(r\) is \(-2Ar\cdot4\pi r^2,\) so it encloses the charge \(-8\pi\epsilon_0Ar^3.\) This is \(-6\epsilon_0A\) times the volume \(\frac43\pi r^3.\)

**思路** 两条路求 \(\rho\text{：}\)先求 \(\mathbf{E}\) 再求散度，或者直接算拉普拉斯 \(\nabla^2\phi\text{。}\)(b) 的电场 \(\propto\mathbf{r}\text{，}\)和均匀带电球内部一样，所以电荷密度是均匀的。(a) 是一个没有电荷的区域里的合法电势，八个卦限里有正有负，形状像三维的马鞍。

? In an electrically neutral cloud around a point charge \(q\) the potential is \(\phi=\cfrac{kq}{r}\,e^{-r/a}.\) Find \(\rho(r)\) for \(r>0\) and the total charge of the cloud. | Poisson's equation, with the radial formula
: First \(r^2\phi'=-kq\Big(1+\cfrac ra\Big)e^{-r/a}.\) Its derivative is \(\cfrac{kq\,r}{a^2}\,e^{-r/a}.\) So \[\nabla^2\phi=\frac{kq}{a^2r}\,e^{-r/a}\] and \[\begin{aligned}\rho&= -\epsilon_0\nabla^2\phi\\ &= -\frac{q}{4\pi a^2r}\,e^{-r/a}\end{aligned}\]

Total: \[\begin{aligned}&\int_0^\infty\rho\,4\pi r^2\,dr\\ &\quad=-\frac{q}{a^2}\int_0^\infty r\,e^{-r/a}\,dr\\ &\quad=-q\end{aligned}\] The cloud exactly cancels the point charge, which is why \(\phi\) falls faster than \(1/r.\)

**思路** 先算 \(r^2\phi'\text{，}\)再求一次导，最后除以 \(r^2\text{，}\)一步一步来就不会错。这叫“屏蔽电势”，溶液里离子周围、等离子体里都是这种形状（教材里没有）。

? A ball of radius \(R\) has uniform charge density \(\rho.\) Without using Gauss's law, solve \(\nabla^2\phi=-\rho/\epsilon_0\) inside and \(\nabla^2\phi=0\) outside, using only: \(\phi\) finite at \(r=0,\) \(\phi\to0\) as \(r\to\infty,\) and \(\phi\) and \(d\phi/dr\) continuous at \(r=R.\) | Poisson's equation with boundary conditions · harder
: **Inside,** \(\cfrac{1}{r^2}(r^2\phi')'=-\cfrac{\rho}{\epsilon_0}.\) Integrate once: \[r^2\phi'=-\frac{\rho r^3}{3\epsilon_0}+C_1\] A term \(C_1/r^2\) in \(\phi'\) would blow up at the center, so \(C_1=0.\) Integrate again: \(\phi=-\cfrac{\rho r^2}{6\epsilon_0}+C_2.\)

**Outside,** \((r^2\phi')'=0.\) So \(r^2\phi'\) is a constant, say \(-A,\) and \(\phi=\cfrac Ar+B.\) Far away \(\phi\to0,\) so \(B=0.\)

**The slopes match at \(r=R{:}\)** \(-\cfrac{\rho R}{3\epsilon_0}=-\cfrac{A}{R^2},\) so \(A=\cfrac{\rho R^3}{3\epsilon_0}=kQ.\)

**The values match at \(r=R{:}\)** \(-\cfrac{\rho R^2}{6\epsilon_0}+C_2=\cfrac{\rho R^2}{3\epsilon_0},\) so \(C_2=\cfrac{\rho R^2}{2\epsilon_0}\) and \[\begin{aligned}\phi_{\rm in}&= \frac{\rho}{6\epsilon_0}\big(3R^2-r^2\big)\\ &= \frac{kQ(3R^2-r^2)}{2R^3}\end{aligned}\] This is the potential of [section 1](#s1) again.

**思路** 这是“解微分方程 + 边界条件”的标准流程，第 3 单元会反复用。四个条件定四个常数：中心有限、无穷远为零、表面处 \(\phi\) 连续、\(\phi'\) 连续。\(\phi'\) 为什么连续？因为 \(-\phi'\) 就是 \(E_r\text{，}\)表面上没有面电荷，\(E\) 不会跳变（见第 1 单元第 7 节）。

? A point charge \(q\) is a distance \(d\) from the center of a sphere of radius \(R<d.\) (a) Show that the average of its potential over the surface of the sphere equals \(kq/d,\) its value at the center. (b) Use this to explain why a charge cannot rest in stable equilibrium in an electrostatic field. | the averaging property · harder
: (a) Put \(q\) on the \(z\) axis at \(z=d.\) The band of the sphere at angle \(\theta\) is a fraction \(\frac12\sin\theta\,d\theta\) of its area, and all of it is at the distance \(s=\sqrt{R^2+d^2-2Rd\cos\theta}\) from \(q.\) So the average is \[\langle\phi\rangle=\int_0^\pi\frac{kq}{s}\cdot\frac12\sin\theta\,d\theta\]

Use \(s\) as the variable. From \(s^2=R^2+d^2-2Rd\cos\theta\) comes \(s\,ds=Rd\sin\theta\,d\theta,\) and \(s\) runs from \(d-R\) to \(d+R{:}\) \[\begin{aligned}\langle\phi\rangle&= \frac{kq}{2Rd}\int_{d-R}^{d+R}ds\\ &= \frac{kq}{2Rd}\cdot2R\\ &= \frac{kq}{d}\end{aligned}\]

By superposition the same is true for any charges outside the sphere.

(b) For a charge \(Q>0\) to rest in stable equilibrium at P, the potential of all the other charges must be lower at P than at every nearby point. But its average over a small sphere around P equals its value at P, so it cannot be lower than at every point of the sphere. For \(Q<0\) exchange “lower” and “higher”.

**思路** 关键是换元：被积的 \(\sin\theta\,d\theta/s\) 正好变成 \(ds/(Rd)\text{，}\)积分只剩下 \(s\) 的变化范围。下限写成 \(d-R\) 用到了 \(d>R\text{。}\)如果电荷在球里面\(\text{（}R>d\text{）}\text{，}\)下限变成 \(R-d\text{，}\)同样的积分给出 \(kq/R\text{，}\)也就是“壳内电势处处相同”的结论，可以自己验证。(b) 就是 Purcell 2.25 的论证。
