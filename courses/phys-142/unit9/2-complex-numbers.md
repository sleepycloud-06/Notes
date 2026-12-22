# Complex numbers: arrows that turn | Purcell 8.3 and Appendix K · the tool for this unit

## A number with two parts | Purcell, Appendix K
Ordinary numbers lie on a line. Plus points right, and minus points left. So multiplying by \(-1\) turns an arrow around, by 180°. Now invent a number \(i\) that turns an arrow by only 90°. Two turns of 90° make 180°, so \(i\cdot i=-1.\)

With this number the line becomes a plane. \(z=a+bi\) is the arrow that goes \(a\) to the right and \(b\) up. It has a length and an angle.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="196" viewBox="0 0 330 196" role="img" aria-label="The complex plane. The number z equals 3 plus 4 i is an arrow 3 to the right and 4 up. Multiplied by i it is turned by 90 degrees" font-size="14" fill="var(--ink)"><path d="M18 160L309.6 160" stroke="var(--ink)" stroke-width="1.4"/><path d="M316 160L308 163.4L308 156.6Z" fill="var(--ink)"/><path d="M150 190L150 16.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M150 10L153.4 18L146.6 18Z" fill="var(--ink)"/><text x="312" y="178" text-anchor="end" font-size="13">real</text><text x="159" y="18" font-size="13">imaginary</text><path d="M30 157L30 163" stroke="var(--ink)" stroke-width="1"/><path d="M60 157L60 163" stroke="var(--ink)" stroke-width="1"/><path d="M90 157L90 163" stroke="var(--ink)" stroke-width="1"/><path d="M120 157L120 163" stroke="var(--ink)" stroke-width="1"/><path d="M180 157L180 163" stroke="var(--ink)" stroke-width="1"/><path d="M210 157L210 163" stroke="var(--ink)" stroke-width="1"/><path d="M240 157L240 163" stroke="var(--ink)" stroke-width="1"/><path d="M270 157L270 163" stroke="var(--ink)" stroke-width="1"/><path d="M300 157L300 163" stroke="var(--ink)" stroke-width="1"/><path d="M147 130L153 130" stroke="var(--ink)" stroke-width="1"/><path d="M147 100L153 100" stroke="var(--ink)" stroke-width="1"/><path d="M147 70L153 70" stroke="var(--ink)" stroke-width="1"/><path d="M147 40L153 40" stroke="var(--ink)" stroke-width="1"/><path d="M240 160L240 40L150 40" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/><path d="M150 160L234.2 47.7" stroke="var(--move2)" stroke-width="3"/><path d="M240 40L236.8 52.6L228.8 46.6Z" fill="var(--move2)"/><path d="M150 160L37.7 75.8" stroke="var(--plum)" stroke-width="3"/><path d="M30 70L42.6 73.2L36.6 81.2Z" fill="var(--plum)"/><text x="248" y="42" fill="var(--move2)" font-size="15"><tspan font-style="italic">z</tspan> = 3 + 4<tspan font-style="italic">i</tspan></text><text x="8" y="60" fill="var(--plum)" font-size="14.5"><tspan font-style="italic">iz</tspan> = −4 + 3<tspan font-style="italic">i</tspan></text><path d="M180 160A30 30 0 0 0 168 136" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="186" y="148" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">φ</tspan></text><path d="M177.6 123.2A46 46 0 0 0 113.2 132.4" fill="none" stroke="var(--plum)" stroke-width="1.3" stroke-dasharray="3 3"/><text x="136" y="108" fill="var(--plum)" text-anchor="end" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">90°</text><text x="240" y="178" text-anchor="middle" font-size="13">3</text><text x="142" y="45" text-anchor="end" font-size="13">4</text><text x="205" y="106" fill="var(--move2)" font-size="13.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">|<tspan font-style="italic">z</tspan>| = 5</text></svg>

!copy Length \(|z|=\sqrt{a^2+b^2},\) angle \(\tan\varphi=\cfrac ba\)

