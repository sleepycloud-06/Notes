# The force on a charged surface, and the energy in the field | Purcell 1.14–1.15

## The force on a layer of charge | Purcell 1.14
A charged shell has no field inside and \(\sigma/\epsilon_0\) just outside. Its own charges sit exactly on the border. Which of the two fields do they feel?

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="150" viewBox="0 0 330 150" role="img" aria-label="Inside a layer of charge the normal field rises steadily from E1 on one side to E2 on the other; the average is halfway" font-size="13" fill="var(--ink)"><rect x="130" y="14" width="74" height="106" fill="var(--kaki)" fill-opacity="0.22"/><path d="M16 104H130L204 40H316" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M16 120L316 120" stroke="var(--ink)" stroke-width="1.4"/><text x="60" y="96" fill="var(--move)" text-anchor="middle" font-size="15"><tspan font-style="italic">E</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="262" y="32" fill="var(--move)" text-anchor="middle" font-size="15"><tspan font-style="italic">E</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="167" y="138" fill="var(--kaki)" text-anchor="middle" font-size="13">layer of charge <tspan font-style="italic">σ</tspan></text><path d="M16 72L167 72" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><circle cx="167" cy="72" r="4" fill="var(--ink)"/><text x="20" y="65" fill="var(--muted)" font-size="12.5">average ½(<tspan font-style="italic">E</tspan><tspan dy="0.28em" font-size="75%">1</tspan><tspan dy="-0.21em"> + </tspan><tspan font-style="italic">E</tspan><tspan dy="0.28em" font-size="75%">2</tspan><tspan dy="-0.21em">)</tspan></text><path d="M224 104L224 40M229 104L219 104M229 40L219 40" fill="none" stroke="var(--muted)" stroke-width="1.1"/><path d="M204 104L230 104" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="234" y="78" fill="var(--muted)"><tspan font-style="italic">σ</tspan>/<tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text></svg>
!cap Give the layer a little thickness. Across it the field rises steadily from \(E_1\) to \(E_2.\)

Neither. No layer is infinitely thin. Give it a little thickness, and the field rises steadily from \(E_1\) on one side to \(E_2\) on the other. The charge in the layer feels every value in between, and on average \(\frac12(E_1+E_2).\) The force per area is \(\sigma\) times this average.

The jump is \(E_2-E_1=\sigma/\epsilon_0,\) so the force per area can also be written \(\frac{\epsilon_0}{2}(E_2^2-E_1^2).\) For a shell, \(E_1=0\) and \(E_2=\sigma/\epsilon_0,\) which gives an outward pressure \(\sigma^2/2\epsilon_0.\) The sign of the charge does not matter. The parts of the shell always push each other apart.

!copy Force per area on a charged layer: \(f=\sigma\cdot\cfrac{E_1+E_2}{2}.\) On a shell: \(\cfrac{\sigma^2}{2\epsilon_0},\) outward

### Worked example: A shell of radius 0.10 m carrying \(1.0\ \mu\text{C}\)
First the density: \(\sigma=Q/4\pi R^2={7.96\times10^{-6}}\ \text{C/m}^2.\) Then the force per area: \(f=\sigma^2/2\epsilon_0=3.6\ \text{N/m}^2,\) outward.

This is tiny next to the pressure of the air, \(10^5\ \text{N/m}^2.\) The shell does not burst.

### 讲解: 用两侧电场的平均值
带电面两侧的电场不一样（相差 \(\sigma/\epsilon_0\text{）}\text{，}\)那么这层电荷自己受到的力该用哪一侧的场？答案是**平均值**。

想象这层电荷其实有一点点厚度。从下表面进入时场是 \(E_1\text{，}\)每穿过一薄层电荷，场就增加一点，到上表面变成 \(E_2\text{。}\)层里各处的电荷感受到的场从 \(E_1\) 均匀变到 \(E_2\text{，}\)平均下来就是 \((E_1+E_2)/2\text{。}\)

