=== Part 1 · Purcell 3.1–3.4 and 3.8 | Conductors

# Conductors at rest | Purcell 3.1–3.2 · what follows from one fact: no field inside

## Nothing moves, so there is no field inside | Purcell 3.1–3.2
A copper wire, salt water and your own body have something in common: they contain charges that are free to move. Such a body is a **conductor**. Put it into an electric field, and its charges start to drift.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="172" viewBox="0 0 330 172" role="img" aria-label="A metal slab in a uniform field pointing right. Negative charge gathers on the left face and positive charge on the right face. The field inside is zero and outside it is unchanged" font-size="14" fill="var(--ink)"><rect x="122" y="16" width="86" height="132" fill="var(--muted)" fill-opacity="0.2" stroke="var(--ink)" stroke-width="1.6"/><text x="131" y="41" fill="var(--arrow)" text-anchor="middle" font-size="15" font-weight="700">−</text><text x="199" y="41" fill="var(--kaki)" text-anchor="middle" font-size="15" font-weight="700">+</text><text x="131" y="71" fill="var(--arrow)" text-anchor="middle" font-size="15" font-weight="700">−</text><text x="199" y="71" fill="var(--kaki)" text-anchor="middle" font-size="15" font-weight="700">+</text><text x="131" y="101" fill="var(--arrow)" text-anchor="middle" font-size="15" font-weight="700">−</text><text x="199" y="101" fill="var(--kaki)" text-anchor="middle" font-size="15" font-weight="700">+</text><text x="131" y="131" fill="var(--arrow)" text-anchor="middle" font-size="15" font-weight="700">−</text><text x="199" y="131" fill="var(--kaki)" text-anchor="middle" font-size="15" font-weight="700">+</text><path d="M18 50L106 50" stroke="var(--move)" stroke-width="2.2"/><path d="M114 50L104 54.2L104 45.8Z" fill="var(--move)"/><path d="M216 50L304 50" stroke="var(--move)" stroke-width="2.2"/><path d="M312 50L302 54.2L302 45.8Z" fill="var(--move)"/><path d="M18 82L106 82" stroke="var(--move)" stroke-width="2.2"/><path d="M114 82L104 86.2L104 77.8Z" fill="var(--move)"/><path d="M216 82L304 82" stroke="var(--move)" stroke-width="2.2"/><path d="M312 82L302 86.2L302 77.8Z" fill="var(--move)"/><path d="M18 114L106 114" stroke="var(--move)" stroke-width="2.2"/><path d="M114 114L104 118.2L104 109.8Z" fill="var(--move)"/><path d="M216 114L304 114" stroke="var(--move)" stroke-width="2.2"/><path d="M312 114L302 118.2L302 109.8Z" fill="var(--move)"/><text x="165" y="87" text-anchor="middle" font-size="15"><tspan font-weight="700">E</tspan> = 0</text><text x="64" y="38" fill="var(--move)" text-anchor="middle" font-size="15"><tspan font-weight="700">E</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="264" y="38" fill="var(--move)" text-anchor="middle" font-size="15"><tspan font-weight="700">E</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="131" y="166" fill="var(--arrow)" text-anchor="middle">−<tspan font-style="italic">σ</tspan></text><text x="199" y="166" fill="var(--kaki)" text-anchor="middle">+<tspan font-style="italic">σ</tspan></text></svg>
!cap Charge gathers on the two faces until its own field cancels \(\mathbf{E}_0\) inside. Outside, the fields of the two layers cancel each other.

How long do they drift? As long as there is a field inside to push them. They pile up on the surface until their own field cancels the outer one, and only then do they come to rest. In a good metal this takes far less than a nanosecond. So the rule is easy to remember: if there were still a field inside, the charges would still be moving.

Three things follow. First, \(\rho=\epsilon_0\nabla\cdot\mathbf{E}=0\) inside, so any net charge sits on the surface. Second, \(\int\mathbf{E}\cdot d\mathbf{l}=0\) along any path inside, so the whole conductor has one potential, surface included. Third, the field outside meets the surface at a right angle. A sideways part would push the surface charges along the surface.

!copy Conductor at rest: \(\mathbf{E}=0\) and \(\rho=0\) inside, \(\phi\) the same everywhere, \(\mathbf{E}\) perpendicular to the surface

### 讲解: 先等电荷停下来，再看电场
导体（金属）里有大量可以自由移动的电子。只要内部还有电场，电子就会受力移动。所以“静止”这个条件本身就要求内部电场为零。

