# Damping | Purcell 8.1 · how a swing dies away

## Resistance takes the energy | Purcell 8.1
Every real circuit has a resistance. In each cycle it turns a little of the energy into heat, and the swing dies away. How fast?

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="170" viewBox="0 0 344 170" role="img" aria-label="Left: a capacitor, a coil and a resistor in one loop. Right: the charge swings back and forth, and the swings get smaller between two dashed exponential curves" font-size="14" fill="var(--ink)"><path d="M26 28L26 77" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M26 85L26 134" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M39 77L13 77" fill="none" stroke="var(--kaki)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M39 85L13 85" fill="none" style="stroke:var(--arrow)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><text x="46" y="85.8" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">C</tspan></text><path d="M26 28L48 28A5.2 6 0 0 1 58.5 28A5.2 6 0 0 1 69 28A5.2 6 0 0 1 79.5 28A5.2 6 0 0 1 90 28L112 28" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="69" y="13" text-anchor="middle" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">L</tspan></text><path d="M112 28L112 64L118 66.8L106 72.5L118 78.2L106 83.8L118 89.5L106 95.2L112 98L112 134" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="98" y="85.8" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><path d="M112 134L26 134" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M156 84L329.6 84" stroke="var(--ink)" stroke-width="1.4"/><path d="M336 84L328 87.4L328 80.6Z" fill="var(--ink)"/><path d="M156 8L156 160" stroke="var(--ink)" stroke-width="1.4"/><path d="M156 14L156.5 14.9L157.5 18.8L159.5 33.8L165.5 104.9L167.5 124.1L169.5 135.7L170.5 138.3L171 138.7L171.5 138.5L172 137.8L173 134.8L175 123.1L181 67.8L183 52.8L185 43.7L186 41.7L186.5 41.4L187.5 42.1L188.5 44.5L190.5 53.6L196.5 96.7L198.5 108.3L200.5 115.4L201.5 116.9L202 117.2L203 116.6L204 114.8L206 107.7L212 74.1L214 65.1L216 59.6L217.5 58.2L218.5 58.6L219.5 60L221.5 65.5L227.5 91.7L229.5 98.7L231.5 103L233 104.1L234 103.8L235 102.7L237 98.4L243 78L245 72.5L247 69.2L248.5 68.3L250 68.9L252 71.8L259.5 91L261.5 94.5L263.5 96.1L265 96L267 94.2L269 90.9L275 78.6L277 75.8L279 74.6L281 74.9L283 76.6L290.5 88.2L292.5 90.4L294 91.2L296 91.3L298 90.2L300 88.2L306 80.7L308 79.1L310 78.3L312 78.5L314 79.5L321.5 86.6" fill="none" stroke="var(--kaki)" stroke-width="2.6"/><path d="M156 14L168 26.3L176 33.3L184 39.4L192 44.8L200 49.6L208 53.7L220 59.1L228 62.1L240 65.9L252 69.1L264 71.7L288 75.7L304 77.6L320 79" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="5 4"/><path d="M156 154L168 141.7L176 134.7L184 128.6L192 123.2L200 118.4L208 114.3L220 108.9L228 105.9L240 102.1L252 98.9L264 96.3L288 92.3L304 90.4L320 89" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="5 4"/><text x="164" y="16" fill="var(--kaki)" font-size="16"><tspan font-style="italic">q</tspan></text><text x="334" y="102" text-anchor="middle" font-size="14"><tspan font-style="italic">t</tspan></text><text x="222" y="34" fill="var(--muted)" font-size="15"><tspan font-style="italic">e</tspan><tspan dy="-0.44em" font-size="75%"> −αt</tspan></text></svg>

Now the loop rule has three parts. With \(I=dq/dt\) it says \(L\,\cfrac{dI}{dt}+RI+\cfrac qC=0.\) Try \(q=e^{st}\) with an unknown number \(s.\) Every derivative gives a factor \(s,\) and the exponential cancels:

1. **The equation becomes** \(Ls^2+Rs+\cfrac1C=0.\)
2. **Its solutions are** \(s=-\cfrac{R}{2L}\pm\sqrt{\cfrac{R^2}{4L^2}-\cfrac1{LC}}.\)
3. **For a small \(R\) the root is imaginary.** So \(s=-\alpha\pm i\omega\) with \(\alpha=\cfrac{R}{2L}\) and \(\omega=\sqrt{\omega_0^2-\alpha^2}.\)
4. **Read it as an arrow:** \(e^{st}=e^{-\alpha t}\,e^{i\omega t}.\) It turns with \(\omega\) and gets shorter at the same time. The charge is its shadow.

