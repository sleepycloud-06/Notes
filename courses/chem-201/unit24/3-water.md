# Fuel from sunlight | Weller 30.3–30.4(a) · splitting water, cleaning windows, storing heat

## What a water splitter must be able to do | Weller 30.3(a)
!eq 2 {H2O} -> 2 {H2} + {O2}, ΔG = +474 kJ, 1.23 V for each electron

A semiconductor grain in water can do it with light alone, if three conditions hold.

<svg xmlns="http://www.w3.org/2000/svg" width="436" height="252" viewBox="0 0 436 252" role="img" aria-label="Water splitting. Left: one semiconductor must span both potentials, 0 volt for hydrogen and 1.23 for oxygen. Right: two smaller gaps in a row do it with visible light" font-size="13.5" fill="var(--ink)"><path d="M14 74L424 74" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4"/><path d="M14 120.7L424 120.7" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4"/><text x="14" y="68" font-size="12" fill="var(--muted)">2 H<tspan dy="-4.3" font-size="8.9">+</tspan><tspan dy="4.3">/H</tspan><tspan dy="3.1" font-size="8.9">2</tspan><tspan dy="-3.1">   0 V</tspan></text><text x="14" y="136.7" font-size="12" fill="var(--muted)">O<tspan dy="3.1" font-size="8.9">2</tspan><tspan dy="-3.1">/H</tspan><tspan dy="3.1" font-size="8.9">2</tspan><tspan dy="-3.1">O   1.23 V</tspan></text><rect x="132" y="44.5" width="48" height="20" rx="2" fill="var(--arrow)" stroke="var(--arrow)" stroke-width="1.3" fill-opacity=".25"/><rect x="132" y="186.1" width="48" height="20" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="1.3" fill-opacity=".55"/><path d="M156 184.1L156 74.5" fill="none" stroke="var(--kaki)" stroke-width="2.2"/><path d="M156 67.5L159.8 76.5L152.2 76.5Z" fill="var(--kaki)"/><text x="156" y="224" text-anchor="middle" font-size="12.5" font-weight="700">TiO<tspan dy="3.2" font-size="9.2">2</tspan></text><text x="156" y="242" text-anchor="middle" font-size="12" fill="var(--muted)">gap 3.2: UV only</text><rect x="258" y="71.1" width="48" height="20" rx="2" fill="var(--arrow)" stroke="var(--arrow)" stroke-width="1.3" fill-opacity=".25"/><rect x="258" y="163.3" width="48" height="20" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="1.3" fill-opacity=".55"/><path d="M282 161.3L282 101.1" fill="none" stroke="var(--kaki)" stroke-width="2.2"/><path d="M282 94.1L285.8 103.1L278.2 103.1Z" fill="var(--kaki)"/><text x="282" y="224" text-anchor="middle" font-size="12.5" font-weight="700">catalyst 1</text><rect x="360" y="27.4" width="48" height="20" rx="2" fill="var(--arrow)" stroke="var(--arrow)" stroke-width="1.3" fill-opacity=".25"/><rect x="360" y="112" width="48" height="20" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="1.3" fill-opacity=".55"/><path d="M384 110L384 57.4" fill="none" stroke="var(--kaki)" stroke-width="2.2"/><path d="M384 50.4L387.8 59.4L380.2 59.4Z" fill="var(--kaki)"/><text x="384" y="224" text-anchor="middle" font-size="12.5" font-weight="700">catalyst 2</text><text x="333" y="242" text-anchor="middle" font-size="12" fill="var(--muted)">two photons of visible light</text><path d="M308 83.1C330 83.1 334 121 358 121" fill="none" stroke="var(--plum)" stroke-width="2" stroke-linejoin="round"/><path d="M360 121L351 124.8L351 117.2Z" fill="var(--plum)"/></svg>
!cap Down in this picture means a more positive potential: a stronger oxidizing agent.

