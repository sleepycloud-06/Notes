# The attraction that was forgotten | dispersion

## Why everything attracts everything | dipoles by chance
Two argon atoms have no charges, no dipoles and no reason to form a bond. Still, argon becomes a liquid at 87 K. Something holds the atoms together. The electrons of an atom are never still. At one moment there are a few more on the right side, and the atom is a small dipole. This dipole pushes and pulls on the electrons of the neighbor and creates a second dipole there, in the direction that makes the two attract.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="142" viewBox="0 0 446 142" role="img" aria-label="Origin of dispersion: at one moment the electrons of one atom are a little to one side, and this induces a parallel dipole in the other atom, so that they attract" font-size="13.5" fill="var(--ink)"><circle cx="96" cy="66" r="38" fill="var(--arrow)" fill-opacity="0.1"/><circle cx="105" cy="66" r="30" fill="var(--arrow)" fill-opacity="0.25"/><circle cx="96" cy="66" r="4" fill="var(--ink)"/><text x="69" y="71" text-anchor="middle" font-size="13">δ+</text><text x="125" y="71" text-anchor="middle" font-size="13">δ−</text><circle cx="246" cy="66" r="38" fill="var(--arrow)" fill-opacity="0.1"/><circle cx="255" cy="66" r="30" fill="var(--arrow)" fill-opacity="0.25"/><circle cx="246" cy="66" r="4" fill="var(--ink)"/><text x="219" y="71" text-anchor="middle" font-size="13">δ+</text><text x="275" y="71" text-anchor="middle" font-size="13">δ−</text><path d="M146.6 66L195.4 66" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M201 66L194 68.9L194 63.1Z" fill="var(--move)"/><path d="M141 66L148 63.1L148 68.9Z" fill="var(--move)"/><text x="96" y="126" text-anchor="middle" font-size="13">a chance dipole …</text><text x="246" y="126" text-anchor="middle" font-size="13">… makes a second one</text><text x="300" y="48" fill="var(--muted)" font-size="13">always attractive,</text><text x="300" y="67" fill="var(--muted)" font-size="13">energy −<tspan font-style="italic">C</tspan><tspan dy="3.1" font-size="9.6">6</tspan><tspan dy="-3.1">/</tspan><tspan font-style="italic">R</tspan><tspan dy="-4.7" font-size="9.6">6</tspan><tspan dy="4.7">,</tspan></text><text x="300" y="86" fill="var(--muted)" font-size="13">grows with size</text></svg>

This attraction is called **dispersion**, or the London force. It is a part of the correlation energy, because the electrons of the two atoms must move together. For two atoms that do not touch, it falls off as

!copy \(\displaystyle E_{\mathrm{disp}}=-\frac{C_6}{R^6}\)

where \(C_6\) grows with the size of the electron clouds. One pair of atoms contributes only some tenths of a kcal/mol. But every pair contributes, and always with the same sign. In a large molecule there are thousands of pairs.

