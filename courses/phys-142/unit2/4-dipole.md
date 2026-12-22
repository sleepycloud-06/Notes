# The potential of a dipole | Purcell 2.7 · the field of a dipole in every direction

## Far from a dipole | Purcell 2.7
In Unit 1 you found the field of a dipole on two special lines. In a general direction, adding the two vectors would be a long calculation. With the potential it is a short one: add two numbers, then take the slope.

<svg xmlns="http://www.w3.org/2000/svg" width="300" height="204" viewBox="0 0 300 204" role="img" aria-label="A dipole at the origin pointing up the z axis. A point P is at distance r and angle theta from the axis. At P the unit vector r-hat points outward and theta-hat points toward larger theta" font-size="14" fill="var(--ink)"><path d="M92 196L92 12" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><text x="100" y="20" fill="var(--muted)"><tspan font-style="italic">z</tspan></text><path d="M92 142L199 52" stroke="var(--muted)" stroke-width="1.2"/><circle cx="92" cy="160" r="10" fill="var(--arrow)"/><text x="92" y="164.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">−</text><circle cx="92" cy="124" r="10" fill="var(--kaki)"/><text x="92" y="128.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">+</text><path d="M66 164L66 125.2" stroke="var(--move2)" stroke-width="2.4"/><path d="M66 118L69.8 127L62.2 127Z" fill="var(--move2)"/><text x="58" y="146" fill="var(--move2)" text-anchor="end" font-size="15"><tspan font-weight="700">p</tspan></text><path d="M92 98A44 44 0 0 1 125.7 113.7" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="112" y="92" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">θ</tspan></text><text x="158" y="104" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan></text><path d="M199 52L226.6 28.8" stroke="var(--move)" stroke-width="2.4"/><path d="M232.7 23.7L227.7 33.3L222.3 26.9Z" fill="var(--move)"/><path d="M199 52L222.2 79.6" stroke="var(--plum)" stroke-width="2.4"/><path d="M227.3 85.7L217.7 80.7L224.1 75.3Z" fill="var(--plum)"/><circle cx="199" cy="52" r="4" fill="var(--ink)"/><text x="192" y="42" text-anchor="end">P</text><text x="240.7" y="29.7" fill="var(--move)" font-size="14"><tspan font-weight="700">E</tspan><tspan dy="0.28em" font-size="75%">r</tspan></text><text x="235.3" y="95.7" fill="var(--plum)" font-size="14"><tspan font-weight="700">E</tspan><tspan dy="0.28em" font-size="75%">θ</tspan></text></svg>
!cap \(\theta\) is measured from \(\mathbf{p}\). \(\mathbf{E}_\theta\) points toward larger \(\theta\).

1. **Distances.** The charges \(\pm q\) sit at \(z=\pm l/2\), with \(p=ql\). For \(r\gg l\) they are \(r_\pm\approx r\mp\frac12l\cos\theta\) away.
2. **Potential.** \[\phi=kq\left(\frac1{r_+}-\frac1{r_-}\right)\approx kq\,\frac{l\cos\theta}{r^2}=\frac{kp\cos\theta}{r^2}\]
3. **Field,** from the spherical gradient: \[E_r=-\frac{\partial\phi}{\partial r},\qquad E_\theta=-\frac1r\,\frac{\partial\phi}{\partial\theta}\]
4. **Check** against Unit 1: on the axis, \(2kp/r^3\) along \(\mathbf{p}\). On the equator, \(kp/r^3\) along \(\hat{\boldsymbol{\theta}}=-\hat{\mathbf{z}}\), against \(\mathbf{p}\).

!copy \(\phi=\frac{kp\cos\theta}{r^2}=\frac{k\,\mathbf{p}\cdot\hat{\mathbf{r}}}{r^2}\)

!copy \(E_r=\frac{2kp\cos\theta}{r^3}\) and \(E_\theta=\frac{kp\sin\theta}{r^3}\)

### Worked example: A water molecule
The moment is \(p={6.1\times10^{-30}}\,\mathrm{C{\cdot}m}\). At a distance of 1.0 nm you are several times the size of the molecule away, so the formula for \(r\gg l\) is good enough. On the axis \[E=\frac{2kp}{r^3}={1.1\times10^{8}}\,\mathrm{V/m}\]

That is more than 30 times the field at which air breaks down. At such distances molecules notice each other very well.