!copy \(q=q_0\,e^{-\alpha t}\cos(\omega t+\varphi)\) with \(\alpha=\cfrac{R}{2L}\)

The frequency is a little lower than \(\omega_0.\) As long as the damping is small, you can forget the difference.

### 讲解: 一边转，一边变短
试探解 \(e^{st}\) 把微分方程变成关于 \(s\) 的二次方程。电阻小的时候，根号里是负数，\(s\) 是复数：虚部 \(\omega\) 让箭头转动，实部 \(-\alpha\) 让箭头变短。

影子就是振幅按 \(e^{-\alpha t}\) 减小的余弦。\(\alpha=R/2L\text{，}\)电阻越大衰减越快，电感越大（惯性越大）衰减越慢。

## How long does it swing? | Purcell 8.1
Compare the damping with the frequency. The result is a pure number, the **quality factor** \(Q.\)

!copy Quality factor: \(Q=\cfrac{\omega_0L}{R}\)

It says how long the swing lasts. The energy goes with the square of the amplitude, so it falls like \(e^{-2\alpha t}.\) After the time \(1/2\alpha=L/R\) it has dropped to 37%. In this time the swing goes through \(\omega_0L/R=Q\) radians, or \(Q/2\pi\) cycles.

You can use this for anything that swings: \(Q\) is \(\omega\) times the stored energy, divided by the lost power. An ordinary \(LC\) circuit has a \(Q\) of about 100. A tuning fork has about 1000, and the quartz crystal in a watch about 50,000. (These values are not from Purcell.)

