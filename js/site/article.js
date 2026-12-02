(async function () {
  const content = document.getElementById('article-content');
  if (!content) return;

  const slug = new URLSearchParams(location.search).get('slug') || '';
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    showNotFound();
    return;
  }

  if (window.tatamuFetch) {
    const rows = await tatamuFetch('posts?select=*&slug=eq.' + encodeURIComponent(slug) + '&terbit=eq.true&limit=1');
    if (rows && rows.length) {
      renderPost(rows[0]);
      return;
    }
  }

  const fallback = document.getElementById('post-' + slug);
  const article = fallback && fallback.content.querySelector('article');
  if (article) {
    content.replaceChildren(article.cloneNode(true));
    updateMetadata(article.querySelector('h2')?.textContent || '');
    return;
  }
  showNotFound();

  function renderPost(post) {
    content.innerHTML = window.tatamuRenderPost(post);
    if (post.foto) {
      try {
        const imageUrl = new URL(post.foto, location.href);
        if (imageUrl.protocol === 'https:' || imageUrl.protocol === 'http:') {
          const image = document.createElement('img');
          image.className = 'article-cover';
          image.src = imageUrl.href;
          image.alt = post.judul || 'Foto artikel';
          image.loading = 'eager';
          image.addEventListener('error', () => image.remove(), { once: true });
          content.prepend(image);
        }
      } catch (error) {
        console.error('Foto artikel memiliki URL yang tidak valid.', error);
      }
    }
    updateMetadata(post.judul || '');
  }

  function updateMetadata(title) {
    if (title) document.title = title + ' — Tatamu Cafe & Gelato';
    const description = content.querySelector('.lead')?.textContent.trim();
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }

  function showNotFound() {
    content.innerHTML = '<h1>Artikel tidak ditemukan</h1><p class="lead">Artikel ini tidak tersedia atau belum diterbitkan.</p><a class="cta cta-dark" href="blog.php">Kembali ke blog</a>';
    document.title = 'Artikel tidak ditemukan — Tatamu Cafe & Gelato';
  }
})();
