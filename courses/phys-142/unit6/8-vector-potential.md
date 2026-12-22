# The vector potential | Purcell 6.3 · a potential for the magnetic field

## Writing the field as a curl | Purcell 6.3
The electric field of charges at rest has no curl. That is why we could write it as the slope of a potential. The magnetic field does have a curl, so this way is closed. But it has no divergence, and this opens another way. A field without divergence can always be written as the *curl* of another field.

!copy Vector potential: \(\mathbf{B}={\nabla\times\mathbf{A}}\)

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="190" viewBox="0 0 344 190" role="img" aria-label="A wire with its vector potential. The arrows of A are parallel to the current and get shorter with the distance. A small paddle wheel in this pattern would turn, and its axis is the direction of B" font-size="14" fill="var(--ink)"><path d="M48 12L48 172" stroke="var(--kaki)" stroke-width="4.4"/><path d="M48 32.5L54.3 47.5L41.7 47.5Z" fill="var(--kaki)"/><text x="36" y="42" fill="var(--kaki)" text-anchor="end" font-size="16"><tspan font-style="italic">I</tspan></text><path d="M78 151L78 40.2" stroke="var(--move2)" stroke-width="2.2"/><path d="M78 33L81.8 42L74.2 42Z" fill="var(--move2)"/><path d="M106 140L106 51.2" stroke="var(--move2)" stroke-width="2.2"/><path d="M106 44L109.8 53L102.2 53Z" fill="var(--move2)"/><path d="M134 132L134 59.2" stroke="var(--move2)" stroke-width="2.2"/><path d="M134 52L137.8 61L130.2 61Z" fill="var(--move2)"/><path d="M162 126L162 65.2" stroke="var(--move2)" stroke-width="2.2"/><path d="M162 58L165.8 67L158.2 67Z" fill="var(--move2)"/><path d="M190 121L190 70.2" stroke="var(--move2)" stroke-width="2.2"/><path d="M190 63L193.8 72L186.2 72Z" fill="var(--move2)"/><path d="M218 117L218 74.2" stroke="var(--move2)" stroke-width="2.2"/><path d="M218 67L221.8 76L214.2 76Z" fill="var(--move2)"/><text x="92" y="24" fill="var(--move2)" text-anchor="middle" font-size="16"><tspan font-weight="700">A</tspan></text><circle cx="148" cy="96" r="17" fill="var(--surface)" fill-opacity="0.88" style="stroke:var(--arrow)" stroke-width="1.6"/><path d="M133.1 87.8L162.9 104.2" style="stroke:var(--arrow)" stroke-width="1.6"/><path d="M156.2 81.1L139.8 110.9" style="stroke:var(--arrow)" stroke-width="1.6"/><path d="M131.9 76.8A25 25 0 0 1 171.5 87.4" fill="none" style="stroke:var(--arrow)" stroke-width="1.8"/><path d="M172.6 90.4L165.9 83.2L173 80.7Z" fill="var(--arrow)"/><text x="240" y="84" font-size="13">the stronger side</text><text x="240" y="100" font-size="13">wins: it turns,</text><text x="240" y="116" font-size="13">so ∇×<tspan font-weight="700">A</tspan> ≠ 0</text><text x="148" y="184" fill="var(--arrow)" text-anchor="middle" font-size="13"><tspan font-weight="700">B</tspan> into the page</text></svg>

The field \(\mathbf{A}\) is called the **vector potential**. With it, \({\nabla\cdot\mathbf{B}}=0\) is guaranteed, because the divergence of a curl is always zero (Unit 2, section 8). The drawing shows the \(\mathbf{A}\) of a long wire. Its arrows are parallel to the current and get shorter with the distance. A paddle wheel in this pattern turns, and its axis is the direction of \(\mathbf{B}.\)

\(\mathbf{A}\) is not unique. Add the gradient of any function to it, and \(\mathbf{B}\) stays the same, because a gradient has no curl. It is like the free constant in \(\phi,\) only with much more freedom. We use this freedom to demand \({\nabla\cdot\mathbf{A}}=0.\)

