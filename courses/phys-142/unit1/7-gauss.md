# Gauss's law | Purcell 1.10–1.13 · spheres, long lines and wide sheets

## The law, and how to use it | Purcell 1.10
[Section 6](#s6) said that a charge inside a closed surface adds \(q/\epsilon_0\) to the flux, and a charge outside adds nothing. Many charges simply add. That is **Gauss's law**.

!copy \(\displaystyle\oint_S\mathbf{E}\cdot d\mathbf{A}=\frac{Q_{\rm enc}}{\epsilon_0}\) for every closed surface \(S\)

It holds for every closed surface, always. But it *gives you* \(E\) only when you can take \(E\) out of the integral, and this needs a lot of symmetry: a sphere, an infinitely long cylinder, or an infinite plane. For a cube or a short rod the law is still true, but it tells you only the total flux, not the field at a point.

When the symmetry is there, five moves give the field:

1. **Symmetry:** state the direction of \(\mathbf{E}\) and what it can depend on.
2. **Gaussian surface:** choose one on which \(\mathbf{E}\) is perpendicular with a constant size, or parallel to the surface.
3. **Flux:** \(E\) times the area where \(\mathbf{E}\) is perpendicular; zero where it is parallel.
4. **Enclosed charge:** only what is inside \(S.\)
5. **Solve for \(E.\)**

### The argument: Why must the field of a spherically symmetric charge be radial, and depend only on \(r?\)
Suppose \(\mathbf{E}\) had a sideways part at some point P. Rotate the whole charge about the line from the center through P. The charge looks exactly the same afterwards, so the field must be the same too. But the sideways part has turned with it. Both can be true only if the sideways part is zero.

Rotations about the center also carry any point of a sphere to any other point of it without changing the charge. So \(E\) has the same size everywhere on the sphere: it depends only on \(r.\)

### 讲解: 把“求电场”变成“数电荷”
高斯定律把“求电场”变成了“数电荷”。代价是：它只告诉你**通量**，也就是一个积分。要从积分里把 \(E\) 拿出来，必须让 \(E\) 在高斯面上**大小不变、方向垂直于面**，这样 \(\oint\mathbf{E}\cdot d\mathbf{A}=E\times\)面积。能做到这一点的只有三种对称性：球、无限长圆柱、无限大平面。

**第 1 步最容易被跳过，但一定要写出来。**以球对称为例：如果电场有一点切向分量，把整个装置绕球心转一下，切向分量会改变方向，可装置本身没变，电场也不该变，矛盾。所以 \(\mathbf{E}\) 只能沿半径。又因为球面上各点地位相同，\(E\) 只能依赖于 \(r\text{。}\)

高斯面是你**想象**出来的数学曲面，不是真实的物体，它可以穿过电荷所在的区域。选它的唯一标准是让第 3 步好算。

拿它去求立方体的场，是很常见的错误。对立方体，高斯定律当然成立（比如中心放电荷，总通量仍是 \(q/\epsilon_0\text{）}\text{，}\)但立方体表面上的 \(E\) 大小、方向处处不同，没法从积分里解出 \(E\text{。}\)

## Spherical symmetry | Purcell 1.11
Take any charge that looks the same from every direction: a ball, a shell, or a ball whose density depends only on the distance from the center. The surface to choose is a sphere of radius \(r\) around the same center.

<figure class="fig"><div class="figgrid"><div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="250" height="170" viewBox="0 0 250 170" role="img" aria-label="A charged ball of radius R with a dashed Gaussian sphere of radius r inside it. Only the charge inside the dashed sphere counts" font-size="14" fill="var(--ink)"><circle cx="96" cy="84" r="74" fill="var(--kaki)" fill-opacity="0.16" stroke="var(--kaki)" stroke-width="1.6"/><circle cx="96" cy="84" r="45" fill="var(--kaki)" fill-opacity="0.3"/><circle cx="96" cy="84" r="45" fill="none" stroke="var(--move)" stroke-width="2" stroke-dasharray="6 4"/><path d="M96 84L132 57" stroke="var(--ink)" stroke-width="1.3"/><path d="M96 84L36.8 128.4" stroke="var(--ink)" stroke-width="1.3"/><circle cx="96" cy="84" r="2.4" fill="var(--ink)"/><text x="108" y="62" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan></text><text x="58" y="122" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><text x="182" y="60" fill="var(--move)" font-size="13">Gaussian</text><text x="182" y="76" fill="var(--move)" font-size="13">sphere</text><path d="M178 62L139 71" stroke="var(--move)" stroke-width="1"/></svg><div class="lab">Only the charge inside the dashed sphere counts.</div></div><div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="344" height="240" viewBox="0 0 344 240" role="img" aria-label="Field against r over R for a uniform ball, a thin shell and a ball with density proportional to r. Inside, the three differ; outside, all fall as one over r squared" font-size="13" fill="var(--ink)"><path d="M40 119.6L330 119.6" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="123.9" fill="var(--muted)" text-anchor="end" font-size="12.5">0.5</text><path d="M40 43.3L330 43.3" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="47.6" fill="var(--muted)" text-anchor="end" font-size="12.5">1</text><path d="M136.7 196L136.7 200" stroke="var(--ink)" stroke-width="1.2"/><text x="136.7" y="214" fill="var(--muted)" text-anchor="middle" font-size="12.5">1</text><path d="M233.3 196L233.3 200" stroke="var(--ink)" stroke-width="1.2"/><text x="233.3" y="214" fill="var(--muted)" text-anchor="middle" font-size="12.5">2</text><path d="M330 196L330 200" stroke="var(--ink)" stroke-width="1.2"/><text x="330" y="214" fill="var(--muted)" text-anchor="middle" font-size="12.5">3</text><path d="M40 28V196H330" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="330" y="230" fill="var(--muted)" text-anchor="end" font-size="12.5"><tspan font-style="italic">r</tspan> / <tspan font-style="italic">R</tspan></text><text x="10" y="16" fill="var(--muted)" font-size="12.5"><tspan font-style="italic">E</tspan> in <tspan font-style="italic">kQ</tspan>/<tspan font-style="italic">R</tspan>²</text><path d="M136.7 196L136.7 43.3" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><path d="M136.7 43.3L141.5 57.5L148.8 75.3L156 89.9L163.2 102.1L170.5 112.2L180.2 123.4L189.8 132.4L199.5 139.9L211.6 147.5L223.7 153.7L238.2 159.7L252.7 164.4L269.6 168.9L286.5 172.5L308.2 176.2L330 179" fill="none" stroke="var(--ink)" stroke-width="2.4"/><path d="M40 196L136.7 43.3" stroke="var(--move)" stroke-width="2.4"/><path d="M40 196L47.2 195.1L52.1 193.6L56.9 191.3L64.2 186.5L71.4 179.9L76.2 174.5L81.1 168.4L88.3 157.8L95.6 145.5L100.4 136.3L107.7 121.2L112.5 110.1L119.8 92.1L124.6 79.1L136.7 43.3" fill="none" stroke="var(--move2)" stroke-width="2.4"/><path d="M40 194.6L136.7 194.6" stroke="var(--plum)" stroke-width="2.8"/><path d="M136.7 196L136.7 43.3" stroke="var(--plum)" stroke-width="1.6" stroke-dasharray="5 3"/><text x="44.8" y="61.6" fill="var(--move)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">uniform ball</text><text x="144.4" y="144.1" fill="var(--move2)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">ρ</tspan> ∝ <tspan font-style="italic">r</tspan></text><path d="M142.5 141L103.8 131.9" stroke="var(--move2)" stroke-width="1"/><text x="144.4" y="185.3" fill="var(--plum)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">thin shell: 0 inside</text><text x="180.2" y="95.2" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">all three: <tspan font-style="italic">kQ</tspan>/<tspan font-style="italic">r</tspan>²</text></svg><div class="lab">Three balls or shells with the same \(Q\) and \(R.\)</div></div></div></figure>

On it the field is perpendicular and has one size, so \(E\cdot4\pi r^2=Q_{\rm enc}/\epsilon_0,\) or \[E(r)=\frac{kQ_{\rm enc}(r)}{r^2}\]

Outside, all of the charge is enclosed, and it acts as if it sat at the center. That is why a charged ball can be treated as a point. Inside, only the charge closer to the center than you are counts. In a hollow shell there is none, so the field there is zero.

!copy
| Charge \(Q,\) radius \(R\) | \(Q_{\rm enc}\) for \(r<R\) | Field inside | Field outside |
|---|---|---|---|
| uniform ball | \(Q\,r^3/R^3\) | \(kQr/R^3\) | \(kQ/r^2\) |
| thin shell | 0 | 0 | \(kQ/r^2\) |
| \(\rho=\rho_0r/R\) | \(Q\,r^4/R^4\) | \(kQr^2/R^4\) | \(kQ/r^2\) |

### 讲解: 只有高斯球里面的电荷算数
球对称是最常见的情形。公式 \(E=kQ_{\rm enc}/r^2\) 说：**只有高斯球里面的电荷算数，而且它们就像全部集中在球心**。外面那一层层电荷产生的场，在球内彼此抵消。

对照曲线图看三种分布：

- **均匀实心球**：球内 \(Q_{\rm enc}\propto r^3\text{，}\)除以 \(r^2\) 后 \(E\propto r\text{，}\)是一条直线；在表面最大，外面按 \(1/r^2\) 下降。
- **薄球壳**：球内一点电荷也包不到，\(E=0\text{；}\)穿过表面时突然跳到 \(kQ/R^2\text{。}\)这个跳变等于 \(\sigma/\epsilon_0\text{，}\)见后面讲平面的那张卡片。
- **\(\rho\propto r\)**：电荷集中在外层，所以球内的场比均匀球小，\(E\propto r^2\text{。}\)

三种情况在球外完全一样，只取决于总电荷 \(Q\text{。}\)牛顿当年为了证明“地球的引力好像全部集中在球心”花了很多年，用高斯定律只要一行。

## A long line of charge | Purcell 1.12
In [section 5](#s5) the infinite line took an integral and a limit. Now it takes one line.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="192" viewBox="0 0 330 192" role="img" aria-label="A long charged line with a coaxial Gaussian cylinder of radius r and length L. The field points straight away from the line and crosses only the curved side" font-size="14" fill="var(--ink)"><path d="M126 40L126 17.2" stroke="var(--move)" stroke-width="2"/><path d="M126 10L129.8 19L122.2 19Z" fill="var(--move)"/><path d="M126 128L126 150.8" stroke="var(--move)" stroke-width="2"/><path d="M126 158L122.2 149L129.8 149Z" fill="var(--move)"/><path d="M165 40L165 17.2" stroke="var(--move)" stroke-width="2"/><path d="M165 10L168.8 19L161.2 19Z" fill="var(--move)"/><path d="M165 128L165 150.8" stroke="var(--move)" stroke-width="2"/><path d="M165 158L161.2 149L168.8 149Z" fill="var(--move)"/><path d="M204 40L204 17.2" stroke="var(--move)" stroke-width="2"/><path d="M204 10L207.8 19L200.2 19Z" fill="var(--move)"/><path d="M204 128L204 150.8" stroke="var(--move)" stroke-width="2"/><path d="M204 158L200.2 149L207.8 149Z" fill="var(--move)"/><path d="M96 40H234A11 44 0 0 1 234 128H96A11 44 0 0 1 96 40Z" fill="var(--move2)" stroke="var(--move2)" stroke-width="1.8" fill-opacity="0.1"/><path d="M96 40A11 44 0 0 1 96 128" fill="none" stroke="var(--move2)" stroke-width="1.4" stroke-dasharray="4 3"/><path d="M234 40A11 44 0 0 0 234 128" fill="none" stroke="var(--move2)" stroke-width="1.4"/><path d="M12 84L318 84" stroke="var(--kaki)" stroke-width="4"/><text x="300" y="74" fill="var(--kaki)" text-anchor="middle" font-size="15"><tspan font-style="italic">λ</tspan></text><path d="M150 84L150 40" stroke="var(--ink)" stroke-width="1.2"/><text x="142" y="68" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan></text><path d="M96 170L234 170M96 175L96 165M234 175L234 165" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="165" y="187" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">L</tspan></text><text x="218" y="24" fill="var(--move)" font-size="15"><tspan font-weight="700">E</tspan></text></svg>
!cap The field crosses only the curved side of the cylinder. Through the two ends the flux is zero.

By symmetry \(\mathbf{E}\) points straight away from the line and depends only on the distance \(r.\) So choose a cylinder around the line, with radius \(r\) and any length \(L.\) Nothing passes through its flat ends, because there the field runs along the surface. The curved side gives \(E\cdot2\pi rL=\lambda L/\epsilon_0.\) The length \(L\) cancels, as it must, because you made it up.

!copy Infinite line: \(E=\cfrac{\lambda}{2\pi\epsilon_0r}=\cfrac{2k\lambda}{r}\)

### Worked example: \(\lambda=2.0\) nC/m, at \(r=5.0\) cm
If the wire is much longer than 5.0 cm, you can treat it as infinite: \[\begin{aligned}E&= \frac{2k\lambda}{r}\\ &= \frac{2({8.99\times10^{9}})({2.0\times10^{-9}})}{0.050}\\ &= {7.2\times10^{2}}\ \text{N/C}\end{aligned}\] The field points away from the wire.

At 10 cm it is half as strong, not a quarter, because the field of a line falls only as \(1/r.\)

### 讲解: 对称性够，就不用积分
对称性论证：无限长直线绕自身转、沿自身平移、上下翻转都不变，所以电场只能沿径向（垂直于直线向外），大小只依赖于到直线的距离 \(r\text{。}\)

高斯面选同轴的圆柱：侧面上 \(\mathbf{E}\) 垂直于面、大小处处是 \(E(r)\text{，}\)通量 \(E\cdot2\pi rL\text{；}\)两个端面上 \(\mathbf{E}\) 平行于面，通量为零。里面的电荷是长度 \(L\) 上的 \(\lambda L\text{。}\)\(L\) 两边消掉，说明结果和你选多长的圆柱无关。

和第 5 节那道积分题相比，这里一行就出来了。**这就是高斯定律的威力**，前提是对称性够。

注意直线的场按 \(1/r\) 衰减，比点电荷的 \(1/r^2\) 慢。规律是：点（0 维）\(1/r^2\text{，}\)线（1 维）\(1/r\text{，}\)面（2 维）\(1/r^0\text{，}\)即不随距离变化。

## A sheet, two sheets, and the jump | Purcell 1.13
For a wide flat sheet the surface to choose is a **pillbox**, a flat can that sticks out on both sides.

<figure class="fig"><div class="figgrid"><div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="330" height="180" viewBox="0 0 330 180" role="img" aria-label="A charged sheet seen edge on with a pillbox through it. The field leaves through both caps, area A each, and nothing passes through the side" font-size="14" fill="var(--ink)"><path d="M34 84L34 36.4" stroke="var(--move)" stroke-width="1.6"/><path d="M34 30L37.4 38L30.6 38Z" fill="var(--move)"/><path d="M34 96L34 143.6" stroke="var(--move)" stroke-width="1.6"/><path d="M34 150L30.6 142L37.4 142Z" fill="var(--move)"/><path d="M78 84L78 36.4" stroke="var(--move)" stroke-width="1.6"/><path d="M78 30L81.4 38L74.6 38Z" fill="var(--move)"/><path d="M78 96L78 143.6" stroke="var(--move)" stroke-width="1.6"/><path d="M78 150L74.6 142L81.4 142Z" fill="var(--move)"/><path d="M250 84L250 36.4" stroke="var(--move)" stroke-width="1.6"/><path d="M250 30L253.4 38L246.6 38Z" fill="var(--move)"/><path d="M250 96L250 143.6" stroke="var(--move)" stroke-width="1.6"/><path d="M250 150L246.6 142L253.4 142Z" fill="var(--move)"/><path d="M286 84L286 36.4" stroke="var(--move)" stroke-width="1.6"/><path d="M286 30L289.4 38L282.6 38Z" fill="var(--move)"/><path d="M286 96L286 143.6" stroke="var(--move)" stroke-width="1.6"/><path d="M286 150L282.6 142L289.4 142Z" fill="var(--move)"/><path d="M165 46L165 16" stroke="var(--move)" stroke-width="2.4"/><path d="M165 8L169.2 18L160.8 18Z" fill="var(--move)"/><path d="M165 134L165 164" stroke="var(--move)" stroke-width="2.4"/><path d="M165 172L160.8 162L169.2 162Z" fill="var(--move)"/><path d="M127 50A38 9 0 0 1 203 50V130A38 9 0 0 1 127 130Z" fill="var(--move2)" stroke="var(--move2)" stroke-width="1.8" fill-opacity="0.12"/><path d="M127 50A38 9 0 0 0 203 50" fill="none" stroke="var(--move2)" stroke-width="1.8"/><rect x="10" y="86" width="310" height="8" fill="var(--kaki)" fill-opacity="0.9"/><text x="310" y="78" fill="var(--kaki)" text-anchor="middle" font-size="15"><tspan font-style="italic">σ</tspan></text><text x="176" y="18" fill="var(--move)" font-size="15"><tspan font-weight="700">E</tspan></text><text x="210" y="50" fill="var(--move2)" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">cap <tspan font-style="italic">A</tspan></text></svg><div class="lab">One sheet: flux leaves through both caps of the pillbox.</div></div><div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="330" height="150" viewBox="0 0 330 150" role="img" aria-label="Two parallel sheets with charge plus sigma and minus sigma. Between them the two fields add; outside they cancel" font-size="14" fill="var(--ink)"><rect x="98" y="14" width="7" height="116" fill="var(--kaki)"/><rect x="226" y="14" width="7" height="116" fill="var(--arrow)"/><text x="101" y="145" fill="var(--kaki)" text-anchor="middle">+<tspan font-style="italic">σ</tspan></text><text x="229" y="145" fill="var(--arrow)" text-anchor="middle">−<tspan font-style="italic">σ</tspan></text><path d="M110 32L214.8 32" stroke="var(--move)" stroke-width="1.8"/><path d="M222 32L213 35.8L213 28.2Z" fill="var(--move)"/><path d="M110 60L214.8 60" stroke="var(--move)" stroke-width="1.8"/><path d="M222 60L213 63.8L213 56.2Z" fill="var(--move)"/><path d="M110 88L214.8 88" stroke="var(--move)" stroke-width="1.8"/><path d="M222 88L213 91.8L213 84.2Z" fill="var(--move)"/><path d="M110 116L214.8 116" stroke="var(--move)" stroke-width="1.8"/><path d="M222 116L213 119.8L213 112.2Z" fill="var(--move)"/><text x="166" y="50" fill="var(--move)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">E</tspan> = <tspan font-style="italic">σ</tspan>/<tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="48" y="78" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">E</tspan> = 0</text><text x="282" y="78" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">E</tspan> = 0</text></svg><div class="lab">Two sheets: the fields add between them and cancel outside.</div></div></div></figure>

The field leaves through both caps, so \(2EA=\sigma A/\epsilon_0\) and \(E=\sigma/2\epsilon_0\) on each side. The height of the can plays no role, so the field is the same at every distance. The disk already suggested this.

Put a second sheet with \(-\sigma\) next to the first. Between them the two fields point the same way and add up to \(\sigma/\epsilon_0.\) Outside they cancel. This is the capacitor of Unit 3.

The pillbox holds one more result. Shrink its height to zero at *any* charged surface, flat or curved. The sides drop out, and you find that the normal part of \(\mathbf{E}\) **jumps** by \(\sigma/\epsilon_0\) from one side to the other.

!copy Sheet: \(E=\cfrac{\sigma}{2\epsilon_0}.\) Across any charged surface: \(E_{\perp,\text{above}}-E_{\perp,\text{below}}=\cfrac{\sigma}{\epsilon_0}\)

### 讲解: 药盒压扁，就得到跳变条件
对称性：无限大平面沿面内任意平移、绕法线旋转都不变，所以 \(\mathbf{E}\) 只能垂直于平面；上下两侧关于平面对称，大小相同、方向都背离平面\(\text{（}\sigma>0\) 时）。高斯面选一个跨过平面的小圆柱（“药盒”，pillbox）：两个底面各有通量 \(EA\text{，}\)侧面为零。

结果和第 5 节圆盘在近处的极限一模一样，而且同样与距离无关。

**两块平行板**用叠加：每块板单独都产生 \(\sigma/(2\epsilon_0)\text{。}\)在两板之间两个场同向相加；在两板外侧方向相反、抵消。这就是平行板电容器“场全在板间、外面为零”的原因。

**跳变条件**适用于任何带面电荷的曲面（不必是平面）：只要把药盒压得足够扁、足够小，曲面在局部看起来就是平的。前面球壳表面的跳变 \(0\to kQ/R^2\) 正好等于 \(\sigma/\epsilon_0\text{：}\)\(kQ/R^2=Q/(4\pi\epsilon_0R^2)=\sigma/\epsilon_0\text{。}\)第 3 单元讲导体表面时会反复用到。

## Common confusions | why each one is tempting
- **“Start with \(E\cdot4\pi r^2.\)”** This step is allowed only after the symmetry argument. Without it you do not know that \(E\) has one size on the sphere.
- **“Gauss's law gives the field of a cube.”** The law holds for a cube, but \(E\) varies over every surface you could choose, and you cannot take it out of the integral.
- **“Inside the ball, all of \(Q\) counts.”** Only the charge inside your sphere of radius \(r\) does. The rest cancels.
- **“A sheet has the field \(\sigma/\epsilon_0.\)”** Two sheets do, and so does the surface of a metal (Unit 3). The flux of a single sheet leaves through two caps, so each side gets half.
- **“No net charge inside, so no field on the surface.”** Only the total flux is zero.

## [copy] In your notebook | drawings first, then the why
### Gauss's law in five moves
1. Symmetry: direction, and what \(E\) depends on.
2. Gaussian surface to match.
3. Flux = \(E\) × (area where it is perpendicular).
4. \(Q_{\rm enc}{:}\) only what is inside.
5. Solve.

law :: \(\displaystyle\oint\mathbf{E}\cdot d\mathbf{A}=Q_{\rm enc}/\epsilon_0\)
works for :: sphere, infinite cylinder, infinite plane

### Sphere
<svg xmlns="http://www.w3.org/2000/svg" width="205" height="139" viewBox="0 0 250 170" role="img" aria-label="A charged ball of radius R with a dashed Gaussian sphere of radius r inside it. Only the charge inside the dashed sphere counts" font-size="14" fill="var(--ink)"><circle cx="96" cy="84" r="74" fill="var(--kaki)" fill-opacity="0.16" stroke="var(--kaki)" stroke-width="1.6"/><circle cx="96" cy="84" r="45" fill="var(--kaki)" fill-opacity="0.3"/><circle cx="96" cy="84" r="45" fill="none" stroke="var(--move)" stroke-width="2" stroke-dasharray="6 4"/><path d="M96 84L132 57" stroke="var(--ink)" stroke-width="1.3"/><path d="M96 84L36.8 128.4" stroke="var(--ink)" stroke-width="1.3"/><circle cx="96" cy="84" r="2.4" fill="var(--ink)"/><text x="108" y="62" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan></text><text x="58" y="122" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><text x="182" y="60" fill="var(--move)" font-size="13">Gaussian</text><text x="182" y="76" fill="var(--move)" font-size="13">sphere</text><path d="M178 62L139 71" stroke="var(--move)" stroke-width="1"/></svg>

rule :: \(E=kQ_{\rm enc}(r)/r^2\)
ball :: inside \(kQr/R^3,\) outside \(kQ/r^2\)
shell :: inside 0
why :: the charge outside \(r\) cancels out

### Line
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="169" viewBox="0 0 330 192" role="img" aria-label="A long charged line with a coaxial Gaussian cylinder of radius r and length L. The field points straight away from the line and crosses only the curved side" font-size="14" fill="var(--ink)"><path d="M126 40L126 17.2" stroke="var(--move)" stroke-width="2"/><path d="M126 10L129.8 19L122.2 19Z" fill="var(--move)"/><path d="M126 128L126 150.8" stroke="var(--move)" stroke-width="2"/><path d="M126 158L122.2 149L129.8 149Z" fill="var(--move)"/><path d="M165 40L165 17.2" stroke="var(--move)" stroke-width="2"/><path d="M165 10L168.8 19L161.2 19Z" fill="var(--move)"/><path d="M165 128L165 150.8" stroke="var(--move)" stroke-width="2"/><path d="M165 158L161.2 149L168.8 149Z" fill="var(--move)"/><path d="M204 40L204 17.2" stroke="var(--move)" stroke-width="2"/><path d="M204 10L207.8 19L200.2 19Z" fill="var(--move)"/><path d="M204 128L204 150.8" stroke="var(--move)" stroke-width="2"/><path d="M204 158L200.2 149L207.8 149Z" fill="var(--move)"/><path d="M96 40H234A11 44 0 0 1 234 128H96A11 44 0 0 1 96 40Z" fill="var(--move2)" stroke="var(--move2)" stroke-width="1.8" fill-opacity="0.1"/><path d="M96 40A11 44 0 0 1 96 128" fill="none" stroke="var(--move2)" stroke-width="1.4" stroke-dasharray="4 3"/><path d="M234 40A11 44 0 0 0 234 128" fill="none" stroke="var(--move2)" stroke-width="1.4"/><path d="M12 84L318 84" stroke="var(--kaki)" stroke-width="4"/><text x="300" y="74" fill="var(--kaki)" text-anchor="middle" font-size="15"><tspan font-style="italic">λ</tspan></text><path d="M150 84L150 40" stroke="var(--ink)" stroke-width="1.2"/><text x="142" y="68" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan></text><path d="M96 170L234 170M96 175L96 165M234 175L234 165" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="165" y="187" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">L</tspan></text><text x="218" y="24" fill="var(--move)" font-size="15"><tspan font-weight="700">E</tspan></text></svg>

surface :: coaxial cylinder; the ends give 0
result :: \(E=\lambda/(2\pi\epsilon_0r)\)

### Sheet and jump
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="158" viewBox="0 0 330 180" role="img" aria-label="A charged sheet seen edge on with a pillbox through it. The field leaves through both caps, area A each, and nothing passes through the side" font-size="14" fill="var(--ink)"><path d="M34 84L34 36.4" stroke="var(--move)" stroke-width="1.6"/><path d="M34 30L37.4 38L30.6 38Z" fill="var(--move)"/><path d="M34 96L34 143.6" stroke="var(--move)" stroke-width="1.6"/><path d="M34 150L30.6 142L37.4 142Z" fill="var(--move)"/><path d="M78 84L78 36.4" stroke="var(--move)" stroke-width="1.6"/><path d="M78 30L81.4 38L74.6 38Z" fill="var(--move)"/><path d="M78 96L78 143.6" stroke="var(--move)" stroke-width="1.6"/><path d="M78 150L74.6 142L81.4 142Z" fill="var(--move)"/><path d="M250 84L250 36.4" stroke="var(--move)" stroke-width="1.6"/><path d="M250 30L253.4 38L246.6 38Z" fill="var(--move)"/><path d="M250 96L250 143.6" stroke="var(--move)" stroke-width="1.6"/><path d="M250 150L246.6 142L253.4 142Z" fill="var(--move)"/><path d="M286 84L286 36.4" stroke="var(--move)" stroke-width="1.6"/><path d="M286 30L289.4 38L282.6 38Z" fill="var(--move)"/><path d="M286 96L286 143.6" stroke="var(--move)" stroke-width="1.6"/><path d="M286 150L282.6 142L289.4 142Z" fill="var(--move)"/><path d="M165 46L165 16" stroke="var(--move)" stroke-width="2.4"/><path d="M165 8L169.2 18L160.8 18Z" fill="var(--move)"/><path d="M165 134L165 164" stroke="var(--move)" stroke-width="2.4"/><path d="M165 172L160.8 162L169.2 162Z" fill="var(--move)"/><path d="M127 50A38 9 0 0 1 203 50V130A38 9 0 0 1 127 130Z" fill="var(--move2)" stroke="var(--move2)" stroke-width="1.8" fill-opacity="0.12"/><path d="M127 50A38 9 0 0 0 203 50" fill="none" stroke="var(--move2)" stroke-width="1.8"/><rect x="10" y="86" width="310" height="8" fill="var(--kaki)" fill-opacity="0.9"/><text x="310" y="78" fill="var(--kaki)" text-anchor="middle" font-size="15"><tspan font-style="italic">σ</tspan></text><text x="176" y="18" fill="var(--move)" font-size="15"><tspan font-weight="700">E</tspan></text><text x="210" y="50" fill="var(--move2)" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">cap <tspan font-style="italic">A</tspan></text></svg>

surface :: pillbox through the sheet, two caps
sheet :: \(\sigma/2\epsilon_0,\) at any distance
two sheets :: \(\sigma/\epsilon_0\) between, 0 outside
jump :: \(E_\perp\) changes by \(\sigma/\epsilon_0\)

### Fields to know by heart (wide)
point charge :: \(kq/r^2\)
infinite line :: \(\lambda/(2\pi\epsilon_0r)=2k\lambda/r\)
infinite sheet :: \(\sigma/2\epsilon_0\)
uniform ball, inside :: \(kQr/R^3\)
thin shell, inside :: 0
ring, on the axis :: \(kQz/(z^2+R^2)^{3/2}\)
disk, on the axis :: \(\cfrac{\sigma}{2\epsilon_0}\Big(1-\cfrac{z}{\sqrt{z^2+R^2}}\Big)\)
dipole, far away :: \(2kp/r^3\) on the axis, \(kp/r^3\) on the bisector

## [practice] Check yourself | try first, then open the answer

? A long straight wire with charge \(\lambda>0\) per length runs along the axis of a long thin cylindrical shell of radius \(b\) carrying \(-\lambda\) per length. Find \(E\) inside and outside the shell. | the line, with a second conductor
: Use a cylinder of radius \(r\) and length \(L,\) as for a single line.

For \(r<b\) it encloses only the wire, so \(E=\cfrac{\lambda}{2\pi\epsilon_0r},\) pointing outward. For \(r>b\) it encloses \(\lambda L-\lambda L=0,\) so \(E=0.\)

Check with the jump at the shell. Its density is \(\sigma=-\lambda/2\pi b,\) and the field drops there from \(\cfrac{\lambda}{2\pi\epsilon_0b}\) to 0. The change is exactly \(\sigma/\epsilon_0.\)

**思路** 这就是同轴电缆：外层导体把场完全关在里面，外面没有电场，所以同轴线既不受外界干扰，也不干扰别人。顺便用跳变条件检查了一次。

? An infinite slab fills \(-a<x<a\) with uniform charge density \(\rho.\) Find \(E(x)\) everywhere. | the pillbox, inside and outside a slab
: By symmetry \(\mathbf{E}\) points along \(x,\) away from the middle plane, and in the middle plane it is zero. Take a pillbox from \(-x\) to \(+x\) with caps of area \(A.\) The flux through it is \(2E(x)A.\)

Inside the slab the box encloses \(\rho\cdot2|x|A,\) so \(E=\cfrac{\rho|x|}{\epsilon_0}.\) Outside it encloses \(\rho\cdot2aA,\) so \(E=\cfrac{\rho a}{\epsilon_0},\) the same at every distance.

Check: from outside, the slab looks like a sheet with \(\sigma=2a\rho,\) and \(\sigma/2\epsilon_0=\rho a/\epsilon_0.\)

**思路** 关键是让药盒关于中面对称放置，这样两个底面上的 \(E\) 大小相同，通量是 \(2EA\text{。}\)如果药盒一端放在中面上，就要用到 \(E(0)=0\) 这个对称性结论，也可以。

? A ball of radius \(R\) has \(\rho=\rho_0(1-r/R).\) (a) Find its total charge. (b) Find \(E(r)\) inside. (c) Where inside is \(E\) largest, and how large is it? | the ball, with a density that varies
: (a) Thin shells: \[\begin{aligned}Q&= \int_0^R\rho_0\Big(1-\frac rR\Big)4\pi r^2dr\\ &= 4\pi\rho_0\Big(\frac{R^3}{3}-\frac{R^3}{4}\Big)\\ &= \frac{\pi\rho_0R^3}{3}\end{aligned}\]

(b) The same integral up to \(r\) gives \(Q_{\rm enc}=4\pi\rho_0\Big(\cfrac{r^3}{3}-\cfrac{r^4}{4R}\Big),\) so \[\begin{aligned}E(r)&= \frac{Q_{\rm enc}}{4\pi\epsilon_0r^2}\\ &= \frac{\rho_0}{\epsilon_0}\Big(\frac r3-\frac{r^2}{4R}\Big)\end{aligned}\]

(c) \(dE/dr=0\) gives \(\frac13=r/2R,\) so \(r=2R/3.\) There \(E_{\max}=\rho_0R/9\epsilon_0.\)

Check at the surface: \(E(R)=\rho_0R/12\epsilon_0,\) which equals \(kQ/R^2\) with the \(Q\) of part (a).

**思路** 非均匀分布的套路：用薄球壳积出 \(Q_{\rm enc}(r)\text{，}\)再除以 \(4\pi\epsilon_0r^2\text{。}\)最后一定在 \(r=R\) 处和外面的 \(kQ/R^2\) 对一下，两边必须相等（这里没有面电荷，场不跳变）。

? (a) An infinitely long solid cylinder of radius \(R\) has uniform charge density \(\rho.\) Find \(\mathbf{E}\) inside it as a vector. (b) Now a long cylindrical hole is drilled parallel to the axis; the axis of the hole is displaced from the axis of the cylinder by the vector \(\mathbf{d}.\) Show that the field inside the hole is uniform. | Purcell 1.27, with cylinders instead of spheres · harder
: (a) Take a coaxial cylinder of radius \(r<R\) and length \(L{:}\) \(E\cdot2\pi rL=\rho\pi r^2L/\epsilon_0,\) so \(E=\cfrac{\rho r}{2\epsilon_0}.\) As a vector, \(\mathbf{E}=\cfrac{\rho}{2\epsilon_0}\,\mathbf{r}_\perp,\) where \(\mathbf{r}_\perp\) runs from the axis straight to the point.

(b) The object is a full cylinder of density \(+\rho\) plus a cylinder of density \(-\rho\) that fills the hole. At a point inside the hole the two axes are \(\mathbf{r}_\perp\) and \(\mathbf{r}_\perp-\mathbf{d}\) away: \[\begin{aligned}\mathbf{E}&= \frac{\rho}{2\epsilon_0}\,\mathbf{r}_\perp-\frac{\rho}{2\epsilon_0}\,(\mathbf{r}_\perp-\mathbf{d})\\ &= \frac{\rho}{2\epsilon_0}\,\mathbf{d}\end{aligned}\]

The point has dropped out, so the field is the same everywhere in the hole. For \(\rho>0\) it points from the axis of the cylinder toward the axis of the hole.

**思路** “挖洞”问题一律用叠加：洞 = 正电荷的实心体 + 填满洞的负电荷体。两个场都写成向量，位置向量相减后只剩常向量 \(\mathbf{d}\text{。}\)Purcell Problem 1.27 是球形空腔的版本，答案是 \(\rho\mathbf{d}/(3\epsilon_0)\text{，}\)做完这题可以去对照。
