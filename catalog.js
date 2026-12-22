/* The courses and notes the homepage shows. Keep everything after the "=" valid JSON (double quotes,
   no comments, no trailing commas). A course looks like this:

   {
     "id": "chem-220",                  folder name under courses/: lowercase, digits, hyphens
     "name": "Organic Chemistry I",
     "code": "Chem 220",                or "" if there is none
     "term": "Fall 2026",               or "" if not known
     "seal": "化",                      one character for the course's stamp; each course has its own (see AGENTS.md)
     "notes": [
       {
         "file": "final-review.html",   inside courses/<id>/
         "title": "Final Review",       same as the note's <h1>
         "covers": "Chapters 1–8: structure, stereochemistry, substitution, elimination, additions.",
         "topics": ["SN1", "SN2", "E1", "E2"],
         "updated": "2026-12-22"        YYYY-MM-DD
       }
     ]
   }
*/
window.CATALOG = {
  "courses": [
    {
      "id": "phys-142",
      "name": "Honors Electricity and Magnetism",
      "code": "Phys 142",
      "term": "Self-study, winter break 2026",
      "seal": "物",
      "notes": [
        {
          "file": "unit1-charges-and-fields.html",
          "title": "Unit 1: Charges, Fields and Gauss's Law",
          "covers": "Purcell chapter 1: Coulomb's law, the energy of charges, the electric field, dipoles, rods, rings and disks, flux, Gauss's law, and the energy in the field.",
          "topics": ["Coulomb's law", "superposition", "electric field", "field lines", "dipole", "flux", "Gauss's law", "field energy", "库仑定律", "电场", "高斯定律"],
          "updated": "2026-12-22"
        },
        {
          "file": "unit2-potential-and-curl.html",
          "title": "Unit 2: Potential, Divergence and Curl",
          "covers": "Purcell chapter 2: line integrals, the potential, the gradient, the potential and energy of charged bodies, the dipole, divergence, Gauss's theorem, Poisson's and Laplace's equations, curl and Stokes' theorem.",
          "topics": ["potential", "equipotentials", "gradient", "divergence", "curl", "Gauss's theorem", "Stokes' theorem", "Poisson's equation", "Laplace's equation", "Earnshaw's theorem", "电势", "梯度", "散度", "旋度"],
          "updated": "2026-12-22"
        },
        {
          "file": "unit3-conductors-and-capacitors.html",
          "title": "Unit 3: Conductors and Capacitors",
          "covers": "Purcell chapter 3: conductors at rest, cavities, shielding, grounding, the uniqueness theorem, image charges, capacitance, series and parallel, and the energy and forces in capacitors.",
          "topics": ["conductors", "surface charge", "shielding", "grounding", "uniqueness theorem", "image charges", "capacitance", "capacitors in series", "capacitors in parallel", "stored energy", "导体", "镜像电荷", "电容"],
          "updated": "2026-12-22"
        },
        {
          "file": "unit4-dielectrics.html",
          "title": "Unit 4: Dielectrics and Polarization",
          "covers": "Purcell 10.1–10.11: the dielectric constant, dipoles in a field, induced and permanent dipoles, polarization, bound charge, the displacement D, boundaries, polarized spheres, and energy and forces with dielectrics.",
          "topics": ["dielectric constant", "dipole in a field", "polarizability", "polar molecules", "polarization", "bound charge", "displacement D", "dielectric sphere", "electric susceptibility", "电介质", "极化", "束缚电荷"],
          "updated": "2026-12-22"
        }
      ]
    }
  ]
};
