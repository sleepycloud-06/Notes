# The terminal, files and a little Python | everything the labs need, and not more

## Ten commands | the terminal is a place, not a language
The terminal always stands in one folder. Every command acts on that folder. If a file “is not there”, you are almost always standing in the wrong place.

!copy
| Command | What it does |
|---|---|
| `pwd` | where am I? |
| `ls` | what is here? |
| `cd labs` and `cd ..` | go into a folder, and one level up |
| `mkdir water` | make a folder |
| `cp a.inp b.inp` | copy a file |
| `mv old.inp new.inp` | rename or move a file |
| `less water.out` | read a long file; `/word` searches, `q` leaves |
| `grep "FINAL" water.out` | print only the lines with this word |
| `tail -20 water.out` | the last 20 lines |
| `python lab01_water.py` | run a Python program |

The key Tab completes names, and the arrow keys bring back earlier commands. These two save more time than all the others.

### Worked example: Get the labs and run the first one
<pre>cd ~/Documents
git clone https://github.com/sleepycloud-06/Notes
cd Notes/labs/comp-chem
conda activate cc
python lab01_water.py</pre>

The program needs less than a minute. Section 5 of [Unit 1](https://sleepycloud-06.github.io/Notes/courses/comp-chem/unit1-first-calculation.html#s5) explains what it prints.

### 讲解: 终端最重要的一件事
终端永远“站”在某一个文件夹里，命令只对当前文件夹起作用。报错 “No such file or directory” 时，先 `pwd` 看看自己在哪，再 `ls` 看看文件在不在。

两个最省时间的习惯：按 **Tab** 自动补全文件名，按**上箭头**调出上一条命令。

## One folder for each calculation | order from the first day
A project of a few weeks makes hundreds of files. Decide now where things go, and you will find them in a year.

<pre>sn2/
  README.md            what I asked, what I did, what came out
  01_opt_complex/      complex.inp  complex.out  complex.xyz
  02_opt_ts/           ts.inp       ts.out       ts.xyz
  03_freq_ts/
  04_energies/         pbe0.inp     pbe0.out     b3lyp.inp ...
  results.csv          one line for each number that I use</pre>

Three rules make the difference. **One job, one folder**, because programs overwrite files with the same name. **Never change an input after the run**; copy it and give the copy a new name. And **write down every number with its method**: an energy without functional and basis set cannot be compared with anything.

### 讲解: 文件习惯决定后面的麻烦
一个任务一个文件夹；算完的输入文件不要再改，要改就复制一份换个名字；每个写进结果表的能量，都要带上泛函、基组和结构的来源。半年以后你会感谢现在的自己。

## Just enough Python | reading a script, changing a line
You do not need to write programs from nothing. You need to read a script and change it. This one has nearly everything that the labs use:

<pre>from cctools import molecule, dft_method, KCAL      # take three tools from a file
<!-- -->
names = ["def2-svp", "def2-tzvp"]                   # a list of texts
energies = {}                                       # a table: name -&gt; value
for basis in names:                                 # do this for every entry
    mol = molecule("H 0 0 0; F 0 0 0.92", basis=basis)
    mf = dft_method(mol, functional="pbe0").run()   # run the calculation
    energies[basis] = mf.e_tot                      # keep the total energy
    print(f"{basis:10s} {mf.e_tot:.6f}")            # 6 decimals
<!-- -->
difference = energies["def2-svp"] - energies["def2-tzvp"]
print(f"the small basis is {difference * KCAL:.1f} kcal/mol higher")</pre>

Lines that belong together are indented by the same amount. Text stands in quotes. A `#` starts a remark for humans. In `f"..."` everything in braces is replaced by its value, and `:.6f` means six decimals.

The file `cctools.py` holds the small helpers of this course. Open it once. Every function is a few lines around PySCF, and nothing in it is hidden.

### 讲解: 读懂脚本就够了
这门课不要求从零写程序，只要求**看得懂、改得动**：换分子、换泛函、换基组、多循环几个值。

`for` 循环对列表里的每一项做同样的事；缩进表示哪些行属于这个循环；`f"..."` 里花括号中的内容会被替换成变量的值，`:.6f` 表示保留六位小数。先原样跑通，再一次只改一处。

## Common confusions | small things that cost an evening
- **A space in a folder name.** The terminal reads `My Files` as two words. Use `my_files`.
- **A result “changed by itself”.** You ran a second job in the same folder, and it overwrote the first.
- **Copying numbers by hand.** Sooner or later a digit is wrong. Let a script write the table.
- **Editing in a word processor.** It adds invisible formatting. Use a plain text editor, such as VS Code.

## [copy] In your notebook | habits
### In the terminal
lost? :: `pwd`, then `ls`
long output :: `less file`, search with `/`
last command :: arrow up; complete a name with Tab
### In the project folder
1. One job, one folder.
2. Inputs of finished jobs stay as they are.
3. Every number carries its method: functional, basis set, structure.

## [practice] Check yourself | try first, then open the answer
? You want the final energy from ten ORCA outputs that lie in ten folders below the present one. Which single command shows them all? The line in the output contains the words FINAL SINGLE POINT ENERGY.
: `grep "FINAL SINGLE POINT ENERGY" */*.out`. The star stands for any name, so `*/*.out` means every output file in every folder. After a geometry optimization a file holds many such lines, one for each step, and the last one counts.
? In the Python script above, what would you change to test a third basis set, def2-QZVP?
: Only the list: `names = ["def2-svp", "def2-tzvp", "def2-qzvp"]`. The loop runs once more, and nothing else has to change. This is the reason for writing loops instead of copying lines.
