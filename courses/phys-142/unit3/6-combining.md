# Combining capacitors | Purcell 3.6 and Problem 3.18 · parallel, series, and what happens when you connect them

## Same voltage, or same charge | Purcell Problem 3.18
From outside, a group of capacitors behaves like a single one. To find its size, ask what the members have in common: the voltage or the charge.

<figure class="fig"><div class="figgrid"><div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="330" height="150" viewBox="0 0 330 150" role="img" aria-label="Two capacitors in parallel across a battery. Both have the voltage V" font-size="14" fill="var(--ink)"><path d="M44 22H262M44 128H262" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="M44 22L44 70" stroke="var(--ink)" stroke-width="1.7"/><path d="M44 80L44 128" stroke="var(--ink)" stroke-width="1.7"/><path d="M29 70L59 70" stroke="var(--ink)" stroke-width="2"/><path d="M36 80L52 80" stroke="var(--ink)" stroke-width="4"/><text x="24" y="80" text-anchor="end" font-size="15"><tspan font-style="italic">V</tspan></text><path d="M154 22L154 68" stroke="var(--ink)" stroke-width="1.7"/><path d="M154 82L154 128" stroke="var(--ink)" stroke-width="1.7"/><path d="M132 68L176 68" stroke="var(--kaki)" stroke-width="3.4"/><path d="M132 82L176 82" style="stroke:var(--arrow)" stroke-width="3.4"/><text x="182" y="80" font-size="15"><tspan font-style="italic">C</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="129" y="65" fill="var(--kaki)" text-anchor="end" font-size="13">+<tspan font-style="italic">Q</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="129" y="95" fill="var(--arrow)" text-anchor="end" font-size="13">−<tspan font-style="italic">Q</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><path d="M262 22L262 68" stroke="var(--ink)" stroke-width="1.7"/><path d="M262 82L262 128" stroke="var(--ink)" stroke-width="1.7"/><path d="M240 68L284 68" stroke="var(--kaki)" stroke-width="3.4"/><path d="M240 82L284 82" style="stroke:var(--arrow)" stroke-width="3.4"/><text x="290" y="80" font-size="15"><tspan font-style="italic">C</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="237" y="65" fill="var(--kaki)" text-anchor="end" font-size="13">+<tspan font-style="italic">Q</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="237" y="95" fill="var(--arrow)" text-anchor="end" font-size="13">−<tspan font-style="italic">Q</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><circle cx="154" cy="22" r="3" fill="var(--ink)"/><circle cx="154" cy="128" r="3" fill="var(--ink)"/></svg><div class="lab"><strong>Parallel:</strong> the same voltage; the charges add</div></div><div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="330" height="176" viewBox="0 0 330 176" role="img" aria-label="Two capacitors in series across a battery. The lower plate of the first and the upper plate of the second form one isolated neutral conductor, so both carry the same charge" font-size="14" fill="var(--ink)"><path d="M60 14H190M60 162H190" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="M60 14L60 83" stroke="var(--ink)" stroke-width="1.7"/><path d="M60 93L60 162" stroke="var(--ink)" stroke-width="1.7"/><path d="M45 83L75 83" stroke="var(--ink)" stroke-width="2"/><path d="M52 93L68 93" stroke="var(--ink)" stroke-width="4"/><text x="40" y="93" text-anchor="end" font-size="15"><tspan font-style="italic">V</tspan></text><path d="M190 14L190 44" stroke="var(--ink)" stroke-width="1.7"/><path d="M190 58L190 88" stroke="var(--ink)" stroke-width="1.7"/><path d="M168 44L212 44" stroke="var(--kaki)" stroke-width="3.4"/><path d="M168 58L212 58" style="stroke:var(--arrow)" stroke-width="3.4"/><text x="218" y="56" font-size="15"><tspan font-style="italic">C</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="165" y="41" fill="var(--kaki)" text-anchor="end" font-size="13">+<tspan font-style="italic">Q</tspan></text><text x="165" y="71" fill="var(--arrow)" text-anchor="end" font-size="13">−<tspan font-style="italic">Q</tspan></text><path d="M190 88L190 118" stroke="var(--ink)" stroke-width="1.7"/><path d="M190 132L190 162" stroke="var(--ink)" stroke-width="1.7"/><path d="M168 118L212 118" stroke="var(--kaki)" stroke-width="3.4"/><path d="M168 132L212 132" style="stroke:var(--arrow)" stroke-width="3.4"/><text x="218" y="130" font-size="15"><tspan font-style="italic">C</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="165" y="115" fill="var(--kaki)" text-anchor="end" font-size="13">+<tspan font-style="italic">Q</tspan></text><text x="165" y="145" fill="var(--arrow)" text-anchor="end" font-size="13">−<tspan font-style="italic">Q</tspan></text><rect x="138" y="54" width="76.5" height="68" fill="none" rx="6" stroke="var(--move2)" stroke-width="1.7" stroke-dasharray="5 4"/><text x="250" y="85" fill="var(--move2)" font-size="13">isolated:</text><text x="250" y="102" fill="var(--move2)" font-size="13">total 0</text></svg><div class="lab"><strong>Series:</strong> the same charge; the voltages add</div></div></div></figure>