图里是一块导体板放进均匀电场：电子被拉向左边，左表面带负电，右表面因为缺电子带正电。这两层电荷在板内产生向左的电场，正好抵消外场。抵消完全时电子不再移动，平衡就达到了。注意：板外的电场没有被改变，因为两层等量异号电荷在外面产生的场互相抵消。

后三条都由第一条推出：内部 \(\mathbf{E}=0\)，散度为零，所以内部没有净电荷；任意两点之间沿内部路径积分为零，所以电势处处相同；表面电荷如果感受到沿表面的电场分量就会滑动，所以表面外的电场只能垂直于表面。

Purcell 特别提醒：如果有“非电”的力推动电荷（比如电池里的化学作用），平衡时内部电场可以不为零。本单元不考虑这种情况。

## Just outside the surface | Purcell 3.2
Inside the metal there is no field, and just outside there is. The field jumps at the surface, and the charge there tells you by how much.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="170" viewBox="0 0 330 170" role="img" aria-label="The surface of a conductor with a pillbox through it. Outside the field is sigma over epsilon zero along the normal; inside it is zero" font-size="14" fill="var(--ink)"><rect x="14" y="96" width="302" height="62" fill="var(--muted)" fill-opacity="0.2"/><path d="M14 96L316 96" stroke="var(--ink)" stroke-width="1.8"/><text x="30" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="58" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="86" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="114" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="142" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="170" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="198" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="226" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="254" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="282" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="310" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><path d="M40 92L40 42" stroke="var(--move)" stroke-width="2.2"/><path d="M40 34L44.2 44L35.8 44Z" fill="var(--move)"/><path d="M86 92L86 42" stroke="var(--move)" stroke-width="2.2"/><path d="M86 34L90.2 44L81.8 44Z" fill="var(--move)"/><path d="M264 92L264 42" stroke="var(--move)" stroke-width="2.2"/><path d="M264 34L268.2 44L259.8 44Z" fill="var(--move)"/><path d="M304 92L304 42" stroke="var(--move)" stroke-width="2.2"/><path d="M304 34L308.2 44L299.8 44Z" fill="var(--move)"/><path d="M165 92L165 30.8" stroke="var(--move)" stroke-width="2.6"/><path d="M165 22L169.6 33L160.4 33Z" fill="var(--move)"/><rect x="130" y="62" width="70" height="66" fill="var(--move2)" fill-opacity="0.16" stroke="var(--move2)" stroke-width="1.7" stroke-dasharray="5 4"/><text x="206" y="75" fill="var(--move2)" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">area <tspan font-style="italic">A</tspan></text><text x="174" y="26" fill="var(--move)" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">E</tspan> = <tspan font-style="italic">σ</tspan>/<tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="165" y="148" text-anchor="middle" font-size="15"><tspan font-weight="700">E</tspan> = 0</text><text x="24" y="148" fill="var(--muted)">metal</text></svg>
!cap Only the outer face of the pillbox has flux.

Push a flat pillbox halfway into the surface. Its inner face is in the metal, where \(\mathbf{E}=0\). Nothing leaves through the thin side, because the field outside points straight out. Only the outer face has flux, so \(EA=\sigma A/\epsilon_0\).

This is twice the field of an isolated sheet, and it is good to see why. The patch of charge alone makes \(\sigma/2\epsilon_0\) on each side of itself. In the metal the total must be zero, so the other charges make the same amount there, in the opposite direction. Just outside, the field of the others is still the same, but the field of the patch has turned around. Now the two point the same way and add up to \(\sigma/\epsilon_0\).

The patch cannot push itself. It feels only the field of the others, \(\sigma/2\epsilon_0\), which is also the average of the two sides (Unit 1, section 8). So the force per area is \(\sigma^2/2\epsilon_0\), and it points outward for either sign of \(\sigma\).

!copy Just outside: \(\mathbf{E}=\frac{\sigma}{\epsilon_0}\,\hat{\mathbf{n}}\)

!copy Pressure: \(\frac{\sigma^2}{2\epsilon_0}=\frac{\epsilon_0}{2}E^2\), outward

### Worked example: A surface at \(E={3\times10^{6}}\,\mathrm{V/m}\), where air breaks down
The field is given, so read the charge off it: \(\sigma=\epsilon_0E={2.7\times10^{-5}}\,\mathrm{C/m^2}\).

