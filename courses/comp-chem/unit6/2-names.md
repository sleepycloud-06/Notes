# Reading the names | and a trap that costs 23 kcal/mol

## Exchange plus correlation | how the short names are built
Many names have two halves. The first stands for the exchange part, the second for the correlation part.

- **BLYP:** exchange by Becke (1988), correlation by Lee, Yang and Parr.
- **BP86:** the same exchange with a correlation functional by Perdew (1986).
- **PBE:** both halves by Perdew, Burke and Ernzerhof (1996).
- **B3LYP:** Becke's mixture with three parameters, of which 20% is exact exchange, with the correlation of LYP.
- **PBE0:** PBE with 25% exact exchange. The zero stands for the number of fitted parameters. Gaussian calls it `PBE1PBE`.
- **M06-2X:** from Minnesota, 2006, with twice as much exact exchange as its sister M06 (54%).

Then there are letters in front and behind:

!copy
| Letters | Meaning | Examples |
|---|---|---|
| ω, CAM, LC | more exact exchange at long distance | ωB97M-V, CAM-B3LYP |
| HSE | exact exchange only at short distance, for solids | HSE06 |
| -D3, -D3(BJ), -D4 | dispersion added as a sum over pairs of atoms | PBE0-D4 |
| -V | dispersion calculated from the density (VV10) | ωB97X-V |
| -3c | a complete package with its own small basis set and corrections | r2SCAN-3c |
| rev, r | a revised version | revPBE, r2SCAN |

### 讲解: 名字怎么拆
短名字 = 交换部分 + 相关部分：BLYP = Becke 交换 + LYP 相关；PBE 两部分都是 Perdew–Burke–Ernzerhof。

前缀 **ω / CAM / LC**：长程用更多精确交换；**HSE**：只在短程用精确交换（算固体省时间）。后缀 **-D3/-D4/-V**：色散校正；**-3c**：配好小基组和校正的套餐。

看到陌生名字，先问三件事：第几级？精确交换多少？色散怎么处理？

## Two schools | derive it or fit it
Some functionals are built from known laws. PBE and r2SCAN contain no number that was adjusted to a molecule. They are robust: when they fail, they fail in a way that you can understand, and they work about equally well for molecules, metals and salts.

Others are fitted to large collections of accurate data. ωB97M-V contains 12 fitted numbers, M06-2X about 30. Within the kind of chemistry that they were trained on they are often better. Far away from it nobody knows. Do not trust such a functional for a class of compounds that is not in its tests.

Neither school is right or wrong. If two functionals from different schools agree, you can be much more confident than with either alone.

## The same name, two energies | the B3LYP trap
Here is the energy of the same water molecule with “B3LYP/def2-TZVP” from two programs:

!copy
| Version | Used by default in | Energy (hartree) |
|---|---|---|
| with VWN3 | Gaussian, PySCF | −76.4629 |
| with VWN5 | ORCA, TURBOMOLE | −76.4258 |

The difference is 0.0371 hartree, or **23 kcal/mol**. Nobody made a mistake. B3LYP contains a piece of LDA correlation, and two different fits for it are in use. Both versions give nearly the same reaction energies, as long as you stay with one of them. In ORCA, `B3LYP/G` selects the version of Gaussian. In PySCF, `b3lyp5` selects that of ORCA.

!copy Never subtract energies from two different programs, even if the name of the method is the same.

This is also the reason why the labs of this course use PBE0. It is the same everywhere: PySCF and Psi4 agree for water to 0.02 kcal/mol, and this small rest is the grid and the density fitting.

### 讲解: 同名不同能量
同样写着 B3LYP，Gaussian/PySCF 用 VWN3，ORCA/TURBOMOLE 用 VWN5，水的总能量差 0.037 hartree = **23 kcal/mol**。

各自内部算反应能，结果几乎一样；但**跨程序相减**就会出大错。规矩：一个能量差里的所有数字，必须来自同一个程序、同一个泛函版本、同一基组、同一格点。

## How to write a method down | the sentence every paper needs
A method is complete when somebody else can repeat it. For example:

> Geometries and vibrations: r2SCAN-3c. Energies: ωB97M-V/def2-TZVPP. ORCA 6, default grid.

The usual short form is `ωB97M-V/def2-TZVPP//r2SCAN-3c`. What stands before the double slash was used for the energy, and what stands behind it for the geometry.

### Worked example: Read this line
“Single points at PW6B95-D3(BJ)/def2-QZVP on PBEh-3c geometries.”

1. **Energy:** functional PW6B95, a hybrid meta-GGA, with D3 dispersion in the version of Becke and Johnson, and a very large basis set.
2. **Geometry:** PBEh-3c, a low-cost package with a small basis set.
3. **Is this reasonable?** Yes. A geometry needs less than an energy. The expensive method is used only once per molecule.

## Common confusions | why each one is tempting
- **“The number in the name says how good it is.”** M06 is not better than M05 because of the larger number. Most numbers are years.
- **“B3LYP is B3LYP.”** See the table above.
- **“-D3 is another functional.”** It is an addition that does not change the density. But in a table of results PBE and PBE-D3 are two methods.
- **“A functional without fitted numbers cannot be biased.”** PBE is systematically wrong for many things, such as barriers. It is only not biased toward a training set.

## [copy] In your notebook | drawings first, then the why
### Names
two halves :: exchange + correlation: BLYP, PBE
hybrids :: B3LYP 20%, PBE0 25%, M06-2X 54%
ω, CAM :: exact exchange grows with distance
-D4, -V :: dispersion included
### The trap
B3LYP :: two versions, water differs by 23 kcal/mol
rule :: one program, one version, one basis set, one grid for all energies of a difference
### Writing it down
energy // geometry :: `ωB97M-V/def2-TZVPP//r2SCAN-3c`

## [practice] Check yourself | try first, then open the answer
? Take apart the name CAM-B3LYP-D3(BJ).
: B3LYP (Becke exchange with exact exchange, LYP correlation) in a version with a share of exact exchange that grows with the distance between the electrons (CAM), plus a D3 dispersion correction with Becke–Johnson damping.
? You optimized all intermediates of a reaction in ORCA with B3LYP and find a published transition state calculated in Gaussian with B3LYP and the same basis set. Can you use its energy for your barrier?
: No. The two versions differ by many kcal/mol in the total energy, and grids and other settings differ too. Take the published geometry as a starting point, and calculate it again in ORCA.
? A functional was fitted to organic molecules. A colleague uses it for a copper complex, and the result agrees with experiment. Does this show that the functional is good for copper complexes?
: One agreement shows little. It may be a cancellation of errors. The functional needs a test on several copper complexes with reliable reference data, or at least a comparison with a functional from the other school.
