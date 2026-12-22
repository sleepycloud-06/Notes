=== Part 1 · Purcell 5.1–5.9, 6.1, 6.7 and 6.9 | Forces on moving charges

# The magnetic force | Purcell 5.1–5.2 and 6.1 · a push that only moving charges feel

## A second field | Purcell 5.2 and 6.1
In 1820 Oersted switched on the current in a wire and saw the needle of a compass nearby turn. The wire was neutral, so it had no electric field around it. Something else had to act on the needle.

To find out what, use a single charge instead of a compass. Hold it at rest next to the wire, and nothing happens. Let it *move*, and it feels a force. This force grows with the speed, it depends on the direction of the motion, and it is always perpendicular to it. All this fits into one new vector at every point, the **magnetic field** \(\mathbf{B}.\)

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="190" viewBox="0 0 330 190" role="img" aria-label="A positive charge moves with velocity v through a field B. The force F is perpendicular to both" font-size="14" fill="var(--ink)"><path d="M118 118L214 118L162 160L66 160Z" fill="var(--muted)" stroke="var(--muted)" stroke-width="1" fill-opacity="0.1"/><path d="M118 118L213.2 118" style="stroke:var(--arrow)" stroke-width="2.8"/><path d="M222 118L211 122.6L211 113.4Z" fill="var(--arrow)"/><path d="M118 118L66.8 159.5" stroke="var(--ink)" stroke-width="2.8"/><path d="M60 165L65.6 154.5L71.5 161.7Z" fill="var(--ink)"/><path d="M118 118L118 35.6" stroke="var(--plum)" stroke-width="3"/><path d="M118 26L123 38L113 38Z" fill="var(--plum)"/><path d="M94 137.5Q134 150 152 121" fill="none" stroke="var(--move2)" stroke-width="1.6"/><path d="M153 119L152.4 127.7L146.4 124.6Z" fill="var(--move2)"/><circle cx="118" cy="118" r="10" fill="var(--kaki)"/><text x="118" y="122.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">+</text><text x="230" y="123" fill="var(--arrow)" font-size="16"><tspan font-weight="700">B</tspan></text><text x="52" y="178" text-anchor="middle" font-size="16"><tspan font-weight="700">v</tspan></text><text x="128" y="34" fill="var(--plum)" font-size="15"><tspan font-weight="700">F</tspan> = <tspan font-style="italic">q</tspan><tspan font-weight="700">v</tspan> × <tspan font-weight="700">B</tspan></text><text x="162" y="148" fill="var(--move2)" font-size="13">turn <tspan font-weight="700">v</tspan> into <tspan font-weight="700">B</tspan></text></svg>
!cap The force is perpendicular to the velocity *and* to the field.

!copy \(\mathbf{F}=q\mathbf{E}+q\,{\mathbf{v}\times\mathbf{B}}\)

This is the **Lorentz force**. The first part acts on every charge. The second part acts only on charges that move. The formula also says how to measure \(\mathbf{B}{:}\) send a charge through the same point with several velocities, and find the one vector that explains all the forces.

The unit of \(\mathbf{B}\) is the **tesla**. A charge of 1 C that crosses a field of 1 T at 1 m/s feels 1 N. For weak fields people also use the **gauss**, \(1\ \text{G}=10^{-4}\ \text{T}.\) Some sizes:

- **The Earth:** a few tenths of a gauss, about \({5\times10^{-5}}\ \text{T}.\)
- **A refrigerator magnet:** some 10 G.
- **An electric motor or an MRI scanner:** about 1 T.
- **A neutron star:** up to about \(10^{10}\ \text{T}.\)

### 讲解: 只有运动的电荷才感觉得到
电场力 \(q\mathbf{E}\) 对静止和运动的电荷都一样。磁场力 \(q{\mathbf{v}\times\mathbf{B}}\) 只在电荷运动时才有，而且总是垂直于速度，也垂直于磁场。

\(\mathbf{B}\) 的定义方式和 \(\mathbf{E}\) 一样：用试探电荷去测。区别是，测 \(\mathbf{E}\) 只要把电荷放在那里，测 \(\mathbf{B}\) 要让它朝不同方向跑几次，找到一个能解释所有结果的向量。

特斯拉是很大的单位，地磁场只有它的两万分之一。小磁场常用高斯，1 T 等于 10,000 G。