The pressure is \(\frac12\epsilon_0E^2=40\,\mathrm{Pa}\), tiny next to the 10^5 Pa of the atmosphere. In air, electric forces on a metal surface stay small.

### 讲解: 为什么比带电平面大一倍
这个结论用的高斯面和第 1 单元第 7 节的“药盒”一样，区别在于导体里面电场为零，所以只有外面那个底面有通量，结果是 \(\sigma/\epsilon_0\)，比孤立带电平面的 \(\sigma/(2\epsilon_0)\) 大一倍。

为什么大一倍？把表面的一小块电荷单独拿出来：它自己在两侧各产生 \(\sigma/(2\epsilon_0)\)，方向相反。导体上其余所有电荷在这一处产生的场，必须在内侧把它抵消掉，于是在外侧正好再加上一份 \(\sigma/(2\epsilon_0)\)。

压强总是**向外**：不管表面带正电还是负电，电荷都被“拉”出导体。可以想成电场线像被拉紧的橡皮筋，拽着表面往外走。数值上它很小，除非电场非常强。

## Charge crowds onto sharp points | Purcell 3.2 and 3.9
High-voltage equipment is built round and smooth, because sparks like to start at sharp points. Two spheres show the reason.

<svg xmlns="http://www.w3.org/2000/svg" width="330" height="166" viewBox="0 0 330 166" role="img" aria-label="A small and a large metal sphere joined by a wire. They are at the same potential; charge is packed more densely on the small one" font-size="14" fill="var(--ink)"><path d="M81 82L182 82" stroke="var(--ink)" stroke-width="1.8"/><circle cx="56" cy="82" r="25" fill="var(--muted)" fill-opacity="0.2" stroke="var(--ink)" stroke-width="1.6"/><circle cx="248" cy="82" r="66" fill="var(--muted)" fill-opacity="0.2" stroke="var(--ink)" stroke-width="1.6"/><text x="71.7" y="93" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="300.7" y="108.7" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="62.5" y="102.2" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="270" y="139.6" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="49.5" y="102.2" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="226.3" y="139.7" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="40.3" y="93" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="195.4" y="109" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="40.3" y="80" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="195.3" y="65.3" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="49.5" y="70.8" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="226" y="34.4" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="62.5" y="70.8" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="269.7" y="34.3" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="71.7" y="80" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="300.6" y="65" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="56" y="128" text-anchor="middle" font-size="13"><tspan font-style="italic">R</tspan><tspan dy="0.28em" font-size="75%">1</tspan><tspan dy="-0.21em">: strong field</tspan></text><text x="248" y="87" text-anchor="middle" font-size="13"><tspan font-style="italic">R</tspan><tspan dy="0.28em" font-size="75%">2</tspan><tspan dy="-0.21em">: weak field</tspan></text><text x="132" y="72" fill="var(--move)" text-anchor="middle" font-size="13">same <tspan font-style="italic">φ</tspan></text></svg>
!cap Joined by a wire, the two spheres are one conductor. The small one holds less charge, but packs it more densely.

Take two spheres far apart and join them by a thin wire. They are now one conductor with one potential, so \(kQ_1/R_1=kQ_2/R_2\). The charge is proportional to the radius. But the area is proportional to the radius squared, so the density \(\sigma\propto Q/R^2\propto1/R\) is larger on the small sphere. The field at the surface follows it: \(E=V/R\).

A sharp point acts like a very small sphere. The field there is so strong that the air breaks down there first.

!copy \(\frac{Q_1}{Q_2}=\frac{R_1}{R_2}\), but \(\frac{E_1}{E_2}=\frac{\sigma_1}{\sigma_2}=\frac{R_2}{R_1}\)

### Worked example: How high can a sphere be charged in air?
At the surface of a sphere \(E=V/R\). Air breaks down at \(E_{\mathrm{b}}={3\times10^{6}}\,\mathrm{V/m}\), so the highest potential is \(V_{\max}=E_{\mathrm{b}}R\).

A sphere with \(R=10\,\mathrm{cm}\) reaches 300 kV. A tip with \(R=0.1\,\mathrm{mm}\) reaches only 300 V before the air around it breaks down.

### 讲解: 半径越小，电场越强
两个用导线连起来的球是同一个导体，电势相同。小球的半径小，要达到同样的电势，需要的电荷少，但电荷挤在更小的面积上，面密度反而更大，表面电场也更强，和半径成反比。

