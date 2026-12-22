=== Part 3 · Purcell 1.9–1.15 | Gauss's law and field energy

# Flux | Purcell 1.9–1.10 · Schey pages 11–37 · how much field passes through a surface

## Flux through a surface | Purcell 1.9
Hold a hoop in a stream. How much water passes through depends on the speed, on the size of the hoop, and on how you tilt it. **Flux** is the same idea for the electric field, although nothing really flows.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="176" viewBox="0 0 330 176" role="img" aria-label="Parallel field lines crossing a flat patch seen edge on. The normal n-hat makes an angle theta with the field" font-size="14" fill="var(--ink)"><path d="M18 28L305.6 28" stroke="var(--move)" stroke-width="1.4"/><path d="M312 28L304 31.4L304 24.6Z" fill="var(--move)"/><path d="M18 60L305.6 60" stroke="var(--move)" stroke-width="1.4"/><path d="M312 60L304 63.4L304 56.6Z" fill="var(--move)"/><path d="M18 92L305.6 92" stroke="var(--move)" stroke-width="1.4"/><path d="M312 92L304 95.4L304 88.6Z" fill="var(--move)"/><path d="M18 124L305.6 124" stroke="var(--move)" stroke-width="1.4"/><path d="M312 124L304 127.4L304 120.6Z" fill="var(--move)"/><path d="M18 156L305.6 156" stroke="var(--move)" stroke-width="1.4"/><path d="M312 156L304 159.4L304 152.6Z" fill="var(--move)"/><path d="M134.4 41.2L205.6 142.8" stroke="var(--move2)" stroke-width="6"/><path d="M170 92L224.1 54.1" stroke="var(--ink)" stroke-width="2.4"/><path d="M230.6 49.6L224.8 58.7L220 51.9Z" fill="var(--ink)"/><path d="M204 92A34 34 0 0 0 197.9 72.5" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="214" y="83" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">θ</tspan></text><text x="242.8" y="47.8" fill="var(--ink)" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">n</tspan></text><path d="M239.4 38.5L242.8 35.1L246.2 38.5" fill="none" stroke="var(--ink)" stroke-width="1.6"/><text x="300" y="20" fill="var(--move)" text-anchor="middle" font-size="15"><tspan font-weight="700">E</tspan></text><text x="110" y="146" fill="var(--move2)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">area <tspan font-style="italic">A</tspan></text></svg>
!cap Only the part of \(\mathbf{E}\) along \(\hat{\mathbf{n}},\) \(E\cos\theta,\) carries field through the patch.

The tilt is measured by the **normal** \(\hat{\mathbf{n}},\) the direction straight out of the surface. Only the part of \(\mathbf{E}\) along the normal, \(E\cos\theta,\) passes through. It is convenient to give area a direction too: \(d\mathbf{A}=\hat{\mathbf{n}}\,dA.\) The flux is then \(\int\mathbf{E}\cdot d\mathbf{A}.\) For a uniform field and a flat patch it is simply \(EA\cos\theta.\)

A **closed** surface is one that has an inside, such as a sphere or a box. Its normal always points outward, so lines that leave count as positive and lines that enter as negative. In pictures, the flux is the number of field lines through the surface.

!copy \(\Phi=\displaystyle\int_S\mathbf{E}\cdot d\mathbf{A};\) uniform field, flat patch: \(\Phi=EA\cos\theta\)

### Worked example: \(E=300\) N/C through a 0.20 m × 0.10 m patch whose normal is \(60^\circ\) from \(\mathbf{E}\)
The field is uniform and the patch is flat, so \(\Phi=EA\cos\theta.\) The area is \(0.20\times0.10=0.020\ \text{m}^2,\) and the angle is already measured from the normal. So \(\Phi=(300)(0.020)\cos60^\circ=3.0\ \text{N·m}^2/\text{C}.\)

A patch that faces the field squarely would catch twice as much.

### 讲解: 通量就是穿过这个面的线数
通量的直观意思是“**有多少条电场线穿过这个面**”。前面说过线的密度正比于 \(E\text{，}\)所以穿过的线数正比于 \(E\) 乘面积。

面倾斜时，穿过它的线变少：只有垂直于面的那个分量 \(E\cos\theta\) 才算“穿过”，平行于面的分量只是贴着面擦过去。\(\theta=0\) 时通量最大，\(\theta=90^\circ\) 时为零。点积 \(\mathbf{E}\cdot d\mathbf{A}\) 正好就是 \(E\cos\theta\,dA\text{。}\)

