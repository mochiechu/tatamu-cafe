<?php require_once __DIR__ . '/includes/paths.php'; ?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#edefdf">
  <meta name="description" content="Cerita, tips, dan info seputar Tatamu Cafe &amp; Gelato Purworejo: menu, gelato, dan suasana tempat kerja.">
  <title>Blog — Tatamu Cafe &amp; Gelato</title>
  <link rel="icon" type="image/png" href="<?= tatamu_url('assets/favicon.png') ?>">
  <link rel="stylesheet" href="<?= tatamu_url('css/site.css') ?>?v=<?= (int)filemtime(__DIR__ . '/css/site.css') ?>">
</head>
<body>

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

    <main id="isi">
      <section class="block inset page-title">
        <span class="kicker">Blog</span>
        <h1>Cerita dari Tatamu</h1>
        <p class="lead">Tips, info menu, dan cerita seputar kafe. Artikel baru akan muncul di sini.</p>
      </section>

      <!-- Tambah artikel: salin satu <button class="card post-card"> dan satu <template>, ganti isinya. -->
      <section class="block-sm inset" id="daftar">
      <div class="blog-filter-bar">
        <label class="blog-filter-field"><span>Kategori artikel</span><select id="blog-category-filter"><option value="">Semua kategori</option></select></label>
        <p id="blog-filter-status" aria-live="polite"></p>
      </div>
      <div class="cards">
        <button class="card post-card" type="button" data-post="post-wfc">
          <div class="card-photo ph-pistachio">
            <img class="photo" data-photo loading="lazy" alt="Meja kerja di Tatamu"
                 src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/ce305672-6da8-4c81-80b5-c3853afd35d1_800w.jpg">
            <span class="tag">Workspace</span>
          </div>
          <div class="card-body">
            <h3>Work from cafe di Purworejo: kenapa Tatamu enak untuk kerja dan belajar</h3>
            <p>Indoor ber-AC atau outdoor? Ini cara memilih tempat duduk sesuai kebutuhanmu.</p>
            <div class="card-foot"><span>3 menit baca</span><span class="read">Baca artikel</span></div>
          </div>
        </button>

        <button class="card post-card" type="button" data-post="post-gelato">
          <div class="card-photo ph-berry">
            <img class="photo" data-photo loading="lazy" alt="Gelato"
                 src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5fe49f96-1c36-4800-8d69-bcddec308154_1600w.webp">
            <span class="tag">Gelato</span>
          </div>
          <div class="card-body">
            <h3>Gelato homemade Tatamu: satu scoop untuk jeda manis</h3>
            <p>Kenapa gelato jadi andalan di sini, dan pasangan minuman yang pas untuknya.</p>
            <div class="card-foot"><span>2 menit baca</span><span class="read">Baca artikel</span></div>
          </div>
        </button>

        <button class="card post-card" type="button" data-post="post-menu">
          <div class="card-photo ph-latte">
            <img class="photo" data-photo loading="lazy" alt="Menu Tatamu"
                 src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0acbf0ca-a573-48bb-8153-e1d57e4604ce_1600w.webp">
            <span class="tag">Menu</span>
          </div>
          <div class="card-body">
            <h3>Menu yang sering dipesan: dari frappe tiramisu sampai nasi goreng tatamu</h3>
            <p>Panduan singkat buat yang baru pertama kali datang dan bingung mau pesan apa.</p>
            <div class="card-foot"><span>3 menit baca</span><span class="read">Baca artikel</span></div>
          </div>
        </button>
      </div>
      <p class="blog-empty" id="blog-empty" hidden>Tidak ada artikel dalam kategori ini.</p>

      <template id="post-wfc">
        <article class="post">
          <span class="kicker">Workspace · 3 menit baca</span>
          <h2>Work from cafe di Purworejo: kenapa Tatamu enak untuk kerja dan belajar</h2>
          <p class="lead">Mencari tempat yang nyaman untuk membuka laptop di Purworejo? Tatamu dibuat memang untuk itu: tempat nongkrong yang juga enak dipakai bekerja.</p>
          <h3>Dua pilihan suasana</h3>
          <p>Tatamu punya area indoor ber-AC dan area outdoor. Indoor cocok kalau kamu butuh suasana sejuk dan lebih tenang untuk fokus. Outdoor cocok kalau kamu lebih betah di udara terbuka, atau datang bareng teman dan ingin ngobrol lebih santai.</p>
          <h3>Mudah dijangkau</h3>
          <p>Lokasinya di Jl. Kemuning, Kepatihan, dekat alun-alun dan kampus. Itu sebabnya banyak mahasiswa dan pekerja lepas yang mampir. Tatamu buka setiap hari pukul 10.00 sampai 23.00, jadi kamu bebas memilih: kerja dari siang atau lanjut sampai malam.</p>
          <h3>Tips supaya nyaman</h3>
          <p>Datang agak siang kalau ingin memilih meja. Pesan minuman dulu, lalu selipkan satu scoop gelato sebagai jeda di tengah pekerjaan. Kalau datang beramai-ramai, pesan meja lebih dulu lewat form di bagian Pesan Meja.</p>
          <p class="post-note">Fasilitas seperti wifi dan colokan sebaiknya ditanyakan langsung lewat WhatsApp agar infonya selalu terbaru.</p>
        </article>
      </template>
      <template id="post-gelato">
        <article class="post">
          <span class="kicker">Gelato · 2 menit baca</span>
          <h2>Gelato homemade Tatamu: satu scoop untuk jeda manis</h2>
          <p class="lead">Nama Tatamu memang menyebut gelato di belakangnya. Itu bukan tempelan: gelato buatan sendiri adalah salah satu alasan utama orang datang kembali.</p>
          <h3>Dibuat sendiri</h3>
          <p>Gelato di Tatamu adalah homemade, dengan rasa yang kaya. Salah satu yang pernah dipesan pengunjung adalah chocolate matcha. Pilihan rasa bisa berganti dari waktu ke waktu, jadi tanyakan rasa yang tersedia hari itu saat memesan.</p>
          <h3>Pasangan yang pas</h3>
          <p>Coffee latte dan gelato adalah kombinasi yang sering jadi andalan: pahit dan manis, panas dan dingin dalam satu meja. Kalau ingin yang lebih segar, coba gelato bersama minuman buah seperti lycheeberry.</p>
          <h3>Untuk siapa?</h3>
          <p>Untuk semua orang. Satu scoop cukup untuk jeda singkat, dan porsi lebih banyak enak dinikmati bareng keluarga atau teman. Harga di Tatamu termasuk ramah di kantong, dengan kisaran Rp25–50 ribu per orang.</p>
        </article>
      </template>
      <template id="post-menu">
        <article class="post">
          <span class="kicker">Menu · 3 menit baca</span>
          <h2>Menu yang sering dipesan: dari frappe tiramisu sampai nasi goreng tatamu</h2>
          <p class="lead">Baru pertama kali ke Tatamu dan bingung mau pesan apa? Ini daftar yang sering disebut pengunjung di ulasan mereka.</p>
          <h3>Untuk diminum</h3>
          <ul class="post-list">
            <li><b>Coffee latte</b>: andalan buat pencinta kopi.</li>
            <li><b>Frappe tiramisu</b>: dingin, creamy, dan manis.</li>
            <li><b>Lycheeberry</b>: pilihan segar saat cuaca panas.</li>
            <li><b>Sunrise margarita</b>: minuman warna-warni yang enak difoto.</li>
          </ul>
          <h3>Untuk dimakan</h3>
          <ul class="post-list">
            <li><b>Waffle</b>: camilan manis yang cocok dipadukan dengan gelato.</li>
            <li><b>Spaghetti bolognese</b>: makanan berat yang aman untuk semua usia.</li>
            <li><b>Nasi goreng tatamu</b>: menu nasi khas yang sering direkomendasikan.</li>
            <li><b>Dimsum siomay</b>: pendamping ngobrol yang ringan.</li>
          </ul>
          <h3>Soal harga</h3>
          <p>Kisaran pengeluaran sekitar Rp25–50 ribu per orang, dan beberapa menu minuman dilaporkan mulai dari belasan ribu rupiah.</p>
          <p class="post-note">Menu dan harga bisa berubah. Tanyakan daftar terbaru lewat WhatsApp atau lihat Instagram @tatamu.cafe.</p>
        </article>
      </template>
      </section>
    </main>

    <footer class="footer">
      <div class="footer-brand">
        <a href="<?= tatamu_url('index.php') ?>" aria-label="TATAMU, ke beranda"><img src="<?= tatamu_url('assets/logo-tatamu-horizontal-espresso.webp') ?>" alt="TATAMU" width="170" height="46"></a>
        <p>Tatamu Cafe &amp; Gelato. Hangout space di Jl. Kemuning, Purworejo. Buka setiap hari 10.00–23.00.</p>
      </div>
      <div class="footer-cols">
        <div>
          <h4>Jelajahi</h4>
          <ul>
            <li><a href="<?= tatamu_url('index.php') ?>">Beranda</a></li>
            <li><a href="<?= tatamu_url('menu.php') ?>">Menu</a></li>
            <li><a href="<?= tatamu_url('blog.php') ?>">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4>Kunjungi</h4>
          <ul>
            <li><a href="<?= tatamu_url('index.php#kunjungi') ?>">Lokasi dan jam buka</a></li>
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

  <dialog class="post-dialog" id="post-dialog" aria-label="Artikel blog">
    <button class="post-close" type="button" aria-label="Tutup artikel">&times;</button>
    <div class="post-content" id="post-content"></div>
  </dialog>

  <script src="<?= tatamu_url('api/supabase-config.php') ?>"></script>
  <script src="<?= tatamu_url('js/site/tatamu-data.js') ?>"></script>
  <script src="<?= tatamu_url('js/site/script.js') ?>"></script>
  <script src="<?= tatamu_url('js/site/blog.js') ?>?v=<?= (int)filemtime(__DIR__ . '/js/site/blog.js') ?>"></script>
</body>
</html>
