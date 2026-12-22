=== Part 2 · Purcell 2.8–2.17 | Divergence and curl

# The divergence | Purcell 2.8 and 2.10 · Schey chapter II · how much flows out of each point

## Outflow per unit volume | Purcell 2.8 and 2.10
Watch a small region in flowing water. If more water comes out than goes in, there must be a tap inside. The **divergence** measures this net outflow, at every point of a field.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="170" viewBox="0 0 330 170" role="img" aria-label="A small box of width delta x. A short arrow enters the left face and a longer one leaves the right face" font-size="14" fill="var(--ink)"><rect x="108" y="24" width="114" height="100" fill="var(--move2)" fill-opacity="0.14" stroke="var(--move2)" stroke-width="1.6"/><path d="M42 74L96.2 74" stroke="var(--move)" stroke-width="2.6"/><path d="M105 74L94 78.6L94 69.4Z" fill="var(--move)"/><path d="M225 74L313.2 74" stroke="var(--move)" stroke-width="2.6"/><path d="M322 74L311 78.6L311 69.4Z" fill="var(--move)"/><text x="62" y="60" fill="var(--move)" text-anchor="middle"><tspan font-style="italic">F</tspan><tspan dy="0.28em" font-size="75%">x</tspan><tspan dy="-0.21em">(</tspan><tspan font-style="italic">x</tspan>)</text><text x="276" y="60" fill="var(--move)" text-anchor="middle"><tspan font-style="italic">F</tspan><tspan dy="0.28em" font-size="75%">x</tspan><tspan dy="-0.21em">(</tspan><tspan font-style="italic">x</tspan>+Δ<tspan font-style="italic">x</tspan>)</text><text x="165" y="80" text-anchor="middle" font-size="15">Δ<tspan font-style="italic">V</tspan></text><path d="M108 142L222 142M108 147L108 137M222 147L222 137" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="165" y="162" fill="var(--muted)" text-anchor="middle">Δ<tspan font-style="italic">x</tspan></text></svg>
!cap More leaves through the right face than enters through the left one. The difference is the net outflow in the \(x\) direction.

Take a small volume \(\Delta V\) around the point, find the flux out of its surface, and divide by \(\Delta V.\) Then let the volume shrink to the point. What you get is a number. It is positive where the field starts, at a **source**, and negative where it ends, at a **sink**.

A small box turns this into a formula. The two faces perpendicular to \(x\) have the area \(\Delta y\,\Delta z,\) and together they let out \[\begin{aligned}&\big[F_x(x+\Delta x)-F_x(x)\big]\Delta y\,\Delta z\\ &\quad\approx\frac{\partial F_x}{\partial x}\,\Delta V\end{aligned}\] The other two pairs of faces do the same for \(y\) and \(z.\) Add the three and divide by \(\Delta V{:}\)

!copy \(\nabla\cdot\mathbf{F}=\cfrac{\partial F_x}{\partial x}+\cfrac{\partial F_y}{\partial y}+\cfrac{\partial F_z}{\partial z}\)

### Worked example: Three fields
\(\mathbf{F}=(x,\,y,\,z){:}\) each component grows by 1 per unit of length in its own direction. So the divergence is \(1+1+1=3,\) the same everywhere.

\(\mathbf{F}=(x^2,\ 3xz^2,\ -2xz){:}\) the \(x\) component gives \(2x.\) The \(y\) component does not depend on \(y\) and gives 0. The \(z\) component gives \(-2x.\) The sum is 0.

\(\mathbf{F}=(y,\,0,\,0){:}\) the \(x\) component does not depend on \(x,\) so the divergence is 0. The arrows change from row to row, but nothing changes along each arrow.

### 讲解: 小盒子净流出了多少
把向量场想成水流。在某一点周围取一个很小的盒子，算一下每秒从盒子里净流出多少水，再除以盒子的体积：这就是这一点的**散度**。净流出说明这里有“水龙头”（源），散度为正；净流入说明这里有“下水口”（汇），散度为负。

直角坐标公式的来历就在图里：左面流进来 \(F_x(x)\text{，}\)右面流出去 \(F_x(x+\Delta x)\text{，}\)差值就是 \(\partial F_x/\partial x\) 乘以体积。三个方向加起来，就是三项偏导之和。

