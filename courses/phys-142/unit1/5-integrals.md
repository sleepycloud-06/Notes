# Continuous charge distributions | Purcell 1.8 · the rod, the ring and the disk

## The recipe | Purcell 1.8
A charged rod is just a great many point charges in a row. Superposition still holds, and the sum becomes an integral. One thing makes it harder than an ordinary integral: you are adding arrows, and arrows can cancel.

!copy \(\mathbf{E}=\displaystyle\int\frac{k\,dq}{r^2}\,\hat{\mathbf{r}},\) with \(r\) and \(\hat{\mathbf{r}}\) from the piece \(dq\) to the field point

1. **Choose \(dq{:}\)** \(\lambda\,dx,\) \(\sigma\,dA\) or \(\rho\,dV,\) in coordinates that fit the shape.
2. **Write the distance** from \(dq\) to the field point, and the components of \(\hat{\mathbf{r}}.\)
3. **Use symmetry** to see which components cancel.
4. **Integrate only the component that survives.**
5. **Check the limits:** far away, and very large.

Two integrals come up so often that it pays to have them ready: \[\int\frac{dx}{(x^2+b^2)^{3/2}}=\frac{x}{b^2\sqrt{x^2+b^2}}\] \[\int\frac{x\,dx}{(x^2+b^2)^{3/2}}=-\frac{1}{\sqrt{x^2+b^2}}\]

### 讲解: 不能直接把大小加起来
连续分布的电荷就是“无穷多个点电荷”。把物体切成很多小块，每一块当成点电荷，用点电荷公式写出它的 \(d\mathbf{E}\text{，}\)再把所有 \(d\mathbf{E}\) 加起来，也就是积分。

最容易出错的是第 3 步。\(d\mathbf{E}\) 是向量，不能直接把大小加起来，必须**按分量积分**。好消息是，对称的形状里，大部分分量会成对抵消，最后只剩一个方向要积分。

两个积分公式值得记住（或者会用 \(x=b\tan\theta\) 代换推出来），线段、圆环、圆盘全靠它们。

## A finite rod, on its perpendicular bisector | Purcell 1.8 and 1.12
The rod shows all five steps at work. The field point sits beside its middle, at the distance \(y.\)

<svg xmlns="http://www.w3.org/2000/svg" width="340" height="206" viewBox="0 0 340 206" role="img" aria-label="A uniformly charged rod on the x axis from minus a to a. Two pieces at plus and minus x give fields at P whose x components cancel, so the total points straight up" font-size="14" fill="var(--ink)"><rect x="40" y="153" width="260" height="10" fill="var(--kaki)" rx="5" fill-opacity="0.35" stroke="var(--kaki)" stroke-width="1.3"/><path d="M170 158L170 16" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><rect x="79" y="153" width="14" height="10" fill="var(--kaki)"/><path d="M86 152L170 52" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><path d="M170 52L193.4 22.5" stroke="var(--move)" stroke-width="1.8"/><path d="M197.3 17.5L195 25.9L189.7 21.7Z" fill="var(--move)"/><rect x="247" y="153" width="14" height="10" fill="var(--kaki)"/><path d="M254 152L170 52" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><path d="M170 52L146.6 22.5" stroke="var(--move)" stroke-width="1.8"/><path d="M142.7 17.5L150.3 21.7L145 25.9Z" fill="var(--move)"/><path d="M170 52L170 12.8" stroke="var(--move)" stroke-width="3"/><path d="M170 4L174.6 15L165.4 15Z" fill="var(--move)"/><circle cx="170" cy="52" r="3.6" fill="var(--ink)"/><text x="182" y="62">P</text><text x="180" y="14" fill="var(--move)" font-size="15"><tspan font-weight="700">E</tspan></text><text x="134" y="22" fill="var(--move)" text-anchor="end" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan><tspan font-weight="700">E</tspan></text><text x="206" y="22" fill="var(--move)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan><tspan font-weight="700">E</tspan></text><text x="178" y="112" fill="var(--muted)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">y</tspan></text><text x="86" y="182" text-anchor="middle">−<tspan font-style="italic">x</tspan></text><text x="254" y="182" text-anchor="middle"><tspan font-style="italic">x</tspan></text><text x="40" y="182" fill="var(--muted)" text-anchor="middle">−<tspan font-style="italic">a</tspan></text><text x="300" y="182" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">a</tspan></text><text x="170" y="200" fill="var(--kaki)" text-anchor="middle" font-size="13">charge per length <tspan font-style="italic">λ</tspan></text></svg>
!cap Pieces at \(x\) and \(-x\) pair up: their \(x\) components cancel, so only \(E_y\) survives.

