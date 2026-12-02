// Blog dari database: kalau admin sudah menerbitkan artikel, daftar di /blog.php diganti
// dengan artikel dari Supabase. Kalau belum ada / belum disetel, artikel bawaan di /blog.php tetap tampil.
(function () {
  const box = document.querySelector('#daftar .cards');
  if (!box || !window.tatamuFetch) return;
  const PH = ['ph-pistachio', 'ph-berry', 'ph-latte'];
  const esc = window.tatamuEsc;

  tatamuFetch('posts?select=*&terbit=eq.true&order=created_at.desc').then(rows => {
    if (!rows || !rows.length) return;
    const wrap = box.parentNode;
    wrap.querySelectorAll(':scope > template').forEach(t => t.remove());

    box.innerHTML = rows.map((p, i) => `
      <button class="card post-card" type="button" data-post="post-${esc(p.slug)}">
        <div class="card-photo ${PH[i % 3]}">
          ${p.foto ? `<img class="photo" data-photo loading="lazy" alt="${esc(p.judul)}" src="${esc(p.foto)}" onerror="this.classList.add('is-broken')">` : ''}
          ${p.kategori ? `<span class="tag">${esc(p.kategori)}</span>` : ''}
        </div>
        <div class="card-body">
          <h3>${esc(p.judul)}</h3>
          ${p.ringkasan ? `<p>${esc(p.ringkasan)}</p>` : ''}
          <div class="card-foot"><span>${p.menit_baca ? esc(p.menit_baca) + ' menit baca' : 'Artikel'}</span><span class="read">Baca artikel</span></div>
        </div>
      </button>`).join('');

    rows.forEach(p => {
      const t = document.createElement('template');
      t.id = 'post-' + p.slug;
      t.innerHTML = window.tatamuRenderPost(p);
      wrap.appendChild(t);
    });

    if (location.hash.startsWith('#post-') && window.tatamuOpenPost) window.tatamuOpenPost(location.hash.slice(1), false);
  });
})();
