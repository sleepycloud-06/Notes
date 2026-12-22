=== Part 2 · Purcell 8.2–8.7 | Circuits with a generator

# An alternating voltage drives a circuit | Purcell 8.2, 8.3 and 8.5 · amplitude and phase

## One element at a time | Purcell 8.2 and 8.5
Now connect a generator with the voltage \(V_0\cos\omega t\) (Unit 8, section 3). Which current does it drive through a resistor, a coil or a capacitor? Use arrows. A derivative is a factor \(i\omega.\)

<figure class="fig"><div class="figgrid"><div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="176" height="176" viewBox="0 0 176 176" role="img" aria-label="Resistor: voltage and current reach their peaks together" font-size="14" fill="var(--ink)"><path d="M14 56L166.4 56" stroke="var(--ink)" stroke-width="1.3"/><path d="M172 56L165 58.9L165 53.1Z" fill="var(--ink)"/><path d="M14 8L14 104" stroke="var(--ink)" stroke-width="1.3"/><path d="M14 14L15.5 14.2L18.6 16.1L21.7 19.6L24.7 24.8L27.8 31.3L30.9 38.9L41.6 69L47.7 84.1L50.8 90L53.9 94.4L56.9 97.1L58.5 97.8L60 98L61.5 97.8L63.1 97.1L66.1 94.4L69.2 90L72.3 84.1L76.9 73.1L90.7 35L93.7 27.9L96.8 22L99.9 17.6L102.9 14.9L104.5 14.2L106 14L107.5 14.2L109.1 14.9L110.6 16.1L113.7 19.6L116.7 24.8L119.8 31.3L124.4 43L135.1 73.1L138.2 80.7L141.3 87.2L144.3 92.4L147.4 95.9L150.5 97.8L152 98" fill="none" stroke="var(--move)" stroke-width="2.5"/><path d="M14 30L15.5 30.1L18.6 31.3L21.7 33.5L24.7 36.7L30.9 45.4L41.6 64L46.2 71.3L49.3 75.3L52.3 78.5L55.4 80.7L56.9 81.4L60 82L63.1 81.4L66.1 79.8L69.2 77L72.3 73.4L75.3 69L89.1 45.4L93.7 38.6L96.8 35L99.9 32.2L102.9 30.6L106 30L109.1 30.6L112.1 32.2L115.2 35L118.3 38.6L124.4 48L135.1 66.6L141.3 75.3L144.3 78.5L147.4 80.7L150.5 81.9L152 82" fill="none" stroke="var(--kaki)" stroke-width="2.5"/><text x="170" y="73" text-anchor="middle" font-size="13.5"><tspan font-style="italic">t</tspan></text><path d="M52 142L96 142" stroke="var(--move)" stroke-width="2.8"/><path d="M104 142L94 146.2L94 137.8Z" fill="var(--move)"/><text x="110" y="147" fill="var(--move)" font-size="15"><tspan font-style="italic">V</tspan></text><path d="M52 149L77 149" stroke="var(--kaki)" stroke-width="2.8"/><path d="M85 149L75 153.2L75 144.8Z" fill="var(--kaki)"/><text x="74" y="167" fill="var(--kaki)" text-anchor="middle" font-size="15"><tspan font-style="italic">I</tspan></text></svg><div class="lab"><strong>Resistor.</strong> In step.</div></div><div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="176" height="176" viewBox="0 0 176 176" role="img" aria-label="Coil: the current reaches its peak a quarter of a cycle after the voltage" font-size="14" fill="var(--ink)"><path d="M14 56L166.4 56" stroke="var(--ink)" stroke-width="1.3"/><path d="M172 56L165 58.9L165 53.1Z" fill="var(--ink)"/><path d="M14 8L14 104" stroke="var(--ink)" stroke-width="1.3"/><path d="M14 14L15.5 14.2L18.6 16.1L21.7 19.6L24.7 24.8L27.8 31.3L30.9 38.9L41.6 69L47.7 84.1L50.8 90L53.9 94.4L56.9 97.1L58.5 97.8L60 98L61.5 97.8L63.1 97.1L66.1 94.4L69.2 90L72.3 84.1L76.9 73.1L90.7 35L93.7 27.9L96.8 22L99.9 17.6L102.9 14.9L104.5 14.2L106 14L107.5 14.2L109.1 14.9L110.6 16.1L113.7 19.6L116.7 24.8L119.8 31.3L124.4 43L135.1 73.1L138.2 80.7L141.3 87.2L144.3 92.4L147.4 95.9L150.5 97.8L152 98" fill="none" stroke="var(--move)" stroke-width="2.5"/><path d="M14 56L21.7 43L24.7 38.6L27.8 35L30.9 32.2L33.9 30.6L37 30L40.1 30.6L41.6 31.3L44.7 33.5L47.7 36.7L50.8 40.7L55.4 48L66.1 66.6L72.3 75.3L75.3 78.5L78.4 80.7L81.5 81.9L83 82L84.5 81.9L87.6 80.7L90.7 78.5L93.7 75.3L99.9 66.6L110.6 48L115.2 40.7L118.3 36.7L121.3 33.5L124.4 31.3L125.9 30.6L129 30L132.1 30.6L135.1 32.2L138.2 35L141.3 38.6L144.3 43L152 56" fill="none" stroke="var(--kaki)" stroke-width="2.5"/><text x="170" y="73" text-anchor="middle" font-size="13.5"><tspan font-style="italic">t</tspan></text><path d="M52 142L96 142" stroke="var(--move)" stroke-width="2.8"/><path d="M104 142L94 146.2L94 137.8Z" fill="var(--move)"/><text x="110" y="147" fill="var(--move)" font-size="15"><tspan font-style="italic">V</tspan></text><path d="M52 142L52 164" stroke="var(--kaki)" stroke-width="2.8"/><path d="M52 172L47.8 162L56.2 162Z" fill="var(--kaki)"/><text x="44" y="166" fill="var(--kaki)" text-anchor="end" font-size="15"><tspan font-style="italic">I</tspan></text></svg><div class="lab"><strong>Coil.</strong> The current comes later.</div></div><div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="176" height="176" viewBox="0 0 176 176" role="img" aria-label="Capacitor: the current reaches its peak a quarter of a cycle before the voltage" font-size="14" fill="var(--ink)"><path d="M14 56L166.4 56" stroke="var(--ink)" stroke-width="1.3"/><path d="M172 56L165 58.9L165 53.1Z" fill="var(--ink)"/><path d="M14 8L14 104" stroke="var(--ink)" stroke-width="1.3"/><path d="M14 14L15.5 14.2L18.6 16.1L21.7 19.6L24.7 24.8L27.8 31.3L30.9 38.9L41.6 69L47.7 84.1L50.8 90L53.9 94.4L56.9 97.1L58.5 97.8L60 98L61.5 97.8L63.1 97.1L66.1 94.4L69.2 90L72.3 84.1L76.9 73.1L90.7 35L93.7 27.9L96.8 22L99.9 17.6L102.9 14.9L104.5 14.2L106 14L107.5 14.2L109.1 14.9L110.6 16.1L113.7 19.6L116.7 24.8L119.8 31.3L124.4 43L135.1 73.1L138.2 80.7L141.3 87.2L144.3 92.4L147.4 95.9L150.5 97.8L152 98" fill="none" stroke="var(--move)" stroke-width="2.5"/><path d="M14 56L21.7 69L24.7 73.4L27.8 77L30.9 79.8L33.9 81.4L37 82L40.1 81.4L41.6 80.7L44.7 78.5L47.7 75.3L50.8 71.3L55.4 64L66.1 45.4L72.3 36.7L75.3 33.5L78.4 31.3L81.5 30.1L83 30L84.5 30.1L87.6 31.3L90.7 33.5L93.7 36.7L99.9 45.4L110.6 64L115.2 71.3L118.3 75.3L121.3 78.5L124.4 80.7L125.9 81.4L129 82L132.1 81.4L135.1 79.8L138.2 77L141.3 73.4L144.3 69L152 56" fill="none" stroke="var(--kaki)" stroke-width="2.5"/><text x="170" y="73" text-anchor="middle" font-size="13.5"><tspan font-style="italic">t</tspan></text><path d="M52 142L96 142" stroke="var(--move)" stroke-width="2.8"/><path d="M104 142L94 146.2L94 137.8Z" fill="var(--move)"/><text x="110" y="147" fill="var(--move)" font-size="15"><tspan font-style="italic">V</tspan></text><path d="M52 142L52 120" stroke="var(--kaki)" stroke-width="2.8"/><path d="M52 112L56.2 122L47.8 122Z" fill="var(--kaki)"/><text x="44" y="126" fill="var(--kaki)" text-anchor="end" font-size="15"><tspan font-style="italic">I</tspan></text></svg><div class="lab"><strong>Capacitor.</strong> The current comes earlier.</div></div></div></figure>

