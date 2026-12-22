=== Part 1 · Purcell 9.1–9.3 | The last piece

# The missing term | Purcell 9.1 and 9.2 · a changing electric field makes a magnetic field

## One loop, two answers | Purcell 9.1
A current \(I\) charges a capacitor. Walk once around the wire and ask for \(\oint\mathbf{B}\cdot d\mathbf{l}.\) Ampère's law says: take a surface that has this loop as its edge, and count the current through it. It should not matter which surface you take.

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="184" viewBox="0 0 344 184" role="img" aria-label="A wire charges a capacitor. A loop runs around the wire. A flat surface with this edge is crossed by the wire. A surface like a bag with the same edge passes between the two plates" font-size="14" fill="var(--ink)"><path d="M92 38C152 22 220 26 225.0 44L225.0 132C220 150 152 154 92 138" fill="var(--move)" stroke="var(--move)" stroke-width="2" stroke-dasharray="6 4" fill-opacity="0.1"/><ellipse cx="92" cy="88" rx="15" ry="50" fill="var(--move2)" fill-opacity="0.28" stroke="var(--move2)" stroke-width="3"/><path d="M10 88L210 88" fill="none" stroke="var(--kaki)" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M240 88L334 88" fill="none" stroke="var(--kaki)" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M210 54L210 122" stroke="var(--ink)" stroke-width="4"/><path d="M240 54L240 122" stroke="var(--ink)" stroke-width="4"/><path d="M55 88L41 93.9L41 82.1Z" fill="var(--kaki)"/><path d="M307 88L293 93.9L293 82.1Z" fill="var(--kaki)"/><text x="48" y="75" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">I</tspan></text><text x="300" y="75" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">I</tspan></text><path d="M92 38A15 50 0 0 0 92 138" fill="none" stroke="var(--move2)" stroke-width="3"/><text x="92" y="170" fill="var(--move2)" text-anchor="middle" font-size="13.5">flat surface</text><text x="214" y="170" fill="var(--move)" text-anchor="middle" font-size="13.5">surface like a bag</text></svg>

- **The flat surface** is crossed by the wire. The answer is \(\mu_0I.\)
- **The surface like a bag** has the same edge, but it passes between the plates. No current goes through it. The answer is zero.

One loop cannot have two answers. So something is missing in the law.

The form for a point says the same. The divergence of a curl is always zero. So \({\nabla\times\mathbf{B}}=\mu_0\mathbf{J}\) demands that \({\nabla\cdot\mathbf{J}}=0.\) But charge piles up on the plates, and there \({\nabla\cdot\mathbf{J}}=-\cfrac{\partial\rho}{\partial t}\) is not zero (Unit 5, section 1). Ampère's law holds only for steady currents.

### 讲解: 安培定律自相矛盾
同一个回路，可以配不同的曲面。平面被导线穿过，得到 \(\mu_0I\text{；}\)袋子形的曲面从电容器两板之间绕过去，没有电流穿过，得到零。一个回路不可能有两个答案。

换成微分形式：旋度的散度永远为零，所以原来的安培定律要求 \({\nabla\cdot\mathbf{J}}=0\text{。}\)可是极板上电荷在堆积，\({\nabla\cdot\mathbf{J}}\ne0\text{。}\)这正是第 5 单元第 1 节预告过的矛盾。

