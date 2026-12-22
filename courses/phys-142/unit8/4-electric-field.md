# An electric field that runs in circles | Purcell 7.5 and Problems 7.4 and 7.6 · what really pushes the charges

## An electric field without charges | Purcell 7.5
In the third experiment of Faraday the loop is at rest, and still its charges start to move. Only an electric field can do this. But there is no charge anywhere that could be its source.

This is a new kind of electric field. Its lines do not start and end on charges. They are closed circles around the changing flux. And it does not need the wire. The field is there in empty space, and the wire only makes it visible.

!copy Around a loop: \(\displaystyle\oint\mathbf{E}\cdot d\mathbf{l}=-\frac{d\Phi}{dt}\)

!copy At every point: \({\nabla\times\mathbf{E}}=-\cfrac{\partial\mathbf{B}}{\partial t}\)

The second form follows from the first with Stokes' theorem (Unit 2, section 8). For charges at rest the right side was zero. This is the change that was announced there.

Compare it with Ampère's law. There a current makes a field that runs around it. Here a changing \(\mathbf{B}\) makes one. So the same method works: use the symmetry, and walk along a circle. For a long coil with the radius \(R{:}\)

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="186" viewBox="0 0 344 186" role="img" aria-label="Left: a long coil from the front. Its field comes out of the page and grows. The electric field runs clockwise in circles, also outside the coil. Right: E against r. It grows in proportion to r inside and falls as one over r outside" font-size="14" fill="var(--ink)"><circle cx="84" cy="88" r="38" fill="var(--arrow)" fill-opacity="0.08" stroke="var(--kaki)" stroke-width="3.4"/><circle cx="64" cy="68" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="68" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="68" r="2.4" fill="var(--arrow)"/><circle cx="64" cy="88" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="88" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="88" r="2.4" fill="var(--arrow)"/><circle cx="64" cy="108" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="108" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="108" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="88" r="22" fill="none" stroke="var(--move)" stroke-width="1.9"/><path d="M106.2 84.7L99.6 77.5L106.7 75Z" fill="var(--move)"/><path d="M70 70.4L67.2 79.7L61.4 74.9Z" fill="var(--move)"/><path d="M75.7 108.9L85.3 106.7L84 114.2Z" fill="var(--move)"/><circle cx="84" cy="88" r="54" fill="none" stroke="var(--move)" stroke-width="1.9"/><path d="M136.3 73.8L129.7 66.6L136.8 64Z" fill="var(--move)"/><path d="M45.5 49.8L42.6 59.2L36.8 54.3Z" fill="var(--move)"/><path d="M70.2 140.4L79.7 138.2L78.4 145.7Z" fill="var(--move)"/><circle cx="84" cy="88" r="74" fill="none" stroke="var(--move)" stroke-width="1.9"/><path d="M155.1 66.9L148.4 59.8L155.6 57.2Z" fill="var(--move)"/><path d="M30.2 37L27.3 46.3L21.5 41.5Z" fill="var(--move)"/><path d="M66.7 160.1L76.2 157.9L74.9 165.4Z" fill="var(--move)"/><path d="M196 138L329.6 138" stroke="var(--ink)" stroke-width="1.4"/><path d="M336 138L328 141.4L328 134.6Z" fill="var(--ink)"/><path d="M196 138L196 22.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M196 16L199.4 24L192.6 24Z" fill="var(--ink)"/><path d="M196 138L234 54L239.7 65L243.5 70.8L247.3 75.8L251.1 80.1L256.8 85.5L260.6 88.6L266.3 92.6L272 96L277.7 98.9L285.3 102.3L292.9 105.1L308.1 109.5L327.1 113.7" fill="none" stroke="var(--move)" stroke-width="2.8"/><path d="M234 138L234 54" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="234" y="155" text-anchor="middle" font-size="14"><tspan font-style="italic">R</tspan></text><text x="332" y="155" text-anchor="middle" font-size="14"><tspan font-style="italic">r</tspan></text><text x="204" y="22" fill="var(--move)" font-size="16"><tspan font-style="italic">E</tspan></text><text x="272" y="80" fill="var(--move)" font-size="13.5">∝ 1/<tspan font-style="italic">r</tspan></text><text x="84" y="182" fill="var(--arrow)" text-anchor="middle" font-size="13"><tspan font-weight="700">B</tspan> grows, only inside</text></svg>
!cap A long coil from the front, while its field grows.

