# Switching a coil on and off | Purcell 7.9 · a current that cannot jump

## The first moment and the last | Purcell 7.9
Connect a coil to a battery through a resistor. What happens when you close the switch?

<svg xmlns="http://www.w3.org/2000/svg" width="270" height="150" viewBox="0 0 270 150" role="img" aria-label="A battery, a switch, a resistor R and a coil L in one loop" font-size="14" fill="var(--ink)"><path d="M40 126L40 81.5" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M40 74.5L40 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M33 81.5L47 81.5" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M26 74.5L54 74.5" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="21" y="82.8" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">ℰ</tspan></text><path d="M40 30L61 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M87 30L108 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M61 30L83 17" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="61" cy="30" r="2.6" fill="var(--ink)"/><circle cx="87" cy="30" r="2.6" fill="var(--ink)"/><path d="M108 30L144 30L146.8 24L152.5 36L158.2 24L163.8 36L169.5 24L175.2 36L178 30L214 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="161" y="17" text-anchor="middle" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><path d="M214 30L214 58A5 5.8 0 0 1 214 68A5 5.8 0 0 1 214 78A5 5.8 0 0 1 214 88A5 5.8 0 0 1 214 98L214 126" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="231" y="82.8" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">L</tspan></text><path d="M214 126L40 126" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M108 30L98 34.2L98 25.8Z" fill="var(--kaki)"/><text x="106" y="21" fill="var(--kaki)" text-anchor="middle" font-size="15"><tspan font-style="italic">I</tspan></text><text x="54" y="66" fill="var(--kaki)" font-size="14" font-weight="700">+</text></svg>

A jump of the current would mean an infinite slope, and so an infinite voltage across the coil. So the current starts at zero and has to grow. The voltage of the battery is shared between the coil and the resistor:

!copy After closing the switch: \(\mathcal E=L\,\cfrac{dI}{dt}+RI\)

(All of the changing flux is inside the coil. Around it the loop rule holds as usual.) Two moments need no calculation:

- **Right after closing,** \(I=0.\) The whole emf is across the coil, and the current grows at the rate \(\mathcal E/L.\) The coil acts like a gap in the circuit.
- **After a long time** nothing changes any more. There is no voltage across the coil, and \(I=\mathcal E/R.\) The coil acts like a plain wire.

A capacitor does just the opposite. At first it acts like a wire, and later like a gap (Unit 5, section 7).

### 讲解: 先看开头和结尾
电流不能突变，因为突变需要无穷大的电压。所以合上开关的瞬间 \(I=0\text{，}\)电池的电压全部加在线圈上，线圈像**断路**。

过了很久，电流稳定下来，线圈两端没有电压，它像一根**导线**。

和电容正好相反：电容一开始像导线，最后像断路。遇到含线圈的电路，先把这两个时刻看清楚，常常不用解方程。

## Switching on | Purcell 7.9 and Problem 7.14
What happens in between? The trick is to look at what is still missing.

1. **Missing current:** \(i=\cfrac{\mathcal E}{R}-I.\) At the start it is \(\mathcal E/R.\)
2. **Its equation is simple:** \(\cfrac{di}{dt}=-\cfrac RL\,i.\) What is missing shrinks at a rate proportional to itself.
3. **So it dies away exponentially,** and \(I\) is the rest.

