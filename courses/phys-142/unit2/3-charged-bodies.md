# The potential of a charged body, and its energy | Purcell 2.5–2.6 · one scalar integral instead of a vector integral

## One scalar integral | Purcell 2.5
In Unit 1 the field of a ring took some care with components. The potential takes none, because potentials are plain numbers. So it is often easier to find \(\phi\) first and to take the slope afterwards.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="176" viewBox="0 0 330 176" role="img" aria-label="A charged ring and a point P on its axis. Every piece of the ring is the same distance from P, so the potentials simply add" font-size="14" fill="var(--ink)"><ellipse cx="74" cy="86" rx="17" ry="62" fill="none" stroke="var(--kaki)" stroke-width="3.2"/><path d="M74 86L316 86" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><path d="M74 24L262 86" stroke="var(--move)" stroke-width="1.5"/><circle cx="74" cy="24" r="4.5" fill="var(--kaki)"/><path d="M87 46.1L262 86" stroke="var(--move)" stroke-width="1.5"/><circle cx="87" cy="46.1" r="4.5" fill="var(--kaki)"/><path d="M87 125.9L262 86" stroke="var(--move)" stroke-width="1.5"/><circle cx="87" cy="125.9" r="4.5" fill="var(--kaki)"/><path d="M74 148L262 86" stroke="var(--move)" stroke-width="1.5"/><circle cx="74" cy="148" r="4.5" fill="var(--kaki)"/><circle cx="262" cy="86" r="4" fill="var(--ink)"/><text x="270" y="78">P</text><text x="184" y="36" fill="var(--move)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">all √(<tspan font-style="italic">z</tspan>² + <tspan font-style="italic">R</tspan>²)</text><text x="168" y="102" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">z</tspan></text><text x="74" y="170" fill="var(--kaki)" text-anchor="middle" font-size="13">charge <tspan font-style="italic">Q</tspan>, radius <tspan font-style="italic">R</tspan></text></svg>
!cap Every piece of the ring is the same distance from P.

Cut the body into pieces. A piece \(dq\) at the distance \(r\) from the field point adds \(k\,dq/r,\) and that is all. On the ring every piece is \(\sqrt{z^2+R^2}\) away from P, so \(\phi=\cfrac{kQ}{\sqrt{z^2+R^2}}\) at once.

The field follows by differentiating: \[E_z=-\frac{\partial\phi}{\partial z}=\frac{kQz}{(z^2+R^2)^{3/2}}\] This is the result of Unit 1, section 5. Far away \(\phi\to kQ/z,\) the potential of a point charge, as it should be.

!copy \(\phi=\displaystyle\int\frac{k\,dq}{r}\) with \(\phi(\infty)=0\)

### 讲解: 少了拆分量这一步
和第 1 单元直接积分电场相比，这里少了最麻烦的一步：**不用拆分量**。圆环上每一块到轴上点的距离都一样，电势直接就是 \(kQ/\sqrt{z^2+R^2}\text{，}\)一行写完，再对 \(z\) 求导就得到电场。

## A uniformly charged disk | Purcell 2.6
Build the disk from rings once more, this time with potentials. The result also shows what a charged surface does to \(\phi.\)