对**闭合曲面**（像气球那样把一块空间包起来的面），规定法向朝外。通量为正，表示净有电场线从里面穿出来；为负，表示净有电场线穿进去。

Schey 第 II 章前半花了很多篇幅讲单位法向量和曲面积分，可以配合着读。这门课里绝大多数通量积分都不需要真的去积，第 7 节会看到原因。

## The flux of a point charge | Purcell 1.10
The rest of this unit rests on one surprising fact. Wrap a point charge in a closed surface of any size and shape, and the flux is always the same.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="194" viewBox="0 0 330 194" role="img" aria-label="A narrow cone of field lines from a point charge cut by a small sphere, and by a larger tilted surface. The same lines pass through both cuts" font-size="14" fill="var(--ink)"><path d="M47.7 94.9L307.5 150.1" stroke="var(--move)" stroke-width="1.4"/><path d="M313.8 151.5L305.2 153.1L306.6 146.5Z" fill="var(--move)"/><path d="M47.9 93.5L312.1 121.2" stroke="var(--move)" stroke-width="1.4"/><path d="M318.4 121.9L310.1 124.4L310.8 117.7Z" fill="var(--move)"/><path d="M48 92L313.6 92" stroke="var(--move)" stroke-width="1.4"/><path d="M320 92L312 95.4L312 88.6Z" fill="var(--move)"/><path d="M47.9 90.5L312.1 62.8" stroke="var(--move)" stroke-width="1.4"/><path d="M318.4 62.1L310.8 66.3L310.1 59.6Z" fill="var(--move)"/><path d="M47.7 89.1L307.5 33.9" stroke="var(--move)" stroke-width="1.4"/><path d="M313.8 32.5L306.6 37.5L305.2 30.9Z" fill="var(--move)"/><path d="M133.5 122.4A104 104 0 0 0 133.5 61.6" fill="none" stroke="var(--move2)" stroke-width="3"/><text x="136" y="38" fill="var(--move2)" text-anchor="middle" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">area ∝ <tspan font-style="italic">r</tspan>²</text><text x="128" y="152" fill="var(--move)" text-anchor="middle" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">E</tspan> ∝ 1/<tspan font-style="italic">r</tspan>²</text><path d="M202.2 40L269.8 144" stroke="var(--plum)" stroke-width="3"/><text x="326" y="170" fill="var(--plum)" text-anchor="end" font-size="12.5">tilted: larger area,</text><text x="326" y="186" fill="var(--plum)" text-anchor="end" font-size="12.5">but only <tspan font-style="italic">E</tspan> cos <tspan font-style="italic">θ</tspan> counts</text><circle cx="34" cy="92" r="12" fill="var(--kaki)"/><text x="34" y="97" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text></svg>
!cap A thin cone of field lines passes through every surface that cuts it, near or far, straight or tilted.

Start with a sphere centered on the charge. The field has the same size everywhere on it, so \[\Phi=\frac{kq}{r^2}\cdot4\pi r^2=4\pi kq=\frac{q}{\epsilon_0}\] The radius has canceled.

For any other shape, split space into thin cones that start at the charge. Farther out a cone covers a larger area, growing as \(r^2,\) while the field falls as \(1/r^2.\) A tilted cut is larger by \(1/\cos\theta,\) but it catches only \(E\cos\theta.\) So a cone carries the same flux through every surface that cuts it.

If the charge is outside, every line that enters also leaves, and the net flux is zero. All of this depends on the exact power 2 in Coulomb's law. With any other power the radius would not cancel.

!copy \(\displaystyle\oint\mathbf{E}\cdot d\mathbf{A}=\frac{q}{\epsilon_0}\) if \(q\) is inside, and \(0\) if it is outside

### Worked example: A charge of 1.0 nC inside a closed surface of any shape
You do not need the shape. The flux is \(\Phi=\cfrac{q}{\epsilon_0}=\cfrac{1.0\times10^{-9}}{8.85\times10^{-12}}=113\ \text{N·m}^2/\text{C}.\)

A second charge outside the surface would change the field on it, but not this number.

### 讲解: 半径消掉了，形状也无所谓
这一张卡片是高斯定律的心脏。在以电荷为中心的球面上，半径 \(r\) 完全消掉了：球越大，面积越大，但电场按 \(1/r^2\) 变弱，两者正好抵消。这**只对平方反比律成立**。如果库仑力是 \(1/r^{2.01}\text{，}\)通量就会随 \(r\) 变化，高斯定律就不成立了。

