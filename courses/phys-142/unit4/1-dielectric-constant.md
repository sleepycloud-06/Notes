=== Part 1 · Purcell 10.1–10.7 | Dipoles and polarization

# The dielectric constant | Purcell 10.1 and 10.8 · what an insulator does to a capacitor

## A factor on the capacitance | Purcell 10.1
Slide a sheet of glass between the plates of a charged capacitor, without letting any charge escape. The voltage drops. Pull the glass out again, and the voltage comes back.

<svg xmlns="http://www.w3.org/2000/svg" width="340" height="156" viewBox="0 0 340 156" role="img" aria-label="The same charge on the same plates, without and with an insulator between them. With the insulator the field is weaker and the voltage is lower by the factor kappa" font-size="14" fill="var(--ink)"><rect x="18" y="22" width="126" height="8" fill="var(--kaki)"/><rect x="18" y="114" width="126" height="8" fill="var(--arrow)"/><path d="M29.9 33L29.9 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M29.9 111L26.5 103L33.3 103Z" fill="var(--move)"/><path d="M44.5 33L44.5 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M44.5 111L41.1 103L47.9 103Z" fill="var(--move)"/><path d="M59.1 33L59.1 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M59.1 111L55.7 103L62.5 103Z" fill="var(--move)"/><path d="M73.7 33L73.7 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M73.7 111L70.3 103L77.1 103Z" fill="var(--move)"/><path d="M88.3 33L88.3 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M88.3 111L84.9 103L91.7 103Z" fill="var(--move)"/><path d="M102.9 33L102.9 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M102.9 111L99.5 103L106.3 103Z" fill="var(--move)"/><path d="M117.5 33L117.5 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M117.5 111L114.1 103L120.9 103Z" fill="var(--move)"/><path d="M132.1 33L132.1 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M132.1 111L128.7 103L135.5 103Z" fill="var(--move)"/><text x="81" y="17" fill="var(--kaki)" text-anchor="middle" font-size="13">+<tspan font-style="italic">Q</tspan></text><text x="81" y="146" text-anchor="middle">voltage <tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><rect x="196" y="22" width="126" height="8" fill="var(--kaki)"/><rect x="196" y="114" width="126" height="8" fill="var(--arrow)"/><rect x="200" y="31" width="118" height="82" fill="var(--plum)" fill-opacity="0.14" stroke="var(--plum)" stroke-width="1.5"/><path d="M217 33L217 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M217 111L213.6 103L220.4 103Z" fill="var(--move)"/><path d="M259 33L259 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M259 111L255.6 103L262.4 103Z" fill="var(--move)"/><path d="M301 33L301 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M301 111L297.6 103L304.4 103Z" fill="var(--move)"/><text x="259" y="17" fill="var(--kaki)" text-anchor="middle" font-size="13">+<tspan font-style="italic">Q</tspan></text><text x="259" y="146" text-anchor="middle">voltage <tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">0</tspan><tspan dy="-0.21em">/</tspan><tspan font-style="italic">κ</tspan></text></svg>
!cap The same charge on the same plates. The insulator weakens the field, and the voltage with it.

The glass weakens the field. With the charge on the plates fixed, field and voltage drop to \(1/\kappa\) of what they were. If a battery holds the voltage instead, the field stays at \(V/s\), and the plates take \(\kappa\) times as much charge. Either way, \(C=Q/V\) grows by the same factor.

This factor \(\kappa\) is the **dielectric constant** of the material, and an insulator used in this way is called a **dielectric**. For vacuum \(\kappa=1\), and every material has more.

!copy \(C=\kappa\,C_0\), with \(C_0\) the capacitance in vacuum

Some values of \(\kappa\) from Purcell Table 10.1, at 20 °C except for the gases:

- **Gases** (0 °C, 1 atm): air 1.00059, methane 1.00088.
- **Nonpolar liquids and solids:** benzene 2.28, polyethylene 2.25–2.3.
- **Other solids:** Pyrex glass 4.00, sodium chloride 6.12, silicon 11.7.
- **Polar liquids:** methanol 33.6, water 80.4.

### 讲解: 水是一个惊人的例外
介电常数是一个纯数，真空是 1，所有材料都大于 1。气体只比 1 大一点点，因为气体里大部分是空的；一般的固体和液体在 2 到 6 之间；水是一个惊人的例外，约为 80。第 3 节会解释原因：水分子本身就是一个很强的偶极子。