<svg xmlns="http://www.w3.org/2000/svg" width="340" height="222" viewBox="0 0 340 222" role="img" aria-label="Potential on the axis of a uniformly charged disk against z over R. It has a sharp peak at the disk, and far away it approaches the potential of a point charge" font-size="13" fill="var(--ink)"><path d="M24 180L322 180" stroke="var(--ink)" stroke-width="1.4"/><path d="M173 184L173 16" stroke="var(--ink)" stroke-width="1.4"/><path d="M53.8 180L53.8 185" stroke="var(--ink)" stroke-width="1.2"/><text x="53.8" y="199" fill="var(--muted)" text-anchor="middle">−2</text><path d="M113.4 180L113.4 185" stroke="var(--ink)" stroke-width="1.2"/><text x="113.4" y="199" fill="var(--muted)" text-anchor="middle">−1</text><path d="M232.6 180L232.6 185" stroke="var(--ink)" stroke-width="1.2"/><text x="232.6" y="199" fill="var(--muted)" text-anchor="middle">1</text><path d="M292.2 180L292.2 185" stroke="var(--ink)" stroke-width="1.2"/><text x="292.2" y="199" fill="var(--muted)" text-anchor="middle">2</text><text x="173" y="199" fill="var(--muted)" text-anchor="middle">0</text><path d="M169 40L177 40" stroke="var(--ink)" stroke-width="1.2"/><text x="181" y="38" fill="var(--muted)">1</text><text x="181" y="20" font-size="13"><tspan font-style="italic">φ</tspan> in <tspan font-style="italic">σR</tspan>/2<tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="322" y="216" fill="var(--muted)" text-anchor="end"><tspan font-style="italic">z</tspan> / <tspan font-style="italic">R</tspan></text><path d="M27 151.4L41.9 148.2L53.8 145L65.7 141.1L74.7 137.6L83.6 133.3L92.5 128.1L101.5 121.7L107.4 116.4L113.4 110L119.4 102.2L125.3 92.5L128.3 86.7L134.3 72.3L137.2 63.3L140.2 52.7L143.2 40" fill="none" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M319 151.4L304.1 148.2L292.2 145L280.3 141.1L271.3 137.6L262.4 133.3L253.5 128.1L244.5 121.7L238.6 116.4L232.6 110L226.6 102.2L220.7 92.5L217.7 86.7L211.7 72.3L208.8 63.3L205.8 52.7L202.8 40" fill="none" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M27 152.5L41.9 149.7L56.8 146.2L68.7 142.8L80.6 138.8L92.5 133.8L101.5 129.3L110.4 124L119.4 117.6L128.3 110L134.3 104L143.2 93.5L149.2 85.2L155.1 75.8L161.1 65.2L167 53.3L173 40L179 53.3L184.9 65.2L190.9 75.8L196.8 85.2L202.8 93.5L211.7 104L217.7 110L226.6 117.6L235.6 124L244.5 129.3L253.5 133.8L265.4 138.8L277.3 142.8L289.2 146.2L304.1 149.7L319 152.5" fill="none" stroke="var(--ink)" stroke-width="2.6"/><path d="M205.8 163.2L234.3 163.2" stroke="var(--move)" stroke-width="2.2"/><path d="M241.5 163.2L232.5 167L232.5 159.4Z" fill="var(--move)"/><path d="M140.2 163.2L111.7 163.2" stroke="var(--move)" stroke-width="2.2"/><path d="M104.5 163.2L113.5 159.4L113.5 167Z" fill="var(--move)"/><text x="244.5" y="168.2" fill="var(--move)" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">E</tspan></text><text x="101.5" y="168.2" fill="var(--move)" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">E</tspan></text><text x="235.6" y="79.2" fill="var(--muted)" font-size="13">point charge</text></svg>
!cap \(\phi\) on the axis has a sharp corner at the disk: its slope jumps there. Far away it joins the potential of a point charge (dashed).

A ring of radius \(s\) carries \(\sigma\,2\pi s\,ds,\) and all of it is at the distance \(\sqrt{z^2+s^2}{:}\) \[\begin{aligned}\phi&= \int_0^R\frac{k\,\sigma\,2\pi s\,ds}{\sqrt{z^2+s^2}}\\ &= \frac{\sigma}{2\epsilon_0}\Big(\sqrt{z^2+R^2}-|z|\Big)\end{aligned}\] Above the disk, minus the slope is \(\cfrac{\sigma}{2\epsilon_0}\Big(1-\cfrac{z}{\sqrt{z^2+R^2}}\Big),\) the field you know from Unit 1.

Look at the corner at \(z=0.\) The slope jumps there from \(+\sigma/2\epsilon_0\) to \(-\sigma/2\epsilon_0,\) so \(E_z\) jumps by \(\sigma/\epsilon_0.\) The potential itself does not jump at a charged surface. It only gets a corner.

