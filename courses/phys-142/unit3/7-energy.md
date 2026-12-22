# Energy and forces in capacitors | Purcell 3.7 · what it costs to charge a capacitor, and how its plates pull

## The energy stored | Purcell 3.7
Charging a capacitor means carrying charge from one plate to the other, against a voltage that you build up yourself. The first bit costs almost nothing. The last bit costs the most.

<svg xmlns="http://www.w3.org/2000/svg" width="320" height="186" viewBox="0 0 320 186" role="img" aria-label="Voltage against charge while a capacitor is charged: a straight line. The area under it is one half Q V" font-size="14" fill="var(--ink)"><path d="M40 150L270 36V150Z" fill="var(--move)" fill-opacity="0.16"/><path d="M40 150L300 150" stroke="var(--ink)" stroke-width="1.4"/><path d="M40 150L40 12" stroke="var(--ink)" stroke-width="1.4"/><path d="M40 150L270 36" stroke="var(--move)" stroke-width="2.6"/><path d="M150 150V95.5L164 88.5V150Z" fill="var(--plum)" stroke="var(--plum)" stroke-width="1.4" fill-opacity="0.25"/><text x="157" y="168" fill="var(--plum)" text-anchor="middle"><tspan font-style="italic">dq</tspan></text><text x="144" y="127.7" fill="var(--plum)" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">q</tspan>/<tspan font-style="italic">C</tspan></text><text x="270" y="168" text-anchor="middle"><tspan font-style="italic">Q</tspan></text><path d="M36 36L40 36" stroke="var(--ink)" stroke-width="1.4"/><text x="32" y="41" text-anchor="end"><tspan font-style="italic">V</tspan></text><path d="M40 36L270 36" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4"/><text x="224" y="118" fill="var(--move)" text-anchor="middle" font-size="14">area ½<tspan font-style="italic">QV</tspan></text></svg>
!cap The first charge crosses almost no voltage, the last one the full \(V.\) The area is the total work.

When the plates hold \(\pm q,\) the voltage is \(q/C,\) and the next small charge costs \(\cfrac qC\,dq.\) Add up from 0 to \(Q,\) and you get \(\cfrac{Q^2}{2C},\) the area of the triangle in the drawing.

Where is this energy? In the field, as Unit 1 said. For parallel plates, \(\frac{\epsilon_0}{2}E^2\) times the volume \(As,\) with \(E=V/s,\) gives \(\frac12CV^2\) once more.

!copy \(U=\cfrac{Q^2}{2C}=\cfrac12QV=\cfrac12CV^2\)

### 讲解: 为什么有 ½
为什么有 \(\frac12\text{？}\)充电是一点一点进行的：一开始极板上没有电荷，搬第一份电荷几乎不费功；越到后面电压越高，搬运越费力。电压从 0 线性增加到 \(V\text{，}\)平均是 \(V/2\text{，}\)所以总功是 \(\frac12QV\text{。}\)

三种写法 \(\frac{Q^2}{2C}\text{、}\)\(\frac12QV\text{、}\)\(\frac12CV^2\) 是等价的，用哪个取决于什么量保持不变：电荷不变用第一个，电压不变用第三个。

能量存在哪里？存在电场里。用第 1 单元的能量密度 \(\frac{\epsilon_0}{2}E^2\) 乘以两板之间的体积，得到同样的结果。

## The force between the plates | Purcell 3.7
The two plates carry opposite charges, so they attract. How strongly? There are two ways to find out, and they must agree.