- **Resistor:** \(V=RI,\) so \(\tilde V=R\,\tilde I.\) The two arrows point the same way. Voltage and current are **in phase**.
- **Coil:** \(V=L\,\cfrac{dI}{dt},\) so \(\tilde V=i\omega L\,\tilde I.\) The factor \(i\) is a turn of 90°. The current is **behind** the voltage by a quarter of a cycle.
- **Capacitor:** \(I=C\,\cfrac{dV}{dt},\) so \(\tilde I=i\omega C\,\tilde V.\) Now the current is **ahead** by a quarter of a cycle.

In all three cases the voltage is the current times a fixed number. This number is called the **impedance** \(Z,\) and its unit is the ohm. It is a resistance that also knows about timing.

!copy \(\tilde V=Z\,\tilde I\) with \(Z_R=R\)

!copy Coil \(Z_L=i\omega L,\) capacitor \(Z_C=\cfrac{1}{i\omega C}\)

It depends on the frequency. A coil lets slow changes pass and blocks fast ones. A capacitor lets fast changes pass and blocks slow ones. For a steady voltage, a coil is a wire and a capacitor is a gap, as you know from Unit 8.

### Worked example: At 60 Hz and at 60 kHz
Take the coil of 2.0 mH and the capacitor of 0.50 μF. At 60 Hz, \(\omega=377\ \text{s}^{-1}.\) The coil has \(\omega L=0.75\ \Omega\) and the capacitor \(\cfrac1{\omega C}=5300\ \Omega.\)

