=== Part 1 · Purcell 2.1–2.7 | The potential

# Line integrals and the potential | Purcell 2.1–2.2 · Schey chapter III · why every point has a potential, and how to find it from the field

## The line integral does not depend on the path | Purcell 2.1
Carry a suitcase up to the third floor. You can take the stairs or a long ramp. Against gravity you do the same work, because only the height counts. The field of charges at rest has the same property.

<svg xmlns="http://www.w3.org/2000/svg" width="340" height="190" viewBox="0 0 340 190" role="img" aria-label="A point charge q and two paths from P1 to P2. One is smooth; the other is a staircase of radial steps and steps along circles centered on q" font-size="14" fill="var(--ink)"><path d="M96 78.7C156 4 248 32 302.2 104.6" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M96.0 78.7L114.3 46.9A116.7 116.7 0 0 1 123.5 52.8L140.8 28.3A146.7 146.7 0 0 1 153.6 38.5L170.4 19.7A171.9 171.9 0 0 1 185.3 34.7L201.7 20.3A193.8 193.8 0 0 1 217.2 40.4L233.6 29.4A213.6 213.6 0 0 1 248.1 54.6L264.8 46.5A232.2 232.2 0 0 1 276.9 76.4L293.8 70.9A250.0 250.0 0 0 1 302.2 104.6" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="56" cy="148" r="13" fill="var(--kaki)"/><text x="56" y="153.4" fill="var(--surface)" text-anchor="middle" font-size="16.2" font-weight="700">+</text><text x="56" y="180" text-anchor="middle"><tspan font-style="italic">q</tspan></text><circle cx="96" cy="78.7" r="4" fill="var(--ink)"/><circle cx="302.2" cy="104.6" r="4" fill="var(--ink)"/><text x="82" y="84" text-anchor="end">P<tspan dy="0.28em" font-size="75%">1</tspan></text><text x="300" y="126" text-anchor="middle">P<tspan dy="0.28em" font-size="75%">2</tspan></text><path d="M56 148L96 78.7" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><path d="M56 148L302.2 104.6" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="66" y="112" fill="var(--muted)" text-anchor="end" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="190" y="140" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text></svg>
!cap Any path can be replaced by steps along radii and steps along circles around \(q.\) On the circles \(\mathbf{E}\) is perpendicular to the step, so only the radial steps count.

The work is measured by the **line integral**. Cut the path into small steps \(d\mathbf{l},\) take the part of \(\mathbf{E}\) along each step times its length, and add up: \(\int\mathbf{E}\cdot d\mathbf{l}.\) Multiplied by \(q,\) this is the work the field does on a charge \(q\) that you carry along the path.

Why does the path not matter? Look at one point charge first. A step along a circle around it is perpendicular to the field and adds nothing. Only the steps outward or inward count, and they add up to the same total on every path: \[\begin{aligned}\int_{P_1}^{P_2}\mathbf{E}\cdot d\mathbf{l}&= \int_{r_1}^{r_2}\frac{kq}{r^2}\,dr\\ &= kq\Big(\frac{1}{r_1}-\frac{1}{r_2}\Big)\end{aligned}\]

With several charges the fields add, so the line integrals add, and the total still depends only on the two end points. If you come back to where you started, it is zero.

!copy \(\displaystyle\oint\mathbf{E}\cdot d\mathbf{l}=0\) around every closed loop, for static charges

### Worked example: Uniform \(\mathbf{E}=E_0\,\hat{\mathbf{x}},\) from \((0,0)\) to \((a,a)\) by two paths
First along the \(x\) axis and then straight up. Along \(x\) the field points the way you walk, which gives \(E_0a.\) On the way up the steps are perpendicular to the field, which gives 0. The total is \(E_0a.\)

Now along the diagonal. A step is \((dx,\,dy),\) and only its \(x\) part counts: \(\mathbf{E}\cdot d\mathbf{l}=E_0\,dx.\) Added up from 0 to \(a,\) this is \(E_0a\) again.

### 讲解: 绕路也一样
**线积分**就是“沿着一条路径，把电场在前进方向上的分量一段一段加起来”。乘上电荷 \(q\text{，}\)就是电场力在这段路上做的功。

