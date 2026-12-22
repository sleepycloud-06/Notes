=== Part 2 · Purcell 7.6–7.11 | Coils in circuits

# Two coils: mutual inductance | Purcell 7.6, 7.7 and 7.11 · how one circuit reaches another

## The flux of one coil through another | Purcell 7.6
Put two coils close together and change the current in the first one. A voltage appears in the second, although no wire joins them. How large is it?

<svg xmlns="http://www.w3.org/2000/svg" width="270" height="170" viewBox="0 0 270 170" role="img" aria-label="A small ring lies in the middle of a large one. The field of the large ring goes through the small one" font-size="14" fill="var(--ink)"><circle cx="104" cy="86" r="74" fill="none" stroke="var(--kaki)" stroke-width="3.4"/><path d="M110.5 160L97.5 165.5L97.5 154.5Z" fill="var(--kaki)"/><text x="50" y="160" fill="var(--kaki)" text-anchor="end" font-size="15"><tspan font-style="italic">I</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><circle cx="104" cy="86" r="17" fill="var(--arrow)" fill-opacity="0.16" stroke="var(--move2)" stroke-width="3"/><circle cx="98" cy="81" r="2.4" fill="var(--arrow)"/><circle cx="110" cy="81" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="92" r="2.4" fill="var(--arrow)"/><path d="M107 83L151 39" stroke="var(--muted)" stroke-width="1.3"/><path d="M155 35L152.1 42L148 37.9Z" fill="var(--muted)"/><text x="148" y="60" fill="var(--muted)" font-size="14.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="80" y="91" fill="var(--move2)" text-anchor="end" font-size="14.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="196" y="40" fill="var(--kaki)" font-size="13">coil 1:</text><text x="196" y="56" fill="var(--kaki)" font-size="13">sends</text><text x="196" y="100" fill="var(--move2)" font-size="13">coil 2:</text><text x="196" y="116" fill="var(--move2)" font-size="13">receives</text></svg>

The field of coil 1 is proportional to its current \(I_1.\) The flux through coil 2 is proportional to this field. Count the flux through all of its turns, and call the sum \(\Phi_2.\) Then \(\Phi_2=MI_1\) with a constant \(M,\) the **mutual inductance**. It depends only on the shapes and the positions of the coils. Faraday's law gives the voltage:

!copy \(M=\cfrac{\Phi_2}{I_1}\) and \(\mathcal E_2=-M\,\cfrac{dI_1}{dt}\)

The unit is the **henry**: \(1\ \text{H}=1\ \text{V·s/A}.\) One henry is a lot. Typical values are millihenry and microhenry.

### Worked example: A small coil inside a large one
Coil 1 is flat and has \(N_1=100\) turns with the radius \(R_1=20\ \text{cm}.\) In its middle lies coil 2, with \(N_2=200\) turns and the radius \(R_2=1.0\ \text{cm}.\)

The field in the middle is \(\cfrac{\mu_0N_1I_1}{2R_1}\) (Unit 6, section 6), and it is almost the same everywhere in the small coil. So \[M=\frac{\mu_0N_1N_2\,\pi R_2^2}{2R_1}={2.0\times10^{-5}}\ \text{H}\]

If \(I_1\) changes by 5.0 A within one millisecond, the small coil gets \(({2.0\times10^{-5}})(5000)=0.10\ \text{V}.\)

### 讲解: 互感：几何只需要算一次
线圈 1 的电流产生磁场，磁场穿过线圈 2。整条链都是正比关系，所以 \(\Phi_2=MI_1\text{。}\)\(M\) 只由形状、匝数和相对位置决定，和电流无关。

算出 \(M\) 以后，不管电流怎么变，线圈 2 的电压都是 \(M\,dI_1/dt\text{。}\)方向用楞次定律判断最可靠。

