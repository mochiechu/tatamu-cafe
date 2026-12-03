// Public articles are managed from the admin panel.
(function () {
  const box = document.querySelector('#daftar .cards');
  const teaser = document.querySelector('#blog .teaser');
  if (!box && !teaser) return;
  const categoryFilter = document.getElementById('blog-category-filter');
  const filterStatus = document.getElementById('blog-filter-status');
  const emptyMessage = document.getElementById('blog-empty');
  const teaserEmpty = document.getElementById('blog-teaser-empty');
  const PH = ['ph-pistachio', 'ph-berry', 'ph-latte'];
  const esc = window.tatamuEsc;

  function categoryOf(card) {
    return (card.dataset.category || card.querySelector('.tag')?.textContent || '').trim();
  }

  function applyCategoryFilter() {
    if (!categoryFilter || !box) return;
    const cards = [...box.querySelectorAll('[data-post]')];
    const selected = categoryFilter.value.toLocaleLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const matches = !selected || categoryOf(card).toLocaleLowerCase() === selected;
      card.hidden = !matches;
      if (matches) visible++;
    });
    if (filterStatus) filterStatus.textContent = visible + ' artikel';
    if (emptyMessage) {
      emptyMessage.hidden = visible > 0;
      if (!visible) emptyMessage.textContent = cards.length
        ? 'Tidak ada artikel dalam kategori ini.'
        : 'Belum ada artikel yang diterbitkan.';
    }
  }

  function updateCategories() {
    if (!categoryFilter || !box) return;
    const selected = categoryFilter.value;
    const categories = [...new Set([...box.querySelectorAll('[data-post]')]
      .map(categoryOf).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'id'));
    categoryFilter.innerHTML = '<option value="">Semua kategori</option>' +
      categories.map(category => `<option value="${esc(category)}">${esc(category)}</option>`).join('');
    categoryFilter.value = categories.includes(selected) ? selected : '';
    applyCategoryFilter();
  }

  if (categoryFilter) categoryFilter.addEventListener('change', applyCategoryFilter);
  updateCategories();
  if (!window.tatamuFetch) return;

  tatamuFetch('posts?select=*&terbit=eq.true&order=created_at.desc').then(rows => {
    if (box) box.innerHTML = rows.map((p, i) => `
      <a class="card post-card" href="artikel.php?slug=${encodeURIComponent(p.slug)}" data-post="post-${esc(p.slug)}" data-category="${esc(p.kategori || '')}">
        <div class="card-photo ${PH[i % 3]}">
          ${p.foto ? `<img class="photo" data-photo loading="lazy" alt="${esc(p.judul)}" src="${esc(p.foto)}" onerror="this.classList.add('is-broken')">` : ''}
          ${p.kategori ? `<span class="tag">${esc(p.kategori)}</span>` : ''}
        </div>
        <div class="card-body">
          <h3>${esc(p.judul)}</h3>
          ${p.ringkasan ? `<p>${esc(p.ringkasan)}</p>` : ''}
          <div class="card-foot"><span>${p.menit_baca ? esc(p.menit_baca) + ' menit baca' : 'Artikel'}</span><span class="read">Baca artikel</span></div>
        </div>
      </a>`).join('');

    if (teaser) teaser.innerHTML = rows.slice(0, 3).map((post, index) => `
      <a class="teaser-item" href="artikel.php?slug=${encodeURIComponent(post.slug)}">
        <span class="teaser-thumb ${PH[index % PH.length]}">
          ${post.foto ? `<img class="photo" loading="lazy" alt="" src="${esc(post.foto)}">` : ''}
        </span>
        <span class="teaser-text"><small>${esc(post.kategori || 'Blog')}</small><b>${esc(post.judul)}</b></span>
        <svg class="ico"><use href="#i-arrow"/></svg>
      </a>`).join('');
    if (teaserEmpty) teaserEmpty.hidden = rows.length > 0;
    updateCategories();
  }).catch(() => {
    if (filterStatus) filterStatus.textContent = 'Artikel belum dapat dimuat. Silakan coba lagi nanti.';
    if (emptyMessage) {
      emptyMessage.hidden = false;
      emptyMessage.textContent = 'Artikel belum dapat dimuat. Silakan coba lagi nanti.';
    }
    if (teaserEmpty) teaserEmpty.textContent = 'Artikel belum dapat dimuat. Silakan coba lagi nanti.';
  });
})();