为什么静电场的线积分和路径无关？看图：任何一条路径都可以用很多小台阶来逼近，台阶只有两种，一种沿半径方向，一种沿以 \(q\) 为圆心的圆弧。在圆弧上电场垂直于位移，贡献为零；只有沿半径的台阶有贡献，而这些台阶加起来，就是从 \(r_1\) 走到 \(r_2\text{，}\)与路怎么绕无关。

多个电荷时，每个电荷的场都路径无关，叠加后自然也路径无关。**这正是静电力和重力一样是“保守力”的原因**，也是下一张卡片能定义电势的前提。

预告：到第 8 单元，磁场变化时 \(\oint\mathbf{E}\cdot d\mathbf{l}\ne0\text{，}\)这个性质就不成立了。所以本单元的结论只适用于**静电**。

## The electric potential | Purcell 2.2
Since the path makes no difference, you can give every point a single number, just as every point of a landscape has a height. This number is the **electric potential** \(\phi.\)

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="160" viewBox="0 0 330 160" role="img" aria-label="Potential drawn as height along a field pointing right. A positive charge moves downhill, along E; a negative charge moves uphill, against E" font-size="14" fill="var(--ink)"><path d="M34 140H316M34 140V16" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M34 34L306 118" stroke="var(--move)" stroke-width="2.4"/><text x="26" y="24" text-anchor="end" font-size="15"><tspan font-style="italic">φ</tspan></text><text x="312" y="156" fill="var(--muted)" text-anchor="end"><tspan font-style="italic">x</tspan></text><circle cx="121.8" cy="47.5" r="11" fill="var(--kaki)"/><text x="121.8" y="52.1" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">+</text><path d="M137.1 52.2L158.9 59" stroke="var(--plum)" stroke-width="2.4"/><path d="M165.8 61.1L156.1 62L158.3 54.8Z" fill="var(--plum)"/><circle cx="239.8" cy="84" r="11" fill="var(--arrow)"/><text x="239.8" y="88.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">−</text><path d="M224.5 79.2L202.8 72.5" stroke="var(--plum)" stroke-width="2.4"/><path d="M195.9 70.4L205.6 69.4L203.4 76.7Z" fill="var(--plum)"/><path d="M74 128L152.8 128" stroke="var(--move)" stroke-width="2.2"/><path d="M160 128L151 131.8L151 124.2Z" fill="var(--move)"/><text x="168" y="133" fill="var(--move)" font-size="15"><tspan font-weight="700">E</tspan></text><text x="46" y="26" fill="var(--muted)" font-size="13">high</text><text x="312" y="108" fill="var(--muted)" text-anchor="end" font-size="13">low</text></svg>
!cap Draw \(\phi\) as a height. \(\mathbf{E}\) points downhill. A positive charge is pushed down the slope, a negative charge up it.

The difference in potential between two points is defined as minus the line integral of \(\mathbf{E}\) from one to the other. The minus sign makes the field point downhill, from high to low potential.

Only differences have a meaning, so you may choose where \(\phi\) is zero, just as heights are measured from sea level. If all the charge lies in a finite region, take \(\phi=0\) at infinity. Then a point charge has \(\phi=kq/r,\) and for several charges you add such terms. They are plain numbers with signs. There are no components, and this is the great advantage over the field.

The potential is energy per charge. A charge \(Q\) at P has the potential energy \(Q\phi(P),\) and moving it slowly from \(P_1\) to \(P_2\) takes the work \(Q(\phi_2-\phi_1).\) The unit is the **volt**, \(1\ \text{V}=1\ \text{J/C},\) so a field can be given in V/m. One **electron volt**, \({1.602\times10^{-19}}\ \text{J},\) is the energy an electron gains by crossing 1 V.

!copy \(\phi_2-\phi_1=-\displaystyle\int_{P_1}^{P_2}\mathbf{E}\cdot d\mathbf{l}\)

!copy With \(\phi(\infty)=0{:}\) \(\phi=\displaystyle\sum_i\frac{kq_i}{r_i}\)