In **parallel**, both sit across the same voltage, and their charges add: \(Q=(C_1+C_2)V.\) It is as if you had made the plates larger.

In **series**, look at the two inner plates and the wire between them. Together they are one isolated conductor that started out neutral. So its two ends carry \(-Q\) and \(+Q,\) and both capacitors hold the same charge. Now the voltages add: \(V=Q/C_1+Q/C_2.\) The total capacitance is smaller than either one, as if you had made the gap wider.

!copy Parallel: \(C=C_1+C_2+\cdots\)

!copy Series: \(\cfrac1C=\cfrac1{C_1}+\cfrac1{C_2}+\cdots\)

### Worked example: 2 μF in parallel with a series pair of 3 μF and 6 μF
Start with the inner group. For the pair in series \(\frac13+\frac16=\frac12,\) so it acts as 2 μF. This is less than either of the two.

The pair sits in parallel with the first capacitor, so now you add: 2 μF and 2 μF make **4 μF**.

### 讲解: 并联电压相同，串联电荷相同
不要死记公式，记住两条物理事实：**并联电压相同，串联电荷相同**。

串联“电荷相同”的理由值得想一遍：中间两块极板加上连接它们的导线，是一个孤立的导体，原来不带电，接上电源后总电荷仍然是零。所以一边是 \(-Q\text{，}\)另一边一定是 \(+Q\text{。}\)

并联时电容相加，相当于极板面积相加；串联时倒数相加，相当于间距相加。串联后的总电容比其中任何一个都小。

## Connecting charged capacitors | Purcell Exercise 3.66
Connect two charged capacitors, and charge flows from one to the other. Where does it stop? Two facts decide: charge cannot disappear, and it flows until the voltages are equal.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="150" viewBox="0 0 330 150" role="img" aria-label="A charged capacitor and an empty one joined at the bottom, with an open switch between their top plates" font-size="14" fill="var(--ink)"><path d="M92 22H142M188 22H238M92 128H238" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="M142 22L182 4" stroke="var(--ink)" stroke-width="2"/><circle cx="142" cy="22" r="3" fill="var(--ink)"/><circle cx="188" cy="22" r="3" fill="var(--ink)"/><path d="M92 22L92 68" stroke="var(--ink)" stroke-width="1.7"/><path d="M92 82L92 128" stroke="var(--ink)" stroke-width="1.7"/><path d="M70 68L114 68" stroke="var(--kaki)" stroke-width="3.4"/><path d="M70 82L114 82" style="stroke:var(--arrow)" stroke-width="3.4"/><text x="120" y="80" font-size="15"><tspan font-style="italic">C</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="67" y="65" fill="var(--kaki)" text-anchor="end" font-size="13">+<tspan font-style="italic">Q</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="67" y="95" fill="var(--arrow)" text-anchor="end" font-size="13">−<tspan font-style="italic">Q</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><path d="M238 22L238 68" stroke="var(--ink)" stroke-width="1.7"/><path d="M238 82L238 128" stroke="var(--ink)" stroke-width="1.7"/><path d="M216 68L260 68" stroke="var(--muted)" stroke-width="3.4"/><path d="M216 82L260 82" stroke="var(--muted)" stroke-width="3.4"/><text x="266" y="80" font-size="15"><tspan font-style="italic">C</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="204" y="80" fill="var(--muted)" text-anchor="end" font-size="14">0</text></svg>
!cap When the switch closes, the two upper plates become one conductor. The charge on it cannot leave.

