# Lab 8: One reaction from beginning to end | `lab08_sn2.py` and `lab08_ccsdt.py` · about an hour together

## Program 1: structures, proof, functionals | `lab08_sn2.py`
The program does all steps of this unit for {Cl-} + {CH3Cl}. It optimizes the molecule and the complex. For the transition state it starts from a guess with both C–Cl distances at 2.3 Å and calls the search:

<pre>ts = relax(dft_method(molecule("C 0 0 0; Cl 0 0 2.3; Cl 0 0 -2.3; H 1.07 0 0; H -0.535 0.9266 0; H -0.535 -0.9266 0", basis=BASIS, charge=-1)).density_fit(), ts=True)</pre>

`ts=True` calculates a Hessian first and then climbs along its lowest direction. Then the program prints the vibrations and calculates the three characteristic energies with eight functionals.

<pre>CH3Cl               C-Cl 1.774 A
complex             C-Cl 1.813 A   C...Cl- 3.150 A
transition state    C-Cl 2.303 A   C...Cl- 2.303 A
complex            vibrations: 74  75  120  644  976  983  1310  1454  1454  3126  3241  3244
transition state   vibrations: 414i  209  209  231  943  943  1041  1391  1391  3205  3405  3405
   motion along the imaginary mode (C, Cl, Cl): -0.267  +0.045  +0.045
<!-- -->
kcal/mol                 exact exchange   complexation   overall barrier   central barrier
  PBE-D4                          0 %          11.12            -4.08              7.04
  r2SCAN-D4                       0 %          11.14            -3.15              8.00
  B3LYP-D4                       20 %          10.68            -1.75              8.93
  PBE0-D4                        25 %          10.65             0.42             11.07
  BHandHLYP                      50 %           9.36             3.71             13.07
  M06-2X                         54 %          11.04             2.80             13.83
  wB97X-V                    17-100 %          10.27             4.47             14.73
  wB97M-V                    15-100 %          10.33             3.14             13.48
  PBE0-D4, no diffuse            25 %          12.97            -3.16              9.81
  best theory (W2h)                            10.94             2.67             13.61
  experiment                                   10.53             2.90             13.66</pre>

Read the output in three steps.

1. **Structures.** The complex is loose: the ion is 3.15 Å away, and the C–Cl bond has become longer by only 0.04 Å. At the pass both distances are equal.
2. **Vibrations.** The complex has none that is imaginary, the transition state exactly one, 414i. The motion belongs to the reaction.
3. **The table.** Go down the column of the overall barrier. It rises from −4 to +4 with the share of exact exchange. The row “no diffuse” shows what happens without diffuse functions: the complex appears 2.3 kcal/mol too stable, and the overall barrier is 3.6 too low.

(To save time, the program uses density fitting (Unit 4). For the free chloride ion with its diffuse electrons this costs 0.3 kcal/mol, so without it all overall barriers would be 0.3 lower and all complexation energies 0.3 larger. The order of the functionals does not change.)

### 讲解: 这个实验串起了整个单元
结构 → 过渡态搜索 → 频率验证 → 虚频的运动方向 → 三个特征能量 → 换八个泛函比较 → 和耦合簇、实验对照。

看表时按“精确交换”那一列排序：0% 的 PBE、r2SCAN 势垒最低，越往下越高。这就是第 6 单元讲的自相互作用误差，在真实反应里的样子。

## Program 2: a better method for the same structures | `lab08_ccsdt.py`
<pre>aug-cc-pvdz  HF       complexation   8.93   overall   6.11   central  15.04
aug-cc-pvdz  CCSD     complexation  10.88   overall   2.61   central  13.48
aug-cc-pvdz  CCSD(T)  complexation  11.37   overall   0.46   central  11.82
aug-cc-pvtz  HF       complexation   8.47   overall   7.77   central  16.24
aug-cc-pvtz  CCSD     complexation  10.44   overall   4.01   central  14.45
aug-cc-pvtz  CCSD(T)  complexation  10.98   overall   1.58   central  12.56</pre>

Read the table in three steps.

1. **Hartree–Fock** puts the pass far too high, at 7.8 instead of 2.7 kcal/mol. It misses the correlation of the electrons, and at the pass, where five groups crowd around one carbon atom, there is more of it.
2. **CCSD** brings the overall barrier down to 4.0, and the triple excitations, **(T)**, to 1.6. A step of 2.4 kcal/mol for the triples shows that CCSD alone is not enough.
3. **The basis set.** From double-ζ to triple-ζ the overall barrier rises from 0.5 to 1.6. It has not arrived yet. The best theory, with much larger basis sets and an extrapolation, gives 2.7.

So even the gold standard is wrong by 1.1 kcal/mol here, because of the basis set and not because of the method. With a double-ζ basis set it is worse than ωB97M-V with a triple-ζ one. Unit 9 shows a way around this.

## In ORCA | input, not run for these notes
<pre>! PBE0 D4 def2-TZVPD OptTS Freq
%geom Calc_Hess true end
* xyz -1 1
C    0.000   0.000   0.000
Cl   0.000   0.000   2.300
Cl   0.000   0.000  -2.300
H    1.070   0.000   0.000
H   -0.535   0.927   0.000
H   -0.535  -0.927   0.000
*</pre>

In the output, look at `VIBRATIONAL FREQUENCIES`: the first value that is not zero must be the only negative one. Then open the file in Avogadro and animate it.

## Things to try | change one thing, predict first
1. Start the search from 2.0 and 2.6 Å in the place of 2.3 and 2.3. Does it find the same transition state? How many steps does it need?
2. Replace one chlorine atom by bromine (both as the leaving group and as the attacking ion). Which C–X distance is longer at the pass?
3. Replace the carbon atom by silicon. Calculate the vibrations of the symmetric structure. Is it still a transition state?

## [copy] In your notebook | the record of this lab
### {Cl-} + {CH3Cl}, gas phase (kcal/mol)
experiment :: complexation 10.5, overall 2.9, central 13.7
PBE-D4 :: 11.1, −4.1, 7.0
PBE0-D4 :: 10.7, 0.4, 11.1
ωB97M-V :: 10.3, 3.1, 13.5
### Transition state
C–Cl :: 2.303 Å on both sides
imaginary vibration :: 414i cm^-1

## [practice] Check yourself | questions about your own numbers
? In all rows of the table the central barrier is the sum of the two other numbers. Is this a check of the calculation?
: No, it is true by definition, since all three come from the same four energies. It checks only the arithmetic.
? The row without diffuse functions has a larger complexation energy. Which molecule is responsible?
: The free chloride ion. Its energy is too high without diffuse functions. In the complex the chloride ion can borrow functions from its neighbor, so the complex looks too stable.
? You want to study the same reaction with a larger molecule, for which coupled cluster is too expensive. Which functional do you choose from this table?
: ωB97M-V. All three numbers are right to about 0.6 kcal/mol. M06-2X is also good here. PBE0-D4 has the right order but is 2.5 kcal/mol too low at the pass, which you could correct if all molecules of the study are similar.
