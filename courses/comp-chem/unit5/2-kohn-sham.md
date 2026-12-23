# The Kohn–Sham trick | calculate what you can, approximate the rest

## Electrons without repulsion | a fictitious twin system
The kinetic energy is the problem. For independent electrons, however, it is no problem at all. They sit in orbitals, and each orbital has a kinetic energy that you can calculate exactly. In 1965 Kohn and Sham had a simple idea: **invent electrons that do not repel each other, but have exactly the same density as the real ones.**

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="178" viewBox="0 0 446 178" role="img" aria-label="Kohn–Sham: the real electrons, which repel each other, are replaced by electrons without repulsion that move in a modified potential and have exactly the same density" font-size="13.5" fill="var(--ink)"><rect x="12" y="26" width="184" height="92" rx="10" fill="var(--surface)" stroke="var(--kaki)" stroke-width="1.8"/><text x="104" y="17" text-anchor="middle" font-size="13.2" font-weight="700">real electrons</text><rect x="250" y="26" width="184" height="92" rx="10" fill="var(--surface)" stroke="var(--move)" stroke-width="1.8"/><text x="342" y="17" text-anchor="middle" font-size="13.2" font-weight="700">Kohn–Sham electrons</text><path d="M44 58L78 92" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M44 58L112 54" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M44 58L146 90" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M44 58L168 56" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M78 92L112 54" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M78 92L146 90" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M78 92L168 56" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M112 54L146 90" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M112 54L168 56" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M146 90L168 56" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><circle cx="44" cy="58" r="7" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="78" cy="92" r="7" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="112" cy="54" r="7" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="146" cy="90" r="7" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="168" cy="56" r="7" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="282" cy="58" r="7" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="316" cy="92" r="7" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="350" cy="54" r="7" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="384" cy="90" r="7" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="406" cy="56" r="7" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><path d="M210.4 72L235.6 72" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-linejoin="round"/><path d="M242 72L234 75.4L234 68.6Z" fill="var(--arrow)"/><path d="M204 72L212 68.6L212 75.4Z" fill="var(--arrow)"/><text x="223" y="60" text-anchor="middle" fill="var(--arrow)" font-size="12.8">same</text><text x="223" y="94" text-anchor="middle" fill="var(--arrow)" font-size="12.8">density</text><text x="104" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.8">all tied together: unsolvable</text><text x="342" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.8">independent: easy orbitals</text><text x="223" y="168" text-anchor="middle" font-size="13">The price: a potential that contains everything we do not know.</text></svg>

To give these fictitious electrons the right density, they must move in a special potential. It replaces, on average, everything that the other electrons do to them. Their orbitals are the **Kohn–Sham orbitals** \(\phi_i\), and the density is the sum of their squares:
\[\rho(\mathbf r)=\sum_i^{\mathrm{occupied}}|\phi_i(\mathbf r)|^2\]

So orbitals come back into a theory that wanted to get rid of them. The reward is large. The kinetic energy of the fictitious electrons, \(T_s\), is not exactly that of the real ones, but it comes very close. In water it is more than 99% of it.

### 讲解: 造一群“不打架”的替身电子
动能是难点。对互不排斥的电子，动能可以用轨道精确算出来。于是 Kohn 和 Sham 想了个办法：**虚构一组互不排斥的电子，让它们的密度和真实电子完全一样。**

为了让替身有正确的密度，它们必须在一个特殊的势场里运动。替身的动能 \(T_s\) 和真实动能非常接近（水分子里超过 99%），剩下的一点点差额和其他未知的东西一起，塞进一个“杂物箱”。

## Four terms | three known, one unknown
Now write down the energy, taking every part from where it is easiest to get:

!copy \(E[\rho]=T_s+\int v_{ext}\,\rho\,d\mathbf r+J[\rho]+E_{xc}[\rho]\)

- \(T_s\) is the kinetic energy of the fictitious electrons, from their orbitals. **Exact.**
- \(\int v_{ext}\rho\) is the attraction to the nuclei. **Exact.**
- \(J[\rho]\) is the classical repulsion of the cloud with itself. **Exact**, for this definition.
- \(E_{xc}[\rho]\), the **exchange–correlation energy**, is everything else: the exchange between equal spins, the correlation, the correction for the false self-repulsion in \(J\), and the small difference between the real kinetic energy and \(T_s\).