### 讲解: 先算标量，再求导
第 1 单元我们只算了偶极子在两条特殊直线上的场。有了电势，任意方向一次就能算完：先算标量 \(\phi\)，再用球坐标的梯度求两个分量。

偶极子的电势按 \(1/r^2\) 衰减，比点电荷的 \(1/r\) 快一阶；求导后电场按 \(1/r^3\) 衰减，和第 1 单元一致。

\(\hat{\boldsymbol{\theta}}\) 是“\(\theta\) 增大的方向”，在赤道上它指向 \(-z\)，所以赤道上的场和 \(\mathbf{p}\) 反向。

例子里 1 nm 处的场强约 10^8 V/m，比空气击穿场强（约 3 × 10^6 V/m）大得多。这就是分子间静电作用（比如氢键、溶剂化）为什么那么强的原因之一。

## Every direction at once | Purcell 2.7
Walk around the dipole at a fixed distance and watch the field turn.

<svg xmlns="http://www.w3.org/2000/svg" width="320" height="236" viewBox="0 0 320 236" role="img" aria-label="Field of a dipole at equal distances in twelve directions. It is twice as strong on the axis as on the equator, and at 54.7 degrees from the axis it is perpendicular to p" font-size="14" fill="var(--ink)"><path d="M142 8L142 228" stroke="var(--muted)" stroke-width="1" stroke-dasharray="5 4"/><circle cx="142" cy="118" r="74" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 4"/><circle cx="142" cy="130" r="10.5" fill="var(--arrow)"/><text x="142" y="134.3" fill="var(--surface)" text-anchor="middle" font-size="13.1" font-weight="700">−</text><circle cx="142" cy="106" r="10.5" fill="var(--kaki)"/><text x="142" y="110.3" fill="var(--surface)" text-anchor="middle" font-size="13.1" font-weight="700">+</text><path d="M120 136L120 107.2" stroke="var(--move2)" stroke-width="2.4"/><path d="M120 100L123.8 109L116.2 109Z" fill="var(--move2)"/><text x="112" y="123" fill="var(--move2)" text-anchor="end" font-size="15"><tspan font-weight="700">p</tspan></text><path d="M142 61L142 34.2" stroke="var(--move)" stroke-width="2.3"/><path d="M142 27L145.8 36L138.2 36Z" fill="var(--move)"/><path d="M165.3 63.8L181.2 45.7" stroke="var(--move)" stroke-width="2.3"/><path d="M185.9 40.3L182.8 49.6L177.1 44.6Z" fill="var(--move)"/><path d="M190.4 75.3L207.2 75.3" stroke="var(--plum)" stroke-width="2.3"/><path d="M214.4 75.3L205.4 79.1L205.4 71.5Z" fill="var(--plum)"/><path d="M216 109.5L216 119.3" stroke="var(--move)" stroke-width="2.3"/><path d="M216 126.5L212.2 117.5L219.8 117.5Z" fill="var(--move)"/><path d="M214.4 160.7L197.6 160.7" stroke="var(--plum)" stroke-width="2.3"/><path d="M190.4 160.7L199.4 156.9L199.4 164.5Z" fill="var(--plum)"/><path d="M185.9 195.7L170 177.6" stroke="var(--move)" stroke-width="2.3"/><path d="M165.3 172.2L174.1 176.5L168.4 181.4Z" fill="var(--move)"/><path d="M142 209L142 182.2" stroke="var(--move)" stroke-width="2.3"/><path d="M142 175L145.8 184L138.2 184Z" fill="var(--move)"/><path d="M98.1 195.7L114 177.6" stroke="var(--move)" stroke-width="2.3"/><path d="M118.7 172.2L115.6 181.4L109.9 176.5Z" fill="var(--move)"/><path d="M69.6 160.7L86.4 160.7" stroke="var(--plum)" stroke-width="2.3"/><path d="M93.6 160.7L84.6 164.5L84.6 156.9Z" fill="var(--plum)"/><path d="M68 109.5L68 119.3" stroke="var(--move)" stroke-width="2.3"/><path d="M68 126.5L64.2 117.5L71.8 117.5Z" fill="var(--move)"/><path d="M93.6 75.3L76.8 75.3" stroke="var(--plum)" stroke-width="2.3"/><path d="M69.6 75.3L78.6 71.5L78.6 79.1Z" fill="var(--plum)"/><path d="M118.7 63.8L102.8 45.7" stroke="var(--move)" stroke-width="2.3"/><path d="M98.1 40.3L106.9 44.6L101.2 49.6Z" fill="var(--move)"/><text x="158" y="26" fill="var(--move)">axis: 2<tspan font-style="italic">kp</tspan>/<tspan font-style="italic">r</tspan>³</text><text x="230" y="123" fill="var(--move)">equator:</text><text x="230" y="141" fill="var(--move)"><tspan font-style="italic">kp</tspan>/<tspan font-style="italic">r</tspan>³</text><text x="230" y="74" fill="var(--plum)">54.7°</text></svg>
!cap The field at one distance \(r\). Going from the axis to the equator, it turns around and drops to half.

