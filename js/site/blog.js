// Blog dari database: artikel terbit menggantikan daftar bawaan. Daftar bawaan hanya
// dipakai sebelum admin mulai mengelola artikel.
(function () {
  const box = document.querySelector('#daftar .cards');
  if (!box) return;
  const categoryFilter = document.getElementById('blog-category-filter');
  const filterStatus = document.getElementById('blog-filter-status');
  const emptyMessage = document.getElementById('blog-empty');
  const PH = ['ph-pistachio', 'ph-berry', 'ph-latte'];
  const esc = window.tatamuEsc;

  function categoryOf(card) {
    return (card.dataset.category || card.querySelector('.tag')?.textContent || '').trim();
  }

  function applyCategoryFilter() {
    if (!categoryFilter) return;
    const cards = [...box.querySelectorAll('[data-post]')];
    const selected = categoryFilter.value.toLocaleLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const matches = !selected || categoryOf(card).toLocaleLowerCase() === selected;
      card.hidden = !matches;
      if (matches) visible++;
    });
    if (filterStatus) filterStatus.textContent = visible + ' artikel';
    if (emptyMessage) emptyMessage.hidden = visible > 0;
  }

  function updateCategories() {
    if (!categoryFilter) return;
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
    if (!rows) return;
    if (!rows.length) {
      return tatamuFetch('settings?select=key,value&key=eq.blog_managed').then(settings => {
        if (!settings || settings[0]?.value !== 'true') return;
        box.innerHTML = '';
        box.parentNode.querySelectorAll(':scope > template').forEach(template => template.remove());
        updateCategories();
      });
    }
    const wrap = box.parentNode;
    wrap.querySelectorAll(':scope > template').forEach(t => t.remove());

    box.innerHTML = rows.map((p, i) => `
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

    rows.forEach(p => {
      const t = document.createElement('template');
      t.id = 'post-' + p.slug;
      t.innerHTML = window.tatamuRenderPost(p);
      wrap.appendChild(t);
    });
    updateCategories();

  });
})();
