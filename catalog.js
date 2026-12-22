/* The list the homepage shows. Keep everything after the "=" valid JSON (double quotes, no comments,
   no trailing commas). A course looks like this:

   {
     "id": "orgo-1",                    folder name under courses/: lowercase, digits, hyphens
     "name": "Organic Chemistry I",
     "term": "Fall 2026",               or "" if not known
     "color": "blue",                   blue, violet, teal, rust or slate; pick one other courses don't use yet
     "notes": [
       {
         "file": "final-review.html",   inside courses/<id>/
         "title": "Final review",
         "covers": "Chapters 1–10: bonding, stereochemistry, substitution, elimination, alkenes.",
         "topics": ["SN1", "SN2", "E1", "E2"],
         "updated": "2026-12-21"        YYYY-MM-DD
       }
     ]
   }
*/
window.CATALOG = {
  "courses": []
};