1. **Charge is conserved** on the connected plates. Count it with its sign: a capacitor connected the other way round brings the opposite sign.
2. **The voltages become equal.** Charge flows until they are.
3. **So** the final \(V\) is the total charge on the joined plates divided by \(C_1+C_2.\)
4. **Compare the energies.** Some is lost unless the voltages were equal from the start. It heats the wire and makes sparks.

!copy \(V=\cfrac{Q_1+Q_2}{C_1+C_2}\) after joining; energy is **not** conserved

### Worked example: Two equal capacitors, one charged to \(V_0,\) the other empty
The charge on the joined plates stays \(CV_0,\) but now it can spread over \(2C.\) So the voltage is \(V=V_0/2.\)

The energy falls from \(\frac12CV_0^2\) to \(\frac12(2C)(V_0/2)^2=\frac14CV_0^2.\) Half is lost, however good the wire is.

### 讲解: 电荷守恒，能量不守恒
开关合上之后，相连的两块上极板变成同一个导体，总电荷跑不掉，这是**电荷守恒**。电荷会一直流动，直到两个电容器电压相等，这是**末态条件**。两条合起来就能求出末态。

能量却会减少。电荷是从高电势流到低电势的，减少的电势能变成导线里的热和火花。换一根电阻更小的导线，电流更大、时间更短，损失的总量却不变，因为它只由初态和末态决定。

如果把第二个电容器反过来接，它的电荷要带上相反的符号，总电荷就是两者之差。

## Several conductors | Purcell 3.6
With three or more conductors, each one influences all the others. The charges then depend on all the potentials. They do so linearly: \(Q_1=C_{11}\phi_1+C_{12}\phi_2+\cdots,\) and so on for every conductor, with \(\phi=0\) at infinity.

The **coefficients of capacitance** \(C_{11},\) \(C_{12}\) and so on depend only on the geometry, and \(C_{12}=C_{21}.\) An ordinary capacitor is the special case of two conductors with \(Q_1=-Q_2.\)

### 讲解: 了解即可
多导体的“电容系数”在 Purcell 3.6 节，知道电荷和电势之间是线性关系、系数矩阵对称就够了，具体计算很少用到。

## Common confusions | why each one is tempting
- **“Capacitors in series add up, like resistors.”** It is the other way round. In series the gaps add, and a wider gap holds less charge per volt.
- **“In series each one gets the same voltage.”** Each one has the same *charge*. The smaller capacitor takes the larger voltage.
- **“Energy is conserved when I join two capacitors.”** Charge is. Some energy heats the wire, however good the wire is.
- **“Just add the charges.”** Add them with their signs. A capacitor that is connected the other way round brings the opposite sign.

## [copy] In your notebook | drawings first, then the why
### Parallel and series
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="155" viewBox="0 0 330 176" role="img" aria-label="Two capacitors in series across a battery. The lower plate of the first and the upper plate of the second form one isolated neutral conductor, so both carry the same charge" font-size="14" fill="var(--ink)"><path d="M60 14H190M60 162H190" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="M60 14L60 83" stroke="var(--ink)" stroke-width="1.7"/><path d="M60 93L60 162" stroke="var(--ink)" stroke-width="1.7"/><path d="M45 83L75 83" stroke="var(--ink)" stroke-width="2"/><path d="M52 93L68 93" stroke="var(--ink)" stroke-width="4"/><text x="40" y="93" text-anchor="end" font-size="15"><tspan font-style="italic">V</tspan></text><path d="M190 14L190 44" stroke="var(--ink)" stroke-width="1.7"/><path d="M190 58L190 88" stroke="var(--ink)" stroke-width="1.7"/><path d="M168 44L212 44" stroke="var(--kaki)" stroke-width="3.4"/><path d="M168 58L212 58" style="stroke:var(--arrow)" stroke-width="3.4"/><text x="218" y="56" font-size="15"><tspan font-style="italic">C</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="165" y="41" fill="var(--kaki)" text-anchor="end" font-size="13">+<tspan font-style="italic">Q</tspan></text><text x="165" y="71" fill="var(--arrow)" text-anchor="end" font-size="13">−<tspan font-style="italic">Q</tspan></text><path d="M190 88L190 118" stroke="var(--ink)" stroke-width="1.7"/><path d="M190 132L190 162" stroke="var(--ink)" stroke-width="1.7"/><path d="M168 118L212 118" stroke="var(--kaki)" stroke-width="3.4"/><path d="M168 132L212 132" style="stroke:var(--arrow)" stroke-width="3.4"/><text x="218" y="130" font-size="15"><tspan font-style="italic">C</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="165" y="115" fill="var(--kaki)" text-anchor="end" font-size="13">+<tspan font-style="italic">Q</tspan></text><text x="165" y="145" fill="var(--arrow)" text-anchor="end" font-size="13">−<tspan font-style="italic">Q</tspan></text><rect x="138" y="54" width="76.5" height="68" fill="none" rx="6" stroke="var(--move2)" stroke-width="1.7" stroke-dasharray="5 4"/><text x="250" y="85" fill="var(--move2)" font-size="13">isolated:</text><text x="250" y="102" fill="var(--move2)" font-size="13">total 0</text></svg>

