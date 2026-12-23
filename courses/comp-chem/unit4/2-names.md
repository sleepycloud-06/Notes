# Reading the names | def2-TZVPD, cc-pVQZ, 6-311+G(d,p)

## Splitting the valence shell | what ζ counts
When carbon forms a bond, its 2p orbital gets tighter in one compound and wider in another. A set with one fixed 2p function cannot follow. With two functions, one tight and one wide, the program can mix them in any ratio. This is a **double-zeta** set, short DZ. With three it is **triple-zeta** (TZ), with four **quadruple-zeta** (QZ). Usually only the valence shell is split, because the inner shells do not change. The letter V in names such as SVP or TZVP stands for this “valence”.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="236" viewBox="0 0 446 236" role="img" aria-label="Basis functions of a carbon atom in def2-SVP: one contracted function for 1s, two each for 2s and 2p, and one set of d functions for polarization, 14 in all" font-size="13.5" fill="var(--ink)"><text x="126" y="39" text-anchor="end" font-size="13" font-weight="700">1s, inner shell</text><circle cx="152" cy="34" r="6" fill="var(--ink)" fill-opacity="0.85"/><text x="436" y="39" text-anchor="end" fill="var(--muted)" font-size="12.5">one function: it hardly changes in a bond</text><text x="126" y="87" text-anchor="end" font-size="13" font-weight="700">2s, valence</text><circle cx="152" cy="82" r="6" fill="var(--move)" fill-opacity="0.85"/><circle cx="187" cy="82" r="9" fill="var(--move)" fill-opacity="0.4"/><text x="436" y="87" text-anchor="end" fill="var(--muted)" font-size="12.5">two: one tight, one wide</text><text x="126" y="135" text-anchor="end" font-size="13" font-weight="700">2p, valence</text><circle cx="152" cy="130" r="6" fill="var(--move)" fill-opacity="0.85"/><circle cx="173" cy="130" r="6" fill="var(--move)" fill-opacity="0.85"/><circle cx="194" cy="130" r="6" fill="var(--move)" fill-opacity="0.85"/><circle cx="229" cy="130" r="9" fill="var(--move)" fill-opacity="0.4"/><circle cx="250" cy="130" r="9" fill="var(--move)" fill-opacity="0.4"/><circle cx="271" cy="130" r="9" fill="var(--move)" fill-opacity="0.4"/><text x="436" y="135" text-anchor="end" fill="var(--muted)" font-size="12.5">two of each: 2 × 3 = 6</text><text x="126" y="183" text-anchor="end" font-size="13" font-weight="700">d, polarization</text><circle cx="152" cy="178" r="6" fill="var(--arrow)" fill-opacity="0.85"/><circle cx="173" cy="178" r="6" fill="var(--arrow)" fill-opacity="0.85"/><circle cx="194" cy="178" r="6" fill="var(--arrow)" fill-opacity="0.85"/><circle cx="215" cy="178" r="6" fill="var(--arrow)" fill-opacity="0.85"/><circle cx="236" cy="178" r="6" fill="var(--arrow)" fill-opacity="0.85"/><text x="436" y="183" text-anchor="end" fill="var(--muted)" font-size="12.5">five: they let the p orbitals bend</text><text x="223" y="222" text-anchor="middle" fill="var(--move)">carbon in def2-SVP: 1 + 2 + 6 + 5 = 14 functions</text></svg>
!cap Carbon in def2-SVP. Small and large dots stand for tight and wide functions.

### 讲解: ζ 数的是“有几档松紧可调”
碳的 2p 轨道在不同化合物里有时收紧、有时放松。只给一个固定大小的函数，没法调；给一紧一松两个，就能按比例混合，这就是**双 ζ（DZ）**，三个是 TZ，四个是 QZ。

内层电子不参与成键，不用分裂，所以叫**价层分裂**（名字里的 V）。

