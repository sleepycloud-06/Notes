# Plan the computer time | from the laptop to a cluster

## How cost grows | powers of the size
!copy
| Method | Cost grows with the number of atoms as | 20 -> 40 atoms |
|---|---|---|
| GFN2-xTB | \(N^2\) to \(N^3\) | 4 to 8 times |
| DFT without exact exchange | \(N^2\) to \(N^3\) | 4 to 8 |
| hybrid DFT | \(N^3\) to \(N^4\) | 8 to 16 |
| vibrations | one power more than the energy | 10 to 30 |
| DLPNO-CCSD(T) | about \(N\), with a large prefactor | 2 to 4 |
| CCSD(T) | \(N^7\) | 128 |

Never guess the time for a large job. Measure a small one and extrapolate, or better, run the first SCF of the real job and look at the clock.

### Worked example: How long will this project take?
A mechanism with 12 minima and 8 transition states, 45 atoms each. A pilot calculation on a workstation with 8 cores gave: optimization 1.5 h, vibrations 2 h, transition state search 4 h, final energy 1 h.

1. **Minima:** \(12\times(1.5+2+1)=54\) h.
2. **Transition states:** \(8\times(4+2+1)=56\) h, if every search works at the first attempt. Count on two attempts: 90 h.
3. **Conformers:** three per species that are worth calculating: times 3.
4. **Sum:** \((54+90)\times3=432\) h, or 18 days on one workstation. On a cluster with 10 jobs at a time it is two days.

The computing is rarely the slow part. Looking at the results and deciding what to do next takes longer.

### 讲解: 先测再估
不要凭感觉估计机时：先跑一个小的，按幂次外推；或者直接跑真实体系的第一轮 SCF，看一轮要多久。

项目总时间 = 单个物种的时间 × 物种数 × 构象数 × 1.5（失败重算）。一般来说，瓶颈不是机器，而是人看结果、想下一步。

## Cores, memory, disk | the three numbers in the input
- **Cores.** Twice as many cores never make a job twice as fast. Up to 8 cores the gain is usually good, beyond 16 poor for molecules. Ten jobs on 4 cores each finish sooner than ten jobs one after the other on 40.
- **Memory.** In ORCA `%maxcore 3000` means 3000 MB **per core**. The sum over all cores must stay below 75% of the memory of the machine.
- **Disk.** Large jobs write large temporary files. Use the fast local disk of the machine, and copy the results back.

<pre>%pal nprocs 8 end
%maxcore 3000</pre>

## Working on a cluster | a queue instead of a start button
A university cluster is shared. You log in, prepare the job, and put it into a queue. A typical script for the common system SLURM:

<pre>&#35;!/bin/bash
&#35;SBATCH --job-name=ts1
&#35;SBATCH --ntasks=8
&#35;SBATCH --mem=32G
&#35;SBATCH --time=12:00:00
cd $SLURM_SUBMIT_DIR
module load orca
$(which orca) ts1.inp &gt; ts1.out</pre>

`sbatch job.sh` starts it, `squeue -u $USER` shows the state, `scancel` stops it. Three good manners: never compute on the login machine, ask for the time that you need and not for the maximum, and test with a small job first.

## What your laptop can do | more than you think
A laptop with an Apple chip does r2SCAN-3c optimizations up to about 50 atoms, hybrid energies up to about 60, xTB for hundreds of atoms, and small crystals. All labs of this course ran on two processor cores. What it should not do is run for days with a closed lid. Use it for the pilot, for small models and for the analysis.

## Common confusions | why each one is tempting
- **“I need a cluster before I can begin.”** You need a question and a small model. The cluster comes when the pilot has worked.
- **“`%maxcore` is the total memory.”** It is per core. Eight cores with 8000 MB each need 64 GB, and the job is killed without a clear message.
- **“More cores, faster result.”** Ask for more, and you wait longer in the queue.

## [copy] In your notebook | numbers for planning
### Cost
double the size :: hybrid DFT 8 to 16 times, CCSD(T) 128 times
project :: species × conformers × time of the pilot × 1.5
### Settings
cores :: 4 to 8 for each job, several jobs at a time
`%maxcore` :: memory per core in MB, sum below 75%
queue :: `sbatch`, `squeue`, `scancel`

## [practice] Check yourself | try first, then open the answer
? A hybrid energy for 30 atoms takes 20 minutes. Estimate the time for 75 atoms.
: The factor is \((75/30)^3=16\) to \((75/30)^4=39\), so 5 to 13 hours. Test with r2SCAN first, or reduce the model.
? A node has 64 GB of memory and 16 cores. Which `%maxcore` do you choose for a job on all cores?
: \(0.75\times64/16=3\) GB, so `%maxcore 3000`.
? You have 40 jobs of one hour each (on 4 cores) and a node with 16 cores. Is it better to run each job on 16 cores?
: No. On 16 cores a job may take 20 to 25 minutes, so 40 jobs one after the other need about 15 hours. Four at a time on 4 cores each need 10 hours.