Pair the piece at \(x\) with the piece at \(-x.\) Their sideways parts cancel, and only the part pointing away from the rod is left. One piece gives \[dE_y=\frac{k\lambda\,dx}{x^2+y^2}\cdot\frac{y}{\sqrt{x^2+y^2}}\] The second factor is the cosine that picks out this part. Integrating from \(-a\) to \(a,\) with the first formula above: \[E=\frac{2k\lambda a}{y\sqrt{y^2+a^2}}\]

Now test it. Make the rod very long, \(a\to\infty,\) and \(E\to2k\lambda/y=\lambda/2\pi\epsilon_0y.\) This is the **infinite line**, whose field falls only as \(1/y.\) Go far away instead, \(y\gg a,\) and \(E\to2k\lambda a/y^2=kQ/y^2\) with \(Q=2\lambda a{:}\) a point charge. Both limits are as they should be.

### 讲解: 五步走一遍
这道题把五步都走了一遍。关键在于图里那一对“镜像”小块：位置 \(x\) 和 \(-x\) 的两块电荷到 P 点距离相同，它们的场一个偏左、一个偏右，水平分量正好抵消。所以整根杆的场一定竖直向上，只要积 \(E_y\text{。}\)

\(E_y\) 的那个因子 \(y/\sqrt{x^2+y^2}\) 是 \(d\mathbf{E}\) 和竖直方向夹角的余弦，也就是 \(\hat{\mathbf{r}}\) 的 \(y\) 分量。

两个极限都对，说明结果可信。尤其是 \(a\to\infty\) 得到的无限长直线电场 \(\lambda/(2\pi\epsilon_0y)\text{，}\)第 7 节会用高斯定律一行算出来，可以对照。

## A ring, on its axis | Purcell 1.8
The ring looks harder than the rod, but it is easier, because every piece of it is equally far from a point on the axis.

<svg xmlns="http://www.w3.org/2000/svg" width="340" height="184" viewBox="0 0 340 184" role="img" aria-label="A charged ring seen from the side, with its axis to the right. Pieces at the top and the bottom are equally far from P; their sideways fields cancel and the parts along the axis add" font-size="14" fill="var(--ink)"><ellipse cx="70" cy="92" rx="18" ry="66" fill="none" stroke="var(--kaki)" stroke-width="3.2"/><path d="M70 92L330 92" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><circle cx="70" cy="26" r="5.5" fill="var(--kaki)"/><path d="M70 26L220 92" stroke="var(--muted)" stroke-width="1.2"/><path d="M220 92L263.6 111.2" stroke="var(--move)" stroke-width="1.8"/><path d="M269.4 113.7L260.8 113.6L263.5 107.5Z" fill="var(--move)"/><circle cx="70" cy="158" r="5.5" fill="var(--kaki)"/><path d="M70 158L220 92" stroke="var(--muted)" stroke-width="1.2"/><path d="M220 92L263.6 72.8" stroke="var(--move)" stroke-width="1.8"/><path d="M269.4 70.3L263.5 76.5L260.8 70.4Z" fill="var(--move)"/><path d="M220 92L309.2 92" stroke="var(--move)" stroke-width="3"/><path d="M318 92L307 96.6L307 87.4Z" fill="var(--move)"/><circle cx="220" cy="92" r="3.6" fill="var(--ink)"/><path d="M70 92L70 26" stroke="var(--muted)" stroke-width="1.1"/><text x="60" y="60" fill="var(--muted)" text-anchor="end" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><text x="140" y="108" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">z</tspan></text><text x="160" y="48" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">√(<tspan font-style="italic">z</tspan>² + <tspan font-style="italic">R</tspan>²)</text><text x="212" y="116" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">P</text><text x="306" y="82" fill="var(--move)" text-anchor="middle" font-size="15"><tspan font-weight="700">E</tspan></text><text x="276" y="58" fill="var(--move)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan><tspan font-weight="700">E</tspan></text><text x="70" y="180" fill="var(--kaki)" text-anchor="middle" font-size="13">total charge <tspan font-style="italic">Q</tspan></text></svg>
!cap Every piece of the ring is the same distance from P and makes the same angle with the axis.