## The cross product | the tool for this unit
\({\mathbf{v}\times\mathbf{B}}\) is a vector, so it needs two rules, one for its size and one for its direction.

**Size:** \(vB\sin\theta,\) with \(\theta\) the angle between the two. Only the part of \(\mathbf{v}\) that is perpendicular to \(\mathbf{B}\) counts. A charge that moves along the field feels nothing.

**Direction:** perpendicular to both. Point the fingers of your right hand along \(\mathbf{v}\) and curl them toward \(\mathbf{B},\) the shorter way. Your thumb shows \({\mathbf{v}\times\mathbf{B}}.\) For a negative charge the force points the other way. The order matters too: \({\mathbf{B}\times\mathbf{v}}=-{\mathbf{v}\times\mathbf{B}}.\)

On paper one of the three directions always stands up from the page. For this there are two signs:

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="128" viewBox="0 0 344 128" role="img" aria-label="Symbols for vectors that stand straight on the page. A dot is an arrow that comes toward you, a cross is an arrow that goes away" font-size="14" fill="var(--ink)"><rect x="38" y="10" width="92" height="76" fill="none" rx="6" stroke="var(--muted)" stroke-width="1"/><circle cx="56" cy="27" r="2.2" fill="var(--arrow)"/><circle cx="75" cy="27" r="2.2" fill="var(--arrow)"/><circle cx="94" cy="27" r="2.2" fill="var(--arrow)"/><circle cx="113" cy="27" r="2.2" fill="var(--arrow)"/><circle cx="56" cy="46" r="2.2" fill="var(--arrow)"/><circle cx="75" cy="46" r="2.2" fill="var(--arrow)"/><circle cx="94" cy="46" r="2.2" fill="var(--arrow)"/><circle cx="113" cy="46" r="2.2" fill="var(--arrow)"/><circle cx="56" cy="65" r="2.2" fill="var(--arrow)"/><circle cx="75" cy="65" r="2.2" fill="var(--arrow)"/><circle cx="94" cy="65" r="2.2" fill="var(--arrow)"/><circle cx="113" cy="65" r="2.2" fill="var(--arrow)"/><text x="84" y="106" text-anchor="middle" font-size="13">dots: out of the page</text><text x="84" y="122" fill="var(--muted)" text-anchor="middle" font-size="12.5">the tip of an arrow</text><rect x="210" y="10" width="92" height="76" fill="none" rx="6" stroke="var(--muted)" stroke-width="1"/><path d="M223.8 22.8L232.2 31.2M232.2 22.8L223.8 31.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M242.8 22.8L251.2 31.2M251.2 22.8L242.8 31.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M261.8 22.8L270.2 31.2M270.2 22.8L261.8 31.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M280.8 22.8L289.2 31.2M289.2 22.8L280.8 31.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M223.8 41.8L232.2 50.2M232.2 41.8L223.8 50.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M242.8 41.8L251.2 50.2M251.2 41.8L242.8 50.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M261.8 41.8L270.2 50.2M270.2 41.8L261.8 50.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M280.8 41.8L289.2 50.2M289.2 41.8L280.8 50.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M223.8 60.8L232.2 69.2M232.2 60.8L223.8 69.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M242.8 60.8L251.2 69.2M251.2 60.8L242.8 69.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M261.8 60.8L270.2 69.2M270.2 60.8L261.8 69.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M280.8 60.8L289.2 69.2M289.2 60.8L280.8 69.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><text x="256" y="106" text-anchor="middle" font-size="13">crosses: into the page</text><text x="256" y="122" fill="var(--muted)" text-anchor="middle" font-size="12.5">its feathers</text></svg>

!copy \(({\mathbf{v}\times\mathbf{B}})_z=v_xB_y-v_yB_x;\) for the others move every letter along \(x\to y\to z\to x\)

### Worked example: A proton in a field along \(z\)
A proton has \(\mathbf{v}=(2,3,0)\times10^5\ \text{m/s},\) and \(\mathbf{B}=(0,0,0.5)\) T. Go through the components: \[\begin{aligned}(\mathbf{v}\times\mathbf{B})_x&=v_yB_z-v_zB_y={1.5\times10^{5}}\\ (\mathbf{v}\times\mathbf{B})_y&=v_zB_x-v_xB_z=-{1.0\times10^{5}}\end{aligned}\] and the \(z\) component is zero.