1. **Inside,** \(r<R,\) the circle contains a part of the flux: \(E\cdot2\pi r=\pi r^2\,\cfrac{dB}{dt}.\)
2. **Outside,** \(r>R,\) it contains all of it: \(E\cdot2\pi r=\pi R^2\,\cfrac{dB}{dt}.\)

!copy Inside \(E=\cfrac r2\,\cfrac{dB}{dt},\) outside \(E=\cfrac{R^2}{2r}\,\cfrac{dB}{dt}\)

Lenz's law gives the direction: a current in this direction would work against the change.

### Worked example: An induction cooker
A flat coil under a glass plate makes a field that swings back and forth 25,000 times per second, with an amplitude of 2.0 mT. The field changes at most by \(\omega B_0=(2\pi\cdot25000)(0.0020)=310\ \text{T/s}.\)

At 10 cm from the center \(E=\cfrac r2\,\cfrac{dB}{dt}=16\ \text{V/m}.\) Around the circle of 63 cm this gives an emf of 9.9 V. In the bottom of a metal pan it drives large currents, and they heat the pan. The glass and your hand conduct badly and stay cool. (The numbers are not from Purcell.)

### 讲解: 变化的磁场产生电场
线圈不动，电荷却动了起来，说明那里有电场。可是周围没有电荷。这是一种**新的电场**：它的场线是闭合的圆圈，绕着变化的磁通量转。

写成微分形式：\({\nabla\times\mathbf{E}}=-\partial\mathbf{B}/\partial t\text{。}\)静电场的旋度为零，现在不为零了，所以 \(\oint\mathbf{E}\cdot d\mathbf{l}\) 也不再是零。

计算方法和安培定律完全一样：选一个圆，\(E\cdot2\pi r\) 等于圆里面磁通量的变化率。里面和 \(r\) 成正比，外面和 \(1/r\) 成正比。

## Two voltmeters, two answers | Purcell 7.5 and Problem 7.4
In such a field, a charge that goes once around the loop gains energy. So the loop rule of Unit 5 has to be corrected: the voltages around a loop add up to \(-d\Phi/dt,\) and not to zero.

This has a strange consequence. Connect two voltmeters to the *same* two points A and B, one on each side of the changing flux.

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="196" viewBox="0 0 344 196" role="img" aria-label="A ring of two resistors around a long coil whose flux changes. One voltmeter is connected to the points A and B on the left, another one to the same points on the right" font-size="14" fill="var(--ink)"><circle cx="172" cy="98" r="25" fill="var(--arrow)" fill-opacity="0.12" stroke="var(--kaki)" stroke-width="3"/><path d="M158.4 84.4L165.6 91.6M165.6 84.4L158.4 91.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M178.4 84.4L185.6 91.6M185.6 84.4L178.4 91.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M158.4 104.4L165.6 111.6M165.6 104.4L158.4 111.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M178.4 104.4L185.6 111.6M185.6 104.4L178.4 111.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M172 28L106 28L106 78" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M106 118L106 168L172 168" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M172 28L238 28L238 78" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M238 118L238 168L172 168" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M106 78L106 82L112 84.7L100 90L112 95.3L100 100.7L112 106L100 111.3L106 114L106 118" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M238 78L238 82L244 84.7L232 90L244 95.3L232 100.7L244 106L232 111.3L238 114L238 118" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="119" y="103" font-size="14.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="225" y="103" text-anchor="end" font-size="14.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><path d="M106 56L101 44L111 44Z" fill="var(--kaki)"/><path d="M238 138L243 150L233 150Z" fill="var(--kaki)"/><text x="115" y="56" fill="var(--kaki)" font-size="15"><tspan font-style="italic">I</tspan></text><path d="M106 28L34 28L34 83" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M34 113L34 168L106 168" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="34" cy="98" r="15" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.7"/><text x="34" y="103" text-anchor="middle" font-size="14" font-weight="700">V</text><path d="M238 28L310 28L310 83" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M310 113L310 168L238 168" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="310" cy="98" r="15" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.7"/><text x="310" y="103" text-anchor="middle" font-size="14" font-weight="700">V</text><circle cx="172" cy="28" r="4" fill="var(--ink)"/><text x="172" y="19" text-anchor="middle" font-size="15" font-weight="700">A</text><circle cx="172" cy="168" r="4" fill="var(--ink)"/><text x="172" y="188" text-anchor="middle" font-size="15" font-weight="700">B</text></svg>