## Why common functionals do not see it | local eyes
LDA, GGAs and meta-GGAs look at the density point by point. If the clouds of two atoms do not overlap, no point knows that there is a second atom. So the functional cannot contain an attraction between them. Hybrids do not help, since exact exchange also needs overlap.

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="250" viewBox="0 0 446 250" role="img" aria-label="Two argon atoms: Hartree–Fock and B3LYP only repel, PBE attracts too weakly, PBE0 with the D4 correction gives a minimum of −0.29 kcal/mol, measured −0.285 at 3.76 Å" font-size="13.5" fill="var(--ink)"><path d="M56 162.7H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="167.1" text-anchor="end" fill="var(--muted)" font-size="12.5">−0.2</text><path d="M56 125.2H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="129.6" text-anchor="end" fill="var(--muted)" font-size="12.5">0</text><path d="M56 87.7H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="92.1" text-anchor="end" fill="var(--muted)" font-size="12.5">0.2</text><path d="M56 50.1H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="54.5" text-anchor="end" fill="var(--muted)" font-size="12.5">0.4</text><path d="M83.7 204L83.7 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="83.7" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">3.5</text><path d="M153 204L153 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="153" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">4</text><path d="M222.2 204L222.2 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="222.2" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">4.5</text><path d="M291.5 204L291.5 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="291.5" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">5</text><path d="M360.7 204L360.7 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="360.7" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">5.5</text><path d="M430 204L430 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="430" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">6</text><path d="M56 16V204H430" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><path d="M56 125.2L430 125.2" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-linejoin="round"/><text x="243" y="243" text-anchor="middle" fill="var(--muted)" font-size="13">distance (Å)</text><text x="54" y="11" fill="var(--muted)" font-size="13">interaction energy (kcal/mol)</text><path d="M97.6 36.3C101.2 42.9 112.8 65.9 119.7 75.8 126.6 85.8 131.3 89.9 139.1 95.7 147 101.6 153 106.7 166.8 111.1 180.7 115.5 201.4 119.8 222.2 122 243 124.3 256.9 124.1 291.5 124.6 326.1 125.2 406.9 125.1 430 125.2" fill="none" stroke="var(--muted)" stroke-width="2.2" stroke-linejoin="round"/><text x="100.3" y="31.4" fill="var(--muted)" font-size="13">Hartree–Fock</text><path d="M83.7 28.6C86 33 91.6 46.5 97.6 55.2 103.6 63.9 112.8 74.3 119.7 80.5 126.6 86.8 131.3 89.3 139.1 92.9 147 96.6 153 99.3 166.8 102.5 180.7 105.7 201.4 109.2 222.2 111.9 243 114.6 256.9 116.6 291.5 118.6 326.1 120.7 406.9 123.3 430 124.3" fill="none" stroke="var(--kaki)" stroke-width="2.2" stroke-linejoin="round"/><text x="201.4" y="100.8" fill="var(--kaki)" font-size="13">B3LYP</text><path d="M83.7 99.7C86 103.5 91.6 115.4 97.6 122.4 103.6 129.4 112.8 137.3 119.7 141.5 126.6 145.7 131.3 146.5 139.1 147.7 147 148.9 153 149.7 166.8 148.6 180.7 147.6 201.4 143.9 222.2 141.1 243 138.4 256.9 134.8 291.5 132.3 326.1 129.8 406.9 127.2 430 126.1" fill="none" stroke="var(--arrow)" stroke-width="2.2" stroke-linejoin="round"/><text x="155.7" y="141.1" fill="var(--arrow)" font-size="13">PBE</text><path d="M56 64.6C60.6 78.2 76.8 129.5 83.7 146.2 90.6 162.9 91.6 159.7 97.6 165 103.6 170.3 112.8 175.6 119.7 178.1 126.6 180.6 131.3 180.3 139.1 179.8 147 179.3 153 178.5 166.8 174.9 180.7 171.4 201.4 163.9 222.2 158.6 243 153.2 256.9 147.6 291.5 142.8 326.1 138.1 406.9 132.2 430 130.1" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><text x="215.3" y="168.4" fill="var(--move)" font-size="13">PBE0-D4</text><circle cx="119.7" cy="178.7" r="5" fill="var(--ink)" stroke="var(--surface)" stroke-width="1.6"/><text x="123.9" y="195.6" font-size="13">measured</text></svg>
!cap Two argon atoms, from Lab 6. The black dot is measured.

Hartree–Fock and B3LYP find only repulsion. With B3LYP alone, argon would never become a liquid. PBE shows some attraction, but it comes from the overlap region and dies away too quickly. It has nothing to do with dispersion.

### 讲解: 为什么普通泛函看不到色散
**色散力**：一个原子的电子某一瞬间偏向一边，成了小偶极，它诱导邻居产生同向排列的偶极，两者相吸。能量 −C_6/R^6。它来自两边电子的**同步运动**，属于相关能。

LDA/GGA/meta-GGA 都是“逐点看密度”。两个原子的电子云不重叠时，没有任何一个点知道旁边还有一个原子，所以这种吸引完全缺失。B3LYP 算两个氩原子只有排斥，按它算氩永远不会液化。

## The repair | D3, D4 and VV10
The missing attraction can simply be added:

!copy \(\displaystyle E_{\mathrm{DFT\text{-}D}}=E_{\mathrm{DFT}}-\sum_{A<B}\frac{C_6^{AB}}{R_{AB}^6+(\mathrm{damping})}-\ldots\)

The sum runs over all pairs of atoms. The numbers \(C_6\) have been calculated once and for all, for atoms in different surroundings. **D3** (Grimme, 2010) chooses them from the number of neighbors of each atom, and **D4** also uses the atomic charges. The damping switches the term off when two atoms are so close that the functional describes them already. A term with \(R^8\) is added in the same way.