Times \({1.60\times10^{-19}}\ \text{C},\) the force is \(\mathbf{F}=(2.4,-1.6,0)\times10^{-14}\ \text{N}.\) Check that it is perpendicular to \(\mathbf{v}{:}\) \(2.4\cdot2-1.6\cdot3=0.\)

### 讲解: 先定大小，再定方向
大小是 \(vB\sin\theta\text{：}\)速度里只有垂直于磁场的那一部分起作用，顺着磁场跑就完全不受力。

方向用**右手**：四指指向 \(\mathbf{v}\text{，}\)朝 \(\mathbf{B}\) 弯过去（走小于 180° 的那一边），拇指就是 \({\mathbf{v}\times\mathbf{B}}\text{。}\)负电荷再反过来。最常见的错误是用错手，或者把 \(\mathbf{v}\) 和 \(\mathbf{B}\) 的次序弄反。

画图时约定：点表示箭头朝你飞来（看到箭尖），叉表示箭头离你而去（看到箭羽）。

## It turns the charge, but never speeds it up | Purcell 6.1
Tap a rolling ball exactly from the side, again and again. It changes its direction, but it does not get faster.

The magnetic force is always such a push from the side. Power is force times velocity, and \({\mathbf{F}\cdot\mathbf{v}}=q({\mathbf{v}\times\mathbf{B}})\cdot\mathbf{v}=0,\) because \({\mathbf{v}\times\mathbf{B}}\) is perpendicular to \(\mathbf{v}.\) So a magnetic field can bend the path of a charge, but it cannot change its speed or its kinetic energy. Only an electric field can do that.

!copy A magnetic force does no work on a charge: \({\mathbf{F}\cdot\mathbf{v}}=0\)

### Worked example: A proton in two fields, one after the other
A proton starts from rest and crosses a voltage of 5000 V. The electric field gives it \(v=\sqrt{2eV/m}={9.8\times10^{5}}\ \text{m/s}.\)

Then it flies through a region with a field of 0.2 T and no electric field, and its path is bent. What is its speed when it comes out? Still the same. You do not even have to know the path.

### 讲解: 磁场只改变方向
磁场力永远垂直于速度，所以做功的功率 \({\mathbf{F}\cdot\mathbf{v}}\) 永远是零。磁场可以让带电粒子拐弯，但不能让它变快或变慢。

所以遇到“穿过磁场后速率是多少”这种问题，直接回答“不变”。要改变动能，必须有电场。

## Common confusions | why each one is tempting
- **“A magnetic field pushes on every charge.”** Only on charges that move, and only if they do not move along the field.
- **“The force points along \(\mathbf{B}.\)”** This is a habit from \(\mathbf{E}.\) The magnetic force is perpendicular to its field.
- **“A strong magnet makes particles faster.”** It bends their path. The speed stays the same.
- **“Electric motors do work, so magnetic forces do work.”** The energy comes from the source of the current. The magnetic force only passes it on from the charges to the wire. Unit 8 comes back to this.

## [copy] In your notebook | drawings first, then the why
### Lorentz force
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="167" viewBox="0 0 330 190" role="img" aria-label="A positive charge moves with velocity v through a field B. The force F is perpendicular to both" font-size="14" fill="var(--ink)"><path d="M118 118L214 118L162 160L66 160Z" fill="var(--muted)" stroke="var(--muted)" stroke-width="1" fill-opacity="0.1"/><path d="M118 118L213.2 118" style="stroke:var(--arrow)" stroke-width="2.8"/><path d="M222 118L211 122.6L211 113.4Z" fill="var(--arrow)"/><path d="M118 118L66.8 159.5" stroke="var(--ink)" stroke-width="2.8"/><path d="M60 165L65.6 154.5L71.5 161.7Z" fill="var(--ink)"/><path d="M118 118L118 35.6" stroke="var(--plum)" stroke-width="3"/><path d="M118 26L123 38L113 38Z" fill="var(--plum)"/><path d="M94 137.5Q134 150 152 121" fill="none" stroke="var(--move2)" stroke-width="1.6"/><path d="M153 119L152.4 127.7L146.4 124.6Z" fill="var(--move2)"/><circle cx="118" cy="118" r="10" fill="var(--kaki)"/><text x="118" y="122.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">+</text><text x="230" y="123" fill="var(--arrow)" font-size="16"><tspan font-weight="700">B</tspan></text><text x="52" y="178" text-anchor="middle" font-size="16"><tspan font-weight="700">v</tspan></text><text x="128" y="34" fill="var(--plum)" font-size="15"><tspan font-weight="700">F</tspan> = <tspan font-style="italic">q</tspan><tspan font-weight="700">v</tspan> × <tspan font-weight="700">B</tspan></text><text x="162" y="148" fill="var(--move2)" font-size="13">turn <tspan font-weight="700">v</tspan> into <tspan font-weight="700">B</tspan></text></svg>