1. **The current** around the ring is \(I=\cfrac{\mathcal E}{R_1+R_2}.\)
2. **The left meter and \(R_1\)** form a loop without any changing flux. So this meter shows \(IR_1.\)
3. **The right meter and \(R_2\)** do the same on their side. This meter shows \(IR_2,\) but with the opposite sign, because the current runs the other way there.

Both meters work well. But “the voltage between A and B” has no fixed meaning any more. It depends on the path, on which side of the flux the leads run.

### Worked example: Same points, different numbers
Take \(R_1=100\ \Omega,\) \(R_2=200\ \Omega\) and an emf of 0.30 V around the coil. The current is 1.0 mA. The left meter shows \(V_A-V_B=+0.10\ \text{V}.\) The right one shows \(-0.20\ \text{V}.\) The difference is 0.30 V, the emf.

### 讲解: 电压开始和路径有关
静电场里，两点之间的电压只有一个值。有变化的磁通量时，绕一圈的总和不是零，而是 \(-d\Phi/dt\text{，}\)所以“两点之间的电压”要看走哪条路。

接在同样两点的两个电压表，读数可以不同：每个表和离它近的那个电阻构成的小回路里没有变化的磁通量，所以它读的是**那个电阻**上的电压。

以后电路里有线圈时，我们把变化的磁通量全部关在线圈里面，线圈外面的回路规则就照常使用（第 7 节）。

## A potential for this field too | with Unit 6, section 8
In Unit 6 the magnetic field was written as \(\mathbf{B}={\nabla\times\mathbf{A}}.\) Put this into the new law.

1. **It becomes** \(\nabla\times\left(\mathbf{E}+\cfrac{\partial\mathbf{A}}{\partial t}\right)=0.\)
2. **A field without a curl** is the gradient of a potential (Unit 2). So \(\mathbf{E}+\cfrac{\partial\mathbf{A}}{\partial t}=-\nabla\phi.\)

!copy In general: \(\mathbf{E}=-\nabla\phi-\cfrac{\partial\mathbf{A}}{\partial t}\)

Charges make the first part, and changing currents the second part.

Look at the long coil once more. Outside, \(\mathbf{B}\) is zero all the time. How can a loop out there know that something changes inside? The answer is that the vector potential is not zero there. In Unit 6 it was \(A=BR^2/2r,\) in circles. Its change gives \(E=\cfrac{R^2}{2r}\,\cfrac{dB}{dt},\) the same as above. This was the promise of Unit 6. (This card is not in chapter 7 of Purcell.)

### 讲解: 矢势的变化就是感应电场
把 \(\mathbf{B}={\nabla\times\mathbf{A}}\) 代进去，得到一般公式 \(\mathbf{E}=-\nabla\phi-\partial\mathbf{A}/\partial t\text{。}\)前一项来自电荷，后一项来自变化的电流。

长螺线管外面 \(\mathbf{B}\) 始终是零，但是 \(\mathbf{A}\) 不是零，而且在变，所以那里有电场。这就是第 6 单元留下的问题的答案。