parallel :: same \(V,\) charges add: \(C=C_1+C_2\)
series :: same \(Q,\) voltages add: \(\cfrac1C=\cfrac1{C_1}+\cfrac1{C_2}\)
why same \(Q\) :: the middle piece is isolated and neutral

### Joining charged capacitors
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="132" viewBox="0 0 330 150" role="img" aria-label="A charged capacitor and an empty one joined at the bottom, with an open switch between their top plates" font-size="14" fill="var(--ink)"><path d="M92 22H142M188 22H238M92 128H238" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="M142 22L182 4" stroke="var(--ink)" stroke-width="2"/><circle cx="142" cy="22" r="3" fill="var(--ink)"/><circle cx="188" cy="22" r="3" fill="var(--ink)"/><path d="M92 22L92 68" stroke="var(--ink)" stroke-width="1.7"/><path d="M92 82L92 128" stroke="var(--ink)" stroke-width="1.7"/><path d="M70 68L114 68" stroke="var(--kaki)" stroke-width="3.4"/><path d="M70 82L114 82" style="stroke:var(--arrow)" stroke-width="3.4"/><text x="120" y="80" font-size="15"><tspan font-style="italic">C</tspan><tspan dy="0.28em" font-size="75%">1</tspan></text><text x="67" y="65" fill="var(--kaki)" text-anchor="end" font-size="13">+<tspan font-style="italic">Q</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="67" y="95" fill="var(--arrow)" text-anchor="end" font-size="13">−<tspan font-style="italic">Q</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><path d="M238 22L238 68" stroke="var(--ink)" stroke-width="1.7"/><path d="M238 82L238 128" stroke="var(--ink)" stroke-width="1.7"/><path d="M216 68L260 68" stroke="var(--muted)" stroke-width="3.4"/><path d="M216 82L260 82" stroke="var(--muted)" stroke-width="3.4"/><text x="266" y="80" font-size="15"><tspan font-style="italic">C</tspan><tspan dy="0.28em" font-size="75%">2</tspan></text><text x="204" y="80" fill="var(--muted)" text-anchor="end" font-size="14">0</text></svg>

conserved :: charge on the joined plates, with signs
final :: one voltage, \(V=\cfrac{Q_1+Q_2}{C_1+C_2}\)
energy :: drops; heats the wire
equal pair :: half is lost

## [practice] Check yourself | try first, then open the answer

? \(C_1=2\ \mu\text{F}\) is connected in parallel with a series pair \(C_2=3\ \mu\text{F},\) \(C_3=6\ \mu\text{F},\) and the combination is put across \(12\ \text{V}.\) Find the total capacitance, each capacitor's charge and voltage, and the total energy. | the worked example, with a battery
: The series pair acts as \(2\ \mu\text{F},\) because \(\frac13+\frac16=\frac12.\) With \(C_1\) in parallel the total is \(4\ \mu\text{F}.\)

\(C_1\) has the full 12 V, so it holds \(24\ \mu\text{C}.\) The pair also has 12 V and acts as \(2\ \mu\text{F},\) so \(C_2\) and \(C_3\) both hold \(24\ \mu\text{C}.\) Their voltages are \(24/3=8\) V and \(24/6=4\) V, together 12 V.