### 讲解: 电势就是“高度”
电势最好的类比是**地形的高度**。重力场里，把物体从 A 搬到 B 做的功只取决于两点的高度差；电场里，把单位正电荷从 A 搬到 B 做的功只取决于两点的电势差。电势就是“单位电荷的势能”。

定义里的负号：沿着电场方向走，电场在帮你做功，势能下降，所以电势**降低**。正电荷像球一样往电势低处滚，负电荷反过来往电势高处走。

和高度一样，只有**电势差**有物理意义，零点可以随便选。电荷分布在有限区域时，习惯选无穷远为零，这样点电荷的电势就是 \(kq/r\text{。}\)

电势的最大好处：它是**标量**。几个电荷的电势直接相加，不用拆分量、不用管方向。

## Zero potential is not zero field | Purcell 2.2
At the edge of the sea the height is zero, and the beach still slopes. At the top of a mountain pass you are high up, and the ground is level. Height and slope are different things, and so are \(\phi\) and \(\mathbf{E}.\)

<figure class="fig"><div class="figgrid"><div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="320" height="112" viewBox="0 0 320 112" role="img" aria-label="Two equal positive charges: at the midpoint the potential is 2kq over d and the field is zero" font-size="14" fill="var(--ink)"><path d="M52 46L268 46" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><circle cx="52" cy="46" r="13" fill="var(--kaki)"/><text x="52" y="51.4" fill="var(--surface)" text-anchor="middle" font-size="16.2" font-weight="700">+</text><circle cx="268" cy="46" r="13" fill="var(--kaki)"/><text x="268" y="51.4" fill="var(--surface)" text-anchor="middle" font-size="16.2" font-weight="700">+</text><path d="M152 46L125.2 46" stroke="var(--move)" stroke-width="2.2"/><path d="M118 46L127 42.2L127 49.8Z" fill="var(--move)"/><path d="M168 46L194.8 46" stroke="var(--move)" stroke-width="2.2"/><path d="M202 46L193 49.8L193 42.2Z" fill="var(--move)"/><text x="160" y="30" fill="var(--move)" text-anchor="middle" font-size="13">the two fields cancel</text><circle cx="160" cy="46" r="4" fill="var(--ink)"/><path d="M52 78L160 78M52 83L52 73M160 83L160 73" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="106" y="96" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan></text><path d="M160 78L268 78M160 83L160 73M268 83L268 73" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="214" y="96" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan></text></svg><div class="lab"><strong>+q, +q:</strong> \(\phi=2kq/d,\) but \(E=0\)</div></div><div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="320" height="112" viewBox="0 0 320 112" role="img" aria-label="A positive and a negative charge: at the midpoint the potential is zero and the field points from plus to minus" font-size="14" fill="var(--ink)"><path d="M52 46L268 46" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><circle cx="52" cy="46" r="13" fill="var(--kaki)"/><text x="52" y="51.4" fill="var(--surface)" text-anchor="middle" font-size="16.2" font-weight="700">+</text><circle cx="268" cy="46" r="13" fill="var(--arrow)"/><text x="268" y="51.4" fill="var(--surface)" text-anchor="middle" font-size="16.2" font-weight="700">−</text><path d="M168 41L204.8 41" stroke="var(--move)" stroke-width="2.2"/><path d="M212 41L203 44.8L203 37.2Z" fill="var(--move)"/><path d="M168 51L204.8 51" stroke="var(--move)" stroke-width="2.2"/><path d="M212 51L203 54.8L203 47.2Z" fill="var(--move)"/><text x="160" y="28" fill="var(--move)" text-anchor="middle" font-size="13">the two fields add</text><circle cx="160" cy="46" r="4" fill="var(--ink)"/><path d="M52 78L160 78M52 83L52 73M160 83L160 73" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="106" y="96" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan></text><path d="M160 78L268 78M160 83L160 73M268 83L268 73" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="214" y="96" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan></text></svg><div class="lab"><strong>+q, −q:</strong> \(\phi=0,\) but \(E=2kq/d^2\)</div></div></div><figcaption>The black dot is the midpoint, a distance \(d\) from each charge.</figcaption></figure>

