/* A page of the notebook: the short form of a note, to be copied by hand. Each section is one sheet, with a question in the margin beside
   its notes and one line at the bottom that sums it up. build.js makes the sheets, note.js loads this file, notebook.css lays them out. */
window.noteBook = ({ main, book, icon }) => {
  const { el, aria, button } = window.reader;
  for (const section of main.querySelectorAll(':scope > section')) { // from every sheet to the same section of the course note
    section.querySelector('.sechead').append(el('a', { className: 'full', href: `${book}#${section.id}` }, icon('read'), say('Full explanation')));
  }
  // "Recall" lays empty lines over the notes, as high as what they hide. A click takes them away, and the small button brings them back.
  for (const notes of main.querySelectorAll('.lines, .sum')) {
    const veil = button(icon('recall'), () => {
      const seen = notes.classList.toggle('seen');
      aria(veil, { label: veil.title = seen ? say('Cover the notes') : say('Show the notes') });
    }, 'veil');
    aria(veil, { label: say('Show the notes') });
    notes.append(veil);
  }
  new MutationObserver(() => main.querySelectorAll('.seen > .veil').forEach((veil) => veil.click())).observe(main, { attributeFilter: ['data-view'] }); // every round begins with all of them covered
};