真实导体的尖端可以看成一个半径很小的球。所以**尖端处电场最强**，最先让空气击穿、放电。避雷针做成尖的，就是让放电在针尖平稳地发生；范德格拉夫起电机的金属球做得又大又光滑，是为了能升到很高的电压而不放电。

这个两球模型只是粗略的估计，但“曲率越大，电荷越密”的结论在定性上总是对的。

## Common confusions | why each one is tempting
- **“Just outside a conductor the field is \(\sigma/2\epsilon_0\).”** That is an isolated sheet. On a conductor, all the other charges add the same amount again.
- **“The charge is spread through the metal.”** You put it into the metal, so it seems to be inside. But like charges push each other away until all of them sit on the surface.
- **“Same potential, so same field.”** Two joined spheres share a potential. The field is the slope, and the slope is steeper at the small one.
- **“A negative surface is pushed inward.”** When the sign of the charge changes, the field changes sign with it. The force stays outward.

## [copy] In your notebook | drawings first, then the why
### Conductor at rest
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="151" viewBox="0 0 330 172" role="img" aria-label="A metal slab in a uniform field pointing right. Negative charge gathers on the left face and positive charge on the right face. The field inside is zero and outside it is unchanged" font-size="14" fill="var(--ink)"><rect x="122" y="16" width="86" height="132" fill="var(--muted)" fill-opacity="0.2" stroke="var(--ink)" stroke-width="1.6"/><text x="131" y="41" fill="var(--arrow)" text-anchor="middle" font-size="15" font-weight="700">−</text><text x="199" y="41" fill="var(--kaki)" text-anchor="middle" font-size="15" font-weight="700">+</text><text x="131" y="71" fill="var(--arrow)" text-anchor="middle" font-size="15" font-weight="700">−</text><text x="199" y="71" fill="var(--kaki)" text-anchor="middle" font-size="15" font-weight="700">+</text><text x="131" y="101" fill="var(--arrow)" text-anchor="middle" font-size="15" font-weight="700">−</text><text x="199" y="101" fill="var(--kaki)" text-anchor="middle" font-size="15" font-weight="700">+</text><text x="131" y="131" fill="var(--arrow)" text-anchor="middle" font-size="15" font-weight="700">−</text><text x="199" y="131" fill="var(--kaki)" text-anchor="middle" font-size="15" font-weight="700">+</text><path d="M18 50L106 50" stroke="var(--move)" stroke-width="2.2"/><path d="M114 50L104 54.2L104 45.8Z" fill="var(--move)"/><path d="M216 50L304 50" stroke="var(--move)" stroke-width="2.2"/><path d="M312 50L302 54.2L302 45.8Z" fill="var(--move)"/><path d="M18 82L106 82" stroke="var(--move)" stroke-width="2.2"/><path d="M114 82L104 86.2L104 77.8Z" fill="var(--move)"/><path d="M216 82L304 82" stroke="var(--move)" stroke-width="2.2"/><path d="M312 82L302 86.2L302 77.8Z" fill="var(--move)"/><path d="M18 114L106 114" stroke="var(--move)" stroke-width="2.2"/><path d="M114 114L104 118.2L104 109.8Z" fill="var(--move)"/><path d="M216 114L304 114" stroke="var(--move)" stroke-width="2.2"/><path d="M312 114L302 118.2L302 109.8Z" fill="var(--move)"/><text x="165" y="87" text-anchor="middle" font-size="15"><tspan font-weight="700">E</tspan> = 0</text><text x="64" y="38" fill="var(--move)" text-anchor="middle" font-size="15"><tspan font-weight="700">E</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="264" y="38" fill="var(--move)" text-anchor="middle" font-size="15"><tspan font-weight="700">E</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="131" y="166" fill="var(--arrow)" text-anchor="middle">−<tspan font-style="italic">σ</tspan></text><text x="199" y="166" fill="var(--kaki)" text-anchor="middle">+<tspan font-style="italic">σ</tspan></text></svg>

inside :: \(\mathbf{E}=0\), \(\rho=0\)
charge :: on the surface only
potential :: the same everywhere
outside :: \(\mathbf{E}\perp\) surface
why :: a field inside would move charges

