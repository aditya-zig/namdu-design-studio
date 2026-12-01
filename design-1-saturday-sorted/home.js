export default function poster({ date, archiveStory, peopleSection, art }) {
  return {
    aside: `<aside class="booking-rail poster-rail" aria-labelledby="poster-title">
      <h2 id="poster-title">Saturday,<br>sorted.</h2>
      <div class="poster-image"><img src="${art}" alt="Brinjal, tomatoes, chillies and greens in layered market-poster inks" width="640" height="540"><div class="market-stamp" aria-hidden="true"><span>${date.month.toUpperCase()}</span><b>${date.day}</b><span>SAT PICKUP</span></div></div>
      <p>Bring a bag. Collect from the stalls you booked with at the RR Nagar market.</p>
    </aside>`,
    after: peopleSection() + archiveStory(),
  };
}
