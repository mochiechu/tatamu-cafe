// ── DAFTAR MENU — ISI DI SINI ───────────────────────────
// Cukup ubah / tambah / hapus baris di MENU. Satu menu = satu { ... },
//   kategori : nama kelompok (bebas, tab otomatis dibuat dari sini)
//   nama     : nama menu
//   desk     : deskripsi singkat (boleh dikosongkan: '')
//   harga    : angka dalam rupiah, mis. 25000. Untuk menu panas/dingin, ini harga HOT.
//   ice      : harga ICE (0 kalau tidak ada). Kalau harga & ice sama-sama terisi tampil "Hot ... · Ice ..."
//   foto     : alamat foto, mis. 'assets/photos/latte.jpg' (kosongkan '' kalau belum ada)
//   tag      : label kecil, mis. 'Favorit', 'Baru' (boleh '')
// Urutan kategori mengikuti urutan pertama kali muncul di daftar ini.
// CATATAN: kalau admin panel (folder tatamu-admin) sudah dipakai dan ada menu aktif di database,
// daftar dari database yang tampil; daftar di bawah ini jadi cadangan.
const MENU = [
  { kategori: 'Coffee', nama: 'Affogato', desk: '', harga: 0, ice: 18000, foto: '', tag: '' },
  { kategori: 'Coffee', nama: 'Americano', desk: '', harga: 15000, ice: 18000, foto: '', tag: '' },
  { kategori: 'Coffee', nama: 'Berry Aerocano', desk: '', harga: 0, ice: 26000, foto: '', tag: '' },
  { kategori: 'Coffee', nama: 'Cappuccino', desk: '', harga: 20000, ice: 22000, foto: '', tag: '' },
  { kategori: 'Coffee', nama: 'Coffee Latte', desk: '', harga: 22000, ice: 24000, foto: '', tag: '' },
  { kategori: 'Coffee', nama: 'Freezepresso', desk: '', harga: 0, ice: 25000, foto: '', tag: '' },
  { kategori: 'Coffee', nama: 'Magic', desk: 'Hanya panas', harga: 24000, ice: 0, foto: '', tag: '' },
  { kategori: 'Coffee', nama: 'Moccachino', desk: '', harga: 24000, ice: 25000, foto: '', tag: '' },

  { kategori: 'Manual Brew', nama: 'V. Drip Coffee', desk: '', harga: 19000, ice: 21000, foto: '', tag: '' },
  { kategori: 'Manual Brew', nama: 'V60 Tatamu Specialty', desk: '', harga: 25000, ice: 27000, foto: '', tag: '' },
  { kategori: 'Manual Brew', nama: 'Kopi Tubruk', desk: 'Hanya panas', harga: 15000, ice: 0, foto: '', tag: '' },

  { kategori: 'Coffee Milk', nama: 'Butterscotch', desk: '', harga: 0, ice: 24000, foto: '', tag: '' },
  { kategori: 'Coffee Milk', nama: 'Caramel', desk: '', harga: 0, ice: 24000, foto: '', tag: '' },
  { kategori: 'Coffee Milk', nama: 'Hazelnut', desk: '', harga: 0, ice: 24000, foto: '', tag: '' },
  { kategori: 'Coffee Milk', nama: 'Irish Cream', desk: '', harga: 0, ice: 24000, foto: '', tag: '' },
  { kategori: 'Coffee Milk', nama: 'Palm Sugar', desk: '', harga: 0, ice: 24000, foto: '', tag: '' },
  { kategori: 'Coffee Milk', nama: 'Rumme', desk: '', harga: 0, ice: 24000, foto: '', tag: '' },
  { kategori: 'Coffee Milk', nama: 'Tiramisu', desk: '', harga: 0, ice: 24000, foto: '', tag: '' },
  { kategori: 'Coffee Milk', nama: 'Vanilla', desk: '', harga: 0, ice: 24000, foto: '', tag: '' },

  { kategori: 'Tea', nama: 'Black Tea', desk: '', harga: 14000, ice: 16000, foto: '', tag: '' },
  { kategori: 'Tea', nama: 'Green Tea', desk: '', harga: 15000, ice: 16000, foto: '', tag: '' },
  { kategori: 'Tea', nama: 'Honey Ginger Tea', desk: '', harga: 15000, ice: 17000, foto: '', tag: '' },
  { kategori: 'Tea', nama: 'Lemon Tea', desk: '', harga: 15000, ice: 20000, foto: '', tag: '' },
  { kategori: 'Tea', nama: 'Lychee Tea', desk: '', harga: 15000, ice: 20000, foto: '', tag: '' },
  { kategori: 'Tea', nama: 'Peach Tea', desk: '', harga: 0, ice: 20000, foto: '', tag: '' },
  { kategori: 'Tea', nama: 'Strawberry Tea', desk: '', harga: 15000, ice: 20000, foto: '', tag: '' },
  { kategori: 'Tea', nama: 'Wedang Uwuh', desk: 'Hanya panas', harga: 16000, ice: 0, foto: '', tag: '' },

  { kategori: 'Latte', nama: 'Avocado', desk: '', harga: 0, ice: 26000, foto: '', tag: '' },
  { kategori: 'Latte', nama: 'Chocolate', desk: '', harga: 24000, ice: 26000, foto: '', tag: '' },
  { kategori: 'Latte', nama: 'Green Tea Latte', desk: '', harga: 0, ice: 26000, foto: '', tag: '' },
  { kategori: 'Latte', nama: 'Matcha', desk: '', harga: 24000, ice: 26000, foto: '', tag: '' },
  { kategori: 'Latte', nama: 'Red Velvet', desk: '', harga: 24000, ice: 26000, foto: '', tag: '' },
  { kategori: 'Latte', nama: 'Taro', desk: '', harga: 24000, ice: 26000, foto: '', tag: '' },
  { kategori: 'Latte', nama: 'Thai Tea', desk: '', harga: 0, ice: 26000, foto: '', tag: '' },

  { kategori: 'Juice & Smoothie', nama: 'Banana Smoothie', desk: '', harga: 0, ice: 21000, foto: '', tag: '' },
  { kategori: 'Juice & Smoothie', nama: 'Strawberry Smoothie', desk: '', harga: 0, ice: 21000, foto: '', tag: '' },
  { kategori: 'Juice & Smoothie', nama: 'Honeydew Melon', desk: '', harga: 0, ice: 21000, foto: '', tag: '' },
  { kategori: 'Juice & Smoothie', nama: 'Watermelon', desk: '', harga: 0, ice: 21000, foto: '', tag: '' },

  { kategori: 'Cream & Signature', nama: 'Milkshake Vanilla Brule', desk: '', harga: 0, ice: 27000, foto: '', tag: '' },
  { kategori: 'Cream & Signature', nama: 'Cappuccino Float', desk: '', harga: 0, ice: 27000, foto: '', tag: '' },
  { kategori: 'Cream & Signature', nama: 'Chocolate Signature', desk: '', harga: 0, ice: 28000, foto: '', tag: '' },
  { kategori: 'Cream & Signature', nama: 'Frappe Rumme Regal', desk: '', harga: 0, ice: 29000, foto: '', tag: '' },
  { kategori: 'Cream & Signature', nama: 'Frappe Tiramisu', desk: '', harga: 0, ice: 29000, foto: '', tag: '' },
  { kategori: 'Cream & Signature', nama: 'Tatamu Creamy Coffee', desk: '', harga: 0, ice: 29000, foto: '', tag: 'Rekomendasi' },
  { kategori: 'Cream & Signature', nama: 'Caramel Macchiato', desk: '', harga: 0, ice: 30000, foto: '', tag: 'Rekomendasi' },
  { kategori: 'Cream & Signature', nama: 'Cream & Lotus Biscoff', desk: '', harga: 0, ice: 30000, foto: '', tag: 'Rekomendasi' },
  { kategori: 'Cream & Signature', nama: 'Mont Blanc', desk: '', harga: 0, ice: 32000, foto: '', tag: 'Rekomendasi' },
  { kategori: 'Cream & Signature', nama: 'Coffee Butter', desk: 'Hanya panas', harga: 24000, ice: 0, foto: '', tag: '' },
  { kategori: 'Cream & Signature', nama: 'Chocolate Butter', desk: 'Hanya panas', harga: 24000, ice: 0, foto: '', tag: '' },

  { kategori: 'Signature Mocktail', nama: 'Coff-Mock', desk: '', harga: 0, ice: 24000, foto: '', tag: '' },
  { kategori: 'Signature Mocktail', nama: 'Pina Colada', desk: '', harga: 0, ice: 24000, foto: '', tag: '' },
  { kategori: 'Signature Mocktail', nama: 'Paradise Garden', desk: '', harga: 0, ice: 25000, foto: '', tag: '' },
  { kategori: 'Signature Mocktail', nama: 'Refreshing Peach Pea', desk: '', harga: 0, ice: 25000, foto: '', tag: '' },
  { kategori: 'Signature Mocktail', nama: 'Sunrise Margarita', desk: '', harga: 0, ice: 25000, foto: '', tag: '' },
  { kategori: 'Signature Mocktail', nama: 'Blue Island', desk: '', harga: 0, ice: 26000, foto: '', tag: '' },
  { kategori: 'Signature Mocktail', nama: 'Lycheeberry', desk: '', harga: 0, ice: 26000, foto: '', tag: 'Rekomendasi' },
  { kategori: 'Signature Mocktail', nama: 'Poke Blast', desk: '', harga: 0, ice: 34000, foto: '', tag: '' },

  { kategori: 'Squash', nama: 'Strawberry Squash', desk: '', harga: 0, ice: 22000, foto: '', tag: '' },
  { kategori: 'Squash', nama: 'Lemon Squash', desk: '', harga: 0, ice: 22000, foto: '', tag: '' },
  { kategori: 'Squash', nama: 'Lychee Squash', desk: '', harga: 0, ice: 22000, foto: '', tag: '' },
  { kategori: 'Squash', nama: 'Peach Squash', desk: '', harga: 0, ice: 22000, foto: '', tag: '' },

  { kategori: 'Add On', nama: 'Ice Cream Vanilla 1 Scoop', desk: '', harga: 4000, ice: 0, foto: '', tag: '' },
  { kategori: 'Add On', nama: 'Whipped Cream', desk: '', harga: 4000, ice: 0, foto: '', tag: '' },
  { kategori: 'Add On', nama: 'Popping Boba', desk: '', harga: 4000, ice: 0, foto: '', tag: '' },
  { kategori: 'Add On', nama: 'Extra Shot', desk: 'Tambahan untuk menu kopi', harga: 5000, ice: 0, foto: '', tag: '' },
  { kategori: 'Add On', nama: 'Extra Egg', desk: 'Tambahan untuk menu makanan', harga: 5000, ice: 0, foto: '', tag: '' },
  { kategori: 'Add On', nama: 'Extra Rice', desk: 'Tambahan untuk menu makanan', harga: 6000, ice: 0, foto: '', tag: '' },

  { kategori: 'Appetizers', nama: 'French Fries', desk: '', harga: 16000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Tempe Mendoan (5)', desk: '', harga: 16000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Onion Rings', desk: '', harga: 16000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Cireng (6)', desk: '', harga: 16000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Geblek (6)', desk: '', harga: 16000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Dimsum Siomay (3)', desk: '', harga: 17000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Dimsum Hakau (3)', desk: '', harga: 17000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Dimsum Siomay Special', desk: '', harga: 24000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Omelette Mie (3)', desk: '', harga: 17000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Jamur Crispy', desk: '', harga: 17000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Pisang Crispy (6)', desk: '', harga: 20000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Mix Platter', desk: '', harga: 22000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Rempah Chicken Wings (3)', desk: '', harga: 32000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Roti Crispy (3)', desk: '', harga: 17000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Churros (5)', desk: '', harga: 18000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Roti Bakar', desk: '', harga: 18000, ice: 0, foto: '', tag: '' },
  { kategori: 'Appetizers', nama: 'Waffle', desk: '', harga: 22000, ice: 0, foto: '', tag: '' },

  { kategori: 'Main Course', nama: 'Javanese Fried Rice', desk: '', harga: 25000, ice: 0, foto: '', tag: '' },
  { kategori: 'Main Course', nama: 'Asian Fried Rice', desk: '', harga: 27000, ice: 0, foto: '', tag: '' },
  { kategori: 'Main Course', nama: 'Tatamu Fried Rice', desk: '', harga: 30000, ice: 0, foto: '', tag: 'Rekomendasi' },
  { kategori: 'Main Course', nama: 'Javanese Fried Noodle', desk: '', harga: 25000, ice: 0, foto: '', tag: '' },
  { kategori: 'Main Course', nama: 'Asian Fried Noodle', desk: '', harga: 27000, ice: 0, foto: '', tag: '' },
  { kategori: 'Main Course', nama: 'Tatamu Fried Noodle', desk: '', harga: 30000, ice: 0, foto: '', tag: 'Rekomendasi' },
  { kategori: 'Main Course', nama: 'Rice Bowl Beef', desk: 'Pilihan saus: BBQ / Blackpepper / Teriyaki', harga: 30000, ice: 0, foto: '', tag: '' },
  { kategori: 'Main Course', nama: 'Rice Bowl Chicken', desk: 'Pilihan saus: BBQ / Blackpepper / Teriyaki', harga: 26000, ice: 0, foto: '', tag: '' },
  { kategori: 'Main Course', nama: 'Rice Bowl Chicken Katsu', desk: 'Pedas', harga: 27000, ice: 0, foto: '', tag: 'Pedas' },
  { kategori: 'Main Course', nama: 'Spaghetti Bolognese', desk: '', harga: 27000, ice: 0, foto: '', tag: '' },
  { kategori: 'Main Course', nama: 'Spaghetti Carbonara', desk: '', harga: 27000, ice: 0, foto: '', tag: '' },
  { kategori: 'Main Course', nama: 'Spaghetti Aglio Olio', desk: 'Pedas', harga: 27000, ice: 0, foto: '', tag: 'Pedas' },
  { kategori: 'Main Course', nama: 'Chicken Steak', desk: '', harga: 32000, ice: 0, foto: '', tag: 'Rekomendasi' },
  { kategori: 'Main Course', nama: 'Tom Yum', desk: 'Pedas', harga: 32000, ice: 0, foto: '', tag: 'Pedas' },
  { kategori: 'Main Course', nama: 'Tenderloin Steak', desk: '', harga: 112000, ice: 0, foto: '', tag: '' },
  { kategori: 'Main Course', nama: 'Sirloin Steak', desk: '', harga: 112000, ice: 0, foto: '', tag: '' },
  { kategori: 'Main Course', nama: 'Rib Eye', desk: '', harga: 112000, ice: 0, foto: '', tag: '' },
  { kategori: 'Main Course', nama: 'Chicken Satay', desk: '', harga: 31000, ice: 0, foto: '', tag: '' },
  { kategori: 'Main Course', nama: 'Ayam Geprek', desk: 'Pedas', harga: 28000, ice: 0, foto: '', tag: 'Rekomendasi' },
  { kategori: 'Main Course', nama: 'Magelangan', desk: '', harga: 30000, ice: 0, foto: '', tag: '' },
  { kategori: 'Main Course', nama: 'Mie Godhog Spesial', desk: '', harga: 30000, ice: 0, foto: '', tag: 'Rekomendasi' },
];

// Warna & ikon per kategori (opsional, kategori baru otomatis dapat warna bergantian)
const GAYA = {
  'Coffee':             { warna: 'ph-latte',     ikon: 'i-coffee' },
  'Manual Brew':        { warna: 'ph-latte',     ikon: 'i-coffee' },
  'Coffee Milk':        { warna: 'ph-latte',     ikon: 'i-coffee' },
  'Tea':                { warna: 'ph-pistachio', ikon: 'i-coffee' },
  'Latte':              { warna: 'ph-latte',     ikon: 'i-coffee' },
  'Juice & Smoothie':   { warna: 'ph-berry',     ikon: 'i-gelato' },
  'Cream & Signature':  { warna: 'ph-berry',     ikon: 'i-gelato' },
  'Signature Mocktail': { warna: 'ph-pistachio', ikon: 'i-gelato' },
  'Squash':             { warna: 'ph-berry',     ikon: 'i-gelato' },
  'Add On':             { warna: 'ph-latte',     ikon: 'i-gelato' },
  'Appetizers':         { warna: 'ph-pistachio', ikon: 'i-utensils' },
  'Main Course':        { warna: 'ph-pistachio', ikon: 'i-utensils' },
};
const CADANGAN = [['ph-latte','i-coffee'],['ph-berry','i-gelato'],['ph-pistachio','i-utensils']];
// ────────────────────────────────────────────────────────

(function () {
  const list = document.getElementById('menu-list');
  const tabs = document.getElementById('menu-tabs');
  const search = document.getElementById('menu-search');
  const empty = document.getElementById('menu-empty');
  if (!list) return;

  const rp = n => 'Rp ' + n.toLocaleString('id-ID');
  const hargaTeks = m => {
    const h = m.harga || 0, i = m.ice || 0;
    if (h > 0 && i > 0) return 'Hot ' + rp(h) + ' · Ice ' + rp(i);
    if (i > 0) return 'Ice ' + rp(i);
    return h > 0 ? rp(h) : null;
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let data = MENU, cats = [], aktif = 'Semua';
  const gaya = c => GAYA[c] || (() => { const f = CADANGAN[cats.indexOf(c) % 3]; return { warna: f[0], ikon: f[1] }; })();

  function build() {
    cats = [...new Set(data.map(m => m.kategori))];
    if (aktif !== 'Semua' && !cats.includes(aktif)) aktif = 'Semua';

    list.innerHTML = cats.map(c => {
      const g = gaya(c);
      const items = data.filter(m => m.kategori === c).map(m => `
      <article class="m-item" data-name="${esc((m.nama + ' ' + m.desk).toLowerCase())}">
        <div class="m-photo ${g.warna}">
          ${m.foto ? `<img class="photo" data-photo loading="lazy" alt="${esc(m.nama)}" src="${esc(m.foto)}" onerror="this.classList.add('is-broken')">` : ''}
          <svg class="ico m-ico"><use href="#${g.ikon}"/></svg>
          ${m.tag ? `<span class="tag">${esc(m.tag)}</span>` : ''}
        </div>
        <div class="m-body">
          <h3>${esc(m.nama)}</h3>
          ${m.desk ? `<p>${esc(m.desk)}</p>` : ''}
          <span class="m-price${hargaTeks(m) ? '' : ' is-empty'}">${hargaTeks(m) || 'Rp —'}</span>
        </div>
      </article>`).join('');
      return `<section class="m-group" data-cat="${esc(c)}" id="kat-${esc(c.toLowerCase().replace(/\s+/g, '-'))}">
      <div class="m-head"><span class="m-badge ${g.warna}"><svg class="ico"><use href="#${g.ikon}"/></svg></span><h2>${esc(c)}</h2><span class="m-count">${data.filter(m => m.kategori === c).length} menu</span></div>
      <div class="m-grid">${items}</div>
    </section>`;
    }).join('');

    tabs.innerHTML = ['Semua', ...cats].map(c =>
      `<button type="button" role="tab" class="tab${c === aktif ? ' is-active' : ''}" data-cat="${esc(c)}" aria-selected="${c === aktif}">${esc(c)}</button>`).join('');
    apply();
  }

  function apply() {
    const q = search.value.trim().toLowerCase();
    let ada = 0;
    list.querySelectorAll('.m-group').forEach(sec => {
      const cocokKat = aktif === 'Semua' || sec.dataset.cat === aktif;
      let n = 0;
      sec.querySelectorAll('.m-item').forEach(it => {
        const ok = cocokKat && (!q || it.dataset.name.includes(q));
        it.hidden = !ok; if (ok) n++;
      });
      sec.hidden = n === 0; ada += n;
    });
    empty.hidden = ada > 0;
  }

  tabs.addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    aktif = b.dataset.cat;
    tabs.querySelectorAll('.tab').forEach(t => { const on = t === b; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); });
    apply();
  });
  search.addEventListener('input', apply);

  build();

  // Menu bawaan hanya dipakai sebelum admin mulai mengelola daftar.
  if (window.tatamuFetch) {
    tatamuFetch('menu_items?select=*&tersedia=eq.true&order=urutan.asc,id.asc').then(rows => {
      if (!rows) return;
      if (rows.length) {
        data = rows.map(r => ({ kategori: r.kategori, nama: r.nama, desk: r.deskripsi || '', harga: r.harga || 0, ice: r.harga_ice || 0, foto: r.foto || '', tag: r.tag || '' }));
        build();
        return;
      }
      return tatamuFetch('settings?select=key,value&key=eq.menu_managed').then(settings => {
        if (!settings || settings[0]?.value !== 'true') return;
        data = [];
        build();
        empty.textContent = 'Belum ada menu yang ditampilkan.';
      });
    });
  }
})();