!copy \(I=\cfrac{\mathcal E}{R}\left(1-e^{-t/\tau}\right)\) with \(\tau=\cfrac LR\)

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="162" viewBox="0 0 330 162" role="img" aria-label="Left: the current starts at zero, rises and levels off at emf over R. Right: the voltage across the coil starts at the full emf and dies away" font-size="14" fill="var(--ink)"><path d="M34 118L145.6 118" stroke="var(--ink)" stroke-width="1.4"/><path d="M152 118L144 121.4L144 114.6Z" fill="var(--ink)"/><path d="M34 118L34 22.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M34 16L37.4 24L30.6 24Z" fill="var(--ink)"/><text x="150" y="135" text-anchor="middle" font-size="14"><tspan font-style="italic">t</tspan></text><text x="42" y="22" font-size="14"><tspan font-style="italic">I</tspan></text><path d="M34 118L37.5 108.5L41.8 98.3L46.1 89.7L50.5 82.3L54.8 76.1L60 70L65.2 64.9L70.4 60.7L76.5 56.8L82.5 53.8L89.5 51L97.3 48.7L105.9 46.8L115.5 45.3L125.9 44.2L138.9 43.3" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M60 118L60 70" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="60" y="135" text-anchor="middle" font-size="13.5"><tspan font-style="italic">L</tspan>/<tspan font-style="italic">R</tspan></text><path d="M34 42L144 42" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="112" y="35" text-anchor="middle" font-size="13.5"><tspan font-style="italic">ℰ</tspan>/<tspan font-style="italic">R</tspan></text><path d="M34 118L60 42" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="2 3"/><text x="96" y="154" text-anchor="middle" font-size="13">current</text><path d="M200 118L311.6 118" stroke="var(--ink)" stroke-width="1.4"/><path d="M318 118L310 121.4L310 114.6Z" fill="var(--ink)"/><path d="M200 118L200 22.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M200 16L203.4 24L196.6 24Z" fill="var(--ink)"/><text x="316" y="135" text-anchor="middle" font-size="14"><tspan font-style="italic">t</tspan></text><text x="208" y="22" font-size="14"><tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">L</tspan></text><path d="M200 42L203.5 51.5L207.8 61.7L212.1 70.3L216.5 77.7L220.8 83.9L226 90L231.2 95.1L236.4 99.3L242.5 103.2L248.5 106.2L255.5 109L263.3 111.3L271.9 113.2L281.5 114.7L291.9 115.8L304.9 116.7" fill="none" stroke="var(--move)" stroke-width="2.8"/><path d="M226 118L226 90" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="226" y="135" text-anchor="middle" font-size="13.5"><tspan font-style="italic">L</tspan>/<tspan font-style="italic">R</tspan></text><text x="224" y="48" font-size="14.5"><tspan font-style="italic">ℰ</tspan></text><text x="262" y="154" text-anchor="middle" font-size="13">voltage of the coil</text></svg>

The time \(\tau=L/R\) is the **time constant**. A large \(L\) makes the circuit slow, and a large \(R\) makes it fast. After one \(\tau\) the current has 63% of its final value, and after three it has 95%.

### Worked example: A large coil
A coil with 0.20 H and 4.0 Ω is connected to 12 V. The current starts to grow at \(\cfrac{12}{0.20}=60\ \text{A/s}\) and ends at 3.0 A. The time constant is \(\cfrac{0.20}{4.0}=50\ \text{ms}.\)

When does it reach 90%? When \(e^{-t/\tau}=0.10.\) This is at \(t=\tau\ln10=115\ \text{ms}.\)

### 讲解: 看“还差多少”
令 \(i\) 为离最终值还差的电流，它满足最简单的方程 \(di/dt=-(R/L)\,i\text{，}\)所以按指数减小。这和给电容充电时用的办法一样。

时间常数是 \(L/R\text{：}\)线圈越大越慢，电阻越大越快。注意和 \(RC\) 不同，这里电阻在分母上。

## Switching off makes sparks | Purcell 7.9 and Exercise 7.41
Now the current is running. Take the battery away and let the current go on through a resistor. Only the coil drives it: \(L\,\cfrac{dI}{dt}=-RI.\)

!copy Switching off: \(I=I_0\,e^{-t/\tau}\)

In the first moment the current keeps its size, whatever you do to the circuit. The *voltage* takes any value that is needed for this. And that can be dangerous.