<svg xmlns="http://www.w3.org/2000/svg" width="320" height="150" viewBox="0 0 320 150" role="img" aria-label="Two charged plates. The field of the plus plate alone is half of the total field between them; it pulls the minus plate toward the plus plate" font-size="14" fill="var(--ink)"><rect x="84" y="14" width="8" height="112" fill="var(--kaki)"/><rect x="232" y="14" width="8" height="112" fill="var(--arrow)"/><path d="M95 32L142.8 32" stroke="var(--move)" stroke-width="2"/><path d="M150 32L141 35.8L141 28.2Z" fill="var(--move)"/><path d="M81 32L33.2 32" stroke="var(--move)" stroke-width="2"/><path d="M26 32L35 28.2L35 35.8Z" fill="var(--move)"/><path d="M95 60L142.8 60" stroke="var(--move)" stroke-width="2"/><path d="M150 60L141 63.8L141 56.2Z" fill="var(--move)"/><path d="M81 60L33.2 60" stroke="var(--move)" stroke-width="2"/><path d="M26 60L35 56.2L35 63.8Z" fill="var(--move)"/><path d="M95 88L142.8 88" stroke="var(--move)" stroke-width="2"/><path d="M150 88L141 91.8L141 84.2Z" fill="var(--move)"/><path d="M81 88L33.2 88" stroke="var(--move)" stroke-width="2"/><path d="M26 88L35 84.2L35 91.8Z" fill="var(--move)"/><path d="M95 116L142.8 116" stroke="var(--move)" stroke-width="2"/><path d="M150 116L141 119.8L141 112.2Z" fill="var(--move)"/><path d="M81 116L33.2 116" stroke="var(--move)" stroke-width="2"/><path d="M26 116L35 112.2L35 119.8Z" fill="var(--move)"/><path d="M160 32L218.8 32" stroke="var(--move)" stroke-width="2"/><path d="M226 32L217 35.8L217 28.2Z" fill="var(--move)"/><path d="M160 116L218.8 116" stroke="var(--move)" stroke-width="2"/><path d="M226 116L217 119.8L217 112.2Z" fill="var(--move)"/><path d="M229 74L181.6 74" stroke="var(--plum)" stroke-width="3.2"/><path d="M172 74L184 69L184 79Z" fill="var(--plum)"/><text x="166" y="79" fill="var(--plum)" text-anchor="end" font-size="16"><tspan font-weight="700">F</tspan></text><text x="88" y="144" fill="var(--kaki)" text-anchor="middle">+<tspan font-style="italic">Q</tspan></text><text x="236" y="144" fill="var(--arrow)" text-anchor="middle">−<tspan font-style="italic">Q</tspan></text><text x="250" y="60" font-size="13">field here:</text><text x="250" y="78" fill="var(--move)" font-size="15"><tspan font-style="italic">E</tspan>/2</text></svg>
!cap The field of the + plate alone. The − plate sits in this field, not in its own.

The direct way: each plate sits in the field of the *other* one, \(\sigma/2\epsilon_0,\) which is half of the field \(E\) between them. So \(F=\frac12QE=\cfrac{Q^2}{2\epsilon_0A}.\)

The way through the energy: leave the capacitor isolated, so that \(Q\) is fixed. Its energy \(U=\cfrac{Q^2s}{2\epsilon_0A}\) grows with the gap \(s.\) If you pull the plates apart by \(ds,\) your work \(F\,ds\) must equal \(dU.\) This gives the same force.

With a battery connected, the force at a given gap is still the same for the same charge, because it depends only on the charge and field that are there. But \(F\,ds\) is no longer the change of \(U,\) because the battery takes part in the exchange.

!copy \(F=\cfrac{Q^2}{2\epsilon_0A}=\cfrac{\epsilon_0E^2}{2}\,A,\) an attraction

### Worked example: How hard do two plates pull?
Plates of \(100\ \text{cm}^2\) with 1.0 kV across a gap of 1.0 mm have the field \(E=V/s={1.0\times10^{6}}\) V/m between them. So \(F=\cfrac{\epsilon_0E^2}{2}\,A=0.044\) N, the weight of about 4.5 g, or one sheet of paper. Even at \({3\times10^{6}}\) V/m, where air breaks down, it would be only 0.4 N.

### 讲解: 对能量求导，前提是孤立
求力的标准方法：能量对位置求导。但前提是系统**孤立**，没有外界往里送能量。电荷不变的电容器是孤立的，直接 \(F=-dU/ds\)\(\text{（}U\) 随 \(s\) 增大，所以力指向 \(s\) 减小的方向，即吸引）。

不管哪种情况，极板受的力都可以直接用 \(\sigma\) 乘以“平均电场”算：力只取决于此刻的电荷和电场，和是否接着电池无关。

## Pulling the plates apart | Purcell 3.7
Pull the plates of a charged capacitor apart until the gap has doubled. What happens depends on one question: is the capacitor on its own, or is a battery still connected?