### At the surface
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="150" viewBox="0 0 330 170" role="img" aria-label="The surface of a conductor with a pillbox through it. Outside the field is sigma over epsilon zero along the normal; inside it is zero" font-size="14" fill="var(--ink)"><rect x="14" y="96" width="302" height="62" fill="var(--muted)" fill-opacity="0.2"/><path d="M14 96L316 96" stroke="var(--ink)" stroke-width="1.8"/><text x="30" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="58" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="86" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="114" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="142" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="170" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="198" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="226" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="254" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="282" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="310" y="110" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><path d="M40 92L40 42" stroke="var(--move)" stroke-width="2.2"/><path d="M40 34L44.2 44L35.8 44Z" fill="var(--move)"/><path d="M86 92L86 42" stroke="var(--move)" stroke-width="2.2"/><path d="M86 34L90.2 44L81.8 44Z" fill="var(--move)"/><path d="M264 92L264 42" stroke="var(--move)" stroke-width="2.2"/><path d="M264 34L268.2 44L259.8 44Z" fill="var(--move)"/><path d="M304 92L304 42" stroke="var(--move)" stroke-width="2.2"/><path d="M304 34L308.2 44L299.8 44Z" fill="var(--move)"/><path d="M165 92L165 30.8" stroke="var(--move)" stroke-width="2.6"/><path d="M165 22L169.6 33L160.4 33Z" fill="var(--move)"/><rect x="130" y="62" width="70" height="66" fill="var(--move2)" fill-opacity="0.16" stroke="var(--move2)" stroke-width="1.7" stroke-dasharray="5 4"/><text x="206" y="75" fill="var(--move2)" font-size="13" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">area <tspan font-style="italic">A</tspan></text><text x="174" y="26" fill="var(--move)" font-size="15" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"><tspan font-weight="700">E</tspan> = <tspan font-style="italic">σ</tspan>/<tspan font-style="italic">ε</tspan><tspan dy="0.28em" font-size="75%">0</tspan></text><text x="165" y="148" text-anchor="middle" font-size="15"><tspan font-weight="700">E</tspan> = 0</text><text x="24" y="148" fill="var(--muted)">metal</text></svg>

field :: \(\sigma/\epsilon_0\) outside, 0 inside
pressure :: \(\sigma^2/2\epsilon_0=\frac12\epsilon_0E^2\), outward
why ½ :: the charge feels the average of the two sides

### Sharp points
<svg xmlns="http://www.w3.org/2000/svg" width="290" height="146" viewBox="0 0 330 166" role="img" aria-label="A small and a large metal sphere joined by a wire. They are at the same potential; charge is packed more densely on the small one" font-size="14" fill="var(--ink)"><path d="M81 82L182 82" stroke="var(--ink)" stroke-width="1.8"/><circle cx="56" cy="82" r="25" fill="var(--muted)" fill-opacity="0.2" stroke="var(--ink)" stroke-width="1.6"/><circle cx="248" cy="82" r="66" fill="var(--muted)" fill-opacity="0.2" stroke="var(--ink)" stroke-width="1.6"/><text x="71.7" y="93" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="300.7" y="108.7" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="62.5" y="102.2" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="270" y="139.6" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="49.5" y="102.2" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="226.3" y="139.7" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="40.3" y="93" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="195.4" y="109" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="40.3" y="80" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="195.3" y="65.3" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="49.5" y="70.8" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="226" y="34.4" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="62.5" y="70.8" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="269.7" y="34.3" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="71.7" y="80" fill="var(--kaki)" text-anchor="middle" font-size="13" font-weight="700">+</text><text x="300.6" y="65" fill="var(--kaki)" text-anchor="middle" font-size="14" font-weight="700">+</text><text x="56" y="128" text-anchor="middle" font-size="13"><tspan font-style="italic">R</tspan><tspan dy="0.28em" font-size="75%">1</tspan><tspan dy="-0.21em">: strong field</tspan></text><text x="248" y="87" text-anchor="middle" font-size="13"><tspan font-style="italic">R</tspan><tspan dy="0.28em" font-size="75%">2</tspan><tspan dy="-0.21em">: weak field</tspan></text><text x="132" y="72" fill="var(--move)" text-anchor="middle" font-size="13">same <tspan font-style="italic">φ</tspan></text></svg>

joined :: one potential, so \(Q\propto R\)
density :: \(\sigma\propto1/R\)
field :: \(E=V/R\) at a sphere: strongest at the smallest radius

## [practice] Check yourself | try first, then open the answer

? A flat neutral metal plate is held perpendicular to a uniform field of 5.0 × 10^4 V/m. (a) Find the charge per area on each face and the field inside. (b) How many electrons per square meter have moved? A metal surface has about 10^19 atoms per square meter. | the slab in this section, with numbers
: (a) \(\sigma=\epsilon_0E_0={4.4\times10^{-7}}\,\mathrm{C/m^2}\), negative on the face where the field lines enter and positive on the other. Inside, \(E=0\).

