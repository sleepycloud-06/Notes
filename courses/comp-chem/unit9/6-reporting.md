# Reporting | so that others can check, repeat and trust it

## What a reader needs | the complete recipe
A measured number without its conditions is worthless, and so is a calculated one. Every report, also the one in your own notebook, needs:

!copy
| Item | Example |
|---|---|
| program and version | ORCA 7.0 |
| structure: functional, dispersion, basis set | r2SCAN-3c |
| energy: functional, dispersion, basis set | ωB97M-V/def2-TZVPP |
| solvent model and solvent | SMD, water |
| free energy: temperature, standard state, soft modes | 298 K, 1 mol/L, quasi-RRHO |
| grid and thresholds, if not the defaults | DEFGRID3 |
| conformers: how searched, how many kept | CREST, all within 3 kcal/mol |
| check of the structures | vibrations: none or one imaginary |
| coordinates and total energies of all species | a file with xyz blocks |

The last line is the most important. With coordinates and total energies anybody can repeat a calculation in an hour. Without them nobody can, and many older papers are lost in this way.

### Worked example: A methods paragraph
“Conformers were searched with CREST at the GFN2-xTB level, and all structures within 6 kcal/mol were optimized with r2SCAN-3c in ORCA 7.0. Vibrational frequencies at the same level confirmed minima (no imaginary mode) and transition states (one). Free energies at 298.15 K refer to 1 mol/L and use the quasi-RRHO model for modes below 100 cm^-1. Electronic energies were recalculated with ωB97M-V/def2-TZVPP and the SMD model for water. For the key barrier, PBE0-D4 gave the same value within 1.2 kcal/mol.”

Six sentences, and everything is there. Write it while you do the work, not three months later.

### 讲解: 一段合格的计算方法
必须交代：程序及版本、优化用的方法、能量用的方法、色散、溶剂模型、温度和标准态、低频处理、构象怎么搜的、频率检查结果。最重要的附件是**所有结构的坐标和总能量**。

边做边写。三个月后你自己也记不清当时用了什么格点。

## Honest numbers | words that fit the evidence
- Give energies to **0.1 kcal/mol** and say what your uncertainty is.
- “**Suggests**” when the difference is as large as the error, “**shows**” when it is much larger.
- Report the calculations that did not fit. A third functional that disagrees is information.
- A mechanism is “**consistent with** the experiments”. It is not “proved”.

## Order for your future self | files
A project grows to hundreds of files within weeks. The rules of the [start page](https://sleepycloud-06.github.io/Notes/courses/comp-chem/start.html#s3) pay off here: one folder for each calculation, names that say what is inside, a table with one line per calculation (species, method, energy, \(G-E\), lowest vibration, remarks). Let a script collect the numbers from the outputs. Copying by hand is the most common source of wrong numbers in tables.

<pre>from cclib.io import ccread
data = ccread("cat_ts1/cat_ts1.out")
print(data.scfenergies[-1] / 27.21139, data.vibfreqs[:3])     # energy in hartree, lowest vibrations</pre>

## Common confusions | why each one is tempting
- **“The methods section is a formality.”** It is the only part that lets others find your mistake, or build on your work.
- **“More digits look more professional.”** They show that the author does not know the error.
- **“Nobody needs my failed calculations.”** Your group does. They will otherwise repeat them.

## [copy] In your notebook | what every record contains
### For each calculation
program, structure level, energy level :: with versions
solvent, temperature, standard state :: with numbers
check :: number of imaginary vibrations
files :: coordinates and total energy
### Words
0.1 kcal/mol :: never more digits
suggests / shows :: compare the difference with the error

## [practice] Check yourself | try first, then open the answer
? What is missing? “All calculations were performed with B3LYP/6-31G* in Gaussian. The barrier is 18.37 kcal/mol.”
: The version of the program, dispersion, the solvent, the kind of energy (\(E\), \(H\) or \(G\)), temperature and standard state, the check of the vibrations, the conformers, the coordinates. And the number has one digit too many.
? Your calculation prefers mechanism A over B by 1.5 kcal/mol, with an uncertainty of 2. Write the sentence for the abstract.
: For example: “The calculations slightly favor mechanism A, but the difference of 1.5 kcal/mol is within the uncertainty, and mechanism B cannot be excluded.”
? Why is a table made by a script better than a table typed by hand, even if you are careful?
: A script makes the same step for every file, can be repeated after a correction, and can be checked by others. Hand copying fails silently, about once in some hundred numbers.
