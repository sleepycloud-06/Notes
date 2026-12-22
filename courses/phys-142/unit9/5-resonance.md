# Resonance | Purcell 8.2 and 8.3 · pushing at the right moment

## Coil against capacitor | Purcell 8.2
Push a child on a swing in the right rhythm, and small pushes make a large motion. The \(LC\) circuit of [section 1](#s1) is a swing. What happens if a generator pushes it?

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="188" viewBox="0 0 344 188" role="img" aria-label="Left: a generator, a resistor, a coil and a capacitor in one loop. Right: the arrow of the coil points up, that of the capacitor down, and that of the resistor to the right. Their sum is Z" font-size="14" fill="var(--ink)"><path d="M26 152L26 105" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M26 77L26 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="26" cy="91" r="14" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.7"/><path d="M18 91q4 -9 8 0t8 0" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="48" y="96" fill="var(--move)" font-size="15"><tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><path d="M26 30L62 30L64.8 24L70.5 36L76.2 24L81.8 36L87.5 24L93.2 36L96 30L132 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="79" y="17" text-anchor="middle" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><path d="M132 30L132 43A4.5 5.2 0 0 1 132 52A4.5 5.2 0 0 1 132 61A4.5 5.2 0 0 1 132 70A4.5 5.2 0 0 1 132 79L132 92" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="120" y="65.8" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">L</tspan></text><path d="M132 92L132 118" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M132 126L132 152" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M145 118L119 118" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M145 126L119 126" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><text x="113" y="126.8" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">C</tspan></text><path d="M132 152L26 152" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M47.5 30L36.5 34.6L36.5 25.4Z" fill="var(--kaki)"/><path d="M184 112L330.4 112" stroke="var(--muted)" stroke-width="1.1"/><path d="M336 112L329 114.9L329 109.1Z" fill="var(--muted)"/><path d="M204 112L276 112" stroke="var(--ink)" stroke-width="2.6"/><path d="M284 112L274 116.2L274 107.8Z" fill="var(--ink)"/><path d="M204 112L204 24" stroke="var(--ink)" stroke-width="2.6"/><path d="M204 16L208.2 26L199.8 26Z" fill="var(--ink)"/><path d="M204 112L204 148" stroke="var(--ink)" stroke-width="2.6"/><path d="M204 156L199.8 146L208.2 146Z" fill="var(--ink)"/><path d="M284 112L284 60L204 60" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/><path d="M204 112L276 65.2" stroke="var(--move2)" stroke-width="3.4"/><path d="M284 60L276.7 70.8L271.2 62.3Z" fill="var(--move2)"/><text x="246" y="131" text-anchor="middle" font-size="15"><tspan font-style="italic">R</tspan></text><text x="213" y="30" font-size="15"><tspan font-style="italic">ωL</tspan></text><text x="213" y="156" font-size="15">1/<tspan font-style="italic">ωC</tspan></text><text x="292" y="60" fill="var(--move2)" font-size="17"><tspan font-style="italic">Z</tspan></text></svg>

In series the impedances add: \(Z=R+i\left(\omega L-\cfrac{1}{\omega C}\right).\) The arrow of the coil points up, and that of the capacitor points down. They work against each other.

!copy \(I_0=\cfrac{V_0}{\sqrt{R^2+\left(\omega L-\frac{1}{\omega C}\right)^2}}\)

At one frequency the two are equal and cancel: \(\omega L=\cfrac1{\omega C}.\) This is \(\omega_0=1/\sqrt{LC},\) the frequency at which the circuit swings by itself. This is **resonance**. Only \(R\) is left. The current is as large as possible, \(V_0/R,\) and it is in phase with the voltage.

Below \(\omega_0\) the capacitor is stronger, and the current is ahead. Above \(\omega_0\) the coil is stronger, and the current is behind.

<svg xmlns="http://www.w3.org/2000/svg" width="344" height="190" viewBox="0 0 344 190" role="img" aria-label="The amplitude of the current against the frequency for three resistances. The smaller the resistance, the higher and narrower the peak at omega zero" font-size="14" fill="var(--ink)"><path d="M40 150L323.6 150" stroke="var(--ink)" stroke-width="1.4"/><path d="M330 150L322 153.4L322 146.6Z" fill="var(--ink)"/><path d="M40 150L40 16.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M40 10L43.4 18L36.6 18Z" fill="var(--ink)"/><path d="M42.4 149.8L79 146.9L92 145.6L102.6 144.2L112.1 142.7L121.5 140.8L142.8 135.3L147.5 134.3L152.3 133.5L157 133.2L161.7 133.3L166.5 133.8L197.2 139L209 140.5L220.8 141.7L236.2 142.8L252.7 143.7L296.5 145.3" fill="none" style="stroke:var(--arrow)" stroke-width="2.2"/><path d="M42.4 149.8L73.1 147.5L94.4 145.1L103.8 143.7L110.9 142.3L116.8 140.8L122.7 138.9L127.5 136.9L131 135.1L134.5 132.9L138.1 130.2L141.6 126.9L144 124.2L146.4 121.1L153.5 111.1L155.8 108.8L157 108.2L158.2 108L159.4 108.2L160.5 108.8L161.7 109.7L164.1 112.3L168.8 118.2L172.4 122.2L175.9 125.6L179.5 128.4L183 130.6L187.7 132.9L192.5 134.8L198.4 136.6L205.5 138.2L213.7 139.7L223.2 140.9L233.8 142L246.8 143L261 143.8L296.5 145.1" fill="none" stroke="var(--move)" stroke-width="2.4"/><path d="M42.4 149.8L67.2 148L83.7 146.4L97.9 144.6L108.5 142.7L118 140.2L125.1 137.5L128.6 135.7L132.2 133.4L134.5 131.5L136.9 129.3L139.3 126.5L141.6 122.9L144 118.3L145.2 115.4L147.5 108.1L149.9 97.4L151.1 90.3L152.3 81.4L153.5 70.3L157 29.4L158.2 24L159.4 29.3L162.9 68.4L164.1 78.9L165.3 87.5L167.6 100L170 108.5L171.2 111.7L173.5 116.9L174.7 119L177.1 122.5L179.5 125.2L181.8 127.5L184.2 129.3L187.7 131.5L191.3 133.3L194.8 134.7L199.5 136.3L204.3 137.5L210.2 138.8L216.1 139.8L230.3 141.5L248 143L269.3 144.1L296.5 145.1" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M158.2 150L158.2 24" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="158.2" y="169" text-anchor="middle" font-size="15"><tspan font-style="italic">ω</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="326" y="168" text-anchor="middle" font-size="15"><tspan font-style="italic">ω</tspan></text><text x="49" y="20" fill="var(--kaki)" font-size="16"><tspan font-style="italic">I</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="172.2" y="34" fill="var(--kaki)" font-size="13.5"><tspan font-style="italic">Q</tspan> = 15</text><text x="180.2" y="104" fill="var(--move)" font-size="13.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">Q</tspan> = 5</text><text x="250.2" y="126" fill="var(--arrow)" font-size="13.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">Q</tspan> = 2</text></svg>
!cap The same coil and capacitor with three different resistances.

### 讲解: 共振：推得合拍
串联时，线圈的阻抗朝上，电容的阻抗朝下，互相抵消。正好完全抵消时 \(\omega=\omega_0=1/\sqrt{LC}\text{，}\)只剩下电阻，电流最大。

\(\omega_0\) 就是电路自己振荡的频率。外来的推动和它合拍，每次都推在正确的时刻，能量越积越多，直到电阻的损耗和输入相等。

频率低时电容说了算，电流超前；频率高时线圈说了算，电流落后。

## Sharp or broad | Purcell 8.2
How close to \(\omega_0\) does the generator have to be? Look at the power, which goes with \(I_0^2.\) It has dropped to one half when the leftover \(\omega L-\cfrac1{\omega C}\) is as large as \(R.\)

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="176" viewBox="0 0 330 176" role="img" aria-label="One resonance curve for the power. The width is measured at half of the height" font-size="14" fill="var(--ink)"><path d="M30 138L315.6 138" stroke="var(--ink)" stroke-width="1.4"/><path d="M322 138L314 141.4L314 134.6Z" fill="var(--ink)"/><path d="M30 138L30 16.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M30 10L33.4 18L26.6 18Z" fill="var(--ink)"/><path d="M30 136.5L49.1 135.7L64.9 134.5L77.6 133.1L88.8 131.1L96.7 129.1L101.5 127.4L104.6 126.1L107.8 124.6L111 122.7L114.2 120.6L117.4 118L122.1 113.1L125.3 108.9L128.5 103.9L130.1 101L133.2 94.2L136.4 86.1L139.6 76.5L142.8 65.4L149.1 41.8L150.7 36.6L152.3 32.2L153.9 28.8L155.5 26.7L157.1 26L158.6 26.7L160.2 28.8L161.8 32L163.4 36.2L174.5 73.4L177.7 82.5L179.3 86.5L182.5 93.5L185.6 99.5L187.2 102L190.4 106.5L195.2 112L199.9 116.2L203.1 118.4L206.3 120.4L209.5 122L214.2 124.1L219 125.8L223.8 127.2L233.3 129.4L246 131.4L260.3 132.9L277.8 134.1L300 135.1" fill="none" stroke="var(--plum)" stroke-width="2.8"/><path d="M137.8 82L177.5 82M137.8 87L137.8 77M177.5 87L177.5 77" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="185.5" y="87" font-size="14.5">Δ<tspan font-style="italic">ω</tspan> = <tspan font-style="italic">ω</tspan><tspan dy="0.28em" font-size="75%">0</tspan><tspan dy="-0.21em">/</tspan><tspan font-style="italic">Q</tspan></text><path d="M157.1 138L157.1 26" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="157.1" y="157" text-anchor="middle" font-size="15"><tspan font-style="italic">ω</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="318" y="156" text-anchor="middle" font-size="15"><tspan font-style="italic">ω</tspan></text><text x="39" y="20" fill="var(--plum)" font-size="14">power</text><text x="129.8" y="87" fill="var(--muted)" text-anchor="end" font-size="13.5">half</text></svg>

Close to \(\omega_0\) the leftover is about \(2L(\omega-\omega_0).\) So the half-power points lie at the distance \(\cfrac{R}{2L}\) on both sides, and the full width is \(\Delta\omega=\cfrac RL.\)

!copy Width of the peak: \(\cfrac{\Delta\omega}{\omega_0}=\cfrac{R}{\omega_0L}=\cfrac1Q\)

It is the same \(Q\) as in [section 3](#s3). A circuit that would swing for a long time by itself is also very choosy about the frequency.

There is one more surprise. At resonance the voltages of the coil and the capacitor cancel, but each of them alone is large: \(\omega_0L\,I_0=\cfrac{\omega_0L}{R}V_0.\)

!copy At resonance the capacitor has the voltage \(QV_0\)

### Worked example: Tuning a radio
A radio has a coil of 100 μH. To receive a station at 1.0 MHz, the capacitor must have \(C=\cfrac{1}{\omega_0^2L}=\cfrac{1}{({6.28\times10^{6}})^2({1.0\times10^{-4}})}={2.5\times10^{-10}}\ \text{F},\) or 250 pF.

The resistance is 6.3 Ω, and \(\omega_0L=628\ \Omega.\) So \(Q=100,\) and the peak is 10 kHz wide. The next station, 50 kHz away, is hardly heard. And 1 mV from the antenna becomes 100 mV on the capacitor. To change the station, you turn a knob and change \(C.\)

### 讲解: 同一个 Q，两种意思
共振峰的宽度是 \(\Delta\omega=R/L=\omega_0/Q\text{。}\)自己能摆很久的电路\(\text{（}Q\) 大），共振峰就很尖，只对很窄的频率有反应。

共振时线圈和电容的电压互相抵消，但各自都是电源的 \(Q\) 倍。收音机既靠它选台，也靠它放大信号。

## Molecules do it too | not in Purcell
Everything that can swing has resonances. You know some of them from chemistry. A bond is a spring between two atoms, and the atoms carry small charges. The electric field of infrared light is the generator.

When the light has the frequency of the bond, the molecule takes energy from it. This is a line in an infrared spectrum. A stiff bond (large \(k)\) or light atoms (small \(m)\) give a high frequency, just like a small \(C\) and a small \(L.\) NMR works in the same way, with nuclear spins in place of bonds.

### Worked example: A line in an infrared spectrum
The C=O bond of a ketone absorbs at \(1715\ \text{cm}^{-1}.\) The frequency is this number times the speed of light: \(({1.715\times10^{5}}\ \text{m}^{-1})({3.0\times10^{8}}\ \text{m/s})={5.1\times10^{13}}\ \text{Hz}.\)

Say the line is \(20\ \text{cm}^{-1}\) wide. Then \(Q=\cfrac{1715}{20}=86,\) about as good as the radio. If the width comes from damping alone, the bond swings for about \(Q/2\pi=14\) cycles before most of the energy is gone. This takes only 0.3 ps.

### 讲解: 红外光谱就是分子的共振曲线
化学键像弹簧，原子带一点电荷，红外光的电场像交流电源。频率合拍时分子吸收能量，光谱上就出现一条吸收线。

键越硬、原子越轻，频率越高，和 \(\sqrt{k/m}\) 完全一致。线越窄，说明振动持续得越久。核磁共振也是同样的道理。

## Common confusions | why each one is tempting
- **“At resonance the coil and the capacitor have no voltage.”** Together they have none. Each one alone has \(Q\) times the voltage of the generator. This can destroy a capacitor.
- **“At resonance the impedance is infinite.”** In a series circuit it is as *small* as possible. Infinite is the parallel circuit in the next section.
- **“A smaller resistance moves the resonance.”** \(\omega_0\) depends only on \(L\) and \(C.\) The resistance sets the height and the width.
- **“The circuit swings with its own frequency when a generator drives it.”** In the steady state it always follows the generator. At resonance the two frequencies happen to be the same.

## [copy] In your notebook | drawings first, then the why
### Series resonance
<svg xmlns="http://www.w3.org/2000/svg" width="303" height="165" viewBox="0 0 344 188" role="img" aria-label="Left: a generator, a resistor, a coil and a capacitor in one loop. Right: the arrow of the coil points up, that of the capacitor down, and that of the resistor to the right. Their sum is Z" font-size="14" fill="var(--ink)"><path d="M26 152L26 105" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M26 77L26 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="26" cy="91" r="14" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.7"/><path d="M18 91q4 -9 8 0t8 0" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="48" y="96" fill="var(--move)" font-size="15"><tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><path d="M26 30L62 30L64.8 24L70.5 36L76.2 24L81.8 36L87.5 24L93.2 36L96 30L132 30" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="79" y="17" text-anchor="middle" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan></text><path d="M132 30L132 43A4.5 5.2 0 0 1 132 52A4.5 5.2 0 0 1 132 61A4.5 5.2 0 0 1 132 70A4.5 5.2 0 0 1 132 79L132 92" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="120" y="65.8" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">L</tspan></text><path d="M132 92L132 118" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M132 126L132 152" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M145 118L119 118" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M145 126L119 126" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><text x="113" y="126.8" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">C</tspan></text><path d="M132 152L26 152" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M47.5 30L36.5 34.6L36.5 25.4Z" fill="var(--kaki)"/><path d="M184 112L330.4 112" stroke="var(--muted)" stroke-width="1.1"/><path d="M336 112L329 114.9L329 109.1Z" fill="var(--muted)"/><path d="M204 112L276 112" stroke="var(--ink)" stroke-width="2.6"/><path d="M284 112L274 116.2L274 107.8Z" fill="var(--ink)"/><path d="M204 112L204 24" stroke="var(--ink)" stroke-width="2.6"/><path d="M204 16L208.2 26L199.8 26Z" fill="var(--ink)"/><path d="M204 112L204 148" stroke="var(--ink)" stroke-width="2.6"/><path d="M204 156L199.8 146L208.2 146Z" fill="var(--ink)"/><path d="M284 112L284 60L204 60" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/><path d="M204 112L276 65.2" stroke="var(--move2)" stroke-width="3.4"/><path d="M284 60L276.7 70.8L271.2 62.3Z" fill="var(--move2)"/><text x="246" y="131" text-anchor="middle" font-size="15"><tspan font-style="italic">R</tspan></text><text x="213" y="30" font-size="15"><tspan font-style="italic">ωL</tspan></text><text x="213" y="156" font-size="15">1/<tspan font-style="italic">ωC</tspan></text><text x="292" y="60" fill="var(--move2)" font-size="17"><tspan font-style="italic">Z</tspan></text></svg>

impedance :: \(R+i\left(\omega L-\cfrac1{\omega C}\right)\)
resonance :: \(\omega_0=1/\sqrt{LC}{:}\) only \(R\) is left
below :: the capacitor wins, current ahead
above :: the coil wins, current behind

### The peak
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="155" viewBox="0 0 330 176" role="img" aria-label="One resonance curve for the power. The width is measured at half of the height" font-size="14" fill="var(--ink)"><path d="M30 138L315.6 138" stroke="var(--ink)" stroke-width="1.4"/><path d="M322 138L314 141.4L314 134.6Z" fill="var(--ink)"/><path d="M30 138L30 16.4" stroke="var(--ink)" stroke-width="1.4"/><path d="M30 10L33.4 18L26.6 18Z" fill="var(--ink)"/><path d="M30 136.5L49.1 135.7L64.9 134.5L77.6 133.1L88.8 131.1L96.7 129.1L101.5 127.4L104.6 126.1L107.8 124.6L111 122.7L114.2 120.6L117.4 118L122.1 113.1L125.3 108.9L128.5 103.9L130.1 101L133.2 94.2L136.4 86.1L139.6 76.5L142.8 65.4L149.1 41.8L150.7 36.6L152.3 32.2L153.9 28.8L155.5 26.7L157.1 26L158.6 26.7L160.2 28.8L161.8 32L163.4 36.2L174.5 73.4L177.7 82.5L179.3 86.5L182.5 93.5L185.6 99.5L187.2 102L190.4 106.5L195.2 112L199.9 116.2L203.1 118.4L206.3 120.4L209.5 122L214.2 124.1L219 125.8L223.8 127.2L233.3 129.4L246 131.4L260.3 132.9L277.8 134.1L300 135.1" fill="none" stroke="var(--plum)" stroke-width="2.8"/><path d="M137.8 82L177.5 82M137.8 87L137.8 77M177.5 87L177.5 77" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="185.5" y="87" font-size="14.5">Δ<tspan font-style="italic">ω</tspan> = <tspan font-style="italic">ω</tspan><tspan dy="0.28em" font-size="75%">0</tspan><tspan dy="-0.21em">/</tspan><tspan font-style="italic">Q</tspan></text><path d="M157.1 138L157.1 26" stroke="var(--muted)" stroke-width="1.1" stroke-dasharray="4 3"/><text x="157.1" y="157" text-anchor="middle" font-size="15"><tspan font-style="italic">ω</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="318" y="156" text-anchor="middle" font-size="15"><tspan font-style="italic">ω</tspan></text><text x="39" y="20" fill="var(--plum)" font-size="14">power</text><text x="129.8" y="87" fill="var(--muted)" text-anchor="end" font-size="13.5">half</text></svg>

width :: \(\Delta\omega=R/L=\omega_0/Q\)
voltage :: \(QV_0\) on the capacitor and on the coil

## [practice] Check yourself | try first, then open the answer

? A coil of 2.0 mH, a capacitor of 0.50 μF and 10 Ω are in series with a generator of 1.0 V (amplitude). Find (a) the resonance frequency, (b) the amplitude of the current there, (c) the amplitude of the voltage on the capacitor, (d) the width of the peak in hertz. | a resonance in numbers
: (a) 5.0 kHz, as in [section 1](#s1).

(b) \(\cfrac{V_0}{R}=0.10\ \text{A}.\)

(c) \(QV_0\) with \(Q=6.3\) ([section 3](#s3)): 6.3 V, more than the generator has.

(d) \(\Delta\omega=\cfrac RL=5000\ \text{s}^{-1},\) and divided by \(2\pi\) this is 0.80 kHz.

**思路** 共振时只剩电阻：电流最好算。电容上的电压是电源的 \(Q\) 倍。

? The same circuit runs at 4.0 kHz, below the resonance. (a) Find the impedance. (b) How large is the current now? (c) Is it ahead of the voltage or behind, and by how much? | below the resonance
: (a) \(\omega={2.51\times10^{4}}\ \text{s}^{-1},\) so \(\omega L=50\ \Omega\) and \(\cfrac{1}{\omega C}=80\ \Omega.\) Then \(Z=10-29i\) ohms.

(b) \(|Z|=31\ \Omega,\) and the current is 32 mA. At resonance it was 100 mA.

(c) The angle of \(Z\) is \(-71^\circ.\) The current is 71° ahead. The capacitor is stronger here.

**思路** 虚部为负，电容占上风，电流超前。先看符号，再算大小。

? In a series circuit you measure the amplitudes 3.0 V on the resistor, 10 V on the coil and 6.0 V on the capacitor. (a) What is the amplitude of the generator? (b) Is the frequency above or below the resonance? (c) By which factor? | Purcell 8.26, reading voltages
:
<svg xmlns="http://www.w3.org/2000/svg" width="280" height="176" viewBox="0 0 280 176" role="img" aria-label="Arrows of the voltages. That of the resistor points along the current with 3 volts, that of the coil 10 volts up, that of the capacitor 6 volts down. The sum is 5 volts" font-size="14" fill="var(--ink)"><path d="M30 116L260.8 116" stroke="var(--kaki)" stroke-width="1.8"/><path d="M268 116L259 119.8L259 112.2Z" fill="var(--kaki)"/><text x="262" y="135" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">I</tspan></text><path d="M96 116L117.6 116" stroke="var(--move)" stroke-width="3"/><path d="M124.8 116L115.8 119.8L115.8 112.2Z" fill="var(--move)"/><path d="M96 116L96 28.8" stroke="var(--move)" stroke-width="3"/><path d="M96 20L100.6 31L91.4 31Z" fill="var(--move)"/><path d="M96 116L96 164.8" stroke="var(--move)" stroke-width="3"/><path d="M96 173.6L91.4 162.6L100.6 162.6Z" fill="var(--move)"/><text x="87" y="48.8" fill="var(--move)" text-anchor="end" font-size="14">10 V</text><text x="87" y="160.2" fill="var(--move)" text-anchor="end" font-size="14">6.0 V</text><text x="128.8" y="134" fill="var(--move)" text-anchor="middle" font-size="14">3.0 V</text><path d="M124.8 116L124.8 77.6L96 77.6" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/><path d="M96 116L119.5 84.6" stroke="var(--move2)" stroke-width="3.2"/><path d="M124.8 77.6L121.9 89.2L114.5 83.6Z" fill="var(--move2)"/><text x="132.8" y="79.6" fill="var(--move2)" font-size="14">generator: 5.0 V</text></svg>

(a) The coil and the capacitor point in opposite directions and leave 4.0 V. With the 3.0 V of the resistor: \(\sqrt{3.0^2+4.0^2}=5.0\ \text{V}.\)

(b) The coil has more voltage than the capacitor, so the frequency is above the resonance.

(c) The same current runs through both, so \(\cfrac{10}{6.0}=\omega L\cdot\omega C=\cfrac{\omega^2}{\omega_0^2}.\) This gives \(\omega=1.29\,\omega_0.\)

**思路** 先把相反的两个箭头相减，再和电阻的箭头用勾股定理相加。

? Show that the width is *exactly* \(R/L.\) (a) Write down the condition for half power. (b) Solve it for the two frequencies \(\omega_1\) and \(\omega_2,\) and subtract them. | the exact width · harder
: (a) \(\omega L-\cfrac{1}{\omega C}=\pm R.\) Multiply by \(\omega/L{:}\) \(\omega^2\mp\cfrac RL\,\omega-\omega_0^2=0.\)

(b) The positive solutions are \(\omega_{2,1}=\sqrt{\omega_0^2+\cfrac{R^2}{4L^2}}\pm\cfrac{R}{2L}.\) The roots cancel in the difference: \(\omega_2-\omega_1=\cfrac RL.\)

**思路** 近似的结果碰巧是精确的。两个半功率点并不完全对称：它们的乘积等于 \(\omega_0^2\text{。}\)