At 60 kHz everything is a thousand times faster. Now the coil has 750 Ω, and the capacitor only 5.3 Ω. They have exchanged their roles.

### 讲解: 电感让电流迟到，电容让电流早到
把求导换成乘以 \(i\omega\text{，}\)三种元件都变成“电压等于某个数乘以电流”。这个数就是**阻抗** \(Z\text{，}\)单位是欧姆。

\(i\) 表示转 90°：线圈里电流**落后**四分之一周期（要先有电压，电流才慢慢变大）；电容里电流**超前**四分之一周期（要先流进电荷，电压才上来）。

频率越高，线圈越难通过，电容越容易通过。记住两个极端就不会弄反：直流时线圈是导线，电容是断路。

## Two elements in series | Purcell 8.2 and 8.3
Put a resistor and a coil in series. The same current runs through both, and their voltages add. Add them as arrows:

\(\tilde V=R\,\tilde I+i\omega L\,\tilde I=(R+i\omega L)\,\tilde I.\) So impedances in series simply add: \(Z=R+i\omega L.\) Draw this number. The resistance goes to the right, and \(\omega L\) goes up.

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="168" viewBox="0 0 344 168" role="img" aria-label="Left: a generator, a resistor R and a coil L in one loop. Right: the impedance is an arrow, R to the right and omega L up" font-size="14" fill="var(--ink)"><path d="M28 134L28 96" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M28 68L28 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="28" cy="82" r="14" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.7"/><path d="M20 82q4 -9 8 0t8 0" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="50" y="87" fill="var(--move)" font-size="15"><tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><path d="M28 30L56 30L58.8 24L64.5 36L70.2 24L75.8 36L81.5 24L87.2 36L90 30L118 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="73" y="17" text-anchor="middle" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><path d="M118 30L118 62A5 5.8 0 0 1 118 72A5 5.8 0 0 1 118 82A5 5.8 0 0 1 118 92A5 5.8 0 0 1 118 102L118 134" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="134" y="86.8" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">L</tspan></text><path d="M118 134L28 134" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M49.5 30L38.5 34.6L38.5 25.4Z" fill="var(--kaki)"/><path d="M176 128L284 128" stroke="var(--ink)" stroke-width="2.6"/><path d="M292 128L282 132.2L282 123.8Z" fill="var(--ink)"/><path d="M292 128L292 49" stroke="var(--ink)" stroke-width="2.6"/><path d="M292 41L296.2 51L287.8 51Z" fill="var(--ink)"/><path d="M176 128L282.3 48.3" stroke="var(--move2)" stroke-width="3.4"/><path d="M290 42.5L283.4 53.7L277.4 45.7Z" fill="var(--move2)"/><path d="M210 128A34 34 0 0 0 203.2 107.6" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="216" y="119" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">φ</tspan></text><text x="234" y="147" text-anchor="middle" font-size="16"><tspan font-style="italic">R</tspan></text><text x="300" y="90" font-size="16"><tspan font-style="italic">ωL</tspan></text><text x="222" y="76" fill="var(--move2)" text-anchor="end" font-size="16">|<tspan font-style="italic">Z</tspan>|</text></svg>