<svg xmlns="http://www.w3.org/2000/svg" width="338" height="214" viewBox="0 0 338 214" role="img" aria-label="Stored energy against the gap. With the charge fixed it grows in proportion to the gap; with the voltage fixed it falls as one over the gap" font-size="13" fill="var(--ink)"><path d="M40 108.5L320 108.5" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="112.8" fill="var(--muted)" text-anchor="end" font-size="12.5">1</text><path d="M40 45L320 45" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="49.3" fill="var(--muted)" text-anchor="end" font-size="12.5">2</text><path d="M56.5 172L56.5 176" stroke="var(--ink)" stroke-width="1.2"/><text x="56.5" y="190" fill="var(--muted)" text-anchor="middle" font-size="12.5">0.5</text><path d="M138.8 172L138.8 176" stroke="var(--ink)" stroke-width="1.2"/><text x="138.8" y="190" fill="var(--muted)" text-anchor="middle" font-size="12.5">1</text><path d="M221.2 172L221.2 176" stroke="var(--ink)" stroke-width="1.2"/><text x="221.2" y="190" fill="var(--muted)" text-anchor="middle" font-size="12.5">1.5</text><path d="M303.5 172L303.5 176" stroke="var(--ink)" stroke-width="1.2"/><text x="303.5" y="190" fill="var(--muted)" text-anchor="middle" font-size="12.5">2</text><path d="M40 26V172H320" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="320" y="206" fill="var(--muted)" text-anchor="end" font-size="12.5">gap <tspan font-style="italic">s</tspan> / <tspan font-style="italic">s</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="10" y="14" fill="var(--muted)" font-size="12.5">energy <tspan font-style="italic">U</tspan> / <tspan font-style="italic">U</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><path d="M56.5 140.3L311.8 41.9" fill="none" stroke="var(--kaki)" stroke-width="2.6"/><path d="M48.2 30.9L54.8 42.5L61.4 52.2L68 60.6L74.6 67.9L81.2 74.3L87.8 80L94.4 85L107.5 93.6L120.7 100.7L133.9 106.6L147.1 111.5L166.8 117.7L186.6 122.8L206.4 127L226.1 130.5L252.5 134.4L278.8 137.7L311.8 141" fill="none" style="stroke:var(--arrow)" stroke-width="2.6"/><circle cx="138.8" cy="108.5" r="4" fill="var(--ink)"/><text x="221.2" y="62.8" fill="var(--kaki)" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">Q</tspan> fixed</text><text x="221.2" y="119.9" fill="var(--arrow)" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">V</tspan> fixed</text></svg>
!cap The same move, two different results. \(s_0\) and \(U_0\) are the values at the start.

!copy
| When the gap \(s\) doubles | isolated: \(Q\) fixed | battery: \(V\) fixed |
|---|---|---|
| capacitance \(C\) | half | half |
| charge \(Q\) | same | half |
| voltage \(V\) | double | same |
| field \(E\) | same | half |
| energy \(U\) | **double** | **half** |
| force \(F\) | same | one quarter |

On its own, the capacitor keeps its charge. The field stays the same and now fills twice the volume, so the energy doubles. All of the increase is your work.

With the battery there are three accounts to balance. \(C\) drops by \(|dC|,\) so the charge \(V|dC|\) flows back into the battery, which gains \(V^2|dC|.\) Half of this comes from the capacitor, which loses \(\frac12V^2|dC|.\) The other half is your work.

### 讲解: 接着电池时，能量账要算三方
接着电池就不孤立了。拉开极板时，电容器的能量反而**减少**，如果直接对它求导，会得出“极板互相排斥”的荒谬结论。正确的账是：你做的功加上电容器释放的能量，一起被电池吸收（相当于给电池充电），电池得到的正好是电容器能量变化的两倍。

对照上面的表，把两种情况走一遍：

**Q fixed**：拉大间距，电场 \(E\) 不变（只取决于面密度），电压按比例升高，能量线性增加。增加的能量正是你克服吸引力做的功。

**V fixed**：拉大间距，电场变弱，电荷流回电池，电容器的能量减少。但吸引力依然存在，你仍然要做正功。能量账是：你做的功 + 电容器减少的能量 = 电池得到的能量。