You add complex numbers part by part, like vectors. For products there is a beautiful rule: **multiply the lengths and add the angles.** To divide, divide the lengths and subtract the angles.

### Worked example: Try the rule
\(z=3+4i\) has the length 5 and the angle \(53^\circ.\) Multiply it by \(2i{:}\) \((3+4i)\cdot2i=6i+8i^2=-8+6i.\) This has the length 10 and the angle \(143^\circ.\) So it became twice as long and turned by 90°.

Now divide. Multiply the top and the bottom by \(3-4i{:}\) \[\begin{aligned}\frac{1}{3+4i}&= \frac{3-4i}{(3+4i)(3-4i)}\\ &= \frac{3-4i}{25}\\ &= 0.12-0.16i\end{aligned}\] Its length is \(\frac15\) and its angle \(-53^\circ,\) as the rule says.

### 讲解: 复数就是平面上的箭头
乘以 \(-1\) 是转 180°，那么乘以 \(i\) 就定义为转 90°。转两次等于转 180°，所以 \(i^2=-1\text{。}\)这样理解，\(i\) 一点也不“虚”。

每个复数是一个箭头，有长度和角度。相加：像向量一样。相乘：**长度相乘，角度相加**。相除：长度相除，角度相减。

分母里有 \(i\) 时，上下同乘共轭复数，把分母变成实数。

## An arrow that turns | Purcell 8.3 and Appendix K
Which arrow has the length 1 and the angle \(\theta?\) It goes \(\cos\theta\) to the right and \(\sin\theta\) up. There is a short name for it:

!copy \(e^{i\theta}=\cos\theta+i\sin\theta\)

Why an exponential? Because it behaves like one. Take the derivative of \(\cos\theta+i\sin\theta.\) You get \(-\sin\theta+i\cos\theta,\) which is \(i\) times the function itself. And a function whose derivative is \(i\) times itself is \(e^{i\theta}.\) It also fits the rule for products: \(e^{i\alpha}e^{i\beta}=e^{i(\alpha+\beta)}\) adds the angles.

Now let the angle grow with time. \(e^{i\omega t}\) is an arrow that turns counterclockwise, by \(\omega\) radians per second. Its shadow on the horizontal axis, the real part, is \(\cos\omega t.\)

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="200" viewBox="0 0 344 200" role="img" aria-label="An arrow of length 1 turns counterclockwise. Its shadow on the horizontal axis swings like a cosine" font-size="14" fill="var(--ink)"><circle cx="84" cy="84" r="62" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M8 84L160.4 84" stroke="var(--ink)" stroke-width="1.2"/><path d="M166 84L159 86.9L159 81.1Z" fill="var(--ink)"/><path d="M84 156L84 10" stroke="var(--ink)" stroke-width="1.2"/><path d="M123.9 36.5L123.9 84" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M84 84L123.9 84" stroke="var(--move)" stroke-width="5"/><path d="M84 84L117.7 43.9" stroke="var(--move2)" stroke-width="3"/><path d="M123.9 36.5L120 48.9L112.3 42.5Z" fill="var(--move2)"/><path d="M108 84A24 24 0 0 0 99.4 65.6" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="112" y="75" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">ωt</tspan></text><path d="M117.3 21.3A71 71 0 0 0 76.6 13.4" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M73.6 13.4L83 10.7L82.1 18.2Z" fill="var(--ink)"/><text x="91" y="104" fill="var(--move)" font-size="14">cos <tspan font-style="italic">ωt</tspan></text><path d="M186 84L329.6 84" stroke="var(--ink)" stroke-width="1.4"/><path d="M336 84L328 87.4L328 80.6Z" fill="var(--ink)"/><path d="M186 156L186 10" stroke="var(--ink)" stroke-width="1.4"/><path d="M186 22L187.7 22.3L189.5 23.4L191.2 25L194.7 30.3L198.1 37.9L201.6 47.6L205.1 58.8L217.2 103.2L220.7 115L224.1 125.5L227.6 134.2L231.1 140.6L232.8 143L234.5 144.6L236.3 145.7L238 146L239.7 145.7L241.5 144.6L243.2 143L246.7 137.7L250.1 130.1L253.6 120.4L257.1 109.2L269.2 64.8L274.4 47.6L277.9 37.9L281.3 30.3L284.8 25L286.5 23.4L288.3 22.3L290 22L291.7 22.3L293.5 23.4L295.2 25L296.9 27.4L300.4 33.8L303.9 42.5L307.3 53L319.5 96.9" fill="none" stroke="var(--move)" stroke-width="2.8"/><circle cx="200.4" cy="44.1" r="4.5" fill="var(--move)"/><path d="M200.4 84L200.4 44.1" stroke="var(--move)" stroke-width="1.4" stroke-dasharray="3 3"/><text x="334" y="102" text-anchor="middle" font-size="14"><tspan font-style="italic">t</tspan></text><text x="84" y="186" fill="var(--move2)" text-anchor="middle" font-size="13.5">the arrow turns</text><text x="258" y="186" fill="var(--move)" text-anchor="middle" font-size="13.5">its shadow swings</text></svg>