## Common confusions | why each one is tempting
- **“No wire, no electric field.”** The field is there without the wire. The wire only shows it, because its charges can move.
- **“Where \(\mathbf{B}\) is zero, nothing can be induced.”** Outside a long coil \(\mathbf{B}\) is zero, and there is an electric field. For a loop, only the flux *inside* it counts.
- **“The electric field is largest where \(\mathbf{B}\) changes fastest.”** On the axis of a long coil \(\mathbf{B}\) changes just as fast as elsewhere inside, and \(E\) is zero. \(E\) depends on the flux inside the circle.
- **“Between two points there is one voltage.”** Only as long as no flux changes. Otherwise it depends on the path.

## [copy] In your notebook | drawings first, then the why
### Circles of E
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="164" viewBox="0 0 344 186" role="img" aria-label="Left: a long coil from the front. Its field comes out of the page and grows. The electric field runs clockwise in circles, also outside the coil. Right: E against r. It grows in proportion to r inside and falls as one over r outside" font-size="14" fill="var(--ink)"><circle cx="84" cy="88" r="38" fill="var(--arrow)" fill-opacity="0.08" stroke="var(--kaki)" stroke-width="3.4"/><circle cx="64" cy="68" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="68" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="68" r="2.4" fill="var(--arrow)"/><circle cx="64" cy="88" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="88" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="88" r="2.4" fill="var(--arrow)"/><circle cx="64" cy="108" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="108" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="108" r="2.4" fill="var(--arrow)"/><circle cx="84" cy="88" r="22" fill="none" stroke="var(--move)" stroke-width="1.9"/><path d="M106.2 84.7L99.6 77.5L106.7 75Z" fill="var(--move)"/><path d="M70 70.4L67.2 79.7L61.4 74.9Z" fill="var(--move)"/><path d="M75.7 108.9L85.3 106.7L84 114.2Z" fill="var(--move)"/><circle cx="84" cy="88" r="54" fill="none" stroke="var(--move)" stroke-width="1.9"/><path d="M136.3 73.8L129.7 66.6L136.8 64Z" fill="var(--move)"/><path d="M45.5 49.8L42.6 59.2L36.8 54.3Z" fill="var(--move)"/><path d="M70.2 140.4L79.7 138.2L78.4 145.7Z" fill="var(--move)"/><circle cx="84" cy="88" r="74" fill="none" stroke="var(--move)" stroke-width="1.9"/><path d="M155.1 66.9L148.4 59.8L155.6 57.2Z" fill="var(--move)"/><path d="M30.2 37L27.3 46.3L21.5 41.5Z" fill="var(--move)"/><path d="M66.7 160.1L76.2 157.9L74.9 165.4Z" fill="var(--move)"/><path d="M196 138L329.6 138" stroke="var(--ink)" stroke-width="1.4"/><path d="M336 138L328 141.4L328 134.6Z" fill="var(--ink)"/><path d="M196 138L196 22.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M196 16L199.4 24L192.6 24Z" fill="var(--ink)"/><path d="M196 138L234 54L239.7 65L243.5 70.8L247.3 75.8L251.1 80.1L256.8 85.5L260.6 88.6L266.3 92.6L272 96L277.7 98.9L285.3 102.3L292.9 105.1L308.1 109.5L327.1 113.7" fill="none" stroke="var(--move)" stroke-width="2.8"/><path d="M234 138L234 54" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="234" y="155" text-anchor="middle" font-size="14"><tspan font-style="italic">R</tspan></text><text x="332" y="155" text-anchor="middle" font-size="14"><tspan font-style="italic">r</tspan></text><text x="204" y="22" fill="var(--move)" font-size="16"><tspan font-style="italic">E</tspan></text><text x="272" y="80" fill="var(--move)" font-size="13.5">∝ 1/<tspan font-style="italic">r</tspan></text><text x="84" y="182" fill="var(--arrow)" text-anchor="middle" font-size="13"><tspan font-weight="700">B</tspan> grows, only inside</text></svg>