### Worked example: 600 volts from a 12-volt battery
<svg xmlns="http://www.w3.org/2000/svg" width="330" height="166" viewBox="0 0 330 166" role="img" aria-label="A coil with a current. The battery side has just been switched off. The current goes on through the resistor that is connected across the coil" font-size="14" fill="var(--ink)"><path d="M38 138L38 89.5" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M38 82.5L38 34" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M31 89.5L45 89.5" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M24 82.5L52 82.5" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="55" y="90.8" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">12 V</text><path d="M38 34L81 34" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M107 34L150 34" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M81 34L103 21" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="81" cy="34" r="2.6" fill="var(--ink)"/><circle cx="107" cy="34" r="2.6" fill="var(--ink)"/><path d="M150 34L270 34" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M150 34L150 69L156 71.8L144 77.5L156 83.2L144 88.8L156 94.5L144 100.2L150 103L150 138" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="136" y="90.8" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">200 Ω</text><path d="M270 34L270 66A5 5.8 0 0 1 270 76A5 5.8 0 0 1 270 86A5 5.8 0 0 1 270 96A5 5.8 0 0 1 270 106L270 138" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="287" y="90.8" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">L</tspan></text><path d="M270 138L38 138" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="150" cy="34" r="3" fill="var(--ink)"/><circle cx="150" cy="138" r="3" fill="var(--ink)"/><text x="94" y="60" text-anchor="middle" font-size="13">just opened</text><path d="M270 56L265 44L275 44Z" fill="var(--kaki)"/><path d="M210 138L222 133L222 143Z" fill="var(--kaki)"/><path d="M150 116L155 128L145 128Z" fill="var(--kaki)"/><path d="M210 34L198 39L198 29Z" fill="var(--kaki)"/><text x="212" y="92" fill="var(--kaki)" text-anchor="middle" font-size="14.5">3.0 A</text></svg>



The coil of the last example carries 3.0 A. A resistor of 200 Ω is connected across it. Then the switch opens.

The 3.0 A have to go on, and the only way is through the 200 Ω. This takes \((3.0)(200)=600\ \text{V}.\) It does not last long: \(\tau=\cfrac{0.20}{204}=0.98\ \text{ms}.\) (The coil has 4.0 Ω itself.)

---

Without the resistor the voltage rises until a spark jumps across the opening switch, and the current goes through the air. The ignition coil of an engine uses this. In other circuits you give the current an easy way around the coil.

### 讲解: 断开时电流不肯停
断开开关的瞬间，线圈里的电流保持原来的大小，它一定要找到一条路。路上的电阻越大，需要的电压就越高：12 V 的电池可以造出 600 V。

如果没有别的路，电压会高到击穿空气，开关处就出现火花。汽车的点火线圈就是利用这一点；其他场合要给线圈并联一条“退路”来保护电路。

## Common confusions | why each one is tempting
- **“Right after closing the switch, the current is \(\mathcal E/R.\)”** It is zero. It reaches this value only after several time constants.
- **“The voltage across a coil cannot jump.”** It can. The *current* cannot. With a capacitor it is the other way around.
- **“More resistance makes it slower.”** That was true for \(RC.\) Here \(\tau=L/R,\) and more resistance makes it faster.
- **“When the switch opens, the current is zero at once.”** The coil keeps it going, through a spark if there is no other way.

## [copy] In your notebook | drawings first, then the why
### RL circuit
<svg xmlns="http://www.w3.org/2000/svg" width="238" height="132" viewBox="0 0 270 150" role="img" aria-label="A battery, a switch, a resistor R and a coil L in one loop" font-size="14" fill="var(--ink)"><path d="M40 126L40 81.5" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M40 74.5L40 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M33 81.5L47 81.5" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M26 74.5L54 74.5" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="21" y="82.8" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">ℰ</tspan></text><path d="M40 30L61 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M87 30L108 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M61 30L83 17" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="61" cy="30" r="2.6" fill="var(--ink)"/><circle cx="87" cy="30" r="2.6" fill="var(--ink)"/><path d="M108 30L144 30L146.8 24L152.5 36L158.2 24L163.8 36L169.5 24L175.2 36L178 30L214 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="161" y="17" text-anchor="middle" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><path d="M214 30L214 58A5 5.8 0 0 1 214 68A5 5.8 0 0 1 214 78A5 5.8 0 0 1 214 88A5 5.8 0 0 1 214 98L214 126" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="231" y="82.8" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">L</tspan></text><path d="M214 126L40 126" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M108 30L98 34.2L98 25.8Z" fill="var(--kaki)"/><text x="106" y="21" fill="var(--kaki)" text-anchor="middle" font-size="15"><tspan font-style="italic">I</tspan></text><text x="54" y="66" fill="var(--kaki)" font-size="14" font-weight="700">+</text></svg>