两种实验说法是一回事：电荷不变（断开电源）时，放进电介质，电压降为 \(1/\kappa\)；电压不变（接着电池）时，放进电介质，极板上的电荷增为 \(\kappa\) 倍。两种情况下 \(C=Q/V\) 都变成 \(\kappa\) 倍。

知道了一种材料的 \(\kappa\)，任何由导体和这种材料组成的静电问题都能预测，不只是平行板电容器。

## Partly filled capacitors | Purcell 10.8
Often the insulator fills only a part of the gap. Then cut the capacitor into simpler ones, and combine them as in Unit 3.

<figure class="fig"><div class="figgrid"><div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="280" height="128" viewBox="0 0 280 128" role="img" aria-label="A dielectric layer of thickness t on one plate and an air gap above it" font-size="14" fill="var(--ink)"><rect x="40" y="16" width="170" height="8" fill="var(--kaki)"/><rect x="40" y="104" width="170" height="8" fill="var(--arrow)"/><rect x="40" y="60" width="170" height="43" fill="var(--plum)" fill-opacity="0.14" stroke="var(--plum)" stroke-width="1.5"/><text x="125" y="86" fill="var(--plum)" text-anchor="middle" font-size="16"><tspan font-style="italic">κ</tspan></text><path d="M224 60L224 104M219 60L229 60M219 104L229 104" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="232" y="87" fill="var(--muted)"><tspan font-style="italic">t</tspan></text><path d="M224 24L224 60M219 24L229 24M219 60L229 60" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="232" y="46" fill="var(--muted)"><tspan font-style="italic">s</tspan> − <tspan font-style="italic">t</tspan></text></svg><div class="lab"><strong>In layers:</strong> same charge, voltages add</div></div><div class="cell"><svg xmlns="http://www.w3.org/2000/svg" width="280" height="128" viewBox="0 0 280 128" role="img" aria-label="A dielectric that fills one half of the area over the full gap" font-size="14" fill="var(--ink)"><rect x="40" y="16" width="170" height="8" fill="var(--kaki)"/><rect x="40" y="104" width="170" height="8" fill="var(--arrow)"/><rect x="40" y="25" width="85" height="78" fill="var(--plum)" fill-opacity="0.14" stroke="var(--plum)" stroke-width="1.5"/><text x="82" y="69" fill="var(--plum)" text-anchor="middle" font-size="16"><tspan font-style="italic">κ</tspan></text><text x="168" y="69" fill="var(--muted)" text-anchor="middle">air</text><path d="M224 24L224 104M219 24L229 24M219 104L229 104" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="232" y="68" fill="var(--muted)"><tspan font-style="italic">s</tspan></text></svg><div class="lab"><strong>Side by side:</strong> same voltage, charges add</div></div></div></figure>

In layers, the two parts are in series: they hold the same charge, and their voltages add. A layer of thickness \(t\) counts like a vacuum gap of thickness \(t/\kappa\). Side by side, the two parts are in parallel: they have the same voltage, and you add the capacitances.

Why are you allowed to cut? The boundary between two flat layers is at one potential. A thin metal foil placed there would change nothing, and with the foil you have two separate capacitors.

### Worked example: A thin air layer spoils a good dielectric
A gap of 1.0 mm holds 0.90 mm of a material with \(\kappa=80\) and 0.10 mm of air. Measured in vacuum thickness, the material counts only \(0.90/80=0.011\,\mathrm{mm}\). Together with the air this is 0.111 mm.

So \(C\) is \(1.0/0.111=9\) times \(C_0\), not 80 times. And since both layers hold the same charge, 90% of the voltage sits across the thin layer of air.

### 讲解: 分层是串联，并排是并联
先看电荷和电压怎么分配。**分层**时，两层夹在同一对极板之间，极板上的自由电荷只有一份，两层的电压相加，所以是串联。**并排**时，两部分的电压相同，电荷相加，所以是并联。

分层时有一个好用的说法：厚度为 \(t\) 的介质层，相当于厚度为 \(t/\kappa\) 的真空层。把所有层都换算成真空厚度，加起来代进 \(\epsilon_0A/s\) 就行。金属片相当于 \(\kappa\to\infty\)，等效厚度为零，和第 3 单元练习 7.4 的结果一致。