## It works both ways | Purcell 7.7
Now send the current through the *small* coil and look at the large one. This flux is hard to calculate, because the field of the small coil is different at every point. But there is a theorem: the answer is the same \(M.\)

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="170" viewBox="0 0 330 170" role="img" aria-label="Two loops of any shape. A small piece of the first and a small piece of the second at the distance r" font-size="14" fill="var(--ink)"><path d="M30 96C14 34 86 14 118 48S122 150 74 150S36 128 30 96Z" fill="none" stroke="var(--kaki)" stroke-width="3"/><path d="M214 60C236 12 314 28 312 82S274 160 236 140S196 96 214 60Z" fill="none" stroke="var(--move2)" stroke-width="3"/><path d="M124 72L208 86" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="5 4"/><text x="166" y="70" text-anchor="middle" font-size="16"><tspan font-style="italic">r</tspan></text><path d="M120 54L123.7 79.3" stroke="var(--ink)" stroke-width="3.4"/><path d="M125 88L118.8 77.8L128 76.4Z" fill="var(--ink)"/><path d="M207 102L208.5 76.8" stroke="var(--ink)" stroke-width="3.4"/><path d="M209 68L213 79.3L203.7 78.7Z" fill="var(--ink)"/><text x="112" y="88" text-anchor="end" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan><tspan font-weight="700">l</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="220" y="96" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">d</tspan><tspan font-weight="700">l</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="74" y="122" fill="var(--kaki)" text-anchor="middle" font-size="13.5">coil 1</text><text x="262" y="128" fill="var(--move2)" text-anchor="middle" font-size="13.5">coil 2</text></svg>

1. **The flux from the vector potential** (Unit 6, section 8): \(\Phi_2=\oint\mathbf{A}_1\cdot d\mathbf{l}_2.\)
2. **The potential of loop 1:** \(\mathbf{A}_1=\cfrac{\mu_0I_1}{4\pi}\oint\cfrac{d\mathbf{l}_1}{r}.\)
3. **Together:** \(M=\cfrac{\mu_0}{4\pi}\oint\!\!\oint\cfrac{d\mathbf{l}_1\cdot d\mathbf{l}_2}{r}.\) If you exchange the two loops, nothing changes.

!copy Both directions: \(M_{12}=M_{21}\)

So you may always choose the direction that is easy to calculate.

### Worked example: Measuring a current from outside
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="158" viewBox="0 0 300 158" role="img" aria-label="A long wire and next to it a rectangle of length l between the distances a and b" font-size="14" fill="var(--ink)"><path d="M12 24L290 24" fill="none" stroke="var(--kaki)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M51 24L37 29.9L37 18.1Z" fill="var(--kaki)"/><text x="74" y="16" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">I</tspan></text><rect x="110" y="62" width="130" height="72" fill="var(--arrow)" fill-opacity="0.07" stroke="var(--move2)" stroke-width="2.2"/><path d="M120.4 70.4L127.6 77.6M127.6 70.4L120.4 77.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M140.4 70.4L147.6 77.6M147.6 70.4L140.4 77.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M160.4 70.4L167.6 77.6M167.6 70.4L160.4 77.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M180.4 70.4L187.6 77.6M187.6 70.4L180.4 77.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M200.4 70.4L207.6 77.6M207.6 70.4L200.4 77.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M220.4 70.4L227.6 77.6M227.6 70.4L220.4 77.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M120.4 88.4L127.6 95.6M127.6 88.4L120.4 95.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M145.4 88.4L152.6 95.6M152.6 88.4L145.4 95.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M170.4 88.4L177.6 95.6M177.6 88.4L170.4 95.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M195.4 88.4L202.6 95.6M202.6 88.4L195.4 95.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M220.4 88.4L227.6 95.6M227.6 88.4L220.4 95.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M120.4 118.4L127.6 125.6M127.6 118.4L120.4 125.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M154.4 118.4L161.6 125.6M161.6 118.4L154.4 125.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M188.4 118.4L195.6 125.6M195.6 118.4L188.4 125.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M222.4 118.4L229.6 125.6M229.6 118.4L222.4 125.6" fill="none" style="stroke:var(--arrow)" stroke-width="1.5"/><path d="M82 24L82 62M77 24L87 24M77 62L87 62" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="74" y="48" fill="var(--muted)" text-anchor="end" font-size="15"><tspan font-style="italic">a</tspan></text><path d="M262 24L262 134M257 24L267 24M257 134L267 134" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="270" y="84" fill="var(--muted)" font-size="15"><tspan font-style="italic">b</tspan></text><text x="175" y="152" fill="var(--muted)" text-anchor="middle" font-size="15"><tspan font-style="italic">l</tspan></text></svg>



A flat frame with 100 turns lies next to a cable. Its long sides, \(l=20\ \text{cm},\) are parallel to the cable, at the distances \(a=5.0\ \text{cm}\) and \(b=15\ \text{cm}.\) In Unit 6, section 8, the flux through one turn was \(\cfrac{\mu_0Il}{2\pi}\ln\cfrac ba.\) So \(M=(100)({2\times10^{-7}})(0.20)\ln3={4.4\times10^{-6}}\ \text{H}.\)