形状也无所谓。想象从电荷出发的很多细锥体，每个锥体里装着固定数量的电场线。不管曲面在哪里截断这个锥体、截面斜不斜，穿过截面的线都还是那么多。

电荷在外面时，电场线从一边进来、从另一边出去，进出相抵，净通量为零。

结论：**闭合曲面的通量只取决于里面装了多少电荷**，与曲面的形状、大小以及外面的电荷都无关。

## Common confusions | why each one is tempting
- **“\(\theta\) is the angle between the field and the surface.”** It is the angle with the normal. A field that grazes the surface has \(\theta=90^\circ\) and no flux.
- **“Zero flux means zero field.”** It means that as much comes in as goes out. A box in a uniform field has zero flux and a field everywhere.
- **“A bigger surface catches more flux.”** The field on it is weaker in the same proportion. Only the charge inside counts.
- **“A charge outside does nothing to the surface.”** It does change the field on the surface. Only its *net* flux is zero.

## [copy] In your notebook | drawings first, then the why
### Flux
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="155" viewBox="0 0 330 176" role="img" aria-label="Parallel field lines crossing a flat patch seen edge on. The normal n-hat makes an angle theta with the field" font-size="14" fill="var(--ink)"><path d="M18 28L305.6 28" stroke="var(--move)" stroke-width="1.4"/><path d="M312 28L304 31.4L304 24.6Z" fill="var(--move)"/><path d="M18 60L305.6 60" stroke="var(--move)" stroke-width="1.4"/><path d="M312 60L304 63.4L304 56.6Z" fill="var(--move)"/><path d="M18 92L305.6 92" stroke="var(--move)" stroke-width="1.4"/><path d="M312 92L304 95.4L304 88.6Z" fill="var(--move)"/><path d="M18 124L305.6 124" stroke="var(--move)" stroke-width="1.4"/><path d="M312 124L304 127.4L304 120.6Z" fill="var(--move)"/><path d="M18 156L305.6 156" stroke="var(--move)" stroke-width="1.4"/><path d="M312 156L304 159.4L304 152.6Z" fill="var(--move)"/><path d="M134.4 41.2L205.6 142.8" stroke="var(--move2)" stroke-width="6"/><path d="M170 92L224.1 54.1" stroke="var(--ink)" stroke-width="2.4"/><path d="M230.6 49.6L224.8 58.7L220 51.9Z" fill="var(--ink)"/><path d="M204 92A34 34 0 0 0 197.9 72.5" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="214" y="83" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">θ</tspan></text><text x="242.8" y="47.8" fill="var(--ink)" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">n</tspan></text><path d="M239.4 38.5L242.8 35.1L246.2 38.5" fill="none" stroke="var(--ink)" stroke-width="1.6"/><text x="300" y="20" fill="var(--move)" text-anchor="middle" font-size="15"><tspan font-weight="700">E</tspan></text><text x="110" y="146" fill="var(--move2)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">area <tspan font-style="italic">A</tspan></text></svg>

rule :: \(\Phi=\displaystyle\int\mathbf{E}\cdot d\mathbf{A};\) flat patch: \(EA\cos\theta\)
angle :: between \(\mathbf{E}\) and the normal
closed :: normal outward; out is +, in is −
means :: how many field lines pass through