1. **The length of \(Z\)** gives the amplitude: \(I_0=\cfrac{V_0}{|Z|}\) with \(|Z|=\sqrt{R^2+\omega^2L^2}.\)
2. **The angle of \(Z\)** gives the timing: the current is behind the voltage by \(\varphi,\) with \(\tan\varphi=\cfrac{\omega L}{R}.\)

!copy \(I_0=\cfrac{V_0}{|Z|},\) and the current is behind by the angle of \(Z\)

With a capacitor instead of the coil, \(Z=R+\cfrac{1}{i\omega C}=R-\cfrac{i}{\omega C}.\) This arrow points down. Its angle is negative, so the current is ahead.

### Worked example: A motor winding on a wall socket
A winding has 40 Ω and 0.080 H. The voltage has an amplitude of 170 V at 60 Hz. Then \(\omega L=(377)(0.080)=30\ \Omega,\) and \(Z=40+30i\) ohms. The length is 50 Ω, and the angle is \(37^\circ.\)

So the current has the amplitude \(\cfrac{170}{50}=3.4\ \text{A}\) and comes 37° after the voltage.

The resistance takes \((3.4)(40)=136\ \text{V},\) and the inductance \((3.4)(30)=102\ \text{V}.\) Together this is not 238 V but \(\sqrt{136^2+102^2}=170\ \text{V}.\) The two peaks do not come at the same time.

### 讲解: 阻抗三角形
串联时阻抗直接相加：\(Z=R+i\omega L\text{。}\)画成箭头，向右是电阻，向上是电感。

**长度**决定电流的大小：\(I_0=V_0/|Z|\text{。}\)**角度**决定电流迟到多少：\(\tan\varphi=\omega L/R\text{。}\)电容的箭头朝下，角度为负，表示电流超前。

各元件的电压振幅不能直接相加，要按箭头（勾股定理）相加。

## The first moments | Purcell 8.2, transients
When you switch the generator on, the current does not start with the steady swing at once.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="156" viewBox="0 0 330 156" role="img" aria-label="The current after an alternating voltage is switched on. At first it is shifted, and after a few time constants it is a steady swing" font-size="14" fill="var(--ink)"><path d="M30 92L311.6 92" stroke="var(--ink)" stroke-width="1.4"/><path d="M318 92L310 95.4L310 88.6Z" fill="var(--ink)"/><path d="M30 10L30 148" stroke="var(--ink)" stroke-width="1.4"/><text x="22" y="20" fill="var(--kaki)" text-anchor="end" font-size="16"><tspan font-style="italic">I</tspan></text><text x="312" y="110" text-anchor="middle" font-size="14"><tspan font-style="italic">t</tspan></text><path d="M30 52L38.8 57.5L48.7 62.8L58.6 67.3L69.6 71.5L80.6 74.9L92.7 78.1L105.9 80.9L120.2 83.2L134.5 85.1L151 86.8L188.4 89.2L235.7 90.7L299.5 91.6" fill="none" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M30 92L31.1 92.2L32.2 91.5L33.3 89.8L34.4 87.2L37.7 75L44.3 42.4L46.5 33.4L48.7 27.2L49.8 25.3L50.9 24.4L52 24.4L53.1 25.4L54.2 27.3L55.3 30.2L57.5 38.5L59.7 49.6L66.3 88.4L69.6 103.8L71.8 110.3L72.9 112.1L74 112.9L75.1 112.8L76.2 111.7L78.4 106.7L81.7 93.4L88.3 58.9L90.5 49.3L92.7 42.4L93.8 40.3L94.9 39.1L96 38.8L97.1 39.6L98.2 41.3L99.3 43.9L101.5 51.7L104.8 68.3L110.3 99.8L113.6 114.6L115.8 120.6L116.9 122.2L118 122.9L119.1 122.6L120.2 121.3L122.4 115.9L125.7 102.2L131.2 72.4L134.5 56.8L136.7 49.7L137.8 47.4L138.9 46.1L140 45.7L141.1 46.3L142.2 47.9L143.3 50.4L145.5 58L148.8 74.2L154.3 105.2L157.6 119.7L159.8 125.5L160.9 127.1L162 127.7L163.1 127.3L164.2 125.9L166.4 120.3L169.7 106.4L175.2 76.2L178.5 60.4L180.7 53.2L181.8 50.9L182.9 49.4L184 49L185.1 49.6L186.2 51.1L187.3 53.5L189.5 61L191.7 71.2L199.4 113.2L202.7 125.5L203.8 127.9L204.9 129.4L206 129.9L207.1 129.5L208.2 128.1L210.4 122.4L213.7 108.3L219.2 78L222.5 62.2L224.7 54.9L225.8 52.5L226.9 51L228 50.6L229.1 51.1L230.2 52.6L231.3 55L233.5 62.4L235.7 72.6L243.4 114.4L246.7 126.6L247.8 129L248.9 130.5L250 131L251.1 130.5L252.2 129.1L254.4 123.4L257.7 109.3L263.2 78.9L266.5 63L268.7 55.6L269.8 53.3L270.9 51.8L272 51.3L273.1 51.8L274.2 53.3L275.3 55.7L277.5 63.1L279.7 73.2L287.4 115L289.6 123.9L290.7 127.1L291.8 129.6L292.9 131L294 131.5L295.1 131L296.2 129.6L297.3 127.2L299.5 119.9" fill="none" stroke="var(--kaki)" stroke-width="2.6"/><text x="120" y="28" fill="var(--muted)" font-size="13.5">the part that dies away</text><path d="M116 32L89.4 74.3" stroke="var(--muted)" stroke-width="1" stroke-dasharray="2 3"/></svg>
!cap The current after switching on. The dashed part dies away.