## Bending and reaching out | polarization and diffuse functions
Two more kinds of functions are needed, for different reasons.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="150" viewBox="0 0 446 150" role="img" aria-label="Adding a little d function to a p orbital bends its lobes toward the neighbor; a diffuse function gives a loosely held electron room far outside" font-size="13.5" fill="var(--ink)"><path d="M60 62C40 24 74 14 78 40C80 52 70 60 60 62ZM60 62C40 100 74 110 78 84C80 72 70 64 60 62Z" fill="var(--move)" stroke="var(--move)" stroke-width="1.6" fill-opacity="0.2" stroke-linejoin="round"/><circle cx="60" cy="62" r="3" fill="var(--ink)"/><text x="98" y="66" text-anchor="middle" font-size="17">+</text><circle cx="146" cy="74" r="10" fill="var(--arrow)" fill-opacity="0.35"/><circle cx="122" cy="74" r="10" fill="var(--arrow)" fill-opacity="0.15"/><circle cx="122" cy="50" r="10" fill="var(--arrow)" fill-opacity="0.35"/><circle cx="146" cy="50" r="10" fill="var(--arrow)" fill-opacity="0.15"/><text x="172" y="66" text-anchor="middle" font-size="17">=</text><path d="M204 62C196 20 240 10 238 38C237 52 218 62 204 62ZM204 62C196 104 240 114 238 86C237 72 218 62 204 62Z" fill="var(--move)" stroke="var(--move)" stroke-width="1.6" fill-opacity="0.2" stroke-linejoin="round"/><circle cx="204" cy="62" r="3" fill="var(--ink)"/><path d="M246 62L263.2 62" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-linejoin="round"/><path d="M268 62L262 64.5L262 59.5Z" fill="var(--muted)"/><text x="140" y="136" text-anchor="middle" fill="var(--muted)" font-size="12.8">polarization: the orbital bends toward the bond</text><circle cx="372" cy="62" r="14" fill="var(--move)" fill-opacity="0.75"/><circle cx="372" cy="62" r="28" fill="var(--move)" fill-opacity="0.3"/><circle cx="372" cy="62" r="50" fill="var(--kaki)" stroke="var(--kaki)" stroke-width="1.2" fill-opacity="0.1"/><text x="372" y="136" text-anchor="middle" fill="var(--muted)" font-size="12.8">diffuse: room far outside</text></svg>

**Polarization functions** have a higher angular momentum than the occupied orbitals: p functions on hydrogen, d functions on carbon. Mixed in, they shift the electron cloud to one side, toward the bond. Carbon does not “use its d orbitals”. The d functions only let the p orbitals bend. No serious calculation goes without them. In a name they hide in the letter **P** (as in TZV**P**), or in brackets, as in 6-31G(d,p).

**Diffuse functions** are very wide. They are needed where electrons are held loosely: anions, lone pairs in weak interactions, excited states, and properties such as the dipole moment or the polarizability. In names they appear as a final **D** (def2-TZVP**D**), as **ma-** (ma-def2-TZVP), as **aug-** (aug-cc-pVTZ), or as a plus sign (6-31**+**G).

### 讲解: 极化函数和弥散函数各管什么
**极化函数**：角动量更高一级（氢加 p，碳加 d），作用是让电子云**偏向成键方向**。不是说碳真的用了 d 轨道，只是借它来弯曲 p 轨道。任何正经计算都必须有。

**弥散函数**：特别宽，给**抓得很松的电子**留地方：阴离子、孤对电子的弱相互作用、激发态、偶极矩和极化率。中性分子的普通反应能一般不需要。

两者完全不是一回事，考虑加哪个时先问：电子需要“变形”，还是需要“空间”？

## Three families | which name belongs to whom
!copy
| Family | Double ζ | Triple ζ | Quadruple ζ | With diffuse functions |
|---|---|---|---|---|
| Ahlrichs (def2) | def2-SVP | def2-TZVP | def2-QZVP | def2-TZVPD, ma-def2-TZVP |
| Dunning (cc) | cc-pVDZ | cc-pVTZ | cc-pVQZ | aug-cc-pVTZ |
| Pople | 6-31G(d) | 6-311G(d,p) | | 6-31+G(d) |

- **def2** sets were made for Hartree–Fock and DFT and cover the whole periodic table to radon. They are the best default for DFT. This course uses them.
- **Dunning** sets are “correlation consistent”: each step up adds all functions that bring about the same amount of correlation energy. Use them for coupled cluster and for extrapolation.
- **Pople** sets, such as 6-31G(d), fill the older literature. Read “6-31G” as: six primitives for the core, a valence shell split into three and one. You should know them, but there are better choices of the same size today.

### Worked example: How many basis functions does benzene have in def2-TZVP?
In def2-TZVP a carbon atom has 31 functions and a hydrogen atom 6. Benzene has 6 × 31 + 6 × 6 = **222** functions, for only 21 occupied orbitals. In def2-SVP it is 6 × 14 + 6 × 5 = 114, and in def2-QZVP 6 × 57 + 6 × 30 = 522.

### 讲解: 三大家族怎么选
**def2 系列**：为 DFT 设计，覆盖到氡，做 DFT 首选。**cc 系列**：为相关方法（MP2、CCSD(T)）设计，可以系统外推到基组极限。**Pople 系列**（6-31G* 之类）：老文献里到处都是，要看得懂，但今天不推荐新用。