Nothing varies from piece to piece, so there is nothing to integrate. Each piece adds the same axial part, \(\cfrac{k\,dq}{z^2+R^2}\cdot\cfrac{z}{\sqrt{z^2+R^2}},\) and \(\int dq=Q\) finishes the job. The sideways parts cancel between opposite pieces.

Look at the result in the box below. At the center the field is zero, because opposite pieces cancel completely. Far away it is \(kQ/z^2.\) So there must be a peak in between. Setting the derivative to zero puts it at \(z=R/\sqrt2,\) where \(E\approx0.385\,kQ/R^2.\)

!copy Ring on its axis: \(E_z=\cfrac{kQz}{(z^2+R^2)^{3/2}}\)

### 讲解: 最重要的一块“积木”
圆环在轴上的场是最重要的“积木”之一，务必会推。它比线段还简单：圆环上每一小块到 P 的距离都一样，和轴的夹角也一样，所以根本不用写积分变量，轴向分量直接相加就是 \(Q\) 乘同一个因子。

垂直于轴的分量为什么抵消？圆环上正对面的两块（图上一上一下）给的场，侧向分量方向相反、大小相同。

这个场先增大后减小：在中心为零（四面八方的拉力抵消），离得很远又按 \(1/z^2\) 减小，中间必有最大值。求最大值就是对 \(z\) 求导令其为零，Purcell 的 Exercise 1.48 就是这个。

## A disk, built from rings | Purcell 1.8 and 1.13
You do not have to start from points every time. A disk is a set of rings, and the ring you already know.