## Common confusions | why each one is tempting
- **“\(U=QV.\)”** Only the last bit of charge crossed the full voltage. On average it was half, so \(U=\frac12QV.\)
- **“The force on a plate is \(QE.\)”** Half of \(E\) is the plate's own field, and the plate cannot pull itself.
- **“\(F=-dU/ds,\) always.”** With \(V\) fixed this gives a repulsion, which is wrong. It leaves out the battery. Use it only when \(Q\) is fixed.
- **“Pulling the plates apart always adds energy to the capacitor.”** With a battery connected, its energy falls, although you do positive work. The battery gets both.

## [copy] In your notebook | drawings first, then the why
### Energy
<svg xmlns="http://www.w3.org/2000/svg" width="282" height="164" viewBox="0 0 320 186" role="img" aria-label="Voltage against charge while a capacitor is charged: a straight line. The area under it is one half Q V" font-size="14" fill="var(--ink)"><path d="M40 150L270 36V150Z" fill="var(--move)" fill-opacity="0.16"/><path d="M40 150L300 150" stroke="var(--ink)" stroke-width="1.4"/><path d="M40 150L40 12" stroke="var(--ink)" stroke-width="1.4"/><path d="M40 150L270 36" stroke="var(--move)" stroke-width="2.6"/><path d="M150 150V95.5L164 88.5V150Z" fill="var(--plum)" stroke="var(--plum)" stroke-width="1.4" fill-opacity="0.25"/><text x="157" y="168" fill="var(--plum)" text-anchor="middle"><tspan font-style="italic">dq</tspan></text><text x="144" y="127.7" fill="var(--plum)" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">q</tspan>/<tspan font-style="italic">C</tspan></text><text x="270" y="168" text-anchor="middle"><tspan font-style="italic">Q</tspan></text><path d="M36 36L40 36" stroke="var(--ink)" stroke-width="1.4"/><text x="32" y="41" text-anchor="end"><tspan font-style="italic">V</tspan></text><path d="M40 36L270 36" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4"/><text x="224" y="118" fill="var(--move)" text-anchor="middle" font-size="14">area ½<tspan font-style="italic">QV</tspan></text></svg>

rule :: \(U=Q^2/2C=\frac12QV=\frac12CV^2\)
why ½ :: the voltage grows from 0 to \(V\) while you charge
where :: in the field, \(\frac{\epsilon_0}{2}E^2\) per volume

### Force and work
<svg xmlns="http://www.w3.org/2000/svg" width="297" height="188" viewBox="0 0 338 214" role="img" aria-label="Stored energy against the gap. With the charge fixed it grows in proportion to the gap; with the voltage fixed it falls as one over the gap" font-size="13" fill="var(--ink)"><path d="M40 108.5L320 108.5" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="112.8" fill="var(--muted)" text-anchor="end" font-size="12.5">1</text><path d="M40 45L320 45" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="2 4" opacity="0.55"/><text x="33" y="49.3" fill="var(--muted)" text-anchor="end" font-size="12.5">2</text><path d="M56.5 172L56.5 176" stroke="var(--ink)" stroke-width="1.2"/><text x="56.5" y="190" fill="var(--muted)" text-anchor="middle" font-size="12.5">0.5</text><path d="M138.8 172L138.8 176" stroke="var(--ink)" stroke-width="1.2"/><text x="138.8" y="190" fill="var(--muted)" text-anchor="middle" font-size="12.5">1</text><path d="M221.2 172L221.2 176" stroke="var(--ink)" stroke-width="1.2"/><text x="221.2" y="190" fill="var(--muted)" text-anchor="middle" font-size="12.5">1.5</text><path d="M303.5 172L303.5 176" stroke="var(--ink)" stroke-width="1.2"/><text x="303.5" y="190" fill="var(--muted)" text-anchor="middle" font-size="12.5">2</text><path d="M40 26V172H320" fill="none" stroke="var(--ink)" stroke-width="1.5"/><text x="320" y="206" fill="var(--muted)" text-anchor="end" font-size="12.5">gap <tspan font-style="italic">s</tspan> / <tspan font-style="italic">s</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="10" y="14" fill="var(--muted)" font-size="12.5">energy <tspan font-style="italic">U</tspan> / <tspan font-style="italic">U</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><path d="M56.5 140.3L311.8 41.9" fill="none" stroke="var(--kaki)" stroke-width="2.6"/><path d="M48.2 30.9L54.8 42.5L61.4 52.2L68 60.6L74.6 67.9L81.2 74.3L87.8 80L94.4 85L107.5 93.6L120.7 100.7L133.9 106.6L147.1 111.5L166.8 117.7L186.6 122.8L206.4 127L226.1 130.5L252.5 134.4L278.8 137.7L311.8 141" fill="none" style="stroke:var(--arrow)" stroke-width="2.6"/><circle cx="138.8" cy="108.5" r="4" fill="var(--ink)"/><text x="221.2" y="62.8" fill="var(--kaki)" text-anchor="end" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">Q</tspan> fixed</text><text x="221.2" y="119.9" fill="var(--arrow)" font-size="14" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-style="italic">V</tspan> fixed</text></svg>