第三个例子很重要：\(\mathbf{F}=(y,0,0)\) 的箭头一排比一排长，看起来“在变”，但散度是零。散度只关心**沿着箭头方向**的变化\(\text{（}F_x\) 随 \(x\) 怎么变），不关心横向的变化。横向的变化，到第 8 节的旋度里才算数。

## Radial fields | Purcell 2.8
The arrows of a point charge seem to spread out everywhere. Is there a source at every point? To decide, compare what goes into a thin shell with what comes out.

<svg xmlns="http://www.w3.org/2000/svg" width="336" height="176" viewBox="0 0 336 176" role="img" aria-label="Two nearby spheres around a point. The outer one has a larger area, so what matters is the field times the area, not the field alone" font-size="14" fill="var(--ink)"><circle cx="104" cy="88" r="78" fill="var(--move)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="1.4"/><circle cx="104" cy="88" r="56" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><path d="M128 78.1L146.2 70.7" stroke="var(--move)" stroke-width="2.2"/><path d="M152.1 68.2L146 74.4L143.4 68.2Z" fill="var(--move)"/><path d="M178.9 57.2L188.5 53.3" stroke="var(--move)" stroke-width="1.7"/><path d="M193.7 51.1L188.4 56.5L186.1 51.1Z" fill="var(--move)"/><path d="M114 64L121.6 45.9" stroke="var(--move)" stroke-width="2.2"/><path d="M124 40L124 48.7L117.8 46.1Z" fill="var(--move)"/><path d="M135.2 13.2L139.2 3.7" stroke="var(--move)" stroke-width="1.7"/><path d="M141.4 -1.5L141.4 6.1L136 3.8Z" fill="var(--move)"/><path d="M94.1 64L86.7 45.8" stroke="var(--move)" stroke-width="2.2"/><path d="M84.2 39.9L90.4 46L84.2 48.6Z" fill="var(--move)"/><path d="M73.2 13.1L69.3 3.5" stroke="var(--move)" stroke-width="1.7"/><path d="M67.1 -1.7L72.5 3.6L67.1 5.9Z" fill="var(--move)"/><path d="M80 78L61.9 70.4" stroke="var(--move)" stroke-width="2.2"/><path d="M56 68L64.7 68L62.1 74.2Z" fill="var(--move)"/><path d="M29.2 56.8L19.7 52.8" stroke="var(--move)" stroke-width="1.7"/><path d="M14.5 50.6L22.1 50.6L19.8 56Z" fill="var(--move)"/><path d="M80 97.9L61.8 105.3" stroke="var(--move)" stroke-width="2.2"/><path d="M55.9 107.8L62 101.6L64.6 107.8Z" fill="var(--move)"/><path d="M29.1 118.8L19.5 122.7" stroke="var(--move)" stroke-width="1.7"/><path d="M14.3 124.9L19.6 119.5L21.9 124.9Z" fill="var(--move)"/><path d="M94 112L86.4 130.1" stroke="var(--move)" stroke-width="2.2"/><path d="M84 136L84 127.3L90.2 129.9Z" fill="var(--move)"/><path d="M72.8 162.8L68.8 172.3" stroke="var(--move)" stroke-width="1.7"/><path d="M66.6 177.5L66.6 169.9L72 172.2Z" fill="var(--move)"/><path d="M113.9 112L121.3 130.2" stroke="var(--move)" stroke-width="2.2"/><path d="M123.8 136.1L117.6 130L123.8 127.4Z" fill="var(--move)"/><path d="M134.8 162.9L138.7 172.5" stroke="var(--move)" stroke-width="1.7"/><path d="M140.9 177.7L135.5 172.4L140.9 170.1Z" fill="var(--move)"/><path d="M128 98L146.1 105.6" stroke="var(--move)" stroke-width="2.2"/><path d="M152 108L143.3 108L145.9 101.8Z" fill="var(--move)"/><path d="M178.8 119.2L188.3 123.2" stroke="var(--move)" stroke-width="1.7"/><path d="M193.5 125.4L185.9 125.4L188.2 120Z" fill="var(--move)"/><circle cx="104" cy="88" r="3" fill="var(--ink)"/><text x="214" y="66">in: 4π<tspan font-style="italic">r</tspan>² <tspan font-style="italic">F</tspan><tspan dy="0.28em" font-size="75%">r</tspan><tspan dy="-0.21em">(</tspan><tspan font-style="italic">r</tspan>)</text><text x="214" y="92">out: the same at</text><text x="214" y="110"><tspan font-style="italic">r</tspan> + <tspan font-style="italic">dr</tspan></text><text x="214" y="40" fill="var(--move)" font-size="13">thin shell</text></svg>
!cap The outer sphere is larger, so what has to be compared is field times area.

