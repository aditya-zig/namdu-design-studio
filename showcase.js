const concepts = [
  { name: 'Saturday, Sorted.', path: 'design-1-saturday-sorted/', description: 'A market poster you can shop.' },
  { name: 'Market Atlas', path: 'design-2-market-atlas/', description: 'Find growers on an illustrated stall map.' },
  { name: 'The Field Notes', path: 'design-3-field-notes/', description: 'A botanical journal with growers on the byline.' },
  { name: 'Fresh Pick', path: 'design-4-fresh-pick/', description: 'Go straight from the produce list to pre-booking.' },
  { name: 'Seed Packets', path: 'design-5-seed-packets/', description: 'Browse growers in a seed-packet catalogue.' },
  { name: 'Poster Bands', path: 'design-6-poster-bands/', description: 'Explore stalls through bold bands of colour.' },
];

export function mountShowcase(app) {
  document.body.classList.add('studio-page');
  app.innerHTML = `
    <div class="studio">
      <header class="studio-head">
        <a class="studio-brand" data-preview href="?preview=all" aria-label="Namdu Design Studio, all designs">
          <img src="art/mark.svg" width="27" height="27" alt="">
          <span><strong>Namdu</strong><small>Design Studio</small></span>
        </a>
        <nav aria-label="Choose a design" class="studio-nav">
          <a class="studio-all" data-preview href="?preview=all">All six</a>
          ${concepts.map(({ name }, index) => `<a data-preview href="?preview=${index + 1}" aria-label="Design ${index + 1}, ${name}" title="${name}">${index + 1}</a>`).join('')}
        </nav>
        <a class="studio-open" target="_blank" rel="noopener">Open demo <span aria-hidden="true">↗</span></a>
      </header>
      <main id="content" class="studio-content" tabindex="-1"></main>
      <p class="sr-only studio-status" role="status"></p>
    </div>`;

  const content = app.querySelector('.studio-content');
  const open = app.querySelector('.studio-open');
  const status = app.querySelector('.studio-status');
  const controls = [...app.querySelectorAll('.studio-nav a')];

  function show() {
    const selection = new URLSearchParams(location.search).get('preview');
    const overview = selection === 'all';
    const index = /^[1-6]$/.test(selection) ? Number(selection) - 1 : 0;
    const concept = concepts[index];
    const active = overview ? controls[0] : controls[index + 1];
    controls.forEach(link => link.removeAttribute('aria-current'));
    active.setAttribute('aria-current', 'page');
    open.hidden = overview;
    open.href = concept.path;
    document.title = overview ? 'Namdu Design Studio' : `${concept.name} · Namdu Design Studio`;
    status.textContent = overview ? 'All six designs' : `Design ${index + 1} of six, ${concept.name}`;
    if (overview) {
      content.innerHTML = `<section class="studio-overview">
        <div class="studio-intro"><h1>Six ways to shop Namdu.</h1><p>Explore six interactive prototypes for the Saturday farmers’ market in RR Nagar, Bengaluru.</p></div>
        <div class="studio-grid">${concepts.map(({ name, path, description }, i) => `
          <a class="studio-card" data-preview href="?preview=${i + 1}">
            <img src="${path}preview.webp" width="720" height="520" alt="" loading="lazy">
            <div class="studio-card-copy"><span aria-hidden="true">${i + 1}</span><div><h2>${name}</h2><p>${description}</p></div><span aria-hidden="true">↗</span></div>
          </a>`).join('')}</div>
      </section>`;
    } else {
      content.innerHTML = `<iframe class="studio-frame" title="${concept.name} interactive demo" src="${concept.path}"></iframe>`;
    }
    content.scrollTop = 0;
  }

  app.addEventListener('click', event => {
    const link = event.target.closest('a[data-preview]');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.href === location.href) return;
    const focusContent = content.contains(link);
    history.pushState(null, '', link.href);
    show();
    if (focusContent) content.focus();
  });
  window.addEventListener('popstate', show);
  show();
}