Functionals with **-V** in the name, such as ωB97M-V, calculate the dispersion from the density itself, with a formula called VV10.

The cost of D3 or D4 is a fraction of a second. So there is no reason to leave it out:

!copy Always use a dispersion correction, also for reactions inside one molecule.

### Worked example: Argon with one line of arithmetic
For two argon atoms \(C_6=64.3\) in atomic units, a number that can be derived from measured spectra. How deep is the well at 3.76 Å?

1. The distance in bohr is \(3.76/0.5292=7.105\).
2. \(R^6=7.105^6=1.286\times10^5\).
3. \(E=-64.3/(1.286\times10^5)=-5.00\times10^{-4}\) hartree = **−0.31 kcal/mol**.

The measured well is −0.285 kcal/mol deep. In reality the repulsion has already started at this distance, and further terms of the attraction help. The two nearly cancel.

### 讲解: 补上去就行，几乎不花时间
**D3/D4**：对所有原子对加上 −C_6/R^6（再加 R^8 项），短距离用阻尼函数关掉，避免和泛函重复计算。C_6 是预先算好的表，D3 按配位数选取，D4 还考虑电荷。计算时间不到一秒。

**-V（VV10）**：直接由密度算出色散。

规矩：**永远带色散校正**。它不仅影响分子之间，也影响大分子内部的构象、反应能和势垒。

## Dispersion inside molecules | more than a correction
Chemists learn that bulky groups repel each other. That is half of the story. Hexaphenylethane, with six phenyl rings around one C–C bond, falls apart into radicals and has never been isolated. If you attach twelve *tert*-butyl groups to its rings, the molecule becomes *more* crowded, and yet it is stable enough for a crystal structure. Grimme and Schreiner showed in 2011 that dispersion between the *tert*-butyl groups holds it together. A calculation without dispersion gets even the sign of such effects wrong.

For the same reason, DFT without dispersion makes folded molecules look less stable than stretched ones, crystals too large, and the binding of a substrate to a catalyst too weak. Many disagreements between DFT and experiment that were published before 2010 had this simple cause.

## Common confusions | why each one is tempting
- **“Dispersion matters only for noble gases and stacked rings.”** Every C–H group has it. For a reaction in which two molecules of 20 atoms come together, it can be 10 kcal/mol or more.
- **“Hydrogen bonds are not affected.”** They are mostly electrostatic, but dispersion adds a noticeable part to them as well (Unit 10).
- **“The D3 term is an ugly fix without physics.”** The form of the term and its \(C_6\) numbers come from theory. Only the damping has two or three fitted numbers for each functional.
- **“I can add D3 to any functional.”** Not to those that contain dispersion already. ωB97M-V with D3 on top would count it twice.

