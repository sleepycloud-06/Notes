# The energy of a determinant | two kinds of repulsion, and a simple way to count

## Count electrons, then count pairs | the energy formula
Suppose you have chosen the orbitals and put the electrons into them as a Slater determinant. What is its energy? The long determinant multiplies out into thousands of terms, but nearly all of them vanish. What remains can be counted on your fingers.

**Each electron** brings its kinetic energy and its attraction to all nuclei. Call this \(h_i\) for the orbital \(i\).

**Each pair of electrons** brings a repulsion. Think of the two orbitals as clouds of charge. The repulsion of the clouds is the **Coulomb integral**
\[J_{ij}=\iint\frac{|\phi_i(1)|^2\,|\phi_j(2)|^2}{r_{12}}\,d\tau_1d\tau_2\]

**Each pair with equal spins** gets a part of it back. These two electrons keep out of each other's way (the Fermi hole of Unit 2), so they repel less than two independent clouds. The rebate is the **exchange integral**
\[K_{ij}=\iint\frac{\phi_i(1)\phi_j(1)\,\phi_i(2)\phi_j(2)}{r_{12}}\,d\tau_1d\tau_2\]

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="176" viewBox="0 0 446 176" role="img" aria-label="Counting repulsion: every pair of electrons adds a Coulomb energy J; every pair with equal spins also gets a rebate, the exchange energy K" font-size="13.5" fill="var(--ink)"><circle cx="74" cy="62" r="30" fill="var(--move)" fill-opacity="0.22"/><circle cx="74" cy="62" r="16.5" fill="var(--move)" fill-opacity="0.28"/><circle cx="142" cy="62" r="30" fill="var(--move)" fill-opacity="0.22"/><circle cx="142" cy="62" r="16.5" fill="var(--move)" fill-opacity="0.28"/><path d="M74 71.5V52.5M70.8 58L74 52.5L77.2 58" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M142 52.5V71.5M138.8 66L142 71.5L145.2 66" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M97.6 62L118.4 62" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M124 62L117 64.9L117 59.1Z" fill="var(--arrow)"/><path d="M92 62L99 59.1L99 64.9Z" fill="var(--arrow)"/><text x="108" y="116" text-anchor="middle" font-size="13" font-weight="700">opposite spins</text><text x="108" y="136" text-anchor="middle" fill="var(--arrow)" font-size="14">pay <tspan font-style="italic">J</tspan></text><text x="108" y="160" text-anchor="middle" fill="var(--muted)" font-size="12.5">the clouds repel each other</text><circle cx="296" cy="62" r="30" fill="var(--move)" fill-opacity="0.22"/><circle cx="296" cy="62" r="16.5" fill="var(--move)" fill-opacity="0.28"/><circle cx="364" cy="62" r="30" fill="var(--move)" fill-opacity="0.22"/><circle cx="364" cy="62" r="16.5" fill="var(--move)" fill-opacity="0.28"/><path d="M296 71.5V52.5M292.8 58L296 52.5L299.2 58" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M364 71.5V52.5M360.8 58L364 52.5L367.2 58" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M319.6 62L340.4 62" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M346 62L339 64.9L339 59.1Z" fill="var(--arrow)"/><path d="M314 62L321 59.1L321 64.9Z" fill="var(--arrow)"/><text x="330" y="116" text-anchor="middle" font-size="13" font-weight="700">equal spins</text><text x="330" y="136" text-anchor="middle" fill="var(--arrow)" font-size="14">pay <tspan font-style="italic">J</tspan> − <tspan font-style="italic">K</tspan></text><text x="330" y="160" text-anchor="middle" fill="var(--muted)" font-size="12.5">a rebate, because they stay apart</text><path d="M222 24L222 164" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/></svg>

!copy \(E=\sum_i h_i+\sum_{\mathrm{pairs}}J_{ij}-\sum_{\mathrm{pairs,\ equal\ spin}}K_{ij}\)

### Worked example: Beryllium, 1s^2 2s^2
Four electrons: 1s↑, 1s↓, 2s↑, 2s↓. The one-electron part is \(2h_1+2h_2\). There are six pairs. One pair inside 1s gives \(J_{11}\), one inside 2s gives \(J_{22}\), and four pairs between 1s and 2s give \(4J_{12}\). Of these four, two have equal spins (↑↑ and ↓↓) and give \(-2K_{12}\). So
\[E=2h_1+2h_2+J_{11}+J_{22}+4J_{12}-2K_{12}\]

### 讲解: 能量就是“数人头、数对子”
行列式展开虽然有很多项，最后只剩下很简单的规则：

一、**每个电子**贡献 \(h\)（动能 + 核吸引）；
二、**每一对电子**贡献一个库仑排斥 \(J\)，就是两团电荷云的静电排斥；
三、**自旋相同的每一对**再退回一个交换能 \(K\)，因为它们互相躲开，实际排斥没有那么大。

写任何电子组态的能量，先数电子，再数对子，最后数同自旋的对子。

## An electron does not repel itself | a small remark with large consequences
In the formula each pair counts once, and there is no pair of an electron with itself. In programs it is more convenient to let the sums run over everything, including \(i=j\). Then a term \(J_{ii}\) appears, in which an electron repels its own cloud. This is nonsense, but no harm is done, because the exchange term with \(i=j\) is exactly the same integral:

!copy \(J_{ii}=K_{ii}\), so in Hartree–Fock the false self-repulsion cancels exactly.

Keep this in mind. In DFT the exchange term is replaced by an approximation, and then this cancellation is no longer exact. The leftover, the **self-interaction error**, is behind most of the famous failures of DFT (Unit 6).