The field is the slope of the potential, so knowing one of them at a single point tells you nothing about the other. Halfway between two equal positive charges the fields cancel, because they point in opposite directions. But both potentials are positive, and they add. Halfway between opposite charges it is the other way round: the potentials cancel, and the two fields point the same way.

### 讲解: 高度和坡度是两回事
这两个例子要特别记住：**电势为零不等于电场为零，电场为零也不等于电势为零**。电势是“高度”，电场是“坡度”。山顶上坡度为零但高度不为零；一个斜坡的某处可以恰好在海拔零点上，坡度却不为零。

## Potential from a field, region by region | Purcell 2.2 and 2.5
Often you know the field first, from Gauss's law, and want the potential. Then you walk in from a place where \(\phi\) is known and add up \(-\mathbf{E}\cdot d\mathbf{l}\) on the way. If the field has a different formula in each region, walk through the regions one after another.

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="238" viewBox="0 0 344 238" role="img" aria-label="Potential and field of a uniformly charged ball against r over R. The potential is 1.5 at the center, 1 at the surface, then falls as one over r. The field rises to 1 at the surface and falls as one over r squared" font-size="13" fill="var(--ink)"><path d="M40 143.7L330 143.7" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="148" fill="var(--muted)" text-anchor="end" font-size="12.5">0.5</text><path d="M40 93.4L330 93.4" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="97.7" fill="var(--muted)" text-anchor="end" font-size="12.5">1</text><path d="M40 43.1L330 43.1" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="47.4" fill="var(--muted)" text-anchor="end" font-size="12.5">1.5</text><path d="M136.7 194L136.7 198" stroke="var(--ink)" stroke-width="1.2"/><text x="136.7" y="212" fill="var(--muted)" text-anchor="middle" font-size="12.5">1</text><path d="M233.3 194L233.3 198" stroke="var(--ink)" stroke-width="1.2"/><text x="233.3" y="212" fill="var(--muted)" text-anchor="middle" font-size="12.5">2</text><path d="M330 194L330 198" stroke="var(--ink)" stroke-width="1.2"/><text x="330" y="212" fill="var(--muted)" text-anchor="middle" font-size="12.5">3</text><path d="M40 28V194H330" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="330" y="228" fill="var(--muted)" text-anchor="end" font-size="12.5"><tspan font-style="italic">r</tspan> / <tspan font-style="italic">R</tspan></text><text x="10" y="16" fill="var(--muted)" font-size="12.5"><tspan font-style="italic">φ</tspan> in <tspan font-style="italic">kQ</tspan>/<tspan font-style="italic">R</tspan>, <tspan font-style="italic">E</tspan> in <tspan font-style="italic">kQ</tspan>/<tspan font-style="italic">R</tspan>²</text><rect x="40" y="28" width="96.7" height="166" fill="var(--kaki)" fill-opacity="0.12"/><path d="M136.7 194L136.7 28" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><path d="M40 43.1L46.4 43.3L52.9 44L59.3 45.1L65.8 46.7L72.2 48.7L78.7 51.1L85.1 54L91.6 57.4L104.4 65.4L117.3 75.3L127 83.8L143.1 99.7L149.6 105.2L156 110.2L165.7 116.6L175.3 122.1L185 126.9L194.7 131.1L207.6 136L220.4 140.1L236.6 144.5L252.7 148.3L268.8 151.5L288.1 154.8L307.4 157.6L330 160.5" fill="none" stroke="var(--ink)" stroke-width="2.6"/><path d="M40 194L136.7 93.4L143.1 105.6L149.6 115.7L156 124.1L162.4 131.3L168.9 137.4L178.6 145L188.2 151.2L201.1 157.8L210.8 161.8L223.7 166.1L236.6 169.7L252.7 173.2L268.8 176L288.1 178.7L307.4 180.9L330 182.8" fill="none" stroke="var(--move)" stroke-width="2.2"/><text x="185" y="107.5" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">φ</tspan>: <tspan font-style="italic">kQ</tspan>/<tspan font-style="italic">r</tspan></text><text x="142.5" y="184.9" fill="var(--move)" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">E</tspan>: <tspan font-style="italic">kQ</tspan>/<tspan font-style="italic">r</tspan>²</text><text x="88.3" y="183.9" fill="var(--kaki)" text-anchor="middle" font-size="13">inside</text></svg>
!cap A uniformly charged ball. \(\phi\) is smooth and highest at the center, where \(E=0.\)