## Common confusions | why each one is tempting
- **“A dielectric always weakens the field by the factor \(\kappa\).”** Only if the charge is fixed. With a battery connected, \(E=V/s\) stays the same, and the charge grows.
- **“Half filled means half the effect.”** It depends on how the gap is filled. Treat the parts as capacitors in series or in parallel.
- **“The insulator brings extra charge.”** It is neutral before and after. Its charges only shift a little.

## [copy] In your notebook | drawings first, then the why
### Dielectric constant
<svg xmlns="http://www.w3.org/2000/svg" width="299" height="137" viewBox="0 0 340 156" role="img" aria-label="The same charge on the same plates, without and with an insulator between them. With the insulator the field is weaker and the voltage is lower by the factor kappa" font-size="14" fill="var(--ink)"><rect x="18" y="22" width="126" height="8" fill="var(--kaki)"/><rect x="18" y="114" width="126" height="8" fill="var(--arrow)"/><path d="M29.9 33L29.9 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M29.9 111L26.5 103L33.3 103Z" fill="var(--move)"/><path d="M44.5 33L44.5 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M44.5 111L41.1 103L47.9 103Z" fill="var(--move)"/><path d="M59.1 33L59.1 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M59.1 111L55.7 103L62.5 103Z" fill="var(--move)"/><path d="M73.7 33L73.7 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M73.7 111L70.3 103L77.1 103Z" fill="var(--move)"/><path d="M88.3 33L88.3 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M88.3 111L84.9 103L91.7 103Z" fill="var(--move)"/><path d="M102.9 33L102.9 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M102.9 111L99.5 103L106.3 103Z" fill="var(--move)"/><path d="M117.5 33L117.5 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M117.5 111L114.1 103L120.9 103Z" fill="var(--move)"/><path d="M132.1 33L132.1 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M132.1 111L128.7 103L135.5 103Z" fill="var(--move)"/><text x="81" y="17" fill="var(--kaki)" text-anchor="middle" font-size="13">+<tspan font-style="italic">Q</tspan></text><text x="81" y="146" text-anchor="middle">voltage <tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><rect x="196" y="22" width="126" height="8" fill="var(--kaki)"/><rect x="196" y="114" width="126" height="8" fill="var(--arrow)"/><rect x="200" y="31" width="118" height="82" fill="var(--plum)" fill-opacity="0.14" stroke="var(--plum)" stroke-width="1.5"/><path d="M217 33L217 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M217 111L213.6 103L220.4 103Z" fill="var(--move)"/><path d="M259 33L259 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M259 111L255.6 103L262.4 103Z" fill="var(--move)"/><path d="M301 33L301 104.6" stroke="var(--move)" stroke-width="1.8"/><path d="M301 111L297.6 103L304.4 103Z" fill="var(--move)"/><text x="259" y="17" fill="var(--kaki)" text-anchor="middle" font-size="13">+<tspan font-style="italic">Q</tspan></text><text x="259" y="146" text-anchor="middle">voltage <tspan font-style="italic">V</tspan><tspan dy="0.28em" font-size="75%">0</tspan><tspan dy="-0.21em">/</tspan><tspan font-style="italic">κ</tspan></text></svg>

rule :: \(C=\kappa C_0\)
charge fixed :: \(E\) and \(V\) drop to \(1/\kappa\)
voltage fixed :: \(E\) stays; \(Q\) grows by \(\kappa\)
sizes :: gases 1.0006, plastics 2, glass 4, water 80

### Partly filled
<svg xmlns="http://www.w3.org/2000/svg" width="246" height="113" viewBox="0 0 280 128" role="img" aria-label="A dielectric layer of thickness t on one plate and an air gap above it" font-size="14" fill="var(--ink)"><rect x="40" y="16" width="170" height="8" fill="var(--kaki)"/><rect x="40" y="104" width="170" height="8" fill="var(--arrow)"/><rect x="40" y="60" width="170" height="43" fill="var(--plum)" fill-opacity="0.14" stroke="var(--plum)" stroke-width="1.5"/><text x="125" y="86" fill="var(--plum)" text-anchor="middle" font-size="16"><tspan font-style="italic">κ</tspan></text><path d="M224 60L224 104M219 60L229 60M219 104L229 104" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="232" y="87" fill="var(--muted)"><tspan font-style="italic">t</tspan></text><path d="M224 24L224 60M219 24L229 24M219 60L229 60" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="232" y="46" fill="var(--muted)"><tspan font-style="italic">s</tspan> − <tspan font-style="italic">t</tspan></text></svg>

