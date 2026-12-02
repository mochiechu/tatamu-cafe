<?php require_once __DIR__ . '/includes/paths.php'; ?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#edefdf">
  <meta name="description" content="Tatamu Cafe &amp; Gelato, Purworejo. Hangout space dengan gelato homemade, kopi, makanan, dan ruang kerja indoor ber-AC maupun outdoor. Buka setiap hari 10.00–23.00.">
  <title>Tatamu Cafe &amp; Gelato — Hangout Space di Purworejo</title>
  <link rel="icon" type="image/png" href="<?= tatamu_url('assets/favicon.png') ?>">
  <link rel="stylesheet" href="<?= tatamu_url('css/site.css') ?>">
</head>
<body>

  <!-- Ikon (sprite). Dipakai lewat <svg class="ico"><use href="#i-nama"/></svg> -->
  <svg class="sprite" aria-hidden="true" focusable="false">
    <symbol id="i-coffee" viewBox="0 0 24 24"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/></symbol>
    <symbol id="i-gelato" viewBox="0 0 24 24"><path d="m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11"/><path d="M17 7A5 5 0 0 0 7 7"/><path d="M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4"/></symbol>
    <symbol id="i-laptop" viewBox="0 0 24 24"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></symbol>
    <symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></symbol>
    <symbol id="i-calendar" viewBox="0 0 24 24"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></symbol>
    <symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="10"/></symbol>
    <symbol id="i-chat" viewBox="0 0 24 24"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></symbol>
    <symbol id="i-instagram" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>
    <symbol id="i-utensils" viewBox="0 0 24 24"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></symbol>
  </svg>

  <a class="skip" href="#cerita">Lewati ke isi</a>

  <div class="page">

    <!-- ============ HERO ============ -->
    <!-- Foto di halaman ini masih foto contoh. Ganti dengan foto Tatamu sendiri (lihat README). -->
    <header class="hero" id="home">
      <img class="photo hero-bg" data-photo fetchpriority="high" alt=""
           src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/cc54d896-37cc-467a-b91c-8aaee392ee33_3840w.webp">
      <div class="hero-shade"></div>

      <nav class="nav" aria-label="Navigasi utama">
        <a class="nav-logo" href="#home" aria-label="TATAMU, ke atas">
          <img src="<?= tatamu_url('assets/logo-tatamu-horizontal.webp') ?>" alt="TATAMU cafe gelato workspace" width="170" height="46">
        </a>

        <ul class="nav-pill glass">
          <li><a href="#cerita">Tentang</a></li>
          <li><a href="<?= tatamu_url('menu.php') ?>">Menu</a></li>
          <li><a href="<?= tatamu_url('blog.php') ?>">Blog</a></li>
          <li><a href="#kunjungi">Lokasi</a></li>
        </ul>

        <div class="nav-actions">
          <a class="icon-btn glass" href="#kunjungi" aria-label="Lokasi kami"><svg class="ico"><use href="#i-pin"/></svg></a>
          <a class="cta cta-sm" href="#" data-wa>
            <span>Chat WhatsApp</span>
            <span class="cta-dot"><svg class="ico"><use href="#i-chat"/></svg></span>
          </a>
        </div>

        <button class="nav-toggle glass" type="button" aria-label="Buka navigasi" aria-expanded="false" aria-controls="nav-sheet"><i></i><i></i></button>
        <div class="nav-sheet" id="nav-sheet">
          <a href="#cerita">Tentang</a>
          <a href="<?= tatamu_url('menu.php') ?>">Menu</a>
          <a href="<?= tatamu_url('blog.php') ?>">Blog</a>
          <a href="#kunjungi">Lokasi</a>
          <a href="#" data-wa class="sheet-cta">Chat WhatsApp</a>
        </div>
      </nav>

      <div class="hero-body">
        <span class="badge glass">cafe . gelato . workspace</span>
        <h1>Mampir sebentar,<br>betah <span class="nw">lama-lama.</span></h1>
        <p>Tatamu Cafe &amp; Gelato di Purworejo: gelato homemade, kopi, makanan, dan ruang kerja dalam satu atap. Pilih duduk di indoor ber-AC atau outdoor.</p>
        <a class="cta cta-lg" href="<?= tatamu_url('menu.php') ?>">
          <span>Lihat Menu</span>
          <span class="cta-dot"><svg class="ico"><use href="#i-down"/></svg></span>
        </a>
      </div>
    </header>

    <!-- ============ TENTANG ============ -->
    <section class="block inset" id="cerita">
      <div class="about">
        <div>
          <span class="kicker">Cerita kami</span>
          <h2>Tempat yang enak untuk duduk lama</h2>
          <p class="lead">Tatamu dibuka di Purworejo sejak 7 Januari 2024 sebagai hangout space: ada gelato, kopi, makanan, dan meja yang nyaman untuk bekerja atau ngobrol.</p>
          <p>Datang sendiri, bareng teman, atau bawa laptop. Lokasinya dekat alun-alun dan kampus, jadi gampang dijangkau. Kami menyebut para pengunjung setia sebagai Tamunian. Yuk jadi salah satunya.</p>

          <div class="stats">
            <div class="stat"><b>3 in 1</b><span>Cafe, gelato, workspace</span></div>
            <div class="stat"><b>10.00–23.00</b><span>Buka setiap hari</span></div>
          </div>
        </div>

        <div class="about-photo ph-latte">
          <img class="photo" data-photo loading="lazy" alt="Kopi yang sedang dituang"
               src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/6586e163-951e-453e-abaa-5e04803575da_1600w.webp">
          <div class="chip">
            <span class="chip-dot"><svg class="ico"><use href="#i-coffee"/></svg></span>
            <div>
              <small>Pilihan hari ini</small>
              <p>Coffee latte + satu scoop gelato</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ MENU ============ -->
    <section class="block inset" id="menu">
      <div class="section-head">
        <div>
          <h2>Menu Pilihan</h2>
          <p>Minuman, gelato, dan makanan yang sering dipesan pengunjung. Kisaran Rp25–50 ribu per orang.</p>
        </div>
        <a class="text-link" href="<?= tatamu_url('menu.php') ?>">Lihat menu lengkap</a>
      </div>

      <!-- Menu diambil dari ulasan pengunjung. Cocokkan dengan daftar menu terbaru Tatamu. -->
      <div class="cards">
        <article class="card">
          <div class="card-photo ph-latte">
            <img class="photo" data-photo loading="lazy" alt="Minuman"
                 src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1400&auto=format&fit=crop">
            <span class="tag">Favorit</span>
          </div>
          <div class="card-body">
            <h3>Minuman</h3>
            <p>Kopi dan minuman segar untuk menemani obrolan atau pekerjaanmu.</p>
            <div class="card-foot"><span>Coffee latte, frappe tiramisu, lycheeberry, sunrise margarita</span><svg class="ico"><use href="#i-coffee"/></svg></div>
          </div>
        </article>

        <article class="card">
          <div class="card-photo ph-berry">
            <img class="photo" data-photo loading="lazy" alt="Gelato"
                 src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5fe49f96-1c36-4800-8d69-bcddec308154_1600w.webp">
          </div>
          <div class="card-body">
            <h3>Gelato</h3>
            <p>Gelato homemade yang jadi andalan Tatamu. Manis, dingin, dan pas untuk jeda.</p>
            <div class="card-foot"><span>Chocolate matcha dan rasa lainnya</span><svg class="ico"><use href="#i-gelato"/></svg></div>
          </div>
        </article>

        <article class="card">
          <div class="card-photo ph-pistachio">
            <img class="photo" data-photo loading="lazy" alt="Makanan"
                 src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/ce305672-6da8-4c81-80b5-c3853afd35d1_800w.jpg">
          </div>
          <div class="card-body">
            <h3>Makanan</h3>
            <p>Dari camilan manis sampai makanan berat, cukup untuk makan bareng teman atau keluarga.</p>
            <div class="card-foot"><span>Waffle, spaghetti bolognese, nasi goreng tatamu, dimsum siomay</span><svg class="ico"><use href="#i-coffee"/></svg></div>
          </div>
        </article>
      </div>
    </section>

    <!-- ============ KENAPA MAMPIR ============ -->
    <section class="block why">
      <img class="photo why-bg" data-photo loading="lazy" alt=""
           src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/bbd5f95a-c6f8-4fdc-b784-5bc8291b4621_3840w.jpg">

      <div class="why-head">
        <h2>Kenapa Mampir</h2>
        <p>Bukan cuma tempat ngopi. Tatamu dibuat sebagai tempat yang enak untuk ditinggali berlama-lama.</p>
      </div>

      <div class="why-grid">
        <div class="glass-card">
          <span class="icon-round"><svg class="ico"><use href="#i-coffee"/></svg></span>
          <h3>Indoor ber-AC atau outdoor</h3>
          <p>Pilih ruang sejuk yang tenang, atau area terbuka yang lebih santai.</p>
        </div>
        <div class="glass-card">
          <span class="icon-round"><svg class="ico"><use href="#i-gelato"/></svg></span>
          <h3>Gelato homemade</h3>
          <p>Dibuat sendiri dan jadi salah satu alasan utama orang datang kembali.</p>
        </div>
        <div class="glass-card">
          <span class="icon-round"><svg class="ico"><use href="#i-laptop"/></svg></span>
          <h3>Cocok untuk work from cafe</h3>
          <p>Ruang yang luas untuk belajar, bekerja, atau diskusi santai.</p>
        </div>
      </div>
    </section>

    <!-- ============ BLOG (ringkas; artikel lengkap ada di /blog.php) ============ -->
    <section class="block inset" id="blog">
      <div class="section-head">
        <div>
          <h2>Dari Blog Kami</h2>
          <p>Cerita, tips, dan info seputar Tatamu.</p>
        </div>
        <a class="text-link" href="<?= tatamu_url('blog.php') ?>">Lihat semua artikel</a>
      </div>

      <div class="teaser">
        <a class="teaser-item" href="<?= tatamu_url('blog.php#post-wfc') ?>">
          <span class="teaser-thumb ph-pistachio"><img class="photo" data-photo loading="lazy" alt="" src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/ce305672-6da8-4c81-80b5-c3853afd35d1_800w.jpg"></span>
          <span class="teaser-text"><small>Workspace</small><b>Work from cafe di Purworejo: kenapa Tatamu enak untuk kerja dan belajar</b></span>
          <svg class="ico"><use href="#i-arrow"/></svg>
        </a>
        <a class="teaser-item" href="<?= tatamu_url('blog.php#post-gelato') ?>">
          <span class="teaser-thumb ph-berry"><img class="photo" data-photo loading="lazy" alt="" src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5fe49f96-1c36-4800-8d69-bcddec308154_1600w.webp"></span>
          <span class="teaser-text"><small>Gelato</small><b>Gelato homemade Tatamu: satu scoop untuk jeda manis</b></span>
          <svg class="ico"><use href="#i-arrow"/></svg>
        </a>
        <a class="teaser-item" href="<?= tatamu_url('blog.php#post-menu') ?>">
          <span class="teaser-thumb ph-latte"><img class="photo" data-photo loading="lazy" alt="" src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0acbf0ca-a573-48bb-8153-e1d57e4604ce_1600w.webp"></span>
          <span class="teaser-text"><small>Menu</small><b>Menu yang sering dipesan: dari frappe tiramisu sampai nasi goreng tatamu</b></span>
          <svg class="ico"><use href="#i-arrow"/></svg>
        </a>
      </div>
    </section>

    <!-- ============ KUNJUNGI KAMI (jam buka + lokasi + kontak) ============ -->
    <!-- Reservasi meja dihapus: tidak ada info reservasi di profil Maps/Instagram. Kontak lewat WhatsApp. -->
    <section class="block inset" id="kunjungi">
      <div class="section-head">
        <div>
          <h2>Kunjungi Kami</h2>
          <p>Buka setiap hari. Langsung datang, atau tanya dulu lewat WhatsApp.</p>
        </div>
      </div>

      <div class="bento">
        <div class="tile t-hours">
          <div class="status" id="open-status" data-state="open"><i></i><span>Buka sekarang</span></div>
          <div class="hours-big"><b>10.00</b><em>–</em><b>23.00</b></div>
          <p class="hours-sub">Setiap hari, waktu Purworejo (WIB)</p>
          <ul class="week" aria-label="Jam buka tiap hari">
            <li data-day="0">Sen</li><li data-day="1">Sel</li><li data-day="2">Rab</li><li data-day="3">Kam</li><li data-day="4">Jum</li><li data-day="5">Sab</li><li data-day="6">Min</li>
          </ul>
          <div class="price-chip"><svg class="ico"><use href="#i-coffee"/></svg><span>Kisaran <b>Rp25–50 rb</b> per orang</span></div>
        </div>

        <div class="tile t-map">
          <img class="photo" data-photo loading="lazy" alt=""
               src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/ce305672-6da8-4c81-80b5-c3853afd35d1_3840w.jpg">
          <div class="map-shade"></div>
          <div class="map-card">
            <span class="icon-round dark"><svg class="ico"><use href="#i-pin"/></svg></span>
            <div>
              <h3>Temukan Kami</h3>
              <p>Jl. Kemuning, Kepatihan, Kec. Purworejo, Kab. Purworejo, Jawa Tengah 54151</p>
              <small>Plus code 72Q8+PQW · dekat alun-alun dan kampus</small>
            </div>
            <a class="cta cta-sm cta-dark" href="https://maps.app.goo.gl/Vu6qVxcz3rU4at5N7" target="_blank" rel="noopener">
              <span>Petunjuk arah</span><span class="cta-dot"><svg class="ico"><use href="#i-arrow"/></svg></span>
            </a>
          </div>
        </div>

        <a class="tile t-wa" href="#" data-wa target="_blank" rel="noopener">
          <span class="icon-round soft"><svg class="ico"><use href="#i-chat"/></svg></span>
          <div><small>WhatsApp</small><b>0821-3750-5030</b></div>
          <svg class="ico go"><use href="#i-arrow"/></svg>
        </a>
        <a class="tile t-ig" href="https://www.instagram.com/tatamu.cafe/" target="_blank" rel="noopener">
          <span class="icon-round soft"><svg class="ico"><use href="#i-instagram"/></svg></span>
          <div><small>Instagram</small><b>@tatamu.cafe</b></div>
          <svg class="ico go"><use href="#i-arrow"/></svg>
        </a>
      </div>
    </section>

    <!-- ============ FOOTER ============ -->
    <footer class="footer">
      <div class="footer-brand">
        <a href="#home" aria-label="TATAMU, ke atas"><img src="<?= tatamu_url('assets/logo-tatamu-horizontal-espresso.webp') ?>" alt="TATAMU" width="170" height="46"></a>
        <p>Tatamu Cafe &amp; Gelato. Hangout space di Jl. Kemuning, Purworejo.</p>
      </div>
      <div class="footer-cols">
        <div>
          <h4>Jelajahi</h4>
          <ul>
            <li><a href="#cerita">Tentang</a></li>
            <li><a href="<?= tatamu_url('menu.php') ?>">Menu</a></li>
            <li><a href="<?= tatamu_url('blog.php') ?>">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4>Kunjungi</h4>
          <ul>
            <li><a href="#kunjungi">Lokasi dan jam buka</a></li>
            <li><a href="#" data-wa target="_blank" rel="noopener">WhatsApp</a></li>
          </ul>
        </div>
        <div>
          <h4>Ikuti</h4>
          <a class="icon-btn soft" href="https://www.instagram.com/tatamu.cafe/" target="_blank" rel="noopener" aria-label="Instagram TATAMU"><svg class="ico"><use href="#i-instagram"/></svg></a>
        </div>
      </div>
    </footer>
    <p class="copyright">© 2026 TATAMU Cafe &amp; Gelato, Purworejo.</p>

  </div>

  <script src="<?= tatamu_url('api/supabase-config.php') ?>"></script>
  <script src="<?= tatamu_url('js/site/tatamu-data.js') ?>"></script>
  <script src="<?= tatamu_url('js/site/script.js') ?>"></script>
</body>
</html>