The shell between \(r\) and \(r+dr\) has the volume \(4\pi r^2\,dr.\) What flows through a sphere is field times area, \(4\pi r^2F_r,\) and the net outflow is the change of this product. Divide by the volume, and you have the first formula below. On a cylinder the area grows as \(r\) instead of \(r^2,\) which gives the second.

For a point charge \(r^2E_r=kq\) is constant, so \(\nabla\cdot\mathbf{E}=0\) at every point with \(r>0.\) The field gets weaker exactly as fast as the area grows. All of the flux starts at the single point \(r=0.\) Inside a uniformly charged ball it is different: \(E_r=kQr/R^3\) gives \(\nabla\cdot\mathbf{E}=3kQ/R^3,\) the same everywhere, because there is charge everywhere.

!copy Spherical: \(\nabla\cdot(F_r\,\hat{\mathbf{r}})=\cfrac{1}{r^2}\cfrac{d}{dr}\big(r^2F_r\big)\)

!copy Cylindrical: \(\nabla\cdot(F_r\,\hat{\mathbf{r}})=\cfrac1r\cfrac{d}{dr}\big(rF_r\big)\)

| Coordinates | All the terms of \(\nabla\cdot\mathbf{F}\) |  |  |
|---|---|---|---|
| cylindrical | \(\cfrac1r\cfrac{\partial(rF_r)}{\partial r}\) | \(+\cfrac1r\cfrac{\partial F_\phi}{\partial\phi}\) | \(+\cfrac{\partial F_z}{\partial z}\) |
| spherical | \(\cfrac{1}{r^2}\cfrac{\partial(r^2F_r)}{\partial r}\) | \(+\cfrac{1}{r\sin\theta}\cfrac{\partial(\sin\theta\,F_\theta)}{\partial\theta}\) | \(+\cfrac{1}{r\sin\theta}\cfrac{\partial F_\phi}{\partial\phi}\) |

### 讲解: 比较的是“场乘面积”
球对称的场最常见，记住这一个公式就够用了：\(\frac{1}{r^2}\frac{d}{dr}(r^2F_r)\text{。}\)它的来历和直角坐标一样：取一层薄球壳，外表面面积 \(4\pi(r+dr)^2\) 比内表面大，所以要比较的是“场乘面积” \(r^2F_r\) 的变化，而不是 \(F_r\) 本身的变化。

点电荷的场在 \(r>0\) 处散度为零：场虽然在减弱，但面积按 \(r^2\) 增大，正好抵消，通过每层球面的通量都一样。所有通量都来自原点那一个点，那里散度“无穷大”。Purcell 2.26 用 δ 函数描述这件事，了解即可。

有一个错误非常常见：在球坐标、柱坐标里，散度**不是**各分量对各坐标求偏导再相加。完整公式不必背，用的时候查得到，但要会用，尤其是只有 \(F_r\) 的情况。

## Common confusions | why each one is tempting
- **“The arrows get shorter outward, so the divergence is negative.”** The area grows at the same time. What counts is field times area, and for a \(1/r^2\) field it stays the same.
- **“Arrows of different lengths mean a divergence.”** Only change *along* the arrows counts. In \((y,\,0,\,0)\) the rows differ from each other, but nothing changes along a row.
- **“In spherical coordinates it is just \(\partial F_r/\partial r\) plus two more such terms.”** It looks like the Cartesian formula. But the faces of a small box grow with \(r,\) and the extra factors take care of that.