### Worked example: The tone dies away
The coil of [section 1](#s1) (2.0 mH, with 0.50 μF) has a resistance of 10 Ω. Then \(\omega_0L=63\ \Omega\) and \(Q=6.3.\) So the energy drops to 37% within a single cycle.

Check it with the amplitude. \(\alpha=\cfrac{10}{2(0.0020)}=2500\ \text{s}^{-1},\) and one cycle takes 0.20 ms. After it the amplitude has \(e^{-0.50}=61\%,\) and the energy \((0.61)^2=37\%.\) In a loudspeaker you would hear a click, and not a tone.

### 讲解: 品质因数：能摆多久
\(Q\) 是没有单位的数：能量降到 37% 之前，相位走过 \(Q\) 弧度，也就是大约摆了 \(Q/2\pi\) 次。

普通 \(LC\) 电路约 100，音叉约 1000，手表里的石英晶体约五万，所以手表走得准。

第 5 节会看到，同一个 \(Q\) 还决定了共振峰有多尖。

## Too much resistance | Purcell 8.1 and Problem 8.4
If the resistance is large, the root is a real number. Then \(e^{st}\) does not turn at all. The charge only creeps back to zero.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="176" viewBox="0 0 330 176" role="img" aria-label="The charge against time for three resistances. Small resistance: it swings. Critical: it returns to zero in the shortest time. Large resistance: it creeps back slowly" font-size="14" fill="var(--ink)"><path d="M34 104L313.6 104" stroke="var(--ink)" stroke-width="1.4"/><path d="M320 104L312 107.4L312 100.6Z" fill="var(--ink)"/><path d="M34 104L34 12.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M34 6L37.4 14L30.6 14Z" fill="var(--ink)"/><text x="318" y="121" text-anchor="middle" font-size="14"><tspan font-style="italic">t</tspan></text><path d="M34 104L34 168" stroke="var(--ink)" stroke-width="1.4"/><text x="25" y="18" text-anchor="end" font-size="15"><tspan font-style="italic">q</tspan></text><path d="M34 16L36.8 16.3L39.7 17.2L42.5 18.7L45.3 20.7L51 26.2L56.7 33.6L62.3 42.5L68 52.5L96.3 109.2L102 119.6L107.7 129L116.2 140.8L121.8 147.1L127.5 151.8L130.3 153.6L136 156L141.7 156.9L147.3 156.3L153 154.3L155.8 152.9L161.5 149.1L167.2 144.3L175.7 135.5L204 101.5L215.3 89.5L221 84.5L226.7 80.2L232.3 76.9L238 74.4L243.7 72.9L246.5 72.4L252.2 72.3L257.8 73L266.3 75.5L272 78L280.5 82.9L289 88.6L303.2 99" fill="none" stroke="var(--kaki)" stroke-width="2.4"/><path d="M34 16L36.8 16.3L42.5 17.7L79.3 31.1L107.7 40.2L133.2 47.4L161.5 54.5L195.5 61.8L229.5 68.1L266.3 73.8L303.2 78.6" fill="none" style="stroke:var(--arrow)" stroke-width="2.4"/><path d="M34 16L36.8 16.3L39.7 17.1L42.5 18.3L45.3 19.9L51 23.9L59.5 31.3L85 54.9L96.3 64.1L104.8 70.2L113.3 75.6L124.7 81.6L133.2 85.3L144.5 89.5L155.8 92.8L170 95.9L187 98.6L204 100.4L221 101.7L243.7 102.7L303.2 103.7" fill="none" stroke="var(--move)" stroke-width="3"/><text x="178.5" y="158" fill="var(--kaki)" font-size="13.5">small <tspan font-style="italic">R</tspan></text><text x="156.4" y="44.3" fill="var(--arrow)" font-size="13.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">large <tspan font-style="italic">R</tspan></text><text x="221" y="122" fill="var(--move)" font-size="13.5">critical</text></svg>

This is called **overdamped**. The border between swinging and creeping is **critical damping**. There the root is zero:

!copy Critical damping: \(R=2\sqrt{\cfrac LC}\)

At this border the circuit comes to rest in the shortest time. Engineers build door closers and the shock absorbers of cars close to it: no swinging, and no creeping either.

### Worked example: Where is the border?
For 2.0 mH and 0.50 μF: \(\sqrt{L/C}=\sqrt{4000}=63\ \Omega.\) Critical damping needs 126 Ω. With 10 Ω the circuit swings, and with 1000 Ω it creeps.

### 讲解: 三种情形
电阻小：来回摆，慢慢变小（欠阻尼）。电阻大：只是慢慢爬回零点（过阻尼）。正好在分界处：最快停下来，又不来回摆（临界阻尼）。

分界的条件是二次方程的判别式为零：\(R=2\sqrt{L/C}\text{，}\)此时 \(Q=\frac12\text{。}\)汽车减震器和自动关门器都设计在这附近。

## Common confusions | why each one is tempting
- **“Damping makes the swing faster and shorter.”** It makes the frequency a little *lower*. Only the amplitude shrinks.
- **“More resistance always brings the circuit to rest sooner.”** Only up to critical damping. Beyond it, the charge can hardly flow through the resistor, and it takes longer.
- **“\(Q\) is a charge.”** Here it is a pure number, the quality of a swing. The charge is called \(q\) in this unit.
- **“The energy falls like \(e^{-\alpha t}.\)”** The amplitude does. The energy goes with its square and falls twice as fast, like \(e^{-2\alpha t}.\)

## [copy] In your notebook | drawings first, then the why
### Damped swing
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="150" viewBox="0 0 344 170" role="img" aria-label="Left: a capacitor, a coil and a resistor in one loop. Right: the charge swings back and forth, and the swings get smaller between two dashed exponential curves" font-size="14" fill="var(--ink)"><path d="M26 28L26 77" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M26 85L26 134" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M39 77L13 77" fill="none" stroke="var(--kaki)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M39 85L13 85" fill="none" style="stroke:var(--arrow)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><text x="46" y="85.8" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">C</tspan></text><path d="M26 28L48 28A5.2 6 0 0 1 58.5 28A5.2 6 0 0 1 69 28A5.2 6 0 0 1 79.5 28A5.2 6 0 0 1 90 28L112 28" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="69" y="13" text-anchor="middle" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">L</tspan></text><path d="M112 28L112 64L118 66.8L106 72.5L118 78.2L106 83.8L118 89.5L106 95.2L112 98L112 134" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="98" y="85.8" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><path d="M112 134L26 134" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M156 84L329.6 84" stroke="var(--ink)" stroke-width="1.4"/><path d="M336 84L328 87.4L328 80.6Z" fill="var(--ink)"/><path d="M156 8L156 160" stroke="var(--ink)" stroke-width="1.4"/><path d="M156 14L156.5 14.9L157.5 18.8L159.5 33.8L165.5 104.9L167.5 124.1L169.5 135.7L170.5 138.3L171 138.7L171.5 138.5L172 137.8L173 134.8L175 123.1L181 67.8L183 52.8L185 43.7L186 41.7L186.5 41.4L187.5 42.1L188.5 44.5L190.5 53.6L196.5 96.7L198.5 108.3L200.5 115.4L201.5 116.9L202 117.2L203 116.6L204 114.8L206 107.7L212 74.1L214 65.1L216 59.6L217.5 58.2L218.5 58.6L219.5 60L221.5 65.5L227.5 91.7L229.5 98.7L231.5 103L233 104.1L234 103.8L235 102.7L237 98.4L243 78L245 72.5L247 69.2L248.5 68.3L250 68.9L252 71.8L259.5 91L261.5 94.5L263.5 96.1L265 96L267 94.2L269 90.9L275 78.6L277 75.8L279 74.6L281 74.9L283 76.6L290.5 88.2L292.5 90.4L294 91.2L296 91.3L298 90.2L300 88.2L306 80.7L308 79.1L310 78.3L312 78.5L314 79.5L321.5 86.6" fill="none" stroke="var(--kaki)" stroke-width="2.6"/><path d="M156 14L168 26.3L176 33.3L184 39.4L192 44.8L200 49.6L208 53.7L220 59.1L228 62.1L240 65.9L252 69.1L264 71.7L288 75.7L304 77.6L320 79" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="5 4"/><path d="M156 154L168 141.7L176 134.7L184 128.6L192 123.2L200 118.4L208 114.3L220 108.9L228 105.9L240 102.1L252 98.9L264 96.3L288 92.3L304 90.4L320 89" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="5 4"/><text x="164" y="16" fill="var(--kaki)" font-size="16"><tspan font-style="italic">q</tspan></text><text x="334" y="102" text-anchor="middle" font-size="14"><tspan font-style="italic">t</tspan></text><text x="222" y="34" fill="var(--muted)" font-size="15"><tspan font-style="italic">e</tspan><tspan dy="-0.44em" font-size="75%"> −αt</tspan></text></svg>

charge :: \(q_0e^{-\alpha t}\cos(\omega t+\varphi)\)
damping :: \(\alpha=R/2L\)
quality :: \(Q=\omega_0L/R\)
lasts :: about \(Q/2\pi\) cycles

### Three cases
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="155" viewBox="0 0 330 176" role="img" aria-label="The charge against time for three resistances. Small resistance: it swings. Critical: it returns to zero in the shortest time. Large resistance: it creeps back slowly" font-size="14" fill="var(--ink)"><path d="M34 104L313.6 104" stroke="var(--ink)" stroke-width="1.4"/><path d="M320 104L312 107.4L312 100.6Z" fill="var(--ink)"/><path d="M34 104L34 12.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M34 6L37.4 14L30.6 14Z" fill="var(--ink)"/><text x="318" y="121" text-anchor="middle" font-size="14"><tspan font-style="italic">t</tspan></text><path d="M34 104L34 168" stroke="var(--ink)" stroke-width="1.4"/><text x="25" y="18" text-anchor="end" font-size="15"><tspan font-style="italic">q</tspan></text><path d="M34 16L36.8 16.3L39.7 17.2L42.5 18.7L45.3 20.7L51 26.2L56.7 33.6L62.3 42.5L68 52.5L96.3 109.2L102 119.6L107.7 129L116.2 140.8L121.8 147.1L127.5 151.8L130.3 153.6L136 156L141.7 156.9L147.3 156.3L153 154.3L155.8 152.9L161.5 149.1L167.2 144.3L175.7 135.5L204 101.5L215.3 89.5L221 84.5L226.7 80.2L232.3 76.9L238 74.4L243.7 72.9L246.5 72.4L252.2 72.3L257.8 73L266.3 75.5L272 78L280.5 82.9L289 88.6L303.2 99" fill="none" stroke="var(--kaki)" stroke-width="2.4"/><path d="M34 16L36.8 16.3L42.5 17.7L79.3 31.1L107.7 40.2L133.2 47.4L161.5 54.5L195.5 61.8L229.5 68.1L266.3 73.8L303.2 78.6" fill="none" style="stroke:var(--arrow)" stroke-width="2.4"/><path d="M34 16L36.8 16.3L39.7 17.1L42.5 18.3L45.3 19.9L51 23.9L59.5 31.3L85 54.9L96.3 64.1L104.8 70.2L113.3 75.6L124.7 81.6L133.2 85.3L144.5 89.5L155.8 92.8L170 95.9L187 98.6L204 100.4L221 101.7L243.7 102.7L303.2 103.7" fill="none" stroke="var(--move)" stroke-width="3"/><text x="178.5" y="158" fill="var(--kaki)" font-size="13.5">small <tspan font-style="italic">R</tspan></text><text x="156.4" y="44.3" fill="var(--arrow)" font-size="13.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">large <tspan font-style="italic">R</tspan></text><text x="221" y="122" fill="var(--move)" font-size="13.5">critical</text></svg>

small R :: swings and dies away
critical :: \(R=2\sqrt{L/C},\) fastest to zero
large R :: creeps back

## [practice] Check yourself | try first, then open the answer

? A circuit has \(L=5.0\ \text{mH},\) \(C=2.0\ \text{nF}\) and \(R=20\ \Omega.\) Find (a) \(\omega_0,\) (b) \(Q,\) (c) the number of cycles until the energy has dropped to 37%, (d) the resistance for critical damping. | a good circuit
: (a) \(LC={1.0\times10^{-11}}\ \text{s}^2,\) so \(\omega_0=1/\sqrt{LC}={3.2\times10^{5}}\ \text{s}^{-1}.\)

(b) \(\omega_0L=1580\ \Omega,\) so \(Q=\cfrac{1580}{20}=79.\)

(c) \(Q/2\pi=13\) cycles.

(d) \(2\sqrt{L/C}=2(1580)=3200\ \Omega.\)

**思路** \(\omega_0L=\sqrt{L/C}\) 是这个电路的“特征电阻”。它和实际电阻一比，就知道摆得好不好。

? Show that after \(Q\) cycles the amplitude of a lightly damped circuit has dropped to about 4% of its first value. | Purcell 8.17, after Q cycles
: \(Q\) cycles take the time \(t=Q\cdot\cfrac{2\pi}{\omega_0}=\cfrac{2\pi L}{R}.\)

Then \(\alpha t=\cfrac{R}{2L}\cdot\cfrac{2\pi L}{R}=\pi,\) and \(e^{-\pi}=0.043.\)

**思路** 可以反过来用：在示波器上数一数，摆多少次之后振幅只剩大约 4%，这个次数就是 \(Q\text{。}\)

? How much does damping lower the frequency? (a) Show that \(\omega=\omega_0\sqrt{1-\cfrac{1}{4Q^2}}.\) (b) Find the change in percent for \(Q=5\) and for \(Q=1000.\) | Purcell 8.18, damping and frequency
: (a) \(\alpha=\cfrac{R}{2L}=\cfrac{\omega_0}{2Q}.\) Put it into \(\omega=\sqrt{\omega_0^2-\alpha^2}\) and take \(\omega_0\) out of the root.

(b) For \(Q=5\) the root is \(\sqrt{0.99}=0.995,\) so the frequency is 0.5% lower. For \(Q=1000\) the change is about \(\cfrac{1}{8Q^2},\) or 0.00001%. You can forget it.

**思路** 阻尼对频率的影响是二阶小量，所以平时直接用 \(\omega_0\text{。}\)

? Find the damping without the differential equation. (a) In one cycle the current is nearly \(I_0\cos\omega t.\) Show that the resistor takes the average power \(\frac12RI_0^2.\) (b) The whole energy is \(U=\frac12LI_0^2.\) Show that \(\cfrac{dU}{dt}=-\cfrac RL\,U.\) (c) What follows for the energy and for the amplitude? | only with energy · harder
: (a) The power is \(RI_0^2\cos^2\omega t.\) The average of \(\cos^2\) over a cycle is one half, because \(\sin^2+\cos^2=1\) and both have the same average.

(b) The energy falls by this power: \(\cfrac{dU}{dt}=-\cfrac12RI_0^2=-\cfrac RL\cdot\cfrac12LI_0^2.\)

(c) \(U=U_0e^{-Rt/L}.\) The amplitude goes with the square root of the energy, so it falls like \(e^{-Rt/2L}.\) This is the \(\alpha\) from above.

**思路** 只用“损失的功率等于能量的减少”就得到了 \(\alpha=R/2L\text{。}\)阻尼小的时候，这种能量的算法适用于任何振子。
