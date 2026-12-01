export default function atlas({ stalls, stallJump, icon, mysuruPhoto, peopleSection, art }) {
  return {
    aside: `<aside class="booking-rail atlas-rail" id="market-map" aria-labelledby="map-title">
      <figure class="atlas-map"><div class="map-head"><h2 id="map-title">Market Atlas</h2><span>RR Nagar</span></div><div class="map-body"><img src="${art}" alt="" width="660" height="530">${stalls.map(s => `<a class="map-pin ${s.color}" href="${stallJump(s)}" aria-label="Stall ${s.no}: ${s.name}"><span>${s.no}</span><span>${s.id === 'namdu' ? 'Namdu' : s.id === 'lakshmi-greens' ? 'Lakshmi' : 'Ravi'}</span></a>`).join('')}</div><figcaption><span>${icon('pin',16)} Select a stall</span><span>Illustrated · not to scale</span></figcaption></figure>
      <nav aria-label="Jump to a stall" class="atlas-list">${stalls.map(s => `<a href="${stallJump(s)}" class="${s.color}"><span>${s.no}</span><div><strong>${s.name}</strong><small>${s.crop}</small></div>${icon('arrow')}</a>`).join('')}</nav>
    </aside>`,
    after: `<section class="archive-story atlas-archive">${mysuruPhoto()}<div><h2>From the market floor</h2><p>In 2022, Namdu’s growers in Mysuru sold straight to shoppers. The map above is a separate RR Nagar demo, not a map of the market in the photo.</p><a class="editorial-link" href="#people">Meet the people behind Namdu ${icon('arrow', 16)}</a></div></section>${peopleSection()}`,
  };
}