1. **Gap:** more than 1.23 eV. In practice at least 1.8 to 2, because both half-reactions are slow and need extra voltage.
2. **Position:** the conduction band must lie *above* {H+}/{H2} (more negative than 0 V), the valence band *below* {O2}/{H2O} (more positive than 1.23 V).
3. **Survival:** the holes must oxidize water and not the solid itself. CdS has a good gap, but its holes turn sulfide into sulfur: it dissolves.

### Worked example: Test three candidates
1. **{TiO2}:** gap 3.2 eV, both edges fit, does not dissolve. But 1240/3.2 = 390 nm: only the **5 %** UV of sunlight. (The 8th edition says in a key point that such wide gaps can use visible light. The text below it is right: it is UV.)
2. **{Fe2O3}:** gap 2.1 eV, uses light up to 590 nm, cheap. But its conduction band lies at about +0.4 V: **too low** to make {H2}. It needs help from a second cell.
3. **TaON:** gap 2.5 eV, both edges fit. Nitrogen has lifted the valence band ([Unit 20](https://sleepycloud-06.github.io/Notes/courses/chem-201/unit20-solid-state.html)). Good, but it is slowly oxidized.

## Two steps, as in a leaf | Weller 30.3(a)
Instead of one large gap one can take two small ones in a row (right side of the drawing). The first catalyst makes {O2}. Its electrons are too weak for {H2}. They fall into the holes of the second catalyst, which a second photon lifts high enough for {H2}. This **Z-scheme** is copied from photosynthesis ([Unit 21](https://sleepycloud-06.github.io/Notes/courses/chem-201/unit21-life-and-medicine.html)). Each electron needs two photons, but these can be orange or red.

Tiny grains of helpers sit on the surface: Pt, or Ni compounds, for {H2}; {IrO2} or cobalt and nickel oxides for {O2}. The oxygen side is the bottleneck: four electrons and four protons for one molecule.

(The other way works today: a solar panel drives a normal electrolyzer. It reaches higher efficiency, but it is two machines instead of one powder in water.)

## Windows that clean themselves | Weller 30.3(b)
A layer of {TiO2}, 15 nm thick, on window glass does two things in the sun:

- **Holes** at the surface turn water into OH radicals. They burn grease to {CO2} and {H2O}.
- **The surface becomes water-loving.** Rain does not form drops but a film, and carries the dirt away.

In the same way {TiO2} removes traces of organic poisons from water.

## Sun as heat | Weller 30.4(a)
Mirrors collect sunlight on a tower. A melt of {NaNO3} and {KNO3} at 565 °C takes up the heat and gives it back at night to make steam. Even hotter, sunlight can drive a cycle of oxides:

!eq {CeO2} -> {CeO_{2−x}} + x/2 {O2} (1500 °C), then {CeO_{2−x}} + x {H2O} -> {CeO2} + x {H2}

Water is split in two steps, and {H2} and {O2} never meet.

### 讲解: 光解水对能带的要求
三个条件：

一、E_g > 1.23 eV（实际 > 1.8–2.0，因为有过电位）。

二、**导带底**比 {H+}/{H2}（0 V）更负；**价带顶**比 {O2}/{H2O}（+1.23 V）更正。

三、材料自身不被空穴氧化（CdS 会光腐蚀）。

单一材料很难同时满足“能隙小（可见光）”和“位置合适”。所以用 **Z 型**两步激发：两个小能隙接力，每个电子用两个光子。

## Common confusions | why each one is tempting
- **“A gap of 1.3 eV is enough.”** Only on paper. Both reactions need overpotential.
- **“The gap alone decides.”** {Fe2O3} has a fine gap at the wrong place.
- **“{TiO2} is used up.”** It is a catalyst. Only light and water are used.

## [copy] In your notebook | drawings first, then the why
### Levels (wide)
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="231.2" viewBox="0 0 436 252" role="img" aria-label="Water splitting. Left: one semiconductor must span both potentials, 0 volt for hydrogen and 1.23 for oxygen. Right: two smaller gaps in a row do it with visible light" font-size="13.5" fill="var(--ink)"><path d="M14 74L424 74" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4"/><path d="M14 120.7L424 120.7" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4"/><text x="14" y="68" font-size="12" fill="var(--muted)">2 H<tspan dy="-4.3" font-size="8.9">+</tspan><tspan dy="4.3">/H</tspan><tspan dy="3.1" font-size="8.9">2</tspan><tspan dy="-3.1">   0 V</tspan></text><text x="14" y="136.7" font-size="12" fill="var(--muted)">O<tspan dy="3.1" font-size="8.9">2</tspan><tspan dy="-3.1">/H</tspan><tspan dy="3.1" font-size="8.9">2</tspan><tspan dy="-3.1">O   1.23 V</tspan></text><rect x="132" y="44.5" width="48" height="20" rx="2" fill="var(--arrow)" stroke="var(--arrow)" stroke-width="1.3" fill-opacity=".25"/><rect x="132" y="186.1" width="48" height="20" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="1.3" fill-opacity=".55"/><path d="M156 184.1L156 74.5" fill="none" stroke="var(--kaki)" stroke-width="2.2"/><path d="M156 67.5L159.8 76.5L152.2 76.5Z" fill="var(--kaki)"/><text x="156" y="224" text-anchor="middle" font-size="12.5" font-weight="700">TiO<tspan dy="3.2" font-size="9.2">2</tspan></text><text x="156" y="242" text-anchor="middle" font-size="12" fill="var(--muted)">gap 3.2: UV only</text><rect x="258" y="71.1" width="48" height="20" rx="2" fill="var(--arrow)" stroke="var(--arrow)" stroke-width="1.3" fill-opacity=".25"/><rect x="258" y="163.3" width="48" height="20" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="1.3" fill-opacity=".55"/><path d="M282 161.3L282 101.1" fill="none" stroke="var(--kaki)" stroke-width="2.2"/><path d="M282 94.1L285.8 103.1L278.2 103.1Z" fill="var(--kaki)"/><text x="282" y="224" text-anchor="middle" font-size="12.5" font-weight="700">catalyst 1</text><rect x="360" y="27.4" width="48" height="20" rx="2" fill="var(--arrow)" stroke="var(--arrow)" stroke-width="1.3" fill-opacity=".25"/><rect x="360" y="112" width="48" height="20" rx="2" fill="var(--move)" stroke="var(--move)" stroke-width="1.3" fill-opacity=".55"/><path d="M384 110L384 57.4" fill="none" stroke="var(--kaki)" stroke-width="2.2"/><path d="M384 50.4L387.8 59.4L380.2 59.4Z" fill="var(--kaki)"/><text x="384" y="224" text-anchor="middle" font-size="12.5" font-weight="700">catalyst 2</text><text x="333" y="242" text-anchor="middle" font-size="12" fill="var(--muted)">two photons of visible light</text><path d="M308 83.1C330 83.1 334 121 358 121" fill="none" stroke="var(--plum)" stroke-width="2" stroke-linejoin="round"/><path d="M360 121L351 124.8L351 117.2Z" fill="var(--plum)"/></svg>

above 0 V :: can make {H2}
below 1.23 V :: can make {O2}
two photons :: two small gaps in a row

## [practice] Check yourself | try first, then open the answer
? Which longest wavelength could split water in theory? Which one with a gap of 2.0 eV? | 1240/E
: 1240/1.23 = **1010 nm**. 1240/2.0 = **620 nm** (orange).

? {WO3} has its valence band at +3.0 V and its conduction band at +0.4 V. What can it do? | both edges
: It can make **{O2}**, not {H2}. The electrons must be taken by something else, for example {Fe^3+} or a second catalyst.

? {SrTiO3} (gap 3.2 eV) splits water without any voltage, {TiO2} rutile hardly. What must be different? | position
: The conduction band of {SrTiO3} lies about 0.2 V **higher** (more negative). So there is some driving force left for {H2}.

? How many photons does one {H2} need in a simple catalyst, how many in a Z-scheme? | electrons
: Two electrons per {H2}: **2** and **4**.

? Why are Pt grains put on the catalyst, and why must they be tiny and few? | harder
: Electrons collect on Pt, and it is the best catalyst for {H2}. But Pt also catalyzes the **reaction back** ({H2} + {O2}) and it shades the light. So as little as possible.