## What sits between the plates | Purcell 9.1 and 9.2
No current runs between the plates. But there is something else, and it is changing: the electric field.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="156" viewBox="0 0 330 156" role="img" aria-label="The current in the wires and the growing electric field between the plates. The rate at which the field grows continues the current" font-size="14" fill="var(--ink)"><path d="M8 70L118 70" fill="none" stroke="var(--kaki)" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M212 70L322 70" fill="none" stroke="var(--kaki)" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M118 24L118 116" stroke="var(--ink)" stroke-width="4.4"/><path d="M212 24L212 116" stroke="var(--ink)" stroke-width="4.4"/><path d="M67 70L53 75.9L53 64.1Z" fill="var(--kaki)"/><path d="M283 70L269 75.9L269 64.1Z" fill="var(--kaki)"/><text x="60" y="57" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">I</tspan></text><text x="276" y="57" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">I</tspan></text><path d="M125 36L198 36" stroke="var(--move)" stroke-width="2.6"/><path d="M206 36L196 40.2L196 31.8Z" fill="var(--move)"/><text x="108" y="41" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="222" y="41" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><path d="M125 59L198 59" stroke="var(--move)" stroke-width="2.6"/><path d="M206 59L196 63.2L196 54.8Z" fill="var(--move)"/><text x="108" y="56" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="222" y="56" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><path d="M125 82L198 82" stroke="var(--move)" stroke-width="2.6"/><path d="M206 82L196 86.2L196 77.8Z" fill="var(--move)"/><text x="108" y="95" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="222" y="95" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><path d="M125 105L198 105" stroke="var(--move)" stroke-width="2.6"/><path d="M206 105L196 109.2L196 100.8Z" fill="var(--move)"/><text x="108" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="222" y="110" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><text x="165" y="146" fill="var(--move)" text-anchor="middle" font-size="14.5"><tspan font-weight="700">E</tspan> grows:  <tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan><tspan dy="-0.21em"> </tspan><tspan font-style="italic">d</tspan>Φ<tspan dy="0.28em" font-size="75%">E</tspan><tspan dy="-0.21em">/</tspan><tspan font-style="italic">dt</tspan> = <tspan font-style="italic">I</tspan></text></svg>

1. **The field** between plates of the area \(A\) is \(E=\cfrac{Q}{\epsilon_0A}.\) So its flux is \(\Phi_E=EA=\cfrac{Q}{\epsilon_0}.\)
2. **It grows with the charge:** \(\epsilon_0\,\cfrac{d\Phi_E}{dt}=\cfrac{dQ}{dt}=I.\)
3. **So this quantity takes over** exactly where the current stops. Add it to the current, and both surfaces give the same answer.

!copy \(\displaystyle\oint\mathbf{B}\cdot d\mathbf{l}=\mu_0\left(I+\epsilon_0\frac{d\Phi_E}{dt}\right)\)

!copy \({\nabla\times\mathbf{B}}=\mu_0\mathbf{J}+\mu_0\epsilon_0\,\cfrac{\partial\mathbf{E}}{\partial t}\)

Maxwell called \(\epsilon_0\,d\Phi_E/dt\) the **displacement current**. The name is old and a little misleading, because no charge moves there. What the term says is this: *a changing electric field makes a magnetic field around it,* just as a current does.

Check the second form. Take the divergence of both sides. The left side is zero. With \(\epsilon_0{\nabla\cdot\mathbf{E}}=\rho\) the right side is \(\mu_0\left({\nabla\cdot\mathbf{J}}+\cfrac{\partial\rho}{\partial t}\right).\) This is zero too, because charge is conserved.

### Worked example: The magnetic field in a capacitor
<svg xmlns="http://www.w3.org/2000/svg" width="344" height="180" viewBox="0 0 344 180" role="img" aria-label="Left: a round plate from the front. The electric field comes out of the page and grows, and the magnetic field runs around it. Right: the magnetic field against the distance. It grows in proportion to r inside and falls as one over r outside" font-size="14" fill="var(--ink)"><circle cx="78" cy="86" r="44" fill="var(--muted)" fill-opacity="0.16" stroke="var(--ink)" stroke-width="2"/><circle cx="52" cy="60" r="2.6" fill="var(--move)"/><circle cx="78" cy="60" r="2.6" fill="var(--move)"/><circle cx="104" cy="60" r="2.6" fill="var(--move)"/><circle cx="52" cy="86" r="2.6" fill="var(--move)"/><circle cx="78" cy="86" r="2.6" fill="var(--move)"/><circle cx="104" cy="86" r="2.6" fill="var(--move)"/><circle cx="52" cy="112" r="2.6" fill="var(--move)"/><circle cx="78" cy="112" r="2.6" fill="var(--move)"/><circle cx="104" cy="112" r="2.6" fill="var(--move)"/><circle cx="78" cy="86" r="22" fill="none" style="stroke:var(--arrow)" stroke-width="1.8"/><path d="M92 68.4L100.6 72.9L94.8 77.7Z" fill="var(--arrow)"/><path d="M55.8 82.7L55.3 73L62.4 75.5Z" fill="var(--arrow)"/><path d="M86.3 106.9L78 112.2L76.7 104.7Z" fill="var(--arrow)"/><circle cx="78" cy="86" r="60" fill="none" style="stroke:var(--arrow)" stroke-width="1.8"/><path d="M121.1 44L129.8 48.5L124 53.3Z" fill="var(--arrow)"/><path d="M20.1 69.7L19.6 60L26.7 62.5Z" fill="var(--arrow)"/><path d="M92.9 144.3L84.6 149.6L83.3 142.1Z" fill="var(--arrow)"/><circle cx="78" cy="86" r="74" fill="none" style="stroke:var(--arrow)" stroke-width="1.8"/><path d="M131.8 35L140.5 39.5L134.7 44.3Z" fill="var(--arrow)"/><path d="M6.9 64.9L6.4 55.2L13.6 57.8Z" fill="var(--arrow)"/><path d="M95.3 158.1L87.1 163.4L85.8 155.9Z" fill="var(--arrow)"/><path d="M192 136L331.6 136" stroke="var(--ink)" stroke-width="1.4"/><path d="M338 136L330 139.4L330 132.6Z" fill="var(--ink)"/><path d="M192 136L192 20.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M192 14L195.4 22L188.6 22Z" fill="var(--ink)"/><path d="M192 136L232 48L238 59.5L242 65.6L246 70.8L250 75.3L256 81L260 84.2L266 88.4L272 92L278 95.1L286 98.6L294 101.5L310 106.2L330 110.5" fill="none" style="stroke:var(--arrow)" stroke-width="2.8"/><path d="M232 136L232 48" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="232" y="153" text-anchor="middle" font-size="14"><tspan font-style="italic">b</tspan></text><text x="334" y="153" text-anchor="middle" font-size="14"><tspan font-style="italic">r</tspan></text><text x="200" y="22" fill="var(--arrow)" font-size="16"><tspan font-style="italic">B</tspan></text><text x="78" y="177" fill="var(--move)" text-anchor="middle" font-size="13.5"><tspan font-weight="700">E</tspan> grows</text></svg>



