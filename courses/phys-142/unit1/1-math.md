=== Part 1 · Purcell 1.1–1.6 | Charges and forces

# The math you need first | Purcell 1.4 and 1.8 · Schey chapter I · used in every section after this one

## From the source to the field point | Purcell 1.4
When you give someone directions, you say where to start and where to end. A field formula does the same. The charge sits at the **source point** \(\mathbf{r}'.\) You stand at the **field point** \(\mathbf{r}\) and ask what the charge does there.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="176" viewBox="0 0 330 176" role="img" aria-label="Origin O, a charge at the source point r prime, and the field point r. The separation r minus r prime runs from the source to the field point" font-size="14" fill="var(--ink)"><path d="M36 146L172.8 137.3" stroke="var(--muted)" stroke-width="1.6"/><path d="M180 136.8L171.3 141.1L170.8 133.6Z" fill="var(--muted)"/><path d="M36 146L258.5 41.5" stroke="var(--muted)" stroke-width="1.6"/><path d="M265 38.4L258.5 45.6L255.2 38.8Z" fill="var(--muted)"/><path d="M199 127L260.6 47.9" stroke="var(--move)" stroke-width="2.6"/><path d="M266 41L262.9 52.5L255.6 46.8Z" fill="var(--move)"/><circle cx="36" cy="146" r="2.6" fill="var(--ink)"/><text x="22" y="160">O</text><circle cx="192" cy="136" r="10" fill="var(--kaki)"/><text x="192" y="140.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">+</text><circle cx="270" cy="36" r="4" fill="var(--ink)"/><text x="112" y="160" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">r</tspan>′</text><text x="142" y="84" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">r</tspan></text><text x="246" y="98" fill="var(--move)" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">r</tspan> − <tspan font-weight="700">r</tspan>′</text><text x="192" y="166" fill="var(--muted)" text-anchor="middle" font-size="13">source</text><text x="270" y="22" fill="var(--muted)" text-anchor="middle" font-size="13">field point</text></svg>
!cap The charge sits at the source point \(\mathbf{r}'.\) You want the field at the field point \(\mathbf{r}.\)

The arrow between them is the **separation vector**, field point minus source point: \(\mathbf{r}-\mathbf{r}'.\) Its length is the distance between the two. Divide the arrow by its own length and you get a **unit vector** \(\hat{\mathbf{r}},\) which has length 1 and keeps only the direction. In a field formula \(r\) always means this distance, and \(\hat{\mathbf{r}}\) points from the source to the field point.

Two ways to multiply vectors come up again and again. The **dot product** \(\mathbf{A}\cdot\mathbf{B}=AB\cos\theta=A_xB_x+A_yB_y+A_zB_z\) is a number. With a unit vector it tells you how much of \(\mathbf{A}\) lies along that direction, and this is what flux needs in [section 6](#s6). The **cross product** has the size \(AB\sin\theta\) and a direction given by the right hand. You can forget it until Unit 6.

### Worked example: Source at (1, 2, 0) m, field point at (4, 6, 0) m
Subtract component by component, field point minus source point: \((4-1,\ 6-2,\ 0)=(3,4,0)\) m.

The length is \(\sqrt{3^2+4^2}=5\) m. Divide by it: \(\hat{\mathbf{r}}=(0.6,\,0.8,\,0).\) Its length is \(\sqrt{0.36+0.64}=1,\) as it should be.

### 讲解: 场点减源点，顺序不能反
电磁学里几乎每个公式都长成“源 → 场点”的样子：某处有电荷（源），我们问另一处（场点）的电场。所以第一件要熟练的事，就是写出从源指向场点的向量 \(\mathbf{r}-\mathbf{r}'\text{：}\)**场点减源点**，顺序不能反。

它的长度就是两点距离，除以长度得到单位向量，只表示方向。库仑定律和电场公式里出现的 \(\hat{\mathbf{r}}\text{，}\)就是这个单位向量。

点积在这一单元主要用在**通量**上：\(\mathbf{E}\cdot\hat{\mathbf{n}}\) 就是电场垂直穿过一个面的那部分。叉积要到第 6 单元的磁场才大量出现，现在知道定义就行。

## Cutting a charge into pieces | Purcell 1.8
Coulomb's law is about points, but real charge is spread over rods, plates and balls. The way out is to cut the body into pieces so small that each one counts as a point, and to add them up. The art lies in choosing the cut.

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="136" viewBox="0 0 344 136" role="img" aria-label="Three ways to slice: a thin spherical shell of radius r and thickness dr, a flat ring of radius r and width dr, and a band on a sphere at angle theta" font-size="13.5" fill="var(--ink)"><circle cx="56" cy="56" r="44" fill="var(--move)" fill-opacity="0.22" stroke="var(--move)" stroke-width="1.6"/><circle cx="56" cy="56" r="36" fill="var(--surface)" stroke="var(--move)" stroke-width="1.6"/><path d="M56 56L26.5 35.5" stroke="var(--ink)" stroke-width="1.2"/><circle cx="56" cy="56" r="2" fill="var(--ink)"/><text x="47" y="38" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan></text><text x="56" y="124" fill="var(--muted)" text-anchor="middle">thin shell</text><circle cx="172" cy="56" r="46" fill="none" stroke="var(--ink)" stroke-width="1.4"/><circle cx="172" cy="56" r="32" fill="var(--move)" fill-opacity="0.22" stroke="var(--move)" stroke-width="1.6"/><circle cx="172" cy="56" r="24" fill="var(--surface)" stroke="var(--move)" stroke-width="1.6"/><path d="M172 56L191.2 41.6" stroke="var(--ink)" stroke-width="1.2"/><circle cx="172" cy="56" r="2" fill="var(--ink)"/><text x="178" y="45" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan></text><text x="172" y="124" fill="var(--muted)" text-anchor="middle">flat ring</text><circle cx="286" cy="56" r="46" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M286 56L286 4" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><path d="M254 22.9A32 6.5 0 0 0 318 22.9A46 46 0 0 1 324.1 30.3A38.1 8 0 0 1 247.9 30.3A46 46 0 0 1 254 22.9Z" fill="var(--move)" stroke="var(--move)" stroke-width="1.5" fill-opacity="0.22"/><path d="M286 56L321.2 26.4" stroke="var(--ink)" stroke-width="1.2"/><path d="M286 43A13 13 0 0 1 296 47.6" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="302" y="69" text-anchor="middle"><tspan font-style="italic">θ</tspan></text><circle cx="286" cy="56" r="2" fill="var(--ink)"/><text x="286" y="124" fill="var(--muted)" text-anchor="middle">band on a sphere</text></svg>
!cap Choose a slice whose points are all equally far from the center or from the axis.

First you need names for how densely charge is spread: \(\lambda\) is charge per length, \(\sigma\) charge per area and \(\rho\) charge per volume. A small piece then carries \(dq=\lambda\,dl,\) \(\sigma\,dA\) or \(\rho\,dV.\)

Then let the symmetry pick the slice. If the density is the same everywhere on a slice, you can treat the whole slice at once. One variable is left, and the integral is an ordinary one. The size of a slice is always its area times its thickness. A thin shell of a ball, for example, has the area \(4\pi r^2\) and the thickness \(dr.\)

!copy
| Slice | Use it for | Size |
|---|---|---|
| # Slices that follow the symmetry |
| thin shell | a ball | \(dV=4\pi r^2\,dr\) |
| flat ring | a disk | \(dA=2\pi r\,dr\) |
| band | the surface of a sphere of radius \(R\) | \(dA=2\pi R^2\sin\theta\,d\theta\) |
| thin tube | a cylinder of length \(L\) | \(dV=2\pi rL\,dr\) |
| # General pieces |
| Cartesian | \(x,\ y,\ z\) | \(dV=dx\,dy\,dz\) |
| cylindrical | \(r,\ \phi,\ z,\) with \(r\) from the axis | \(dV=r\,dr\,d\phi\,dz\) |
| spherical | \(r,\ \theta,\ \phi,\) with \(r\) from the center | \(dV=r^2\sin\theta\,dr\,d\theta\,d\phi\) |

### Worked example: The total charge of a ball of radius \(R\) with \(\rho=\rho_0r/R\)
The density depends only on \(r,\) so it is the same everywhere on a thin shell. Such a shell has the volume \(4\pi r^2\,dr.\) Add the shells from the center to the surface: \[\begin{aligned}Q&= \int_0^R\rho_0\frac{r}{R}\,4\pi r^2\,dr\\ &= \frac{4\pi\rho_0}{R}\cdot\frac{R^4}{4}\\ &= \pi\rho_0R^3\end{aligned}\]

Is that sensible? A ball with the density \(\rho_0\) everywhere would have \(\frac43\pi\rho_0R^3.\) This one has three quarters of that, because its density is lower inside.

### 讲解: 切对形状，就只剩一个变量要积
\(\lambda\text{、}\)\(\sigma\text{、}\)\(\rho\) 分别是每单位长度、每单位面积、每单位体积的电荷，单位依次是 C/m、C/m²、C/m³。把物体切成很多小块，每一小块的电荷 \(dq\) 等于密度乘它的长度、面积或体积，再全部加起来，就是积分。

这门课的积分看起来吓人，其实**几乎都能靠对称性化成一元积分**。窍门是挑对“小块”的形状：

- 球对称的东西切成**薄球壳**，体积 \(4\pi r^2dr\)（球面积乘厚度）；
- 圆盘切成**细圆环**，面积 \(2\pi r\,dr\)（周长乘宽度）；
- 球面切成**纬度带**，面积 \(2\pi r^2\sin\theta\,d\theta\text{，}\)因为这条带的半径是 \(r\sin\theta\text{，}\)宽度是 \(r\,d\theta\text{。}\)

表里的 \(r^2\sin\theta\) 不用死记：在球面上沿 \(\theta\) 方向走一小步长 \(r\,d\theta\text{，}\)沿 \(\phi\) 方向走一小步长 \(r\sin\theta\,d\phi\text{，}\)两者相乘就是面积元。

## Approximate, then check the limits | math
A formula for a complicated charge is hard to judge by looking at it. But from far away every charged body looks like a point, so you know what the formula must turn into. To see whether it does, you need one approximation.

<svg xmlns="http://www.w3.org/2000/svg" width="320" height="186" viewBox="0 0 320 186" role="img" aria-label="The curve of (1 + x) to the power minus 2 and the straight line 1 minus 2x touch at x = 0 and stay close only while x is small" font-size="13" fill="var(--ink)"><rect x="100.5" y="22" width="44.3" height="134" fill="var(--move)" fill-opacity="0.13"/><path d="M34 156H300M122.7 156V22" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M40.7 26.1L49.1 40.6L57.6 52.8L66.1 63.1L74.6 72L83.1 79.7L95.9 89.3L108.6 97.3L117.1 101.8L125.6 105.8L138.4 111.1L155.4 116.9L172.4 121.6L193.6 126.4L214.8 130.3L240.3 134L265.8 137L295.6 139.7" fill="none" stroke="var(--ink)" stroke-width="2.2"/><path d="M40.7 66.3L233.5 156" stroke="var(--move)" stroke-width="2.2"/><circle cx="122.7" cy="104.5" r="3.6" fill="var(--ink)"/><text x="202.5" y="118.9" fill="var(--ink)" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">(1 + <tspan font-style="italic">x</tspan>)<tspan dy="-0.44em" font-size="75%">−2</tspan></text><text x="202.5" y="150.8" fill="var(--move)" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">1 − 2<tspan font-style="italic">x</tspan></text><text x="122.7" y="174" fill="var(--muted)" text-anchor="middle">0</text><text x="300" y="174" fill="var(--muted)" text-anchor="end"><tspan font-style="italic">x</tspan></text><text x="151.5" y="32" fill="var(--move)" font-size="12.5">good only while |<tspan font-style="italic">x</tspan>| is small</text></svg>
!cap Near \(x=0\) the curve and its straight-line approximation agree. That is all the approximation claims.

For small \(x,\) \((1+x)^n\approx1+nx.\) This is the **binomial approximation**. So \((1+x)^{-1/2}\approx1-\frac12x\) and \((1+x)^{-2}\approx1-2x.\) It works only when the bracket reads 1 plus something small. So take the large quantity out of the bracket first, and expand afterwards.

Make a habit of testing two limits. Far away, any finite charge \(Q\) must give \(E\to kQ/r^2.\) Close to something very long or very wide, the field must become that of an infinite line or an infinite sheet. And the units must come out in N/C.

!copy \((1+x)^n\approx1+nx\) for \(|x|\ll1\)

### Worked example: \(\cfrac{1}{(z-l/2)^2}-\cfrac{1}{(z+l/2)^2}\) for \(z\gg l\)
Factor out \(1/z^2\) and expand each bracket: \[\begin{aligned}&\frac{1}{z^2}\Big[\big(1-\tfrac{l}{2z}\big)^{-2}-\big(1+\tfrac{l}{2z}\big)^{-2}\Big]\\ &\quad\approx\frac{1}{z^2}\Big[\big(1+\tfrac lz\big)-\big(1-\tfrac lz\big)\Big]=\frac{2l}{z^3}\end{aligned}\]

The two large terms cancel. What is left falls one power faster, as \(1/z^3.\) The dipole in [section 4](#s4) uses this.

### 讲解: 先提出大的量，再展开
电磁学的答案常常是一个长表达式。题目往往还会追问：“离得很远时会变成什么？”这时就用二项式近似：先把大的量提出来，让括号里变成 \(1+\)（小量），再展开到一阶。

例题里两个大数相减，直接代 \(z\gg l\) 会得到 \(0\text{，}\)看不出结果。展开之后，零阶项抵消，一阶项留下 \(2l/z^3\text{。}\)这就是第 4 节电偶极子场的来源。

**检查极限是最好的纠错办法。**每算完一个电场，都问自己两件事：离很远时像不像点电荷？尺寸变得无穷大时像不像无限长直线或无限大平面？对不上，就是哪一步错了。

## Common confusions | why each one is tempting
- **“The separation is source minus field point.”** You think of the charge first, so you write it first. But then every field points the wrong way. You want the arrow that ends where you stand.
- **“A small volume is \(dr\,d\theta\,d\phi.\)”** Angles are not lengths. A step \(d\theta\) covers the length \(r\,d\theta,\) and a step \(d\phi\) covers \(r\sin\theta\,d\phi.\) This is where the \(r^2\sin\theta\) comes from.
- **“It is small, so set it to zero.”** Often the large terms cancel exactly, and then the small ones are all that is left. Expand first, cancel, and only then drop what is left over.
- **“Expand \((z+a)^{-2}\) directly.”** The rule needs 1 plus something small. Write \(z^{-2}(1+a/z)^{-2}\) first.

## [copy] In your notebook | drawings first, then the why
### Source to field point
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="155" viewBox="0 0 330 176" role="img" aria-label="Origin O, a charge at the source point r prime, and the field point r. The separation r minus r prime runs from the source to the field point" font-size="14" fill="var(--ink)"><path d="M36 146L172.8 137.3" stroke="var(--muted)" stroke-width="1.6"/><path d="M180 136.8L171.3 141.1L170.8 133.6Z" fill="var(--muted)"/><path d="M36 146L258.5 41.5" stroke="var(--muted)" stroke-width="1.6"/><path d="M265 38.4L258.5 45.6L255.2 38.8Z" fill="var(--muted)"/><path d="M199 127L260.6 47.9" stroke="var(--move)" stroke-width="2.6"/><path d="M266 41L262.9 52.5L255.6 46.8Z" fill="var(--move)"/><circle cx="36" cy="146" r="2.6" fill="var(--ink)"/><text x="22" y="160">O</text><circle cx="192" cy="136" r="10" fill="var(--kaki)"/><text x="192" y="140.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">+</text><circle cx="270" cy="36" r="4" fill="var(--ink)"/><text x="112" y="160" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">r</tspan>′</text><text x="142" y="84" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">r</tspan></text><text x="246" y="98" fill="var(--move)" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">r</tspan> − <tspan font-weight="700">r</tspan>′</text><text x="192" y="166" fill="var(--muted)" text-anchor="middle" font-size="13">source</text><text x="270" y="22" fill="var(--muted)" text-anchor="middle" font-size="13">field point</text></svg>

vector :: \(\mathbf{r}-\mathbf{r}'\) = field point − source point
distance :: its length, written \(r\) in field formulas
direction :: \(\hat{\mathbf{r}},\) from the source outward
why :: a field formula always asks: from which charge, to which point?

### Slices
<svg xmlns="http://www.w3.org/2000/svg" width="344" height="136" viewBox="0 0 344 136" role="img" aria-label="Three ways to slice: a thin spherical shell of radius r and thickness dr, a flat ring of radius r and width dr, and a band on a sphere at angle theta" font-size="13.5" fill="var(--ink)"><circle cx="56" cy="56" r="44" fill="var(--move)" fill-opacity="0.22" stroke="var(--move)" stroke-width="1.6"/><circle cx="56" cy="56" r="36" fill="var(--surface)" stroke="var(--move)" stroke-width="1.6"/><path d="M56 56L26.5 35.5" stroke="var(--ink)" stroke-width="1.2"/><circle cx="56" cy="56" r="2" fill="var(--ink)"/><text x="47" y="38" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan></text><text x="56" y="124" fill="var(--muted)" text-anchor="middle">thin shell</text><circle cx="172" cy="56" r="46" fill="none" stroke="var(--ink)" stroke-width="1.4"/><circle cx="172" cy="56" r="32" fill="var(--move)" fill-opacity="0.22" stroke="var(--move)" stroke-width="1.6"/><circle cx="172" cy="56" r="24" fill="var(--surface)" stroke="var(--move)" stroke-width="1.6"/><path d="M172 56L191.2 41.6" stroke="var(--ink)" stroke-width="1.2"/><circle cx="172" cy="56" r="2" fill="var(--ink)"/><text x="178" y="45" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan></text><text x="172" y="124" fill="var(--muted)" text-anchor="middle">flat ring</text><circle cx="286" cy="56" r="46" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M286 56L286 4" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><path d="M254 22.9A32 6.5 0 0 0 318 22.9A46 46 0 0 1 324.1 30.3A38.1 8 0 0 1 247.9 30.3A46 46 0 0 1 254 22.9Z" fill="var(--move)" stroke="var(--move)" stroke-width="1.5" fill-opacity="0.22"/><path d="M286 56L321.2 26.4" stroke="var(--ink)" stroke-width="1.2"/><path d="M286 43A13 13 0 0 1 296 47.6" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="302" y="69" text-anchor="middle"><tspan font-style="italic">θ</tspan></text><circle cx="286" cy="56" r="2" fill="var(--ink)"/><text x="286" y="124" fill="var(--muted)" text-anchor="middle">band on a sphere</text></svg>

shell :: \(dV=4\pi r^2\,dr\)
ring :: \(dA=2\pi r\,dr\)
band :: \(dA=2\pi R^2\sin\theta\,d\theta\)
tube :: \(dV=2\pi rL\,dr\)
why :: area times thickness, and the density is constant on the slice

### Approximations and limits
<svg xmlns="http://www.w3.org/2000/svg" width="282" height="164" viewBox="0 0 320 186" role="img" aria-label="The curve of (1 + x) to the power minus 2 and the straight line 1 minus 2x touch at x = 0 and stay close only while x is small" font-size="13" fill="var(--ink)"><rect x="100.5" y="22" width="44.3" height="134" fill="var(--move)" fill-opacity="0.13"/><path d="M34 156H300M122.7 156V22" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M40.7 26.1L49.1 40.6L57.6 52.8L66.1 63.1L74.6 72L83.1 79.7L95.9 89.3L108.6 97.3L117.1 101.8L125.6 105.8L138.4 111.1L155.4 116.9L172.4 121.6L193.6 126.4L214.8 130.3L240.3 134L265.8 137L295.6 139.7" fill="none" stroke="var(--ink)" stroke-width="2.2"/><path d="M40.7 66.3L233.5 156" stroke="var(--move)" stroke-width="2.2"/><circle cx="122.7" cy="104.5" r="3.6" fill="var(--ink)"/><text x="202.5" y="118.9" fill="var(--ink)" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">(1 + <tspan font-style="italic">x</tspan>)<tspan dy="-0.44em" font-size="75%">−2</tspan></text><text x="202.5" y="150.8" fill="var(--move)" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">1 − 2<tspan font-style="italic">x</tspan></text><text x="122.7" y="174" fill="var(--muted)" text-anchor="middle">0</text><text x="300" y="174" fill="var(--muted)" text-anchor="end"><tspan font-style="italic">x</tspan></text><text x="151.5" y="32" fill="var(--move)" font-size="12.5">good only while |<tspan font-style="italic">x</tspan>| is small</text></svg>

rule :: \((1+x)^n\approx1+nx,\) \(|x|\ll1\)
how :: factor out the large quantity, then expand
far away :: \(E\to kQ/r^2\)
very large :: the infinite line or the infinite sheet

## [practice] Check yourself | try first, then open the answer

? A charge sits at \((2,0,1)\) m. For the field point \((2,3,5)\) m, find the separation vector, the distance and the unit vector \(\hat{\mathbf{r}}.\) | the worked example of this section
: Field point minus source point: \((2,3,5)-(2,0,1)=(0,3,4)\) m. The distance is \(\sqrt{0+9+16}=5\) m.

Divide by the length: \(\hat{\mathbf{r}}=(0,\,0.6,\,0.8).\) Check: \(0.6^2+0.8^2=1.\)

? A disk of radius \(R\) has surface charge density \(\sigma=\sigma_0(1-r/R).\) Find its total charge. What fraction is this of a uniform disk with density \(\sigma_0?\) | the ball in this section, one dimension down
: The density depends only on \(r,\) so use flat rings, \(dA=2\pi r\,dr{:}\) \[\begin{aligned}Q&= \int_0^R\sigma_0\Big(1-\frac rR\Big)2\pi r\,dr\\ &= 2\pi\sigma_0\Big(\frac{R^2}{2}-\frac{R^2}{3}\Big)\\ &= \frac{\pi\sigma_0R^2}{3}\end{aligned}\]

A uniform disk would carry \(\pi\sigma_0R^2,\) so this is **one third** of it. That is sensible: most of the area lies near the rim, where the density is small.

? On its axis a charged ring has the field \(\cfrac{kQz}{(z^2+R^2)^{3/2}}\) (section 5). Show that for \(z\gg R\) it is \(\cfrac{kQ}{z^2}\Big(1-\cfrac{3R^2}{2z^2}\Big).\) How far away is the point-charge formula good to 1%? | the binomial approximation
: Factor \(z^2\) out of the bracket: \((z^2+R^2)^{3/2}=z^3(1+R^2/z^2)^{3/2}.\) The field becomes \[\begin{aligned}&\frac{kQ}{z^2}\Big(1+\frac{R^2}{z^2}\Big)^{-3/2}\\ &\quad\approx\frac{kQ}{z^2}\Big(1-\frac{3R^2}{2z^2}\Big)\end{aligned}\]

The correction is 1% when \(\cfrac{3R^2}{2z^2}=0.01,\) that is \(z=\sqrt{150}\,R\approx\) **12 R**. Check with the exact formula at \(z=12.2R{:}\) it is 0.990 of the point-charge value.

**思路** 这类近似的价值在于能说清“多远才算远”。修正项按 \(R^2/z^2\) 减小，所以距离增大到 10 倍，误差就缩小到百分之一。
