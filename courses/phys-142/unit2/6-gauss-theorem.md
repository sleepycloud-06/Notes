# Gauss's theorem and Gauss's law at a point | Purcell 2.9 · Schey chapter II · from a closed surface to a single point

## Gauss's theorem | Purcell 2.9
Count the people who leave a building. You can stand at the outer doors, or you can keep a balance for every room. Someone who walks from one room to the next leaves the first and enters the second, so the inner doors cancel. Only the outer doors are left.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="160" viewBox="0 0 330 160" role="img" aria-label="Two boxes that share a wall. Through the shared wall the flux out of one is the flux into the other, so only the outer surface is left" font-size="14" fill="var(--ink)"><rect x="60" y="34" width="104" height="92" fill="var(--move2)" fill-opacity="0.12" stroke="var(--move2)" stroke-width="1.6"/><rect x="164" y="34" width="104" height="92" fill="var(--move2)" fill-opacity="0.12" stroke="var(--move2)" stroke-width="1.6"/><path d="M140 68L182.8 68" stroke="var(--plum)" stroke-width="2.4"/><path d="M190 68L181 71.8L181 64.2Z" fill="var(--plum)"/><text x="158" y="57" fill="var(--plum)" text-anchor="end" font-size="13">out of 1</text><text x="170" y="57" fill="var(--plum)" text-anchor="start" font-size="13">into 2</text><path d="M56 80L29.2 80" stroke="var(--move)" stroke-width="2.2"/><path d="M22 80L31 76.2L31 83.8Z" fill="var(--move)"/><path d="M272 80L298.8 80" stroke="var(--move)" stroke-width="2.2"/><path d="M306 80L297 83.8L297 76.2Z" fill="var(--move)"/><path d="M112 30L112 13.2" stroke="var(--move)" stroke-width="2.2"/><path d="M112 6L115.8 15L108.2 15Z" fill="var(--move)"/><path d="M216 30L216 13.2" stroke="var(--move)" stroke-width="2.2"/><path d="M216 6L219.8 15L212.2 15Z" fill="var(--move)"/><path d="M112 130L112 146.8" stroke="var(--move)" stroke-width="2.2"/><path d="M112 154L108.2 145L115.8 145Z" fill="var(--move)"/><path d="M216 130L216 146.8" stroke="var(--move)" stroke-width="2.2"/><path d="M216 154L212.2 145L219.8 145Z" fill="var(--move)"/><text x="112" y="104" fill="var(--muted)" text-anchor="middle" font-size="16">1</text><text x="216" y="104" fill="var(--muted)" text-anchor="middle" font-size="16">2</text></svg>
!cap The flux out of box 1 through the shared wall is the flux into box 2. Inner walls cancel; only the outer surface is left.

Do the same with a volume. Cut it into small boxes. On every shared wall the flux out of one box is the flux into its neighbor, so all the inner walls cancel. Each small box sends out \((\nabla\cdot\mathbf{F})\,\Delta V,\) by the definition of the divergence. So the total of all the sources inside equals the flux through the outer surface.

This is **Gauss's theorem**, also called the divergence theorem. It is mathematics, and it holds for any smooth field. Do not mix it up with Gauss's *law*, which says something about electric charge.

!copy \(\displaystyle\oint_S\mathbf{F}\cdot d\mathbf{A}=\int_V\nabla\cdot\mathbf{F}\,dV,\) with \(S\) the closed surface of \(V\) and normals outward

### Worked example: \(\mathbf{F}=(x,y,z)\) and the cube \(0\le x,y,z\le a\)
**Volume side:** \(\nabla\cdot\mathbf{F}=3,\) so \(3a^3.\)

**Surface side:** on the face \(x=a,\) \(F_x=a\) over an area \(a^2,\) which gives \(a^3.\) The faces \(y=a\) and \(z=a\) give the same. The three faces through the origin give 0. Total \(3a^3.\)

### 讲解: 内部抵消，只剩边界
散度定理说：**整块体积里所有“源”的总量，等于从表面流出去的总量**。这几乎是一句废话：水龙头开了多少，就从边界流出去多少（稳定流动时）。

证明的图像值得记住：把体积切成很多小盒子，相邻两个盒子共用的那面墙，从一边流出就是从另一边流入，加起来抵消；最后只剩最外面的表面。每个小盒子的净流出又正好是散度乘体积。

这个“内部抵消、只剩边界”的论证，第 8 节的斯托克斯定理还会再用一次。