A current of 2.0 A charges two round plates with the radius \(b=5.0\ \text{cm}.\) How strong is the magnetic field between them?

Walk along a circle of radius \(r\) between the plates. It contains the part \(r^2/b^2\) of the displacement current: \(B\cdot2\pi r=\mu_0I\,\cfrac{r^2}{b^2}.\) So \(B=\mu_0Ir/2\pi b^2.\) At the edge this is \(\cfrac{({2\times10^{-7}})(2.0)}{0.050}={8.0\times10^{-6}}\ \text{T}.\)

This is the same as for a thick wire (Unit 6, section 5). From outside, you cannot tell that the wire is interrupted.

### 讲解: 位移电流：变化的电场顶替电流
极板之间没有电流，但是电场在增长。算一下 \(\epsilon_0\,d\Phi_E/dt\text{，}\)正好等于导线里的电流 \(I\text{，}\)好像电流接着流过去了一样。

把这一项加进安培定律，矛盾就消失了。它的物理意义是：**变化的电场也会产生磁场**，和电流一样绕着转。

“位移电流”只是历史上的名字，那里并没有电荷在移动。

## Why nobody had seen it | Purcell 9.2
Compare the two curl laws in empty space, where there is no current:

!copy \({\nabla\times\mathbf{E}}=-\cfrac{\partial\mathbf{B}}{\partial t},\) \({\nabla\times\mathbf{B}}=\cfrac{1}{c^2}\,\cfrac{\partial\mathbf{E}}{\partial t}\)

They are almost mirror images. The difference is the factor \(\cfrac1{c^2},\) about \(10^{-17}\) in SI units. It makes the new effect tiny, unless the electric field changes extremely fast. So Faraday had no chance to find it in an experiment. Maxwell found it in the 1860s because he wanted a theory without contradictions. In 1887 Heinrich Hertz showed that he was right, with currents that swing about \(10^9\) times per second.

### Worked example: Displacement current in a copper wire
Inside a wire there is an electric field as well, \(E=J/\sigma.\) At 60 Hz it changes at most by \(\omega E\) per second. Compare the displacement current with the real one: \[\begin{aligned}\frac{\epsilon_0\omega E}{\sigma E}&= \frac{({8.9\times10^{-12}})(377)}{5.9\times10^7}\\ &= {6\times10^{-17}}\end{aligned}\]

In a good conductor you can always forget it. In a vacuum it is all there is.

### 讲解: 为什么以前没人发现
两个旋度方程几乎对称，但是新的一项带着 \(1/c^2\text{，}\)约 \(10^{-17}\text{，}\)小得可怜。除非电场变化得非常快，否则根本测不到。

