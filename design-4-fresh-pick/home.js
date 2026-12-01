export default function fresh({ icon, archivePhoto, mysuruPhoto, peopleSection }) {
  return {
    aside: `<aside class="booking-rail fresh-pickup" id="pickup" aria-labelledby="pickup-title">
      <h2 id="pickup-title">Pickup at the market</h2>
      <p>Choose produce by portion now. On Saturday, collect from the stalls you booked with. No delivery or online payment.</p>
      ${mysuruPhoto({ className: 'fresh-cover archive-photo' })}
      <a class="editorial-link" href="#people">Meet the people behind Namdu ${icon('arrow', 17)}</a>
    </aside>`,
    after: `${peopleSection()}<section class="fresh-archive" aria-labelledby="fresh-archive-title">
      <div><h2 id="fresh-archive-title">Namdu means “ours”</h2><p>KRRS and the Amrita Bhoomi agroecology school started Namdu as a farmer-run cooperative in 2020.</p></div>
      ${archivePhoto()}
    </section>`,
  };
}