<svg xmlns="http://www.w3.org/2000/svg" width="446" height="214" viewBox="0 0 446 214" role="img" aria-label="Energy of water in hartree: kinetic +76.0, attraction to nuclei −199.1, classical repulsion of the clouds +46.8, repulsion of the nuclei +9.2, exchange −9.0, correlation −0.4. Only the last two are approximated" font-size="13.5" fill="var(--ink)"><path d="M262 8L262 176" fill="none" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round"/><rect x="138.6" y="14" width="123.4" height="17" rx="3" fill="var(--muted)" fill-opacity="0.55"/><text x="270" y="27" font-size="13">attraction to the nuclei: −199.1</text><rect x="262" y="41" width="47.1" height="17" rx="3" fill="var(--muted)" fill-opacity="0.55"/><text x="317.1" y="54" font-size="13">kinetic energy <tspan font-style="italic">T</tspan><tspan dy="3.1" font-size="9.6">s</tspan><tspan dy="-3.1">: +76.0</tspan></text><rect x="262" y="68" width="29" height="17" rx="3" fill="var(--muted)" fill-opacity="0.55"/><text x="299" y="81" font-size="13">clouds repel, <tspan font-style="italic">J</tspan>: +46.8</text><rect x="262" y="95" width="5.7" height="17" rx="3" fill="var(--muted)" fill-opacity="0.55"/><text x="275.7" y="108" font-size="13">nuclei repel: +9.2</text><rect x="256.5" y="122" width="5.5" height="17" rx="3" fill="var(--move)" fill-opacity="1"/><text x="248.5" y="135" text-anchor="end" fill="var(--move)" font-size="13">exchange: −9.0</text><rect x="261.8" y="149" width="1.6" height="17" rx="3" fill="var(--move)" fill-opacity="1"/><text x="253.8" y="162" text-anchor="end" fill="var(--move)" font-size="13">correlation: −0.4</text><text x="223" y="204" text-anchor="middle" fill="var(--move)" font-size="13">water, in hartree: only the green parts are approximated</text></svg>

The unknown part of water is only 9 of the 340 hartree in this figure. An error of 1% in it changes the total energy by 0.1%. In the theory of Thomas and Fermi the kinetic energy is approximated as well, and 10% of 76 hartree is an error of 8 hartree. This is why Kohn–Sham DFT works and Thomas–Fermi does not.

### 讲解: 只有一项需要猜
总能量分四块：替身动能 T_s、核吸引、经典库仑排斥 J，这三块**都能精确算**；剩下的全部扔进**交换相关能 E_{xc}**：交换、相关、J 里多算的自排斥，以及真实动能与 T_s 的小差额。

水里 E_{xc} 只占约 9 hartree，其他部分加起来有几百。**把不会算的东西压缩到最小，再去近似它**，这是 Kohn–Sham 方法的精髓，也是它比 Thomas–Fermi 成功的原因。

## The equations | the loop you already know
Search for the orbitals with the lowest energy, and you get a one-electron equation for each of them:
\[\left[-\tfrac12\nabla^2+v_{ext}(\mathbf r)+v_H(\mathbf r)+v_{xc}(\mathbf r)\right]\phi_i=\varepsilon_i\,\phi_i\]

\(v_H\) is the **Hartree potential**, the electrostatic potential of the electron cloud. \(v_{xc}\) is the **exchange–correlation potential**; it follows from \(E_{xc}\) by a kind of derivative (section 3). Both depend on the density, so the equations must be solved in a loop. It is the same loop as in Hartree–Fock, with one change.

!copy
| | Hartree–Fock | Kohn–Sham DFT |
|---|---|---|
| Fock matrix | \(\mathbf H+\mathbf J-\frac12\mathbf K\) | \(\mathbf H+\mathbf J+\mathbf V_{xc}\) |
| The determinant is | the approximate wavefunction | the exact wavefunction of the fictitious electrons |
| Exchange | exact | approximated |
| Correlation | missing | approximated |
| With perfect ingredients | still wrong | **exact** |

The last line is the difference in spirit. Hartree–Fock is a clear approximation that cannot become exact. Kohn–Sham theory is exact in principle, and all practical errors come from the functional that somebody had to guess.

### 讲解: 和 Hartree–Fock 只差一项
程序的循环完全一样，只是把 \(-\frac12\mathbf K\) 换成 \(\mathbf V_{xc}\)。

但精神不同：Hartree–Fock 用一个行列式**近似真实波函数**，再怎么算也不精确；Kohn–Sham 的行列式是**替身系统的精确波函数**，只要 E_{xc} 是对的，密度和能量就都精确。所以 DFT 的误差 100% 来自泛函（在基组和格点足够好时）。

## Common confusions | why each one is tempting
- **“DFT has no orbitals, only the density.”** The theory could do without them. The practical method uses them for the kinetic energy.
- **“DFT neglects the interaction between electrons, because Kohn–Sham electrons are independent.”** The interaction is all there, in \(J\) and in \(E_{xc}\). Only the bookkeeping has changed.
- **“DFT is semiempirical.”** Some functionals contain numbers that were fitted to data. Others, such as PBE, were built from theory alone.
- **“DFT is a variational method, so a lower energy means a better functional.”** The principle holds for the exact functional. An approximate one can give energies below the exact value. For helium, exact exchange together with LDA correlation gives −2.97 hartree, and the exact energy is −2.90.

