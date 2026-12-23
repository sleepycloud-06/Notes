# From the question to the number | a plan that works

## Seven steps | the same for nearly every study of molecules
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="236" viewBox="0 0 446 236" role="img" aria-label="Seven steps from the question to the number: question, model, shapes, structures and vibrations, energies, surroundings, checks" font-size="13.5" fill="var(--ink)"><rect x="3" y="16" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--kaki)" stroke-width="1.4"/><text x="70" y="36.7" text-anchor="middle" font-size="13" font-weight="700">1 question</text><text x="70" y="52.7" text-anchor="middle" fill="var(--muted)" font-size="13">which difference?</text><rect x="156" y="16" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--kaki)" stroke-width="1.4"/><text x="223" y="36.7" text-anchor="middle" font-size="13" font-weight="700">2 model</text><text x="223" y="52.7" text-anchor="middle" fill="var(--muted)" font-size="13">which atoms, spin?</text><rect x="309" y="16" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--kaki)" stroke-width="1.4"/><text x="376" y="36.7" text-anchor="middle" font-size="13" font-weight="700">3 shapes</text><text x="376" y="52.7" text-anchor="middle" fill="var(--muted)" font-size="13">CREST</text><rect x="309" y="94" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="376" y="114.7" text-anchor="middle" font-size="13" font-weight="700">4 structures</text><text x="376" y="130.7" text-anchor="middle" fill="var(--muted)" font-size="13">r2SCAN-3c, vibrations</text><rect x="156" y="94" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="223" y="114.7" text-anchor="middle" font-size="13" font-weight="700">5 energies</text><text x="223" y="130.7" text-anchor="middle" fill="var(--muted)" font-size="13">hybrid, triple-ζ</text><rect x="3" y="94" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="70" y="114.7" text-anchor="middle" font-size="13" font-weight="700">6 surroundings</text><text x="70" y="130.7" text-anchor="middle" fill="var(--muted)" font-size="13">solvent, 1 mol/L</text><rect x="135" y="172" width="176" height="48" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="1.4"/><text x="223" y="192.7" text-anchor="middle" font-size="13" font-weight="700">7 checks: error budget</text><text x="223" y="208.7" text-anchor="middle" fill="var(--muted)" font-size="13">one typical case</text><path d="M138 40L148.4 40" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M154 40L147 42.9L147 37.1Z" fill="var(--ink)"/><path d="M291 40L301.4 40" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M307 40L300 42.9L300 37.1Z" fill="var(--ink)"/><path d="M376 65L376 86.4" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M376 92L373.1 85L378.9 85Z" fill="var(--ink)"/><path d="M308 118L297.6 118" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M292 118L299 115.1L299 120.9Z" fill="var(--ink)"/><path d="M155 118L144.6 118" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M139 118L146 115.1L146 120.9Z" fill="var(--ink)"/><path d="M70 143V196H128" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M120 196L127.4 196" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M133 196L126 198.9L126 193.1Z" fill="var(--ink)"/><path d="M223 171V145" fill="none" stroke="var(--move)" stroke-width="1.4" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M223 152L223 149.6" fill="none" stroke="var(--move)" stroke-width="1.4" stroke-linejoin="round"/><path d="M223 144L225.9 151L220.1 151Z" fill="var(--move)"/><text x="330" y="192" fill="var(--move)" font-size="13">not good enough?</text><text x="330" y="208" fill="var(--move)" font-size="13">go back</text></svg>

1. **Question.** Which energy difference answers it (Unit 1)? How accurate must it be?
2. **Model.** Which atoms, which charge, which spin states? Can a large group be replaced by a small one?
3. **Shapes.** Search for conformers of every flexible species (Unit 7).
4. **Structures and vibrations** with a fast and robust method, such as r2SCAN-3c.
5. **Energies** with a better functional and a larger basis set at these structures.
6. **Surroundings.** Solvent, standard state, temperature.
7. **Checks.** The error budget of section 1, for one typical case.

Steps 2 and 3 take the most thinking and the least computer time. They decide whether the rest is worth anything.

### 讲解: 七步流程
问题 → 模型 → 构象 → 结构和频率（便宜方法）→ 能量（好方法单点）→ 环境（溶剂、标准态）→ 检验。

前三步几乎不花机时，但决定后面的一切有没有意义。新手最常见的错误是直接跳到第 4 步。

## Three levels of effort | match the method to the question
!copy
| Level | Structure | Energy | When |
|---|---|---|---|
| quick look | GFN2-xTB | r2SCAN-3c | many candidates, first ideas |
| standard | r2SCAN-3c | ωB97M-V or PBE0-D4 with def2-TZVPP | most projects |
| careful | r2SCAN-3c or PBE0-D4/def2-TZVP | DLPNO-CCSD(T) at the basis set limit | a few key numbers |

Begin every project with the quick look. It takes an hour, shows whether the mechanism is plausible, and finds errors in the model before they become expensive. Then go to the standard level for the species that matter.

### Worked example: Which of 40 ligands binds best?
A colleague has a list of 40 bipyridine ligands and wants to know which ones to synthesize.

1. **Question:** the ranking, not the absolute binding energy. Errors that are equal for all ligands do not matter.
2. **Model:** the metal with one ligand and two chlorides, for all 40 in the same way.
3. **Quick look:** GFN2-xTB structures and r2SCAN-3c energies for all 40, about one day on a workstation.
4. **Selection:** the best 8, plus 2 from the middle and 2 from the end of the list, as a test.
5. **Standard level** for these 12. If the order stays roughly the same, the quick ranking is good enough for all.
6. **Compare with experiment:** two or three ligands are already known. If their order comes out right, make a recommendation.

Notice step 4. If you recalculate only the best ones, you can never find out that a good one was sorted out by mistake.

