// ── Pengaturan ──────────────────────────────────────────
// Nomor WhatsApp Tatamu (0821-3750-5030), format internasional tanpa + dan spasi.
// Dipakai semua tautan yang punya atribut data-wa.
// (Kalau admin panel dipakai, nilai di bawah ini ditimpa oleh Pengaturan di admin.)
let WA_NUMBER = '6282137505030';
// Jam buka (WIB). Dipakai untuk status "Buka sekarang" di beranda.
let BUKA = 10, TUTUP = 23;
// ────────────────────────────────────────────────────────

// Navigasi mobile
const toggle = document.querySelector('.nav-toggle');
const sheet = document.querySelector('.nav-sheet');
if (toggle && sheet) {
  const setNav = open => {
    sheet.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
  };
  toggle.addEventListener('click', () => setNav(!sheet.classList.contains('is-open')));
  sheet.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false); });
}

// Foto yang gagal dimuat disembunyikan, jadi blok warna di belakangnya yang tampil.
document.querySelectorAll('img[data-photo]').forEach(img => {
  const hide = () => img.classList.add('is-broken');
  if (img.complete && img.naturalWidth === 0) hide();
  img.addEventListener('error', hide);
});

// Tautan WhatsApp
function pasangWA() {
  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('Halo Tatamu, saya mau tanya.');
    a.target = '_blank';
    a.rel = 'noopener';
  }).catch(error => {
    console.error('Pengaturan situs tidak dapat dimuat dari Supabase.', error);
  });
}
pasangWA();

// Status buka / tutup + hari ini (waktu Purworejo, WIB)
const statusEl = document.getElementById('open-status');
function updateStatus() {
  if (!statusEl) return;
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jakarta', weekday: 'short', hour: 'numeric', hour12: false })
    .formatToParts(new Date());
  const get = t => parts.find(p => p.type === t).value;
  const hari = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(get('weekday'));
  const jam = Number(get('hour')) % 24;
  const buka = jam >= BUKA && jam < TUTUP;
  statusEl.dataset.state = buka ? 'open' : 'closed';
  statusEl.querySelector('span').textContent = buka
    ? 'Buka sekarang · tutup ' + TUTUP + '.00'
    : jam < BUKA ? 'Tutup · buka hari ini ' + BUKA + '.00' : 'Tutup · buka besok ' + BUKA + '.00';
  const chip = document.querySelector('.week [data-day="' + hari + '"]');
  if (chip) chip.classList.add('is-today');
}
updateStatus();

// Pengaturan dari database (admin panel): nomor WhatsApp dan jam buka.
if (window.tatamuFetch) {
  tatamuFetch('settings?select=key,value').then(rows => {
    if (!rows || !rows.length) return;
    const s = Object.fromEntries(rows.map(r => [r.key, r.value]));
    const wa = String(s.wa_number || '').replace(/\D/g, '');
    if (wa) WA_NUMBER = wa;
    if (s.jam_buka !== undefined && !isNaN(Number(s.jam_buka))) BUKA = Number(s.jam_buka);
    if (s.jam_tutup !== undefined && !isNaN(Number(s.jam_tutup))) TUTUP = Number(s.jam_tutup);
    pasangWA();
    updateStatus();
  }).catch(error => {
    console.error('Pengaturan situs tidak dapat dimuat dari Supabase.', error);
  });
}
