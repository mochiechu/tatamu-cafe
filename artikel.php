<?php require_once __DIR__ . '/includes/paths.php'; ?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#edefdf">
  <meta name="description" content="Baca artikel Tatamu Cafe &amp; Gelato Purworejo.">
  <title>Artikel — Tatamu Cafe &amp; Gelato</title>
  <link rel="icon" type="image/png" href="<?= tatamu_url('assets/favicon.png') ?>">
  <link rel="stylesheet" href="<?= tatamu_url('css/site.css') ?>?v=<?= (int)filemtime(__DIR__ . '/css/site.css') ?>">
</head>
<body>
  <svg class="sprite" aria-hidden="true" focusable="false">
    <symbol id="i-chat" viewBox="0 0 24 24"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></symbol>
    <symbol id="i-instagram" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></symbol>
  </svg>
  <a class="skip" href="#isi">Lewati ke isi</a>
  <div class="page">
    <header class="subhead">
      <nav class="nav" aria-label="Navigasi utama">
        <a class="nav-logo" href="<?= tatamu_url('index.php') ?>" aria-label="TATAMU, ke beranda"><img src="<?= tatamu_url('assets/logo-tatamu-horizontal-espresso.webp') ?>" alt="TATAMU" width="170" height="46"></a>
        <ul class="nav-pill">
          <li><a href="<?= tatamu_url('index.php') ?>">Beranda</a></li>
          <li><a href="<?= tatamu_url('menu.php') ?>">Menu</a></li>
          <li><a href="<?= tatamu_url('blog.php') ?>" aria-current="page">Blog</a></li>
          <li><a href="<?= tatamu_url('index.php#kunjungi') ?>">Lokasi</a></li>
        </ul>
        <div class="nav-actions">
          <a class="cta cta-sm cta-dark" href="#" data-wa><span>Chat WhatsApp</span><span class="cta-dot"><svg class="ico"><use href="#i-chat"/></svg></span></a>
        </div>
        <button class="nav-toggle" type="button" aria-label="Buka navigasi" aria-expanded="false" aria-controls="nav-sheet"><i></i><i></i></button>
        <div class="nav-sheet" id="nav-sheet">
          <a href="<?= tatamu_url('index.php') ?>">Beranda</a>
          <a href="<?= tatamu_url('menu.php') ?>">Menu</a>
          <a href="<?= tatamu_url('blog.php') ?>" aria-current="page">Blog</a>
          <a href="<?= tatamu_url('index.php#kunjungi') ?>">Lokasi</a>
          <a href="#" data-wa class="sheet-cta">Chat WhatsApp</a>
        </div>
      </nav>
    </header>

    <main id="isi" class="article-page">
      <section class="block inset page-title">
        <a class="article-back" href="<?= tatamu_url('blog.php') ?>">← Kembali ke semua artikel</a>
        <div id="article-content" aria-live="polite">
          <p class="lead">Memuat artikel…</p>
        </div>
      </section>
      <?php require __DIR__ . '/includes/blog-fallback-articles.php'; ?>
    </main>

    <footer class="footer">
      <div class="footer-brand">
        <a href="<?= tatamu_url('index.php') ?>" aria-label="TATAMU, ke beranda"><img src="<?= tatamu_url('assets/logo-tatamu-horizontal-espresso.webp') ?>" alt="TATAMU" width="170" height="46"></a>
        <p>Tatamu Cafe &amp; Gelato. Hangout space di Purworejo. Buka setiap hari 10.00–23.00.</p>
        <p class="footer-address">Jl. Kemuning, Kepatihan, Kec. Purworejo, Kab. Purworejo, Jawa Tengah 54151</p>
      </div>
      <div class="footer-cols">
        <div><h4>Jelajahi</h4><ul><li><a href="<?= tatamu_url('index.php') ?>">Beranda</a></li><li><a href="<?= tatamu_url('menu.php') ?>">Menu</a></li><li><a href="<?= tatamu_url('blog.php') ?>">Blog</a></li></ul></div>
        <div><h4>Ikuti</h4><a class="icon-btn soft" href="https://www.instagram.com/tatamu.cafe/" target="_blank" rel="noopener" aria-label="Instagram TATAMU"><svg class="ico"><use href="#i-instagram"/></svg></a></div>
      </div>
    </footer>
    <p class="copyright">© 2026 TATAMU Cafe &amp; Gelato, Purworejo.</p>
  </div>
  <script src="<?= tatamu_url('api/supabase-config.php') ?>"></script>
  <script src="<?= tatamu_url('js/site/tatamu-data.js') ?>"></script>
  <script src="<?= tatamu_url('js/site/script.js') ?>"></script>
  <script src="<?= tatamu_url('js/site/article.js') ?>?v=<?= (int)filemtime(__DIR__ . '/js/site/article.js') ?>"></script>
</body>
</html>