So every alternating voltage is the shadow of a turning arrow. For \(V_0\cos(\omega t+\varphi)\) the arrow starts with the length \(V_0\) and the angle \(\varphi.\) Call this starting arrow \(\tilde V=V_0e^{i\varphi}.\) In one circuit all arrows turn together. So we leave out the turning and only draw the starting arrows.

!copy \(V_0\cos(\omega t+\varphi)\) has the arrow \(\tilde V=V_0\,e^{i\varphi}\)

### 讲解: 会转的箭头，影子就是余弦
\(e^{i\theta}\) 只是“长度为 1、角度为 \(\theta\) 的箭头”的简写。之所以写成指数，是因为它求导等于乘以 \(i\text{，}\)相乘时角度相加，和指数函数的性质一样。

\(e^{i\omega t}\) 是匀速转动的箭头，它在横轴上的影子就是 \(\cos\omega t\text{。}\)每个交流电压都可以看成这样一个影子。

同一个电路里所有箭头以相同的速度一起转，相对位置不变，所以只画 \(t=0\) 时的箭头就够了。长度是振幅，角度是相位。

## Two things become easy | Purcell 8.3 and 8.4
Why all this trouble? Because the two things that are hard with sines and cosines are easy with arrows.

- **Adding.** The sum of two shadows is the shadow of the sum. So add the arrows, tip to tail.
- **Derivatives.** \(\cfrac{d}{dt}e^{i\omega t}=i\omega\,e^{i\omega t}.\) A derivative makes the arrow \(\omega\) times as long and turns it forward by 90°. An integral does the opposite: divide by \(i\omega.\)

So a differential equation turns into ordinary algebra. This is the trick of the whole unit.

One warning. Adding, derivatives and multiplying by fixed numbers are allowed. But never multiply two turning arrows with each other, for example for the power \(VI.\) The shadow of a product is not the product of the shadows.

### Worked example: Adding two voltages
<svg xmlns="http://www.w3.org/2000/svg" width="250" height="176" viewBox="0 0 250 176" role="img" aria-label="The arrows of two voltages, 3 to the right and 4 down, and their sum with the length 5" font-size="14" fill="var(--ink)"><path d="M12 30L232.4 30" stroke="var(--muted)" stroke-width="1.1"/><path d="M238 30L231 32.9L231 27.1Z" fill="var(--muted)"/><path d="M60 8L60 168" stroke="var(--muted)" stroke-width="1.1"/><path d="M60 30L144.2 30" stroke="var(--move)" stroke-width="3"/><path d="M153 30L142 34.6L142 25.4Z" fill="var(--move)"/><path d="M60 30L60 145.2" stroke="var(--move)" stroke-width="3"/><path d="M60 154L55.4 143L64.6 143Z" fill="var(--move)"/><path d="M153 30L153 154L60 154" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/><path d="M60 30L147.2 146.3" stroke="var(--move2)" stroke-width="3.2"/><path d="M153 154L141.8 147.4L149.8 141.4Z" fill="var(--move2)"/><text x="106.5" y="21" fill="var(--move)" text-anchor="middle" font-size="15">3</text><text x="50" y="97" fill="var(--move)" text-anchor="end" font-size="15">4</text><text x="161" y="156" fill="var(--move2)" font-size="15">sum: 5</text><path d="M75.6 50.8A26 26 0 0 0 86 30" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="91" y="50" font-size="13.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">−53°</text></svg>