force :: \(Q^2/2\epsilon_0A,\) an attraction
\(Q\) fixed :: \(F=dU/ds\) (inward); your work = rise of \(U\)
\(V\) fixed :: \(U\) falls; the battery gains twice what the capacitor loses
why half \(E\) :: a plate does not feel its own field

## [practice] Check yourself | try first, then open the answer

? A defibrillator charges a 100 μF capacitor to 2.0 kV and empties it into the patient in 5.0 ms. Find the energy and the average power. | the stored energy, with numbers
: \(U=\frac12CV^2=\frac12({1.0\times10^{-4}})(2000)^2=\) **200 J**.

\(P=\cfrac{200}{5.0\times10^{-3}}={4.0\times10^{4}}\) W, or 40 kW for a moment. A battery could never deliver this directly, but it can fill the capacitor slowly.

? The parallel-plate capacitor of practice 5.1 \((A=100\ \text{cm}^2,\) \(s=1.0\ \text{mm})\) is charged to \(12\ \text{V}\) and then disconnected. (a) Find the force between the plates in two ways. (b) How much work does it take to pull the plates apart to \(2.0\ \text{mm}?\) What happens to the voltage? | an isolated capacitor
: (a) **Energy:** \(U=\cfrac{Q^2s}{2\epsilon_0A},\) so \(F=\cfrac{dU}{ds}=\cfrac{Q^2}{2\epsilon_0A}.\) **Field:** each plate has the charge \(Q\) in the average of \(E\) and 0, so \(F=\frac12QE.\) Both give \[\begin{aligned}F&= \frac{({1.06\times10^{-9}})^2}{2({8.85\times10^{-12}})(0.010)}\\ &= 6.4\ \mu\text{N}\end{aligned}\]

(b) With \(Q\) fixed, \(E\) and \(F\) do not change as the gap grows. So \(W=F\,\Delta s=(6.4\ \mu\text{N})(1.0\ \text{mm})=6.4\) nJ. The energy doubles, and so does the voltage, to 24 V.

**思路** 用 \(Q\cdot E/2\) 而不是 \(QE\text{：}\)极板自己的电荷不对自己施力，一块极板只感受到另一块产生的场 \(E/2\text{。}\)这和第 1 节的“平均场”说法一致。

? The same capacitor (88.5 pF at a gap of 1.0 mm) now stays connected to its 12 V battery while the gap is widened to 2.0 mm. Find the change of its energy, the energy that goes back into the battery, and the work you do. | the same move with a battery
: **Capacitor:** \(C\) falls to 44.3 pF, so \(U\) falls from 6.4 nJ to 3.2 nJ: \(\Delta U=-3.2\) nJ.

**Battery:** the charge \(V|\Delta C|=0.53\) nC flows back at 12 V, which is \(+6.4\) nJ.

**You:** \(W=\Delta U+6.4\ \text{nJ}=+3.2\) nJ. Check with the force \(F=\cfrac{\epsilon_0AV^2}{2s^2}{:}\) \[\begin{aligned}W&= \int_{s_0}^{2s_0}F\,ds\\ &= \frac{\epsilon_0AV^2}{2}\Big(\frac{1}{s_0}-\frac{1}{2s_0}\Big)\\ &= 3.2\ \text{nJ}\end{aligned}\]

**思路** 你仍然要做正功，因为极板始终互相吸引。电容器减少的能量和你做的功一起回到电池里。