One warning. The formula holds on the axis only. It gives you \(E_z\) on the axis and nothing about sideways components. Off the axis the integral is harder. At the rim, for example, the result is \(\phi=\sigma R/\pi\epsilon_0,\) less than the \(\sigma R/2\epsilon_0\) at the center, because most of the charge is farther away.

### 讲解: 只知道轴上的电势，就只能沿轴求导
圆盘也一样：一圈圈圆环的电势加起来，积分比电场的积分还简单（被积函数是 \(s/\sqrt{z^2+s^2}\text{，}\)原函数就是 \(\sqrt{z^2+s^2}\text{）}\text{。}\)

有一点要小心：轴上的公式只是 \(\phi\) 在一条线上的值。求导时只能沿这条线求，也就是 \(\partial/\partial z\text{。}\)想知道离开轴之后的电场，必须先知道离开轴之后的电势，那通常就难算了。

圆盘边缘的电势比中心小（是中心的 \(2/\pi\text{）}\text{，}\)因为边缘离大部分电荷更远。这说明带电的绝缘圆盘不是等势体；第 3 单元会看到导体一定是等势体，所以导体圆盘上的电荷不能是均匀的。

## Energy in terms of the potential | Purcell 2.6 and 1.15
Unit 1 counted the energy of a set of charges pair by pair. With the potential the same sum gets shorter.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="170" viewBox="0 0 330 170" role="img" aria-label="Three charges and their three pairs. Multiplying each charge by the potential of the others lists every pair twice" font-size="14" fill="var(--ink)"><path d="M36 134L138 134" stroke="var(--muted)" stroke-width="1.6"/><text x="87" y="154" fill="var(--plum)" text-anchor="middle" font-size="15" font-style="italic">a</text><path d="M36 134L87 42" stroke="var(--muted)" stroke-width="1.6"/><text x="48.5" y="88" fill="var(--plum)" text-anchor="middle" font-size="15" font-style="italic">b</text><path d="M138 134L87 42" stroke="var(--muted)" stroke-width="1.6"/><text x="125.5" y="88" fill="var(--plum)" text-anchor="middle" font-size="15" font-style="italic">c</text><circle cx="36" cy="134" r="13" fill="var(--kaki)"/><text x="36" y="139" fill="var(--surface)" text-anchor="middle" font-size="14" font-weight="700">1</text><circle cx="138" cy="134" r="13" fill="var(--kaki)"/><text x="138" y="139" fill="var(--surface)" text-anchor="middle" font-size="14" font-weight="700">2</text><circle cx="87" cy="42" r="13" fill="var(--kaki)"/><text x="87" y="47" fill="var(--surface)" text-anchor="middle" font-size="14" font-weight="700">3</text><text x="190" y="52"><tspan font-style="italic">q</tspan><tspan dy="0.28em" font-size="75%">1</tspan><tspan font-style="italic" dy="-0.21em">φ</tspan><tspan dy="0.28em" font-size="75%">1</tspan><tspan dy="-0.21em">: pairs </tspan><tspan font-style="italic">a</tspan>, <tspan font-style="italic">b</tspan></text><text x="190" y="78"><tspan font-style="italic">q</tspan><tspan dy="0.28em" font-size="75%">2</tspan><tspan font-style="italic" dy="-0.21em">φ</tspan><tspan dy="0.28em" font-size="75%">2</tspan><tspan dy="-0.21em">: pairs </tspan><tspan font-style="italic">a</tspan>, <tspan font-style="italic">c</tspan></text><text x="190" y="104"><tspan font-style="italic">q</tspan><tspan dy="0.28em" font-size="75%">3</tspan><tspan font-style="italic" dy="-0.21em">φ</tspan><tspan dy="0.28em" font-size="75%">3</tspan><tspan dy="-0.21em">: pairs </tspan><tspan font-style="italic">b</tspan>, <tspan font-style="italic">c</tspan></text><path d="M188 114L322 114" stroke="var(--muted)" stroke-width="1"/><text x="190" y="134" fill="var(--plum)">every pair twice</text></svg>
!cap Adding up \(q_i\phi_i\) counts every pair twice. That is why there is a factor \(\frac12.\)