<svg xmlns="http://www.w3.org/2000/svg" width="340" height="244" viewBox="0 0 340 244" role="img" aria-label="Field on the axis against z over R for a point charge, a disk and a ring with the same charge. The ring starts at zero and peaks at 0.71 R; the disk starts at 2; beyond about 3 R all three agree" font-size="13" fill="var(--ink)"><path d="M40 160.9L326 160.9" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="165.2" fill="var(--muted)" text-anchor="end" font-size="12.5">0.5</text><path d="M40 121.8L326 121.8" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="126.1" fill="var(--muted)" text-anchor="end" font-size="12.5">1</text><path d="M40 82.7L326 82.7" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="87" fill="var(--muted)" text-anchor="end" font-size="12.5">1.5</text><path d="M40 43.6L326 43.6" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="47.9" fill="var(--muted)" text-anchor="end" font-size="12.5">2</text><path d="M40 200L40 204" stroke="var(--ink)" stroke-width="1.2"/><text x="40" y="218" fill="var(--muted)" text-anchor="middle" font-size="12.5">0</text><path d="M111.5 200L111.5 204" stroke="var(--ink)" stroke-width="1.2"/><text x="111.5" y="218" fill="var(--muted)" text-anchor="middle" font-size="12.5">1</text><path d="M183 200L183 204" stroke="var(--ink)" stroke-width="1.2"/><text x="183" y="218" fill="var(--muted)" text-anchor="middle" font-size="12.5">2</text><path d="M254.5 200L254.5 204" stroke="var(--ink)" stroke-width="1.2"/><text x="254.5" y="218" fill="var(--muted)" text-anchor="middle" font-size="12.5">3</text><path d="M326 200L326 204" stroke="var(--ink)" stroke-width="1.2"/><text x="326" y="218" fill="var(--muted)" text-anchor="middle" font-size="12.5">4</text><path d="M40 28V200H326" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="326" y="234" fill="var(--muted)" text-anchor="end" font-size="12.5"><tspan font-style="italic">z</tspan> / <tspan font-style="italic">R</tspan></text><text x="10" y="16" fill="var(--muted)" font-size="12.5"><tspan font-style="italic">E</tspan> in <tspan font-style="italic">kQ</tspan>/<tspan font-style="italic">R</tspan>²</text><path d="M88.2 28L92.7 55.9L97.1 77.5L100.1 89.3L103.1 99.5L109 116.1L112 122.9L116.4 131.6L119.4 136.6L123.9 143.2L128.3 148.8L132.8 153.6L138.7 159L144.7 163.5L150.6 167.3L156.6 170.6L162.5 173.4L169.9 176.3L177.4 178.8L186.3 181.3L205.6 185.4L227.9 188.7L254.7 191.3L287.4 193.5L326 195.1" fill="none" stroke="var(--muted)" stroke-width="1.7" stroke-dasharray="5 4"/><path d="M40 43.6L52.5 70.6L63.2 92L74 110.7L82.9 124.1L88.3 131.1L93.6 137.5L99 143.1L104.4 148.2L109.7 152.8L116.9 158.1L122.2 161.6L129.4 165.7L136.5 169.3L143.7 172.4L159.8 177.9L177.6 182.4L199.1 186.3L224.1 189.4L252.7 191.9L286.7 193.8L326 195.3" fill="none" stroke="var(--move2)" stroke-width="2.2"/><path d="M40 200L48.9 190.5L54.3 185.3L59.7 180.7L65 177L70.4 174.1L77.5 171.5L82.9 170.4L90 169.9L97.2 170.2L106.1 171.4L145.5 179.6L161.6 182.7L181.2 185.8L202.7 188.4L227.7 190.7L256.3 192.7L288.5 194.3L326 195.5" fill="none" stroke="var(--move)" stroke-width="2.6"/><path d="M90.6 200L90.6 169.9" stroke="var(--move)" stroke-width="1.1" stroke-dasharray="3 3"/><circle cx="90.6" cy="169.9" r="3.6" fill="var(--move)"/><text x="110.1" y="98.4" fill="var(--muted)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">point charge</text><text x="48.6" y="128.1" fill="var(--move2)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">disk</text><text x="84.3" y="160.9" fill="var(--move)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">ring</text><text x="95.1" y="192.2" fill="var(--move)" font-size="12.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">0.71</text></svg>
!cap The same total charge \(Q\) as a point, a disk and a ring of radius \(R{:}\) the field on the axis.

A ring of radius \(s\) and width \(ds\) carries \(dq=\sigma\,2\pi s\,ds.\) Put it into the ring formula and add up, using \(2\pi k=1/(2\epsilon_0){:}\) \[\begin{aligned}E_z&= 2\pi k\sigma z\int_0^R\frac{s\,ds}{(z^2+s^2)^{3/2}}\\ &= \frac{\sigma}{2\epsilon_0}\Big(1-\frac{z}{\sqrt{z^2+R^2}}\Big)\end{aligned}\]

Close to the disk, \(z\ll R,\) the fraction disappears and \(E\to\sigma/2\epsilon_0.\) This is the field of an **infinite sheet**, and it does not depend on the distance at all. Far away, \(z\gg R,\) the bracket is about \(R^2/2z^2,\) and the field becomes \(kQ/z^2\) once more.

!copy Disk on its axis: \(E_z=\cfrac{\sigma}{2\epsilon_0}\Big(1-\cfrac{z}{\sqrt{z^2+R^2}}\Big).\) Infinite sheet: \(E=\cfrac{\sigma}{2\epsilon_0}\)

### Worked example: How close must you be for a disk to look infinite?
Take a disk of radius 10 cm and ask what fraction of \(\sigma/2\epsilon_0\) is left at the distance \(z.\) The bracket gives it: \(1-z/\sqrt{z^2+R^2}.\)