## [copy] In your notebook | drawings first, then the why
### Divergence
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="150" viewBox="0 0 330 170" role="img" aria-label="A small box of width delta x. A short arrow enters the left face and a longer one leaves the right face" font-size="14" fill="var(--ink)"><rect x="108" y="24" width="114" height="100" fill="var(--move2)" fill-opacity="0.14" stroke="var(--move2)" stroke-width="1.6"/><path d="M42 74L96.2 74" stroke="var(--move)" stroke-width="2.6"/><path d="M105 74L94 78.6L94 69.4Z" fill="var(--move)"/><path d="M225 74L313.2 74" stroke="var(--move)" stroke-width="2.6"/><path d="M322 74L311 78.6L311 69.4Z" fill="var(--move)"/><text x="62" y="60" fill="var(--move)" text-anchor="middle"><tspan font-style="italic">F</tspan><tspan dy="0.28em" font-size="75%">x</tspan><tspan dy="-0.21em">(</tspan><tspan font-style="italic">x</tspan>)</text><text x="276" y="60" fill="var(--move)" text-anchor="middle"><tspan font-style="italic">F</tspan><tspan dy="0.28em" font-size="75%">x</tspan><tspan dy="-0.21em">(</tspan><tspan font-style="italic">x</tspan>+Δ<tspan font-style="italic">x</tspan>)</text><text x="165" y="80" text-anchor="middle" font-size="15">Δ<tspan font-style="italic">V</tspan></text><path d="M108 142L222 142M108 147L108 137M222 147L222 137" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="165" y="162" fill="var(--muted)" text-anchor="middle">Δ<tspan font-style="italic">x</tspan></text></svg>

means :: net outflow per unit volume
Cartesian :: \(\partial_xF_x+\partial_yF_y+\partial_zF_z\)
sign :: + source, − sink
look for :: change along the arrows

### Radial fields
<svg xmlns="http://www.w3.org/2000/svg" width="296" height="155" viewBox="0 0 336 176" role="img" aria-label="Two nearby spheres around a point. The outer one has a larger area, so what matters is the field times the area, not the field alone" font-size="14" fill="var(--ink)"><circle cx="104" cy="88" r="78" fill="var(--move)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="1.4"/><circle cx="104" cy="88" r="56" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><path d="M128 78.1L146.2 70.7" stroke="var(--move)" stroke-width="2.2"/><path d="M152.1 68.2L146 74.4L143.4 68.2Z" fill="var(--move)"/><path d="M178.9 57.2L188.5 53.3" stroke="var(--move)" stroke-width="1.7"/><path d="M193.7 51.1L188.4 56.5L186.1 51.1Z" fill="var(--move)"/><path d="M114 64L121.6 45.9" stroke="var(--move)" stroke-width="2.2"/><path d="M124 40L124 48.7L117.8 46.1Z" fill="var(--move)"/><path d="M135.2 13.2L139.2 3.7" stroke="var(--move)" stroke-width="1.7"/><path d="M141.4 -1.5L141.4 6.1L136 3.8Z" fill="var(--move)"/><path d="M94.1 64L86.7 45.8" stroke="var(--move)" stroke-width="2.2"/><path d="M84.2 39.9L90.4 46L84.2 48.6Z" fill="var(--move)"/><path d="M73.2 13.1L69.3 3.5" stroke="var(--move)" stroke-width="1.7"/><path d="M67.1 -1.7L72.5 3.6L67.1 5.9Z" fill="var(--move)"/><path d="M80 78L61.9 70.4" stroke="var(--move)" stroke-width="2.2"/><path d="M56 68L64.7 68L62.1 74.2Z" fill="var(--move)"/><path d="M29.2 56.8L19.7 52.8" stroke="var(--move)" stroke-width="1.7"/><path d="M14.5 50.6L22.1 50.6L19.8 56Z" fill="var(--move)"/><path d="M80 97.9L61.8 105.3" stroke="var(--move)" stroke-width="2.2"/><path d="M55.9 107.8L62 101.6L64.6 107.8Z" fill="var(--move)"/><path d="M29.1 118.8L19.5 122.7" stroke="var(--move)" stroke-width="1.7"/><path d="M14.3 124.9L19.6 119.5L21.9 124.9Z" fill="var(--move)"/><path d="M94 112L86.4 130.1" stroke="var(--move)" stroke-width="2.2"/><path d="M84 136L84 127.3L90.2 129.9Z" fill="var(--move)"/><path d="M72.8 162.8L68.8 172.3" stroke="var(--move)" stroke-width="1.7"/><path d="M66.6 177.5L66.6 169.9L72 172.2Z" fill="var(--move)"/><path d="M113.9 112L121.3 130.2" stroke="var(--move)" stroke-width="2.2"/><path d="M123.8 136.1L117.6 130L123.8 127.4Z" fill="var(--move)"/><path d="M134.8 162.9L138.7 172.5" stroke="var(--move)" stroke-width="1.7"/><path d="M140.9 177.7L135.5 172.4L140.9 170.1Z" fill="var(--move)"/><path d="M128 98L146.1 105.6" stroke="var(--move)" stroke-width="2.2"/><path d="M152 108L143.3 108L145.9 101.8Z" fill="var(--move)"/><path d="M178.8 119.2L188.3 123.2" stroke="var(--move)" stroke-width="1.7"/><path d="M193.5 125.4L185.9 125.4L188.2 120Z" fill="var(--move)"/><circle cx="104" cy="88" r="3" fill="var(--ink)"/><text x="214" y="66">in: 4π<tspan font-style="italic">r</tspan>² <tspan font-style="italic">F</tspan><tspan dy="0.28em" font-size="75%">r</tspan><tspan dy="-0.21em">(</tspan><tspan font-style="italic">r</tspan>)</text><text x="214" y="92">out: the same at</text><text x="214" y="110"><tspan font-style="italic">r</tspan> + <tspan font-style="italic">dr</tspan></text><text x="214" y="40" fill="var(--move)" font-size="13">thin shell</text></svg>