equation :: \(\mathcal E=L\,\cfrac{dI}{dt}+RI\)
at once :: the coil is like a gap
much later :: the coil is like a wire
time :: \(\tau=L/R\)

### On and off
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="143" viewBox="0 0 330 162" role="img" aria-label="Left: the current starts at zero, rises and levels off at emf over R. Right: the voltage across the coil starts at the full emf and dies away" font-size="14" fill="var(--ink)"><path d="M34 118L145.6 118" stroke="var(--ink)" stroke-width="1.4"/><path d="M152 118L144 121.4L144 114.6Z" fill="var(--ink)"/><path d="M34 118L34 22.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M34 16L37.4 24L30.6 24Z" fill="var(--ink)"/><text x="150" y="135" text-anchor="middle" font-size="14"><tspan font-style="italic">t</tspan></text><text x="42" y="22" font-size="14"><tspan font-style="italic">I</tspan></text><path d="M34 118L37.5 108.5L41.8 98.3L46.1 89.7L50.5 82.3L54.8 76.1L60 70L65.2 64.9L70.4 60.7L76.5 56.8L82.5 53.8L89.5 51L97.3 48.7L105.9 46.8L115.5 45.3L125.9 44.2L138.9 43.3" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M60 118L60 70" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="60" y="135" text-anchor="middle" font-size="13.5"><tspan font-style="italic">L</tspan>/<tspan font-style="italic">R</tspan></text><path d="M34 42L144 42" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="112" y="35" text-anchor="middle" font-size="13.5"><tspan font-style="italic">ℰ</tspan>/<tspan font-style="italic">R</tspan></text><path d="M34 118L60 42" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="2 3"/><text x="96" y="154" text-anchor="middle" font-size="13">current</text><path d="M200 118L311.6 118" stroke="var(--ink)" stroke-width="1.4"/><path d="M318 118L310 121.4L310 114.6Z" fill="var(--ink)"/><path d="M200 118L200 22.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M200 16L203.4 24L196.6 24Z" fill="var(--ink)"/><text x="316" y="135" text-anchor="middle" font-size="14"><tspan font-style="italic">t</tspan></text><text x="208" y="22" font-size="14"><tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">L</tspan></text><path d="M200 42L203.5 51.5L207.8 61.7L212.1 70.3L216.5 77.7L220.8 83.9L226 90L231.2 95.1L236.4 99.3L242.5 103.2L248.5 106.2L255.5 109L263.3 111.3L271.9 113.2L281.5 114.7L291.9 115.8L304.9 116.7" fill="none" stroke="var(--move)" stroke-width="2.8"/><path d="M226 118L226 90" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="226" y="135" text-anchor="middle" font-size="13.5"><tspan font-style="italic">L</tspan>/<tspan font-style="italic">R</tspan></text><text x="224" y="48" font-size="14.5"><tspan font-style="italic">ℰ</tspan></text><text x="262" y="154" text-anchor="middle" font-size="13">voltage of the coil</text></svg>

on :: \(\cfrac{\mathcal E}{R}\left(1-e^{-t/\tau}\right)\)
off :: \(I_0\,e^{-t/\tau}\)
cannot jump :: the current
can jump :: the voltage (sparks!)

## [practice] Check yourself | try first, then open the answer

? 10 V, 20 Ω and an ideal coil of 0.10 H are connected in series. (a) How fast does the current grow at first? (b) What is its final value? (c) What is the time constant? (d) When does the current reach half of the final value? | the RL circuit in numbers
: (a) \(\cfrac{10}{0.10}=100\ \text{A/s}.\)