The full solution has two parts. One is the steady swing that we just found. The other is the solution without the generator, which dies away like \(e^{-t/\tau}\) with \(\tau=L/R\) or \(RC.\) After a few time constants only the steady swing is left. It has the frequency of the generator, and it has forgotten how everything began. In this unit we always mean this steady part.

### 讲解: 稳态和暂态
完整的解等于“稳定的振荡”加上“自己会消失的部分”。后者就是没有电源时的解，按 \(e^{-t/\tau}\) 衰减。几个时间常数以后，只剩下稳定的部分，频率由电源决定，和怎样开始无关。

## Common confusions | why each one is tempting
- **“A coil has a resistance of \(\omega L\) and gets hot.”** An ideal coil turns nothing into heat. It takes energy and gives it back (section 7).
- **“The voltages of the parts add up to the voltage of the generator.”** At every single moment they do. Their *amplitudes* do not, because the peaks come at different times.
- **“Ahead means that the current knows the future.”** It only means that the peak of the current comes a quarter of a cycle before the peak of the voltage. In a steady swing this is no contradiction.
- **“\(|Z|=R+\omega L.\)”** The two parts are perpendicular: \(|Z|=\sqrt{R^2+\omega^2L^2}.\)

## [copy] In your notebook | drawings first, then the why
### Impedance
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="148" viewBox="0 0 344 168" role="img" aria-label="Left: a generator, a resistor R and a coil L in one loop. Right: the impedance is an arrow, R to the right and omega L up" font-size="14" fill="var(--ink)"><path d="M28 134L28 96" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M28 68L28 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="28" cy="82" r="14" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.7"/><path d="M20 82q4 -9 8 0t8 0" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="50" y="87" fill="var(--move)" font-size="15"><tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><path d="M28 30L56 30L58.8 24L64.5 36L70.2 24L75.8 36L81.5 24L87.2 36L90 30L118 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="73" y="17" text-anchor="middle" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><path d="M118 30L118 62A5 5.8 0 0 1 118 72A5 5.8 0 0 1 118 82A5 5.8 0 0 1 118 92A5 5.8 0 0 1 118 102L118 134" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="134" y="86.8" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">L</tspan></text><path d="M118 134L28 134" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M49.5 30L38.5 34.6L38.5 25.4Z" fill="var(--kaki)"/><path d="M176 128L284 128" stroke="var(--ink)" stroke-width="2.6"/><path d="M292 128L282 132.2L282 123.8Z" fill="var(--ink)"/><path d="M292 128L292 49" stroke="var(--ink)" stroke-width="2.6"/><path d="M292 41L296.2 51L287.8 51Z" fill="var(--ink)"/><path d="M176 128L282.3 48.3" stroke="var(--move2)" stroke-width="3.4"/><path d="M290 42.5L283.4 53.7L277.4 45.7Z" fill="var(--move2)"/><path d="M210 128A34 34 0 0 0 203.2 107.6" fill="none" stroke="var(--ink)" stroke-width="1.4"/><text x="216" y="119" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">φ</tspan></text><text x="234" y="147" text-anchor="middle" font-size="16"><tspan font-style="italic">R</tspan></text><text x="300" y="90" font-size="16"><tspan font-style="italic">ωL</tspan></text><text x="222" y="76" fill="var(--move2)" text-anchor="end" font-size="16">|<tspan font-style="italic">Z</tspan>|</text></svg>