Put the two components together, and the size is \[E=\frac{kp}{r^3}\sqrt{3\cos^2\theta+1}\] The root is 2 on the axis and 1 on the equator, so the field on the axis is twice as strong. The direction changes too. The angle between \(\mathbf{E}\) and \(\hat{\mathbf{r}}\) has the tangent \(E_\theta/E_r=\frac12\tan\theta\). On the axis \(\mathbf{E}\) points along \(\mathbf{p}\), on the equator against it.

The table shows a pattern. A dipole has no net charge, and this costs one power of \(r\). Put two opposite dipoles side by side, and the dipole moment cancels as well. This is a **quadrupole**, and its field falls one power faster again.

!copy
| Source | \(\phi\) falls as | \(E\) falls as |
|---|---|---|
| point charge | \(1/r\) | \(1/r^2\) |
| dipole | \(1/r^2\) | \(1/r^3\) |
| quadrupole | \(1/r^3\) | \(1/r^4\) |

### 讲解: 方向一路在转
固定距离 \(r\)，从轴线走到赤道，电场的方向一路在转：在轴上和 \(\mathbf{p}\) 同向，到赤道已经和 \(\mathbf{p}\) 反向，中间某个角度正好和 \(\mathbf{p}\) 垂直（练习 4.2 会算出这个角）。

大小也在变，轴上是赤道上的两倍。这两点和第 1 单元在两条特殊直线上算出的结果一致，现在有了任意角度的公式。

表里的规律可以这样记：正负电荷每“抵消”一次，剩下的场就多衰减一阶。离得足够远时，总电荷不为零的物体看起来像点电荷；总电荷为零就看偶极矩，再为零才看四极矩。

## Common confusions | why each one is tempting
- **“\(\theta\) is measured from the equator.”** Latitude on a globe is. Here \(\theta\) starts at \(\mathbf{p}\), so the axis is at \(0^\circ\) and the equator at \(90^\circ\).
- **“On the equator \(\phi=0\), so there is no field.”** The whole plane is at zero potential, but \(\phi\) changes as you cross it. The field there is \(kp/r^3\).
- **“The formulas hold right up to the charges.”** They came from \(r\gg l\). Near the charges, add the two point charges instead.
- **“\(E_\theta=-\partial\phi/\partial\theta\).”** A step \(d\theta\) is \(r\,d\theta\) long, so there is a \(1/r\) in front.

## [copy] In your notebook | drawings first, then the why
### Dipole
<svg xmlns="http://www.w3.org/2000/svg" width="264" height="180" viewBox="0 0 300 204" role="img" aria-label="A dipole at the origin pointing up the z axis. A point P is at distance r and angle theta from the axis. At P the unit vector r-hat points outward and theta-hat points toward larger theta" font-size="14" fill="var(--ink)"><path d="M92 196L92 12" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><text x="100" y="20" fill="var(--muted)"><tspan font-style="italic">z</tspan></text><path d="M92 142L199 52" stroke="var(--muted)" stroke-width="1.2"/><circle cx="92" cy="160" r="10" fill="var(--arrow)"/><text x="92" y="164.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">−</text><circle cx="92" cy="124" r="10" fill="var(--kaki)"/><text x="92" y="128.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">+</text><path d="M66 164L66 125.2" stroke="var(--move2)" stroke-width="2.4"/><path d="M66 118L69.8 127L62.2 127Z" fill="var(--move2)"/><text x="58" y="146" fill="var(--move2)" text-anchor="end" font-size="15"><tspan font-weight="700">p</tspan></text><path d="M92 98A44 44 0 0 1 125.7 113.7" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="112" y="92" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">θ</tspan></text><text x="158" y="104" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan></text><path d="M199 52L226.6 28.8" stroke="var(--move)" stroke-width="2.4"/><path d="M232.7 23.7L227.7 33.3L222.3 26.9Z" fill="var(--move)"/><path d="M199 52L222.2 79.6" stroke="var(--plum)" stroke-width="2.4"/><path d="M227.3 85.7L217.7 80.7L224.1 75.3Z" fill="var(--plum)"/><circle cx="199" cy="52" r="4" fill="var(--ink)"/><text x="192" y="42" text-anchor="end">P</text><text x="240.7" y="29.7" fill="var(--move)" font-size="14"><tspan font-weight="700">E</tspan><tspan dy="0.28em" font-size="75%">r</tspan></text><text x="235.3" y="95.7" fill="var(--plum)" font-size="14"><tspan font-weight="700">E</tspan><tspan dy="0.28em" font-size="75%">θ</tspan></text></svg>

