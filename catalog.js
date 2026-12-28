/* The courses and notes the homepage shows. Keep everything after the "=" valid JSON (double quotes,
   no comments, no trailing commas). A course looks like this:

   {
     "id": "chem-220",                  folder name under courses/: lowercase, digits, hyphens
     "name": "Organic Chemistry I",
     "zh": "有机化学 I",                its name when the site is in Chinese
     "code": "Chem 220",                or "" if there is none
     "term": "Fall 2026",               or "" if not known
     "termZh": "2026 年秋季",           the same in Chinese
     "seal": "化",                      one character for the course's stamp; each course has its own (see AGENTS.md)
     "notes": [
       {
         "file": "final-review.html",   inside courses/<id>/
         "title": "Final Review",       same as the note's <h1>
         "covers": "Chapters 1–8: structure, stereochemistry, substitution, elimination, additions.",   one line; formulas as in a note: S_N2, {PBr3}
         "zh": "第 1–8 章：结构、立体化学、取代、消除、加成。",   the covers line in Chinese (the title has its Chinese in zh/<note>.txt)
         "topics": ["SN1", "SN2", "E1", "E2"],
         "updated": "2026-12-22",       YYYY-MM-DD
         "notebook": true               if the note has its short form to copy by hand, notebook-<file> (see AGENTS.md); else leave the line out
       }
     ]
   }
*/
window.CATALOG = {
  "courses": [
    {
      "id": "chem-220",
      "name": "Organic Chemistry I",
      "zh": "有机化学 I",
      "code": "Chem 220",
      "term": "Fall 2026",
      "termZh": "2026 年秋季",
      "seal": "化",
      "notes": [
        {
          "file": "ch1-bonding.html",
          "title": "Bonding and Molecular Structure",
          "covers": "Solomons chapter 1: the octet rule, Lewis structures and formal charge, bond-line formulas, isomers, resonance, orbitals and hybridization, and the shapes of molecules.",
          "zh": "Solomons 第 1 章：八隅体规则、Lewis 结构和形式电荷、键线式、异构体、共振、轨道和杂化，以及分子的形状。",
          "topics": ["octet rule", "polar bonds", "Lewis structures", "formal charge", "bond-line formulas", "isomers", "degrees of unsaturation", "resonance", "hybridization", "VSEPR", "共振", "杂化轨道"],
          "updated": "2026-12-22",
          "notebook": true
        },
        {
          "file": "ch2-functional-groups.html",
          "title": "Functional Groups, Forces and IR",
          "covers": "Solomons chapter 2: polar molecules, the functional groups, the forces between molecules, boiling points and solubility, and reading an infrared spectrum.",
          "zh": "Solomons 第 2 章：极性分子、官能团、分子间作用力、沸点和溶解度，以及怎样读红外光谱。",
          "topics": ["dipole moment", "functional groups", "hydrogen bonds", "boiling points", "solubility", "IR spectroscopy", "carbonyl", "官能团", "红外光谱"],
          "updated": "2026-12-22",
          "notebook": true
        },
        {
          "file": "ch3-acids.html",
          "title": "Acids and Bases",
          "covers": "Solomons chapter 3: curved arrows, Brønsted and Lewis acids, pKa, predicting equilibria, what makes an acid strong, energy and rate, and the role of the solvent.",
          "zh": "Solomons 第 3 章：弯箭头、布朗斯特酸和 Lewis 酸、pKa、判断平衡、酸为什么强、能量和速率，以及溶剂的作用。",
          "topics": ["curved arrows", "Brønsted acids", "Lewis acids", "pKa", "acid strength", "ARIO", "induction", "equilibrium", "leveling effect", "酸碱", "弯箭头"],
          "updated": "2026-12-22",
          "notebook": true
        },
        {
          "file": "ch4-shapes.html",
          "title": "Names and Shapes of Alkanes",
          "covers": "Solomons chapter 4: naming molecules, Newman projections, ring strain, the chair and its substituents, fused rings, and making alkanes.",
          "zh": "Solomons 第 4 章：分子的命名、Newman 投影式、环张力、椅式及其取代基、稠环，以及烷烃的制备。",
          "topics": ["IUPAC names", "conformations", "Newman projections", "ring strain", "cyclohexane chair", "ring flip", "axial and equatorial", "decalin", "hydrogenation", "命名", "构象", "椅式"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "ch5-stereochemistry.html",
          "title": "Stereochemistry",
          "covers": "Solomons chapter 5: chirality, R and S names, optical activity, racemates, diastereomers and meso compounds, and stereochemistry in rings.",
          "zh": "Solomons 第 5 章：手性、R 和 S 命名、旋光性、外消旋体、非对映体和内消旋化合物，以及环的立体化学。",
          "topics": ["chirality", "chiral centers", "enantiomers", "R and S", "optical activity", "enantiomeric excess", "racemates", "diastereomers", "meso compounds", "手性", "立体化学"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "ch6-substitution.html",
          "title": "Nucleophilic Substitution",
          "covers": "Solomons chapter 6: alkyl halides, nucleophiles and leaving groups, the S_N2 and S_N1 mechanisms, what decides the speed, and choosing between the two.",
          "zh": "Solomons 第 6 章：卤代烷、亲核试剂和离去基团、S_N2 和 S_N1 机理、什么决定速度，以及怎样在两者之间选择。",
          "topics": ["SN1", "SN2", "alkyl halides", "nucleophiles", "leaving groups", "inversion", "carbocations", "hyperconjugation", "solvent effects", "亲核取代"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "ch7-elimination.html",
          "title": "Alkenes and Alkynes, Making Them",
          "covers": "Solomons chapter 7: E and Z names, alkene stability, E2 and E1, substitution against elimination, dehydration and rearrangements, alkynes, hydrogenation, and a first look at synthesis.",
          "zh": "Solomons 第 7 章：E 和 Z 命名、烯烃的稳定性、E2 和 E1、取代与消除的竞争、脱水和重排、炔烃、加氢，以及初看合成。",
          "topics": ["E and Z", "E1", "E2", "Zaitsev's rule", "elimination", "dehydration", "carbocation rearrangements", "alkynide ions", "Lindlar's catalyst", "hydrogenation", "消除反应", "烯烃"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "ch8-additions.html",
          "title": "Additions to Alkenes and Alkynes",
          "covers": "Solomons chapter 8: adding HX and water, oxymercuration, hydroboration, halogens and halohydrins, oxidation and ozone, the same reactions on alkynes, and planning a synthesis.",
          "zh": "Solomons 第 8 章：加 HX 和加水、羟汞化、硼氢化、卤素和卤代醇、氧化和臭氧、炔烃的同样反应，以及规划合成。",
          "topics": ["Markovnikov's rule", "hydration", "oxymercuration", "hydroboration", "bromination", "halohydrins", "diols", "ozonolysis", "tautomers", "synthesis planning", "加成反应", "炔烃"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "honors-1-orbitals.html",
          "title": "Honors 1: Orbitals That React",
          "covers": "Honors supplement to Chapters 1, 3 and 6: molecular orbitals, bonding and antibonding, HOMO and LUMO, the orbital picture of S_N2, E2 and additions, hyperconjugation, the gauche effect, hard and soft acids and bases, nucleophiles with two ends.",
          "zh": "第 1、3、6 章的荣誉补充：分子轨道、成键和反键、HOMO 和 LUMO、S_N2、E2 和加成的轨道图像、超共轭、邻交叉效应、硬软酸碱、有两端的亲核试剂。",
          "topics": ["molecular orbitals", "antibonding orbital", "HOMO", "LUMO", "frontier orbitals", "stereoelectronic effects", "hyperconjugation", "gauche effect", "anomeric effect", "HSAB", "ambident nucleophiles", "分子轨道", "前线轨道", "软硬酸碱", "荣誉补充"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "honors-2-energy.html",
          "title": "Honors 2: Energy, Rates and Evidence",
          "covers": "Honors supplement to Chapters 3, 6 and 7: rate laws and the slow step, steady state and the common-ion effect, the Eyring equation and half-lives, enthalpy and entropy of activation, the Hammond postulate, kinetic and thermodynamic control, the Curtin–Hammett principle, isotope effects and other evidence for mechanisms.",
          "zh": "第 3、6、7 章的荣誉补充：速率方程和慢步骤、稳态和同离子效应、Eyring 方程和半衰期、活化焓和活化熵、Hammond 假说、动力学控制和热力学控制、Curtin–Hammett 原理、同位素效应和机理的其他证据。",
          "topics": ["rate law", "rate-determining step", "steady state", "common-ion effect", "Eyring equation", "activation energy", "half-life", "activation entropy", "Hammond postulate", "kinetic control", "thermodynamic control", "Curtin–Hammett principle", "kinetic isotope effect", "reaction mechanism evidence", "反应动力学", "过渡态", "动力学控制", "同位素效应", "荣誉补充"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "honors-3-shapes.html",
          "title": "Honors 3: Shapes and Stereochemistry in Depth",
          "covers": "Honors supplement to Chapters 4 and 5: allylic strain, half-chairs, twist-boats, medium rings and Bredt's rule, A values, prochirality with pro-R, pro-S, Re and Si, chirality of an axis, sulfoxides and amines, Fischer projections, resolution, kinetic resolution and asymmetric synthesis.",
          "zh": "第 4、5 章的荣誉补充：烯丙位张力、半椅式、扭船式、中等大小的环和 Bredt 规则、A 值、前手性与 pro-R、pro-S、Re 和 Si、手性轴、亚砜和胺、Fischer 投影式、拆分、动力学拆分和不对称合成。",
          "topics": ["allylic strain", "syn-pentane interaction", "half-chair", "twist-boat", "A values", "medium rings", "Bredt's rule", "topicity", "prochirality", "pro-R and pro-S", "Re and Si faces", "atropisomers", "axial chirality", "Fischer projection", "D and L", "resolution of enantiomers", "kinetic resolution", "enantiomeric excess", "构象分析", "烯丙基张力", "前手性", "轴手性", "费歇尔投影式", "拆分", "荣誉补充"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "honors-4-substitution.html",
          "title": "Honors 4: Substitution and Elimination in Depth",
          "covers": "Honors supplement to Chapters 6 and 7: ion pairs and the border between S_N1 and S_N2, S_N2 prime, neighboring group participation by carboxylate, acetate, aryl and alkene, phenonium ions, the 2-norbornyl cation, the scale from E1 to E1cB, leaving groups and Zaitsev or Hofmann products, stereospecific eliminations and dehalogenation.",
          "zh": "第 6、7 章的荣誉补充：离子对和 S_N1 与 S_N2 的边界、S_N2′、羧酸根、乙酸酯、芳基和烯烃的邻基参与、苯鎓离子、2-降冰片基正离子、从 E1 到 E1cB 的标尺、离去基团与 Zaitsev 或 Hofmann 产物、立体专一的消除和脱卤。",
          "topics": ["ion pairs", "borderline SN1 SN2", "SN2 prime", "neighboring group participation", "anchimeric assistance", "phenonium ion", "nonclassical ion", "norbornyl cation", "E1cB", "variable transition state", "Hofmann product", "stereospecific elimination", "dehalogenation", "离子对", "邻基参与", "非经典碳正离子", "消除反应", "荣誉补充"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "honors-5-additions.html",
          "title": "Honors 5: Additions, Selective and Asymmetric",
          "covers": "Honors supplement to Chapter 8: which of two double bonds reacts first, directed reactions, iodolactonization, carbenes and Simmons–Smith cyclopropanation, cations that build rings, asymmetric hydroboration and the many products from boranes, Sharpless dihydroxylation, asymmetric hydrogenation, a first look at the Wacker oxidation and olefin metathesis.",
          "zh": "第 8 章的荣誉补充：两根双键哪根先反应、导向反应、碘内酯化、卡宾和 Simmons–Smith 环丙烷化、搭建环的正离子、不对称硼氢化和硼烷的多种产物、Sharpless 双羟基化、不对称氢化、初看 Wacker 氧化和烯烃复分解。",
          "topics": ["chemoselectivity", "directed epoxidation", "9-BBN", "iodolactonization", "halocyclization", "carbenes", "dichlorocarbene", "Simmons–Smith", "cyclopropanes", "polyene cyclization", "asymmetric hydroboration", "Sharpless dihydroxylation", "AD-mix", "asymmetric hydrogenation", "Wacker oxidation", "olefin metathesis", "Grubbs", "加成反应", "选择性", "卡宾", "环丙烷化", "不对称催化", "烯烃复分解", "荣誉补充"],
          "updated": "2026-12-24",
          "notebook": true
        }
      ]
    },
    {
      "id": "phys-142",
      "name": "Honors Electricity and Magnetism",
      "zh": "荣誉电磁学",
      "code": "Phys 142",
      "term": "Self-study, winter break 2026",
      "termZh": "自学，2026 年寒假",
      "seal": "物",
      "notes": [
        {
          "file": "unit1-charges-and-fields.html",
          "title": "Unit 1: Charges, Fields and Gauss's Law",
          "covers": "Purcell chapter 1: Coulomb's law, the energy of charges, the electric field, dipoles, rods, rings and disks, flux, Gauss's law, and the energy in the field.",
          "zh": "Purcell 第 1 章：库仑定律、电荷的能量、电场、偶极子、带电棒、圆环和圆盘、通量、高斯定律，以及场中的能量。",
          "topics": ["Coulomb's law", "superposition", "electric field", "field lines", "dipole", "flux", "Gauss's law", "field energy", "库仑定律", "电场", "高斯定律"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit2-potential-and-curl.html",
          "title": "Unit 2: Potential, Divergence and Curl",
          "covers": "Purcell chapter 2: line integrals, the potential, the gradient, the potential and energy of charged bodies, the dipole, divergence, Gauss's theorem, Poisson's and Laplace's equations, curl and Stokes' theorem.",
          "zh": "Purcell 第 2 章：线积分、电势、梯度、带电体的电势和能量、偶极子、散度、高斯定理、泊松方程和拉普拉斯方程、旋度和斯托克斯定理。",
          "topics": ["potential", "equipotentials", "gradient", "divergence", "curl", "Gauss's theorem", "Stokes' theorem", "Poisson's equation", "Laplace's equation", "Earnshaw's theorem", "电势", "梯度", "散度", "旋度"],
          "updated": "2026-12-27",
          "notebook": true
        },
        {
          "file": "unit3-conductors-and-capacitors.html",
          "title": "Unit 3: Conductors and Capacitors",
          "covers": "Purcell chapter 3: conductors at rest, cavities, shielding, grounding, the uniqueness theorem, image charges, capacitance, series and parallel, and the energy and forces in capacitors.",
          "zh": "Purcell 第 3 章：静电平衡的导体、空腔、屏蔽、接地、唯一性定理、镜像电荷、电容、串联和并联，以及电容器中的能量和力。",
          "topics": ["conductors", "surface charge", "shielding", "grounding", "uniqueness theorem", "image charges", "capacitance", "capacitors in series", "capacitors in parallel", "stored energy", "导体", "镜像电荷", "电容"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit4-dielectrics.html",
          "title": "Unit 4: Dielectrics and Polarization",
          "covers": "Purcell 10.1–10.11: the dielectric constant, dipoles in a field, induced and permanent dipoles, polarization, bound charge, the displacement D, boundaries, polarized spheres, and energy and forces with dielectrics.",
          "zh": "Purcell 10.1–10.11：介电常数、场中的偶极子、感应偶极子和固有偶极子、极化、束缚电荷、电位移 D、分界面、极化的球，以及有电介质时的能量和力。",
          "topics": ["dielectric constant", "dipole in a field", "polarizability", "polar molecules", "polarization", "bound charge", "displacement D", "dielectric sphere", "electric susceptibility", "电介质", "极化", "束缚电荷"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit5-currents-and-circuits.html",
          "title": "Unit 5: Currents and Circuits",
          "covers": "Purcell chapter 4: current density, charge conservation, Ohm's law and why it works, resistors in series and parallel, batteries and power, Kirchhoff's rules, Thévenin's theorem, and RC circuits.",
          "zh": "Purcell 第 4 章：电流密度、电荷守恒、欧姆定律及其原因、电阻的串联和并联、电池和功率、基尔霍夫规则、戴维南定理和 RC 电路。",
          "topics": ["current density", "continuity equation", "Ohm's law", "resistivity", "drift velocity", "series and parallel", "electromotive force", "internal resistance", "Kirchhoff's rules", "Thévenin's theorem", "RC circuit", "电流", "欧姆定律", "基尔霍夫"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit6-magnetic-field.html",
          "title": "Unit 6: The Magnetic Field",
          "covers": "Purcell chapters 5 and 6: the Lorentz force, circles in a magnetic field, forces on wires, the Hall effect, magnetism as a relativistic effect, Ampère's law, the Biot–Savart law, coils and current sheets, and the vector potential.",
          "zh": "Purcell 第 5 和 6 章：洛伦兹力、磁场中的圆周运动、导线受的力、霍尔效应、作为相对论效应的磁、安培定律、毕奥–萨伐尔定律、线圈和面电流，以及矢势。",
          "topics": ["Lorentz force", "cross product", "cyclotron frequency", "mass spectrometer", "Hall effect", "relativity", "Ampère's law", "Biot–Savart law", "solenoid", "toroid", "current sheet", "vector potential", "磁场", "安培定律", "洛伦兹力", "螺线管"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit7-magnetism-in-matter.html",
          "title": "Unit 7: Magnetic Dipoles and Magnetic Materials",
          "covers": "Purcell chapter 11: torque and force on a current loop, the dipole field, diamagnetism, paramagnetism and electron spin, magnetization and bound currents, permanent magnets, the field H, and ferromagnetism.",
          "zh": "Purcell 第 11 章：电流回路受的力矩和力、偶极子的场、抗磁性、顺磁性和电子自旋、磁化和束缚电流、永磁体、场 H 和铁磁性。",
          "topics": ["magnetic moment", "torque on a loop", "diamagnetism", "paramagnetism", "ferromagnetism", "electron spin", "magnetization", "bound currents", "field H", "permeability", "hysteresis", "magnetic domains", "磁矩", "磁化", "铁磁", "磁滞"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit8-induction.html",
          "title": "Unit 8: Electromagnetic Induction",
          "covers": "Purcell chapter 7: motional emf, Faraday's law and Lenz's law, generators and eddy currents, the induced electric field, mutual inductance and transformers, self-inductance, RL circuits, and the energy of the magnetic field.",
          "zh": "Purcell 第 7 章：动生电动势、法拉第定律和楞次定律、发电机和涡流、感应电场、互感和变压器、自感、RL 电路，以及磁场的能量。",
          "topics": ["electromagnetic induction", "motional emf", "Faraday's law", "Lenz's law", "generator", "back emf", "eddy currents", "induced electric field", "mutual inductance", "transformer", "self-inductance", "RL circuit", "magnetic energy", "电磁感应", "楞次定律", "自感", "互感", "变压器"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit9-ac-circuits.html",
          "title": "Unit 9: Alternating-Current Circuits",
          "covers": "Purcell chapter 8: LC oscillations, complex numbers, damping and the quality factor, impedance, resonance, networks and filters, and power in alternating-current circuits.",
          "zh": "Purcell 第 8 章：LC 振荡、复数、阻尼和品质因数、阻抗、共振、网络和滤波器，以及交流电路的功率。",
          "topics": ["LC circuit", "oscillation", "complex numbers", "phasor", "damping", "quality factor", "impedance", "reactance", "resonance", "RLC circuit", "low-pass filter", "rms value", "power factor", "three-phase power", "交流电路", "阻抗", "共振", "滤波器", "复数"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit10-maxwell-and-waves.html",
          "title": "Unit 10: Maxwell's Equations and Electromagnetic Waves",
          "covers": "Purcell chapter 9 and sections 10.13–10.15: the displacement current, Maxwell's equations, electromagnetic waves and the speed of light, standing waves and polarization, energy and pressure of light, the Poynting vector, and light in matter.",
          "zh": "Purcell 第 9 章和 10.13–10.15 节：位移电流、麦克斯韦方程组、电磁波和光速、驻波和偏振、光的能量和压强、坡印廷矢量，以及物质中的光。",
          "topics": ["Maxwell's equations", "displacement current", "electromagnetic wave", "speed of light", "electromagnetic spectrum", "standing wave", "polarization", "intensity of light", "radiation pressure", "Poynting vector", "index of refraction", "skin depth", "麦克斯韦方程组", "电磁波", "位移电流", "坡印廷矢量", "偏振", "折射率"],
          "updated": "2026-12-23",
          "notebook": true
        }
      ]
    },
    {
      "id": "chem-201",
      "name": "Inorganic Chemistry",
      "zh": "无机化学",
      "code": "Chem 201",
      "term": "Self-study, winter break 2026",
      "termZh": "自学，2026 年寒假",
      "seal": "晶",
      "notes": [
        {
          "file": "self-check.html",
          "title": "Self-Check: Which Units Do I Need?",
          "covers": "A self-check over the whole course: 65 questions on all 24 units, each with a link to the section that explains it, and the main rules of the course on eight cards.",
          "zh": "整门课的自测：覆盖全部 24 个单元的 65 道题，每道都链接到讲解它的那一节，另有八张卡片写着这门课的主要规则。",
          "topics": ["self-check", "review of all units", "configurations", "molecular orbitals", "point groups", "unit cells", "acids", "Latimer diagram", "Wade's rules", "isomers", "ligand field", "spectra", "reaction mechanisms", "18-electron rule", "choosing a method", "main groups", "d block", "lanthanoids", "spinel", "enzymes", "catalysis", "MOF and HOF", "band gaps", "batteries", "自测", "总复习", "查漏补缺"],
          "updated": "2026-12-23"
        },
        {
          "file": "unit1-atoms.html",
          "title": "Unit 1: Atoms and Periodic Trends",
          "covers": "Weller chapters 1 and 9: orbitals and nodes, radial functions and penetration, effective nuclear charge and Slater's rules, electron configurations of atoms and ions, radii, ionization energy, electron affinity, electronegativity and enthalpies of atomization, with problems in exam style.",
          "zh": "Weller 第 1 和 9 章：轨道和节点、径向函数和穿透、有效核电荷和 Slater 规则、原子和离子的电子排布、半径、电离能、电子亲和能、电负性和原子化焓，附考试风格的题。",
          "topics": ["quantum numbers", "orbitals", "nodes", "radial distribution function", "penetration", "shielding", "effective nuclear charge", "Slater's rules", "electron configuration", "Hund's rule", "exchange energy", "ionic radius", "lanthanide contraction", "ionization energy", "electron affinity", "electronegativity", "de Broglie wavelength", "uncertainty principle", "wavefunction", "原子轨道", "屏蔽效应", "有效核电荷", "镧系收缩", "电离能"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit2-molecular-orbitals.html",
          "title": "Unit 2: Bonding and Molecular Orbitals",
          "covers": "Weller chapter 2: Lewis structures and shapes, hybrid orbitals, bonding and antibonding orbitals, the diagrams of {N2}, {O2}, HF, CO and other diatomic molecules, bond order, length and strength, the Ketelaar triangle, and bonds over three centers, with problems in exam style.",
          "zh": "Weller 第 2 章：Lewis 结构和形状、杂化轨道、成键和反键轨道，{N2}、{O2}、HF、CO 等双原子分子的能级图，键级、键长和键能，Ketelaar 三角形，以及三中心的键，附考试风格的题。",
          "topics": ["Lewis structures", "formal charge", "VSEPR", "valence bond theory", "hybridization", "molecular orbitals", "bonding and antibonding", "bond order", "s–p mixing", "photoelectron spectrum", "HOMO and LUMO", "carbon monoxide", "bond enthalpy", "Ketelaar triangle", "three-center bonds", "diborane", "xenon difluoride", "分子轨道", "键级", "三中心键", "前线轨道"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit3-symmetry.html",
          "title": "Unit 3: Molecular Symmetry",
          "covers": "Weller chapter 3: symmetry operations, finding the point group, polarity and chirality, character tables and reducible representations, infrared and Raman activity, all vibrations by the 3N method, carbonyl bands, projection operators, and the orbital diagrams of {H2O}, {NH3} and {BH3}, with problems in exam style.",
          "zh": "Weller 第 3 章：对称操作、确定点群、极性和手性、特征标表和可约表示、红外和拉曼活性、用 3N 法求全部振动、羰基谱带、投影算符，以及 {H2O}、{NH3} 和 {BH3} 的轨道图，附考试风格的题。",
          "topics": ["symmetry operations", "point groups", "decision tree", "polarity", "chirality", "character tables", "reducible representations", "IR and Raman activity", "mutual exclusion", "3N method", "projection operator", "CO stretching bands", "SALCs", "orbital diagram of water", "vibrations as SALCs", "对称性", "点群", "特征标表", "红外", "拉曼", "手性"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit4-solids.html",
          "title": "Unit 4: Simple Solids",
          "covers": "Weller chapter 4, with the first ideas of chapter 25: unit cells, projections and density, close packing and holes, the common ionic structures, lattice enthalpy, defects, and bands in metals and semiconductors, with problems in exam style.",
          "zh": "Weller 第 4 章和第 25 章的基本概念：晶胞、投影和密度、密堆积和空隙、常见的离子结构、晶格焓、缺陷，以及金属和半导体的能带，附考试风格的题。",
          "topics": ["unit cell", "density", "projection", "fractional coordinates", "structure map", "close packing", "octahedral and tetrahedral holes", "polymorphism", "rock salt", "cesium chloride", "zinc blende", "fluorite", "rutile", "perovskite", "radius ratio", "lattice enthalpy", "Born–Haber cycle", "Kapustinskii equation", "thermal stability", "Schottky and Frenkel defects", "band theory", "semiconductors", "晶胞", "密堆积", "晶格能", "能带", "缺陷"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit5-acids-and-bases.html",
          "title": "Unit 5: Acids and Bases",
          "covers": "Weller chapter 5: Brønsted acids, proton affinity, polyprotic acids and leveling, aqua acids and oxoacids, oxides, Lewis acids and bases, hard and soft, E and C parameters, and acids in other solvents, up to superacids, with problems in exam style.",
          "zh": "Weller 第 5 章：布朗斯特酸、质子亲和能、多元酸和拉平效应、水合酸和含氧酸、氧化物、Lewis 酸碱、软硬酸碱、E 和 C 参数，以及其他溶剂里的酸，直到超强酸，附考试风格的题。",
          "topics": ["Brønsted acids", "proton affinity", "polyprotic acids", "leveling", "aqua acids", "oxoacids", "Pauling's rules", "amphoteric oxides", "Lewis acids", "boron halides", "hard and soft acids and bases", "HSAB", "Drago–Wayland equation", "superacids", "frustrated Lewis pairs", "acid catalysis", "solid acids", "silica surface", "酸碱", "路易斯酸", "软硬酸碱", "超强酸"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit6-redox.html",
          "title": "Unit 6: Oxidation and Reduction",
          "covers": "Weller chapter 6: standard potentials, the Nernst equation, why metals are noble, what water allows, disproportionation, Latimer and Frost diagrams, Pourbaix diagrams, the effect of ligands, and the Ellingham diagram, with problems in exam style.",
          "zh": "Weller 第 6 章：标准电势、能斯特方程、金属为什么贵重、水允许什么、歧化、Latimer 图和 Frost 图、Pourbaix 图、配体的影响，以及 Ellingham 图，附考试风格的题。",
          "topics": ["standard potential", "Nernst equation", "hydration enthalpy", "noble metals", "stability field of water", "disproportionation", "comproportionation", "Latimer diagram", "Frost diagram", "Pourbaix diagram", "complexation and potential", "Ellingham diagram", "extraction of metals", "natural waters", "electrocatalyst", "overpotential", "氧化还原", "标准电势", "歧化", "能斯特方程"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit7-main-group.html",
          "title": "Unit 7: Main-Group Chemistry",
          "covers": "Weller chapters 9 to 19, selected topics: periodic patterns, hydrogen and hydrides, Groups 1 and 2, boron clusters and Wade's rules, carbon and silicates, nitrogen to sulfur, halogens and xenon, and at the end the trends across the whole table, with problems in exam style.",
          "zh": "Weller 第 9 到 19 章选讲：周期规律、氢和氢化物、第 1 和 2 族、硼簇和 Wade 规则、碳和硅酸盐、从氮到硫、卤素和氙，最后是整张周期表的趋势，附考试风格的题。",
          "topics": ["diagonal relationship", "inert pair effect", "alternation effect", "hydrides", "hydrogen bond", "alkali metals", "crown ethers", "solvated electrons", "boranes", "Wade's rules", "silicates", "silicones", "Haber process", "Ostwald process", "phosphorus", "sulfuric acid", "interhalogens", "xenon fluorides", "periodic trends", "metallic character", "Goldschmidt classification", "amphoteric oxides", "bond enthalpy trends", "主族元素", "周期律", "惰性电子对", "硼烷", "硅酸盐"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit8-coordination-compounds.html",
          "title": "Unit 8: Coordination Compounds",
          "covers": "Weller chapter 7: ligands, oxidation state and d-electron count, naming complexes in both directions, coordination numbers and shapes, isomers (with Δ and Λ), and what makes a complex stable (chelate effect, Irving–Williams series), with problems in exam style.",
          "zh": "Weller 第 7 章：配体、氧化态和 d 电子数、配合物的双向命名、配位数和形状、异构体（包括 Δ 和 Λ），以及配合物为什么稳定（螯合效应、Irving–Williams 次序），附考试风格的题。",
          "topics": ["ligands", "chelates", "denticity", "oxidation state", "d-electron count", "naming complexes", "coordination number", "geometry", "cis and trans", "fac and mer", "optical isomers", "Δ and Λ", "bite angle", "linkage isomers", "formation constants", "chelate effect", "Irving–Williams series", "配合物", "命名", "配体", "异构体", "螯合效应", "稳定常数"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit9-d-electrons.html",
          "title": "Unit 9: d Electrons in Complexes",
          "covers": "Weller sections 7.16 and 7.17, with parts of chapters 20, 22 and 25: ligand-field splitting, the spectrochemical series, high and low spin, magnetic moments and magnetic order, tetrahedral and square-planar complexes, the Jahn–Teller effect, the orbital picture with π donors and acceptors, and the effect on radii, enthalpies and spinels, with problems in exam style.",
          "zh": "Weller 第 7.16 和 7.17 节，加上第 20、22 和 25 章的一些部分：配体场分裂、光谱化学序列、高自旋和低自旋、磁矩和磁有序、四面体和平面四方形配合物、Jahn–Teller 效应、含 π 给体和受体的轨道图像，以及对半径、焓和尖晶石的影响，附考试风格的题。",
          "topics": ["crystal field", "ligand field", "octahedral splitting", "spectrochemical series", "LFSE", "high spin", "low spin", "magnetic moment", "ferromagnetism", "antiferromagnetism", "superexchange", "spin crossover", "tetrahedral", "square planar", "Jahn–Teller effect", "π donors", "π acceptors", "hydration enthalpy", "spinels", "晶体场", "配体场", "高自旋", "低自旋", "磁矩", "姜泰勒效应"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit10-spectra.html",
          "title": "Unit 10: Color and Spectra",
          "covers": "Weller chapter 22, second part: color and absorption, selection rules, term symbols, Tanabe–Sugano diagrams, the parameters Δ and B, charge transfer, light emission, and the sharp lines of the lanthanides, with problems in exam style.",
          "zh": "Weller 第 22 章第二部分：颜色和吸收、选律、谱项符号、Tanabe–Sugano 图、参数 Δ 和 B、电荷转移、发光，以及镧系元素的尖锐谱线，附考试风格的题。",
          "topics": ["color of complexes", "complementary colors", "selection rules", "Laporte rule", "spin rule", "term symbols", "Hund's rules", "Orgel diagram", "Tanabe–Sugano diagram", "Racah parameter", "nephelauxetic effect", "charge transfer", "LMCT", "MLCT", "luminescence", "lanthanides", "Hund's third rule", "ruby", "光谱", "颜色", "谱项", "选律", "电荷转移"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit11-reactions.html",
          "title": "Unit 11: Reactions of Complexes",
          "covers": "Weller chapter 23: labile and inert complexes, associative, dissociative and interchange mechanisms, substitution at square-planar and octahedral complexes, the trans effect, base hydrolysis, electron transfer, and reactions started by light, with problems in exam style.",
          "zh": "Weller 第 23 章：活泼和惰性的配合物，缔合、解离和交换机理，平面四方形和八面体配合物的取代，反位效应，碱性水解，电子转移，以及光引发的反应，附考试风格的题。",
          "topics": ["labile", "inert", "substitution mechanism", "associative", "dissociative", "interchange", "rate law", "square planar", "trans effect", "trans influence", "nucleophilicity", "cisplatin", "base hydrolysis", "inner sphere", "outer sphere", "Marcus theory", "photochemistry", "quantum yield", "PtPOP", "反应机理", "配体取代", "反位效应", "电子转移"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit12-organometallics.html",
          "title": "Unit 12: Organometallic Chemistry",
          "covers": "Weller chapter 24, with parts of chapter 31: counting to 18 electrons, metal carbonyls and back-bonding, alkenes, hydrogen, phosphines, carbenes, allyl and Cp, metal–metal bonds and clusters, the basic reaction steps, catalytic cycles, and dienes, agostic hydrogens, dinitrogen and nitrosyl ligands, with problems in exam style.",
          "zh": "Weller 第 24 章和第 31 章的一些部分：数到 18 个电子、金属羰基化合物和反馈键、烯烃、氢、膦、卡宾、烯丙基和 Cp、金属–金属键和簇、基本反应步骤、催化循环，以及二烯、抓氢作用、双氮和亚硝酰配体，附考试风格的题。",
          "topics": ["18-electron rule", "L and X ligands", "hapticity", "metal carbonyls", "back-bonding", "infrared of CO", "ferrocene", "allyl", "indenyl effect", "carbenes", "metal–metal bonds", "quadruple bond", "clusters", "isolobal", "oxidative addition", "reductive elimination", "migratory insertion", "β-hydride elimination", "σ-bond metathesis", "cyclometallation", "Wilkinson catalyst", "Monsanto process", "Wacker process", "cross-coupling", "heterogeneous catalysis", "cyclooctadiene", "butadiene", "cyclobutadiene", "agostic", "dinitrogen complex", "nitrosyl", "有机金属", "十八电子规则", "反馈键", "催化循环"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit13-techniques.html",
          "title": "Unit 13: Physical Techniques",
          "covers": "Weller chapter 8: X-ray and neutron diffraction, UV–visible, infrared and Raman spectroscopy, NMR, EPR and Mössbauer spectroscopy, photoelectron and X-ray absorption spectroscopy, mass spectrometry, elemental and thermal analysis, magnetometry, cyclic voltammetry and microscopy, with problems in exam style.",
          "zh": "Weller 第 8 章：X 射线和中子衍射，紫外–可见、红外和拉曼光谱，NMR、EPR 和穆斯堡尔谱，光电子能谱和 X 射线吸收谱，质谱，元素分析和热分析，磁测量，循环伏安法和显微镜，附考试风格的题。",
          "topics": ["powder diffraction", "single-crystal diffraction", "Bragg equation", "neutron diffraction", "UV–vis", "isosbestic point", "infrared", "Raman", "mutual exclusion", "NMR", "coupling", "satellites", "fluxional", "EPR", "hyperfine", "Mössbauer", "photoelectron spectroscopy", "XPS", "XANES", "EXAFS", "XRF", "mass spectrometry", "isotope pattern", "TGA", "DSC", "SQUID", "cyclic voltammetry", "SEM", "TEM", "STM", "AFM", "表征方法", "衍射", "核磁共振", "穆斯堡尔谱", "循环伏安"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit14-hydrogen-s-block.html",
          "title": "Unit 14: Hydrogen and the s Block",
          "covers": "Weller chapters 11 to 13 in detail: isotopes, the making of hydrogen, homolytic and heterolytic splitting, stability of hydrides, hydrido and dihydrogen complexes, extraction and compounds of the alkali metals, liquid ammonia, Zintl ions, organolithium compounds, beryllium, hardness and cement, solubility rules, Grignard reagents and low oxidation states, with problems in exam style.",
          "zh": "详讲 Weller 第 11 到 13 章：同位素、氢的制备、均裂和异裂、氢化物的稳定性、氢负离子和双氢配合物、碱金属的提取和化合物、液氨、Zintl 离子、有机锂化合物、铍、硬水和水泥、溶解度规则、Grignard 试剂和低氧化态，附考试风格的题。",
          "topics": ["hydrogen", "deuterium", "tritium", "isotope effect", "zero-point energy", "steam reforming", "green hydrogen", "hydride", "dihydrogen complex", "alkali metals", "lithium", "Downs cell", "chloralkali", "Solvay process", "superoxide", "ozonide", "liquid ammonia", "Zintl ions", "crown ether", "cryptand", "organolithium", "alkaline earth metals", "beryllium", "hard water", "lime", "cement", "gypsum", "Grignard reagent", "Schlenk equilibrium", "氢", "碱金属", "碱土金属", "同位素效应", "格氏试剂"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit15-boron-carbon-groups.html",
          "title": "Unit 15: The Boron and Carbon Groups",
          "covers": "Weller chapters 14 and 15 in detail: diborane and its cleavage, tetrahydridoborate, boron halides, borates, boron–nitrogen compounds, borides, the reason behind Wade's rules, carboranes, aluminum to thallium, forms and compounds of carbon, pure silicon, silanes, clays, glass, silicones, and tin, lead and heavy double bonds, with problems in exam style.",
          "zh": "详讲 Weller 第 14 和 15 章：乙硼烷和它的裂解、四氢硼酸根、硼的卤化物、硼酸盐、硼氮化合物、硼化物、Wade 规则背后的原因、碳硼烷、铝到铊、碳的各种形式和化合物、纯硅、硅烷、黏土、玻璃、硅酮，以及锡、铅和重元素的双键，附考试风格的题。",
          "topics": ["boron", "diborane", "borohydride", "hydroboration", "boron trihalide", "borate", "borazine", "boron nitride", "boride", "Wade's rules", "carborane", "dicarbollide", "aluminum", "gallium", "indium", "thallium", "inert pair", "diamond", "graphite", "intercalation", "fullerene", "carbide", "cyanide", "silicon", "silane", "hydrosilylation", "clay", "mica", "glass", "silicone", "tin", "lead", "stannylene", "硼", "铝", "碳", "硅", "锡", "铅", "硅酸盐", "硼烷"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit16-nitrogen-oxygen-groups.html",
          "title": "Unit 16: The Nitrogen and Oxygen Groups",
          "covers": "Weller chapters 16 and 17 in detail: why nitrogen is inert, hydrazine, nitrides and azides, the oxides and acids of nitrogen, forms and compounds of phosphorus, condensed phosphates and phosphazenes, arsenic to bismuth, dioxygen and its spin states, ozone and peroxide, sulfur, selenium and tellurium, metal sulfides, sulfur–nitrogen rings and the oxoanions of sulfur, with problems in exam style.",
          "zh": "详讲 Weller 第 16 和 17 章：氮为什么惰性、肼、氮化物和叠氮化物、氮的氧化物和酸、磷的各种形式和化合物、多磷酸盐和磷腈、砷到铋、氧气和它的自旋态、臭氧和过氧化氢、硫、硒和碲、金属硫化物、硫氮环，以及硫的含氧酸根，附考试风格的题。",
          "topics": ["nitrogen", "ammonia", "hydrazine", "azide", "nitride", "nitric oxide", "nitrogen dioxide", "nitrite", "nitrate", "aqua regia", "phosphorus", "phosphine", "phosphorus pentachloride", "polyphosphate", "phosphazene", "phosphides", "arsenic", "antimony", "bismuth", "dioxygen", "singlet oxygen", "ozone", "hydrogen peroxide", "superoxide", "sulfur", "selenium", "tellurium", "sulfide", "sulfuric acid", "thiosulfate", "dithionite", "peroxodisulfate", "氮", "磷", "砷", "氧", "硫", "臭氧", "过氧化氢", "硝酸"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit17-halogens-noble-gases.html",
          "title": "Unit 17: The Halogens and the Noble Gases",
          "covers": "Weller chapters 18 and 19 in detail: recovery of the halogens, why fluorine is the strongest oxidant, pseudohalogens, the special effects of fluorine, fluorocarbons and ozone, interhalogens and polyiodides, halogen oxides and oxoanions with their potentials and rates, the noble gases as elements, and the chemistry of xenon, with problems in exam style.",
          "zh": "详讲 Weller 第 18 和 19 章：卤素的制取、氟为什么是最强的氧化剂、拟卤素、氟的特殊效应、碳氟化合物和臭氧、卤素互化物和多碘离子、卤素的氧化物和含氧酸根（电势和速率）、稀有气体单质，以及氙的化学，附考试风格的题。",
          "topics": ["halogen", "fluorine", "chlorine", "bromine", "iodine", "chloralkali", "pseudohalogen", "cyanogen", "thiocyanate", "hydrogen fluoride", "fluorocarbon", "CFC", "ozone layer", "PTFE", "interhalogen", "bromine trifluoride", "triiodide", "polyiodide", "chlorine dioxide", "hypochlorite", "chlorate", "perchlorate", "periodic acid", "Frost diagram", "noble gas", "helium", "radon", "xenon difluoride", "xenon hexafluoride", "xenon trioxide", "perxenate", "matrix isolation", "卤素", "氟", "氯碱工业", "臭氧层", "稀有气体", "氙"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit18-d-block-elements.html",
          "title": "Unit 18: The d-Block Elements",
          "covers": "Weller chapter 20, all thirty metals of the d block: ores and recovery, trends in size, melting point and oxidation state, relativity, the oxo wall, then group by group from scandium to mercury, polyoxometallates, the many states of manganese and iron, cobalt and its ligands, coinage metals, mercury in nature, organometallic chemistry across the block and the 6d elements, with problems in exam style.",
          "zh": "Weller 第 20 章，d 区全部三十种金属：矿石和提取，大小、熔点和氧化态的趋势，相对论效应，氧墙，然后从钪到汞一族一族地讲，多金属氧酸盐，锰和铁的许多氧化态，钴和它的配体，铸币金属，自然界里的汞，整个 d 区的金属有机化学，以及 6d 元素，附考试风格的题。",
          "topics": ["d block", "transition metals", "ores", "melting point", "relativistic effects", "oxo wall", "titanium", "zirconium", "hafnium", "vanadium", "vanadyl", "chromium", "dichromate", "molybdenum", "tungsten", "polyoxometallate", "Keggin", "manganese", "permanganate", "technetium", "rhenium", "iron", "rust", "ruthenium", "osmium tetroxide", "cobalt", "nickel", "Mond process", "palladium", "platinum", "copper", "silver", "gold", "zinc", "cadmium", "mercury", "methylmercury", "cadmium yellow", "seaborgium", "d区元素", "过渡金属", "钒", "铬", "锰", "铁", "多金属氧酸盐", "汞"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit19-f-block.html",
          "title": "Unit 19: The f Block",
          "covers": "Weller chapter 21: lanthanoids and actinoids, buried 4f and wider 5f orbitals, the lanthanoid contraction, oxidation states, separation, compounds and complexes, the uranyl ion, uranium chemistry, nuclear fuel and the heavy actinoids, with problems in exam style.",
          "zh": "Weller 第 21 章：镧系和锕系元素、埋在里面的 4f 和伸得更远的 5f 轨道、镧系收缩、氧化态、分离、化合物和配合物、铀酰离子、铀的化学、核燃料和重锕系元素，附考试风格的题。",
          "topics": ["lanthanoids", "lanthanides", "actinoids", "actinides", "rare earths", "4f orbitals", "5f orbitals", "lanthanoid contraction", "europium", "cerium", "ion exchange", "solvent extraction", "neodymium magnets", "uranyl", "Frost diagram", "uranium hexafluoride", "enrichment", "fission", "plutonium", "americium", "镧系元素", "锕系元素", "稀土", "镧系收缩", "铀酰离子", "核燃料"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit20-solid-state.html",
          "title": "Unit 20: Advanced Solid-State Chemistry",
          "covers": "Weller chapter 25: making solids, solid solutions, alloys and Zintl phases, shear planes, 3d monoxides, corundum, spinels, rhenium trioxide, perovskites and layered cuprates, glasses, nitrides and fluorides, layered sulfides and intercalation, fullerides, one-dimensional metals and molecular magnets, with problems in exam style.",
          "zh": "Weller 第 25 章：固体的制备、固溶体、合金和 Zintl 相、剪切面、3d 金属的一氧化物、刚玉、尖晶石、三氧化铼、钙钛矿和层状铜酸盐、玻璃、氮化物和氟化物、层状硫化物和插层、富勒烯化物、一维金属和分子磁体，附考试风格的题。",
          "topics": ["solid-state synthesis", "chemical vapour transport", "hydrothermal synthesis", "solid solution", "alloy", "Zintl phase", "shear plane", "nonstoichiometry", "monoxides", "hopping", "antiferromagnetism", "corundum", "spinel", "rhenium trioxide", "tungsten bronze", "perovskite", "barium titanate", "ferroelectric", "piezoelectric", "cuprate", "glass", "Zachariasen", "nitride", "oxide-nitride", "intercalation", "Chevrel phase", "fulleride", "KCP", "Peierls", "single-molecule magnet", "固体化学", "钙钛矿", "尖晶石", "玻璃", "插层"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit21-life-and-medicine.html",
          "title": "Unit 21: Metals in Life and Medicine",
          "covers": "Weller chapters 26 and 32: ions across membranes, calcium signals, the ligands of proteins, iron uptake, hemoglobin, cytochromes, iron–sulfur clusters and blue copper, zinc enzymes, cytochrome P450, photosynthesis, vitamin B_{12}, hydrogenase and nitrogenase, and inorganic medicines from cisplatin to MRI, malaria, antiviral complexes and nanoparticles, with problems in exam style.",
          "zh": "Weller 第 26 和 32 章：跨膜的离子、钙信号、蛋白质的配体、铁的吸收、血红蛋白、细胞色素、铁硫簇和蓝铜、锌酶、细胞色素 P450、光合作用、维生素 B_{12}、氢化酶和固氮酶，以及从顺铂到 MRI、疟疾、抗病毒配合物和纳米颗粒的无机药物，附考试风格的题。",
          "topics": ["bioinorganic chemistry", "ion channel", "sodium pump", "calmodulin", "siderophore", "transferrin", "ferritin", "myoglobin", "hemoglobin", "cooperativity", "hemocyanin", "cytochrome", "iron–sulfur cluster", "blue copper", "carbonic anhydrase", "carboxypeptidase", "cytochrome P450", "compound I", "cytochrome c oxidase", "oxygen-evolving complex", "cobalamin", "hydrogenase", "nitrogenase", "FeMoco", "molybdenum enzymes", "zinc finger", "cisplatin", "gold drugs", "MRI contrast agent", "technetium", "chelation therapy", "malaria", "hemozoin", "ferroquine", "antiviral", "directed evolution", "drug delivery", "生物无机化学", "血红蛋白", "铁硫簇", "固氮酶", "顺铂"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit22-catalysis-green.html",
          "title": "Unit 22: Catalysis and Green Chemistry",
          "covers": "Weller chapters 27 and 31: the twelve principles, E-factor and atom economy, hazard and risk, alkene metathesis, asymmetric hydrogenation, hydroformylation, Wacker and Sharpless oxidation, palladium couplings, carbonylation, solid catalysts, ammonia, sulfuric acid and Fischer–Tropsch, the catalytic converter, zeolites and polymerization, with problems in exam style.",
          "zh": "Weller 第 27 和 31 章：十二条原则、E 因子和原子经济性、危害和风险、烯烃复分解、不对称氢化、氢甲酰化、Wacker 氧化和 Sharpless 氧化、钯偶联、羰基化、固体催化剂、氨、硫酸和 Fischer–Tropsch、汽车催化转化器、沸石和聚合，附考试风格的题。",
          "topics": ["green chemistry", "E-factor", "atom economy", "hazard", "risk", "supercritical CO2", "ionic liquid", "catalyst", "turnover frequency", "metathesis", "Grubbs", "hydrogenation", "enantiomeric excess", "hydroformylation", "Wacker process", "Sharpless epoxidation", "Heck", "Suzuki", "Monsanto process", "Cativa", "heterogeneous catalysis", "chemisorption", "volcano plot", "Haber–Bosch", "contact process", "Fischer–Tropsch", "catalytic converter", "zeolite", "shape selectivity", "Ziegler–Natta", "metallocene", "tacticity", "绿色化学", "催化", "原子经济性", "沸石", "聚合"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit23-nano-and-porous.html",
          "title": "Unit 23: Nanomaterials and Porous Frameworks",
          "covers": "Weller chapters 28 and 29 (with 25.16 and 25.17): surface and size, nucleation and growth, gold and silver particles, quantum dots, plasmons, nanotubes, graphene, quantum wells, mesoporous silica and composites, zeolites and clays, metal–organic frameworks, isotherms, gas storage and carbon capture, with problems in exam style.",
          "zh": "Weller 第 28 和 29 章（加 25.16 和 25.17）：表面和大小、成核和生长、金和银的颗粒、量子点、等离激元、纳米管、石墨烯、量子阱、介孔二氧化硅和复合材料、沸石和黏土、金属有机框架、等温线、储气和碳捕集，附考试风格的题。",
          "topics": ["nanoparticle", "surface-to-volume ratio", "nucleation", "Ostwald ripening", "capping agent", "core–shell", "quantum dot", "quantum confinement", "plasmon", "carbon nanotube", "graphene", "quantum well", "superlattice", "mesoporous silica", "MCM-41", "zeolite", "Löwenstein rule", "structure-directing agent", "ion exchange", "molecular sieve", "clay", "titanosilicate", "ETS-10", "MOF", "MOF-5", "HKUST-1", "ZIF-8", "UiO-66", "COF", "HOF", "isotherm", "working capacity", "carbon capture", "纳米材料", "量子点", "石墨烯", "沸石", "金属有机框架", "吸附"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "unit24-energy.html",
          "title": "Unit 24: Energy Materials",
          "covers": "Weller chapter 30 (with 25.7, 25.8 and 25.15): pigments, transparent conductors, phosphors and LEDs, solar cells, photocatalytic water splitting, thermoelectrics, ion conductors and fuel cells, permanent magnets, magnetoresistance, superconductors, lithium and sodium batteries, and hydrogen storage, with problems in exam style.",
          "zh": "Weller 第 30 章（加 25.7、25.8 和 25.15）：颜料、透明导体、荧光粉和 LED、太阳能电池、光催化分解水、热电材料、离子导体和燃料电池、永磁体、磁电阻、超导体、锂电池和钠电池，以及储氢，附考试风格的题。",
          "topics": ["pigment", "band gap", "charge transfer", "phosphor", "LED", "indium tin oxide", "solar cell", "p–n junction", "direct band gap", "perovskite solar cell", "photocatalyst", "water splitting", "Z-scheme", "thermoelectric", "ion conductor", "YSZ", "solid oxide fuel cell", "ferrite", "permanent magnet", "Nd2Fe14B", "magnetoresistance", "double exchange", "superconductor", "YBCO", "Meissner effect", "lithium-ion battery", "LiCoO2", "LiFePO4", "sodium-ion battery", "hydrogen storage", "MgH2", "NaAlH4", "能源材料", "太阳能电池", "超导体", "锂离子电池", "储氢"],
          "updated": "2026-12-28",
          "notebook": true
        }
      ]
    },
    {
      "id": "math-185",
      "name": "Math Methods in the Physical Sciences III",
      "zh": "物理科学中的数学方法 III",
      "code": "Math 185",
      "term": "Fall 2026",
      "termZh": "2026 年秋季",
      "seal": "数",
      "notes": [
        {
          "file": "unit1-first-order.html",
          "title": "Unit 1: First-Order Equations",
          "covers": "Lectures 1–3: what a solution is, slope fields, equilibria, separation of variables, the logistic equation and harvesting, the integrating factor, and mixing problems.",
          "zh": "第 1–3 讲：什么是解、斜率场、平衡解、分离变量、逻辑斯谛方程和捕捞、积分因子，以及混合问题。",
          "topics": ["differential equations", "slope field", "equilibrium", "stability", "separation of variables", "logistic equation", "partial fractions", "integrating factor", "mixing problem", "微分方程", "斜率场", "平衡解", "分离变量", "积分因子"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit2-systems.html",
          "title": "Unit 2: Systems and Phase Portraits",
          "covers": "Lectures 4–6: linearity, systems with a 2×2 matrix, constant forcing, complex and repeated eigenvalues, and the phase portraits: node, saddle, spiral and center.",
          "zh": "第 4–6 讲：线性、2×2 矩阵的方程组、常数外力、复特征值和重特征值，以及各种相图：结点、鞍点、螺旋点和中心。",
          "topics": ["linearity", "superposition", "systems of ODEs", "eigenvalues", "eigenvectors", "complex eigenvalues", "repeated eigenvalues", "phase portrait", "node", "saddle", "spiral", "center", "方程组", "特征值", "特征向量", "相图"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "unit3-second-order.html",
          "title": "Unit 3: Second-Order Equations and Oscillations",
          "covers": "Lectures 7–10: the characteristic equation, the Wronskian, simple harmonic motion, amplitude and phase, damping, undetermined coefficients, superposition and resonance.",
          "zh": "第 7–10 讲：特征方程、朗斯基行列式、简谐运动、振幅和相位、阻尼、待定系数法、叠加和共振。",
          "topics": ["second-order equations", "characteristic equation", "Wronskian", "harmonic motion", "amplitude and phase", "damping", "undetermined coefficients", "superposition", "resonance", "beats", "pendulum", "二阶方程", "简谐运动", "阻尼", "待定系数法", "共振"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "unit4-variation-and-series.html",
          "title": "Unit 4: Variation of Parameters and Power Series",
          "covers": "Lectures 11–13: variation of parameters, Euler equations, a first look at Green's functions, power series and recursions, the Airy and Legendre equations.",
          "zh": "第 11–13 讲：参数变易法、欧拉方程、初看格林函数、幂级数和递推、艾里方程和勒让德方程。",
          "topics": ["variation of parameters", "Wronskian", "Euler equation", "power series", "recursion", "reindexing", "Airy equation", "Legendre polynomials", "Hermite equation", "参数变易法", "欧拉方程", "幂级数", "递推", "勒让德"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit5-fourier-series-heat-wave.html",
          "title": "Unit 5: Heat, Waves and Fourier Series",
          "covers": "Lectures 14–18: separation of variables, the heat equation with fixed, insulated and nonzero ends, Fourier series and convergence, sine and cosine series, the wave equation, and complex Fourier series.",
          "zh": "第 14–18 讲：分离变量，两端固定、绝热或不为 0 的热方程，傅里叶级数和它的收敛，正弦级数和余弦级数，波动方程，以及复傅里叶级数。",
          "topics": ["heat equation", "separation of variables", "boundary conditions", "steady state", "Fourier series", "orthogonality", "even and odd functions", "sine series", "cosine series", "wave equation", "standing waves", "complex Fourier series", "热方程", "分离变量法", "傅里叶级数", "波动方程", "稳态"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "unit6-fourier-transform.html",
          "title": "Unit 6: The Fourier Transform",
          "covers": "Lectures 19–21: the Fourier transform and its rules, the delta function, convolution, Gaussians, d'Alembert's formula for waves, and the heat kernel.",
          "zh": "第 19–21 讲：傅里叶变换和它的规则、δ 函数、卷积、高斯函数、波的达朗贝尔公式，以及热核。",
          "topics": ["Fourier transform", "inverse transform", "delta function", "shift rule", "convolution", "Gaussian", "d'Alembert", "traveling waves", "heat kernel", "Poisson kernel", "傅里叶变换", "δ 函数", "卷积", "高斯函数", "达朗贝尔公式", "热核"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit7-laplace-green.html",
          "title": "Unit 7: The Laplace Transform and Green's Functions",
          "covers": "Lectures 22–25: the Laplace transform and its rules, initial value problems, partial fractions, step functions, impulses, Green's functions and convolution.",
          "zh": "第 22–25 讲：拉普拉斯变换和它的规则、初值问题、部分分式、阶跃函数、冲激、格林函数和卷积。",
          "topics": ["Laplace transform", "initial value problems", "partial fractions", "s-shift", "Heaviside step function", "delta function", "impulse response", "Green's functions", "convolution", "拉普拉斯变换", "部分分式", "阶跃函数", "冲激响应", "格林函数", "卷积"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "final-review.html",
          "title": "Final Review",
          "covers": "Twelve kinds of problems with steps, traps and model solutions, the official formula sheet line by line, two mock finals, and the last problem of the real final.",
          "zh": "十二类题（步骤、易错点和示范解答）、逐行讲解的官方公式表、两套模拟期末，以及真正期末考试的最后一题。",
          "topics": ["final exam", "formula sheet", "mock final", "Fourier transform", "Laplace transform", "delta function", "complex Fourier series", "separation of variables", "power series", "resonance", "phase portraits", "期末复习", "公式表", "模拟期末"],
          "updated": "2026-12-24"
        },
        {
          "file": "reference.html",
          "title": "Formulas, Words and Corrections",
          "covers": "All formulas of lectures 1–25, English and Chinese words, and the mistakes in the lecture notes with page numbers.",
          "zh": "第 1–25 讲的全部公式、中英文词汇，以及讲义里的错误和它们的页码。",
          "topics": ["formula sheet", "Laplace table", "Fourier pairs", "undetermined coefficients table", "glossary", "corrections", "公式总表", "术语表", "勘误"],
          "updated": "2026-12-23"
        }
      ]
    },
    {
      "id": "comp-chem",
      "name": "Computational Chemistry and DFT",
      "zh": "计算化学与密度泛函理论",
      "code": "Comp Chem",
      "term": "Self-study, winter 2026–27",
      "termZh": "自学，2026–27 年冬",
      "seal": "计",
      "notes": [
        {
          "file": "start.html",
          "title": "Start Here: Course Map and Setup",
          "covers": "The map of the course and a pace, installing Python, PySCF, ORCA and Avogadro on a Mac, ten terminal commands, reading a Python script, and how to study with the labs.",
          "zh": "课程地图和进度，在 Mac 上安装 Python、PySCF、ORCA 和 Avogadro，十条终端命令，读懂一个 Python 脚本，以及怎样用这些实验来学习。",
          "topics": ["course map", "installation", "conda", "PySCF", "ORCA", "Avogadro", "terminal", "Python", "课程地图", "安装"],
          "updated": "2026-12-24"
        },
        {
          "file": "unit1-first-calculation.html",
          "title": "Unit 1: Your First Calculation",
          "covers": "The potential energy surface, four families of methods, hartree and kcal/mol, chemical accuracy, charge and multiplicity, input and output files, and water from start to finish.",
          "zh": "势能面、四类方法、hartree 和 kcal/mol、化学精度、电荷和多重度、输入和输出文件，以及从头到尾算一个水分子。",
          "topics": ["potential energy surface", "hartree", "chemical accuracy", "error cancellation", "input file", "charge and multiplicity", "functional", "basis set", "SCF", "geometry optimization", "势能面", "多重度"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit2-quantum-mechanics.html",
          "title": "Unit 2: The Quantum Mechanics You Need",
          "covers": "Waves in a box, operators and matrices, vibrations and zero-point energy, the hydrogen atom, atomic units, the variational principle, the Born–Oppenheimer approximation, Slater determinants and exchange.",
          "zh": "盒子里的波、算符和矩阵、振动和零点能、氢原子、原子单位、变分原理、玻恩–奥本海默近似、Slater 行列式和交换。",
          "topics": ["Schrödinger equation", "wavefunction", "particle in a box", "eigenvalues", "basis set", "harmonic oscillator", "zero-point energy", "Morse potential", "hydrogen atom", "atomic units", "variational principle", "Born–Oppenheimer", "Pauli principle", "Slater determinant", "exchange", "薛定谔方程", "变分原理", "零点能"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit3-hartree-fock.html",
          "title": "Unit 3: Hartree–Fock and What It Misses",
          "covers": "The energy of a determinant, Coulomb and exchange, the self-consistent field, {H2} by hand, orbital energies and ionization, open shells and broken bonds, correlation, and the ladder from MP2 to CCSD(T).",
          "zh": "一个行列式的能量、库仑和交换、自洽场、手算 {H2}、轨道能量和电离、开壳层和断开的键、相关，以及从 MP2 到 CCSD(T) 的梯子。",
          "topics": ["Hartree–Fock", "SCF", "Fock matrix", "density matrix", "Coulomb integral", "exchange integral", "DIIS", "Koopmans' theorem", "HOMO and LUMO", "UHF", "spin contamination", "correlation energy", "MP2", "CCSD(T)", "static correlation", "自洽场", "电子相关"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit4-basis-sets.html",
          "title": "Unit 4: Basis Sets",
          "covers": "Why Gaussians, how to read names such as def2-TZVPD, polarization and diffuse functions, convergence and extrapolation, borrowed functions and the counterpoise correction, core potentials, density fitting and 3c methods.",
          "zh": "为什么用高斯函数、怎样读懂 def2-TZVPD 这样的名字、极化函数和弥散函数、收敛和外推、借来的函数和 counterpoise 校正、有效核势、密度拟合和 3c 方法。",
          "topics": ["Gaussian functions", "contraction", "STO-3G", "def2-TZVP", "cc-pVTZ", "6-31G", "polarization functions", "diffuse functions", "basis set limit", "extrapolation", "BSSE", "counterpoise correction", "ghost atoms", "effective core potential", "density fitting", "r2SCAN-3c", "基组", "弥散函数", "基组叠加误差"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit5-dft.html",
          "title": "Unit 5: Density Functional Theory, the Idea",
          "covers": "Why the density is enough, the Kohn–Sham trick, functional derivatives and potentials, the exchange–correlation hole and LDA, what Kohn–Sham orbitals and gaps mean, integration grids, and a DFT program of your own.",
          "zh": "为什么有密度就够了、Kohn–Sham 的妙招、泛函导数和势、交换相关洞和 LDA、Kohn–Sham 轨道和能隙的含义、积分格点，以及你自己写的 DFT 程序。",
          "topics": ["density functional theory", "electron density", "Hohenberg–Kohn theorem", "Kohn–Sham equations", "exchange–correlation", "functional derivative", "Hartree potential", "exchange–correlation hole", "uniform electron gas", "LDA", "HOMO energy", "HOMO–LUMO gap", "ΔSCF", "integration grid", "密度泛函理论", "交换相关", "交换相关洞", "轨道能隙"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit6-functionals.html",
          "title": "Unit 6: Functionals, a Field Guide",
          "covers": "Jacob's ladder from LDA to double hybrids, decoding names, the two versions of B3LYP, self-interaction and delocalization, range separation, dispersion and D3/D4, static correlation, benchmarks, and how to choose a functional.",
          "zh": "从 LDA 到双杂化的雅各布天梯、读懂名字、B3LYP 的两个版本、自相互作用和离域、长程校正、色散和 D3/D4、静态相关、基准测试，以及怎样选择泛函。",
          "topics": ["Jacob's ladder", "GGA", "meta-GGA", "hybrid functional", "double hybrid", "PBE", "B3LYP", "PBE0", "r2SCAN", "ωB97M-V", "self-interaction error", "delocalization error", "range separation", "dispersion", "D3 and D4", "static correlation", "broken symmetry", "GMTKN55", "MOBH35", "泛函选择", "自相互作用误差", "色散校正", "静态相关"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit7-structures-energies.html",
          "title": "Unit 7: Structures, Vibrations and Free Energies",
          "covers": "Geometry optimization, normal modes and imaginary vibrations, infrared spectra and scale factors, zero-point energy, enthalpy, entropy and free energy, soft vibrations, conformers, isodesmic reactions and ring strain.",
          "zh": "几何优化、简正模式和虚频、红外光谱和校正因子、零点能、焓、熵和自由能、柔软的振动、构象、等键反应和环张力。",
          "topics": ["geometry optimization", "gradient", "Hessian", "normal modes", "imaginary frequency", "scale factor", "zero-point energy", "entropy", "free energy", "standard state", "quasi-RRHO", "conformers", "Boltzmann distribution", "CREST", "isodesmic reaction", "ring strain", "几何优化", "虚频", "自由能", "构象"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit8-reactions.html",
          "title": "Unit 8: Reactions and Transition States",
          "covers": "The Eyring equation, tunneling, three ways to find a transition state (guess, scan, NEB), three tests to prove it, the S_N2 reaction in the gas phase with eight functionals, selectivity, Curtin–Hammett, and the energetic span of catalytic cycles.",
          "zh": "Eyring 方程、隧穿、寻找过渡态的三种办法（猜测、扫描、NEB）、证明它的三个检验、用八种泛函算气相 S_N2 反应、选择性、Curtin–Hammett，以及催化循环的能量跨度。",
          "topics": ["transition state", "Eyring equation", "reaction barrier", "tunneling", "relaxed scan", "nudged elastic band", "IRC", "SN2 reaction", "selectivity", "Curtin–Hammett", "enantiomeric excess", "catalytic cycle", "energetic span", "过渡态", "能垒", "催化循环"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit9-getting-it-right.html",
          "title": "Unit 9: Getting It Right",
          "covers": "Four sources of error and an error budget, a plan from the question to the number, CCSD(T) and DLPNO references, reading and building benchmarks, failed SCF and optimization jobs, and how to report a calculation.",
          "zh": "误差的四个来源和误差预算、从问题到数字的计划、CCSD(T) 和 DLPNO 参考值、读懂和建立基准测试、失败的 SCF 和优化任务，以及怎样报告一个计算。",
          "topics": ["error budget", "benchmark", "CCSD(T)", "DLPNO-CCSD(T)", "composite methods", "mean absolute error", "SCF convergence", "stability analysis", "computational protocol", "reporting", "误差分析", "基准测试", "收敛失败"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "unit10-solvents.html",
          "title": "Unit 10: Molecules Together and in Solution",
          "covers": "Electrostatics, repulsion, induction and dispersion, hydrogen bonds and stacking, continuum solvent models and Born's formula, explicit solvent molecules, acid constants by proton exchange, and electrode potentials.",
          "zh": "静电、排斥、诱导和色散，氢键和堆积，连续介质溶剂模型和玻恩公式，显式溶剂分子，用质子交换算酸常数，以及电极电势。",
          "topics": ["intermolecular forces", "SAPT", "hydrogen bond", "pi stacking", "S22", "solvent model", "PCM", "SMD", "Born equation", "explicit solvent", "pKa", "redox potential", "thermodynamic cycle", "溶剂化", "分子间作用力", "氢键"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit11-spectra.html",
          "title": "Unit 11: Spectra and Properties",
          "covers": "Atomic charges, electrostatic potential and bond analysis, NMR shifts, excited states with TDDFT, charge-transfer failures and range-separated functionals, and what to calculate for other instruments.",
          "zh": "原子电荷、静电势和键的分析、NMR 化学位移、用 TDDFT 算激发态、电荷转移的失败和长程校正泛函，以及为其他仪器算什么。",
          "topics": ["atomic charges", "Mulliken", "electrostatic potential", "sigma hole", "NBO", "NMR shift", "GIAO", "TDDFT", "excited states", "oscillator strength", "charge transfer", "UV/Vis", "circular dichroism", "XPS", "激发态", "化学位移", "电荷布居"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit12-metals.html",
          "title": "Unit 12: Transition Metals",
          "covers": "High spin and low spin, how exact exchange shifts spin states, broken symmetry and magnetic coupling, relativistic effects and core potentials, CO vibrations as a probe, and a protocol for a new complex.",
          "zh": "高自旋和低自旋、精确交换怎样移动自旋态、对称性破缺和磁耦合、相对论效应和有效核势、作为探针的 CO 振动，以及新配合物的标准流程。",
          "topics": ["spin states", "high spin and low spin", "spin crossover", "exact exchange", "broken symmetry", "magnetic coupling", "relativity", "effective core potential", "spin–orbit coupling", "back-donation", "carbonyl complexes", "自旋态", "对称性破缺", "相对论效应"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit13-solids.html",
          "title": "Unit 13: Crystals and Bands",
          "covers": "From molecular orbitals to bands, Bloch's theorem, k-points, plane-wave cutoff and PAW, lattice constants and bulk modulus, band structures and the gap problem, smearing, and DFT+U.",
          "zh": "从分子轨道到能带、布洛赫定理、k 点、平面波截断能和 PAW、晶格常数和体弹模量、能带结构和带隙问题、展宽，以及 DFT+U。",
          "topics": ["band structure", "Bloch theorem", "Brillouin zone", "k-points", "plane waves", "cutoff energy", "PAW", "lattice constant", "bulk modulus", "band gap", "HSE06", "density of states", "DFT+U", "silicon", "能带", "晶格常数", "带隙"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "unit14-surfaces.html",
          "title": "Unit 14: Surfaces, Catalysts and Porous Solids",
          "covers": "Slab models and surface energy, adsorption energies, the d band model, scaling relations and volcano plots, the computational hydrogen electrode, and gas adsorption in porous crystals with Langmuir and GCMC.",
          "zh": "平板模型和表面能、吸附能、d 带模型、标度关系和火山图、计算氢电极，以及用 Langmuir 和 GCMC 算多孔晶体的气体吸附。",
          "topics": ["slab model", "surface energy", "adsorption energy", "d-band center", "scaling relations", "volcano plot", "Sabatier principle", "hydrogen evolution", "oxygen evolution", "computational hydrogen electrode", "MOF", "CO2 capture", "Langmuir isotherm", "GCMC", "表面吸附", "火山图", "多孔材料"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit15-dynamics.html",
          "title": "Unit 15: Molecules in Motion",
          "covers": "Force fields, molecular dynamics with velocity Verlet, periodic boxes and thermostats, pair distribution function and diffusion, free energy methods, machine-learned potentials, and QM/MM.",
          "zh": "力场、用 velocity Verlet 做分子动力学、周期性盒子和恒温器、径向分布函数和扩散、自由能方法、机器学习势，以及 QM/MM。",
          "topics": ["force field", "Lennard-Jones", "molecular dynamics", "velocity Verlet", "periodic boundary conditions", "thermostat", "radial distribution function", "diffusion", "umbrella sampling", "metadynamics", "machine-learned potential", "OMol25", "QM/MM", "分子动力学", "力场", "机器学习势"],
          "updated": "2026-12-23",
          "notebook": true
        },
        {
          "file": "unit16-your-own-study.html",
          "title": "Unit 16: Your Own Study",
          "covers": "Turning a question into a calculation, cutting a model to size, planning computer time and using a cluster, reading computational papers critically, presenting results, and six projects for a laptop.",
          "zh": "把问题变成计算、把模型裁到合适的大小、规划机时和使用集群、带着批判读计算论文、展示结果，以及六个用笔记本电脑就能做的课题。",
          "topics": ["research question", "model system", "cluster model", "computational cost", "SLURM", "reading papers", "energy profile", "projects", "研究选题", "读文献"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "reference.html",
          "title": "Reference: Formulas, Keywords, Choices and Words",
          "covers": "Units and formulas, ORCA and PySCF keywords, which method for what, typical errors, an English–Chinese word list, and books, papers, tools and databases.",
          "zh": "单位和公式、ORCA 和 PySCF 关键词、什么问题用什么方法、典型误差、中英文词汇，以及书、论文、工具和数据库。",
          "topics": ["formulas", "ORCA keywords", "PySCF", "unit conversion", "choice of method", "typical errors", "English–Chinese", "reading list", "速查表", "术语对照"],
          "updated": "2026-12-23"
        }
      ]
    },
    {
      "id": "chem-221",
      "name": "Organic Chemistry II",
      "zh": "有机化学 II",
      "code": "Chem 221 / 231",
      "term": "Winter 2027",
      "termZh": "2027 年冬季",
      "seal": "药",
      "notes": [
        {
          "file": "start.html",
          "title": "Start here",
          "covers": "How to use these notes, what the Honors mark means, what you need to bring from Orgo I with a self-check, how the chapters hang together, and a plan for the ten weeks of the quarter.",
          "zh": "怎样使用这些笔记、“荣誉”标记是什么意思、你需要从 Orgo I 带来什么（附自测）、各章怎样连在一起，以及这个学期十周的计划。",
          "topics": ["how to use", "honors", "review", "self-check", "study plan", "course map", "prerequisites", "学习计划", "复习", "荣誉课程"],
          "updated": "2026-12-23"
        },
        {
          "file": "ch9-nmr.html",
          "title": "NMR Spectroscopy",
          "covers": "Solomons chapter 9, first half: chemical shift, equivalent protons, splitting and coupling constants, exchange and ring flips, carbon-13, DEPT and two-dimensional NMR.",
          "zh": "Solomons 第 9 章前半：化学位移、等价质子、裂分和耦合常数、交换和环翻转、碳-13、DEPT 和二维 NMR。",
          "topics": ["NMR", "chemical shift", "shielding", "integration", "homotopic", "enantiotopic", "diastereotopic", "n + 1 rule", "coupling constants", "Karplus curve", "second-order spectra", "dynamic NMR", "carbon-13 NMR", "DEPT", "COSY", "HSQC", "HMBC", "NOE", "核磁共振", "化学位移", "耦合常数"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "ch9-structures.html",
          "title": "Mass Spectra and Solving Structures",
          "covers": "Solomons chapter 9, second half: the molecular ion, isotopes and exact mass, fragmentation and the McLafferty rearrangement, GC/MS and electrospray, and combining IR, NMR and mass spectra into one structure.",
          "zh": "Solomons 第 9 章后半：分子离子、同位素和精确质量，碎裂和 McLafferty 重排，GC/MS 和电喷雾，以及把 IR、NMR 和质谱合起来定出一个结构。",
          "topics": ["mass spectrometry", "molecular ion", "base peak", "nitrogen rule", "isotope patterns", "high-resolution mass", "fragmentation", "alpha cleavage", "McLafferty rearrangement", "tropylium ion", "GC/MS", "electrospray", "structure elucidation", "Mosher ester", "enantiomeric excess", "质谱", "结构解析", "分子离子峰"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "ch10-radicals.html",
          "title": "Radical Reactions",
          "covers": "Solomons chapter 10: homolysis and half arrows, bond dissociation energies, radical halogenation and its selectivity, allylic and benzylic bromination, anti-Markovnikov addition of HBr, polymers, oxygen and antioxidants. Honors: tin hydride chemistry, cyclizations and radical clocks.",
          "zh": "Solomons 第 10 章：均裂和半箭头，键解离能，自由基卤代及其选择性，烯丙位和苄位溴代，HBr 的反 Markovnikov 加成，聚合物，氧和抗氧化剂。荣誉：氢化锡化学、环化和自由基钟。",
          "topics": ["radicals", "homolysis", "bond dissociation energy", "chain reaction", "initiation", "propagation", "radical halogenation", "selectivity", "Hammond postulate", "NBS", "allylic bromination", "benzylic bromination", "anti-Markovnikov", "peroxides", "polymerization", "tributyltin hydride", "Barton–McCombie", "radical clock", "autoxidation", "antioxidants", "自由基", "链反应", "键解离能"],
          "updated": "2026-12-27",
          "notebook": true
        },
        {
          "file": "ch11-alcohols.html",
          "title": "Alcohols, Ethers and Epoxides",
          "covers": "Solomons chapter 11: alcohols as acids and as substrates, halides from HX, {PBr3} and {SOCl2}, tosylates and mesylates, {POCl3}, the Williamson synthesis, silyl ethers, ether cleavage, making and opening epoxides, crown ethers. Honors: Mitsunobu, Sharpless epoxidation, trans-diaxial opening, neighboring groups, pinacol rearrangement.",
          "zh": "Solomons 第 11 章：醇作为酸和底物，用 HX、{PBr3} 和 {SOCl2} 制备卤代物，对甲苯磺酸酯和甲磺酸酯，{POCl3}，Williamson 合成，硅醚，醚的断裂，环氧化物的制备和开环，冠醚。荣誉：Mitsunobu、Sharpless 环氧化、反式双直立开环、邻基参与、频哪醇重排。",
          "topics": ["alcohols", "ethers", "epoxides", "alkoxides", "PBr3", "SOCl2", "tosylate", "mesylate", "triflate", "POCl3", "Williamson ether synthesis", "silyl ethers", "protecting groups", "peracids", "Sharpless epoxidation", "epoxide opening", "anti dihydroxylation", "crown ethers", "Mitsunobu", "neighboring group participation", "pinacol rearrangement", "thiols", "醇", "醚", "环氧化物", "保护基"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "ch12-carbonyls.html",
          "title": "Alcohols from Carbonyl Compounds",
          "covers": "Solomons chapter 12: the carbonyl group, reduction with {NaBH4} and {LiAlH4}, oxidation of alcohols (Swern, chromic acid, PCC), organolithium and Grignard reagents, planning an alcohol synthesis, protecting groups. Honors: Felkin–Anh and chelation, enantioselective reduction, cuprates, cerium, Weinreb amides.",
          "zh": "Solomons 第 12 章：羰基，用 {NaBH4} 和 {LiAlH4} 还原，醇的氧化（Swern、铬酸、PCC），有机锂试剂和格氏试剂，规划醇的合成，保护基。荣誉：Felkin–Anh 和螯合、对映选择性还原、有机铜锂、铈、Weinreb 酰胺。",
          "topics": ["carbonyl group", "oxidation level", "NaBH4", "LiAlH4", "DIBAL", "Swern oxidation", "chromic acid", "PCC", "Dess–Martin", "Grignard reagents", "organolithium", "retrosynthesis", "disconnection", "Bürgi–Dunitz angle", "Felkin–Anh model", "chelation control", "CBS reduction", "organocuprates", "Weinreb amide", "羰基", "格氏试剂", "氧化还原", "逆合成分析"],
          "updated": "2026-12-27",
          "notebook": true
        },
        {
          "file": "ch13-conjugation.html",
          "title": "Conjugation and the Diels–Alder Reaction",
          "covers": "Solomons chapter 13: allyl radical and cation, resonance rules, dienes, molecular orbitals of butadiene, UV–Vis, 1,2- and 1,4-addition, kinetic and thermodynamic control, the Diels–Alder reaction. Honors: Hückel for chains, Woodward–Fieser rules, frontier orbitals, regiochemistry, hetero- and intramolecular Diels–Alder reactions.",
          "zh": "Solomons 第 13 章：烯丙基自由基和正离子，共振规则，二烯，丁二烯的分子轨道，紫外–可见光谱，1,2- 和 1,4-加成，动力学与热力学控制，Diels–Alder 反应。荣誉：链的 Hückel 方法、Woodward–Fieser 规则、前线轨道、区域化学、杂原子和分子内 Diels–Alder 反应。",
          "topics": ["conjugation", "allyl system", "resonance structures", "HOMO and LUMO", "butadiene molecular orbitals", "Hückel", "UV–Vis", "Beer–Lambert", "Woodward–Fieser", "1", "2- and 1", "4-addition", "kinetic control", "thermodynamic control", "Diels–Alder", "endo rule", "dienophile", "regiochemistry", "共轭", "分子轨道", "紫外可见光谱", "动力学控制", "狄尔斯–阿尔德反应"],
          "updated": "2026-12-28",
          "notebook": true
        },
        {
          "file": "pericyclic.html",
          "title": "Pericyclic Reactions",
          "covers": "Honors note for Solomons Special Topic D: electrocyclic reactions, cycloadditions, sigmatropic shifts (Cope, Claisen), ene reactions, the Woodward–Hoffmann rules from frontier orbitals, aromatic transition states and correlation diagrams, with vitamin D, ozonolysis and thymine dimers as examples.",
          "zh": "对应 Solomons 专题 D 的荣誉笔记：电环化反应、环加成、σ 迁移（Cope、Claisen）、ene 反应，由前线轨道得出的 Woodward–Hoffmann 规则，芳香过渡态和相关图，以维生素 D、臭氧化和胸腺嘧啶二聚体为例。",
          "topics": ["pericyclic reactions", "Woodward–Hoffmann rules", "conrotatory", "disrotatory", "electrocyclic", "Nazarov cyclization", "[2+2] cycloaddition", "1", "3-dipolar cycloaddition", "click chemistry", "sigmatropic rearrangement", "Cope", "Claisen", "ene reaction", "orbital symmetry", "vitamin D", "周环反应", "分子轨道对称守恒", "电环化", "σ迁移", "克莱森重排"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "ch14-aromaticity.html",
          "title": "Aromatic Compounds",
          "covers": "Solomons chapter 14: benzene, names, stability, molecular orbitals, Hückel's rule, annulenes, ring current and NMR, aromatic ions, fused rings, fullerenes, heterocycles, aromatic compounds in biochemistry and their spectra. Honors: Hückel energies of rings, antiaromaticity, Möbius and excited-state rules, Clar sextets, tautomers of heterocycles.",
          "zh": "Solomons 第 14 章：苯、命名、稳定性、分子轨道、Hückel 规则、轮烯、环电流和 NMR、芳香离子、稠环、富勒烯、杂环、生物化学中的芳香化合物及其谱图。荣誉：环的 Hückel 能量、反芳香性、Möbius 和激发态规则、Clar 六隅体、杂环的互变异构体。",
          "topics": ["aromaticity", "benzene", "Hückel's rule", "polygon-and-circle method", "Frost circle", "antiaromatic", "annulenes", "ring current", "cyclopentadienyl anion", "tropylium", "naphthalene", "azulene", "fullerene", "pyridine", "pyrrole", "imidazole", "Clar sextet", "芳香性", "休克尔规则", "反芳香性", "杂环", "环电流"],
          "updated": "2026-12-27",
          "notebook": true
        },
        {
          "file": "ch15-aromatics.html",
          "title": "Reactions of Aromatic Compounds",
          "covers": "Solomons chapter 15: electrophilic aromatic substitution (halogenation, nitration, sulfonation, Friedel–Crafts), directing and activating effects, side chains, synthesis planning, SNAr, benzyne, Birch reduction. Honors: isotope effect, partial rate factors, Hammett equation, naphthalene and heteroaromatic rings, directed lithiation.",
          "zh": "Solomons 第 15 章：亲电芳香取代（卤化、硝化、磺化、Friedel–Crafts），定位和活化效应，侧链，合成规划，SNAr，苯炔，Birch 还原。荣誉：同位素效应、分速度因数、Hammett 方程、萘和杂芳环、定向锂化。",
          "topics": ["electrophilic aromatic substitution", "arenium ion", "nitration", "sulfonation", "Friedel–Crafts", "Clemmensen", "Wolff–Kishner", "directing effects", "ortho-para directors", "meta directors", "blocking groups", "SNAr", "Meisenheimer", "benzyne", "Birch reduction", "Hammett equation", "naphthalene", "pyridine", "亲电芳香取代", "傅–克反应", "定位效应", "苯炔"],
          "updated": "2026-12-27",
          "notebook": true
        },
        {
          "file": "ch16-aldehydes.html",
          "title": "Aldehydes and Ketones",
          "covers": "Solomons chapter 16: making aldehydes and ketones, nucleophilic addition in base and in acid, hemiacetals and acetals, thioacetals, imines, oximes, hydrazones, enamines, cyanohydrins, Wittig and Horner–Wadsworth–Emmons reactions, oxidation of aldehydes, Baeyer–Villiger oxidation, spectra. Honors: hydrate equilibria, anomeric effect, dithianes and umpolung, Beckmann rearrangement, reductive amination, sulfur ylides, Cannizzaro reaction.",
          "zh": "Solomons 第 16 章：制备醛和酮，碱性和酸性条件下的亲核加成，半缩醛和缩醛，硫缩醛，亚胺、肟、腙、烯胺，氰醇，Wittig 和 Horner–Wadsworth–Emmons 反应，醛的氧化，Baeyer–Villiger 氧化，谱图。荣誉：水合平衡、端基异构效应、二噻烷和极性翻转、Beckmann 重排、还原胺化、硫叶立德、Cannizzaro 反应。",
          "topics": ["aldehydes", "ketones", "nucleophilic addition", "hydrate", "hemiacetal", "acetal", "protecting group", "thioacetal", "Raney nickel", "dithiane", "umpolung", "imine", "oxime", "hydrazone", "enamine", "iminium ion", "cyanohydrin", "Wittig reaction", "ylide", "Horner–Wadsworth–Emmons", "Baeyer–Villiger", "Tollens", "Beckmann rearrangement", "anomeric effect", "醛", "酮", "缩醛", "亚胺", "维蒂希反应", "极性翻转"],
          "updated": "2026-12-24",
          "notebook": true
        },
        {
          "file": "synthesis.html",
          "title": "Synthesis workshop",
          "covers": "How to plan a synthesis: counting carbons, retrosynthetic cuts, the disconnections of the course, protecting groups, the order of steps on a benzene ring, stereochemistry, and twelve worked problems with full answers.",
          "zh": "怎样规划合成：数碳、逆合成切断、这门课的切断方式、保护基、苯环上步骤的次序、立体化学，以及十二道带完整解答的题。",
          "topics": ["retrosynthesis", "synthesis planning", "disconnection", "synthon", "protecting groups", "order of steps", "multistep synthesis", "合成", "逆合成分析", "多步合成", "保护基"],
          "updated": "2026-12-24"
        },
        {
          "file": "reactions.html",
          "title": "All reactions, sorted by what you want",
          "covers": "Every reaction of chapters 9 to 16 in tables, sorted by what you want to make: alkanes and alkenes, alkyl halides, alcohols, ethers and epoxides, aldehydes and ketones, acids, amines, benzene rings, rings. With the reactions that change a group without changing the oxidation level, and the ones that protect it.",
          "zh": "第 9 到 16 章的每个反应，按你想制备的东西列成表：烷烃和烯烃、卤代烷、醇、醚和环氧化物、醛和酮、酸、胺、苯环、环。还有改变基团而不改变氧化级的反应，以及保护基团的反应。",
          "topics": ["reaction tables", "reagents", "functional group interconversion", "summary", "review", "protecting groups", "oxidation levels", "反应总表", "试剂", "官能团转化", "复习"],
          "updated": "2026-12-23"
        }
      ]
    }
  ]
};