resistor :: \(R{:}\) in phase
coil :: \(i\omega L{:}\) current behind by 90°
capacitor :: \(1/i\omega C{:}\) current ahead by 90°
in series :: add them; \(I_0=V_0/|Z|\)

### Fast and slow
1. Slow \((\omega\to0){:}\) coil = wire, capacitor = gap.
2. Fast \((\omega\to\infty){:}\) coil = gap, capacitor = wire.
3. Amplitude from the length of \(Z,\) timing from its angle.

## [practice] Check yourself | try first, then open the answer

? A capacitor of 10 μF is connected to a voltage with an amplitude of 170 V and 60 Hz. (a) How large is the size of its impedance? (b) Find the amplitude of the current. (c) What happens at 120 Hz? | one capacitor
: (a) \(\cfrac{1}{\omega C}=\cfrac{1}{(377)({1.0\times10^{-5}})}=265\ \Omega.\)

(b) \(\cfrac{170}{265}=0.64\ \text{A},\) a quarter of a cycle ahead of the voltage.

(c) The impedance is only half as large, and the current is twice as large.

**思路** 频率加倍，电容每秒充放电的次数加倍，所以电流也加倍。

? A wall socket in Europe has an amplitude of 325 V and a frequency of 50 Hz. Connect 2.0 kΩ and 2.0 μF in series. (a) Find the size of the impedance. (b) Find the amplitude of the current. (c) Find the amplitudes of the two voltages. Why do they add up to more than 325 V? | Purcell 8.35, a resistor and a capacitor
: (a) \(\cfrac1{\omega C}=\cfrac{1}{(314)({2.0\times10^{-6}})}=1590\ \Omega\) and \(|Z|=\sqrt{2000^2+1590^2}=2560\ \Omega.\)

(b) \(\cfrac{325}{2560}=0.127\ \text{A}.\)

(c) Resistor: 254 V. Capacitor: 202 V. The peaks come a quarter of a cycle apart, so they add like the sides of a right triangle: \(\sqrt{254^2+202^2}=325\ \text{V}.\)

**思路** 用勾股定理检查：两个电压的平方和等于电源电压的平方。

? A closed box contains two elements in series. At \(\omega=1000\ \text{s}^{-1}\) and \(V_0=10\ \text{V}\) the current has the amplitude 0.10 A and is 30° *behind* the voltage. What is in the box? | what is in the box?
: \(|Z|=\cfrac{10}{0.10}=100\ \Omega\) with the angle \(+30^\circ.\) So \(Z=100\cos30^\circ+100\,i\sin30^\circ=87+50i\) ohms.

The real part is a resistor of 87 Ω. The positive imaginary part is a coil with \(\omega L=50\ \Omega,\) so \(L=50\ \text{mH}.\)

**思路** 电流落后，说明虚部为正，是电感。长度和角度合起来就能确定两个元件。

? A coil and a resistor are in series. At \(t=0\) the voltage \(V_0\cos\omega t\) is switched on. Before this there was no current. (a) Write down the steady part of the current. (b) Add the part that dies away, and choose it so that \(I=0\) at \(t=0.\) | the first moments · harder
: (a) \(I=I_0\cos(\omega t-\varphi)\) with \(I_0=\cfrac{V_0}{\sqrt{R^2+\omega^2L^2}}\) and \(\tan\varphi=\cfrac{\omega L}{R}.\)

(b) The other part is \(Ae^{-Rt/L}.\) At \(t=0\) the sum is \(I_0\cos\varphi+A,\) and this must be zero. So \(A=-I_0\cos\varphi.\) With \(\tau=L/R\) the current is \(I_0\) times \[\cos(\omega t-\varphi)-\cos\varphi\;e^{-t/\tau}\] After some time constants only the first term is left.

**思路** 线圈里的电流不能突变，所以必须从零开始。稳态解在 \(t=0\) 时一般不是零，差的部分由衰减项补上。