sphere :: \(\cfrac{1}{r^2}\cfrac{d}{dr}(r^2F_r)\)
cylinder :: \(\cfrac1r\cfrac{d}{dr}(rF_r)\)
why :: compare field × area on the two sides of a thin shell
point charge :: 0 for every \(r>0\)

## [practice] Check yourself | try first, then open the answer

? Find the divergence of (a) \((xy,\ 2yz,\ 3zx);\) (b) \((-y,\ x,\ 0);\) (c) \((x^2,\ -2xy,\ 0).\) Where in (a) is there a source and where a sink? | the Cartesian formula
: (a) \(y+2z+3x.\) (b) \(0+0=0.\) (c) \(2x-2x=0.\)

In (a) the points with \(3x+y+2z>0\) are sources and those with \(3x+y+2z<0\) are sinks. On the plane between them the divergence is zero.

? Test the definition on \(\mathbf{F}=(x^2,\,0,\,0).\) Take the box \(1\le x\le1.1,\) \(0\le y\le1,\) \(0\le z\le1.\) Find the flux out of it, divide by its volume, and compare with \(\nabla\cdot\mathbf{F}.\) | outflow per unit volume
: Only the faces at \(x=1.1\) and \(x=1\) count: the flux is \(1.1^2-1^2=0.21.\) The volume is 0.1, so the outflow per volume is **2.1**.

The formula gives \(\nabla\cdot\mathbf{F}=2x,\) which is 2.0 on the left face and 2.2 on the right face. At the center it is exactly 2.1.

**思路** 盒子有一定厚度时，算出来的是盒子里散度的平均值。盒子缩小到一点，就得到那一点的散度。

? For which power \(n\) does \(\mathbf{F}=r^n\,\hat{\mathbf{r}}\) have zero divergence for \(r>0,\) (a) in spherical coordinates; (b) in cylindrical coordinates? What fields are these? | radial fields
: (a) \(\cfrac{1}{r^2}\cfrac{d}{dr}\big(r^{n+2}\big)=(n+2)\,r^{n-1},\) zero for \(n=-2{:}\) the field of a point charge.

(b) \(\cfrac1r\cfrac{d}{dr}\big(r^{n+1}\big)=(n+1)\,r^{n-1},\) zero for \(n=-1{:}\) the field of a line of charge.

Each field falls exactly as fast as the area grows.