What is \(3\cos\omega t+4\sin\omega t?\) A sine is a cosine that comes 90° later, so its arrow points down: \(-4i.\) The sum is \(3-4i,\) with the length 5 and the angle \(-53^\circ.\)

So the result is \(5\cos(\omega t-53^\circ).\) The amplitudes 3 and 4 add up to 5, and not to 7, because the peaks do not come at the same time.

### 讲解: 微分方程变成普通代数
相加：影子的和等于和的影子，所以箭头首尾相接就行。求导：乘以 \(i\omega\text{，}\)也就是长度乘以 \(\omega\text{、}\)再往前转 90°。

于是微分方程里的每一项都变成箭头乘以一个数，解方程只剩下加减乘除。

唯一不能做的是把两个转动的箭头相乘（比如算功率）。算功率时要回到真正的电压和电流，见第 7 节。

## Common confusions | why each one is tempting
- **“Imaginary numbers do not exist, so the result cannot be real.”** They are a tool, like the arrows on a map. At the end you take the shadow, and this is a real voltage.
- **“The length of \(3+4i\) is 7.”** The two parts are perpendicular. The length is \(\sqrt{9+16}=5.\)
- **“\(1/i\) is \(i.\)”** \(1/i=-i.\) Dividing by \(i\) turns back by 90°.
- **“Two voltages of 3 V and 4 V in series always make 7 V.”** Only if they swing together. In general, add the arrows.

## [copy] In your notebook | drawings first, then the why
### Complex numbers
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="172" viewBox="0 0 330 196" role="img" aria-label="The complex plane. The number z equals 3 plus 4 i is an arrow 3 to the right and 4 up. Multiplied by i it is turned by 90 degrees" font-size="14" fill="var(--ink)"><path d="M18 160L309.6 160" stroke="var(--ink)" stroke-width="1.4"/><path d="M316 160L308 163.4L308 156.6Z" fill="var(--ink)"/><path d="M150 190L150 16.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M150 10L153.4 18L146.6 18Z" fill="var(--ink)"/><text x="312" y="178" text-anchor="end" font-size="13">real</text><text x="159" y="18" font-size="13">imaginary</text><path d="M30 157L30 163" stroke="var(--ink)" stroke-width="1"/><path d="M60 157L60 163" stroke="var(--ink)" stroke-width="1"/><path d="M90 157L90 163" stroke="var(--ink)" stroke-width="1"/><path d="M120 157L120 163" stroke="var(--ink)" stroke-width="1"/><path d="M180 157L180 163" stroke="var(--ink)" stroke-width="1"/><path d="M210 157L210 163" stroke="var(--ink)" stroke-width="1"/><path d="M240 157L240 163" stroke="var(--ink)" stroke-width="1"/><path d="M270 157L270 163" stroke="var(--ink)" stroke-width="1"/><path d="M300 157L300 163" stroke="var(--ink)" stroke-width="1"/><path d="M147 130L153 130" stroke="var(--ink)" stroke-width="1"/><path d="M147 100L153 100" stroke="var(--ink)" stroke-width="1"/><path d="M147 70L153 70" stroke="var(--ink)" stroke-width="1"/><path d="M147 40L153 40" stroke="var(--ink)" stroke-width="1"/><path d="M240 160L240 40L150 40" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/><path d="M150 160L234.2 47.7" stroke="var(--move2)" stroke-width="3"/><path d="M240 40L236.8 52.6L228.8 46.6Z" fill="var(--move2)"/><path d="M150 160L37.7 75.8" stroke="var(--plum)" stroke-width="3"/><path d="M30 70L42.6 73.2L36.6 81.2Z" fill="var(--plum)"/><text x="248" y="42" fill="var(--move2)" font-size="15"><tspan font-style="italic">z</tspan> = 3 + 4<tspan font-style="italic">i</tspan></text><text x="8" y="60" fill="var(--plum)" font-size="14.5"><tspan font-style="italic">iz</tspan> = −4 + 3<tspan font-style="italic">i</tspan></text><path d="M180 160A30 30 0 0 0 168 136" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="186" y="148" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">φ</tspan></text><path d="M177.6 123.2A46 46 0 0 0 113.2 132.4" fill="none" stroke="var(--plum)" stroke-width="1.3" stroke-dasharray="3 3"/><text x="136" y="108" fill="var(--plum)" text-anchor="end" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">90°</text><text x="240" y="178" text-anchor="middle" font-size="13">3</text><text x="142" y="45" text-anchor="end" font-size="13">4</text><text x="205" y="106" fill="var(--move2)" font-size="13.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">|<tspan font-style="italic">z</tspan>| = 5</text></svg>