直觉检查：一块孤立的无限大带电平面，两侧场是 \(\pm\sigma/(2\epsilon_0)\text{，}\)平均为零，它不会自己推自己，合理。带电球壳上，外面的场向外、里面为零，平均值向外，所以球壳“想要胀开”。肥皂泡带电后会略微变大，就是这个原因。

## Energy stored in the field | Purcell 1.15
[Section 3](#s3) counted the energy pair by pair. There is another way to see where it is stored.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="170" viewBox="0 0 330 170" role="img" aria-label="A charged shell squeezed from radius R to R minus dR. The only new field is in the thin region between the two radii" font-size="14" fill="var(--ink)"><circle cx="100" cy="84" r="66" fill="var(--move)" fill-opacity="0.22" stroke="var(--kaki)" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="100" cy="84" r="52" fill="var(--surface)" stroke="var(--kaki)" stroke-width="3"/><path d="M175 84L162.4 84" stroke="var(--plum)" stroke-width="2"/><path d="M156 84L164 80.6L164 87.4Z" fill="var(--plum)"/><path d="M153 31L144.1 39.9" stroke="var(--plum)" stroke-width="2"/><path d="M139.6 44.4L142.9 36.4L147.6 41.1Z" fill="var(--plum)"/><path d="M100 9L100 21.6" stroke="var(--plum)" stroke-width="2"/><path d="M100 28L96.6 20L103.4 20Z" fill="var(--plum)"/><path d="M47 31L55.9 39.9" stroke="var(--plum)" stroke-width="2"/><path d="M60.4 44.4L52.4 41.1L57.1 36.4Z" fill="var(--plum)"/><path d="M25 84L37.6 84" stroke="var(--plum)" stroke-width="2"/><path d="M44 84L36 87.4L36 80.6Z" fill="var(--plum)"/><path d="M47 137L55.9 128.1" stroke="var(--plum)" stroke-width="2"/><path d="M60.4 123.6L57.1 131.6L52.4 126.9Z" fill="var(--plum)"/><path d="M100 159L100 146.4" stroke="var(--plum)" stroke-width="2"/><path d="M100 140L103.4 148L96.6 148Z" fill="var(--plum)"/><path d="M153 137L144.1 128.1" stroke="var(--plum)" stroke-width="2"/><path d="M139.6 123.6L147.6 126.9L142.9 131.6Z" fill="var(--plum)"/><path d="M100 84L141.6 115.2" stroke="var(--ink)" stroke-width="1.2"/><text x="96" y="122" text-anchor="middle" font-size="12.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan> − <tspan font-style="italic">dR</tspan></text><text x="100" y="70" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">E</tspan> = 0</text><text x="192" y="66" fill="var(--move)" font-size="13">new field in this</text><text x="192" y="83" fill="var(--move)" font-size="13">thin region:</text><text x="192" y="102" fill="var(--move)" font-size="14"><tspan font-style="italic">E</tspan> = <tspan font-style="italic">σ</tspan>/<tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><path d="M188 78L160 82" stroke="var(--move)" stroke-width="1"/><text x="192" y="134" fill="var(--plum)" font-size="13">push inward</text></svg>
!cap Squeezing the shell changes the field in one place only: the thin region it has just left.

Squeeze a charged shell from the radius \(R\) to \(R-dR.\) You work against the pressure \(\sigma^2/2\epsilon_0,\) so this takes \(dW=\cfrac{\sigma^2}{2\epsilon_0}\cdot4\pi R^2\,dR.\)

What has changed? Outside \(R\) the field is the same as before. Inside the smaller shell there is still none. The only difference is the thin region that the shell has just left. It had no field, and now it has \(E=\sigma/\epsilon_0.\) So give the energy to that new field. Written with \(E,\) the work is \(\frac{\epsilon_0}{2}E^2\) times the volume of the region.

The result holds for every static field: wherever there is a field, there is the energy \(\frac{\epsilon_0}{2}E^2\) per unit volume.

!copy \(U=\cfrac{\epsilon_0}{2}\displaystyle\int_{\text{all space}}E^2\,dV\)

### Worked example: The energy of a uniformly charged ball, two ways
**From the field.** Outside: \(\displaystyle\int_R^\infty\frac{\epsilon_0}{2}\Big(\frac{kQ}{r^2}\Big)^24\pi r^2\,dr=\frac{kQ^2}{2R}.\) This alone is the energy of a thin shell. Inside: \(\displaystyle\int_0^R\frac{\epsilon_0}{2}\Big(\frac{kQr}{R^3}\Big)^24\pi r^2\,dr=\frac{kQ^2}{10R}.\) The sum is \(U=\cfrac{3kQ^2}{5R}.\)

**By assembling it.** When the ball has grown to radius \(r\) it holds \(q=Q\,r^3/R^3.\) Adding the next shell, \(dq=3Q\,r^2dr/R^3,\) takes \(kq\,dq/r{:}\) \(\displaystyle U=\int_0^R\frac{3kQ^2}{R^6}\,r^4\,dr=\frac{3kQ^2}{5R}.\) The two agree.

### 讲解: 能量储存在电场里
第 3 节说能量是“把电荷搬到一起做的功”，存在于电荷之间。这里换一个等价的说法：**能量储存在电场里**，每立方米有 \(\frac{\epsilon_0}{2}E^2\text{。}\)两种说法算出来的总能量完全一样，上面的例题就用两种方法各算了一遍。

推导的思路很巧（Purcell 1.15 节）：把球壳往里压一点，外力做的功恰好等于“新出现电场的那一薄层体积”乘 \(\frac{\epsilon_0}{2}E^2\text{，}\)别处的电场都没变。所以能量就该算在电场上。

静电学里两种观点用哪个都行；到了第 10 单元的电磁波，电荷早就不在了，能量随着场在空间里传播，那时只能用场的观点。

算积分时，**积分范围是全空间**，带电体内部的场也要算。均匀球内部贡献 \(\frac{1}{10}\text{，}\)外部贡献 \(\frac12\text{，}\)合起来 \(\frac35\text{。}\)

## Common confusions | why each one is tempting
- **“A shell feels the field just outside it.”** Half of that field is made by the piece itself, and nothing can push itself along. The piece feels the average, \(\sigma/2\epsilon_0.\)
- **“The energy of a charged ball is in the field around it.”** Most of it is. But there is a field inside too, and it holds one sixth of the energy.
- **“Add the energy of the charges and the energy of the field.”** They are the same energy, counted in two ways. Use one of them.
- **“A negative shell is pulled inward.”** The pressure depends on \(\sigma^2.\) Equal charges repel, whatever their sign.

## [copy] In your notebook | drawings first, then the why
### Force on a layer
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="132" viewBox="0 0 330 150" role="img" aria-label="Inside a layer of charge the normal field rises steadily from E1 on one side to E2 on the other; the average is halfway" font-size="13" fill="var(--ink)"><rect x="130" y="14" width="74" height="106" fill="var(--kaki)" fill-opacity="0.22"/><path d="M16 104H130L204 40H316" fill="none" stroke="var(--move)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M16 120L316 120" stroke="var(--ink)" stroke-width="1.4"/><text x="60" y="96" fill="var(--move)" text-anchor="middle" font-size="15"><tspan font-style="italic">E</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="262" y="32" fill="var(--move)" text-anchor="middle" font-size="15"><tspan font-style="italic">E</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="167" y="138" fill="var(--kaki)" text-anchor="middle" font-size="13">layer of charge <tspan font-style="italic">σ</tspan></text><path d="M16 72L167 72" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><circle cx="167" cy="72" r="4" fill="var(--ink)"/><text x="20" y="65" fill="var(--muted)" font-size="12.5">average ½(<tspan font-style="italic">E</tspan><tspan dy="0.28em" font-size="75%">1</tspan><tspan dy="-0.21em"> + </tspan><tspan font-style="italic">E</tspan><tspan dy="0.28em" font-size="75%">2</tspan><tspan dy="-0.21em">)</tspan></text><path d="M224 104L224 40M229 104L219 104M229 40L219 40" fill="none" stroke="var(--muted)" stroke-width="1.1"/><path d="M204 104L230 104" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><text x="234" y="78" fill="var(--muted)"><tspan font-style="italic">σ</tspan>/<tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text></svg>

rule :: \(f=\sigma\cdot\frac12(E_1+E_2)\)
shell :: \(\sigma^2/2\epsilon_0,\) always outward
why :: the field rises from \(E_1\) to \(E_2\) across the layer

### Field energy
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="150" viewBox="0 0 330 170" role="img" aria-label="A charged shell squeezed from radius R to R minus dR. The only new field is in the thin region between the two radii" font-size="14" fill="var(--ink)"><circle cx="100" cy="84" r="66" fill="var(--move)" fill-opacity="0.22" stroke="var(--kaki)" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="100" cy="84" r="52" fill="var(--surface)" stroke="var(--kaki)" stroke-width="3"/><path d="M175 84L162.4 84" stroke="var(--plum)" stroke-width="2"/><path d="M156 84L164 80.6L164 87.4Z" fill="var(--plum)"/><path d="M153 31L144.1 39.9" stroke="var(--plum)" stroke-width="2"/><path d="M139.6 44.4L142.9 36.4L147.6 41.1Z" fill="var(--plum)"/><path d="M100 9L100 21.6" stroke="var(--plum)" stroke-width="2"/><path d="M100 28L96.6 20L103.4 20Z" fill="var(--plum)"/><path d="M47 31L55.9 39.9" stroke="var(--plum)" stroke-width="2"/><path d="M60.4 44.4L52.4 41.1L57.1 36.4Z" fill="var(--plum)"/><path d="M25 84L37.6 84" stroke="var(--plum)" stroke-width="2"/><path d="M44 84L36 87.4L36 80.6Z" fill="var(--plum)"/><path d="M47 137L55.9 128.1" stroke="var(--plum)" stroke-width="2"/><path d="M60.4 123.6L57.1 131.6L52.4 126.9Z" fill="var(--plum)"/><path d="M100 159L100 146.4" stroke="var(--plum)" stroke-width="2"/><path d="M100 140L103.4 148L96.6 148Z" fill="var(--plum)"/><path d="M153 137L144.1 128.1" stroke="var(--plum)" stroke-width="2"/><path d="M139.6 123.6L147.6 126.9L142.9 131.6Z" fill="var(--plum)"/><path d="M100 84L141.6 115.2" stroke="var(--ink)" stroke-width="1.2"/><text x="96" y="122" text-anchor="middle" font-size="12.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan> − <tspan font-style="italic">dR</tspan></text><text x="100" y="70" fill="var(--muted)" text-anchor="middle"><tspan font-style="italic">E</tspan> = 0</text><text x="192" y="66" fill="var(--move)" font-size="13">new field in this</text><text x="192" y="83" fill="var(--move)" font-size="13">thin region:</text><text x="192" y="102" fill="var(--move)" font-size="14"><tspan font-style="italic">E</tspan> = <tspan font-style="italic">σ</tspan>/<tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><path d="M188 78L160 82" stroke="var(--move)" stroke-width="1"/><text x="192" y="134" fill="var(--plum)" font-size="13">push inward</text></svg>

rule :: \(U=\cfrac{\epsilon_0}{2}\displaystyle\int E^2\,dV\) over all space
shell :: \(kQ^2/2R\)
ball :: \(3kQ^2/5R\) (outside \(\frac12,\) inside \(\frac1{10})\)
why :: work done = energy of the new field

## [practice] Check yourself | try first, then open the answer

? A thin spherical shell of radius 10 cm is charged until the field at its surface is \({3.0\times10^{6}}\) N/C, about the most that air can stand. (a) Find its charge and its energy. (b) What fraction of the energy lies between \(r=R\) and \(r=2R?\) | the energy of a shell, with numbers
: (a) From \(E=kQ/R^2{:}\) \[\begin{aligned}Q&= \frac{ER^2}{k}\\ &= \frac{({3.0\times10^{6}})(0.10)^2}{8.99\times10^9}\\ &= 3.3\ \mu\text{C}\end{aligned}\] and \(U=kQ^2/2R=\) **0.50 J**.

(b) Outside a radius \(r\) the energy is \(\displaystyle\int_r^\infty\frac{\epsilon_0}{2}E^2\,4\pi r^2dr=\frac{kQ^2}{2r}.\) Beyond \(2R\) that is half of the total, so the other **half** lies between \(R\) and \(2R.\)

**思路** 能量密度按 \(1/r^4\) 衰减，球壳体积按 \(r^2\) 增大，所以外面的能量按 \(1/r\) 减少。一半的能量都挤在表面附近一个半径的厚度里。

? A thin spherical shell of radius \(R\) carries charge \(Q.\) How much work does it take to shrink it to radius \(R/2?\) Explain the answer in terms of field energy. | squeezing a shell, all the way
: A shell of radius \(R\) has the energy \(kQ^2/2R.\) With half the radius it has twice as much. The difference is your work: \(W=\cfrac{kQ^2}{2R}.\)

In terms of the field: outside \(R\) nothing changes. Between \(R/2\) and \(R\) there was no field, and now there is \(E=kQ/r^2.\) A shell of thickness \(dr\) there holds the energy \(\frac{\epsilon_0}{2}E^2\cdot4\pi r^2\,dr=\cfrac{kQ^2}{2r^2}\,dr.\) Together this is \[\begin{aligned}&\int_{R/2}^{R}\frac{kQ^2}{2r^2}\,dr\\ &\quad=\frac{kQ^2}{2}\Big(\frac2R-\frac1R\Big)=\frac{kQ^2}{2R}\end{aligned}\] So your work is exactly the energy of the new field.

**思路** 这道题把前面的推导从“压一小步”推广到“压一大段”。外力做的功全部变成了新出现区域里的电场能量。

? A thin spherical shell of radius \(R\) carries total charge \(Q.\) With what force does one hemisphere push on the other? | the pressure on a shell · harder
: The charges of the northern hemisphere push on each other in pairs that cancel (Newton's third law). So the net force on it comes from the southern hemisphere alone.

Every patch feels the outward pressure \(f=\sigma^2/2\epsilon_0,\) and by symmetry only the \(z\) components add up. Slice into bands, \(dA=2\pi R^2\sin\theta\,d\theta,\) and use \(\displaystyle\int_0^{\pi/2}\!\!\sin\theta\cos\theta\,d\theta=\frac12{:}\) \[\begin{aligned}F&= \int f\cos\theta\,dA\\ &= 2\pi R^2f\cdot\frac12\\ &= f\,\pi R^2\end{aligned}\]

With \(\sigma=Q/4\pi R^2{:}\) \[\begin{aligned}F&= \frac{Q^2}{16\pi^2R^4}\cdot\frac{1}{2\epsilon_0}\cdot\pi R^2\\ &= \frac{Q^2}{32\pi\epsilon_0R^2}\\ &= \frac{kQ^2}{8R^2}\end{aligned}\]

The halves push each other apart, whatever the sign of the charge.

**思路** 两个关键点：(1) 一个半球受的合力只可能来自另一半，因为自己内部的力成对抵消；(2) 均匀压强作用在曲面上，沿某方向的合力等于压强乘这个曲面在垂直方向上的**投影面积**，这里是圆盘 \(\pi R^2\text{。}\)第二点在流体力学里也常用。