force :: \(\mathbf{F}=q\mathbf{E}+q{\mathbf{v}\times\mathbf{B}}\)
size :: \(qvB\sin\theta\)
direction :: right hand, \(\mathbf{v}\) into \(\mathbf{B};\) minus charge: reverse
unit :: \(1\ \text{T}=10^4\ \text{G}\)

### What it cannot do
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="113" viewBox="0 0 344 128" role="img" aria-label="Symbols for vectors that stand straight on the page. A dot is an arrow that comes toward you, a cross is an arrow that goes away" font-size="14" fill="var(--ink)"><rect x="38" y="10" width="92" height="76" fill="none" rx="6" stroke="var(--muted)" stroke-width="1"/><circle cx="56" cy="27" r="2.2" fill="var(--arrow)"/><circle cx="75" cy="27" r="2.2" fill="var(--arrow)"/><circle cx="94" cy="27" r="2.2" fill="var(--arrow)"/><circle cx="113" cy="27" r="2.2" fill="var(--arrow)"/><circle cx="56" cy="46" r="2.2" fill="var(--arrow)"/><circle cx="75" cy="46" r="2.2" fill="var(--arrow)"/><circle cx="94" cy="46" r="2.2" fill="var(--arrow)"/><circle cx="113" cy="46" r="2.2" fill="var(--arrow)"/><circle cx="56" cy="65" r="2.2" fill="var(--arrow)"/><circle cx="75" cy="65" r="2.2" fill="var(--arrow)"/><circle cx="94" cy="65" r="2.2" fill="var(--arrow)"/><circle cx="113" cy="65" r="2.2" fill="var(--arrow)"/><text x="84" y="106" text-anchor="middle" font-size="13">dots: out of the page</text><text x="84" y="122" fill="var(--muted)" text-anchor="middle" font-size="12.5">the tip of an arrow</text><rect x="210" y="10" width="92" height="76" fill="none" rx="6" stroke="var(--muted)" stroke-width="1"/><path d="M223.8 22.8L232.2 31.2M232.2 22.8L223.8 31.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M242.8 22.8L251.2 31.2M251.2 22.8L242.8 31.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M261.8 22.8L270.2 31.2M270.2 22.8L261.8 31.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M280.8 22.8L289.2 31.2M289.2 22.8L280.8 31.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M223.8 41.8L232.2 50.2M232.2 41.8L223.8 50.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M242.8 41.8L251.2 50.2M251.2 41.8L242.8 50.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M261.8 41.8L270.2 50.2M270.2 41.8L261.8 50.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M280.8 41.8L289.2 50.2M289.2 41.8L280.8 50.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M223.8 60.8L232.2 69.2M232.2 60.8L223.8 69.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M242.8 60.8L251.2 69.2M251.2 60.8L242.8 69.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M261.8 60.8L270.2 69.2M270.2 60.8L261.8 69.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M280.8 60.8L289.2 69.2M289.2 60.8L280.8 69.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><text x="256" y="106" text-anchor="middle" font-size="13">crosses: into the page</text><text x="256" y="122" fill="var(--muted)" text-anchor="middle" font-size="12.5">its feathers</text></svg>

work :: zero, because \(\mathbf{F}\perp\mathbf{v}\)
at rest :: no force
along the field :: no force

## [practice] Check yourself | try first, then open the answer

? In each of the four pictures, find the direction of the magnetic force on the charge. | the right hand

