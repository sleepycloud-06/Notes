# Six projects to start with | from a weekend to a month

## How to use this list | one at a time, to the end
Each project needs only a laptop, has a clear end, and contains a comparison that can go wrong. Take one that interests you and finish it, including a page of text with one figure. A small finished study teaches more than three large ones that were begun.

!copy
| | Project | Units | Time |
|---|---|---|---|
| 1 | Keto or enol? | 6, 7, 10 | a weekend |
| 2 | Ring strain and its limits | 7, 9 | a weekend |
| 3 | The color of azo dyes | 5, 11 | a week |
| 4 | A Diels–Alder reaction with a choice | 7, 8 | one to two weeks |
| 5 | A ligand series for one metal | 6, 12 | two weeks |
| 6 | {CO2} on a porous wall | 6, 10, 14, 15 | a month |

## Project 1: Keto or enol? | equilibrium and solvent
Acetylacetone exists as a mixture of a diketone and an enol. In hexane about 95% is enol, in water about 20%.

1. Calculate \(\Delta G\) in the gas phase with r2SCAN-3c and with a hybrid functional.
2. Add the solvents hexane and water as a continuum.
3. **Question:** does the calculation reproduce the change from 95% to 20%? Which part comes from the hydrogen bond inside the enol?
4. **What can go wrong:** conformers of the diketone, and explicit hydrogen bonds with water.

## Project 2: Ring strain and its limits | design of a reaction
Extend the example of Unit 7 to three-membered rings with O, N and S, and to polycyclic molecules such as norbornane and cubane.

1. Write a homodesmotic reaction for each ring.
2. Compare three functionals. Where do they disagree most?
3. **Question:** is the strain of cubane simply the sum of six cyclobutanes?

## Project 3: The color of azo dyes | trends in spectra
Take azobenzene and four derivatives with groups that give or take electrons, among them one with both (a push–pull dye).

1. Optimize them, and calculate the excitations with two functionals, one of them range-separated.
2. Plot calculated against measured absorption energies from the literature.
3. **Question:** which functional gets the trend right, and what happens for the push–pull dye? You know the reason from Unit 11.

## Project 4: A Diels–Alder reaction with a choice | selectivity
Cyclopentadiene and methyl acrylate give an *endo* and an *exo* product.

1. Find the transition states for both, each with all conformers of the ester group.
2. Prove them, and calculate the ratio at 25 °C.
3. **Question:** how large is \(\Delta\Delta G^\ddagger\), and does dispersion change it? Compare with the measured ratio of about 3 : 1 in favor of *endo*.
4. **What can go wrong:** a missed conformer. The difference is below 1 kcal/mol.

## Project 5: A ligand series for one metal | trends in bonds
Take \(\mathrm{Ni(CO)_3L}\) with five phosphines, from {PF3} to {P(CH3)3}.

1. Calculate the CO stretching vibration for each. This is the electronic parameter that Tolman introduced in 1977.
2. Plot it against the measured values.
3. **Question:** which phosphine takes the most electron density from the metal, and how do you see it in the vibration (Unit 12)?

## Project 6: CO_2 on a porous wall | from a molecule to an isotherm
Take one linker of a porous crystal, for example benzene dicarboxylic acid or an imidazole, and study how {CO2} binds to it.

1. Search for the best positions of {CO2} with xTB, and optimize the best five with r2SCAN-3c.
2. Calculate the binding energies with ωB97M-V and correct for borrowed functions. Take one structure for a reference with coupled cluster.
3. Compare a force field for the same structures. How wrong is it?
4. **Question:** which group binds {CO2} best, and is it dispersion or electrostatics? Then estimate the uptake with the Langmuir formula of Unit 14.

### 讲解: 怎么挑、怎么做完
挑一个你真正好奇的，**做到底**：一页文字 + 一张图 + 一个和实验（或高级计算）的对比。

每个项目都写好“可能出错的地方”。先列预测，再计算；先跑一个完整的例子（pilot），再铺开。

做完一个以后，你就能很具体地和课题组的老师、学长聊计算：我算了什么，用什么方法，误差估计多大，哪里和实验对不上。这比任何课程名称都更能说明你会什么。

## What comes after | how to go on
**A research group.** A finished small study is the best introduction. In a first message, name one paper of the group, one question that you have about it, and one thing that you have done yourself. Ask what methods the group uses, and read the methods sections of its last three papers with the form of section 4.

**Courses.** Quantum mechanics and statistical mechanics give the theory behind these pages. Linear algebra and programming help every day.

**Depth.** If you want to go further into one direction, the reference page lists books for each.

### Worked example: A plan for project 1 on one page
1. **Question:** does a continuum solvent reproduce the shift of the keto–enol equilibrium of acetylacetone from hexane to water?
2. **Energies:** \(\Delta G=G(\mathrm{enol})-G(\mathrm{keto})\) in three surroundings. Measured: \(-RT\ln\frac{95}{5}=-1.7\) kcal/mol in hexane and \(-RT\ln\frac{20}{80}=+0.8\) in water.
3. **Size of the effect:** 2.5 kcal/mol. The errors of the functional cancel in the comparison of two solvents, so this can work.
4. **Model:** all conformers of both forms, from CREST.
5. **Level:** r2SCAN-3c for structures and vibrations, ωB97M-V/def2-TZVPP with SMD for energies, PBE0-D4 as a check.
6. **Test that can fail:** the change between the solvents, not the absolute values.
7. **Time:** two forms with about 4 conformers and 15 atoms each. One evening on a laptop.

## Common confusions | why each one is tempting
- **“I should first learn all of the theory.”** You will learn it faster with a problem in your hands. Look up what you need when you need it.
- **“My project is too small to be interesting.”** A clear answer to a small question is worth more than an unclear answer to a large one.
- **“The result disagrees with experiment, so the project failed.”** Find out why. That is the moment at which you learn something.

## [copy] In your notebook | one page before the first job
### The plan
question :: one sentence that can be false
energies :: which differences, and the measured value
size and error :: do they fit?
model, level, check :: with reasons
time :: from a pilot calculation
end :: when is the project finished?

## [practice] Check yourself | try first, then open the answer
? Which of the six projects depends most on error cancellation, and which least?
: The selectivity in project 4 depends on it completely, because the difference is below 1 kcal/mol. In project 6 the binding energies are absolute numbers, and basis set, dispersion and thermal corrections all count.
? In project 1 the calculated enol content in water is 90% instead of 20%. Name the first two things that you would check.
: The conformers of the keto form, which has more flexible shapes, and explicit hydrogen bonds. Water molecules bind to the two free C=O groups of the diketone, which a continuum describes only roughly.
? Write the question of project 5 as a sentence that can be false.
: For example: “The CO vibration of \(\mathrm{Ni(CO)_3L}\) falls in the order {PF3} > {PCl3} > {PH3} > {P(OCH3)3} > {P(CH3)3}, and the calculated differences agree with the measured ones within 5 cm^-1.”