## A pilot before the fleet | do one complete example
Before you start 100 jobs, take one molecule through all seven steps to the final number. You will find most problems there: a missing keyword, a file name that breaks a script, a transition state that needs a trick. The time you need for this one molecule, multiplied by the number of molecules, also tells you whether the plan is realistic.

## Common confusions | why each one is tempting
- **“I start with the best method, so I need not repeat anything.”** You will repeat it, because the model was wrong the first time. Make mistakes at the cheap level.
- **“The structure needs the same quality as the energy.”** Near the bottom of a valley the energy hardly changes with the structure. An error of 0.01 Å in a bond costs less than 0.1 kcal/mol, and it is nearly the same for all species.
- **“r2SCAN-3c is good enough for the final energy, too.”** Often it is, for weak interactions and conformers. For barriers a functional without exact exchange is usually too low.

## [copy] In your notebook | drawings first, then the why
### The plan
<svg xmlns="http://www.w3.org/2000/svg" width="446" height="236" viewBox="0 0 446 236" role="img" aria-label="Seven steps from the question to the number: question, model, shapes, structures and vibrations, energies, surroundings, checks" font-size="13.5" fill="var(--ink)"><rect x="3" y="16" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--kaki)" stroke-width="1.4"/><text x="70" y="36.7" text-anchor="middle" font-size="13" font-weight="700">1 question</text><text x="70" y="52.7" text-anchor="middle" fill="var(--muted)" font-size="13">which difference?</text><rect x="156" y="16" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--kaki)" stroke-width="1.4"/><text x="223" y="36.7" text-anchor="middle" font-size="13" font-weight="700">2 model</text><text x="223" y="52.7" text-anchor="middle" fill="var(--muted)" font-size="13">which atoms, spin?</text><rect x="309" y="16" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--kaki)" stroke-width="1.4"/><text x="376" y="36.7" text-anchor="middle" font-size="13" font-weight="700">3 shapes</text><text x="376" y="52.7" text-anchor="middle" fill="var(--muted)" font-size="13">CREST</text><rect x="309" y="94" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="376" y="114.7" text-anchor="middle" font-size="13" font-weight="700">4 structures</text><text x="376" y="130.7" text-anchor="middle" fill="var(--muted)" font-size="13">r2SCAN-3c, vibrations</text><rect x="156" y="94" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="223" y="114.7" text-anchor="middle" font-size="13" font-weight="700">5 energies</text><text x="223" y="130.7" text-anchor="middle" fill="var(--muted)" font-size="13">hybrid, triple-ζ</text><rect x="3" y="94" width="134" height="48" rx="6" fill="var(--surface)" stroke="var(--arrow)" stroke-width="1.4"/><text x="70" y="114.7" text-anchor="middle" font-size="13" font-weight="700">6 surroundings</text><text x="70" y="130.7" text-anchor="middle" fill="var(--muted)" font-size="13">solvent, 1 mol/L</text><rect x="135" y="172" width="176" height="48" rx="6" fill="var(--surface)" stroke="var(--move)" stroke-width="1.4"/><text x="223" y="192.7" text-anchor="middle" font-size="13" font-weight="700">7 checks: error budget</text><text x="223" y="208.7" text-anchor="middle" fill="var(--muted)" font-size="13">one typical case</text><path d="M138 40L148.4 40" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M154 40L147 42.9L147 37.1Z" fill="var(--ink)"/><path d="M291 40L301.4 40" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M307 40L300 42.9L300 37.1Z" fill="var(--ink)"/><path d="M376 65L376 86.4" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M376 92L373.1 85L378.9 85Z" fill="var(--ink)"/><path d="M308 118L297.6 118" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M292 118L299 115.1L299 120.9Z" fill="var(--ink)"/><path d="M155 118L144.6 118" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M139 118L146 115.1L146 120.9Z" fill="var(--ink)"/><path d="M70 143V196H128" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M120 196L127.4 196" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/><path d="M133 196L126 198.9L126 193.1Z" fill="var(--ink)"/><path d="M223 171V145" fill="none" stroke="var(--move)" stroke-width="1.4" stroke-dasharray="4 4" stroke-linejoin="round"/><path d="M223 152L223 149.6" fill="none" stroke="var(--move)" stroke-width="1.4" stroke-linejoin="round"/><path d="M223 144L225.9 151L220.1 151Z" fill="var(--move)"/><text x="330" y="192" fill="var(--move)" font-size="13">not good enough?</text><text x="330" y="208" fill="var(--move)" font-size="13">go back</text></svg>

quick look :: xTB structure, r2SCAN-3c energy
standard :: r2SCAN-3c structure, hybrid with triple-ζ energy
careful :: DLPNO-CCSD(T) for key numbers
pilot :: one molecule through all steps first

## [practice] Check yourself | try first, then open the answer
? The bond length of a molecule is wrong by 0.01 Å, and the force constant is 0.4 hartree/bohr². How large is the error of the energy?
: \(0.01\) Å \(=0.0189\) bohr. \(E=\frac12kx^2=\frac12\times0.4\times0.0189^2=7.1\times10^{-5}\) hartree = 0.045 kcal/mol. This is why single-point energies on structures from a cheaper method are fine.
? You need the barrier of a reaction with 80 atoms to 1 kcal/mol. Which level do you choose, and is the goal realistic?
: The careful level for the energy. Even then the solvent, the entropy and the conformers have uncertainties of about 1 kcal/mol each. So the electronic energy can be that good, but the free energy in solution hardly. Say so before you start.
? Why does the plan put the solvent after the energies and not at the beginning?
: For neutral molecules the structure changes little in a solvent, so its effect can be added as a correction. For ions, zwitterions and proton transfers this is not true. There the solvent model must already be used in the optimization.