loop :: \(\oint\mathbf{E}\cdot d\mathbf{l}=-d\Phi/dt\)
point :: \({\nabla\times\mathbf{E}}=-\partial\mathbf{B}/\partial t\)
long coil :: inside \(\cfrac r2\,\cfrac{dB}{dt},\) outside \(\cfrac{R^2}{2r}\,\cfrac{dB}{dt}\)

### Voltage and path
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="172" viewBox="0 0 344 196" role="img" aria-label="A ring of two resistors around a long coil whose flux changes. One voltmeter is connected to the points A and B on the left, another one to the same points on the right" font-size="14" fill="var(--ink)"><circle cx="172" cy="98" r="25" fill="var(--arrow)" fill-opacity="0.12" stroke="var(--kaki)" stroke-width="3"/><path d="M158.4 84.4L165.6 91.6M165.6 84.4L158.4 91.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M178.4 84.4L185.6 91.6M185.6 84.4L178.4 91.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M158.4 104.4L165.6 111.6M165.6 104.4L158.4 111.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M178.4 104.4L185.6 111.6M185.6 104.4L178.4 111.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M172 28L106 28L106 78" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M106 118L106 168L172 168" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M172 28L238 28L238 78" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M238 118L238 168L172 168" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M106 78L106 82L112 84.7L100 90L112 95.3L100 100.7L112 106L100 111.3L106 114L106 118" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M238 78L238 82L244 84.7L232 90L244 95.3L232 100.7L244 106L232 111.3L238 114L238 118" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="119" y="103" font-size="14.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="225" y="103" text-anchor="end" font-size="14.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><path d="M106 56L101 44L111 44Z" fill="var(--kaki)"/><path d="M238 138L243 150L233 150Z" fill="var(--kaki)"/><text x="115" y="56" fill="var(--kaki)" font-size="15"><tspan font-style="italic">I</tspan></text><path d="M106 28L34 28L34 83" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M34 113L34 168L106 168" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="34" cy="98" r="15" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.7"/><text x="34" y="103" text-anchor="middle" font-size="14" font-weight="700">V</text><path d="M238 28L310 28L310 83" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M310 113L310 168L238 168" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="310" cy="98" r="15" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.7"/><text x="310" y="103" text-anchor="middle" font-size="14" font-weight="700">V</text><circle cx="172" cy="28" r="4" fill="var(--ink)"/><text x="172" y="19" text-anchor="middle" font-size="15" font-weight="700">A</text><circle cx="172" cy="168" r="4" fill="var(--ink)"/><text x="172" y="188" text-anchor="middle" font-size="15" font-weight="700">B</text></svg>

loop rule :: the sum is \(-d\Phi/dt,\) not zero
meter :: reads the resistor on its own side of the flux
in general :: \(\mathbf{E}=-\nabla\phi-\partial\mathbf{A}/\partial t\)

## [practice] Check yourself | try first, then open the answer

? The field in a long coil with a radius of 4.0 cm swings with 100 kHz and an amplitude of 5.0 mT. Find the amplitude of the electric field (a) at 2.0 cm from the axis, (b) at 8.0 cm from the axis. | Purcell 7.22, a swinging field
: The field changes at most by \(\omega B_0=(2\pi\times10^5)({5.0\times10^{-3}})=3100\ \text{T/s}.\)

(a) Inside: \(\cfrac r2\,\omega B_0=(0.010)(3100)=31\ \text{V/m}.\)

(b) Outside: \(\cfrac{R^2}{2r}\,\omega B_0=\cfrac{(0.040)^2}{0.16}(3100)=31\ \text{V/m}.\) The same value. Half the radius and twice the radius always match.

**思路** 里面用 \(r\text{，}\)外面用 \(R^2/r\text{。}\)画出曲线就能看出，\(R/2\) 和 \(2R\) 处的高度一样。

? Both leads of a voltmeter touch the same point P. The flux in the coil changes and makes an emf of 0.30 V around it. What does the meter show, (a) with the leads on both sides of the coil, as drawn, (b) with both leads on the same side, (c) with one lead wound five times around the coil? | one point, and still a voltage

