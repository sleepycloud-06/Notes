# Install the tools | a Mac with an Apple chip · about one hour, once

## What you install, and why two programs | the toolbox
No single program does everything. This course uses two for molecules, because each is good at something the other is not.

| Tool | What it is for |
|---|---|
| **PySCF** | Quantum chemistry as a Python library. You see and change every step, so all labs are written for it. |
| **ORCA** | A complete program that many research groups use. You write a short input file and read a long output. |
| **Avogadro** | Draw molecules, look at structures, vibrations and orbitals. |
| **xtb and CREST** | Very fast approximate calculations, good for first structures and for finding conformers. |
| **ASE** | Handles atoms, surfaces and files in Python, and connects the other programs. |
| **GPAW** | DFT for crystals and surfaces. You need it from Unit 13 on. |

All of them are free for students. ORCA is free for academic use after you register; the others are open source.

### 讲解: 为什么装两个程序
**PySCF** 是一个 Python 库，每一步都看得见、改得动，适合学习，所以实验都用它写。**ORCA** 是课题组里真正常用的程序，写一个几行的输入文件就能跑，功能全。同一个分子用两个程序各算一遍，结果应该几乎一样，这本身就是一个很好的检查。

## Python, PySCF and friends | copy, paste, check
Open the app **Terminal**. The commands below use **conda**, a program that installs scientific software into separate boxes, called environments. If typing `conda --version` prints a number, you already have it. If not, install Miniforge, the version of conda for this kind of work:

<pre>curl -L -O "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-MacOSX-arm64.sh"
bash Miniforge3-MacOSX-arm64.sh</pre>

Close the terminal, open it again, and check that conda works for your chip. This matters on a Mac: an old conda made for Intel chips still runs, but installs slow or broken versions.

<pre>uname -m                       # must print arm64
conda info | grep platform     # must print osx-arm64</pre>

Now make the environment for the first twelve units. It downloads about 300 MB.

<pre>conda create -n cc -c conda-forge python=3.12 pyscf geometric ase rdkit cclib matplotlib jupyterlab xtb crest pip
conda activate cc
pip install pyscf-dispersion pyscf-properties</pre>

Test it with the smallest possible calculation, two hydrogen atoms:

<pre>python -c "from pyscf import gto, scf; scf.RHF(gto.M(atom='H 0 0 0; H 0 0 0.74')).run()"</pre>

If the last line says `converged SCF energy = -1.1167…`, you have just done quantum chemistry. In Unit 3 you will calculate this number by hand.

### 讲解: conda 环境是什么
**环境**就是一个独立的“盒子”：里面装一套互相匹配的软件，不影响系统里别的东西。装坏了，删掉重来就好：`conda env remove -n cc`。

每次开新的终端窗口，都要先输入 `conda activate cc`，否则会出现 `No module named pyscf`，这是最常见的“报错”，其实只是忘了进盒子。

苹果芯片要特别注意 `conda info` 里写的是 **osx-arm64**。如果是 osx-64，说明装的是 Intel 版，建议重装 Miniforge。

## ORCA and Avogadro | register, download, one test
1. **Register** at the [ORCA forum](https://orcaforum.kofo.mpg.de/) with your university address, and open the download area there.
2. **Download** the installer for macOS on arm64 (Apple silicon). Take version 7, or 6.1 if there is none for the Mac yet. For this course both do the same.
3. **Run it** in the terminal, in the folder with the download: `chmod u+x orca*.run`, then `./orca*.run`. If macOS blocks a file because it comes from the internet, allow it in System Settings under Privacy & Security.
4. **Test it.** Open a new terminal window and type `command -v orca`. It must print a path.
5. **Avogadro:** download the version for Apple silicon from [avogadro.cc](https://avogadro.cc).

Run ORCA on one processor core at first. To use several cores, ORCA needs one exact version of a helper program, OpenMPI. The number of this version is part of the name of the ORCA file you downloaded. Small molecules do not need it.

!copy Start a job: `orca water.inp > water.out`

One trap: **do not install ORCA with conda.** There is a package with the name “orca”, but it is a different program that has nothing to do with chemistry.

### 讲解: ORCA 的三个坑
一、**不要用 conda 装 orca**：conda-forge 上叫 orca 的包是另一个软件，和化学没关系。必须去官方论坛注册后下载。
二、**先用单核**。多核并行要装版本完全对应的 OpenMPI，版本号就写在下载文件的名字里。小分子单核几秒到几分钟，不需要并行。
三、并行时要写 ORCA 的完整路径来启动，例如 `/Users/你的名字/orca/orca water.inp > water.out`，否则它找不到自己的子程序。

## A second environment for solids | only when you reach Unit 13
Programs for crystals bring many parts of their own, so they get their own box:

<pre>conda create -n solids -c conda-forge python=3.12 gpaw gpaw-data ase matplotlib
conda activate solids
gpaw info</pre>

## Common confusions | what usually goes wrong
- **“No module named pyscf.”** The environment is not active in this window. Type `conda activate cc`.
- **“command not found: orca.”** The terminal does not know the folder of ORCA. Open a new window first. If it does not help, use the full path to the program.
- **“It worked yesterday.”** Do not add packages to a working environment one after another. Make a new one, and keep the command that made it.
- **“More cores are faster.”** Not for a molecule with ten atoms. Starting and coordinating the cores takes longer than the work.

## [copy] In your notebook | the commands you will use every day
### Every day
enter the box :: `conda activate cc`
run a lab :: `python lab01_water.py`
run ORCA :: `orca water.inp > water.out`
stop a job :: Ctrl and C
### When something is broken
1. Right environment? `conda env list` shows a star next to the active one.
2. Right chip? `conda info` says osx-arm64.
3. Still broken: make a new environment.

## [practice] Check yourself | try first, then open the answer
? You open a new terminal window, type `python lab01_water.py`, and get “No module named pyscf”. What happened?
: Every new window starts outside the environment. Type `conda activate cc` and try again. Nothing is broken, and nothing needs to be installed again.
? A classmate runs `conda install orca`. It finishes without an error. Why can he still not run his input file?
: He installed another program with the same name. The quantum chemistry program ORCA has to be downloaded from its own forum after registration.
? Why is it useful to have two programs that can do the same calculation?
: If both give the same energy for the same method, basis set and structure, the settings are understood and neither run is broken. If they differ, you have found a hidden setting. For water with PBE0/def2-TZVP, two programs agree to 0.00002 hartree, less than 0.02 kcal/mol.