### 讲解: 记住这个抵消，它是 DFT 的伏笔
程序里求和常常把 i = j 也算进去，于是出现“电子排斥自己”的荒唐项 \(J_{ii}\)。好在交换项里也有 \(K_{ii}\)，两者**完全相等，刚好抵消**。

DFT 把交换换成了近似公式，抵消就不再完美，剩下的部分叫**自相互作用误差**。第 6 单元里 DFT 的很多毛病，根源都在这里。

## Exchange decides between spin states | the energy formula at work
Put one electron of helium into 1s and one into 2s. With equal spins (triplet) the pair pays \(J-K\). With opposite spins in a proper singlet it pays \(J+K\). The gap between them is \(2K\), and it is measured to be 0.80 eV, so \(K=0.40\) eV.

The same bookkeeping explains Hund's rule and the high-spin complexes of iron. Every pair of equal spins saves one \(K\). Five electrons with equal spins form ten such pairs, which is why the half-filled d shell is so stable.

## Common confusions | why each one is tempting
- **“K is a second force.”** There is only the electric repulsion. \(K\) corrects \(J\) for the fact that equal spins avoid each other.
- **“Only electrons in the same orbital repel each other.”** Every pair does. Electrons in the same orbital simply have a larger \(J\).
- **“Electrons with opposite spins also get K.”** Not in a determinant with these spins. That is why it cannot describe how opposite spins avoid each other.

## [copy] In your notebook | drawings first, then the why
### Counting
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="176" viewBox="0 0 446 176" role="img" aria-label="Counting repulsion: every pair of electrons adds a Coulomb energy J; every pair with equal spins also gets a rebate, the exchange energy K" font-size="13.5" fill="var(--ink)"><circle cx="74" cy="62" r="30" fill="var(--move)" fill-opacity="0.22"/><circle cx="74" cy="62" r="16.5" fill="var(--move)" fill-opacity="0.28"/><circle cx="142" cy="62" r="30" fill="var(--move)" fill-opacity="0.22"/><circle cx="142" cy="62" r="16.5" fill="var(--move)" fill-opacity="0.28"/><path d="M74 71.5V52.5M70.8 58L74 52.5L77.2 58" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M142 52.5V71.5M138.8 66L142 71.5L145.2 66" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M97.6 62L118.4 62" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M124 62L117 64.9L117 59.1Z" fill="var(--arrow)"/><path d="M92 62L99 59.1L99 64.9Z" fill="var(--arrow)"/><text x="108" y="116" text-anchor="middle" font-size="13" font-weight="700">opposite spins</text><text x="108" y="136" text-anchor="middle" fill="var(--arrow)" font-size="14">pay <tspan font-style="italic">J</tspan></text><text x="108" y="160" text-anchor="middle" fill="var(--muted)" font-size="12.5">the clouds repel each other</text><circle cx="296" cy="62" r="30" fill="var(--move)" fill-opacity="0.22"/><circle cx="296" cy="62" r="16.5" fill="var(--move)" fill-opacity="0.28"/><circle cx="364" cy="62" r="30" fill="var(--move)" fill-opacity="0.22"/><circle cx="364" cy="62" r="16.5" fill="var(--move)" fill-opacity="0.28"/><path d="M296 71.5V52.5M292.8 58L296 52.5L299.2 58" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M364 71.5V52.5M360.8 58L364 52.5L367.2 58" fill="none" stroke="var(--move)" stroke-width="1.6" stroke-linejoin="round"/><path d="M319.6 62L340.4 62" fill="none" stroke="var(--arrow)" stroke-width="1.6" stroke-linejoin="round"/><path d="M346 62L339 64.9L339 59.1Z" fill="var(--arrow)"/><path d="M314 62L321 59.1L321 64.9Z" fill="var(--arrow)"/><text x="330" y="116" text-anchor="middle" font-size="13" font-weight="700">equal spins</text><text x="330" y="136" text-anchor="middle" fill="var(--arrow)" font-size="14">pay <tspan font-style="italic">J</tspan> − <tspan font-style="italic">K</tspan></text><text x="330" y="160" text-anchor="middle" fill="var(--muted)" font-size="12.5">a rebate, because they stay apart</text><path d="M222 24L222 164" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" stroke-linejoin="round"/></svg>

each electron :: \(h\): kinetic energy and attraction
each pair :: \(+J\): two clouds repel
equal spins :: \(-K\): they keep apart
itself :: \(J_{ii}=K_{ii}\), cancels
### Examples
He, 1s^2 :: \(2h+J\)
Be :: \(2h_1+2h_2+J_{11}+J_{22}+4J_{12}-2K_{12}\)
triplet − singlet :: \(-2K\)

## [practice] Check yourself | try first, then open the answer
? Write the energy of lithium, 1s^2 2s^1, in terms of \(h\), \(J\) and \(K\).
: Three electrons give \(2h_1+h_2\). Three pairs: one inside 1s (\(J_{11}\)), and two between 2s↑ and each 1s electron (\(2J_{12}\)). One of these two has equal spins (\(-K_{12}\)). So \(E=2h_1+h_2+J_{11}+2J_{12}-K_{12}\).
? Test the formula for helium with the function of Unit 2, \(\zeta=1.6875\). There \(h=\zeta^2/2-2\zeta\) and \(J=\frac58\zeta\).
: \(h=1.4238-3.3750=-1.9512\) and \(J=1.0547\). Then \(E=2h+J=-3.9023+1.0547=-2.8477\) hartree, the same as before.
? A carbon atom has two electrons in 2p. Compare three arrangements: both in the same orbital; in two orbitals with opposite spins; in two orbitals with equal spins. Use \(J_{same}>J_{different}\).
: The pair pays \(J_{same}\) in the first case, \(J_{different}\) in the second, and \(J_{different}-K\) in the third. The third is the lowest. This is Hund's rule, derived by counting.
