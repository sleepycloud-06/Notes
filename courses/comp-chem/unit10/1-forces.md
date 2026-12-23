# Four forces between molecules | and how large each one is

## Take the attraction apart | a useful accounting
When two molecules come together without forming a bond, the energy changes by a few kcal/mol. This number can be divided into four parts, each with its own physics:

- **Electrostatics.** The fixed charge clouds and nuclei attract or repel each other. A positive hydrogen atom looks for a negative oxygen atom.
- **Exchange repulsion.** Where the clouds overlap, electrons of equal spin get in each other's way. This is why molecules have a size.
- **Induction.** The field of one molecule shifts the electrons of the other, which creates a dipole and an attraction. Part of it is a small transfer of charge.
- **Dispersion.** Chance dipoles that induce each other ([Unit 6](https://sleepycloud-06.github.io/Notes/courses/comp-chem/unit6-functionals.html#s4)).

A method called **SAPT** (symmetry-adapted perturbation theory) calculates these parts one by one. Here they are for six pairs of molecules:

| kcal/mol | Electrostatics | Repulsion | Induction | Dispersion | Sum | Accurate |
|---|---|---|---|---|---|---|
| water dimer | −8.8 | +7.1 | −2.1 | −1.3 | −5.1 | −5.0 |
| ammonia dimer | −5.2 | +4.4 | −0.8 | −1.2 | −2.8 | −3.2 |
| formic acid dimer | −33.5 | +36.0 | −16.7 | −6.2 | −20.4 | −18.8 |
| benzene and water | −3.2 | +3.1 | −0.9 | −2.1 | −3.1 | −3.3 |
| methane dimer | −0.1 | +0.5 | 0.0 | −0.5 | −0.2 | −0.5 |
| benzene dimer, stacked | −2.9 | +9.2 | −1.0 | −8.1 | −2.8 | −2.6 |

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="376" viewBox="0 0 446 376" role="img" aria-label="Four parts of the interaction energy for five pairs of molecules: electrostatics is largest for hydrogen bonds, dispersion for the stack of benzene rings" font-size="13.5" fill="var(--ink)"><rect x="8" y="6" width="12" height="12" rx="2.5" fill="var(--arrow)"/><text x="26" y="16.8" font-size="13">electrostatics</text><rect x="124" y="6" width="12" height="12" rx="2.5" fill="var(--kaki)"/><text x="142" y="16.8" font-size="13">repulsion</text><rect x="218" y="6" width="12" height="12" rx="2.5" fill="var(--plum)"/><text x="236" y="16.8" font-size="13">induction</text><rect x="312" y="6" width="12" height="12" rx="2.5" fill="var(--move)"/><text x="330" y="16.8" font-size="13">dispersion</text><path d="M201.2 36L201.2 346" fill="none" stroke="var(--muted)" stroke-width="0.6" stroke-linejoin="round"/><path d="M247.6 36L247.6 346" fill="none" stroke="var(--muted)" stroke-width="0.6" stroke-linejoin="round"/><path d="M340.4 36L340.4 346" fill="none" stroke="var(--muted)" stroke-width="0.6" stroke-linejoin="round"/><path d="M386.8 36L386.8 346" fill="none" stroke="var(--muted)" stroke-width="0.6" stroke-linejoin="round"/><text x="8" y="68" font-size="13" font-weight="700">water dimer</text><rect x="191.6" y="42" width="102.4" height="9" rx="2" fill="var(--arrow)"/><rect x="294" y="53.5" width="82.7" height="9" rx="2" fill="var(--kaki)"/><rect x="269.5" y="65" width="24.5" height="9" rx="2" fill="var(--plum)"/><rect x="279.3" y="76.5" width="14.7" height="9" rx="2" fill="var(--move)"/><text x="8" y="126" font-size="13" font-weight="700">ammonia dimer</text><rect x="233.7" y="100" width="60.3" height="9" rx="2" fill="var(--arrow)"/><rect x="294" y="111.5" width="50.6" height="9" rx="2" fill="var(--kaki)"/><rect x="284.8" y="123" width="9.2" height="9" rx="2" fill="var(--plum)"/><rect x="280.2" y="134.5" width="13.8" height="9" rx="2" fill="var(--move)"/><text x="8" y="184" font-size="13" font-weight="700">benzene and water</text><rect x="256.9" y="158" width="37.1" height="9" rx="2" fill="var(--arrow)"/><rect x="294" y="169.5" width="35.4" height="9" rx="2" fill="var(--kaki)"/><rect x="283.8" y="181" width="10.2" height="9" rx="2" fill="var(--plum)"/><rect x="270.2" y="192.5" width="23.8" height="9" rx="2" fill="var(--move)"/><text x="8" y="242" font-size="13" font-weight="700">methane dimer</text><rect x="292.4" y="216" width="1.6" height="9" rx="2" fill="var(--arrow)"/><rect x="294" y="227.5" width="6.3" height="9" rx="2" fill="var(--kaki)"/><rect x="293.7" y="239" width="1" height="9" rx="2" fill="var(--plum)"/><rect x="287.7" y="250.5" width="6.3" height="9" rx="2" fill="var(--move)"/><text x="8" y="300" font-size="13" font-weight="700">benzene, stacked</text><rect x="260.1" y="274" width="33.9" height="9" rx="2" fill="var(--arrow)"/><rect x="294" y="285.5" width="106.3" height="9" rx="2" fill="var(--kaki)"/><rect x="282.9" y="297" width="11.1" height="9" rx="2" fill="var(--plum)"/><rect x="199.9" y="308.5" width="94.1" height="9" rx="2" fill="var(--move)"/><path d="M294 34L294 348" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="201.2" y="362" text-anchor="middle" fill="var(--muted)" font-size="12.5">−8</text><text x="247.6" y="362" text-anchor="middle" fill="var(--muted)" font-size="12.5">−4</text><text x="294" y="362" text-anchor="middle" fill="var(--muted)" font-size="12.5">0</text><text x="340.4" y="362" text-anchor="middle" fill="var(--muted)" font-size="12.5">+4</text><text x="386.8" y="362" text-anchor="middle" fill="var(--muted)" font-size="12.5">+8</text><text x="8" y="362" fill="var(--muted)" font-size="12.5">kcal/mol</text></svg>

In the **water dimer** the electrostatic part is the largest attraction, and the repulsion takes most of it away. Dispersion is small, but it is still a quarter of the sum. In the **methane dimer** nothing but dispersion is left. In the **stack** of two benzene molecules dispersion is almost three times as large as the electrostatic part.

(These numbers come from the simplest version of the method, SAPT0. The sums agree with accurate values to 0.4 kcal/mol, except for the very strong pair of formic acid.)

### 讲解: 分子间作用力拆成四份
1. **静电**：固定电荷分布之间的吸引/排斥；
2. **交换排斥**：电子云重叠时泡利原理造成的排斥，决定分子的“大小”；
3. **诱导**：一方的电场使另一方极化；
4. **色散**：瞬时偶极相互诱导。

SAPT 方法能把它们一项项算出来。看表：氢键以静电为主，但色散也占不少；甲烷二聚体和苯的堆积几乎全靠色散。所以“氢键 = 静电，堆积 = 色散”只是大致正确。

## How far each force reaches | powers of the distance
!copy
| Interaction | Falls off as | Example at 5 Å in vacuum |
|---|---|---|
| ion and ion | \(1/R\) | 66 kcal/mol |
| ion and dipole | \(1/R^2\) | 5 (ion and water) |
| dipole and dipole | \(1/R^3\) | 0.8 (two water molecules in line) |
| dispersion | \(1/R^6\) | some tenths |
| exchange repulsion | exponential | zero |

Charges reach far. In a vacuum an ion pair still feels 66 kcal/mol at a distance of 5 Å, and 6.6 at 50 Å. In water the same force is weaker by a factor of 78. This is why salts dissolve, and why a calculation of ions in a vacuum has little to do with a solution.

### Worked example: An ion pair in a vacuum and in water
How strongly do {Na+} and {Cl-} attract each other at 2.8 Å?

1. **Coulomb's law** in handy units: \(E=\frac{332\,q_1q_2}{\varepsilon R}\) kcal/mol, with \(R\) in ångström.
2. **In a vacuum,** \(\varepsilon=1\): \(E=-332/2.8=-119\) kcal/mol, more than a C–H bond.
3. **In water,** \(\varepsilon=78.4\): \(-1.5\) kcal/mol. The ions hardly notice each other.
4. **In a solvent such as toluene,** \(\varepsilon=2.4\): \(-49\) kcal/mol. Ions stay together as pairs.

So before any calculation with ions ask: in which solvent, and is the counterion attached or free?

## More than pairs | molecules influence each other
Three water molecules in a chain attract each other more strongly than three separate pairs would. The first hydrogen bond makes the middle molecule more polar, and this strengthens the second bond. This is called **cooperativity**. In liquid water it adds 15 to 20% to the binding energy. A force field with fixed charges cannot show it, except by using larger charges from the start.

## Common confusions | why each one is tempting
- **“A hydrogen bond is an electrostatic attraction between a plus and a minus.”** Mostly. But electrostatics and repulsion together give only a third of the binding of the water dimer. Induction and dispersion bring the rest.
- **“Benzene rings stack because π orbitals overlap.”** They stack because of dispersion between large flat clouds. The overlap of the π clouds is a repulsion.
- **“The four parts can be measured.”** Only their sum is real. The division is a way of thinking, and different methods divide a little differently.

## [copy] In your notebook | drawings first, then the why
### Four parts
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="376" viewBox="0 0 446 376" role="img" aria-label="Four parts of the interaction energy for five pairs of molecules: electrostatics is largest for hydrogen bonds, dispersion for the stack of benzene rings" font-size="13.5" fill="var(--ink)"><rect x="8" y="6" width="12" height="12" rx="2.5" fill="var(--arrow)"/><text x="26" y="16.8" font-size="13">electrostatics</text><rect x="124" y="6" width="12" height="12" rx="2.5" fill="var(--kaki)"/><text x="142" y="16.8" font-size="13">repulsion</text><rect x="218" y="6" width="12" height="12" rx="2.5" fill="var(--plum)"/><text x="236" y="16.8" font-size="13">induction</text><rect x="312" y="6" width="12" height="12" rx="2.5" fill="var(--move)"/><text x="330" y="16.8" font-size="13">dispersion</text><path d="M201.2 36L201.2 346" fill="none" stroke="var(--muted)" stroke-width="0.6" stroke-linejoin="round"/><path d="M247.6 36L247.6 346" fill="none" stroke="var(--muted)" stroke-width="0.6" stroke-linejoin="round"/><path d="M340.4 36L340.4 346" fill="none" stroke="var(--muted)" stroke-width="0.6" stroke-linejoin="round"/><path d="M386.8 36L386.8 346" fill="none" stroke="var(--muted)" stroke-width="0.6" stroke-linejoin="round"/><text x="8" y="68" font-size="13" font-weight="700">water dimer</text><rect x="191.6" y="42" width="102.4" height="9" rx="2" fill="var(--arrow)"/><rect x="294" y="53.5" width="82.7" height="9" rx="2" fill="var(--kaki)"/><rect x="269.5" y="65" width="24.5" height="9" rx="2" fill="var(--plum)"/><rect x="279.3" y="76.5" width="14.7" height="9" rx="2" fill="var(--move)"/><text x="8" y="126" font-size="13" font-weight="700">ammonia dimer</text><rect x="233.7" y="100" width="60.3" height="9" rx="2" fill="var(--arrow)"/><rect x="294" y="111.5" width="50.6" height="9" rx="2" fill="var(--kaki)"/><rect x="284.8" y="123" width="9.2" height="9" rx="2" fill="var(--plum)"/><rect x="280.2" y="134.5" width="13.8" height="9" rx="2" fill="var(--move)"/><text x="8" y="184" font-size="13" font-weight="700">benzene and water</text><rect x="256.9" y="158" width="37.1" height="9" rx="2" fill="var(--arrow)"/><rect x="294" y="169.5" width="35.4" height="9" rx="2" fill="var(--kaki)"/><rect x="283.8" y="181" width="10.2" height="9" rx="2" fill="var(--plum)"/><rect x="270.2" y="192.5" width="23.8" height="9" rx="2" fill="var(--move)"/><text x="8" y="242" font-size="13" font-weight="700">methane dimer</text><rect x="292.4" y="216" width="1.6" height="9" rx="2" fill="var(--arrow)"/><rect x="294" y="227.5" width="6.3" height="9" rx="2" fill="var(--kaki)"/><rect x="293.7" y="239" width="1" height="9" rx="2" fill="var(--plum)"/><rect x="287.7" y="250.5" width="6.3" height="9" rx="2" fill="var(--move)"/><text x="8" y="300" font-size="13" font-weight="700">benzene, stacked</text><rect x="260.1" y="274" width="33.9" height="9" rx="2" fill="var(--arrow)"/><rect x="294" y="285.5" width="106.3" height="9" rx="2" fill="var(--kaki)"/><rect x="282.9" y="297" width="11.1" height="9" rx="2" fill="var(--plum)"/><rect x="199.9" y="308.5" width="94.1" height="9" rx="2" fill="var(--move)"/><path d="M294 34L294 348" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><text x="201.2" y="362" text-anchor="middle" fill="var(--muted)" font-size="12.5">−8</text><text x="247.6" y="362" text-anchor="middle" fill="var(--muted)" font-size="12.5">−4</text><text x="294" y="362" text-anchor="middle" fill="var(--muted)" font-size="12.5">0</text><text x="340.4" y="362" text-anchor="middle" fill="var(--muted)" font-size="12.5">+4</text><text x="386.8" y="362" text-anchor="middle" fill="var(--muted)" font-size="12.5">+8</text><text x="8" y="362" fill="var(--muted)" font-size="12.5">kcal/mol</text></svg>

electrostatics, exchange, induction, dispersion :: sum = binding energy
hydrogen bond :: electrostatics first, then the others
stack :: dispersion
### Reach
charges :: \(332\,q_1q_2/(\varepsilon R)\) kcal/mol, R in Å
order :: \(1/R\), \(1/R^2\), \(1/R^3\), \(1/R^6\), exponential

## [practice] Check yourself | try first, then open the answer
? Two methane molecules have no dipole moment. Which of the four parts hold them together?
: Only dispersion. The electrostatic part is small and comes from the overlap of the clouds, and induction needs a permanent field, which is weak here.
? At which distance do two unit charges in water have the energy \(RT\) (0.59 kcal/mol)?
: \(R=332/(78.4\times0.59)=7.2\) Å. This is called the Bjerrum length. Closer than that, ions feel each other, farther away heat wins.
? Why does a calculated binding energy of an ion with a neutral molecule in the gas phase say little about the same pair in water?
: In water the ion must first give up its own shell of water molecules, which is worth a large part of its solvation energy. The gas-phase number contains the gain and not the loss.