At 1.0 mm the fraction is 0.99, at 1.0 cm it is 0.90, and at 10 cm only 0.29. So “infinite” means that you are much closer to the sheet than to its edge.

### 讲解: 用会的形状搭新的形状
这一步体现了连续分布最常用的思路：**用已经会的形状去搭新的形状**。圆盘是一圈圈圆环，所以直接拿圆环的结果当 \(dE\text{，}\)只剩一个 \(s\) 的积分。以后球体是一层层球壳，圆柱是一根根直线，道理一样。

近处的极限非常重要：**无限大均匀带电平面的电场是 \(\sigma/(2\epsilon_0)\text{，}\)和距离无关**。直觉上：离平面越远，每一小块的场越弱，但“看起来对你有贡献的那片面积”也越大，两者正好抵消。第 7 节会用高斯定律再得到一次。

对比图里的三条曲线：

- 圆环在 \(z=0\) 为零，在 \(z=R/\sqrt2\approx0.71R\) 最大；
- 圆盘在 \(z\to0\) 时趋于 \(2kQ/R^2\text{，}\)这正是 \(\sigma/(2\epsilon_0)\) 换成 \(Q\) 的写法；
- \(z\) 大于约 \(3R\) 以后，三条曲线几乎重合：离得远，形状就不重要了。

## Common confusions | why each one is tempting
- **“Integrate the size of \(d\mathbf{E}.\)”** The small arrows point in different directions, and part of them cancels. Integrate one component.
- **“A ring has a strong field at its center, because the charge is all around.”** For the same reason the field there is zero: every piece has an opposite one that cancels it.
- **“The formula on the axis is good enough nearby.”** It was built on the fact that all pieces are equally far away. Off the axis they are not.
- **“The field of an infinite sheet must get weaker with distance.”** Each piece does get weaker as you step back. But more of the sheet then pushes you nearly straight away, and the two effects cancel exactly.

## [copy] In your notebook | drawings first, then the why
### Recipe
1. Choose \(dq.\)
2. Write the distance and the components of \(\hat{\mathbf{r}}.\)
3. Symmetry: what cancels?
4. Integrate what survives.
5. Check far away and very large.

why :: \(d\mathbf{E}\) is a vector, so you add components, never sizes

### Rod
<svg xmlns="http://www.w3.org/2000/svg" width="299" height="181" viewBox="0 0 340 206" role="img" aria-label="A uniformly charged rod on the x axis from minus a to a. Two pieces at plus and minus x give fields at P whose x components cancel, so the total points straight up" font-size="14" fill="var(--ink)"><rect x="40" y="153" width="260" height="10" fill="var(--kaki)" rx="5" fill-opacity="0.35" stroke="var(--kaki)" stroke-width="1.3"/><path d="M170 158L170 16" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><rect x="79" y="153" width="14" height="10" fill="var(--kaki)"/><path d="M86 152L170 52" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><path d="M170 52L193.4 22.5" stroke="var(--move)" stroke-width="1.8"/><path d="M197.3 17.5L195 25.9L189.7 21.7Z" fill="var(--move)"/><rect x="247" y="153" width="14" height="10" fill="var(--kaki)"/><path d="M254 152L170 52" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><path d="M170 52L146.6 22.5" stroke="var(--move)" stroke-width="1.8"/><path d="M142.7 17.5L150.3 21.7L145 25.9Z" fill="var(--move)"/><path d="M170 52L170 12.8" stroke="var(--move)" stroke-width="3"/><path d="M170 4L174.6 15L165.4 15Z" fill="var(--move)"/><circle cx="170" cy="52" r="3.6" fill="var(--ink)"/><text x="182" y="62">P</text><text x="180" y="14" fill="var(--move)" font-size="15"><tspan font-weight="700">E</tspan></text><text x="134" y="22" fill="var(--move)" text-anchor="end" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan><tspan font-weight="700">E</tspan></text><text x="206" y="22" fill="var(--move)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan><tspan font-weight="700">E</tspan></text><text x="178" y="112" fill="var(--muted)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">y</tspan></text><text x="86" y="182" text-anchor="middle">−<tspan font-style="italic">x</tspan></text><text x="254" y="182" text-anchor="middle"><tspan font-style="italic">x</tspan></text><text x="40" y="182" fill="var(--muted)" text-anchor="middle">−<tspan font-style="italic">a</tspan></text><text x="300" y="182" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">a</tspan></text><text x="170" y="200" fill="var(--kaki)" text-anchor="middle" font-size="13">charge per length <tspan font-style="italic">λ</tspan></text></svg>

