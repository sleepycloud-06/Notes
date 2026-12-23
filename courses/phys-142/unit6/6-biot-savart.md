# The Biot–Savart law | Purcell 6.4–6.5 · the field of any wire, piece by piece

## Every piece adds a little | Purcell 6.4
Ampère's law needs symmetry. For a wire of any shape we want something like Coulomb's law: cut the source into small pieces, and add up what each of them contributes.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="184" viewBox="0 0 330 184" role="img" aria-label="A bent wire with a short piece dl. At the distance r it makes a small field dB, perpendicular to dl and to r" font-size="14" fill="var(--ink)"><path d="M20 160C30 96 58 100 78 116S132 156 158 128S196 70 176 20" fill="none" stroke="var(--kaki)" stroke-width="3"/><path d="M46 109.5L40.8 120.2L34.7 113.3Z" fill="var(--kaki)"/><path d="M84 120.5L102 132.6" stroke="var(--ink)" stroke-width="4"/><path d="M110 138L97.2 135.5L102.9 127.1Z" fill="var(--ink)"/><text x="92" y="158.5" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan><tspan font-weight="700">l</tspan></text><path d="M96 128.5L240.2 79.9" stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="5 3"/><path d="M247 77.6L239.7 84.1L237.3 76.9Z" fill="var(--muted)"/><text x="196" y="86" fill="var(--muted)" text-anchor="middle" font-size="16" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">r</tspan></text><circle cx="258" cy="74" r="9" fill="var(--surface)" style="stroke:var(--arrow)" stroke-width="2"/><circle cx="258" cy="74" r="2.9" fill="var(--arrow)"/><text x="272" y="68" fill="var(--arrow)" font-size="13"><tspan font-style="italic">d</tspan><tspan font-weight="700">B</tspan> out of</text><text x="272" y="85" fill="var(--arrow)" font-size="13">the page</text><path d="M119.2 144.2A28 28 0 0 0 123 121.3" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="132" y="135.5" text-anchor="middle" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">φ</tspan></text><text x="26" y="150" fill="var(--kaki)" font-size="16"><tspan font-style="italic">I</tspan></text></svg>

!copy One piece: \(d\mathbf{B}=\frac{\mu_0I}{4\pi}\,\frac{d\mathbf{l}\times\hat{\mathbf{r}}}{r^2}\)

This is the **Biot–Savart law**. Compare it with Coulomb's law. The constant \(\mu_0/4\pi\) stands in the place of \(1/4\pi\epsilon_0\), and the piece of current \(I\,d\mathbf{l}\) in the place of the charge. Both fall as \(1/r^2\). The difference is the cross product. The field of a piece does not point away from it but *around* it. Straight ahead of the piece and straight behind it, it is zero.