? An isolated parallel-plate capacitor (gap \(s,\) charge \(Q)\) has a neutral metal slab of thickness \(t<s\) slid in between the plates, parallel to them, covering them fully. Find the new capacitance. Does it matter where the slab sits? Is the slab pulled in or pushed out? | a metal slab in the gap
:
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="150" viewBox="0 0 240 150" role="img" aria-label="A metal slab of thickness t between the plates of a capacitor with gap s. Charge minus Q and plus Q is induced on its two faces" font-size="14" fill="var(--ink)"><rect x="44" y="18" width="142" height="8" fill="var(--kaki)"/><rect x="44" y="124" width="142" height="8" fill="var(--arrow)"/><rect x="44" y="57" width="142" height="40" fill="var(--muted)" fill-opacity="0.2" stroke="var(--ink)" stroke-width="1.6"/><path d="M60 30L60 46.6" stroke="var(--move)" stroke-width="1.8"/><path d="M60 53L56.6 45L63.4 45Z" fill="var(--move)"/><path d="M60 100L60 114.6" stroke="var(--move)" stroke-width="1.8"/><path d="M60 121L56.6 113L63.4 113Z" fill="var(--move)"/><text x="76" y="70" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><text x="76" y="95" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><path d="M92 30L92 46.6" stroke="var(--move)" stroke-width="1.8"/><path d="M92 53L88.6 45L95.4 45Z" fill="var(--move)"/><path d="M92 100L92 114.6" stroke="var(--move)" stroke-width="1.8"/><path d="M92 121L88.6 113L95.4 113Z" fill="var(--move)"/><text x="108" y="70" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><text x="108" y="95" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><path d="M124 30L124 46.6" stroke="var(--move)" stroke-width="1.8"/><path d="M124 53L120.6 45L127.4 45Z" fill="var(--move)"/><path d="M124 100L124 114.6" stroke="var(--move)" stroke-width="1.8"/><path d="M124 121L120.6 113L127.4 113Z" fill="var(--move)"/><text x="140" y="70" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><text x="140" y="95" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><path d="M156 30L156 46.6" stroke="var(--move)" stroke-width="1.8"/><path d="M156 53L152.6 45L159.4 45Z" fill="var(--move)"/><path d="M156 100L156 114.6" stroke="var(--move)" stroke-width="1.8"/><path d="M156 121L152.6 113L159.4 113Z" fill="var(--move)"/><text x="172" y="70" fill="var(--arrow)" text-anchor="middle" font-size="14" font-weight="700">−</text><text x="172" y="95" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="92" y="82" text-anchor="middle" font-size="13.5"><tspan font-weight="700">E</tspan> = 0</text><path d="M200 26L200 124M195 26L205 26M195 124L205 124" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="208" y="80" fill="var(--muted)"><tspan font-style="italic">s</tspan></text><path d="M32 57L32 97M27 57L37 57M27 97L37 97" fill="none" stroke="var(--muted)" stroke-width="1.1"/><text x="24" y="82" fill="var(--muted)" text-anchor="end"><tspan font-style="italic">t</tspan></text><text x="38" y="27" fill="var(--kaki)" text-anchor="end" font-size="14">+<tspan font-style="italic">Q</tspan></text><text x="38" y="134" fill="var(--arrow)" text-anchor="end" font-size="14">−<tspan font-style="italic">Q</tspan></text></svg>

The plates draw charge \(\mp Q\) to the two faces of the slab. So the field is \(E=Q/\epsilon_0A\) in the two gaps that remain, and 0 in the slab. The gaps add up to \(s-t,\) so \(V=E(s-t)\) and \[C'=\frac{\epsilon_0A}{s-t}\]

Only the total gap \(s-t\) matters, so it makes no difference where the slab sits. You can also see it as two capacitors in series, whose gaps add.

With \(Q\) fixed, the energy \(Q^2/2C\) falls from \(\cfrac{Q^2s}{2\epsilon_0A}\) to \(\cfrac{Q^2(s-t)}{2\epsilon_0A}.\) The system moves toward lower energy, so the slab is pulled in.

**思路** 导体板内部电场为零，相当于把间距“吃掉”了 \(t\text{。}\)这道题是第 4 单元电介质的预演：把金属板换成电介质板，电场在里面不是变成零，而是减弱，电容同样变大，板同样被吸进去。