## Gauss's law at a point | Purcell 2.9
Gauss's law speaks about a whole closed surface. But it should also be possible to say what happens right here, at one point. Gauss's theorem makes the step, in three moves.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="212" viewBox="0 0 330 212" role="img" aria-label="A field that grows as x cubed and the charge density that makes it, which grows as x squared" font-size="13" fill="var(--ink)"><path d="M24 146L300 146" stroke="var(--ink)" stroke-width="1.4"/><path d="M160 200L160 14" stroke="var(--ink)" stroke-width="1.4"/><text x="306" y="151" fill="var(--muted)"><tspan font-style="italic">x</tspan></text><path d="M38 142L38 150" stroke="var(--ink)" stroke-width="1.2"/><text x="38" y="164" fill="var(--muted)" text-anchor="middle">−<tspan font-style="italic">a</tspan></text><path d="M282 142L282 150" stroke="var(--ink)" stroke-width="1.2"/><text x="282" y="164" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">a</tspan></text><path d="M38 26L46.1 41.5L54.3 55.9L66.5 75.5L74.6 87.2L82.7 97.9L90.9 107.5L99 116L107.1 123.5L115.3 129.9L123.4 135.2L127.5 137.5L135.6 141.2L143.7 143.9L151.9 145.5L160 146L164.1 145.9L172.2 144.8L180.3 142.7L188.5 139.5L196.6 135.2L204.7 129.9L212.9 123.5L221 116L229.1 107.5L237.3 97.9L245.4 87.2L253.5 75.5L265.7 55.9L273.9 41.5L282 26" fill="none" stroke="var(--kaki)" stroke-width="2.4"/><path d="M38 186L50.2 175.2L62.4 166.5L74.6 159.7L82.7 156.2L90.9 153.3L99 151L107.1 149.3L123.4 147.1L139.7 146.2L176.3 145.9L192.5 145.2L208.8 143.4L221 141L229.1 138.7L237.3 135.8L245.4 132.3L253.5 128L261.7 122.9L269.8 116.8L282 106" fill="none" stroke="var(--move)" stroke-width="2.4"/><text x="168" y="40" fill="var(--kaki)" font-size="14"><tspan font-style="italic">ρ</tspan> = <tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan><tspan dy="-0.21em"> </tspan><tspan font-style="italic">dE</tspan>/<tspan font-style="italic">dx</tspan></text><text x="288" y="110" fill="var(--move)" font-size="14"><tspan font-style="italic">E</tspan></text></svg>
!cap A field along \(x\) that grows as \(x^3.\) The charge density is \(\epsilon_0\) times its slope.

1. **Write both sides as volume integrals.** Gauss's law and Gauss's theorem give \[\begin{aligned}\int_V\nabla\cdot\mathbf{E}\,dV&= \oint_S\mathbf{E}\cdot d\mathbf{A}\\ &= \frac{1}{\epsilon_0}\int_V\rho\,dV\end{aligned}\]
2. **This holds for every volume,** however small and wherever you put it.
3. **So the integrands are equal** at every point. If they differed somewhere, a small volume around that point would give two different integrals.

!copy \(\nabla\cdot\mathbf{E}=\cfrac{\rho}{\epsilon_0}\) at every point

### Worked example: The charge that makes \(\mathbf{E}=E_0\,(x/a)^3\,\hat{\mathbf{x}}\) for \(|x|<a\)
The field has only an \(x\) component, so the divergence is a single derivative: \[\rho=\epsilon_0\frac{dE_x}{dx}=\frac{3\epsilon_0E_0}{a^3}\,x^2\]

The charge is positive on both sides of the middle, although the field points to the left on the left side. What counts is that \(E_x\) rises all the way from left to right.

### 讲解: 从“一个面”到“一个点”
积分形式讲的是一整个曲面：“通过这个闭合曲面的通量等于里面的电荷除以 \(\epsilon_0\)”。微分形式讲的是一个点：“这一点电场的散度等于这一点的电荷密度除以 \(\epsilon_0\)”。两者说的是同一件事，散度定理是把它们连起来的桥。

推导的关键一步：对**任何**体积，两个积分都相等。如果被积函数在某一点不相等，就在那一点周围取一个足够小的体积，积分就不会相等了，矛盾。

微分形式最直接的用途：**已知电场，求电荷分布**，只要求导，不用积分。例子里的场在 \(x=0\) 附近很弱，往外迅速增强，对应的电荷密度 \(\propto x^2\text{。}\)