一篇论文里 B3LYP/6-31G* 是典型的“老配方”，问题不只在泛函，也在基组太小、又没有色散校正。

## Common confusions | why each one is tempting
- **“The star in `6-31G*` and the plus in `6-31+G` mean the same: better.”** The star adds polarization, the plus adds diffuse functions. An anion needs the plus, a bond angle needs the star.
- **“def2-TZVP is always better than def2-SVPD.”** For a neutral reaction yes, for an anion no. See the next section.
- **“D at the end means dispersion.”** In a basis set name it means diffuse. Dispersion corrections are written as D3 or D4 and belong to the functional.

## [copy] In your notebook | drawings first, then the why
### Kinds of functions
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="150" viewBox="0 0 446 150" role="img" aria-label="Adding a little d function to a p orbital bends its lobes toward the neighbor; a diffuse function gives a loosely held electron room far outside" font-size="13.5" fill="var(--ink)"><path d="M60 62C40 24 74 14 78 40C80 52 70 60 60 62ZM60 62C40 100 74 110 78 84C80 72 70 64 60 62Z" fill="var(--move)" stroke="var(--move)" stroke-width="1.6" fill-opacity="0.2" stroke-linejoin="round"/><circle cx="60" cy="62" r="3" fill="var(--ink)"/><text x="98" y="66" text-anchor="middle" font-size="17">+</text><circle cx="146" cy="74" r="10" fill="var(--arrow)" fill-opacity="0.35"/><circle cx="122" cy="74" r="10" fill="var(--arrow)" fill-opacity="0.15"/><circle cx="122" cy="50" r="10" fill="var(--arrow)" fill-opacity="0.35"/><circle cx="146" cy="50" r="10" fill="var(--arrow)" fill-opacity="0.15"/><text x="172" y="66" text-anchor="middle" font-size="17">=</text><path d="M204 62C196 20 240 10 238 38C237 52 218 62 204 62ZM204 62C196 104 240 114 238 86C237 72 218 62 204 62Z" fill="var(--move)" stroke="var(--move)" stroke-width="1.6" fill-opacity="0.2" stroke-linejoin="round"/><circle cx="204" cy="62" r="3" fill="var(--ink)"/><path d="M246 62L263.2 62" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-linejoin="round"/><path d="M268 62L262 64.5L262 59.5Z" fill="var(--muted)"/><text x="140" y="136" text-anchor="middle" fill="var(--muted)" font-size="12.8">polarization: the orbital bends toward the bond</text><circle cx="372" cy="62" r="14" fill="var(--move)" fill-opacity="0.75"/><circle cx="372" cy="62" r="28" fill="var(--move)" fill-opacity="0.3"/><circle cx="372" cy="62" r="50" fill="var(--kaki)" stroke="var(--kaki)" stroke-width="1.2" fill-opacity="0.1"/><text x="372" y="136" text-anchor="middle" fill="var(--muted)" font-size="12.8">diffuse: room far outside</text></svg>

DZ, TZ, QZ :: 2, 3, 4 sizes for each valence orbital
P :: polarization: lets orbitals bend; always needed
D, ma-, aug-, + :: diffuse: room for loosely held electrons
### Default choices for DFT
quick look, first structure :: def2-SVP
standard :: def2-TZVP
near the limit :: def2-QZVP
anion, weak interaction, dipole, excited state :: add diffuse functions: def2-TZVPD

## [practice] Check yourself | try first, then open the answer
? Take these names apart: (a) aug-cc-pVQZ; (b) 6-311+G(2d,p); (c) def2-SVP.
: (a) Dunning set, correlation consistent, polarized, valence quadruple-zeta, augmented with diffuse functions. (b) Pople set: six primitives for the core, valence split three ways (3, 1 and 1 primitives), diffuse functions on the heavy atoms, two sets of d functions on heavy atoms and one set of p on hydrogen. (c) Ahlrichs set, split valence (double-zeta) with polarization.
? Which extra functions matter most for each job? (a) the bond angle in water; (b) the electron affinity of chlorine; (c) the interaction of two methane molecules; (d) the energy of cis- and trans-2-butene.
: (a) Polarization: d functions on oxygen and p functions on hydrogen. (b) Diffuse functions, since {Cl-} holds its last electron loosely. (c) Both: attraction between distant molecules needs room far outside. (d) A normal triple-zeta set with polarization is enough. The two molecules are neutral and similar, and most errors cancel.
? How many functions does a glucose molecule, {C6H12O6}, have in def2-TZVP? Oxygen has 31 like carbon.
: 12 × 31 + 12 × 6 = **444**. A DFT energy of this size takes minutes on a laptop, a CCSD(T) energy would take weeks.