<svg xmlns="http://www.w3.org/2000/svg" width="336" height="232" viewBox="0 0 336 232" role="img" aria-label="Four charges in a field. One: plus, field into the page, moving right. Two: minus, field into the page, moving right. Three: plus, field pointing up, moving right. Four: plus, field to the right, moving right" font-size="14" fill="var(--ink)"><rect x="10" y="10" width="148" height="88" fill="none" rx="6" stroke="var(--muted)" stroke-width="1"/><text x="18" y="26" fill="var(--muted)" font-size="13">(a)</text><path d="M37.8 21.8L46.2 30.2M46.2 21.8L37.8 30.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M61.8 21.8L70.2 30.2M70.2 21.8L61.8 30.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M85.8 21.8L94.2 30.2M94.2 21.8L85.8 30.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M109.8 21.8L118.2 30.2M118.2 21.8L109.8 30.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M133.8 21.8L142.2 30.2M142.2 21.8L133.8 30.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M37.8 81.8L46.2 90.2M46.2 81.8L37.8 90.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M61.8 81.8L70.2 90.2M70.2 81.8L61.8 90.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M85.8 81.8L94.2 90.2M94.2 81.8L85.8 90.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M109.8 81.8L118.2 90.2M118.2 81.8L109.8 90.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M133.8 81.8L142.2 90.2M142.2 81.8L133.8 90.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><circle cx="62" cy="56" r="10" fill="var(--kaki)"/><text x="62" y="60.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">+</text><path d="M74 56L106.8 56" stroke="var(--ink)" stroke-width="2.4"/><path d="M114 56L105 59.8L105 52.2Z" fill="var(--ink)"/><text x="122" y="61" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">v</tspan></text><rect x="178" y="10" width="148" height="88" fill="none" rx="6" stroke="var(--muted)" stroke-width="1"/><text x="186" y="26" fill="var(--muted)" font-size="13">(b)</text><path d="M205.8 21.8L214.2 30.2M214.2 21.8L205.8 30.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M229.8 21.8L238.2 30.2M238.2 21.8L229.8 30.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M253.8 21.8L262.2 30.2M262.2 21.8L253.8 30.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M277.8 21.8L286.2 30.2M286.2 21.8L277.8 30.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M301.8 21.8L310.2 30.2M310.2 21.8L301.8 30.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M205.8 81.8L214.2 90.2M214.2 81.8L205.8 90.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M229.8 81.8L238.2 90.2M238.2 81.8L229.8 90.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M253.8 81.8L262.2 90.2M262.2 81.8L253.8 90.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M277.8 81.8L286.2 90.2M286.2 81.8L277.8 90.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M301.8 81.8L310.2 90.2M310.2 81.8L301.8 90.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><circle cx="230" cy="56" r="10" fill="var(--arrow)"/><text x="230" y="60.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">−</text><path d="M242 56L274.8 56" stroke="var(--ink)" stroke-width="2.4"/><path d="M282 56L273 59.8L273 52.2Z" fill="var(--ink)"/><text x="290" y="61" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">v</tspan></text><rect x="10" y="122" width="148" height="88" fill="none" rx="6" stroke="var(--muted)" stroke-width="1"/><text x="18" y="138" fill="var(--muted)" font-size="13">(c)</text><path d="M34 204L34 154.4" style="stroke:var(--arrow)" stroke-width="1.6" opacity="0.75"/><path d="M34 148L37.4 156L30.6 156Z" fill="var(--arrow)" opacity="0.75"/><path d="M68 204L68 154.4" style="stroke:var(--arrow)" stroke-width="1.6" opacity="0.75"/><path d="M68 148L71.4 156L64.6 156Z" fill="var(--arrow)" opacity="0.75"/><path d="M102 204L102 154.4" style="stroke:var(--arrow)" stroke-width="1.6" opacity="0.75"/><path d="M102 148L105.4 156L98.6 156Z" fill="var(--arrow)" opacity="0.75"/><path d="M136 204L136 154.4" style="stroke:var(--arrow)" stroke-width="1.6" opacity="0.75"/><path d="M136 148L139.4 156L132.6 156Z" fill="var(--arrow)" opacity="0.75"/><circle cx="62" cy="168" r="10" fill="var(--kaki)"/><text x="62" y="172.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">+</text><path d="M74 168L106.8 168" stroke="var(--ink)" stroke-width="2.4"/><path d="M114 168L105 171.8L105 164.2Z" fill="var(--ink)"/><text x="122" y="173" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">v</tspan></text><rect x="178" y="122" width="148" height="88" fill="none" rx="6" stroke="var(--muted)" stroke-width="1"/><text x="186" y="138" fill="var(--muted)" font-size="13">(d)</text><path d="M202 148L311.6 148" style="stroke:var(--arrow)" stroke-width="1.6" opacity="0.75"/><path d="M318 148L310 151.4L310 144.6Z" fill="var(--arrow)" opacity="0.75"/><path d="M202 188L311.6 188" style="stroke:var(--arrow)" stroke-width="1.6" opacity="0.75"/><path d="M318 188L310 191.4L310 184.6Z" fill="var(--arrow)" opacity="0.75"/><circle cx="230" cy="168" r="10" fill="var(--kaki)"/><text x="230" y="172.1" fill="var(--surface)" text-anchor="middle" font-size="12.5" font-weight="700">+</text><path d="M242 168L274.8 168" stroke="var(--ink)" stroke-width="2.4"/><path d="M282 168L273 171.8L273 164.2Z" fill="var(--ink)"/><text x="290" y="173" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">v</tspan></text></svg>