## [copy] In your notebook | drawings first, then the why
### The trick
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="178" viewBox="0 0 446 178" role="img" aria-label="Kohn–Sham: the real electrons, which repel each other, are replaced by electrons without repulsion that move in a modified potential and have exactly the same density" font-size="13.5" fill="var(--ink)"><rect x="12" y="26" width="184" height="92" rx="10" fill="var(--surface)" stroke="var(--kaki)" stroke-width="1.8"/><text x="104" y="17" text-anchor="middle" font-size="13.2" font-weight="700">real electrons</text><rect x="250" y="26" width="184" height="92" rx="10" fill="var(--surface)" stroke="var(--move)" stroke-width="1.8"/><text x="342" y="17" text-anchor="middle" font-size="13.2" font-weight="700">Kohn–Sham electrons</text><path d="M44 58L78 92" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M44 58L112 54" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M44 58L146 90" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M44 58L168 56" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M78 92L112 54" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M78 92L146 90" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M78 92L168 56" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M112 54L146 90" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M112 54L168 56" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><path d="M146 90L168 56" fill="none" stroke="var(--muted)" stroke-width="0.9" stroke-dasharray="2 3" stroke-linejoin="round"/><circle cx="44" cy="58" r="7" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="78" cy="92" r="7" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="112" cy="54" r="7" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="146" cy="90" r="7" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="168" cy="56" r="7" fill="var(--kaki)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="282" cy="58" r="7" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="316" cy="92" r="7" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="350" cy="54" r="7" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="384" cy="90" r="7" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><circle cx="406" cy="56" r="7" fill="var(--move)" stroke="var(--surface)" stroke-width="1.4"/><path d="M210.4 72L235.6 72" fill="none" stroke="var(--arrow)" stroke-width="1.8" stroke-linejoin="round"/><path d="M242 72L234 75.4L234 68.6Z" fill="var(--arrow)"/><path d="M204 72L212 68.6L212 75.4Z" fill="var(--arrow)"/><text x="223" y="60" text-anchor="middle" fill="var(--arrow)" font-size="12.8">same</text><text x="223" y="94" text-anchor="middle" fill="var(--arrow)" font-size="12.8">density</text><text x="104" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.8">all tied together: unsolvable</text><text x="342" y="138" text-anchor="middle" fill="var(--muted)" font-size="12.8">independent: easy orbitals</text><text x="223" y="168" text-anchor="middle" font-size="13">The price: a potential that contains everything we do not know.</text></svg>

why :: the kinetic energy of independent electrons can be calculated
energy :: \(E=T_s+\int v_{ext}\rho+J+E_{xc}\)
unknown :: only \(E_{xc}\): exchange, correlation, self-repulsion, rest of the kinetic energy
### The equations
\(v_H\) :: potential of the electron cloud
\(v_{xc}\) :: potential from \(E_{xc}\)
loop :: like Hartree–Fock, with \(\mathbf V_{xc}\) in place of \(-\frac12\mathbf K\)
errors :: come from the functional alone, if basis set and grid are good

## [practice] Check yourself | try first, then open the answer
? For helium the exact parts are: kinetic energy 2.90, attraction −6.75, classical repulsion \(J=2.05\), total −2.90 hartree. How large is \(E_{xc}\)? (The kinetic energy of the fictitious electrons is 2.87.)
: \(E_{xc}=E-T_s-V_{ne}-J=-2.90-2.87+6.75-2.05=-1.07\) hartree. Most of it, −1.03, is exchange, which for two electrons only removes the false self-repulsion, one half of \(J\). The correlation part is −0.04.
? Why is the classical repulsion \(J[\rho]\) of a hydrogen atom not zero, although there is only one electron? What must the exact \(E_{xc}\) do?
: \(J\) is the repulsion of the cloud with itself, and the formula does not know that the cloud is a single electron. It gives 0.3125 hartree. The exact \(E_{xc}\) must be exactly −0.3125 to cancel this. Approximate functionals manage it only roughly. The rest is the self-interaction error.
? In which sense is the Kohn–Sham determinant “exact”, although it has no correlation?
: It is the exact wavefunction of the independent electrons, and it gives the exact density of the real ones if \(v_{xc}\) is exact. It is not the wavefunction of the molecule. Quantities that need the real wavefunction, such as \(\langle S^2\rangle\), are therefore only estimates in DFT.

**思路** 替身系统只保证“密度相同、能量正确”，不保证波函数相同。凡是不能写成密度泛函的量，用 KS 行列式去算都只是近似。