(b) \(\cfrac{10}{20}=0.50\ \text{A}.\)

(c) \(\cfrac{0.10}{20}=5.0\ \text{ms}.\)

(d) When \(e^{-t/\tau}=\frac12{:}\) \(t=\tau\ln2=3.5\ \text{ms}.\)

**思路** 开头的斜率乘以 \(\tau\) 正好等于最终值：\(100\times0.005=0.50\text{。}\)可以用来检查。

? The coil has no resistance. Find the currents in the 4 Ω, in the 8 Ω and in the coil (a) right after the switch closes, (b) after a long time, (c) right after it opens again. (d) How large is the voltage across the coil in the case (c)? | only the first and the last moment

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="166" viewBox="0 0 330 166" role="img" aria-label="A battery of 12 volts, a switch and 4 ohms in series with a pair of parallel branches: a resistor of 8 ohms and a coil" font-size="14" fill="var(--ink)"><path d="M56 138L56 89.5" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M56 82.5L56 34" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M49 89.5L63 89.5" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M42 82.5L70 82.5" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="39" y="90.8" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">12 V</text><path d="M56 34L71 34" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M97 34L112 34" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M71 34L93 21" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="71" cy="34" r="2.6" fill="var(--ink)"/><circle cx="97" cy="34" r="2.6" fill="var(--ink)"/><path d="M112 34L136 34L138.8 28L144.5 40L150.2 28L155.8 40L161.5 28L167.2 40L170 34L194 34" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="153" y="21" text-anchor="middle" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">4 Ω</text><path d="M194 34L274 34" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="194" cy="34" r="3" fill="var(--ink)"/><path d="M194 34L194 69L200 71.8L188 77.5L200 83.2L188 88.8L200 94.5L188 100.2L194 103L194 138" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="181" y="90.8" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">8 Ω</text><path d="M274 34L274 66A5 5.8 0 0 1 274 76A5 5.8 0 0 1 274 86A5 5.8 0 0 1 274 96A5 5.8 0 0 1 274 106L274 138" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="291" y="90.8" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">L</tspan></text><path d="M274 138L56 138" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="194" cy="138" r="3" fill="var(--ink)"/></svg>

: (a) The coil is like a gap. The two resistors are in series: 1.0 A in both, nothing in the coil.

(b) The coil is like a wire, and it carries everything past the 8 Ω: 3.0 A in the 4 Ω and in the coil, nothing in the 8 Ω.

(c) The coil keeps its 3.0 A. The battery is cut off, so the current has to come back up through the 8 Ω: 3.0 A in the 8 Ω, nothing in the 4 Ω.

(d) \((3.0)(8)=24\ \text{V},\) twice the voltage of the battery.

**思路** 不用解微分方程。刚合上：线圈当断路；很久以后：线圈当导线；刚断开：线圈的电流保持不变，再找它的回路。

? A current runs in a closed ring of superconducting wire with \(L={1.3\times10^{-7}}\ \text{H}.\) After one year it has lost less than 0.1 percent. (a) What does this say about the resistance of the ring? (b) How long would the current last in a copper ring with the same \(L\) and 1.0 mΩ? | is it really zero?
: (a) The loss is \(1-e^{-t/\tau}\approx t/\tau<0.001,\) so \(\tau\) is more than 1000 years, or \({3\times10^{10}}\ \text{s}.\) Then \(R=\cfrac L\tau\) is less than \(\cfrac{1.3\times10^{-7}}{3\times10^{10}}={4\times10^{-18}}\ \Omega.\)

(b) \(\tau=\cfrac{1.3\times10^{-7}}{1.0\times10^{-3}}=0.13\ \text{ms}.\) After a millisecond the current is practically gone. (The numbers are not from Purcell.)

**思路** 电流衰减得有多慢，就能给电阻定出一个上限。人们就是这样检验超导体的电阻是否真的为零。