Two reminders. \(\hat{\mathbf{r}}\) points from the piece to the place where you want the field. And the law is meant for whole circuits, because a single piece of a steady current cannot exist alone. [Section 8](#s8) shows where the law comes from.

### Worked example: One centimeter of wire
A piece of 1.0 cm carries 10 A. At a distance of 1.0 m to the side it adds \[dB=(10^{-7})\frac{(10)(0.010)}{1.0^2}={1.0\times10^{-8}}\,\mathrm{T}\] At 30° to the wire, at the same distance, it is half of this, because \(\sin30^\circ=\frac12\).

### 讲解: 磁场版的库仑定律
和库仑定律对照着记：常数从 \(1/4\pi\epsilon_0\) 变成 \(\mu_0/4\pi\)，电荷 \(dq\) 变成电流元 \(I\,d\mathbf{l}\)，都是平方反比。唯一的新东西是叉积：电流元的磁场不是朝外，而是**绕着**它，正前方和正后方为零。

做题时先确定方向（所有小段的 \(d\mathbf{B}\) 是不是同一个方向？有没有互相抵消的部分？），再积分。这一步能省掉一大半计算。

什么时候用哪个：对称性好，用安培定律；没有对称性，或者只要某一点（圆心、轴线上）的磁场，用毕奥–萨伐尔定律。

## A straight piece of wire | Purcell 6.4
A first test: a very long straight wire must give back the result of [section 4](#s4).

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="206" viewBox="0 0 330 206" role="img" aria-label="A straight piece of wire and a point P at the distance d from it. The two ends are seen under the angles theta 1 and theta 2" font-size="14" fill="var(--ink)"><path d="M70 24L70 186" stroke="var(--kaki)" stroke-width="4"/><path d="M70 143L75.9 157L64.1 157Z" fill="var(--kaki)"/><text x="58" y="152" fill="var(--kaki)" text-anchor="end" font-size="16"><tspan font-style="italic">I</tspan></text><path d="M70 128L196 128" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 3"/><text x="134" y="144" fill="var(--muted)" text-anchor="middle" font-size="15"><tspan font-style="italic">d</tspan></text><path d="M196 128L70 24" stroke="var(--muted)" stroke-width="1.2"/><path d="M196 128L70 186" stroke="var(--muted)" stroke-width="1.2"/><path d="M70 46L70 60" stroke="var(--ink)" stroke-width="7"/><text x="60" y="58" text-anchor="end" font-size="14"><tspan font-style="italic">dz</tspan></text><path d="M196 128L70 53" stroke="var(--ink)" stroke-width="1.5"/><text x="108" y="88" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan></text><path d="M157.4 96.2A50 50 0 0 0 146 128" fill="none" stroke="var(--move2)" stroke-width="1.5"/><text x="130" y="116" fill="var(--move2)" text-anchor="middle" font-size="13.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">θ</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><path d="M156 128A40 40 0 0 0 159.7 144.7" fill="none" stroke="var(--move2)" stroke-width="1.5"/><text x="166" y="162" fill="var(--move2)" text-anchor="middle" font-size="13.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">θ</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><circle cx="196" cy="128" r="9" fill="var(--surface)" style="stroke:var(--arrow)" stroke-width="2"/><path d="M190.4 122.4L201.6 133.6M201.6 122.4L190.4 133.6" fill="none" style="stroke:var(--arrow)" stroke-width="2"/><text x="212" y="126" font-size="15" font-weight="700">P</text><text x="212" y="144" fill="var(--arrow)" font-size="13"><tspan font-weight="700">B</tspan> into the page</text></svg>

1. **Direction.** At P every piece makes a field into the page. So the sizes simply add.
2. **One piece:** \[dB=\frac{\mu_0I}{4\pi}\,\frac{dz\cos\theta}{r^2}\] The sine of the angle between \(d\mathbf{l}\) and \(\hat{\mathbf{r}}\) is the cosine of \(\theta\).
3. **Use the angle** as the variable: \(z=d\tan\theta\) and \(r=d/\cos\theta\). Then \[\frac{dz\cos\theta}{r^2}=\frac{\cos\theta\,d\theta}{d}\]
4. **Add up** from one end to the other: \[B=\frac{\mu_0I}{4\pi d}\,(\sin\theta_1+\sin\theta_2)\]

For a very long wire both angles go to 90°, and the bracket becomes 2. This gives \(B=\mu_0I/2\pi d\), as it should.

!copy Straight piece: \(B=\frac{\mu_0I}{4\pi d}(\sin\theta_1+\sin\theta_2)\)

### Worked example: The center of a square loop
A square loop has sides of the length \(s\). Its center is \(d=s/2\) away from each side and sees both ends of the side at 45°. One side gives \[\frac{\mu_0I}{4\pi(s/2)}\cdot2\sin45^\circ=\frac{\sqrt2\,\mu_0I}{2\pi s}\]

All four sides point the same way, so \[B=\frac{2\sqrt2\,\mu_0I}{\pi s}=0.90\,\frac{\mu_0I}{s}\]

### 讲解: 有限长直导线：用两端的角度
关键的技巧是用角度 \(\theta\) 代替 \(z\)，\(1/r^2\) 和 \(dz\) 里的东西正好约掉，只剩 \(\cos\theta\,d\theta\)。这和第 1 单元里带电细棒的积分是同一招。

结果只和两端的张角有关。导线无限长时两个角都是 90°，回到 \(\mu_0I/2\pi d\)。由直线段拼成的形状（方形、矩形、折线），都可以一段一段用这个公式再相加，注意每一段的方向。

## A ring, on its axis | Purcell 6.5
A ring of wire is the simplest closed circuit. On its axis the sum is easy.

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="208" viewBox="0 0 344 208" role="img" aria-label="A ring of radius b with current I. Two opposite pieces make fields at a point on the axis whose sideways parts cancel. What is left points along the axis" font-size="14" fill="var(--ink)"><path d="M18 166A74 20 0 0 1 166 166" fill="none" stroke="var(--kaki)" stroke-width="2" opacity="0.7"/><path d="M18 166A74 20 0 0 0 166 166" fill="none" stroke="var(--kaki)" stroke-width="3.4"/><path d="M106 185.7L94.1 191L93.9 180.9Z" fill="var(--kaki)"/><path d="M92 166L92 14" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 3"/><path d="M18 166L92 62" stroke="var(--muted)" stroke-width="1.3"/><path d="M166 166L92 62" stroke="var(--muted)" stroke-width="1.3"/><path d="M92 62L50.6 32.5" style="stroke:var(--arrow)" stroke-width="2.2"/><path d="M44.7 28.4L54.3 30.5L49.9 36.7Z" fill="var(--arrow)"/><path d="M92 62L133.4 32.5" style="stroke:var(--arrow)" stroke-width="2.2" opacity="0.6"/><path d="M139.3 28.4L134.1 36.7L129.7 30.5Z" fill="var(--arrow)" opacity="0.6"/><path d="M92 62L92 25.4" style="stroke:var(--arrow)" stroke-width="3.2"/><path d="M92 16.6L96.6 27.6L87.4 27.6Z" fill="var(--arrow)"/><text x="40.7" y="22.4" fill="var(--arrow)" text-anchor="middle" font-size="14"><tspan font-style="italic">d</tspan><tspan font-weight="700">B</tspan></text><text x="100" y="18" fill="var(--arrow)" font-size="16"><tspan font-weight="700">B</tspan></text><path d="M92 166L164 166M92 166L92 166M164 166L164 166" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="126" y="161" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">b</tspan></text><text x="82" y="122" text-anchor="end" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">z</tspan></text><text x="143" y="108" fill="var(--muted)" font-size="15"><tspan font-style="italic">r</tspan></text><text x="174" y="174" fill="var(--kaki)" font-size="16"><tspan font-style="italic">I</tspan></text><text x="186" y="42" font-size="13">sideways parts cancel,</text><text x="186" y="59" font-size="13">parts along the axis add</text><circle cx="92" cy="62" r="3.4" fill="var(--ink)"/></svg>

1. **One piece** \(d\mathbf{l}\) is perpendicular to \(\mathbf{r}\), so \[dB=\frac{\mu_0I}{4\pi}\,\frac{dl}{r^2}\]
2. **Only the part along the axis survives.** The sideways parts of opposite pieces cancel. The part along the axis is \(dB\cdot b/r\).
3. **All pieces are alike,** so \(dl\) adds up to \(2\pi b\). With \(r^2=b^2+z^2\) the sum is \[B=\frac{\mu_0Ib^2}{2(b^2+z^2)^{3/2}}\]

!copy On the axis: \(B=\frac{\mu_0Ib^2}{2(b^2+z^2)^{3/2}}\); center: \(\frac{\mu_0I}{2b}\)

Far away \(b^2\) does not matter any more, and \(B=\mu_0Ib^2/2z^3\). The field falls as \(1/z^3\), just like that of an electric dipole. A small ring of current *is* a magnetic dipole. Unit 7 starts here.

<svg xmlns="http://www.w3.org/2000/svg" width="300" height="214" viewBox="0 0 300 214" role="img" aria-label="Field lines of a current ring in a plane through its axis. They pass up through the ring and close around the wire" font-size="14" fill="var(--ink)"><path d="M192.3 -3L184.8 11.7L177.8 27.1L172.3 41L167.3 55.7L163.5 69.6L160.9 82.1L159.3 95.3L158.8 107L159.3 118.7L160.9 131.9L163.5 144.4L167.3 158.3L172.3 173L177.8 186.9L184.8 202.3L192.3 217" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M107.7 -3L115.2 11.7L122.2 27.1L127.7 41L132.7 55.7L136.5 69.6L139.1 82.1L140.7 95.3L141.2 107L140.7 118.7L139.1 131.9L136.5 144.4L132.7 158.3L127.7 173L122.2 186.9L115.2 202.3L107.7 217" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M262.1 -3L252 1.2L242 6.1L232.6 11.5L223.9 17.1L215.7 23.1L207.6 29.8L200.1 36.8L193.2 44.2L186.9 51.8L181.3 59.8L176.8 67.4L172.8 75.5L169.7 83.5L167.7 90.9L166.3 98.9L165.8 107L166.3 115.1L167.7 123.1L169.7 130.5L172.8 138.5L176.8 146.6L181.3 154.2L186.9 162.2L193.2 169.8L200.1 177.2L207.6 184.2L215.7 190.9L223.9 196.9L232.6 202.5L242 207.9L252 212.8L262.1 217" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M37.9 -3L48 1.2L58 6.1L67.4 11.5L76.1 17.1L84.3 23.1L92.4 29.8L99.9 36.8L106.8 44.2L113.1 51.8L118.7 59.8L123.2 67.4L127.2 75.5L130.3 83.5L132.3 90.9L133.7 98.9L134.2 107L133.7 115.1L132.3 123.1L130.3 130.5L127.2 138.5L123.2 146.6L118.7 154.2L113.1 162.2L106.8 169.8L99.9 177.2L92.4 184.2L84.3 190.9L76.1 196.9L67.4 202.5L58 207.9L48 212.8L37.9 217" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M299.6 102L297.5 92.3L293.2 82.8L286.7 74L278.6 66.7L269.6 61.1L258.9 56.9L247.6 54.5L235.8 54L223.9 55.4L212 58.8L200.7 64.2L191.3 70.9L183.2 79.2L177.6 87.9L174 97.5L172.9 107L174 116.5L177.6 126.1L183.2 134.8L191.3 143.1L200.7 149.8L212 155.2L223.9 158.6L235.8 160L247.6 159.5L258.9 157.1L269.6 152.9L278.6 147.3L286.7 140L293.2 131.2L297.5 121.7L299.6 112" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M0.4 102L2.5 92.3L6.8 82.8L13.3 74L21.4 66.7L30.4 61.1L41.1 56.9L52.4 54.5L64.2 54L76.1 55.4L88 58.8L99.3 64.2L108.7 70.9L116.8 79.2L122.4 87.9L126 97.5L127.1 107L126 116.5L122.4 126.1L116.8 134.8L108.7 143.1L99.3 149.8L88 155.2L76.1 158.6L64.2 160L52.4 159.5L41.1 157.1L30.4 152.9L21.4 147.3L13.3 140L6.8 131.2L2.5 121.7L0.4 112" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M204.7 132.7L210.1 132.9L215.7 132.3L220.7 130.7L225.6 128.3L230.1 124.8L233.4 120.9L235.9 116.5L237.3 112.1L237.9 107.7L237.5 102.6L235.9 97.5L233.4 93.1L230.3 89.4L226.4 86.2L221.4 83.5L216.3 81.9L210.7 81.1L204.5 81.4L198.8 82.7L193.2 85.1L188.8 88.1L184.7 92.3L181.9 96.7L180.1 101.9L179.5 107L180.1 112.1L181.9 117.3L185.1 122.1L188.8 125.9L193.8 129.2L198.8 131.3L204.7 132.7" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M95.3 132.7L89.9 132.9L84.3 132.3L79.3 130.7L74.4 128.3L69.9 124.8L66.6 120.9L64.1 116.5L62.7 112.1L62.1 107.7L62.5 102.6L64.1 97.5L66.6 93.1L69.7 89.4L73.6 86.2L78.6 83.5L83.7 81.9L89.3 81.1L95.5 81.4L101.2 82.7L106.8 85.1L111.2 88.1L115.3 92.3L118.1 96.7L119.9 101.9L120.5 107L119.9 112.1L118.1 117.3L114.9 122.1L111.2 125.9L106.2 129.2L101.2 131.3L95.3 132.7" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M193.8 118L198.8 118.7L203.2 117.7L207.1 115.1L209.6 111.4L210.5 107L209.6 102.6L207.1 98.9L203.2 96.3L198.2 95.3L193.2 96.2L189.4 98.6L186.5 102.6L185.6 107L186.5 111.4L189.4 115.4L193.8 118" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M106.2 118L101.2 118.7L96.8 117.7L92.9 115.1L90.4 111.4L89.5 107L90.4 102.6L92.9 98.9L96.8 96.3L101.8 95.3L106.8 96.2L110.6 98.6L113.5 102.6L114.4 107L113.5 111.4L110.6 115.4L106.2 118" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M150 4L150 210" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M150 36L153.8 45L146.2 45Z" fill="var(--arrow)"/><path d="M150 186L153.8 195L146.2 195Z" fill="var(--arrow)"/><path d="M165.8 102L169.2 110L162.5 110Z" fill="var(--arrow)"/><path d="M134.2 102L137.5 110L130.8 110Z" fill="var(--arrow)"/><path d="M179.5 102L182.8 110L176.1 110Z" fill="var(--arrow)"/><path d="M120.5 102L123.9 110L117.2 110Z" fill="var(--arrow)"/><circle cx="106" cy="107" r="8" fill="var(--surface)" stroke="var(--kaki)" stroke-width="2"/><circle cx="106" cy="107" r="2.6" fill="var(--kaki)"/><circle cx="194" cy="107" r="8" fill="var(--surface)" stroke="var(--kaki)" stroke-width="2"/><path d="M189 102L199 112M199 102L189 112" fill="none" stroke="var(--kaki)" stroke-width="2"/></svg>
!cap The whole field, in a plane through the axis. Close to the wire the lines are circles around it. Every line is closed.

### Worked example: The field inside a hydrogen atom
In the simplest picture of the atom, the electron is a ring current of 1.06 mA with the radius 0.53 × 10^-10 m (Unit 5, practice 1.3). At the proton, in the center, it makes \[B=\frac{\mu_0I}{2b}=\frac{(4\pi\times10^{-7})({1.06\times10^{-3}})}{2({0.53\times10^{-10}})}=12.6\,\mathrm{T}\]

This is stronger than most laboratory magnets.

### 讲解: 圆环轴线上：先用对称性，再求和
圆环上每一小段到轴上那一点的距离都一样，而且 \(d\mathbf{l}\) 都垂直于 \(\mathbf{r}\)，所以大小都相同。相对的两段，垂直于轴的分量抵消，只留下沿轴的分量（乘以 \(b/r\)）。所以根本不用做真正的积分，\(dl\) 加起来就是周长。

两个结果要记住：圆心处 \(\mu_0I/2b\)，远处按 \(1/z^3\) 衰减，和电偶极子一样。

方向仍然用右手：四指顺着电流，拇指就是轴线上磁场的方向。

## Common confusions | why each one is tempting
- **“\(d\mathbf{B}\) points away from the wire.”** That is Coulomb thinking. The cross product makes it point around the wire.
- **“\(\hat{\mathbf{r}}\) points from the field point to the wire.”** The other way: from the source to the place where you want the field. Otherwise \(\mathbf{B}\) gets the wrong sign.
- **“The ring formula \(\mu_0I/2b\) looks like the wire formula \(\mu_0I/2\pi r\), so I may mix them.”** The ring is stronger by a factor \(\pi\), because all its pieces stand at the same small distance.
- **“Add the sizes of all pieces.”** Only when they all point the same way. For the ring you must first drop the sideways parts.

## [copy] In your notebook | drawings first, then the why
### Biot–Savart
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="162" viewBox="0 0 330 184" role="img" aria-label="A bent wire with a short piece dl. At the distance r it makes a small field dB, perpendicular to dl and to r" font-size="14" fill="var(--ink)"><path d="M20 160C30 96 58 100 78 116S132 156 158 128S196 70 176 20" fill="none" stroke="var(--kaki)" stroke-width="3"/><path d="M46 109.5L40.8 120.2L34.7 113.3Z" fill="var(--kaki)"/><path d="M84 120.5L102 132.6" stroke="var(--ink)" stroke-width="4"/><path d="M110 138L97.2 135.5L102.9 127.1Z" fill="var(--ink)"/><text x="92" y="158.5" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan><tspan font-weight="700">l</tspan></text><path d="M96 128.5L240.2 79.9" stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="5 3"/><path d="M247 77.6L239.7 84.1L237.3 76.9Z" fill="var(--muted)"/><text x="196" y="86" fill="var(--muted)" text-anchor="middle" font-size="16" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">r</tspan></text><circle cx="258" cy="74" r="9" fill="var(--surface)" style="stroke:var(--arrow)" stroke-width="2"/><circle cx="258" cy="74" r="2.9" fill="var(--arrow)"/><text x="272" y="68" fill="var(--arrow)" font-size="13"><tspan font-style="italic">d</tspan><tspan font-weight="700">B</tspan> out of</text><text x="272" y="85" fill="var(--arrow)" font-size="13">the page</text><path d="M119.2 144.2A28 28 0 0 0 123 121.3" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="132" y="135.5" text-anchor="middle" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">φ</tspan></text><text x="26" y="150" fill="var(--kaki)" font-size="16"><tspan font-style="italic">I</tspan></text></svg>

one piece :: \(\displaystyle \frac{\mu_0I}{4\pi}\,\frac{d\mathbf{l}\times\hat{\mathbf{r}}}{r^2}\)
first ask :: do all \(d\mathbf{B}\) point the same way?
straight ahead :: zero

### Straight piece
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="181" viewBox="0 0 330 206" role="img" aria-label="A straight piece of wire and a point P at the distance d from it. The two ends are seen under the angles theta 1 and theta 2" font-size="14" fill="var(--ink)"><path d="M70 24L70 186" stroke="var(--kaki)" stroke-width="4"/><path d="M70 143L75.9 157L64.1 157Z" fill="var(--kaki)"/><text x="58" y="152" fill="var(--kaki)" text-anchor="end" font-size="16"><tspan font-style="italic">I</tspan></text><path d="M70 128L196 128" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 3"/><text x="134" y="144" fill="var(--muted)" text-anchor="middle" font-size="15"><tspan font-style="italic">d</tspan></text><path d="M196 128L70 24" stroke="var(--muted)" stroke-width="1.2"/><path d="M196 128L70 186" stroke="var(--muted)" stroke-width="1.2"/><path d="M70 46L70 60" stroke="var(--ink)" stroke-width="7"/><text x="60" y="58" text-anchor="end" font-size="14"><tspan font-style="italic">dz</tspan></text><path d="M196 128L70 53" stroke="var(--ink)" stroke-width="1.5"/><text x="108" y="88" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">r</tspan></text><path d="M157.4 96.2A50 50 0 0 0 146 128" fill="none" stroke="var(--move2)" stroke-width="1.5"/><text x="130" y="116" fill="var(--move2)" text-anchor="middle" font-size="13.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">θ</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><path d="M156 128A40 40 0 0 0 159.7 144.7" fill="none" stroke="var(--move2)" stroke-width="1.5"/><text x="166" y="162" fill="var(--move2)" text-anchor="middle" font-size="13.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">θ</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><circle cx="196" cy="128" r="9" fill="var(--surface)" style="stroke:var(--arrow)" stroke-width="2"/><path d="M190.4 122.4L201.6 133.6M201.6 122.4L190.4 133.6" fill="none" style="stroke:var(--arrow)" stroke-width="2"/><text x="212" y="126" font-size="15" font-weight="700">P</text><text x="212" y="144" fill="var(--arrow)" font-size="13"><tspan font-weight="700">B</tspan> into the page</text></svg>

field :: \(\displaystyle \frac{\mu_0I}{4\pi d}(\sin\theta_1+\sin\theta_2)\)
trick :: use \(\theta\) as the variable

### Ring
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="183" viewBox="0 0 344 208" role="img" aria-label="A ring of radius b with current I. Two opposite pieces make fields at a point on the axis whose sideways parts cancel. What is left points along the axis" font-size="14" fill="var(--ink)"><path d="M18 166A74 20 0 0 1 166 166" fill="none" stroke="var(--kaki)" stroke-width="2" opacity="0.7"/><path d="M18 166A74 20 0 0 0 166 166" fill="none" stroke="var(--kaki)" stroke-width="3.4"/><path d="M106 185.7L94.1 191L93.9 180.9Z" fill="var(--kaki)"/><path d="M92 166L92 14" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 3"/><path d="M18 166L92 62" stroke="var(--muted)" stroke-width="1.3"/><path d="M166 166L92 62" stroke="var(--muted)" stroke-width="1.3"/><path d="M92 62L50.6 32.5" style="stroke:var(--arrow)" stroke-width="2.2"/><path d="M44.7 28.4L54.3 30.5L49.9 36.7Z" fill="var(--arrow)"/><path d="M92 62L133.4 32.5" style="stroke:var(--arrow)" stroke-width="2.2" opacity="0.6"/><path d="M139.3 28.4L134.1 36.7L129.7 30.5Z" fill="var(--arrow)" opacity="0.6"/><path d="M92 62L92 25.4" style="stroke:var(--arrow)" stroke-width="3.2"/><path d="M92 16.6L96.6 27.6L87.4 27.6Z" fill="var(--arrow)"/><text x="40.7" y="22.4" fill="var(--arrow)" text-anchor="middle" font-size="14"><tspan font-style="italic">d</tspan><tspan font-weight="700">B</tspan></text><text x="100" y="18" fill="var(--arrow)" font-size="16"><tspan font-weight="700">B</tspan></text><path d="M92 166L164 166M92 166L92 166M164 166L164 166" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="126" y="161" text-anchor="middle" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">b</tspan></text><text x="82" y="122" text-anchor="end" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">z</tspan></text><text x="143" y="108" fill="var(--muted)" font-size="15"><tspan font-style="italic">r</tspan></text><text x="174" y="174" fill="var(--kaki)" font-size="16"><tspan font-style="italic">I</tspan></text><text x="186" y="42" font-size="13">sideways parts cancel,</text><text x="186" y="59" font-size="13">parts along the axis add</text><circle cx="92" cy="62" r="3.4" fill="var(--ink)"/></svg>

axis :: \(\displaystyle \frac{\mu_0Ib^2}{2(b^2+z^2)^{3/2}}\)
center :: \(\mu_0I/2b\)
far away :: \(\propto1/z^3\), a dipole

## [practice] Check yourself | try first, then open the answer

? A long straight wire is bent into a half circle of radius \(R\) in the middle, as in the drawing. (a) Find the field at P. (b) Put in 3.0 A and 2.0 cm. | pieces that give nothing

<svg xmlns="http://www.w3.org/2000/svg" width="260" height="128" viewBox="0 0 260 128" role="img" aria-label="A wire comes from far left, runs around a half circle of radius R, and goes on to the right" font-size="14" fill="var(--ink)"><path d="M8 104L66 104" fill="none" stroke="var(--kaki)" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M66 104A60 60 0 0 1 186 104" fill="none" stroke="var(--kaki)" stroke-width="3.2"/><path d="M186 104L250 104" fill="none" stroke="var(--kaki)" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M42.5 104L29.5 109.5L29.5 98.5Z" fill="var(--kaki)"/><path d="M132.5 44L119.5 49.5L119.5 38.5Z" fill="var(--kaki)"/><text x="36" y="92" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">I</tspan></text><circle cx="126" cy="104" r="3.4" fill="var(--ink)"/><text x="126" y="122" text-anchor="middle" font-size="15" font-weight="700">P</text><path d="M126 104L168.4 61.6" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/><text x="140" y="78" fill="var(--muted)" text-anchor="end" font-size="15"><tspan font-style="italic">R</tspan></text></svg>

: (a) The two straight parts point exactly at P or away from it, so \(d\mathbf{l}\times\hat{\mathbf{r}}=0\), and they give nothing. The half circle gives half of a ring: \[B=\frac{\mu_0I}{4R}\] The current runs clockwise around P, so the field points into the page.

(b) \(\displaystyle B=\frac{(4\pi\times10^{-7})(3.0)}{4(0.020)}={4.7\times10^{-5}}\,\mathrm{T}\), about as much as the field of the Earth.

**思路** 先找出“不贡献”的部分：直线段的延长线经过 P 点，叉积为零。圆弧占整圆的几分之几，磁场就是整圆的几分之几。

? You have a wire of the length \(L\) and a current \(I\). Is the field in the center larger if you bend the wire into a ring or into a square? | ring against square
: **Ring:** \(b=L/2\pi\), so \[B=\frac{\mu_0I}{2b}=\pi\,\frac{\mu_0I}{L}=3.14\,\frac{\mu_0I}{L}\]

**Square:** \(s=L/4\), so \[B=\frac{2\sqrt2\,\mu_0I}{\pi s}=\frac{8\sqrt2}{\pi}\,\frac{\mu_0I}{L}=3.60\,\frac{\mu_0I}{L}\]

The square wins by 15 percent, because the middles of its sides are closer to the center.

**思路** 同样长的导线，方形的边中点离中心更近，所以更强。结果有点出乎意料，但量级差不多，这也是一种检查。

? How far from the center must you go along the axis of a ring with the radius \(b\), until the field has dropped to half of its value in the center? | the field on the axis
: The ratio is \[\frac{B(z)}{B(0)}=\frac{b^3}{(b^2+z^2)^{3/2}}=\frac12\] So \[\left(1+\frac{z^2}{b^2}\right)^{3/2}=2\] and \[\frac{z^2}{b^2}=2^{2/3}-1=0.587\]

This gives \(z=0.77\,b\).

**思路** 先写成比值，常数都约掉了，只剩 \(z/b\)。

? A thin disk of radius \(R\) carries the charge per area \(\sigma\) and spins with the angular speed \(\omega\). Find the magnetic field at its center. | Purcell 6.49 · harder
: Cut the disk into rings. A ring of radius \(r\) and width \(dr\) holds the charge \(\sigma\,2\pi r\,dr\). It passes any mark once per turn, so it is a current \[dI=\sigma\,2\pi r\,dr\cdot\frac{\omega}{2\pi}=\sigma\omega r\,dr\]

At the center each ring makes \[dB=\frac{\mu_0\,dI}{2r}=\frac12\mu_0\sigma\omega\,dr\] The radius cancels, so all rings of the same width count the same: \[B=\int_0^R\frac12\mu_0\sigma\omega\,dr=\frac12\mu_0\sigma\omega R\]

**思路** 两步：转动的电荷变成环形电流（第 5 单元练习 1.3），再把圆环的圆心公式加起来。外圈电流大但离得远，正好抵消。