potential :: \(kp\cos\theta/r^2\)
field :: \(E_r=2kp\cos\theta/r^3\), \(E_\theta=kp\sin\theta/r^3\)
axis :: \(2kp/r^3\), along \(\mathbf{p}\)
equator :: \(kp/r^3\), against \(\mathbf{p}\)
why :: the distances differ by \(l\cos\theta\)

### All directions
<svg xmlns="http://www.w3.org/2000/svg" width="282" height="208" viewBox="0 0 320 236" role="img" aria-label="Field of a dipole at equal distances in twelve directions. It is twice as strong on the axis as on the equator, and at 54.7 degrees from the axis it is perpendicular to p" font-size="14" fill="var(--ink)"><path d="M142 8L142 228" stroke="var(--muted)" stroke-width="1" stroke-dasharray="5 4"/><circle cx="142" cy="118" r="74" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 4"/><circle cx="142" cy="130" r="10.5" fill="var(--arrow)"/><text x="142" y="134.3" fill="var(--surface)" text-anchor="middle" font-size="13.1" font-weight="700">−</text><circle cx="142" cy="106" r="10.5" fill="var(--kaki)"/><text x="142" y="110.3" fill="var(--surface)" text-anchor="middle" font-size="13.1" font-weight="700">+</text><path d="M120 136L120 107.2" stroke="var(--move2)" stroke-width="2.4"/><path d="M120 100L123.8 109L116.2 109Z" fill="var(--move2)"/><text x="112" y="123" fill="var(--move2)" text-anchor="end" font-size="15"><tspan font-weight="700">p</tspan></text><path d="M142 61L142 34.2" stroke="var(--move)" stroke-width="2.3"/><path d="M142 27L145.8 36L138.2 36Z" fill="var(--move)"/><path d="M165.3 63.8L181.2 45.7" stroke="var(--move)" stroke-width="2.3"/><path d="M185.9 40.3L182.8 49.6L177.1 44.6Z" fill="var(--move)"/><path d="M190.4 75.3L207.2 75.3" stroke="var(--plum)" stroke-width="2.3"/><path d="M214.4 75.3L205.4 79.1L205.4 71.5Z" fill="var(--plum)"/><path d="M216 109.5L216 119.3" stroke="var(--move)" stroke-width="2.3"/><path d="M216 126.5L212.2 117.5L219.8 117.5Z" fill="var(--move)"/><path d="M214.4 160.7L197.6 160.7" stroke="var(--plum)" stroke-width="2.3"/><path d="M190.4 160.7L199.4 156.9L199.4 164.5Z" fill="var(--plum)"/><path d="M185.9 195.7L170 177.6" stroke="var(--move)" stroke-width="2.3"/><path d="M165.3 172.2L174.1 176.5L168.4 181.4Z" fill="var(--move)"/><path d="M142 209L142 182.2" stroke="var(--move)" stroke-width="2.3"/><path d="M142 175L145.8 184L138.2 184Z" fill="var(--move)"/><path d="M98.1 195.7L114 177.6" stroke="var(--move)" stroke-width="2.3"/><path d="M118.7 172.2L115.6 181.4L109.9 176.5Z" fill="var(--move)"/><path d="M69.6 160.7L86.4 160.7" stroke="var(--plum)" stroke-width="2.3"/><path d="M93.6 160.7L84.6 164.5L84.6 156.9Z" fill="var(--plum)"/><path d="M68 109.5L68 119.3" stroke="var(--move)" stroke-width="2.3"/><path d="M68 126.5L64.2 117.5L71.8 117.5Z" fill="var(--move)"/><path d="M93.6 75.3L76.8 75.3" stroke="var(--plum)" stroke-width="2.3"/><path d="M69.6 75.3L78.6 71.5L78.6 79.1Z" fill="var(--plum)"/><path d="M118.7 63.8L102.8 45.7" stroke="var(--move)" stroke-width="2.3"/><path d="M98.1 40.3L106.9 44.6L101.2 49.6Z" fill="var(--move)"/><text x="158" y="26" fill="var(--move)">axis: 2<tspan font-style="italic">kp</tspan>/<tspan font-style="italic">r</tspan>³</text><text x="230" y="123" fill="var(--move)">equator:</text><text x="230" y="141" fill="var(--move)"><tspan font-style="italic">kp</tspan>/<tspan font-style="italic">r</tspan>³</text><text x="230" y="74" fill="var(--plum)">54.7°</text></svg>