## Common confusions | why each one is tempting
- **“Gauss's theorem and Gauss's law are the same thing.”** The theorem is mathematics and holds for any smooth field. The law says that charge is the source of \(\mathbf{E}.\) Together they give \(\nabla\cdot\mathbf{E}=\rho/\epsilon_0.\)
- **“\(\nabla\cdot\mathbf{E}=0\) means no field.”** It means no charge *at that point*. The field of a charge somewhere else can still pass through.
- **“For a radial field, \(\rho=\epsilon_0\,dE_r/dr.\)”** This forgets that the area grows. Differentiate \(r^2E_r\) and divide by \(r^2.\)
- **“\(\rho=0\) on both sides, so there is no charge.”** If the normal part of \(\mathbf{E}\) jumps at a surface, the surface carries \(\sigma=\epsilon_0\,\Delta E_\perp.\) The divergence on the two sides does not show it.
- **“The theorem works for a hemisphere.”** Only if you close it with the flat disk. An open surface has no inside.

## [copy] In your notebook | drawings first, then the why
### Gauss's theorem
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="141" viewBox="0 0 330 160" role="img" aria-label="Two boxes that share a wall. Through the shared wall the flux out of one is the flux into the other, so only the outer surface is left" font-size="14" fill="var(--ink)"><rect x="60" y="34" width="104" height="92" fill="var(--move2)" fill-opacity="0.12" stroke="var(--move2)" stroke-width="1.6"/><rect x="164" y="34" width="104" height="92" fill="var(--move2)" fill-opacity="0.12" stroke="var(--move2)" stroke-width="1.6"/><path d="M140 68L182.8 68" stroke="var(--plum)" stroke-width="2.4"/><path d="M190 68L181 71.8L181 64.2Z" fill="var(--plum)"/><text x="158" y="57" fill="var(--plum)" text-anchor="end" font-size="13">out of 1</text><text x="170" y="57" fill="var(--plum)" text-anchor="start" font-size="13">into 2</text><path d="M56 80L29.2 80" stroke="var(--move)" stroke-width="2.2"/><path d="M22 80L31 76.2L31 83.8Z" fill="var(--move)"/><path d="M272 80L298.8 80" stroke="var(--move)" stroke-width="2.2"/><path d="M306 80L297 83.8L297 76.2Z" fill="var(--move)"/><path d="M112 30L112 13.2" stroke="var(--move)" stroke-width="2.2"/><path d="M112 6L115.8 15L108.2 15Z" fill="var(--move)"/><path d="M216 30L216 13.2" stroke="var(--move)" stroke-width="2.2"/><path d="M216 6L219.8 15L212.2 15Z" fill="var(--move)"/><path d="M112 130L112 146.8" stroke="var(--move)" stroke-width="2.2"/><path d="M112 154L108.2 145L115.8 145Z" fill="var(--move)"/><path d="M216 130L216 146.8" stroke="var(--move)" stroke-width="2.2"/><path d="M216 154L212.2 145L219.8 145Z" fill="var(--move)"/><text x="112" y="104" fill="var(--muted)" text-anchor="middle" font-size="16">1</text><text x="216" y="104" fill="var(--muted)" text-anchor="middle" font-size="16">2</text></svg>

rule :: \(\oint_S\mathbf{F}\cdot d\mathbf{A}=\int_V\nabla\cdot\mathbf{F}\,dV\)
why :: inner walls cancel in pairs
needs :: a closed surface, normals outward

### Gauss's law at a point
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="187" viewBox="0 0 330 212" role="img" aria-label="A field that grows as x cubed and the charge density that makes it, which grows as x squared" font-size="13" fill="var(--ink)"><path d="M24 146L300 146" stroke="var(--ink)" stroke-width="1.4"/><path d="M160 200L160 14" stroke="var(--ink)" stroke-width="1.4"/><text x="306" y="151" fill="var(--muted)"><tspan font-style="italic">x</tspan></text><path d="M38 142L38 150" stroke="var(--ink)" stroke-width="1.2"/><text x="38" y="164" fill="var(--muted)" text-anchor="middle">−<tspan font-style="italic">a</tspan></text><path d="M282 142L282 150" stroke="var(--ink)" stroke-width="1.2"/><text x="282" y="164" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">a</tspan></text><path d="M38 26L46.1 41.5L54.3 55.9L66.5 75.5L74.6 87.2L82.7 97.9L90.9 107.5L99 116L107.1 123.5L115.3 129.9L123.4 135.2L127.5 137.5L135.6 141.2L143.7 143.9L151.9 145.5L160 146L164.1 145.9L172.2 144.8L180.3 142.7L188.5 139.5L196.6 135.2L204.7 129.9L212.9 123.5L221 116L229.1 107.5L237.3 97.9L245.4 87.2L253.5 75.5L265.7 55.9L273.9 41.5L282 26" fill="none" stroke="var(--kaki)" stroke-width="2.4"/><path d="M38 186L50.2 175.2L62.4 166.5L74.6 159.7L82.7 156.2L90.9 153.3L99 151L107.1 149.3L123.4 147.1L139.7 146.2L176.3 145.9L192.5 145.2L208.8 143.4L221 141L229.1 138.7L237.3 135.8L245.4 132.3L253.5 128L261.7 122.9L269.8 116.8L282 106" fill="none" stroke="var(--move)" stroke-width="2.4"/><text x="168" y="40" fill="var(--kaki)" font-size="14"><tspan font-style="italic">ρ</tspan> = <tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan><tspan dy="-0.21em"> </tspan><tspan font-style="italic">dE</tspan>/<tspan font-style="italic">dx</tspan></text><text x="288" y="110" fill="var(--move)" font-size="14"><tspan font-style="italic">E</tspan></text></svg>