: (a) \(\mathbf{v}\) to the right, \(\mathbf{B}\) into the page: the force points up.

(b) The same, but for a negative charge: down.

(c) \(\mathbf{v}\) to the right, \(\mathbf{B}\) up: the force comes out of the page.

(d) \(\mathbf{v}\) is along \(\mathbf{B}{:}\) no force.

**思路** 先对正电荷用右手，再看电荷的正负。(c) 里两个向量都在纸面上，力就一定垂直于纸面。

? Somewhere the Earth's field is \({5.0\times10^{-5}}\ \text{T}\) and points north, parallel to the ground. An electron moves east at \({3.0\times10^{6}}\ \text{m/s}.\) Find the size and the direction of the magnetic force on it, and compare it with its weight. | size and direction
: The velocity is perpendicular to the field, so \(F=evB.\) With the numbers this is \({2.4\times10^{-17}}\ \text{N}.\)

East into north, with the right hand, gives up. The electron is negative, so the force points down.

The weight is \(mg={8.9\times10^{-30}}\ \text{N},\) more than \(10^{12}\) times smaller. For electrons you can forget gravity.

**思路** 地磁场虽然弱，对电子来说磁力仍然比重力大十二个数量级。

? A proton that moves along \(+x\) through a certain point feels no magnetic force. A proton that moves along \(+y\) through the same point at \({1.0\times10^{6}}\ \text{m/s}\) feels a force of \({8.0\times10^{-14}}\ \text{N}\) along \(-z.\) Find \(\mathbf{B}\) at this point. | measuring a field
: No force for motion along \(x\) means that \(\mathbf{B}\) lies along the \(x\) axis, in one direction or the other.

The size is \(B=F/ev=0.50\ \text{T}.\) For the direction try \(+x{:}\) \({\hat{\mathbf{y}}\times\hat{\mathbf{x}}}=-\hat{\mathbf{z}}.\) This fits, so \(\mathbf{B}=0.50\ \text{T}\) along \(+x.\)

**思路** 第一个实验给出磁场所在的直线，第二个实验给出大小和朝向。这就是 \(\mathbf{B}\) 的定义在实际测量中的用法。

? A charge \(q\) moves through an electric field with the potential \(\phi\) and a magnetic field \(\mathbf{B}.\) Neither field changes with time. (a) Show that \(\frac12mv^2+q\phi\) stays constant, whatever \(\mathbf{B}\) is. (b) Electrons start at rest from a plate at 0 V and reach a plate at 100 V. A magnetic field bends their paths. How fast are they when they arrive? | energy with both fields · harder
: (a) The kinetic energy changes at the rate \({\mathbf{F}\cdot\mathbf{v}}=q{\mathbf{E}\cdot\mathbf{v}},\) because the magnetic part gives nothing. With \(\mathbf{E}=-\nabla\phi\) this is \(-q\nabla\phi\cdot\mathbf{v}=-q\,\cfrac{d\phi}{dt},\) the rate along the path. So \(\frac12mv^2\) and \(q\phi\) change by opposite amounts, and their sum stays the same.

(b) The magnetic field does not matter. \(\frac12mv^2=e(100\ \text{V})\) gives \(v={5.9\times10^{6}}\ \text{m/s},\) as without it.

**思路** 只要电磁场不随时间变化，能量守恒式里就没有磁场。磁场决定走哪条路，不决定到达时有多快。