<svg xmlns="http://www.w3.org/2000/svg" width="230" height="150" viewBox="0 0 230 150" role="img" aria-label="The two leads of a voltmeter touch the same point P of a ring around a coil with a changing flux. One lead goes around the coil" font-size="14" fill="var(--ink)"><circle cx="128" cy="76" r="20" fill="var(--arrow)" fill-opacity="0.12" stroke="var(--kaki)" stroke-width="3"/><path d="M116.8 64.8L123.2 71.2M123.2 64.8L116.8 71.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M132.8 64.8L139.2 71.2M139.2 64.8L132.8 71.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M116.8 80.8L123.2 87.2M123.2 80.8L116.8 87.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M132.8 80.8L139.2 87.2M139.2 80.8L132.8 87.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M36 61L36 20L186 20L186 132L36 132L36 91" fill="none" stroke="var(--ink)" stroke-width="1.7"/><circle cx="36" cy="76" r="15" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.7"/><text x="36" y="81" text-anchor="middle" font-size="14" font-weight="700">V</text><circle cx="186" cy="76" r="5" fill="var(--ink)"/><text x="198" y="81" font-size="15" font-weight="700">P</text></svg>

: (a) 0.30 V. The leads and the meter are a loop around the coil.

(b) Zero. This loop contains no changing flux.

(c) 1.5 V. This is simply a coil of five turns.

**思路** 两根表笔碰在同一点，读数也可以不是零。只要看“表和导线围成的回路里有没有变化的磁通量”。

? A thin plastic ring with the radius \(a,\) the mass \(m\) and the charge \(q\) can turn freely around its axis. It is at rest in a field \(B\) along the axis. Then the field is switched off. (a) Show that the ring now turns with \(\omega=\cfrac{qB}{2m}.\) (b) Does it matter how fast the field disappears? (c) What does this have to do with diamagnetism (Unit 7)? | Purcell 7.33, a ring begins to turn
: (a) While the field changes, the electric field along the ring is \(E=\frac12a\,dB/dt\) (sizes only). The torque is \(qEa.\) Added up over time it gives the angular momentum \(\frac12qa^2B.\) Divide by \(ma^2,\) and you have \(\omega.\)

(b) No. Only the total change counts.

(c) An electron in an atom gets the same kick when a field is switched on. Its speed changes by \(\cfrac{eBr}{2m_e}.\) This is exactly the change that was found in Unit 7, section 3. So the electric field is what makes the electron faster or slower.

**思路** 磁场变化产生的环形电场推着电荷转。第 7 单元里电子“变快变慢”的真正原因就是这个电场，因为磁力本身不做功。

? In a betatron, electrons run on a circle of radius \(r\) in a magnetic field. The field grows, and the electric field that it makes speeds them up. (a) Show that \(\cfrac{dp}{dt}=\cfrac{er}{2}\,\cfrac{dB_{\text{av}}}{dt},\) where \(B_{\text{av}}\) is the average field inside the circle. (b) The radius has to stay the same. Show that the field at the circle must then be half of \(B_{\text{av}}.\) | a machine for fast electrons · harder
: (a) The flux is \(\pi r^2B_{\text{av}},\) so \(E\cdot2\pi r=\pi r^2\,\cfrac{dB_{\text{av}}}{dt}\) and \(E=\cfrac r2\,\cfrac{dB_{\text{av}}}{dt}.\) The force along the path is \(eE=\cfrac{dp}{dt}.\)

(b) On a circle \(p=erB\) (Unit 6, section 2), with the field \(B\) at the circle itself. For a fixed \(r\) this means \(\cfrac{dp}{dt}=er\,\cfrac{dB}{dt}.\) Compare with (a): \(B\) grows half as fast as \(B_{\text{av}}.\) Both start at zero, so \(B=\frac12B_{\text{av}}.\) The magnet must be stronger in the middle than at the circle.

**思路** 加速用的是圆内的总磁通量，拐弯用的是轨道上的磁场。两个条件一比，就得到“轨道处是平均值的一半”。