? A bar of mass \(m\) lies on two rails without friction and without resistance. The rails are a distance \(l\) apart and are joined by an ideal coil \(L.\) The field \(B\) points into the page. At \(x=0\) there is no current, and the bar gets the speed \(v_0.\) (a) Show that \(I=\cfrac{Bl}{L}\,x.\) (b) How does the bar move? (c) What changes if there is a small resistance? | a bar on rails with a coil · harder

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="172" viewBox="0 0 330 172" role="img" aria-label="A bar on two rails that are joined by a coil without resistance. The field points into the page" font-size="14" fill="var(--ink)"><path d="M100.8 40.8L107.2 47.2M107.2 40.8L100.8 47.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M129.8 40.8L136.2 47.2M136.2 40.8L129.8 47.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M158.8 40.8L165.2 47.2M165.2 40.8L158.8 47.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M187.8 40.8L194.2 47.2M194.2 40.8L187.8 47.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M245.8 40.8L252.2 47.2M252.2 40.8L245.8 47.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M274.8 40.8L281.2 47.2M281.2 40.8L274.8 47.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M100.8 64.8L107.2 71.2M107.2 64.8L100.8 71.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M129.8 64.8L136.2 71.2M136.2 64.8L129.8 71.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M158.8 64.8L165.2 71.2M165.2 64.8L158.8 71.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M100.8 88.8L107.2 95.2M107.2 88.8L100.8 95.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M129.8 88.8L136.2 95.2M136.2 88.8L129.8 95.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M158.8 88.8L165.2 95.2M165.2 88.8L158.8 95.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M100.8 112.8L107.2 119.2M107.2 112.8L100.8 119.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M129.8 112.8L136.2 119.2M136.2 112.8L129.8 119.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M158.8 112.8L165.2 119.2M165.2 112.8L158.8 119.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M187.8 112.8L194.2 119.2M194.2 112.8L187.8 119.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M245.8 112.8L252.2 119.2M252.2 112.8L245.8 119.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M274.8 112.8L281.2 119.2M281.2 112.8L274.8 119.2" fill="none" style="stroke:var(--arrow)" stroke-width="1.2"/><path d="M48 28L314 28" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M48 132L314 132" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M48 28L48 60A5 5.8 0 0 1 48 70A5 5.8 0 0 1 48 80A5 5.8 0 0 1 48 90A5 5.8 0 0 1 48 100L48 132" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="32" y="84.8" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">L</tspan></text><path d="M208 28L208 132" fill="none" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M214 80L250 80" stroke="var(--ink)" stroke-width="2.6"/><path d="M258 80L248 84.2L248 75.8Z" fill="var(--ink)"/><text x="264" y="85" font-size="16" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">v</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="197" y="84" text-anchor="end" font-size="16" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">m</tspan></text><path d="M322 30L322 130M317 30L327 30M317 130L327 130" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="314" y="118" fill="var(--muted)" text-anchor="end" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">l</tspan></text><path d="M130 150L208 150M130 155L130 145M208 155L208 145" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="169" y="168" fill="var(--muted)" text-anchor="middle" font-size="15"><tspan font-style="italic">x</tspan></text><path d="M130 138L130 156" stroke="var(--muted)" stroke-width="1.1"/></svg>

: (a) There is no resistance, so the emf of the bar and the voltage of the coil are equal: \(Bl\,\cfrac{dx}{dt}=L\,\cfrac{dI}{dt}.\) Both \(x\) and \(I\) start at zero, so \(Blx=LI.\)

(b) The force on the bar is \(-IlB=-\cfrac{B^2l^2}{L}\,x.\) This is the force of a spring. The bar swings back and forth with \(\omega=\cfrac{Bl}{\sqrt{mL}}.\)

(c) A part of the energy becomes heat in every swing. The swings get smaller and smaller, and at the end the bar rests.

**思路** 把电阻换成线圈，刹车就变成了弹簧。电阻把能量变成热，一去不回；线圈把能量存起来，再还回来。下一节就讲它存了多少。