A current of 10 A that swings with 60 Hz changes at most by \((377)(10)=3800\ \text{A/s}.\) The frame shows 17 mV. In this way you can measure the current in a cable without cutting it.

And backward: when a current in the frame changes by 3800 A/s, the same 17 mV appear along the cable. Without the theorem this would be hard to find.

### 讲解: 两个方向，同一个数
\(M_{12}=M_{21}\text{，}\)和两个线圈的大小、匝数是否相同无关。证明的关键是双重积分里 \(d\mathbf{l}_1\cdot d\mathbf{l}_2/r\) 对两个线圈完全对称。

用处：难算的方向不用算，换成容易的方向。大线圈的磁场在中心附近几乎均匀，所以“大对小”容易；“小对大”直接用同一个结果。

## The transformer | Purcell 7.11
Wind both coils around the same closed iron core. The iron leads nearly all of the flux through both of them (Unit 7, section 5). So every turn, in either coil, has the same flux \(\Phi\) and gets the same voltage \(d\Phi/dt.\)

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="176" viewBox="0 0 330 176" role="img" aria-label="A closed iron core with two coils. The first has many turns, the second has few. The same flux runs through both" font-size="14" fill="var(--ink)"><path d="M92 24L238 24L238 152L92 152ZM124 54L124 122L206 122L206 54Z" fill="var(--muted)" stroke="var(--ink)" stroke-width="1.5" fill-opacity="0.28"/><path d="M86 58.0L130 54.0" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 66.6L130 62.6" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 75.2L130 71.2" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 83.8L130 79.8" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 92.4L130 88.4" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 101.0L130 97.0" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 109.6L130 105.6" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 118.2L130 114.2" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M200 76.0L244 72.0" fill="none" stroke="var(--move2)" stroke-width="2.8"/><path d="M200 85.0L244 81.0" fill="none" stroke="var(--move2)" stroke-width="2.8"/><path d="M200 94.0L244 90.0" fill="none" stroke="var(--move2)" stroke-width="2.8"/><path d="M200 103.0L244 99.0" fill="none" stroke="var(--move2)" stroke-width="2.8"/><path d="M86 58L30 58" fill="none" stroke="var(--kaki)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M86 118.2L30 118.2" fill="none" stroke="var(--kaki)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M244 72L300 72" fill="none" stroke="var(--move2)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M244 99L300 99" fill="none" stroke="var(--move2)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="28" cy="58" r="3.4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="28" cy="118" r="3.4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="302" cy="72" r="3.4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="302" cy="99" r="3.4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/><rect x="108" y="39" width="114" height="98" fill="none" rx="8" style="stroke:var(--arrow)" stroke-width="1.6" stroke-dasharray="7 4"/><path d="M170 39L161 42.8L161 35.2Z" fill="var(--arrow)"/><path d="M160 137L169 133.2L169 140.8Z" fill="var(--arrow)"/><text x="166" y="92" fill="var(--arrow)" text-anchor="middle" font-size="17"><tspan font-style="italic">Φ</tspan></text><text x="28" y="93" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="302" y="62" fill="var(--move2)" text-anchor="middle" font-size="16"><tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="60" y="48" fill="var(--kaki)" text-anchor="middle" font-size="15"><tspan font-style="italic">N</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="268" y="118" fill="var(--move2)" text-anchor="middle" font-size="15"><tspan font-style="italic">N</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text></svg>

The first coil has \(N_1\) of these voltages in series, and the second has \(N_2.\) Divide one by the other:

!copy Transformer: \(\cfrac{V_2}{V_1}=\cfrac{N_2}{N_1}\)

!copy Without losses: \(V_1I_1=V_2I_2\)

More voltage means less current. Power lines use this: a high voltage and a small current on the way, which keeps the heat in the line small (Unit 5, section 5), and a low voltage at home.

A transformer needs a *changing* flux. With a steady current it does nothing. This is the main reason why our power grids use alternating current.

### Worked example: The gray can on the pole
A transformer near a house turns 7200 V into 240 V. This is a ratio of 30 to 1, for example 3000 turns and 100 turns.

When the house draws 100 A, it uses 24 kW. On the other side the current is only \(\cfrac{24000}{7200}=3.3\ \text{A}.\) In a wire of the same resistance, the heat is \(30^2=900\) times smaller. (The numbers are not from Purcell.)

### 讲解: 变压器：每一匝的电压都一样
铁芯让两个线圈共用同一个磁通量，所以每一匝的电压都相同，匝数比就是电压比。

能量守恒：电压升高几倍，电流就减小几倍。远距离输电用高电压、小电流，线路上的热损耗按电流的平方减小。