survives :: \(E_y;\) the \(x\) parts cancel in pairs
result :: \(E=\cfrac{2k\lambda a}{y\sqrt{y^2+a^2}}\)
long :: \(2k\lambda/y\)
far :: \(kQ/y^2\)

### Ring
<svg xmlns="http://www.w3.org/2000/svg" width="299" height="162" viewBox="0 0 340 184" role="img" aria-label="A charged ring seen from the side, with its axis to the right. Pieces at the top and the bottom are equally far from P; their sideways fields cancel and the parts along the axis add" font-size="14" fill="var(--ink)"><ellipse cx="70" cy="92" rx="18" ry="66" fill="none" stroke="var(--kaki)" stroke-width="3.2"/><path d="M70 92L330 92" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><circle cx="70" cy="26" r="5.5" fill="var(--kaki)"/><path d="M70 26L220 92" stroke="var(--muted)" stroke-width="1.2"/><path d="M220 92L263.6 111.2" stroke="var(--move)" stroke-width="1.8"/><path d="M269.4 113.7L260.8 113.6L263.5 107.5Z" fill="var(--move)"/><circle cx="70" cy="158" r="5.5" fill="var(--kaki)"/><path d="M70 158L220 92" stroke="var(--muted)" stroke-width="1.2"/><path d="M220 92L263.6 72.8" stroke="var(--move)" stroke-width="1.8"/><path d="M269.4 70.3L263.5 76.5L260.8 70.4Z" fill="var(--move)"/><path d="M220 92L309.2 92" stroke="var(--move)" stroke-width="3"/><path d="M318 92L307 96.6L307 87.4Z" fill="var(--move)"/><circle cx="220" cy="92" r="3.6" fill="var(--ink)"/><path d="M70 92L70 26" stroke="var(--muted)" stroke-width="1.1"/><text x="60" y="60" fill="var(--muted)" text-anchor="end" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><text x="140" y="108" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">z</tspan></text><text x="160" y="48" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">√(<tspan font-style="italic">z</tspan>² + <tspan font-style="italic">R</tspan>²)</text><text x="212" y="116" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">P</text><text x="306" y="82" fill="var(--move)" text-anchor="middle" font-size="15"><tspan font-weight="700">E</tspan></text><text x="276" y="58" fill="var(--move)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan><tspan font-weight="700">E</tspan></text><text x="70" y="180" fill="var(--kaki)" text-anchor="middle" font-size="13">total charge <tspan font-style="italic">Q</tspan></text></svg>

result :: \(E_z=\cfrac{kQz}{(z^2+R^2)^{3/2}}\)
center :: 0
largest :: at \(z=R/\sqrt2\)
why :: all pieces equally far and at the same angle

