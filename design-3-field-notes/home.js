export default function journal({ icon, archivePhoto, peopleSection, art }) {
  return {
    aside: `<aside class="booking-rail journal-rail" aria-labelledby="journal-title">
      <h2 id="journal-title">The Field Notes</h2>
      <p>Know your farmer. Read about the people who started Namdu.</p>
      <div class="journal-art">${archivePhoto()}<img class="journal-specimen" src="${art}" alt="" width="600" height="580"></div>
      <a class="editorial-link" href="#people">Meet the people ${icon('arrow', 17)}</a>
    </aside>`,
    after: peopleSection() + `<section class="journal-colophon"><h2>Namdu means “ours.”</h2><p>KRRS and the Amrita Bhoomi agroecology school formed the farmer-run cooperative in 2020.</p></section>`,
  };
}