麦克斯韦不是从实验里发现它的，而是因为理论里有矛盾。二十多年后，赫兹用每秒振荡十亿次的电流证实了它。

## Common confusions | why each one is tempting
- **“Charge jumps across the gap.”** No charge crosses it. The field grows there, and this has the same magnetic effect as a current.
- **“The displacement current makes heat, like any current.”** It does not. In a vacuum there is nothing that could get warm.
- **“Ampère's law was wrong.”** It is right for steady currents, and for all of the circuits in Units 5 to 9 it is an excellent approximation.
- **“A strong electric field makes a magnetic field.”** Only a *changing* one does.

## [copy] In your notebook | drawings first, then the why
### Two surfaces
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="162" viewBox="0 0 344 184" role="img" aria-label="A wire charges a capacitor. A loop runs around the wire. A flat surface with this edge is crossed by the wire. A surface like a bag with the same edge passes between the two plates" font-size="14" fill="var(--ink)"><path d="M92 38C152 22 220 26 225.0 44L225.0 132C220 150 152 154 92 138" fill="var(--move)" stroke="var(--move)" stroke-width="2" stroke-dasharray="6 4" fill-opacity="0.1"/><ellipse cx="92" cy="88" rx="15" ry="50" fill="var(--move2)" fill-opacity="0.28" stroke="var(--move2)" stroke-width="3"/><path d="M10 88L210 88" fill="none" stroke="var(--kaki)" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M240 88L334 88" fill="none" stroke="var(--kaki)" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M210 54L210 122" stroke="var(--ink)" stroke-width="4"/><path d="M240 54L240 122" stroke="var(--ink)" stroke-width="4"/><path d="M55 88L41 93.9L41 82.1Z" fill="var(--kaki)"/><path d="M307 88L293 93.9L293 82.1Z" fill="var(--kaki)"/><text x="48" y="75" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">I</tspan></text><text x="300" y="75" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">I</tspan></text><path d="M92 38A15 50 0 0 0 92 138" fill="none" stroke="var(--move2)" stroke-width="3"/><text x="92" y="170" fill="var(--move2)" text-anchor="middle" font-size="13.5">flat surface</text><text x="214" y="170" fill="var(--move)" text-anchor="middle" font-size="13.5">surface like a bag</text></svg>

problem :: flat: \(\mu_0I,\) bag: 0
reason :: \({\nabla\cdot\mathbf{J}}\ne0\) where charge piles up

### The new term
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="137" viewBox="0 0 330 156" role="img" aria-label="The current in the wires and the growing electric field between the plates. The rate at which the field grows continues the current" font-size="14" fill="var(--ink)"><path d="M8 70L118 70" fill="none" stroke="var(--kaki)" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M212 70L322 70" fill="none" stroke="var(--kaki)" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M118 24L118 116" stroke="var(--ink)" stroke-width="4.4"/><path d="M212 24L212 116" stroke="var(--ink)" stroke-width="4.4"/><path d="M67 70L53 75.9L53 64.1Z" fill="var(--kaki)"/><path d="M283 70L269 75.9L269 64.1Z" fill="var(--kaki)"/><text x="60" y="57" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">I</tspan></text><text x="276" y="57" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">I</tspan></text><path d="M125 36L198 36" stroke="var(--move)" stroke-width="2.6"/><path d="M206 36L196 40.2L196 31.8Z" fill="var(--move)"/><text x="108" y="41" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="222" y="41" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><path d="M125 59L198 59" stroke="var(--move)" stroke-width="2.6"/><path d="M206 59L196 63.2L196 54.8Z" fill="var(--move)"/><text x="108" y="56" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="222" y="56" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><path d="M125 82L198 82" stroke="var(--move)" stroke-width="2.6"/><path d="M206 82L196 86.2L196 77.8Z" fill="var(--move)"/><text x="108" y="95" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="222" y="95" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><path d="M125 105L198 105" stroke="var(--move)" stroke-width="2.6"/><path d="M206 105L196 109.2L196 100.8Z" fill="var(--move)"/><text x="108" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="222" y="110" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><text x="165" y="146" fill="var(--move)" text-anchor="middle" font-size="14.5"><tspan font-weight="700">E</tspan> grows:  <tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan><tspan dy="-0.21em"> </tspan><tspan font-style="italic">d</tspan>Φ<tspan dy="0.28em" font-size="75%">E</tspan><tspan dy="-0.21em">/</tspan><tspan font-style="italic">dt</tspan> = <tspan font-style="italic">I</tspan></text></svg>