### Disk
<svg xmlns="http://www.w3.org/2000/svg" width="299" height="215" viewBox="0 0 340 244" role="img" aria-label="Field on the axis against z over R for a point charge, a disk and a ring with the same charge. The ring starts at zero and peaks at 0.71 R; the disk starts at 2; beyond about 3 R all three agree" font-size="13" fill="var(--ink)"><path d="M40 160.9L326 160.9" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="165.2" fill="var(--muted)" text-anchor="end" font-size="12.5">0.5</text><path d="M40 121.8L326 121.8" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="126.1" fill="var(--muted)" text-anchor="end" font-size="12.5">1</text><path d="M40 82.7L326 82.7" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="87" fill="var(--muted)" text-anchor="end" font-size="12.5">1.5</text><path d="M40 43.6L326 43.6" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="47.9" fill="var(--muted)" text-anchor="end" font-size="12.5">2</text><path d="M40 200L40 204" stroke="var(--ink)" stroke-width="1.2"/><text x="40" y="218" fill="var(--muted)" text-anchor="middle" font-size="12.5">0</text><path d="M111.5 200L111.5 204" stroke="var(--ink)" stroke-width="1.2"/><text x="111.5" y="218" fill="var(--muted)" text-anchor="middle" font-size="12.5">1</text><path d="M183 200L183 204" stroke="var(--ink)" stroke-width="1.2"/><text x="183" y="218" fill="var(--muted)" text-anchor="middle" font-size="12.5">2</text><path d="M254.5 200L254.5 204" stroke="var(--ink)" stroke-width="1.2"/><text x="254.5" y="218" fill="var(--muted)" text-anchor="middle" font-size="12.5">3</text><path d="M326 200L326 204" stroke="var(--ink)" stroke-width="1.2"/><text x="326" y="218" fill="var(--muted)" text-anchor="middle" font-size="12.5">4</text><path d="M40 28V200H326" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="326" y="234" fill="var(--muted)" text-anchor="end" font-size="12.5"><tspan font-style="italic">z</tspan> / <tspan font-style="italic">R</tspan></text><text x="10" y="16" fill="var(--muted)" font-size="12.5"><tspan font-style="italic">E</tspan> in <tspan font-style="italic">kQ</tspan>/<tspan font-style="italic">R</tspan>²</text><path d="M88.2 28L92.7 55.9L97.1 77.5L100.1 89.3L103.1 99.5L109 116.1L112 122.9L116.4 131.6L119.4 136.6L123.9 143.2L128.3 148.8L132.8 153.6L138.7 159L144.7 163.5L150.6 167.3L156.6 170.6L162.5 173.4L169.9 176.3L177.4 178.8L186.3 181.3L205.6 185.4L227.9 188.7L254.7 191.3L287.4 193.5L326 195.1" fill="none" stroke="var(--muted)" stroke-width="1.7" stroke-dasharray="5 4"/><path d="M40 43.6L52.5 70.6L63.2 92L74 110.7L82.9 124.1L88.3 131.1L93.6 137.5L99 143.1L104.4 148.2L109.7 152.8L116.9 158.1L122.2 161.6L129.4 165.7L136.5 169.3L143.7 172.4L159.8 177.9L177.6 182.4L199.1 186.3L224.1 189.4L252.7 191.9L286.7 193.8L326 195.3" fill="none" stroke="var(--move2)" stroke-width="2.2"/><path d="M40 200L48.9 190.5L54.3 185.3L59.7 180.7L65 177L70.4 174.1L77.5 171.5L82.9 170.4L90 169.9L97.2 170.2L106.1 171.4L145.5 179.6L161.6 182.7L181.2 185.8L202.7 188.4L227.7 190.7L256.3 192.7L288.5 194.3L326 195.5" fill="none" stroke="var(--move)" stroke-width="2.6"/><path d="M90.6 200L90.6 169.9" stroke="var(--move)" stroke-width="1.1" stroke-dasharray="3 3"/><circle cx="90.6" cy="169.9" r="3.6" fill="var(--move)"/><text x="110.1" y="98.4" fill="var(--muted)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">point charge</text><text x="48.6" y="128.1" fill="var(--move2)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">disk</text><text x="84.3" y="160.9" fill="var(--move)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">ring</text><text x="95.1" y="192.2" fill="var(--move)" font-size="12.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">0.71</text></svg>

build :: rings, \(dq=\sigma\,2\pi s\,ds\)
result :: \(E_z=\cfrac{\sigma}{2\epsilon_0}\Big(1-\cfrac{z}{\sqrt{z^2+R^2}}\Big)\)
close :: \(\sigma/2\epsilon_0,\) at any distance
far :: \(kQ/z^2\)