length :: \(|z|=\sqrt{a^2+b^2}\)
angle :: \(\tan\varphi=b/a\)
product :: lengths multiply, angles add
quarter turn :: multiply by \(i\)

### Turning arrows
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="176" viewBox="0 0 344 200" role="img" aria-label="An arrow of length 1 turns counterclockwise. Its shadow on the horizontal axis swings like a cosine" font-size="14" fill="var(--ink)"><circle cx="84" cy="84" r="62" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M8 84L160.4 84" stroke="var(--ink)" stroke-width="1.2"/><path d="M166 84L159 86.9L159 81.1Z" fill="var(--ink)"/><path d="M84 156L84 10" stroke="var(--ink)" stroke-width="1.2"/><path d="M123.9 36.5L123.9 84" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M84 84L123.9 84" stroke="var(--move)" stroke-width="5"/><path d="M84 84L117.7 43.9" stroke="var(--move2)" stroke-width="3"/><path d="M123.9 36.5L120 48.9L112.3 42.5Z" fill="var(--move2)"/><path d="M108 84A24 24 0 0 0 99.4 65.6" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="112" y="75" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">ωt</tspan></text><path d="M117.3 21.3A71 71 0 0 0 76.6 13.4" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M73.6 13.4L83 10.7L82.1 18.2Z" fill="var(--ink)"/><text x="91" y="104" fill="var(--move)" font-size="14">cos <tspan font-style="italic">ωt</tspan></text><path d="M186 84L329.6 84" stroke="var(--ink)" stroke-width="1.4"/><path d="M336 84L328 87.4L328 80.6Z" fill="var(--ink)"/><path d="M186 156L186 10" stroke="var(--ink)" stroke-width="1.4"/><path d="M186 22L187.7 22.3L189.5 23.4L191.2 25L194.7 30.3L198.1 37.9L201.6 47.6L205.1 58.8L217.2 103.2L220.7 115L224.1 125.5L227.6 134.2L231.1 140.6L232.8 143L234.5 144.6L236.3 145.7L238 146L239.7 145.7L241.5 144.6L243.2 143L246.7 137.7L250.1 130.1L253.6 120.4L257.1 109.2L269.2 64.8L274.4 47.6L277.9 37.9L281.3 30.3L284.8 25L286.5 23.4L288.3 22.3L290 22L291.7 22.3L293.5 23.4L295.2 25L296.9 27.4L300.4 33.8L303.9 42.5L307.3 53L319.5 96.9" fill="none" stroke="var(--move)" stroke-width="2.8"/><circle cx="200.4" cy="44.1" r="4.5" fill="var(--move)"/><path d="M200.4 84L200.4 44.1" stroke="var(--move)" stroke-width="1.4" stroke-dasharray="3 3"/><text x="334" y="102" text-anchor="middle" font-size="14"><tspan font-style="italic">t</tspan></text><text x="84" y="186" fill="var(--move2)" text-anchor="middle" font-size="13.5">the arrow turns</text><text x="258" y="186" fill="var(--move)" text-anchor="middle" font-size="13.5">its shadow swings</text></svg>