### Worked example: Two potentials for one uniform field
Let \(\mathbf{B}\) have the size \(B\) and point along \(z.\) Try \(\mathbf{A}=(0,\,Bx,\,0).\) The \(z\) component of its curl is \(\partial_x(Bx)=B,\) and the others are zero. It works.

Try \(\mathbf{A}'=\frac12B\,(-y,\,x,\,0).\) The \(z\) component is \(\frac12B+\frac12B=B.\) It works as well. The difference of the two, \(\frac12B\,(y,\,x,\,0),\) is the gradient of \(\frac12Bxy.\)

### 讲解: 既然没有散度，就写成旋度
静电场没有旋度，所以能写成 \(-\nabla\phi\text{。}\)磁场有旋度，写不成梯度；但它没有散度，而“没有散度的场一定能写成某个场的旋度”，于是 \(\mathbf{B}={\nabla\times\mathbf{A}}\text{。}\)

怎么想象 \(\mathbf{A}\text{？}\)对电流来说，它大致和电流平行，离电流越远越弱。这种“一边强一边弱”的平行箭头里，叶轮会转，转轴方向就是 \(\mathbf{B}\text{。}\)

\(\mathbf{A}\) 不唯一：加上任意函数的梯度，\(\mathbf{B}\) 都不变。就像电势可以差一个常数，这里的自由度更大。通常再加一个条件 \({\nabla\cdot\mathbf{A}}=0\) 把它固定得更死。

## Finding it from the currents | Purcell 6.3–6.4
Put \(\mathbf{B}={\nabla\times\mathbf{A}}\) into Ampère's law. The result is an equation that you have already solved.

1. **Ampère's law** becomes \(\nabla\times({\nabla\times\mathbf{A}})=\mu_0\mathbf{J}.\)
2. **A rule for the double curl:** \(\nabla\times({\nabla\times\mathbf{A}})=\nabla({\nabla\cdot\mathbf{A}})-\nabla^2\mathbf{A}.\) With \({\nabla\cdot\mathbf{A}}=0\) only the last term is left.
3. **So** \(\nabla^2\mathbf{A}=-\mu_0\mathbf{J}.\) For each component this is Poisson's equation, \(\nabla^2\phi=-\rho/\epsilon_0,\) with \(\mu_0J_x\) in the place of \(\rho/\epsilon_0.\)
4. **The solution** is therefore the one of Unit 2, with the same exchange.

!copy \(\mathbf{A}=\cfrac{\mu_0}{4\pi}\displaystyle\int\cfrac{\mathbf{J}\,dV}{r};\) thin wire: \(\cfrac{\mu_0I}{4\pi}\displaystyle\int\cfrac{d\mathbf{l}}{r}\)

Every piece of current adds an \(\mathbf{A}\) that is parallel to itself and falls as \(1/r.\) Take the curl of what one piece adds, and you get the Biot–Savart law. This is where it comes from.

### Worked example: The vector potential of a long wire
By symmetry \(\mathbf{A}\) points along the wire and depends only on \(r.\) For such a field the curl runs in circles, with the size \(-dA/dr.\) It must equal \(\mu_0I/2\pi r,\) so \[A=-\frac{\mu_0I}{2\pi}\ln r+\text{const}\]

The potential of a line of charge is \(-\cfrac{\lambda}{2\pi\epsilon_0}\ln r.\) It is the same function with other letters.

### 讲解: 变成三个泊松方程
把 \(\mathbf{B}={\nabla\times\mathbf{A}}\) 代进安培定律，用一条向量恒等式，再用 \({\nabla\cdot\mathbf{A}}=0\text{，}\)就得到 \(\nabla^2\mathbf{A}=-\mu_0\mathbf{J}\text{。}\)它的每个分量都和电势的泊松方程一模一样，所以解也照抄：电荷密度换成电流密度，常数换一下。

好处是：\(\mathbf{A}\) 的积分里没有叉积，每一小段电流贡献的 \(\mathbf{A}\) 和自己平行，大小按 \(1/r\) 减小。再取旋度，就得到毕奥–萨伐尔定律。

## What it is good for: flux | Purcell 6.3, with Stokes' theorem
Walk around a closed loop and add up \(\mathbf{A}\) along the way. By Stokes' theorem the sum is \(\int({\nabla\times\mathbf{A}})\cdot d\mathbf{A},\) and this is \(\int\mathbf{B}\cdot d\mathbf{A},\) the **magnetic flux** \(\Phi\) through the loop. (Careful: here \(d\mathbf{A}\) is a piece of area.) The edge alone tells you how much field passes through the middle.

!copy \(\displaystyle\oint\mathbf{A}\cdot d\mathbf{l}=\Phi,\) the flux of \(\mathbf{B}\) through the loop

With enough symmetry this is also the quickest way to find \(\mathbf{A}.\)

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="186" viewBox="0 0 344 186" role="img" aria-label="A long coil from the front. The field B is inside only. The vector potential runs around, also outside. The graph shows A growing with r inside and falling as one over r outside" font-size="14" fill="var(--ink)"><circle cx="84" cy="92" r="38" fill="var(--arrow)" fill-opacity="0.08" stroke="var(--kaki)" stroke-width="3.4"/><circle cx="64" cy="72" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="72" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="72" r="2.4" fill="var(--arrow)"/><circle cx="64" cy="92" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="92" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="92" r="2.4" fill="var(--arrow)"/><circle cx="64" cy="112" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="112" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="112" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="92" r="22" fill="none" stroke="var(--move2)" stroke-width="1.8"/><path d="M103.1 80.2L109.8 87.4L102.7 90Z" fill="var(--move2)"/><path d="M64.3 81.3L67.1 72L72.9 76.8Z" fill="var(--move2)"/><path d="M84.6 114.4L75.1 116.6L76.4 109.2Z" fill="var(--move2)"/><circle cx="84" cy="92" r="54" fill="none" stroke="var(--move2)" stroke-width="1.8"/><path d="M133.2 69.3L139.8 76.5L132.7 79.1Z" fill="var(--move2)"/><path d="M39.7 60.7L42.6 51.4L48.4 56.3Z" fill="var(--move2)"/><path d="M79.1 146L69.5 148.1L70.8 140.7Z" fill="var(--move2)"/><circle cx="84" cy="92" r="74" fill="none" stroke="var(--move2)" stroke-width="1.8"/><path d="M152 62.5L158.6 69.6L151.5 72.2Z" fill="var(--move2)"/><path d="M24.4 47.9L27.3 38.6L33.1 43.4Z" fill="var(--move2)"/><path d="M75.6 165.7L66.1 167.8L67.4 160.4Z" fill="var(--move2)"/><path d="M196 140L329.6 140" stroke="var(--ink)" stroke-width="1.4"/><path d="M336 140L328 143.4L328 136.6Z" fill="var(--ink)"/><path d="M196 140L196 26.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M196 20L199.4 28L192.6 28Z" fill="var(--ink)"/><path d="M196 140L234 56L239.7 67L243.5 72.8L247.3 77.8L251.1 82.1L256.8 87.5L260.6 90.6L266.3 94.6L272 98L277.7 100.9L285.3 104.3L292.9 107.1L308.1 111.5L327.1 115.7" fill="none" stroke="var(--move2)" stroke-width="2.8"/><path d="M196 96L234 96L234 140" fill="none" style="stroke:var(--arrow)" stroke-width="2" stroke-dasharray="5 3"/><text x="234" y="157" text-anchor="middle" font-size="14"><tspan font-style="italic">R</tspan></text><text x="332" y="157" text-anchor="middle" font-size="14"><tspan font-style="italic">r</tspan></text><text x="260" y="74" fill="var(--move2)" font-size="16"><tspan font-style="italic">A</tspan></text><text x="202" y="90" fill="var(--arrow)" font-size="15"><tspan font-style="italic">B</tspan></text><text x="84" y="182" fill="var(--arrow)" text-anchor="middle" font-size="13"><tspan font-weight="700">B</tspan> inside only</text></svg>

### Worked example: Inside and outside a long coil
By symmetry \(\mathbf{A}\) runs in circles, like the current. **Inside** a circle of radius \(r\) has the flux \(B\pi r^2,\) so \(A\cdot2\pi r=B\pi r^2\) and \(A=\frac12Br.\) **Outside** the flux is always \(B\pi R^2,\) so \(A=\cfrac{BR^2}{2r}.\)

Outside the coil there is no magnetic field, but there is a vector potential. This is no contradiction. Circles that fall off as \(1/r\) have no curl. It is the vortex once more.

---

Is \(\mathbf{A}\) more than a trick? For now it is a tool. But in Unit 8 the current in such a coil will change, and then there is an electric field outside, where \(\mathbf{B}\) is zero. It will be \(-\partial\mathbf{A}/\partial t.\)

### 讲解: 沿边走一圈，就知道穿过多少磁通
斯托克斯定理给出 \(\oint\mathbf{A}\cdot d\mathbf{l}=\Phi\text{：}\)沿着回路把 \(\mathbf{A}\) 加起来，等于穿过回路的磁通量。第 8 单元的电磁感应全部围绕磁通量，所以这个关系很有用。

长螺线管外面 \(\mathbf{B}=0\text{，}\)但 \(\mathbf{A}\ne0\text{，}\)因为绕着线圈走一圈，里面的磁通不为零。电流变化时，外面会出现电场 \(-\partial\mathbf{A}/\partial t\text{，}\)哪怕那里从来没有磁场。这是 \(\mathbf{A}\) 第一次显示出它不只是计算工具。

## Common confusions | why each one is tempting
- **“\(\mathbf{A}\) points along \(\mathbf{B}.\)”** It is more like the current: parallel to it. \(\mathbf{B}\) circles around.
- **“If \(\mathbf{B}=0\) in a region, \(\mathbf{A}=0\) there too.”** Outside a long coil \(\mathbf{A}\) is not zero. Only its curl is.
- **“There is one right \(\mathbf{A}.\)”** There are endlessly many. All of them give the same \(\mathbf{B}\) and the same flux through every loop.
- **“\(\mathbf{A}\) and \(d\mathbf{A}\) belong together.”** They only share a letter. One is the vector potential, the other a piece of area.

## [copy] In your notebook | drawings first, then the why
### Vector potential
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="167" viewBox="0 0 344 190" role="img" aria-label="A wire with its vector potential. The arrows of A are parallel to the current and get shorter with the distance. A small paddle wheel in this pattern would turn, and its axis is the direction of B" font-size="14" fill="var(--ink)"><path d="M48 12L48 172" stroke="var(--kaki)" stroke-width="4.4"/><path d="M48 32.5L54.3 47.5L41.7 47.5Z" fill="var(--kaki)"/><text x="36" y="42" fill="var(--kaki)" text-anchor="end" font-size="16"><tspan font-style="italic">I</tspan></text><path d="M78 151L78 40.2" stroke="var(--move2)" stroke-width="2.2"/><path d="M78 33L81.8 42L74.2 42Z" fill="var(--move2)"/><path d="M106 140L106 51.2" stroke="var(--move2)" stroke-width="2.2"/><path d="M106 44L109.8 53L102.2 53Z" fill="var(--move2)"/><path d="M134 132L134 59.2" stroke="var(--move2)" stroke-width="2.2"/><path d="M134 52L137.8 61L130.2 61Z" fill="var(--move2)"/><path d="M162 126L162 65.2" stroke="var(--move2)" stroke-width="2.2"/><path d="M162 58L165.8 67L158.2 67Z" fill="var(--move2)"/><path d="M190 121L190 70.2" stroke="var(--move2)" stroke-width="2.2"/><path d="M190 63L193.8 72L186.2 72Z" fill="var(--move2)"/><path d="M218 117L218 74.2" stroke="var(--move2)" stroke-width="2.2"/><path d="M218 67L221.8 76L214.2 76Z" fill="var(--move2)"/><text x="92" y="24" fill="var(--move2)" text-anchor="middle" font-size="16"><tspan font-weight="700">A</tspan></text><circle cx="148" cy="96" r="17" fill="var(--surface)" fill-opacity="0.88" style="stroke:var(--arrow)" stroke-width="1.6"/><path d="M133.1 87.8L162.9 104.2" style="stroke:var(--arrow)" stroke-width="1.6"/><path d="M156.2 81.1L139.8 110.9" style="stroke:var(--arrow)" stroke-width="1.6"/><path d="M131.9 76.8A25 25 0 0 1 171.5 87.4" fill="none" style="stroke:var(--arrow)" stroke-width="1.8"/><path d="M172.6 90.4L165.9 83.2L173 80.7Z" fill="var(--arrow)"/><text x="240" y="84" font-size="13">the stronger side</text><text x="240" y="100" font-size="13">wins: it turns,</text><text x="240" y="116" font-size="13">so ∇×<tspan font-weight="700">A</tspan> ≠ 0</text><text x="148" y="184" fill="var(--arrow)" text-anchor="middle" font-size="13"><tspan font-weight="700">B</tspan> into the page</text></svg>

meaning :: \(\mathbf{B}={\nabla\times\mathbf{A}}\)
possible because :: \({\nabla\cdot\mathbf{B}}=0\)
freedom :: add any gradient; choose \({\nabla\cdot\mathbf{A}}=0\)
from currents :: \(\nabla^2\mathbf{A}=-\mu_0\mathbf{J},\) like \(\phi\) and \(\rho\)

### Flux
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="164" viewBox="0 0 344 186" role="img" aria-label="A long coil from the front. The field B is inside only. The vector potential runs around, also outside. The graph shows A growing with r inside and falling as one over r outside" font-size="14" fill="var(--ink)"><circle cx="84" cy="92" r="38" fill="var(--arrow)" fill-opacity="0.08" stroke="var(--kaki)" stroke-width="3.4"/><circle cx="64" cy="72" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="72" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="72" r="2.4" fill="var(--arrow)"/><circle cx="64" cy="92" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="92" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="92" r="2.4" fill="var(--arrow)"/><circle cx="64" cy="112" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="112" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="112" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="92" r="22" fill="none" stroke="var(--move2)" stroke-width="1.8"/><path d="M103.1 80.2L109.8 87.4L102.7 90Z" fill="var(--move2)"/><path d="M64.3 81.3L67.1 72L72.9 76.8Z" fill="var(--move2)"/><path d="M84.6 114.4L75.1 116.6L76.4 109.2Z" fill="var(--move2)"/><circle cx="84" cy="92" r="54" fill="none" stroke="var(--move2)" stroke-width="1.8"/><path d="M133.2 69.3L139.8 76.5L132.7 79.1Z" fill="var(--move2)"/><path d="M39.7 60.7L42.6 51.4L48.4 56.3Z" fill="var(--move2)"/><path d="M79.1 146L69.5 148.1L70.8 140.7Z" fill="var(--move2)"/><circle cx="84" cy="92" r="74" fill="none" stroke="var(--move2)" stroke-width="1.8"/><path d="M152 62.5L158.6 69.6L151.5 72.2Z" fill="var(--move2)"/><path d="M24.4 47.9L27.3 38.6L33.1 43.4Z" fill="var(--move2)"/><path d="M75.6 165.7L66.1 167.8L67.4 160.4Z" fill="var(--move2)"/><path d="M196 140L329.6 140" stroke="var(--ink)" stroke-width="1.4"/><path d="M336 140L328 143.4L328 136.6Z" fill="var(--ink)"/><path d="M196 140L196 26.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M196 20L199.4 28L192.6 28Z" fill="var(--ink)"/><path d="M196 140L234 56L239.7 67L243.5 72.8L247.3 77.8L251.1 82.1L256.8 87.5L260.6 90.6L266.3 94.6L272 98L277.7 100.9L285.3 104.3L292.9 107.1L308.1 111.5L327.1 115.7" fill="none" stroke="var(--move2)" stroke-width="2.8"/><path d="M196 96L234 96L234 140" fill="none" style="stroke:var(--arrow)" stroke-width="2" stroke-dasharray="5 3"/><text x="234" y="157" text-anchor="middle" font-size="14"><tspan font-style="italic">R</tspan></text><text x="332" y="157" text-anchor="middle" font-size="14"><tspan font-style="italic">r</tspan></text><text x="260" y="74" fill="var(--move2)" font-size="16"><tspan font-style="italic">A</tspan></text><text x="202" y="90" fill="var(--arrow)" font-size="15"><tspan font-style="italic">B</tspan></text><text x="84" y="182" fill="var(--arrow)" text-anchor="middle" font-size="13"><tspan font-weight="700">B</tspan> inside only</text></svg>

rule :: \(\oint\mathbf{A}\cdot d\mathbf{l}=\Phi\)
long coil :: inside \(\frac12Br,\) outside \(BR^2/2r\)
surprise :: \(\mathbf{A}\ne0\) where \(\mathbf{B}=0\)

## [practice] Check yourself | try first, then open the answer

? For a uniform field \(B\) along \(z,\) take \(\mathbf{A}=\frac12B\,(-y,\,x,\,0).\) (a) Check its curl and its divergence. (b) What do its arrows look like? (c) How large is \(\oint\mathbf{A}\cdot d\mathbf{l}\) around a circle of radius \(r\) about the origin? | a first check
: (a) \(({\nabla\times\mathbf{A}})_z=\partial_x(\frac12Bx)-\partial_y(-\frac12By)=B,\) the other components are zero. \({\nabla\cdot\mathbf{A}}=0.\)

(b) They run in circles around the \(z\) axis, and their length \(\frac12Br\) grows with the distance. This is the “rotation” field of Unit 2.

(c) \(\frac12Br\cdot2\pi r=B\pi r^2,\) which is the flux through the circle.

**思路** (c) 就是 \(\oint\mathbf{A}\cdot d\mathbf{l}=\Phi\) 的最简单的例子。

? In some region \(\mathbf{A}=(0,\,0,\,-c(x^2+y^2)),\) with a constant \(c.\) Find \(\mathbf{B}\) and the current density \(\mathbf{J}.\) Where have you met this field? | from A to B to J
: \(\mathbf{B}=(\partial_yA_z,\,-\partial_xA_z,\,0)=2c\,(-y,\,x,\,0).\) It runs in circles and grows in proportion to \(r.\)

\({\nabla\times\mathbf{B}}\) has the \(z\) component \(2c+2c=4c,\) so \(J=4c/\mu_0\) along \(z,\) the same everywhere.

This is the inside of a thick wire: \(B=2cr=\frac12\mu_0Jr,\) as in [section 5](#s5).

**思路** 一路求导：\(\mathbf{A}\to\mathbf{B}\to\mathbf{J}\text{。}\)反过来从电流求场要积分，所以先猜再验证常常更快。

? Next to a long wire lies a rectangle of the length \(l,\) between the distances \(a\) and \(b\) from the wire. Find the magnetic flux through it (a) by adding up \(\mathbf{B},\) (b) with the vector potential of the wire. | flux in two ways

<svg xmlns="http://www.w3.org/2000/svg" width="300" height="158" viewBox="0 0 300 158" role="img" aria-label="A long wire and next to it a rectangle of length l between the distances a and b" font-size="14" fill="var(--ink)"><path d="M12 24L290 24" fill="none" stroke="var(--kaki)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M51 24L37 29.9L37 18.1Z" fill="var(--kaki)"/><text x="74" y="16" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">I</tspan></text><rect x="110" y="62" width="130" height="72" fill="var(--arrow)" fill-opacity="0.07" stroke="var(--move2)" stroke-width="2.2"/><path d="M120.4 70.4L127.6 77.6M127.6 70.4L120.4 77.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M140.4 70.4L147.6 77.6M147.6 70.4L140.4 77.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M160.4 70.4L167.6 77.6M167.6 70.4L160.4 77.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M180.4 70.4L187.6 77.6M187.6 70.4L180.4 77.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M200.4 70.4L207.6 77.6M207.6 70.4L200.4 77.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M220.4 70.4L227.6 77.6M227.6 70.4L220.4 77.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M120.4 88.4L127.6 95.6M127.6 88.4L120.4 95.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M145.4 88.4L152.6 95.6M152.6 88.4L145.4 95.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M170.4 88.4L177.6 95.6M177.6 88.4L170.4 95.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M195.4 88.4L202.6 95.6M202.6 88.4L195.4 95.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M220.4 88.4L227.6 95.6M227.6 88.4L220.4 95.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M120.4 118.4L127.6 125.6M127.6 118.4L120.4 125.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M154.4 118.4L161.6 125.6M161.6 118.4L154.4 125.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M188.4 118.4L195.6 125.6M195.6 118.4L188.4 125.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M222.4 118.4L229.6 125.6M229.6 118.4L222.4 125.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M82 24L82 62M77 24L87 24M77 62L87 62" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="74" y="48" fill="var(--muted)" text-anchor="end" font-size="15"><tspan font-style="italic">a</tspan></text><path d="M262 24L262 134M257 24L267 24M257 134L267 134" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="270" y="84" fill="var(--muted)" font-size="15"><tspan font-style="italic">b</tspan></text><text x="175" y="152" fill="var(--muted)" text-anchor="middle" font-size="15"><tspan font-style="italic">l</tspan></text></svg>

: (a) \(B=\mu_0I/2\pi r\) is constant along strips parallel to the wire: \[\begin{aligned}\Phi&= \int_a^b\frac{\mu_0I}{2\pi r}\,l\,dr\\ &= \frac{\mu_0Il}{2\pi}\ln\frac ba\end{aligned}\]

(b) \(\mathbf{A}\) is parallel to the wire, so only the two long sides of the rectangle count, with opposite signs: \(\Phi=\big[A(a)-A(b)\big]l.\) With \(A=-\cfrac{\mu_0I}{2\pi}\ln r\) this gives the same result, without an integral.

**思路** 第 8 单元算互感时会再用到这个磁通，值得记住。

? Outside a long coil \(\mathbf{B}=0,\) so \({\nabla\times\mathbf{A}}=0\) there. Yet \(\oint\mathbf{A}\cdot d\mathbf{l}\) around the coil is not zero. (a) How is this possible? (b) Could you choose another \(\mathbf{A},\) with the same \(\mathbf{B},\) that is zero everywhere outside the coil? | a region with a hole · harder
: (a) Stokes' theorem needs the curl on the *whole* surface inside the loop. This surface cuts through the coil, and there \({\nabla\times\mathbf{A}}=\mathbf{B}\) is not zero. The outside alone is a region with a hole in it. It is the same with the vortex in Unit 2, or with the \(\mathbf{B}\) of a wire outside the wire.

(b) No. Another \(\mathbf{A}\) differs from the first one by a gradient, and a gradient adds up to zero around every closed loop. So \(\oint\mathbf{A}\cdot d\mathbf{l}=\Phi\) for every possible choice. If it were zero everywhere outside, the flux would have to be zero.

**思路** “旋度处处为零”只在没有洞的区域里才能推出“环流为零”。洞里藏着磁通，绕着洞走一圈就能感觉到它。
