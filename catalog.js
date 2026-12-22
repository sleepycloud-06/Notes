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
  "courses": []
};