Multiply each charge \(q_i\) by \(\phi_i,\) the potential at its place due to all the *other* charges, and add up. This sum meets every pair twice, once from each end. So the energy is half of it, \(U=\frac12\sum q_i\phi_i.\) For continuous charge it becomes \(\frac12\int\rho\,\phi\,dV.\) Only places with charge count, because empty space has \(\rho=0.\)

A shell is the quickest example. All of its charge sits at the same potential \(kQ/R,\) so \(U=\frac12Q\cdot\cfrac{kQ}{R}=\cfrac{kQ^2}{2R}.\)

!copy \(U=\cfrac12\displaystyle\sum_iq_i\phi_i\) or \(U=\cfrac12\displaystyle\int\rho\,\phi\,dV\)

### Worked example: The uniformly charged ball, a third way
Use the inside potential of [section 1](#s1) and \(\rho=\cfrac{3Q}{4\pi R^3}{:}\) \[\begin{aligned}U&= \frac12\int_0^R\rho\,\frac{kQ(3R^2-r^2)}{2R^3}\,4\pi r^2\,dr\\ &= \frac{3kQ^2}{4R^6}\Big(R^5-\frac{R^5}{5}\Big)\\ &= \frac{3kQ^2}{5R}\end{aligned}\]

Unit 1 found the same energy by carrying charge in from infinity and by integrating the field energy.

### 讲解: 每一对算了两次，所以乘 ½
这是第 1 单元“电荷对求和”的另一种写法。\(\sum_{i<j}kq_iq_j/r_{ij}\) 里，把和 \(q_i\) 有关的项收集起来，正好是 \(q_i\) 乘以“其他电荷在它那里产生的电势”。每一对算了两次，所以乘 \(\frac12\text{。}\)

到这里，均匀带电球的能量 \(\frac{3kQ^2}{5R}\) 你已经有三种算法了：搬电荷（第 1 单元第 8 节）、积分 \(\frac{\epsilon_0}{2}E^2\)（第 1 单元第 8 节）、积分 \(\frac12\rho\phi\)（这里）。三种结果一样，做题时选最顺手的一种，再用另一种检查。

## Common confusions | why each one is tempting
- **“I know \(\phi\) on the axis, so I know the whole field there.”** You know its part along the axis. For a sideways slope you would need \(\phi\) beside the axis as well.
- **“Below the disk, \(\sqrt{z^2}=z.\)”** A square root is never negative. It is \(|z|,\) and this is what makes the corner at the disk.
- **“The energy is always \(\frac12q\phi.\)”** The \(\frac12\) belongs to a body and its *own* charge, because there every pair is counted twice. A charge \(q\) in the field of others has the energy \(q\phi.\)
- **“Put \(1/r^2\) into the integral.”** That is for the field. The potential has \(1/r.\)

## [copy] In your notebook | drawings first, then the why
### Potential by integration
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="155" viewBox="0 0 330 176" role="img" aria-label="A charged ring and a point P on its axis. Every piece of the ring is the same distance from P, so the potentials simply add" font-size="14" fill="var(--ink)"><ellipse cx="74" cy="86" rx="17" ry="62" fill="none" stroke="var(--kaki)" stroke-width="3.2"/><path d="M74 86L316 86" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="5 4"/><path d="M74 24L262 86" stroke="var(--move)" stroke-width="1.5"/><circle cx="74" cy="24" r="4.5" fill="var(--kaki)"/><path d="M87 46.1L262 86" stroke="var(--move)" stroke-width="1.5"/><circle cx="87" cy="46.1" r="4.5" fill="var(--kaki)"/><path d="M87 125.9L262 86" stroke="var(--move)" stroke-width="1.5"/><circle cx="87" cy="125.9" r="4.5" fill="var(--kaki)"/><path d="M74 148L262 86" stroke="var(--move)" stroke-width="1.5"/><circle cx="74" cy="148" r="4.5" fill="var(--kaki)"/><circle cx="262" cy="86" r="4" fill="var(--ink)"/><text x="270" y="78">P</text><text x="184" y="36" fill="var(--move)" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">all √(<tspan font-style="italic">z</tspan>² + <tspan font-style="italic">R</tspan>²)</text><text x="168" y="102" fill="var(--muted)" text-anchor="middle" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">z</tspan></text><text x="74" y="170" fill="var(--kaki)" text-anchor="middle" font-size="13">charge <tspan font-style="italic">Q</tspan>, radius <tspan font-style="italic">R</tspan></text></svg>

rule :: \(\phi=\int k\,dq/r\)
ring :: \(kQ/\sqrt{z^2+R^2}\) on the axis
disk :: \(\cfrac{\sigma}{2\epsilon_0}\big(\sqrt{z^2+R^2}-|z|\big)\)
then :: \(E_z=-\partial\phi/\partial z\)
limit :: \(\phi\) on a line gives only the field along it

### Energy
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="150" viewBox="0 0 330 170" role="img" aria-label="Three charges and their three pairs. Multiplying each charge by the potential of the others lists every pair twice" font-size="14" fill="var(--ink)"><path d="M36 134L138 134" stroke="var(--muted)" stroke-width="1.6"/><text x="87" y="154" fill="var(--plum)" text-anchor="middle" font-size="15" font-style="italic">a</text><path d="M36 134L87 42" stroke="var(--muted)" stroke-width="1.6"/><text x="48.5" y="88" fill="var(--plum)" text-anchor="middle" font-size="15" font-style="italic">b</text><path d="M138 134L87 42" stroke="var(--muted)" stroke-width="1.6"/><text x="125.5" y="88" fill="var(--plum)" text-anchor="middle" font-size="15" font-style="italic">c</text><circle cx="36" cy="134" r="13" fill="var(--kaki)"/><text x="36" y="139" fill="var(--surface)" text-anchor="middle" font-size="14" font-weight="700">1</text><circle cx="138" cy="134" r="13" fill="var(--kaki)"/><text x="138" y="139" fill="var(--surface)" text-anchor="middle" font-size="14" font-weight="700">2</text><circle cx="87" cy="42" r="13" fill="var(--kaki)"/><text x="87" y="47" fill="var(--surface)" text-anchor="middle" font-size="14" font-weight="700">3</text><text x="190" y="52"><tspan font-style="italic">q</tspan><tspan dy="0.28em" font-size="75%">1</tspan><tspan font-style="italic" dy="-0.21em">φ</tspan><tspan dy="0.28em" font-size="75%">1</tspan><tspan dy="-0.21em">: pairs </tspan><tspan font-style="italic">a</tspan>, <tspan font-style="italic">b</tspan></text><text x="190" y="78"><tspan font-style="italic">q</tspan><tspan dy="0.28em" font-size="75%">2</tspan><tspan font-style="italic" dy="-0.21em">φ</tspan><tspan dy="0.28em" font-size="75%">2</tspan><tspan dy="-0.21em">: pairs </tspan><tspan font-style="italic">a</tspan>, <tspan font-style="italic">c</tspan></text><text x="190" y="104"><tspan font-style="italic">q</tspan><tspan dy="0.28em" font-size="75%">3</tspan><tspan font-style="italic" dy="-0.21em">φ</tspan><tspan dy="0.28em" font-size="75%">3</tspan><tspan dy="-0.21em">: pairs </tspan><tspan font-style="italic">b</tspan>, <tspan font-style="italic">c</tspan></text><path d="M188 114L322 114" stroke="var(--muted)" stroke-width="1"/><text x="190" y="134" fill="var(--plum)">every pair twice</text></svg>

rule :: \(U=\frac12\sum q_i\phi_i=\frac12\int\rho\phi\,dV\)
why ½ :: every pair is counted twice
shell :: \(kQ^2/2R\)
ball :: \(3kQ^2/5R\)

## [practice] Check yourself | try first, then open the answer

? A ring of radius 3.0 cm carries 2.0 nC. (a) Find the potential at its center and at 4.0 cm along the axis. (b) A proton starts at rest at the center and is nudged along the axis. How fast is it far away? | the ring, with numbers
: (a) At the center every piece is 3.0 cm away: \(\phi=kQ/R.\) With \(kQ=17.98\ \text{V·m}\) this is \(17.98/0.030=599\) V. At 4.0 cm the distance is \(\sqrt{3^2+4^2}=5.0\) cm, so \(\phi=360\) V.

(b) The proton gives up \(e\phi=599\ \text{eV}={9.6\times10^{-17}}\ \text{J}{:}\) \[\begin{aligned}v&= \sqrt{\frac{2e\phi}{m_p}}\\ &= \sqrt{\frac{2({9.6\times10^{-17}})}{1.673\times10^{-27}}}\\ &= {3.4\times10^{5}}\ \text{m/s}\end{aligned}\]

**思路** 圆心处电场为零，但电势不为零，而且是轴上最高的。所以质子放在圆心虽然受力为零，稍微偏离就会一路加速出去。

? A thin rod of length \(L\) carries charge \(Q\) spread uniformly, along the \(x\) axis from \(x=0\) to \(x=L.\) Find \(\phi\) at the point \(x=-d\) \((d>0),\) then \(\mathbf{E}\) there, and check the limit \(d\gg L.\) | a rod, seen end-on
: The piece \(dx\) at the position \(x\) is \(x+d\) away from the point, and \(\lambda=Q/L{:}\) \[\begin{aligned}\phi&= \int_0^L\frac{k\lambda\,dx}{x+d}\\ &= k\lambda\ln\frac{L+d}{d}\end{aligned}\]

For the field, move the point. A step toward \(-x\) makes \(d\) larger, so \(E_x=-\partial_x\phi=+\partial_d\phi{:}\) \[\begin{aligned}E_x&= k\lambda\Big(\frac{1}{L+d}-\frac1d\Big)\\ &= -\frac{kQ}{d(L+d)}\end{aligned}\] The minus sign means that the field points away from the rod, as it should.

For \(d\gg L\) use \(\ln(1+L/d)\approx L/d.\) Then \(\phi\approx kQ/d,\) and the field has the size \(kQ/d^2,\) as for a point charge.

**思路** 先求标量电势，再求导得电场，这是本单元最核心的技巧。求导时要小心方向：\(d\) 增大对应场点往 \(-x\) 移动，所以符号要翻一次。另外记住前面说过的陷阱：这个 \(\phi\) 只在 \(x\) 轴上算出来，所以只能得到 \(x\) 轴上的 \(E_x\text{。}\)

? Two thin concentric shells carry \(+Q\) (radius \(a)\) and \(-Q\) (radius \(b>a).\) Find the energy with \(\frac12\sum Q_i\phi_i,\) and check it with the energy of the field. | energy from the potential
: Superpose the two shells. On the outer one \(\phi_b=\cfrac{kQ}{b}-\cfrac{kQ}{b}=0.\) On the inner one \(\phi_a=\cfrac{kQ}{a}-\cfrac{kQ}{b}.\) So \[\begin{aligned}U&= \frac12Q\phi_a+0\\ &= \frac{kQ^2}{2}\Big(\frac1a-\frac1b\Big)\end{aligned}\]

The field is \(kQ/r^2\) between the shells and zero elsewhere: \[\begin{aligned}&\int_a^b\frac{\epsilon_0}{2}\Big(\frac{kQ}{r^2}\Big)^24\pi r^2\,dr\\ &\quad=\frac{kQ^2}{2}\int_a^b\frac{dr}{r^2}\end{aligned}\] which is the same.

**思路** 这里的 \(\phi_i\) 要把自己那层球壳的贡献也算进去，因为连续分布的电荷之间也有相互作用能。这其实就是第 3 单元的球形电容器。