(b) \(\displaystyle \frac{\sigma}{e}=\frac{4.4\times10^{-7}}{1.6\times10^{-19}}={2.8\times10^{12}}\) per square meter, about 3 for every ten million surface atoms.

**思路** 很小的电荷移动就足以抵消很强的外场，因为电力太强了。所以金属在日常强度的电场里总能做到内部电场为零。

? Two metal spheres, radii 1.0 cm and 5.0 cm, far apart, are joined by a long thin wire and share a total charge of 12 nC. Find each sphere's charge, the common potential, and the field at each surface. | two spheres and a wire
: One potential means \(Q\propto R\), so \(Q_1:Q_2=1:5\). That gives \(Q_1=2.0\,\mathrm{nC}\) and \(Q_2=10\,\mathrm{nC}\).

The common potential is \[V=\frac{kQ_1}{R_1}=\frac{17.98\,\mathrm{V{\cdot}m}}{0.010\,\mathrm{m}}=1.80\,\mathrm{kV}\] Sphere 2 gives the same.

At the surface of a sphere \(E=V/R\): \(E_1={1.8\times10^{5}}\,\mathrm{V/m}\) and \(E_2={3.6\times10^{4}}\,\mathrm{V/m}\). The small sphere has 5 times the field.

**思路** 前面两个球的模型。“相距很远”是为了让两个球互不影响，各自的电势就是 \(kQ/R\)。小球电荷少，但表面电场大，这就是尖端放电的原因。

? Two large metal plates of the same area face each other. Plate A carries the total charge \(Q_A\), plate B the total charge \(Q_B\). Find the charge on each of the four faces. Evaluate it for \(Q_A=+6\,\mathrm{nC}\) and \(Q_B=-2\,\mathrm{nC}\). | Purcell 3.54–3.55 · harder

<svg xmlns="http://www.w3.org/2000/svg" width="240" height="156" viewBox="0 0 240 156" role="img" aria-label="Two thick parallel plates seen edge on, with their four faces numbered 1 to 4 from left to right. A dashed pillbox reaches from inside the left plate to inside the right plate" font-size="14" fill="var(--ink)"><rect x="34" y="14" width="38" height="112" fill="var(--muted)" fill-opacity="0.2" stroke="var(--ink)" stroke-width="1.6"/><rect x="168" y="14" width="38" height="112" fill="var(--muted)" fill-opacity="0.2" stroke="var(--ink)" stroke-width="1.6"/><rect x="53" y="50" width="134" height="40" fill="var(--move2)" fill-opacity="0.14" stroke="var(--move2)" stroke-width="1.7" stroke-dasharray="5 4"/><text x="25" y="34" fill="var(--plum)" text-anchor="middle" font-size="15" font-weight="700">1</text><text x="81" y="34" fill="var(--plum)" text-anchor="middle" font-size="15" font-weight="700">2</text><text x="159" y="34" fill="var(--plum)" text-anchor="middle" font-size="15" font-weight="700">3</text><text x="215" y="34" fill="var(--plum)" text-anchor="middle" font-size="15" font-weight="700">4</text><text x="53" y="146" text-anchor="middle">plate A</text><text x="187" y="146" text-anchor="middle">plate B</text><text x="120" y="75" fill="var(--move2)" text-anchor="middle">pillbox</text></svg>

: **Inner faces.** The pillbox in the drawing has its ends in the metal, where \(\mathbf{E}=0\). So it encloses no charge: \(q_3=-q_2\).

**Outer faces.** Inside plate A the fields of the four charged faces must cancel. Face 1 pushes to the right and faces 2, 3, 4 push to the left, each with \(q/2\epsilon_0A\). So \(q_1=q_2+q_3+q_4=q_4\).

**Totals.** \(q_1+q_2=Q_A\) and \(q_1-q_2=Q_B\), so \[q_1=q_4=\frac{Q_A+Q_B}{2}\] \[q_2=-q_3=\frac{Q_A-Q_B}{2}\]

With the numbers: \(+2\,\mathrm{nC}\) on each outer face, \(+4\,\mathrm{nC}\) and −4 nC on the inner faces of A and B.

**思路** 普通的电容器就是 \(Q_A=Q\)、\(Q_B=-Q\) 的特例：外侧两个面不带电，电荷全在相对的内侧。