磁通量必须变化。接上直流电，变压器不工作，这就是电网用交流电的主要原因。

## Common confusions | why each one is tempting
- **“A steady current in coil 1 makes a voltage in coil 2.”** Only a change does. This is what Faraday noticed first: the needle moved only when he switched the current on or off.
- **“A large coil affects a small one more than the small one affects it.”** The same \(M\) works in both directions.
- **“A transformer that raises the voltage gains energy.”** The current falls by the same factor. The power stays the same.
- **“\(M\) is larger for a larger current.”** \(M\) belongs to the coils: their shapes, their turns, their positions, and the iron between them.

## [copy] In your notebook | drawings first, then the why
### Mutual inductance
<svg xmlns="http://www.w3.org/2000/svg" width="238" height="150" viewBox="0 0 270 170" role="img" aria-label="A small ring lies in the middle of a large one. The field of the large ring goes through the small one" font-size="14" fill="var(--ink)"><circle cx="104" cy="86" r="74" fill="none" stroke="var(--kaki)" stroke-width="3.4"/><path d="M110.5 160L97.5 165.5L97.5 154.5Z" fill="var(--kaki)"/><text x="50" y="160" fill="var(--kaki)" text-anchor="end" font-size="15"><tspan font-style="italic">I</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><circle cx="104" cy="86" r="17" fill="var(--arrow)" fill-opacity="0.16" stroke="var(--move2)" stroke-width="3"/><circle cx="98" cy="81" r="2.4" fill="var(--arrow)"/><circle cx="110" cy="81" r="2.4" fill="var(--arrow)"/><circle cx="104" cy="92" r="2.4" fill="var(--arrow)"/><path d="M107 83L151 39" stroke="var(--muted)" stroke-width="1.3"/><path d="M155 35L152.1 42L148 37.9Z" fill="var(--muted)"/><text x="148" y="60" fill="var(--muted)" font-size="14.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="80" y="91" fill="var(--move2)" text-anchor="end" font-size="14.5" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">R</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="196" y="40" fill="var(--kaki)" font-size="13">coil 1:</text><text x="196" y="56" fill="var(--kaki)" font-size="13">sends</text><text x="196" y="100" fill="var(--move2)" font-size="13">coil 2:</text><text x="196" y="116" fill="var(--move2)" font-size="13">receives</text></svg>

definition :: \(M=\Phi_2/I_1,\) in henry
voltage :: \(\mathcal E_2=-M\,dI_1/dt\)
both ways :: \(M_{12}=M_{21}{:}\) take the easy direction

### Transformer
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="155" viewBox="0 0 330 176" role="img" aria-label="A closed iron core with two coils. The first has many turns, the second has few. The same flux runs through both" font-size="14" fill="var(--ink)"><path d="M92 24L238 24L238 152L92 152ZM124 54L124 122L206 122L206 54Z" fill="var(--muted)" stroke="var(--ink)" stroke-width="1.5" fill-opacity="0.28"/><path d="M86 58.0L130 54.0" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 66.6L130 62.6" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 75.2L130 71.2" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 83.8L130 79.8" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 92.4L130 88.4" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 101.0L130 97.0" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 109.6L130 105.6" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M86 118.2L130 114.2" fill="none" stroke="var(--kaki)" stroke-width="2.8"/><path d="M200 76.0L244 72.0" fill="none" stroke="var(--move2)" stroke-width="2.8"/><path d="M200 85.0L244 81.0" fill="none" stroke="var(--move2)" stroke-width="2.8"/><path d="M200 94.0L244 90.0" fill="none" stroke="var(--move2)" stroke-width="2.8"/><path d="M200 103.0L244 99.0" fill="none" stroke="var(--move2)" stroke-width="2.8"/><path d="M86 58L30 58" fill="none" stroke="var(--kaki)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M86 118.2L30 118.2" fill="none" stroke="var(--kaki)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M244 72L300 72" fill="none" stroke="var(--move2)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M244 99L300 99" fill="none" stroke="var(--move2)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="28" cy="58" r="3.4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="28" cy="118" r="3.4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="302" cy="72" r="3.4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="302" cy="99" r="3.4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/><rect x="108" y="39" width="114" height="98" fill="none" rx="8" style="stroke:var(--arrow)" stroke-width="1.6" stroke-dasharray="7 4"/><path d="M170 39L161 42.8L161 35.2Z" fill="var(--arrow)"/><path d="M160 137L169 133.2L169 140.8Z" fill="var(--arrow)"/><text x="166" y="92" fill="var(--arrow)" text-anchor="middle" font-size="17"><tspan font-style="italic">Φ</tspan></text><text x="28" y="93" fill="var(--kaki)" text-anchor="middle" font-size="16"><tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="302" y="62" fill="var(--move2)" text-anchor="middle" font-size="16"><tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="60" y="48" fill="var(--kaki)" text-anchor="middle" font-size="15"><tspan font-style="italic">N</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="268" y="118" fill="var(--move2)" text-anchor="middle" font-size="15"><tspan font-style="italic">N</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text></svg>