### Point charge
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="171" viewBox="0 0 330 194" role="img" aria-label="A narrow cone of field lines from a point charge cut by a small sphere, and by a larger tilted surface. The same lines pass through both cuts" font-size="14" fill="var(--ink)"><path d="M47.7 94.9L307.5 150.1" stroke="var(--move)" stroke-width="1.4"/><path d="M313.8 151.5L305.2 153.1L306.6 146.5Z" fill="var(--move)"/><path d="M47.9 93.5L312.1 121.2" stroke="var(--move)" stroke-width="1.4"/><path d="M318.4 121.9L310.1 124.4L310.8 117.7Z" fill="var(--move)"/><path d="M48 92L313.6 92" stroke="var(--move)" stroke-width="1.4"/><path d="M320 92L312 95.4L312 88.6Z" fill="var(--move)"/><path d="M47.9 90.5L312.1 62.8" stroke="var(--move)" stroke-width="1.4"/><path d="M318.4 62.1L310.8 66.3L310.1 59.6Z" fill="var(--move)"/><path d="M47.7 89.1L307.5 33.9" stroke="var(--move)" stroke-width="1.4"/><path d="M313.8 32.5L306.6 37.5L305.2 30.9Z" fill="var(--move)"/><path d="M133.5 122.4A104 104 0 0 0 133.5 61.6" fill="none" stroke="var(--move2)" stroke-width="3"/><text x="136" y="38" fill="var(--move2)" text-anchor="middle" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">area ∝ <tspan font-style="italic">r</tspan>²</text><text x="128" y="152" fill="var(--move)" text-anchor="middle" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">E</tspan> ∝ 1/<tspan font-style="italic">r</tspan>²</text><path d="M202.2 40L269.8 144" stroke="var(--plum)" stroke-width="3"/><text x="326" y="170" fill="var(--plum)" text-anchor="end" font-size="12.5">tilted: larger area,</text><text x="326" y="186" fill="var(--plum)" text-anchor="end" font-size="12.5">but only <tspan font-style="italic">E</tspan> cos <tspan font-style="italic">θ</tspan> counts</text><circle cx="34" cy="92" r="12" fill="var(--kaki)"/><text x="34" y="97" fill="var(--surface)" text-anchor="middle" font-size="15" font-weight="700">+</text></svg>

inside :: \(q/\epsilon_0,\) any shape, any size
outside :: 0; what goes in comes out
why :: area grows as \(r^2,\) field falls as \(1/r^2\)

## [practice] Check yourself | try first, then open the answer

? A uniform field of 500 N/C points along \(+x.\) Find the flux through (a) a 0.20 m × 0.20 m square lying in the \(yz\) plane; (b) the same square turned until its normal makes \(40^\circ\) with \(x;\) (c) a closed cube of side 0.20 m. | the flat patch
: (a) The normal is along \(\mathbf{E}{:}\) \(\Phi=(500)(0.040)=20\ \text{N·m}^2/\text{C}.\)

(b) \(\Phi=20\cos40^\circ=15\ \text{N·m}^2/\text{C}.\)

(c) **0.** What enters one face leaves through the opposite one, and there is no charge inside. The field itself is not zero.

? (a) A charge \(q\) sits at the center of a cube. What is the flux through one face? (b) Now \(q\) sits at one corner of the cube. What is the flux through the whole cube, and through each face? | flux and symmetry
: (a) The whole cube catches \(q/\epsilon_0.\) Its six faces are alike, so each one gets \(\cfrac{q}{6\epsilon_0}.\)

(b) Stack eight equal cubes around that corner. Now \(q\) is at the center of a cube twice as large, and the eight small cubes share \(q/\epsilon_0\) equally. So our cube gets \(\cfrac{q}{8\epsilon_0}.\)

The three faces that meet at the corner contain the field lines from \(q.\) The field runs along them, so their flux is 0. The three far faces share the rest equally, \(\cfrac{q}{24\epsilon_0}\) each.

**思路** 不用积分，靠对称性和“拼大立方体”。电荷正好在角上时，可以想成一个极小的球，只有八分之一在立方体里。三个贴着顶点的面上，电场线是沿着面走的，所以没有通量。

? A charge \(q\) sits on the axis of a disk of radius \(R,\) a distance \(d\) from its center. Show that the flux through the disk is \(\cfrac{q}{2\epsilon_0}\Big(1-\cfrac{d}{\sqrt{d^2+R^2}}\Big),\) and check \(R\to\infty.\) | Purcell 1.15 · harder
: At distance \(s\) from the center of the disk the field is \(\cfrac{kq}{d^2+s^2},\) and the cosine of its angle with the normal is \(\cfrac{d}{\sqrt{d^2+s^2}}.\) Add up flat rings: \[\begin{aligned}\Phi&= \int_0^R\frac{kq\,d}{(d^2+s^2)^{3/2}}\,2\pi s\,ds\\ &= 2\pi kq\,d\Big[-\frac{1}{\sqrt{d^2+s^2}}\Big]_0^R\end{aligned}\]

With \(2\pi k=1/(2\epsilon_0)\) this is \(\cfrac{q}{2\epsilon_0}\Big(1-\cfrac{d}{\sqrt{d^2+R^2}}\Big).\)

For \(R\to\infty\) it is \(q/2\epsilon_0{:}\) an infinite plane catches exactly half of the lines, as it must.

**思路** 被积函数和带电圆盘在轴线上的场一模一样，所以积分不用重算。检查极限最快：无限大平面正好接住一半的电场线。