layers :: series: \(\displaystyle C=\frac{\epsilon_0A}{(s-t)+t/\kappa}\)
side by side :: parallel: add the parts
why :: the boundary is an equipotential

## [practice] Check yourself | try first, then open the answer

? The capacitor of Unit 3 (plates of 100 cm^2, gap 1.0 mm) is filled with Pyrex, \(\kappa=4.00\). (a) It is connected to 12 V. Find \(C\), \(Q\), the charge per area on the plates, and \(E\). (b) Instead, the empty capacitor is charged to 12 V, disconnected, and then filled. Find the new voltage and energy. Where did the energy go? | a filled capacitor, with numbers
: (a) \(C=\kappa C_0=4.00\times88.5=354\,\mathrm{pF}\), and \(Q=CV=4.25\,\mathrm{nC}\). The charge per area is \(Q/A={4.25\times10^{-7}}\,\mathrm{C/m^2}\), four times as much as without glass. The field is \(V/s={1.2\times10^{4}}\,\mathrm{V/m}\), the same as without glass, because the battery holds \(V\).

(b) Now \(Q\) stays at 1.06 nC, and \(C\) becomes 4 times larger. So \(V=12/4=3.0\,\mathrm{V}\), and \(U=Q^2/2C\) falls from 6.4 nJ to 1.6 nJ. The missing 4.8 nJ is the work that the field did when it pulled the glass in ([section 7](#s7)).

**思路** 先判断哪个量不变：接着电池，电压不变；断开后，电荷不变。然后用 \(C=\kappa C_0\) 求另一个量，最后再算能量。

? A cell membrane has a capacitance of about 1 μF per square centimeter. Take \(\kappa=3\). (a) How thick is the insulating layer? (b) The voltage across it is 70 mV. Find the field, and compare it with the 3 × 10^6 V/m at which air breaks down. | Purcell 10.1
: (a) \(C/A=1\,\mu\mathrm{F/cm^2}=0.01\,\mathrm{F/m^2}\), so \[s=\frac{\kappa\epsilon_0}{C/A}=\frac{3({8.85\times10^{-12}})}{0.01}={2.7\times10^{-9}}\,\mathrm{m}\] a few nanometers.

(b) \(\displaystyle E=\frac Vs=\frac{0.070}{2.7\times10^{-9}}={2.6\times10^{7}}\,\mathrm{V/m}\), about 9 times the breakdown field of air.

**思路** 电压只有几十毫伏，场强却很大，因为膜太薄了。先把每平方厘米换成每平方米：\(1\,\mathrm{m^2}=10^4\,\mathrm{cm^2}\)。

? Parallel plates (area \(A\), gap \(s\)). Find \(C\) when (a) a slab of dielectric \(\kappa\), thickness \(t\), lies flat on one plate, leaving an air gap \(s-t\); (b) a dielectric of the full thickness \(s\) fills half the area. Evaluate both for \(\kappa=4\), \(t=s/2\), in units of \(C_0=\epsilon_0A/s\). | series and parallel
: (a) The two layers are in series. Count the dielectric as a vacuum gap of thickness \(t/\kappa\): \[C=\frac{\epsilon_0A}{(s-t)+t/\kappa}\] With \(\kappa=4\) and \(t=s/2\) this is \(C_0/(\frac12+\frac18)=1.6\,C_0\).

(b) The two halves are in parallel, each with the area \(A/2\): \[C=\frac{\epsilon_0A}{s}\cdot\frac{\kappa+1}{2}\] This is \(2.5\,C_0\). Side by side works better, because in layers the air takes most of the voltage.

**思路** 判断串联还是并联：层叠（电场依次穿过两层）是串联，并排（两部分电压相同）是并联。(a) 里空气层厚 \(s/2\)，介质层只相当于 \(s/8\) 的真空，所以五分之四的电压落在空气上。