Euler :: \(e^{i\theta}=\cos\theta+i\sin\theta\)
voltage :: \(V_0\cos(\omega t+\varphi)\) has the arrow \(V_0e^{i\varphi}\)
derivative :: multiply by \(i\omega\)
not allowed :: a product of two turning arrows

## [practice] Check yourself | try first, then open the answer

? Find the length and the angle of (a) \(1+i,\) (b) \(-2i,\) (c) \(-3.\) (d) Write \(2e^{i\pi/3}\) in the form \(a+bi.\) | reading arrows
: (a) \(\sqrt2\) and \(45^\circ.\)

(b) 2 and \(-90^\circ.\) The arrow points down.

(c) 3 and \(180^\circ.\) A length is never negative.

(d) \(2\cos60^\circ+2i\sin60^\circ=1+1.73i.\)

**思路** 先在平面上画出箭头，长度和角度一看便知。

? Calculate \(\cfrac{10}{3-4i}\) in two ways: (a) with lengths and angles, (b) by multiplying the top and the bottom by \(3+4i.\) | dividing
: (a) \(3-4i\) has the length 5 and the angle \(-53^\circ.\) So the result has the length 2 and the angle \(+53^\circ.\) This is \(2(0.60+0.80i)=1.2+1.6i.\)

(b) \(\cfrac{10(3+4i)}{25}=1.2+1.6i.\)

**思路** 除法时角度变号：分母指向下方，结果就指向上方。后面算电流时天天要用。

? Use \(e^{i(\alpha+\beta)}=e^{i\alpha}e^{i\beta}\) to find the formulas for \(\cos(\alpha+\beta)\) and \(\sin(\alpha+\beta).\) | two formulas for free
: Write out the right side: \((\cos\alpha+i\sin\alpha)(\cos\beta+i\sin\beta).\) The product of the two terms with \(i\) is \(-\sin\alpha\sin\beta.\)

**Real part:** \(\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta.\)

**Imaginary part:** \(\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta.\)

**思路** 以后忘了和角公式，随时可以这样推出来。