idea :: same flux, so the same voltage in every turn
voltage :: \(V_2/V_1=N_2/N_1\)
current :: the other way around
needs :: a changing current

## [practice] Check yourself | try first, then open the answer

? Two coils have the mutual inductance 50 mH. The current in the first one falls from 2.0 A to zero. What voltage appears in the second, if this takes (a) 10 ms, (b) 10 μs? | fast changes, high voltages
: (a) \(M\,\cfrac{\Delta I}{\Delta t}=(0.050)\cfrac{2.0}{0.010}=10\ \text{V}.\)

(b) A thousand times faster: 10,000 V. The ignition coil of a gasoline engine makes its sparks in this way.

**思路** 电压由变化的快慢决定。把一个不大的电流突然切断，就能得到上万伏。

? A short coil with \(N_1\) turns and the radius \(a_1\) sits in the middle of a long coil with \(n_2\) turns per meter. Both have the same axis. (a) Find \(M.\) Which direction is easy? (b) Calculate it for \(N_1=300,\) \(a_1=1.0\ \text{cm}\) and 2000 turns per meter. (c) Does the radius of the long coil matter? | Purcell 7.9, a coil inside a coil
: (a) Send the current through the *long* coil. Its field is uniform, \(B=\mu_0n_2I_2.\) Every turn of the short coil has the flux \(B\pi a_1^2.\) So \(M=\mu_0n_2N_1\pi a_1^2.\)

(b) The area is \(\pi(0.010)^2={3.1\times10^{-4}}\ \text{m}^2,\) and \(\mu_0(2000)(300)=0.75.\) The product is \({2.4\times10^{-4}}\ \text{H},\) or 0.24 mH.

(c) No. The field of a long coil does not depend on its radius. Only the area of the inner coil counts.

**思路** 让电流通过“磁场简单”的那个线圈，再去数另一个线圈的磁通量。

? Two equal rings with the radius \(a\) stand on the same axis, a large distance \(z\) apart. (a) Find their mutual inductance. (b) By which factor does it fall when the distance doubles? What does this mean for a wireless charger? | Purcell 7.35, two rings far apart
: (a) Far away on its axis, the first ring makes the field \(\cfrac{\mu_0Ia^2}{2z^3}.\) Times the area \(\pi a^2\) this is the flux. So \(M=\cfrac{\mu_0\pi a^4}{2z^3}.\)

(b) By a factor of 8. A charger can send energy without a wire, but only when the two coils are very close together.

**思路** 远处的圆环就是磁偶极子，磁场按 \(1/z^3\) 减小，所以无线充电必须贴得很近。

? Use \(M_{12}=M_{21}\) to find the field of a small ring in its own plane, far away. A small ring with the radius \(b\) and the current \(I\) lies in the middle of a very large ring with the radius \(R.\) (a) How much flux does the small ring send through the large one? (b) Make the large ring a little larger. What does the change of the flux tell you about the field at the distance \(R?\) | Purcell 7.38, a trick with two rings · harder
: (a) The other direction is easy: a current in the large ring makes the field \(\mu_0I/2R\) in its middle. This goes through the area \(\pi b^2,\) so \(M=\mu_0\pi b^2/2R.\) By the theorem the small ring sends the flux \(\Phi=MI=\cfrac{\mu_0\pi b^2I}{2R}\) through the large one.

(b) If \(R\) grows by \(dR,\) the flux changes by \(-\cfrac{\mu_0\pi b^2I}{2R^2}\,dR.\) This is the field times the narrow ring of area \(2\pi R\,dR.\) So \[B=-\frac{\mu_0b^2I}{4R^3}\] With the moment \(m=I\pi b^2\) this is \(-\cfrac{\mu_0}{4\pi}\cfrac{m}{R^3},\) the dipole field of Unit 7. The minus sign says that it points against \(\mathbf{m}\) there.

**思路** 小环的磁通量在环内向上，环外的磁感线向下绕回来。大环越大，包进来的“向下的线”越多，总磁通量就越小。