law :: \(\nabla\cdot\mathbf{E}=\rho/\epsilon_0\)
use :: field known → charge: \(\rho=\epsilon_0\nabla\cdot\mathbf{E}\)
why :: two integrals equal for every volume have equal integrands
surface charge :: where \(E_\perp\) jumps, \(\sigma=\epsilon_0\,\Delta E_\perp\)

## [practice] Check yourself | try first, then open the answer

? Check Gauss's theorem for \(\mathbf{F}=(x^2,\ y^2,\ z^2)\) and the cube \(0\le x,y,z\le a.\) | the cube in this section
: **Volume side:** \(\nabla\cdot\mathbf{F}=2(x+y+z).\) The average of \(x\) over the cube is \(a/2,\) and the same for \(y\) and \(z,\) so the integral is \(2\cdot\cfrac{3a}{2}\cdot a^3=3a^4.\)

**Surface side:** on the face \(x=a\) the flux is \(a^2\cdot a^2=a^4,\) and on \(x=0\) it is 0. With the other two pairs: \(3a^4.\)

? A spherically symmetric field is \(\mathbf{E}=E_0\,(r/R)^2\,\hat{\mathbf{r}}\) for \(r<R\) and \(\mathbf{E}=E_0\,(R/r)^2\,\hat{\mathbf{r}}\) for \(r>R.\) Find \(\rho(r)\) everywhere and the total charge, in two ways. | charge from a radial field
: Inside, use the formula for a radial field: \[\begin{aligned}\rho&= \frac{\epsilon_0}{r^2}\frac{d}{dr}\Big(\frac{E_0r^4}{R^2}\Big)\\ &= \frac{4\epsilon_0E_0\,r}{R^2}\end{aligned}\] Outside, \(r^2E_r=E_0R^2\) is constant, so \(\rho=0.\)

For the total charge, first add up \(\rho{:}\) \[\begin{aligned}Q&= \int_0^R\frac{4\epsilon_0E_0r}{R^2}\,4\pi r^2\,dr\\ &= 4\pi\epsilon_0E_0R^2\end{aligned}\]

Then use Gauss's law on the surface \(r=R{:}\) \(Q=\epsilon_0E_0\cdot4\pi R^2.\) It is the same.

**思路** “已知电场求电荷”就用微分形式，一步求导。总电荷用积分和高斯定律各算一次，互相核对。电荷密度从中心往外线性增大，所以电场比均匀球\(\text{（}\propto r\text{）}\)增长得更快\(\text{（}\propto r^2\text{）}\text{。}\)

? Near a flat charged surface at \(x=0,\) inside a salt solution, the field is \(\mathbf{E}=E_0\,e^{-x/a}\,\hat{\mathbf{x}}\) for \(x>0\) and zero for \(x<0.\) Find the charge density in the solution, the charge per area on the surface, and the total. | charge from a field, with a surface charge
: For \(x>0{:}\) \(\rho=\epsilon_0\cfrac{dE_x}{dx}=-\cfrac{\epsilon_0E_0}{a}\,e^{-x/a}.\) (Here \(\epsilon_0\) stands for the permittivity of the medium; Unit 4 explains the change.)

At \(x=0\) the field jumps from 0 to \(E_0,\) so the surface carries \(\sigma=\epsilon_0E_0.\)

The solution holds \(\displaystyle\int_0^\infty\rho\,dx=-\epsilon_0E_0\) per area. Together with \(\sigma\) the total is **zero**, as it must be, because the field vanishes on both sides far away.

**思路** 这就是电化学里的“双电层”：带电表面吸引反号离子，把自己的电场屏蔽掉，\(a\) 就是德拜长度（教材里没有）。只看 \(\rho\) 会漏掉表面那一层电荷，所以电场跳变的地方一定要单独处理。
