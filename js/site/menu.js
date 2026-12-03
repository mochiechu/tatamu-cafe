// Public menu is managed from the admin panel.
const MENU = [];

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

  let data = MENU, cats = [], savedCats = [], aktif = 'Semua';
  const gaya = c => GAYA[c] || (() => { const f = CADANGAN[cats.indexOf(c) % 3]; return { warna: f[0], ikon: f[1] }; })();

  function build() {
    const itemCats = [...new Set(data.map(m => m.kategori))];
    cats = [
      ...savedCats.filter(c => itemCats.includes(c)),
      ...itemCats.filter(c => !savedCats.includes(c)),
    ];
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
    if (!ada && data.length) empty.textContent = 'Menu tidak ditemukan. Coba kata lain.';
    else if (!data.length) empty.textContent = 'Belum ada menu yang ditampilkan.';
  }

  tabs.addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    aktif = b.dataset.cat;
    tabs.querySelectorAll('.tab').forEach(t => { const on = t === b; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); });
    apply();
  });
  search.addEventListener('input', apply);

  build();

  if (window.tatamuFetch) {
    Promise.allSettled([
      tatamuFetch('menu_items?select=*&tersedia=eq.true&order=urutan.asc,id.asc'),
      tatamuFetch('settings?select=value&key=eq.menu_categories'),
    ])
      .then(([menusRes, catsRes]) => {
        if (menusRes.status !== 'fulfilled') throw menusRes.reason;
        if (catsRes.status === 'fulfilled' && catsRes.value && catsRes.value[0] && catsRes.value[0].value) {
          try {
            const parsed = JSON.parse(catsRes.value[0].value);
            if (Array.isArray(parsed)) {
              savedCats = parsed.filter(c => typeof c === 'string').map(c => c.trim()).filter(Boolean);
            }
          } catch (_) {
            savedCats = [];
          }
        }
        data = menusRes.value.map(r => ({ kategori: r.kategori, nama: r.nama, desk: r.deskripsi || '', harga: r.harga || 0, ice: r.harga_ice || 0, foto: r.foto || '', tag: r.tag || '' }));
        build();
      })
      .catch(() => {
        empty.hidden = false;
        empty.textContent = 'Menu belum dapat dimuat. Silakan coba lagi nanti.';
      });
  }
})();