## [copy] In your notebook | drawings first, then the why
### Two argon atoms
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="250" viewBox="0 0 446 250" role="img" aria-label="Two argon atoms: Hartree–Fock and B3LYP only repel, PBE attracts too weakly, PBE0 with the D4 correction gives a minimum of −0.29 kcal/mol, measured −0.285 at 3.76 Å" font-size="13.5" fill="var(--ink)"><path d="M56 162.7H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="167.1" text-anchor="end" fill="var(--muted)" font-size="12.5">−0.2</text><path d="M56 125.2H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="129.6" text-anchor="end" fill="var(--muted)" font-size="12.5">0</text><path d="M56 87.7H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="92.1" text-anchor="end" fill="var(--muted)" font-size="12.5">0.2</text><path d="M56 50.1H430" fill="none" stroke="var(--muted)" stroke-width="0.7" stroke-linejoin="round" opacity="0.35"/><text x="49" y="54.5" text-anchor="end" fill="var(--muted)" font-size="12.5">0.4</text><path d="M83.7 204L83.7 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="83.7" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">3.5</text><path d="M153 204L153 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="153" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">4</text><path d="M222.2 204L222.2 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="222.2" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">4.5</text><path d="M291.5 204L291.5 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="291.5" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">5</text><path d="M360.7 204L360.7 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="360.7" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">5.5</text><path d="M430 204L430 208" fill="none" stroke="var(--muted)" stroke-width="1" stroke-linejoin="round"/><text x="430" y="221" text-anchor="middle" fill="var(--muted)" font-size="12.5">6</text><path d="M56 16V204H430" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/><path d="M56 125.2L430 125.2" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-linejoin="round"/><text x="243" y="243" text-anchor="middle" fill="var(--muted)" font-size="13">distance (Å)</text><text x="54" y="11" fill="var(--muted)" font-size="13">interaction energy (kcal/mol)</text><path d="M97.6 36.3C101.2 42.9 112.8 65.9 119.7 75.8 126.6 85.8 131.3 89.9 139.1 95.7 147 101.6 153 106.7 166.8 111.1 180.7 115.5 201.4 119.8 222.2 122 243 124.3 256.9 124.1 291.5 124.6 326.1 125.2 406.9 125.1 430 125.2" fill="none" stroke="var(--muted)" stroke-width="2.2" stroke-linejoin="round"/><text x="100.3" y="31.4" fill="var(--muted)" font-size="13">Hartree–Fock</text><path d="M83.7 28.6C86 33 91.6 46.5 97.6 55.2 103.6 63.9 112.8 74.3 119.7 80.5 126.6 86.8 131.3 89.3 139.1 92.9 147 96.6 153 99.3 166.8 102.5 180.7 105.7 201.4 109.2 222.2 111.9 243 114.6 256.9 116.6 291.5 118.6 326.1 120.7 406.9 123.3 430 124.3" fill="none" stroke="var(--kaki)" stroke-width="2.2" stroke-linejoin="round"/><text x="201.4" y="100.8" fill="var(--kaki)" font-size="13">B3LYP</text><path d="M83.7 99.7C86 103.5 91.6 115.4 97.6 122.4 103.6 129.4 112.8 137.3 119.7 141.5 126.6 145.7 131.3 146.5 139.1 147.7 147 148.9 153 149.7 166.8 148.6 180.7 147.6 201.4 143.9 222.2 141.1 243 138.4 256.9 134.8 291.5 132.3 326.1 129.8 406.9 127.2 430 126.1" fill="none" stroke="var(--arrow)" stroke-width="2.2" stroke-linejoin="round"/><text x="155.7" y="141.1" fill="var(--arrow)" font-size="13">PBE</text><path d="M56 64.6C60.6 78.2 76.8 129.5 83.7 146.2 90.6 162.9 91.6 159.7 97.6 165 103.6 170.3 112.8 175.6 119.7 178.1 126.6 180.6 131.3 180.3 139.1 179.8 147 179.3 153 178.5 166.8 174.9 180.7 171.4 201.4 163.9 222.2 158.6 243 153.2 256.9 147.6 291.5 142.8 326.1 138.1 406.9 132.2 430 130.1" fill="none" stroke="var(--move)" stroke-width="2.2" stroke-linejoin="round"/><text x="215.3" y="168.4" fill="var(--move)" font-size="13">PBE0-D4</text><circle cx="119.7" cy="178.7" r="5" fill="var(--ink)" stroke="var(--surface)" stroke-width="1.6"/><text x="123.9" y="195.6" font-size="13">measured</text></svg>

origin :: chance dipole induces a second one, \(-C_6/R^6\)
missing in :: Hartree–Fock, LDA, GGA, meta-GGA and hybrids
repair :: D3, D4 (sum over pairs) or VV10 (-V)
rule :: always on, but never twice
### Size
one pair :: some tenths of a kcal/mol
large molecules :: 10 kcal/mol and more, also for reaction energies

## [practice] Check yourself | try first, then open the answer
? The distance of two atoms doubles. By which factor does their dispersion energy fall?
: \(2^6=64\).
? PBE without a correction finds a shallow minimum for argon. Why is it wrong to say that PBE describes dispersion a little?
: Its attraction comes from the overlap of the two clouds, so it falls off exponentially. At 6 Å it is −0.005, while PBE0-D4 gives −0.026 kcal/mol. The physics is different, and in other systems the false attraction can be zero or much too strong.
? For which step of a catalytic cycle does a missing dispersion correction hurt most: a hydrogen atom moves inside the complex, or a substrate binds to the complex?
: The binding. New contacts between many atoms are formed, and all of them attract. When a hydrogen moves inside the complex, the contacts before and after are similar, and most of the error cancels.

**思路** 误差能不能抵消，看反应前后“接触面积”变没变。两个分子变一个，色散变化最大。