loop :: \(\mu_0\left(I+\epsilon_0\,\cfrac{d\Phi_E}{dt}\right)\)
meaning :: a changing \(\mathbf{E}\) makes a curled \(\mathbf{B}\)
size :: factor \(1/c^2{:}\) only fast changes count

## [practice] Check yourself | try first, then open the answer

? Two plates with an area of \(100\ \text{cm}^2\) are being charged. The field between them grows by \({1.0\times10^{12}}\ \text{V/m}\) per second. (a) How large is the displacement current? (b) How large is the current in the wire? | size of the new term
: (a) It is \(\epsilon_0A\,\cfrac{dE}{dt}.\) With \(\epsilon_0A={8.9\times10^{-14}}\) in SI units this is 0.089 A.

(b) The same, 0.089 A. The displacement current continues the current of the wire.

**思路** 导线里的电流和两板之间的位移电流一定相等，这就是引入它的理由。

? Take the capacitor of the example (2.0 A, \(b=5.0\ \text{cm}).\) Find the magnetic field at the distances (a) 2.5 cm and (b) 10 cm from the axis, halfway between the plates. | Purcell 9.15, inside a capacitor
: (a) Inside: \(B=\cfrac{\mu_0Ir}{2\pi b^2}=({2\times10^{-7}})\cfrac{(2.0)(0.025)}{(0.050)^2}={4.0\times10^{-6}}\ \text{T}.\)

(b) Outside, the circle contains all of the displacement current: \(B=\cfrac{\mu_0I}{2\pi r}={4.0\times10^{-6}}\ \text{T}.\) Half the radius and twice the radius give the same field again.

**思路** 和粗导线完全一样：里面和 \(r\) 成正比，外面和 \(1/r\) 成正比。

? A charged ball sits in a large tank with a conducting liquid. Its charge \(Q\) runs out evenly in all directions. (a) Find the current density at the distance \(r.\) (b) Find \(\epsilon_0\,\partial E/\partial t\) there. (c) How large is the magnetic field? | Purcell 9.2, a current in all directions
: (a) \(J=\cfrac{I}{4\pi r^2},\) outward, with \(I=-\cfrac{dQ}{dt}.\)

(b) \(E=\cfrac{Q}{4\pi\epsilon_0r^2},\) so \(\epsilon_0\,\cfrac{\partial E}{\partial t}=\cfrac{1}{4\pi r^2}\,\cfrac{dQ}{dt}=-\cfrac{I}{4\pi r^2}.\)

(c) The two cancel at every point, so nothing is left that could make a magnetic field. It is zero, as it has to be: by symmetry, no direction for \(\mathbf{B}\) is possible.

**思路** 只用原来的安培定律会得到矛盾：有电流，却因为对称性不能有磁场。加上位移电流，两者正好抵消。

? A long straight wire comes from far left and ends at a small ball. The current \(I\) piles up charge \(q\) on the ball. Take a circle of radius \(b\) around the wire. Seen from the ball, its edge is at the angle \(\theta\) from the wire. Find \(\oint\mathbf{B}\cdot d\mathbf{l}\) with a surface that the wire does not cross. | Purcell 9.3, a wire that ends · harder
: Take a sphere around the ball, but without the cap that the wire enters. Its edge is the circle.

The field lines of the ball spread evenly. The cap has the part \(\frac12(1-\cos\theta)\) of a full sphere, so the rest has the part \(\frac12(1+\cos\theta).\) The flux through it is \(\Phi_E=\cfrac{q}{2\epsilon_0}(1+\cos\theta).\)

With \(dq/dt=I{:}\) \[\begin{aligned}\oint\mathbf{B}\cdot d\mathbf{l}&= \mu_0\epsilon_0\frac{d\Phi_E}{dt}\\ &= \frac{\mu_0I}{2}(1+\cos\theta)\end{aligned}\] Check: far back along the wire \(\theta\to0,\) and it is \(\mu_0I,\) as for an endless wire. The formula for a finite piece of wire in Unit 6, section 6, gives the same result.

**思路** 立体角的比例就是电场线的比例。用两种完全不同的方法（位移电流和毕奥–萨伐尔）得到同一个答案，说明新的定律是对的。