## [practice] Check yourself | try first, then open the answer

? A rod of length \(L\) carries charge \(Q\) uniformly. Find \(E\) on the rod's axis, a distance \(d\) beyond one end. Check the limit \(d\gg L.\) | the rod, seen end-on
: Put the field point at \(x=0\) and the rod on \(d\le x\le d+L.\) The fields of all pieces lie along the same line, so nothing cancels, and you can add their sizes: \[\begin{aligned}E&= \int_d^{d+L}\frac{k\lambda\,dx}{x^2}\\ &= k\lambda\Big(\frac1d-\frac1{d+L}\Big)\\ &= \frac{kQ}{d(d+L)}\end{aligned}\] The field points away from the rod if \(Q>0.\)

For \(d\gg L\) the length \(L\) no longer matters, and \(E\to kQ/d^2,\) as for a point charge.

**思路** 和这一节的杆对照：在轴线上，所有 \(d\mathbf{E}\) 同方向，直接把大小积起来；在中垂线上要先拆分量。选坐标原点放在场点，积分最干净。

? Charge \(Q\) is spread uniformly over a semicircle of radius \(R.\) Find \(E\) at the center of the circle. | the ring recipe, on half a circle
: The arc has the length \(\pi R,\) so \(\lambda=Q/\pi R.\) Measure the angle \(\theta\) from the symmetry axis, from \(-\pi/2\) to \(\pi/2.\) A piece \(dq=\lambda R\,d\theta\) is at the distance \(R\) from the center.

Pieces at \(+\theta\) and \(-\theta\) cancel sideways. What is left is the part along the axis: \[\begin{aligned}E&= \int_{-\pi/2}^{\pi/2}\frac{k\lambda R\,d\theta}{R^2}\cos\theta\\ &= \frac{2k\lambda}{R}\\ &= \frac{2kQ}{\pi R^2}\end{aligned}\] This is \(0.64\,kQ/R^2.\) It points away from the arc if \(Q>0.\)

**思路** 圆弧题的标准做法：用角度做积分变量，弧长 \(R\,d\theta\text{，}\)到圆心的距离恒为 \(R\text{。}\)对照：完整的圆环在圆心场为零；把 \(Q\) 集中在弧中点时是 \(kQ/R^2\text{；}\)半圆介于两者之间，是它的 \(2/\pi\text{。}\)

? (a) A thin hemispherical shell of radius \(R\) carries uniform \(\sigma.\) Find \(E\) at the center of its flat opening. (b) Use (a) to find \(E\) at the center of the flat face of a solid hemisphere with uniform \(\rho.\) | Purcell 1.12 and 1.50 · harder
: (a) Slice the shell into rings. The ring at the angle \(\theta\) from the symmetry axis carries \(dq=\sigma\,2\pi R^2\sin\theta\,d\theta,\) and all of it is at the distance \(R\) from the center. The part of its field along the axis is \(k\,dq\cos\theta/R^2,\) so \[\begin{aligned}E&= \int_0^{\pi/2}2\pi k\sigma\sin\theta\cos\theta\,d\theta\\ &= \pi k\sigma\\ &= \frac{\sigma}{4\epsilon_0}\end{aligned}\]

(b) The solid hemisphere is a stack of such shells. The one with radius \(r\) and thickness \(dr\) has \(\sigma=\rho\,dr.\) By (a) it adds \(\rho\,dr/4\epsilon_0,\) whatever its radius. So \[E=\int_0^R\frac{\rho\,dr}{4\epsilon_0}=\frac{\rho R}{4\epsilon_0}\]

Both fields point along the axis, away from the dome if the charge is positive.

**思路** 两层“搭积木”：环 → 半球壳 → 实心半球。(a)(b) 合起来就是 Purcell Exercise 1.50（书上没有解答）；Problem 1.12 要求轴上任意一点的场，是 (a) 的加难版。对照：完整球壳在球心的场为零，两半各贡献 \(\sigma/(4\epsilon_0)\text{，}\)方向相反，正好抵消，合理。