The energy is \(\frac12(4\ \mu\text{F})(12\ \text{V})^2=288\ \mu\text{J}.\) Check by adding the parts: \(144+96+48=288.\)

**思路** 串联的两个电容电荷相同，电压按电容的**反比**分配：小电容分到大电压。最后用每个电容的能量相加核对总能量。

? A 2.0 μF capacitor is charged to 12 V and disconnected. (a) It is joined to an empty 4.0 μF capacitor. Find the final voltage and the energy lost. (b) Instead, the 4.0 μF capacitor was first charged to 6.0 V and then connected with its **negative** plate to the positive plate of the other. Find the final voltage. | Purcell 3.66
: (a) The charge is \(24\ \mu\text{C},\) now on \(6.0\ \mu\text{F}{:}\) \(V=4.0\) V. The energy was \(\frac12(2.0)(12)^2=144\ \mu\text{J}\) and is now \(\frac12(6.0)(4.0)^2=48\ \mu\text{J}.\) So \(96\ \mu\text{J}\) is lost.

(b) The second capacitor also holds \(24\ \mu\text{C},\) with the opposite sign on the joined plates. The total is zero, so \(V=0\) and all the energy is lost.

? An endless ladder is built from equal capacitors \(C,\) as in the drawing. Find the capacitance between the two terminals. | series and parallel, without end · harder

<svg xmlns="http://www.w3.org/2000/svg" width="240" height="122" viewBox="0 0 240 122" role="img" aria-label="An endless ladder of equal capacitors. In each cell one capacitor lies in the upper line and one connects the upper line to the lower one" font-size="14" fill="var(--ink)"><path d="M14 100H206" fill="none" stroke="var(--ink)" stroke-width="1.7"/><circle cx="14" cy="30" r="3.4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="14" cy="100" r="3.4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/><path d="M18 30L45 30" stroke="var(--ink)" stroke-width="1.7"/><path d="M45 16L45 44" stroke="var(--move)" stroke-width="3"/><path d="M55 16L55 44" stroke="var(--move)" stroke-width="3"/><path d="M55 30L94 30" stroke="var(--ink)" stroke-width="1.7"/><path d="M94 30L94 60" stroke="var(--ink)" stroke-width="1.7"/><path d="M94 70L94 100" stroke="var(--ink)" stroke-width="1.7"/><path d="M80 60L108 60" stroke="var(--move)" stroke-width="3"/><path d="M80 70L108 70" stroke="var(--move)" stroke-width="3"/><text x="75" y="71" text-anchor="end" font-size="15"><tspan font-style="italic">C</tspan></text><text x="61" y="20" font-size="15"><tspan font-style="italic">C</tspan></text><path d="M94 30L121 30" stroke="var(--ink)" stroke-width="1.7"/><path d="M121 16L121 44" stroke="var(--move)" stroke-width="3"/><path d="M131 16L131 44" stroke="var(--move)" stroke-width="3"/><path d="M131 30L170 30" stroke="var(--ink)" stroke-width="1.7"/><path d="M170 30L170 60" stroke="var(--ink)" stroke-width="1.7"/><path d="M170 70L170 100" stroke="var(--ink)" stroke-width="1.7"/><path d="M156 60L184 60" stroke="var(--move)" stroke-width="3"/><path d="M156 70L184 70" stroke="var(--move)" stroke-width="3"/><text x="151" y="71" text-anchor="end" font-size="15"><tspan font-style="italic">C</tspan></text><text x="137" y="20" font-size="15"><tspan font-style="italic">C</tspan></text><path d="M170 30L206 30" stroke="var(--ink)" stroke-width="1.7"/><text x="214" y="70" font-size="20">…</text></svg>

: Cut off the first cell. What is left is the same endless ladder, with the same capacitance \(X.\) So \(X\) is \(C\) in series with the parallel pair \(C+X{:}\) \[\frac1X=\frac1C+\frac{1}{C+X}\]

Multiply out: \(X^2+CX-C^2=0.\) The positive root is \(X=\cfrac{\sqrt5-1}{2}\,C=0.62\,C.\)

**思路** “无穷多级”的题都用这个想法：去掉一级，剩下的还是它自己。第 5 单元的电阻梯子也这样解。