1. **Find \(E\) in every region first,** with Gauss's law.
2. **Start where \(\phi\) is known,** usually \(\phi(\infty)=0.\)
3. **Integrate one region at a time.** \(\phi\) does not jump, so its value at each boundary starts the next integral.
4. **Check:** \(-d\phi/dr\) must give \(E\) back.

### Worked example: A uniformly charged ball, outside and inside
Outside, the field is \(kQ/r^2,\) so \(\phi(r)=-\displaystyle\int_\infty^r\frac{kQ}{r'^2}\,dr'=\frac{kQ}{r}.\)

Inside, start from the surface, \(\phi(R)=kQ/R,\) and go on with the inside field \(kQr/R^3{:}\) \[\begin{aligned}\phi(r)&= \frac{kQ}{R}-\int_R^r\frac{kQr'}{R^3}\,dr'\\ &= \frac{kQ(3R^2-r^2)}{2R^3}\end{aligned}\]

At the center \(\phi(0)=\cfrac{3kQ}{2R},\) one and a half times the value at the surface.

### Worked example: An infinite line with charge \(\lambda\) per length
The field is \(2k\lambda/r,\) so \[\begin{aligned}\phi(r)-\phi(r_0)&= -\int_{r_0}^{r}\frac{2k\lambda}{r'}\,dr'\\ &= -2k\lambda\ln\frac{r}{r_0}\end{aligned}\]

This grows without limit as \(r\to\infty,\) so \(\phi\) cannot be zero there. Choose any finite \(r_0\) as the zero.

### 讲解: 先走到表面，再往里走
均匀带电球内部的电势要**分段积分**：从无穷远走到表面用外面的场 \(kQ/r^2\text{，}\)再从表面走到 \(r\) 用里面的场 \(kQr/R^3\text{。}\)所以先写出表面的电势 \(kQ/R\text{，}\)再往里加。球心的电势是表面的 1.5 倍。

无限长直线是个例外：它的电荷也是无限多的，电势在无穷远处发散，所以只能在有限远处选一个零点。题目里出现 \(\ln\) 时，几乎都是这个原因。

## Common confusions | why each one is tempting
- **“\(\phi\) rises along \(\mathbf{E}.\)”** The field pushes a positive charge forward, so it seems to lead up. But it leads downhill: \(\phi\) falls along \(\mathbf{E}.\) This is what the minus sign in the definition says.
- **“Inside the ball, use \(kQ/r.\)”** That formula was found with the outside field. Inside, start from \(kQ/R\) at the surface and go on with the inside field.
- **“\(\phi\) is zero at infinity.”** This is a choice, and it works only if the charge lies in a finite region. For an infinite line or sheet \(\phi\) grows without limit, so put the zero somewhere else.
- **“No potential, so no field.”** Halfway between \(+q\) and \(-q\) the potential is zero and the field is strong. Height and slope are different things.
- **“An electron volt is a voltage.”** The name misleads. It is an energy: the charge \(e\) times one volt.

## [copy] In your notebook | drawings first, then the why
### Line integral
<svg xmlns="http://www.w3.org/2000/svg" width="299" height="167" viewBox="0 0 340 190" role="img" aria-label="A point charge q and two paths from P1 to P2. One is smooth; the other is a staircase of radial steps and steps along circles centered on q" font-size="14" fill="var(--ink)"><path d="M96 78.7C156 4 248 32 302.2 104.6" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M96.0 78.7L114.3 46.9A116.7 116.7 0 0 1 123.5 52.8L140.8 28.3A146.7 146.7 0 0 1 153.6 38.5L170.4 19.7A171.9 171.9 0 0 1 185.3 34.7L201.7 20.3A193.8 193.8 0 0 1 217.2 40.4L233.6 29.4A213.6 213.6 0 0 1 248.1 54.6L264.8 46.5A232.2 232.2 0 0 1 276.9 76.4L293.8 70.9A250.0 250.0 0 0 1 302.2 104.6" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="56" cy="148" r="13" fill="var(--kaki)"/><text x="56" y="153.4" fill="var(--surface)" text-anchor="middle" font-size="16.2" font-weight="700">+</text><text x="56" y="180" text-anchor="middle"><tspan font-style="italic">q</tspan></text><circle cx="96" cy="78.7" r="4" fill="var(--ink)"/><circle cx="302.2" cy="104.6" r="4" fill="var(--ink)"/><text x="82" y="84" text-anchor="end">P<tspan dy="0.28em" font-size="75%">1</tspan></text><text x="300" y="126" text-anchor="middle">P<tspan dy="0.28em" font-size="75%">2</tspan></text><path d="M56 148L96 78.7" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><path d="M56 148L302.2 104.6" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="66" y="112" fill="var(--muted)" text-anchor="end" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="190" y="140" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text></svg>

what :: \(\int\mathbf{E}\cdot d\mathbf{l}{:}\) the part of \(\mathbf{E}\) along each step, added up
why any path :: only radial steps count, and they add up to the same total
loop :: \(\oint\mathbf{E}\cdot d\mathbf{l}=0\)
valid for :: static charges

### Potential
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="141" viewBox="0 0 330 160" role="img" aria-label="Potential drawn as height along a field pointing right. A positive charge moves downhill, along E; a negative charge moves uphill, against E" font-size="14" fill="var(--ink)"><path d="M34 140H316M34 140V16" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M34 34L306 118" stroke="var(--move)" stroke-width="2.4"/><text x="26" y="24" text-anchor="end" font-size="15"><tspan font-style="italic">φ</tspan></text><text x="312" y="156" fill="var(--muted)" text-anchor="end"><tspan font-style="italic">x</tspan></text><circle cx="121.8" cy="47.5" r="11" fill="var(--kaki)"/><text x="121.8" y="52.1" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">+</text><path d="M137.1 52.2L158.9 59" stroke="var(--plum)" stroke-width="2.4"/><path d="M165.8 61.1L156.1 62L158.3 54.8Z" fill="var(--plum)"/><circle cx="239.8" cy="84" r="11" fill="var(--arrow)"/><text x="239.8" y="88.5" fill="var(--surface)" text-anchor="middle" font-size="13.8" font-weight="700">−</text><path d="M224.5 79.2L202.8 72.5" stroke="var(--plum)" stroke-width="2.4"/><path d="M195.9 70.4L205.6 69.4L203.4 76.7Z" fill="var(--plum)"/><path d="M74 128L152.8 128" stroke="var(--move)" stroke-width="2.2"/><path d="M160 128L151 131.8L151 124.2Z" fill="var(--move)"/><text x="168" y="133" fill="var(--move)" font-size="15"><tspan font-weight="700">E</tspan></text><text x="46" y="26" fill="var(--muted)" font-size="13">high</text><text x="312" y="108" fill="var(--muted)" text-anchor="end" font-size="13">low</text></svg>

definition :: \(\phi_2-\phi_1=-\int_1^2\mathbf{E}\cdot d\mathbf{l}\)
point charges :: \(\phi=\sum kq_i/r_i,\) with \(\phi(\infty)=0\)
energy :: \(Q\phi;\) work \(Q\,\Delta\phi\)
direction :: \(\mathbf{E}\) points from high to low \(\phi\)

### From field to potential
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="209" viewBox="0 0 344 238" role="img" aria-label="Potential and field of a uniformly charged ball against r over R. The potential is 1.5 at the center, 1 at the surface, then falls as one over r. The field rises to 1 at the surface and falls as one over r squared" font-size="13" fill="var(--ink)"><path d="M40 143.7L330 143.7" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="148" fill="var(--muted)" text-anchor="end" font-size="12.5">0.5</text><path d="M40 93.4L330 93.4" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="97.7" fill="var(--muted)" text-anchor="end" font-size="12.5">1</text><path d="M40 43.1L330 43.1" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="47.4" fill="var(--muted)" text-anchor="end" font-size="12.5">1.5</text><path d="M136.7 194L136.7 198" stroke="var(--ink)" stroke-width="1.2"/><text x="136.7" y="212" fill="var(--muted)" text-anchor="middle" font-size="12.5">1</text><path d="M233.3 194L233.3 198" stroke="var(--ink)" stroke-width="1.2"/><text x="233.3" y="212" fill="var(--muted)" text-anchor="middle" font-size="12.5">2</text><path d="M330 194L330 198" stroke="var(--ink)" stroke-width="1.2"/><text x="330" y="212" fill="var(--muted)" text-anchor="middle" font-size="12.5">3</text><path d="M40 28V194H330" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="330" y="228" fill="var(--muted)" text-anchor="end" font-size="12.5"><tspan font-style="italic">r</tspan> / <tspan font-style="italic">R</tspan></text><text x="10" y="16" fill="var(--muted)" font-size="12.5"><tspan font-style="italic">φ</tspan> in <tspan font-style="italic">kQ</tspan>/<tspan font-style="italic">R</tspan>, <tspan font-style="italic">E</tspan> in <tspan font-style="italic">kQ</tspan>/<tspan font-style="italic">R</tspan>²</text><rect x="40" y="28" width="96.7" height="166" fill="var(--kaki)" fill-opacity="0.12"/><path d="M136.7 194L136.7 28" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><path d="M40 43.1L46.4 43.3L52.9 44L59.3 45.1L65.8 46.7L72.2 48.7L78.7 51.1L85.1 54L91.6 57.4L104.4 65.4L117.3 75.3L127 83.8L143.1 99.7L149.6 105.2L156 110.2L165.7 116.6L175.3 122.1L185 126.9L194.7 131.1L207.6 136L220.4 140.1L236.6 144.5L252.7 148.3L268.8 151.5L288.1 154.8L307.4 157.6L330 160.5" fill="none" stroke="var(--ink)" stroke-width="2.6"/><path d="M40 194L136.7 93.4L143.1 105.6L149.6 115.7L156 124.1L162.4 131.3L168.9 137.4L178.6 145L188.2 151.2L201.1 157.8L210.8 161.8L223.7 166.1L236.6 169.7L252.7 173.2L268.8 176L288.1 178.7L307.4 180.9L330 182.8" fill="none" stroke="var(--move)" stroke-width="2.2"/><text x="185" y="107.5" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">φ</tspan>: <tspan font-style="italic">kQ</tspan>/<tspan font-style="italic">r</tspan></text><text x="142.5" y="184.9" fill="var(--move)" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">E</tspan>: <tspan font-style="italic">kQ</tspan>/<tspan font-style="italic">r</tspan>²</text><text x="88.3" y="183.9" fill="var(--kaki)" text-anchor="middle" font-size="13">inside</text></svg>

ball, outside :: \(kQ/r\)
ball, inside :: \(kQ(3R^2-r^2)/2R^3\)
shell, inside :: \(kQ/R,\) the same everywhere
line :: \(-2k\lambda\ln(r/r_0),\) zero at \(r_0\)
method :: start where \(\phi\) is known; carry the value across each boundary

## [practice] Check yourself | try first, then open the answer

? Four charges sit at the corners of a square of side \(a.\) Find \(\phi\) and \(\mathbf{E}\) at the center, and the work to bring a charge \(Q\) there from far away, when (a) all four are \(+q;\) (b) the two on the left are \(+q\) and the two on the right are \(-q.\) | the two pairs of charges, now at four corners
: Each corner is \(a/\sqrt2\) from the center. So each charge adds \(\pm\sqrt2\,\cfrac{kq}{a}\) to \(\phi\) and a field of size \(\cfrac{2kq}{a^2}\) along its diagonal.

(a) The potentials add up to \(\phi=4\sqrt2\,\cfrac{kq}{a}=5.66\,\cfrac{kq}{a}.\) The fields of opposite corners cancel, so \(\mathbf{E}=0.\) To bring \(Q\) in takes the work \(Q\phi=5.66\,\cfrac{kqQ}{a}.\)

(b) Now the potentials cancel, so \(\phi=0\) and the work is zero. The fields do not cancel. The charges on the left push to the right, and those on the right pull to the right. Each field has the part \(\cfrac{2kq}{a^2}\cdot\cfrac{1}{\sqrt2}\) in this direction, and the vertical parts cancel: \[\begin{aligned}E&= 4\cdot\frac{2kq}{a^2}\cdot\frac{1}{\sqrt2}\\ &= 4\sqrt2\,\frac{kq}{a^2}\end{aligned}\]

**思路** 这题是前面那两张图的四电荷版本，专门练“电势和电场是两种信息”。做功只看电势差，所以 (b) 中电场不为零，把电荷搬过来却不用做功：路上有的地方电场帮你，有的地方阻碍你，总和为零。

? An electron starts at rest and moves through a potential difference of \(100\ \text{V}.\) (a) Does it end at the higher or the lower potential? (b) Find its kinetic energy in eV and in J, and its speed. | energy and speed
: (a) The electron speeds up, so its potential energy \((-e)\phi\) must fall. With a negative charge this means that \(\phi\) rises. The electron ends at the **higher** potential.

(b) It gains \(e\,\Delta\phi=100\ \text{eV}={1.60\times10^{-17}}\ \text{J},\) so \[\begin{aligned}v&= \sqrt{\frac{2K}{m_e}}\\ &= \sqrt{\frac{2({1.60\times10^{-17}})}{9.11\times10^{-31}}}\\ &= {5.9\times10^{6}}\ \text{m/s}\end{aligned}\] This is 2% of the speed of light.

**思路** 负电荷往电势**高**处走，这一点最容易搞反。电子伏特是这一类题最方便的单位：电子穿过多少伏，就获得多少 eV。速度只有光速的 2%，所以不用相对论。

? Two concentric thin spherical shells: radius \(a\) with charge \(Q_a,\) radius \(b>a\) with charge \(Q_b.\) (a) Find \(\phi(r)\) in all three regions, with \(\phi(\infty)=0.\) (b) What \(Q_b\) makes the potential at the center zero? | one region at a time
: (a) Take one shell at a time. A shell with charge \(Q\) and radius \(R\) has \(\phi=kQ/r\) outside. Inside it there is no field, so \(\phi\) keeps the value of the surface, \(kQ/R.\) Add the two shells in each region:

- For \(r>b\) you are outside both: \(\phi=\cfrac{k(Q_a+Q_b)}{r}.\)
- For \(a<r<b\) you are inside the outer one only: \(\phi=\cfrac{kQ_a}{r}+\cfrac{kQ_b}{b}.\)
- For \(r<a\) you are inside both: \(\phi=\cfrac{kQ_a}{a}+\cfrac{kQ_b}{b}.\)

(b) At the center \(\cfrac{kQ_a}{a}+\cfrac{kQ_b}{b}=0\) gives \(Q_b=-\cfrac ba\,Q_a.\) The outer shell needs more charge than the inner one, because it is farther from the center.

**思路** 关键概念：**壳内电场为零，但电势不为零**，而是等于壳上的值。每个壳在自己里面贡献一个常数。这是 Purcell 2.2 的思路。(b) 说明：电势为零需要外壳的负电荷更多，因为它离球心更远，每单位电荷贡献的电势更小。

? A straight wire of radius \(a=0.10\) mm runs along the axis of a metal tube of radius \(b=1.0\) cm. The wire is 1000 V above the tube. Find the charge per length on the wire, and the field at the wire and at the tube. | the infinite line, with numbers
: Between them the field is \(E=2k\lambda/r,\) so the potential difference is \[V=\int_a^b\frac{2k\lambda}{r}\,dr=2k\lambda\ln\frac ba\]

With \(\ln(b/a)=\ln100=4.61{:}\) \(\lambda=\cfrac{1000}{2({8.99\times10^{9}})(4.61)}={1.2\times10^{-8}}\ \text{C/m}.\)

Then \(E=\cfrac{V}{r\ln(b/a)}{:}\) at the wire \({2.2\times10^{6}}\) V/m, at the tube \({2.2\times10^{4}}\) V/m.

**思路** 电势差只取决于半径的比值，和 \(\lambda\) 成正比。同样 1000 V，导线越细，它表面的电场越强，这里比管壁处强 100 倍。