size :: \(\displaystyle \frac{kp}{r^3}\sqrt{3\cos^2\theta+1}\)
falling off :: \(\phi\): charge \(1/r\), dipole \(1/r^2\), quadrupole \(1/r^3\); \(E\) one power more

## [practice] Check yourself | try first, then open the answer

? An HCl molecule has \(p={3.4\times10^{-30}}\,\mathrm{C{\cdot}m}\). Find \(\phi\), \(E_r\), \(E_\theta\) and the size of \(\mathbf{E}\) at \(r=1.0\,\mathrm{nm}\), \(\theta=60^\circ\). | the dipole formulas, with numbers
: \(kp={3.06\times10^{-20}}\,\mathrm{V{\cdot}m^2}\). With \(\cos60^\circ=0.50\) and \(\sin60^\circ=0.866\): \[\phi=\frac{kp\cos\theta}{r^2}=0.015\,\mathrm{V}\]

The two components of the field are \[\begin{aligned}E_r&=\frac{2kp\cos\theta}{r^3}={3.1\times10^{7}}\,\mathrm{V/m}\\ E_\theta&=\frac{kp\sin\theta}{r^3}={2.6\times10^{7}}\,\mathrm{V/m}\end{aligned}\]

Together \(E=\sqrt{E_r^2+E_\theta^2}={4.0\times10^{7}}\,\mathrm{V/m}\).

? At which angle \(\theta\) is the field of a dipole perpendicular to \(\mathbf{p}\)? | the field in every direction
: The part of \(\mathbf{E}\) along \(\mathbf{p}\) must vanish. Since \(\hat{\mathbf{r}}\cdot\hat{\mathbf{z}}=\cos\theta\) and \(\hat{\boldsymbol{\theta}}\cdot\hat{\mathbf{z}}=-\sin\theta\), \[E_z=E_r\cos\theta-E_\theta\sin\theta=\frac{kp}{r^3}(3\cos^2\theta-1)\]

So \(\cos^2\theta=\frac13\), which gives \(\theta=54.7^\circ\) and \(125.3^\circ\).

**思路** 先把 \(\mathbf{E}\) 投影到 \(\mathbf{p}\) 的方向，再令它等于零。因子 \(3\cos^2\theta-1\) 在核磁共振里也会出现，54.7° 就是所谓的“魔角”（教材里没有，了解即可）。

? Three charges sit on the \(z\) axis: \(+q\) at \(z=a\), \(-2q\) at the origin, \(+q\) at \(z=-a\). Find \(\phi\) on the axis for \(z\gg a\), and say how fast the field falls. | Purcell 2.17, on the axis only
: Add the three potentials: \[\phi=kq\left(\frac{1}{z-a}+\frac{1}{z+a}-\frac2z\right)=\frac{2kqa^2}{z(z^2-a^2)}\]

For \(z\gg a\) this is \(\phi\approx2kqa^2/z^3\), and \(E_z=-d\phi/dz\approx6kqa^2/z^4\).

The net charge is zero and so is the dipole moment, because the two dipoles point in opposite directions. The field falls as \(1/z^4\).