? A power plant sends out three voltages, \(V_0\cos\omega t,\) \(V_0\cos(\omega t-120^\circ)\) and \(V_0\cos(\omega t+120^\circ),\) on three wires. (a) Show that their sum is always zero. (b) How large is the amplitude of the voltage *between* two of the wires? | Purcell 8.7, three-phase power · harder
:
<svg xmlns="http://www.w3.org/2000/svg" width="330" height="160" viewBox="0 0 330 160" role="img" aria-label="Left: three arrows of equal length, 120 degrees apart. Right: the three voltages against time. At every moment their sum is zero" font-size="14" fill="var(--ink)"><path d="M66 78L109.2 78" stroke="var(--kaki)" stroke-width="3"/><path d="M118 78L107 82.6L107 73.4Z" fill="var(--kaki)"/><path d="M66 78L44.4 115.4" stroke="var(--move)" stroke-width="3"/><path d="M40 123L41.5 111.2L49.5 115.8Z" fill="var(--move)"/><path d="M66 78L44.4 40.6" style="stroke:var(--arrow)" stroke-width="3"/><path d="M40 33L49.5 40.2L41.5 44.8Z" fill="var(--arrow)"/><path d="M84 78A18 18 0 0 0 57 62.4" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="82" y="58" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">120°</text><path d="M152 78L317.6 78" stroke="var(--ink)" stroke-width="1.4"/><path d="M324 78L316 81.4L316 74.6Z" fill="var(--ink)"/><path d="M152 14L152 142" stroke="var(--ink)" stroke-width="1.4"/><path d="M152 26L153.7 26.3L155.5 27.1L157.2 28.5L160.7 33L164.1 39.4L167.6 47.4L171.1 56.8L183.2 94.1L188.4 108.6L191.9 116.6L195.3 123L198.8 127.5L200.5 128.9L202.3 129.7L204 130L205.7 129.7L207.5 128.9L210.9 125.5L214.4 120.1L217.9 112.8L221.3 104L236.9 56.8L242.1 43.2L245.6 35.9L249.1 30.5L252.5 27.1L254.3 26.3L256 26L257.7 26.3L259.5 27.1L262.9 30.5L266.4 35.9L269.9 43.2L275.1 56.8L290.7 104L294.1 112.8L297.6 120.1L301.1 125.5L302.8 127.5L304.5 128.9L306.3 129.7L308 130L309.7 129.7L311.5 128.9L313.2 127.5" fill="none" stroke="var(--kaki)" stroke-width="2.4"/><path d="M152 104L167.6 56.8L172.8 43.2L176.3 35.9L179.7 30.5L183.2 27.1L184.9 26.3L186.7 26L188.4 26.3L190.1 27.1L191.9 28.5L195.3 33L198.8 39.4L202.3 47.4L205.7 56.8L217.9 94.1L224.8 112.8L228.3 120.1L231.7 125.5L235.2 128.9L236.9 129.7L238.7 130L240.4 129.7L242.1 128.9L243.9 127.5L247.3 123L250.8 116.6L254.3 108.6L257.7 99.2L269.9 61.9L275.1 47.4L280.3 35.9L283.7 30.5L285.5 28.5L287.2 27.1L288.9 26.3L290.7 26L292.4 26.3L294.1 27.1L297.6 30.5L301.1 35.9L304.5 43.2L308 52L313.2 67.2" fill="none" stroke="var(--move)" stroke-width="2.4"/><path d="M152 104L155.5 112.8L158.9 120.1L162.4 125.5L164.1 127.5L165.9 128.9L167.6 129.7L169.3 130L171.1 129.7L172.8 128.9L174.5 127.5L176.3 125.5L179.7 120.1L184.9 108.6L190.1 94.1L202.3 56.8L205.7 47.4L209.2 39.4L212.7 33L216.1 28.5L217.9 27.1L219.6 26.3L221.3 26L223.1 26.3L224.8 27.1L228.3 30.5L231.7 35.9L235.2 43.2L242.1 61.9L254.3 99.2L257.7 108.6L261.2 116.6L264.7 123L268.1 127.5L269.9 128.9L271.6 129.7L273.3 130L275.1 129.7L276.8 128.9L280.3 125.5L283.7 120.1L287.2 112.8L294.1 94.1L306.3 56.8L309.7 47.4L313.2 39.4" fill="none" style="stroke:var(--arrow)" stroke-width="2.4"/><text x="320" y="96" text-anchor="middle" font-size="14"><tspan font-style="italic">t</tspan></text></svg>

(a) The three arrows have the same length and stand 120° apart. Put tip to tail, they make a triangle that closes.

(b) This is the difference of two arrows. \(1\) minus \(e^{-i120^\circ}=-\frac12-0.87i\) is \(1.5+0.87i,\) with the length \(\sqrt{2.25+0.75}=\sqrt3.\) So the amplitude is \(1.73\,V_0.\) From wires with 120 V you get 208 V in this way.

**思路** 两个箭头相减，夹角 120° 的等腰三角形的底边是腰的 \(\sqrt3\) 倍。美国实验室里的 208 V 插座就是这样来的。
