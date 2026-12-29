{
  const arrow = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5"/></svg>';
  const github = p => 'https://github.com/SaMoutsa/' + p.repo;
  const label = p => p.url ? p.url.replace(/^https:\/\/|\/$/g, '') : 'GitHub';

  document.getElementById('grid').innerHTML = projects.map(p => {
    const link = p.url || github(p);
    return `<article>
      <div class="bar"><i></i><i></i><i></i><a href="${link}" target="_blank" rel="noopener">${label(p)}${arrow}</a></div>
      <a class="screen" href="${link}" target="_blank" rel="noopener" aria-label="${p.name}: άνοιγμα σε νέα καρτέλα">
        <img class="desk" src="images/${p.image}.webp" width="1200" height="750" loading="lazy" alt="Αρχική σελίδα ${p.name}">
      </a>
      <div class="info">
        <h3>${p.name}</h3>
        <p class="type">${p.type}</p>
        <p class="text">${p.text}</p>
        <ul class="tags">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>
        <p class="links">
          ${p.url ? `<a class="btn" href="${p.url}" target="_blank" rel="noopener">Δείτε το site${arrow}</a>` : ''}
          ${p.repo ? `<a class="btn line" href="${github(p)}" target="_blank" rel="noopener">Κώδικας${arrow}</a>` : ''}
        </p>
      </div>
    </article>`;
  }).join('');

  // Εναλλαγή προβολής: κάρτες ή λίστα
  const buttons = document.querySelectorAll('.view button');
  for (const b of buttons) b.addEventListener('click', () => {
    document.getElementById('grid').classList.toggle('list', b.id === 'view-list');
    for (const o of buttons) o.setAttribute('aria-pressed', o === b);
  });

  const copy = document.getElementById('copy');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('sara.moutsa01@gmail.com'); copy.textContent = 'Αντιγράφηκε'; }
    catch { copy.textContent = 'Δεν αντιγράφηκε'; }
    setTimeout(() => copy.textContent = 'Αντιγραφή email', 2000);
  });
}
