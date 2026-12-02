// TATAMU admin — login, kelola menu, blog, pengaturan (Supabase).
(function () {
  const cfg = window.TATAMU_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = window.tatamuEsc;
  const isLocal = ['localhost', '127.0.0.1', '::1'].includes(location.hostname);
  const configured = !!(cfg.url && cfg.anonKey && !/YOUR-PROJECT|YOUR_SUPABASE|PLACEHOLDER/i.test(cfg.url + ' ' + cfg.anonKey));
  const preview = isLocal && (!configured || !window.supabase);
  const rp = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
  const hargaTeks = m => {
    const h = m.harga || 0, i = m.harga_ice || 0;
    if (h > 0 && i > 0) return 'Hot ' + rp(h) + ' · Ice ' + rp(i);
    if (i > 0) return 'Ice ' + rp(i);
    return h > 0 ? rp(h) : null;
  };
  const BUCKET = 'tatamu';
  const PREVIEW_POSTS_KEY = 'tatamu-admin-preview-posts';
  const LOCAL_SITE = isLocal ? new URL('../', location.href).href.replace(/\/+$/, '') : '';
  const SITE = (cfg.siteUrl && /^https?:\/\//i.test(cfg.siteUrl) ? cfg.siteUrl : LOCAL_SITE).replace(/\/+$/, '');
  const PH = ['ph-latte', 'ph-berry', 'ph-pistachio'];
  const ICON = {};

  // Daftar menu Tatamu (dari foto menu) — untuk tombol "Impor menu bawaan".
  const MENU_BAWAAN = [
    ["Coffee", "Affogato", "", "", 0, 18000],
    ["Coffee", "Americano", "", "", 15000, 18000],
    ["Coffee", "Berry Aerocano", "", "", 0, 26000],
    ["Coffee", "Cappuccino", "", "", 20000, 22000],
    ["Coffee", "Coffee Latte", "", "", 22000, 24000],
    ["Coffee", "Freezepresso", "", "", 0, 25000],
    ["Coffee", "Magic", "Hanya panas", "", 24000, 0],
    ["Coffee", "Moccachino", "", "", 24000, 25000],
    ["Manual Brew", "V. Drip Coffee", "", "", 19000, 21000],
    ["Manual Brew", "V60 Tatamu Specialty", "", "", 25000, 27000],
    ["Manual Brew", "Kopi Tubruk", "Hanya panas", "", 15000, 0],
    ["Coffee Milk", "Butterscotch", "", "", 0, 24000],
    ["Coffee Milk", "Caramel", "", "", 0, 24000],
    ["Coffee Milk", "Hazelnut", "", "", 0, 24000],
    ["Coffee Milk", "Irish Cream", "", "", 0, 24000],
    ["Coffee Milk", "Palm Sugar", "", "", 0, 24000],
    ["Coffee Milk", "Rumme", "", "", 0, 24000],
    ["Coffee Milk", "Tiramisu", "", "", 0, 24000],
    ["Coffee Milk", "Vanilla", "", "", 0, 24000],
    ["Tea", "Black Tea", "", "", 14000, 16000],
    ["Tea", "Green Tea", "", "", 15000, 16000],
    ["Tea", "Honey Ginger Tea", "", "", 15000, 17000],
    ["Tea", "Lemon Tea", "", "", 15000, 20000],
    ["Tea", "Lychee Tea", "", "", 15000, 20000],
    ["Tea", "Peach Tea", "", "", 0, 20000],
    ["Tea", "Strawberry Tea", "", "", 15000, 20000],
    ["Tea", "Wedang Uwuh", "Hanya panas", "", 16000, 0],
    ["Latte", "Avocado", "", "", 0, 26000],
    ["Latte", "Chocolate", "", "", 24000, 26000],
    ["Latte", "Green Tea Latte", "", "", 0, 26000],
    ["Latte", "Matcha", "", "", 24000, 26000],
    ["Latte", "Red Velvet", "", "", 24000, 26000],
    ["Latte", "Taro", "", "", 24000, 26000],
    ["Latte", "Thai Tea", "", "", 0, 26000],
    ["Juice & Smoothie", "Banana Smoothie", "", "", 0, 21000],
    ["Juice & Smoothie", "Strawberry Smoothie", "", "", 0, 21000],
    ["Juice & Smoothie", "Honeydew Melon", "", "", 0, 21000],
    ["Juice & Smoothie", "Watermelon", "", "", 0, 21000],
    ["Cream & Signature", "Milkshake Vanilla Brule", "", "", 0, 27000],
    ["Cream & Signature", "Cappuccino Float", "", "", 0, 27000],
    ["Cream & Signature", "Chocolate Signature", "", "", 0, 28000],
    ["Cream & Signature", "Frappe Rumme Regal", "", "", 0, 29000],
    ["Cream & Signature", "Frappe Tiramisu", "", "", 0, 29000],
    ["Cream & Signature", "Tatamu Creamy Coffee", "", "Rekomendasi", 0, 29000],
    ["Cream & Signature", "Caramel Macchiato", "", "Rekomendasi", 0, 30000],
    ["Cream & Signature", "Cream & Lotus Biscoff", "", "Rekomendasi", 0, 30000],
    ["Cream & Signature", "Mont Blanc", "", "Rekomendasi", 0, 32000],
    ["Cream & Signature", "Coffee Butter", "Hanya panas", "", 24000, 0],
    ["Cream & Signature", "Chocolate Butter", "Hanya panas", "", 24000, 0],
    ["Signature Mocktail", "Coff-Mock", "", "", 0, 24000],
    ["Signature Mocktail", "Pina Colada", "", "", 0, 24000],
    ["Signature Mocktail", "Paradise Garden", "", "", 0, 25000],
    ["Signature Mocktail", "Refreshing Peach Pea", "", "", 0, 25000],
    ["Signature Mocktail", "Sunrise Margarita", "", "", 0, 25000],
    ["Signature Mocktail", "Blue Island", "", "", 0, 26000],
    ["Signature Mocktail", "Lycheeberry", "", "Rekomendasi", 0, 26000],
    ["Signature Mocktail", "Poke Blast", "", "", 0, 34000],
    ["Squash", "Strawberry Squash", "", "", 0, 22000],
    ["Squash", "Lemon Squash", "", "", 0, 22000],
    ["Squash", "Lychee Squash", "", "", 0, 22000],
    ["Squash", "Peach Squash", "", "", 0, 22000],
    ["Add On", "Ice Cream Vanilla 1 Scoop", "", "", 4000, 0],
    ["Add On", "Whipped Cream", "", "", 4000, 0],
    ["Add On", "Popping Boba", "", "", 4000, 0],
    ["Add On", "Extra Shot", "Tambahan untuk menu kopi", "", 5000, 0],
    ["Add On", "Extra Egg", "Tambahan untuk menu makanan", "", 5000, 0],
    ["Add On", "Extra Rice", "Tambahan untuk menu makanan", "", 6000, 0],
    ["Appetizers", "French Fries", "", "", 16000, 0],
    ["Appetizers", "Tempe Mendoan (5)", "", "", 16000, 0],
    ["Appetizers", "Onion Rings", "", "", 16000, 0],
    ["Appetizers", "Cireng (6)", "", "", 16000, 0],
    ["Appetizers", "Geblek (6)", "", "", 16000, 0],
    ["Appetizers", "Dimsum Siomay (3)", "", "", 17000, 0],
    ["Appetizers", "Dimsum Hakau (3)", "", "", 17000, 0],
    ["Appetizers", "Dimsum Siomay Special", "", "", 24000, 0],
    ["Appetizers", "Omelette Mie (3)", "", "", 17000, 0],
    ["Appetizers", "Jamur Crispy", "", "", 17000, 0],
    ["Appetizers", "Pisang Crispy (6)", "", "", 20000, 0],
    ["Appetizers", "Mix Platter", "", "", 22000, 0],
    ["Appetizers", "Rempah Chicken Wings (3)", "", "", 32000, 0],
    ["Appetizers", "Roti Crispy (3)", "", "", 17000, 0],
    ["Appetizers", "Churros (5)", "", "", 18000, 0],
    ["Appetizers", "Roti Bakar", "", "", 18000, 0],
    ["Appetizers", "Waffle", "", "", 22000, 0],
    ["Main Course", "Javanese Fried Rice", "", "", 25000, 0],
    ["Main Course", "Asian Fried Rice", "", "", 27000, 0],
    ["Main Course", "Tatamu Fried Rice", "", "Rekomendasi", 30000, 0],
    ["Main Course", "Javanese Fried Noodle", "", "", 25000, 0],
    ["Main Course", "Asian Fried Noodle", "", "", 27000, 0],
    ["Main Course", "Tatamu Fried Noodle", "", "Rekomendasi", 30000, 0],
    ["Main Course", "Rice Bowl Beef", "Pilihan saus: BBQ / Blackpepper / Teriyaki", "", 30000, 0],
    ["Main Course", "Rice Bowl Chicken", "Pilihan saus: BBQ / Blackpepper / Teriyaki", "", 26000, 0],
    ["Main Course", "Rice Bowl Chicken Katsu", "Pedas", "Pedas", 27000, 0],
    ["Main Course", "Spaghetti Bolognese", "", "", 27000, 0],
    ["Main Course", "Spaghetti Carbonara", "", "", 27000, 0],
    ["Main Course", "Spaghetti Aglio Olio", "Pedas", "Pedas", 27000, 0],
    ["Main Course", "Chicken Steak", "", "Rekomendasi", 32000, 0],
    ["Main Course", "Tom Yum", "Pedas", "Pedas", 32000, 0],
    ["Main Course", "Tenderloin Steak", "", "", 112000, 0],
    ["Main Course", "Sirloin Steak", "", "", 112000, 0],
    ["Main Course", "Rib Eye", "", "", 112000, 0],
    ["Main Course", "Chicken Satay", "", "", 31000, 0],
    ["Main Course", "Ayam Geprek", "Pedas", "Rekomendasi", 28000, 0],
    ["Main Course", "Magelangan", "", "", 30000, 0],
    ["Main Course", "Mie Godhog Spesial", "", "Rekomendasi", 30000, 0],
  ];

  let sb = null;
  let menu = [], posts = [], settings = {}, menuCategories = [];
  let menuUsesFallback = false;
  let publicPosts = [], postsUseFallback = false;
  let publicFallbackPosts = [], postCategories = [];
  let postLimit = 10, postOffset = 0, postTotal = 0;
  let postAllTotal = 0, postPublishedTotal = 0, postCategory = '';
  let postsLoadError = '';
  let currentUserId = '', adminUsers = [], editingUserId = '';

  function menuBawaan() {
    return MENU_BAWAAN.map((item, index) => ({
      id: -(index + 1),
      kategori: item[0],
      nama: item[1],
      deskripsi: item[2],
      tag: item[3],
      harga: item[4],
      harga_ice: item[5],
      foto: '',
      tersedia: true,
      urutan: (index + 1) * 10,
    }));
  }

  async function ambilArtikelPublik() {
    const response = await fetch('api/public-posts.php', { headers: { Accept: 'application/json' } });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data || !Array.isArray(data.posts)) {
      throw new Error(data && data.error ? data.error : 'Daftar artikel publik tidak bisa dibaca.');
    }
    return data.posts;
  }

  function postsBawaanPublik(items) {
    return items.map((item, index) => ({
      ...item,
      id: -(index + 1),
      created_at: new Date(Date.now() - index * 1000).toISOString(),
      _publicFallback: true,
    }));
  }

  // ── Util ───────────────────────────────────────────────
  let toastT;
  function toast(msg, bad) {
    const t = $('#toast');
    t.textContent = msg; t.classList.toggle('bad', !!bad); t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3200);
  }
  const setErr = (el, msg) => { el.textContent = msg || ''; el.hidden = !msg; };
  const pesan = e => (e && e.message) ? e.message : 'Terjadi kesalahan.';
  const slugify = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);

  async function kecilkan(file, max = 1400) {
    if (!/^image\//.test(file.type)) throw new Error('File harus berupa gambar.');
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, 'image/webp', .85));
    if (!blob) throw new Error('Gagal memproses gambar.');
    return blob;
  }
  async function unggah(file) {
    const blob = await kecilkan(file);
    if (preview) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Gagal membaca foto untuk pratinjau lokal.'));
        reader.readAsDataURL(blob);
      });
    }
    const path = 'foto/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.webp';
    const { error } = await sb.storage.from(BUCKET).upload(path, blob, { contentType: 'image/webp', cacheControl: '31536000' });
    if (error) throw error;
    return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  }

  // Kotak foto di dialog (dipakai menu dan artikel)
  function pasangFoto(prefix, state) {
    const prev = $('#' + prefix + '-prev'), file = $('#' + prefix + '-file'), hapus = $('#' + prefix + '-foto-hapus'), info = $('#' + prefix + '-up');
    const asal = info.textContent;
    const tampil = () => {
      prev.innerHTML = state.foto ? `<img alt="" src="${esc(state.foto)}">` : 'Belum ada foto';
      hapus.hidden = !state.foto;
    };
    file.addEventListener('change', async () => {
      const f = file.files[0]; if (!f) return;
      info.textContent = 'Mengunggah…';
      try { state.foto = await unggah(f); info.textContent = asal; tampil(); }
      catch (e) { info.textContent = 'Gagal: ' + pesan(e); }
      file.value = '';
    });
    hapus.addEventListener('click', () => { state.foto = ''; tampil(); });
    return tampil;
  }

  // ── Tampilan & navigasi ────────────────────────────────
  function tampilkan(view) {
    $('#view-app').hidden = view !== 'app';
  }
  function bacaPostsPratinjau() {
    let raw;
    try { raw = localStorage.getItem(PREVIEW_POSTS_KEY); }
    catch (e) { toast('Gagal membaca penyimpanan pratinjau: ' + pesan(e), true); return []; }
    if (!raw) return [];
    try {
      const saved = JSON.parse(raw);
      if (!Array.isArray(saved)) throw new Error('Format data artikel lokal tidak valid.');
      return saved;
    } catch (e) {
      toast('Data artikel pratinjau tidak bisa dibaca: ' + pesan(e), true);
      return [];
    }
  }
  function simpanPostsPratinjau(next) {
    try { localStorage.setItem(PREVIEW_POSTS_KEY, JSON.stringify(next)); }
    catch (e) { toast('Gagal menyimpan artikel lokal: ' + pesan(e), true); return false; }
    return true;
  }
  const HALAMAN = ['ringkasan', 'menu', 'blog', 'pengaturan', 'pengguna'];
  function buka(p) {
    if (!HALAMAN.includes(p)) p = 'ringkasan';
    HALAMAN.forEach(h => { $('#p-' + h).hidden = h !== p; });
    $$('[data-nav]').forEach(b => b.classList.toggle('is-active', b.dataset.nav === p));
    if (location.hash !== '#' + p) history.replaceState(null, '', '#' + p);
    window.scrollTo(0, 0);
    if (p === 'pengguna') muatPengguna();
  }
  function pesanPengguna(text, error) {
    const node = $('#users-message');
    node.textContent = text || '';
    node.className = 'msg user-admin-message ' + (error ? 'err' : 'warn');
    node.hidden = !text;
  }
  async function apiPengguna(method, path, body) {
    const { data, error } = await sb.auth.getSession();
    if (error) throw new Error(pesan(error));
    if (!data.session) throw new Error('Sesi login berakhir. Silakan masuk kembali.');
    const response = await fetch('api/users-api.php' + (path || ''), {
      method,
      headers: {
        Authorization: 'Bearer ' + data.session.access_token,
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    let result;
    try { result = await response.json(); }
    catch (e) { throw new Error('Respons pengelolaan akun tidak valid.'); }
    if (!response.ok) throw new Error(result.error || 'Permintaan pengelolaan akun gagal.');
    return result;
  }
  function gambarPengguna() {
    const list = $('#users-list');
    if (!adminUsers.length) {
      list.innerHTML = '<div class="card empty"><p>Belum ada akun admin yang bisa ditampilkan.</p></div>';
      return;
    }
    list.innerHTML = adminUsers.map(user => {
      const name = user.name || 'Nama belum diatur';
      const protectedUser = user.protected || user.id === currentUserId;
      const signedIn = user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleDateString('id-ID') : 'Belum pernah login';
      return `<div class="row user-row" data-user-id="${esc(user.id)}">
        <div class="thumb ph-pistachio"><svg class="ico"><use href="#i-user"/></svg></div>
        <div class="row-main user-meta"><h3>${esc(name)}</h3><p>Username: ${esc(user.username)}</p><small>Login terakhir: ${esc(signedIn)}</small></div>
        <span class="user-protected">${protectedUser ? 'Pengelola utama' : 'Admin'}</span>
        <div class="row-act">
          <button class="icon-btn" type="button" data-user-act="edit" aria-label="Edit ${esc(user.username)}"><svg class="ico"><use href="#i-edit"/></svg></button>
          <button class="icon-btn danger" type="button" data-user-act="delete" aria-label="Hapus ${esc(user.username)}" ${protectedUser ? 'disabled title="Akun pengelola utama tidak dapat dihapus"' : ''}><svg class="ico"><use href="#i-trash"/></svg></button>
        </div>
      </div>`;
    }).join('');
  }
  async function muatPengguna() {
    if (preview) {
      adminUsers = [];
      gambarPengguna();
      pesanPengguna('Pengelolaan akun memerlukan Supabase. Isi url, anon_key, service_role_key, dan admin_manager_email di config/secrets.php; pratinjau lokal tidak membuat atau menghapus akun login.', false);
      $('#form-user-create').querySelectorAll('input, button').forEach(el => { el.disabled = true; });
      return;
    }
    pesanPengguna('', false);
    $('#users-list').innerHTML = '<div class="card empty"><p>Memuat akun…</p></div>';
    $('#form-user-create').querySelectorAll('input, button').forEach(el => { el.disabled = true; });
    try {
      const result = await apiPengguna('GET', '', null);
      currentUserId = result.current_user_id || currentUserId;
      adminUsers = result.users || [];
      gambarPengguna();
      $('#form-user-create').querySelectorAll('input, button').forEach(el => { el.disabled = false; });
    } catch (error) {
      adminUsers = [];
      gambarPengguna();
      pesanPengguna(pesan(error), true);
      $('#form-user-create').querySelectorAll('input, button').forEach(el => { el.disabled = true; });
    }
  }
  function editPengguna(user) {
    editingUserId = user.id;
    $('#user-edit-username').value = user.username || '';
    $('#user-edit-name').value = user.name || '';
    $('#user-edit-password').value = '';
    setErr($('#user-edit-error'), '');
    $('#dlg-user').showModal();
  }
  $$('[data-nav]').forEach(b => b.addEventListener('click', () => buka(b.dataset.nav)));
  $$('dialog').forEach(d => {
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    $$('[data-close]', d).forEach(b => b.addEventListener('click', () => d.close()));
  });

  // ── Muat data ──────────────────────────────────────────
  async function muatSemua() {
    if (preview) {
      menuUsesFallback = true;
      menu = menuBawaan();
      posts = bacaPostsPratinjau();
      publicPosts = [];
      publicFallbackPosts = [];
      postsUseFallback = false;
      postsLoadError = '';
      try {
        publicPosts = await ambilArtikelPublik();
        postsUseFallback = publicPosts.length > 0;
        publicFallbackPosts = postsBawaanPublik(publicPosts);
      } catch (error) {
        postsLoadError = pesan(error);
        toast('Artikel publik tidak bisa dimuat: ' + postsLoadError, true);
      }
      postCategories = [...new Set([...posts, ...publicFallbackPosts].map(post => String(post.kategori || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'id'));
      const previewPosts = postCategory ? posts.filter(post => post.kategori === postCategory) : posts;
      postAllTotal = posts.length;
      postPublishedTotal = posts.filter(post => post.terbit).length;
      postTotal = previewPosts.length;
      if (postOffset >= postTotal && postOffset > 0) postOffset = Math.max(0, Math.ceil(postTotal / postLimit) - 1) * postLimit;
      settings = {};
      menuCategories = [...new Set(menu.map(item => item.kategori))];
      gambarRingkasan(); gambarMenu(); gambarPosts(); isiPengaturan();
      return;
    }
    let postQuery = sb.from('posts').select('*', { count: 'exact' })
      .order('created_at', { ascending: false }).order('id', { ascending: false });
    if (postCategory) postQuery = postQuery.eq('kategori', postCategory);
    const [m, p, s, categoriesResult, allPostsCount, publishedPostsCount] = await Promise.all([
      sb.from('menu_items').select('*').order('urutan').order('id'),
      postQuery.range(postOffset, postOffset + postLimit - 1),
      sb.from('settings').select('*'),
      sb.from('posts').select('kategori'),
      sb.from('posts').select('id', { count: 'exact', head: true }),
      sb.from('posts').select('id', { count: 'exact', head: true }).eq('terbit', true),
    ]);
    const gagal = m.error || p.error || s.error || allPostsCount.error || publishedPostsCount.error;
    if (gagal) toast('Gagal memuat data: ' + pesan(gagal) + ' (sudah menjalankan schema.sql?)', true);
    menuUsesFallback = !m.error && Array.isArray(m.data) && m.data.length === 0;
    menu = menuUsesFallback ? menuBawaan() : (m.data || []);
    posts = p.data || [];
    publicPosts = [];
    publicFallbackPosts = [];
    postsUseFallback = false;
    postTotal = p.count || 0;
    postAllTotal = allPostsCount.count || 0;
    postPublishedTotal = publishedPostsCount.count || 0;
    postsLoadError = p.error || allPostsCount.error || publishedPostsCount.error
      ? pesan(p.error || allPostsCount.error || publishedPostsCount.error)
      : '';
    if (!categoriesResult.error && Array.isArray(categoriesResult.data)) {
      postCategories = [...new Set(categoriesResult.data.map(post => String(post.kategori || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'id'));
    } else {
      postCategories = [...new Set(posts.map(post => String(post.kategori || '').trim()).filter(Boolean))];
      if (categoriesResult.error) toast('Kategori artikel tidak bisa dimuat: ' + pesan(categoriesResult.error), true);
    }
    if (!p.error && !publishedPostsCount.error && postPublishedTotal === 0) {
      try {
        publicPosts = await ambilArtikelPublik();
        postsUseFallback = publicPosts.length > 0;
        publicFallbackPosts = postsBawaanPublik(publicPosts);
        postCategories = [...new Set([...postCategories, ...publicFallbackPosts.map(post => String(post.kategori || '').trim()).filter(Boolean)])].sort((a, b) => a.localeCompare(b, 'id'));
      } catch (error) {
        postsLoadError = pesan(error);
        toast('Artikel publik tidak bisa dimuat: ' + postsLoadError, true);
      }
    }
    if (!p.error && postOffset >= postTotal && postOffset > 0) {
      postOffset = Math.max(0, Math.ceil(postTotal / postLimit) - 1) * postLimit;
      return muatSemua();
    }
    settings = Object.fromEntries((s.data || []).map(r => [r.key, r.value]));
    let savedCategories = [];
    if (settings.menu_categories) {
      try {
        const parsed = JSON.parse(settings.menu_categories);
        if (!Array.isArray(parsed) || parsed.some(category => typeof category !== 'string')) {
          throw new Error('Format kategori tersimpan tidak valid.');
        }
        savedCategories = parsed.map(category => category.trim()).filter(Boolean);
      } catch (error) {
        toast('Daftar kategori tidak bisa dibaca: ' + pesan(error), true);
      }
    }
    menuCategories = [...new Set([...savedCategories, ...menu.map(item => String(item.kategori || '').trim()).filter(Boolean)])];
    gambarRingkasan(); gambarMenu(); gambarPosts(); isiPengaturan();
  }

  // ── Ringkasan ──────────────────────────────────────────
  function gambarRingkasan() {
    const aktif = menu.filter(m => m.tersedia).length;
    const kat = menuCategories.length;
    const fallbackCount = postsUseFallback ? publicFallbackPosts.length : 0;
    const terbit = postPublishedTotal + fallbackCount;
    const totalPosts = postAllTotal + fallbackCount;
    $('#stats').innerHTML = `
      <div class="stat s1"><b>${aktif}</b><span>Menu aktif</span><small>${menu.length - aktif} disembunyikan · ${kat} kategori</small></div>
      <div class="stat s2"><b>${terbit}</b><span>Artikel terbit</span><small>${Math.max(0, totalPosts - terbit)} draf</small></div>
      <div class="stat s3"><b>${esc(settings.jam_buka || '—')}–${esc(settings.jam_tutup || '—')}</b><span>Jam buka (WIB)</span><small>Setiap hari</small></div>
      <div class="stat s4"><b style="font-size:1.4rem;line-height:1.2">${esc(settings.wa_number || '—')}</b><span>WhatsApp</span><small>Dipakai semua tombol chat</small></div>`;
  }

  // ── Menu ───────────────────────────────────────────────
  function gambarMenu() {
    const q = $('#menu-q').value.trim().toLowerCase();
    const selCat = $('#menu-cat');
    const cats = menuCategories;
    const pilih = selCat.value || 'Semua';
    selCat.innerHTML = ['Semua', ...cats].map(c => `<option${c === pilih ? ' selected' : ''}>${esc(c)}</option>`).join('');
    $('#kat-list').innerHTML = cats.map(c => `<option value="${esc(c)}">`).join('');
    const readOnlyMenu = preview || menuUsesFallback;
    $('#btn-seed').hidden = !menuUsesFallback;
    $('#btn-seed').disabled = preview;
    $('#btn-menu-new').disabled = readOnlyMenu;

    const tampil = menu.filter(m => (selCat.value === 'Semua' || m.kategori === selCat.value) && (!q || (m.nama + ' ' + m.deskripsi).toLowerCase().includes(q)));
    if (!menu.length) {
      $('#menu-list').innerHTML = `<div class="card empty"><h3>Belum ada menu</h3><p>Tambahkan menu pertama, atau impor daftar bawaan situs lalu isi harganya.</p></div>`;
      return;
    }
    if (!tampil.length) { $('#menu-list').innerHTML = `<div class="card empty"><p>Tidak ada menu yang cocok.</p></div>`; return; }

    const urut = [...new Set(menu.map(m => m.kategori))].filter(c => tampil.some(m => m.kategori === c));
    const note = menuUsesFallback
      ? `<p class="msg warn">${preview ? 'Pratinjau daftar menu bawaan situs; data belum disimpan.' : 'Daftar ini adalah menu bawaan situs. Impor ke Supabase untuk mengelola menu dari admin.'}</p>`
      : '';
    $('#menu-list').innerHTML = note + urut.map(c => {
      const warna = PH[cats.indexOf(c) % 3];
      const items = tampil.filter(m => m.kategori === c);
      return `<div class="group"><div class="group-head"><h2>${esc(c)}</h2><span class="count">${items.length} menu</span></div><div class="rows">${items.map(m => `
        <div class="row${m.tersedia ? '' : ' off'}" data-id="${m.id}">
          <div class="thumb ${warna}">${m.foto ? `<img alt="" loading="lazy" src="${esc(m.foto)}" onerror="this.remove()">` : `<svg class="ico"><use href="#${ICON[c] || 'i-utensils'}"/></svg>`}</div>
          <div class="row-main"><h3>${esc(m.nama)}${m.tag ? ` <span class="pill">${esc(m.tag)}</span>` : ''}${m.tersedia ? '' : ' <span class="pill draft">Disembunyikan</span>'}</h3>${m.deskripsi ? `<p>${esc(m.deskripsi)}</p>` : ''}</div>
          <span class="price${hargaTeks(m) ? '' : ' is-empty'}">${hargaTeks(m) || 'Rp —'}</span>
          <div class="row-act">
            <label class="switch" title="Tersedia"><input type="checkbox" data-act="toggle"${m.tersedia ? ' checked' : ''}${readOnlyMenu ? ' disabled' : ''} aria-label="Tersedia: ${esc(m.nama)}"><i></i></label>
            <button class="icon-btn" type="button" data-act="edit" aria-label="Ubah ${esc(m.nama)}"${readOnlyMenu ? ' disabled' : ''}><svg class="ico"><use href="#i-edit"/></svg></button>
            <button class="icon-btn danger" type="button" data-act="hapus" aria-label="Hapus ${esc(m.nama)}"${readOnlyMenu ? ' disabled' : ''}><svg class="ico"><use href="#i-trash"/></svg></button>
          </div>
        </div>`).join('')}</div></div>`;
    }).join('');
  }

  const mFoto = { foto: '' };
  const tampilFotoMenu = pasangFoto('m', mFoto);
  let mId = null;

  function bukaMenu(item) {
    mId = item ? item.id : null;
    $('#dlg-menu-title').textContent = item ? 'Ubah menu' : 'Tambah menu';
    $('#m-nama').value = item ? item.nama : '';
    $('#m-kategori').value = item ? item.kategori : ($('#menu-cat').value !== 'Semua' ? $('#menu-cat').value : '');
    $('#m-desk').value = item ? item.deskripsi : '';
    $('#m-harga').value = item ? item.harga : 0;
    $('#m-ice').value = item ? item.harga_ice : 0;
    $('#m-tag').value = item ? item.tag : '';
    $('#m-urutan').value = item ? item.urutan : (menu.reduce((a, m) => Math.max(a, m.urutan), 0) + 10);
    $('#m-tersedia').checked = item ? item.tersedia : true;
    mFoto.foto = item ? item.foto : '';
    tampilFotoMenu(); setErr($('#m-err'), '');
    $('#dlg-menu').showModal();
  }
  $('#btn-menu-new').addEventListener('click', () => bukaMenu(null));
  $('#menu-q').addEventListener('input', gambarMenu);
  $('#menu-cat').addEventListener('change', gambarMenu);
  $('#btn-category-new').addEventListener('click', () => {
    $('#category-name').value = '';
    setErr($('#category-error'), '');
    $('#dlg-category').showModal();
  });
  $('#form-category').addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('#category-name').value.trim();
    if (!name) return setErr($('#category-error'), 'Nama kategori wajib diisi.');
    if (name.length > 40) return setErr($('#category-error'), 'Nama kategori maksimal 40 karakter.');
    if (preview) return setErr($('#category-error'), 'Tambah kategori memerlukan koneksi Supabase.');
    if (menuCategories.some(category => category.toLowerCase() === name.toLowerCase())) {
      return setErr($('#category-error'), 'Kategori tersebut sudah ada.');
    }
    const button = $('#category-save');
    const nextCategories = [...menuCategories, name];
    button.disabled = true;
    setErr($('#category-error'), '');
    try {
      const { error } = await sb.from('settings').upsert({
        key: 'menu_categories',
        value: JSON.stringify(nextCategories),
      });
      if (error) throw error;
      menuCategories = nextCategories;
      settings.menu_categories = JSON.stringify(nextCategories);
      $('#dlg-category').close();
      toast('Kategori ditambahkan.');
      gambarRingkasan();
      gambarMenu();
    } catch (error) {
      setErr($('#category-error'), pesan(error));
    } finally {
      button.disabled = false;
    }
  });

  $('#form-menu').addEventListener('submit', async e => {
    e.preventDefault();
    const nama = $('#m-nama').value.trim(), kategori = $('#m-kategori').value.trim();
    if (!nama || !kategori) return setErr($('#m-err'), 'Nama dan kategori wajib diisi.');
    const row = {
      nama, kategori,
      deskripsi: $('#m-desk').value.trim(),
      harga: Math.max(0, parseInt($('#m-harga').value, 10) || 0),
      harga_ice: Math.max(0, parseInt($('#m-ice').value, 10) || 0),
      tag: $('#m-tag').value.trim(),
      foto: mFoto.foto,
      urutan: parseInt($('#m-urutan').value, 10) || 0,
      tersedia: $('#m-tersedia').checked,
    };
    const btn = $('#m-save'); btn.disabled = true; setErr($('#m-err'), '');
    const { error } = mId ? await sb.from('menu_items').update(row).eq('id', mId) : await sb.from('menu_items').insert(row);
    btn.disabled = false;
    if (error) return setErr($('#m-err'), pesan(error));
    $('#dlg-menu').close(); toast('Menu disimpan.'); await muatSemua();
  });

  $('#menu-list').addEventListener('click', async e => {
    if (preview || menuUsesFallback) return;
    const row = e.target.closest('.row'); if (!row) return;
    const item = menu.find(m => m.id === Number(row.dataset.id)); if (!item) return;
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'edit') bukaMenu(item);
    if (act === 'hapus' && confirm('Hapus "' + item.nama + '"? Tindakan ini tidak bisa dibatalkan.')) {
      const { error } = await sb.from('menu_items').delete().eq('id', item.id);
      if (error) return toast(pesan(error), true);
      toast('Menu dihapus.'); muatSemua();
    }
  });
  $('#menu-list').addEventListener('change', async e => {
    if (preview || menuUsesFallback) return;
    if (e.target.dataset.act !== 'toggle') return;
    const row = e.target.closest('.row'); const id = Number(row.dataset.id);
    const { error } = await sb.from('menu_items').update({ tersedia: e.target.checked }).eq('id', id);
    if (error) { e.target.checked = !e.target.checked; return toast(pesan(error), true); }
    toast(e.target.checked ? 'Menu ditampilkan.' : 'Menu disembunyikan.'); muatSemua();
  });

  $('#btn-seed').addEventListener('click', async () => {
    if (preview || !menuUsesFallback) return;
    if (!confirm('Impor ' + MENU_BAWAAN.length + ' menu Tatamu lengkap beserta harganya?')) return;
    const rows = MENU_BAWAAN.map((m, i) => ({ kategori: m[0], nama: m[1], deskripsi: m[2], tag: m[3], harga: m[4], harga_ice: m[5], foto: '', tersedia: true, urutan: (i + 1) * 10 }));
    const button = $('#btn-seed');
    button.disabled = true;
    try {
      const { error } = await sb.from('menu_items').insert(rows);
      if (error) return toast(pesan(error), true);
      toast('Menu bawaan diimpor.'); await muatSemua();
    } catch (error) {
      toast(pesan(error), true);
    } finally {
      button.disabled = preview || !menuUsesFallback;
    }
  });

  // ── Blog ───────────────────────────────────────────────
  function gambarPosts() {
    const categorySelect = $('#post-category');
    categorySelect.innerHTML = '<option value="">Semua kategori</option>' +
      postCategories.map(category => `<option value="${esc(category)}">${esc(category)}</option>`).join('');
    categorySelect.value = postCategory;
    $('#post-limit').value = String(postLimit);
    $('#post-offset').value = String(postOffset);
    $('#btn-post-seed').hidden = !postsUseFallback || preview;
    $('#btn-post-seed').disabled = preview;
    const filteredPreview = preview && postCategory ? posts.filter(post => post.kategori === postCategory) : posts;
    const pageTotal = preview ? filteredPreview.length : postTotal;
    const pagePosts = preview ? filteredPreview.slice(postOffset, postOffset + postLimit) : posts;
    const fallbackVisible = postsUseFallback
      ? publicFallbackPosts.filter(post => !postCategory || post.kategori === postCategory)
      : [];
    $('#post-page-info').textContent = pageTotal
      ? `${postOffset + 1}–${Math.min(postOffset + postLimit, pageTotal)} dari ${pageTotal}`
      : '0 artikel tersimpan';
    $('#post-prev').disabled = postOffset <= 0;
    $('#post-next').disabled = postOffset + postLimit >= pageTotal;
    $('#post-offset-apply').disabled = !preview && !!postsLoadError;

    const renderRows = items => `<div class="rows">${items.map((p, i) => `
      <div class="row${p.terbit ? '' : ' off'}" data-id="${p.id}">
        <div class="thumb ${PH[i % 3]}">${p.foto ? `<img alt="" loading="lazy" src="${esc(p.foto)}" onerror="this.remove()">` : '<svg class="ico"><use href="#i-file"/></svg>'}</div>
        <div class="row-main"><h3>${esc(p.judul)} <span class="pill ${p.terbit ? 'live' : 'draft'}">${p.terbit ? 'Terbit' : 'Draf'}</span>${p.kategori ? ` <span class="pill">${esc(p.kategori)}</span>` : ''}</h3><p>${esc(p.ringkasan || 'Tanpa ringkasan')}</p></div>
        <span class="price is-empty">${esc(new Date(p.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }))}</span>
        <div class="row-act">
          ${p.terbit && !preview ? `<a class="icon-btn" href="${esc(SITE)}/blog.php#post-${esc(p.slug)}" target="_blank" rel="noopener" aria-label="Lihat di situs"><svg class="ico"><use href="#i-ext"/></svg></a>` : ''}
          <button class="icon-btn" type="button" data-act="edit" aria-label="Ubah ${esc(p.judul)}"${p._publicFallback ? ' disabled' : ''}><svg class="ico"><use href="#i-edit"/></svg></button>
          <button class="icon-btn danger" type="button" data-act="hapus" aria-label="Hapus ${esc(p.judul)}"${p._publicFallback ? ' disabled' : ''}><svg class="ico"><use href="#i-trash"/></svg></button>
        </div>
      </div>`).join('')}</div>`;
    const fallbackBlock = fallbackVisible.length
      ? `<div class="group"><div class="group-head"><h2>Artikel di situs publik</h2><span class="count">${fallbackVisible.length} artikel</span></div><p class="msg warn">${preview ? 'Pratinjau artikel bawaan blog publik; data ini belum tersimpan.' : 'Artikel bawaan ini belum tersimpan di Supabase. Impor agar bisa dikelola di admin.'}</p>${renderRows(fallbackVisible)}</div>`
      : '';
    const savedBlock = pagePosts.length
      ? renderRows(pagePosts)
      : `<div class="card empty"><h3>${postsLoadError ? 'Gagal memuat artikel' : 'Belum ada artikel tersimpan'}</h3><p>${postsLoadError ? `Artikel tidak bisa dimuat: ${esc(postsLoadError)}` : 'Belum ada artikel tersimpan pada kategori ini.'}</p></div>`;
    const loadNote = postsLoadError && pagePosts.length
      ? `<p class="msg warn">Artikel tidak bisa dimuat sepenuhnya: ${esc(postsLoadError)}</p>`
      : '';
    $('#post-list').innerHTML = loadNote + fallbackBlock + savedBlock;
  }

  $('#post-category').addEventListener('change', async e => {
    postCategory = e.target.value;
    postOffset = 0;
    await muatSemua();
  });
  $('#post-limit').addEventListener('change', async e => {
    postLimit = Math.max(1, parseInt(e.target.value, 10) || 10);
    postOffset = 0;
    await muatSemua();
  });
  $('#post-offset-apply').addEventListener('click', async () => {
    postOffset = Math.max(0, parseInt($('#post-offset').value, 10) || 0);
    await muatSemua();
  });
  $('#post-prev').addEventListener('click', async () => {
    if (postOffset <= 0) return;
    postOffset = Math.max(0, postOffset - postLimit);
    await muatSemua();
  });
  $('#post-next').addEventListener('click', async () => {
    if (postOffset + postLimit >= postTotal) return;
    postOffset += postLimit;
    await muatSemua();
  });

  $('#btn-post-new').addEventListener('click', e => {
    if (!preview && (postsUseFallback || postsLoadError)) {
      e.preventDefault();
      toast(postsUseFallback
        ? 'Impor artikel publik terlebih dahulu agar artikel bawaan tetap tampil di situs.'
        : 'Artikel publik belum bisa dipastikan. Periksa koneksi sebelum membuat artikel baru.');
    }
  });
  $('#btn-post-seed').addEventListener('click', async () => {
    if (preview || !postsUseFallback || !publicPosts.length) return;
    if (!confirm('Impor ' + publicPosts.length + ' artikel dari blog publik ke Supabase? Jika slug artikel sudah dipakai draf, slug artikel publik akan disesuaikan agar draf tidak tertimpa.')) return;
    const now = Date.now();
    const button = $('#btn-post-seed');
    button.disabled = true;
    try {
      const { data: existingPosts, error: existingPostsError } = await sb.from('posts').select('slug');
      if (existingPostsError) throw existingPostsError;
      const usedSlugs = new Set((existingPosts || []).map(post => post.slug));
    const rows = publicPosts.map((post, index) => {
      const createdAt = new Date(now - index * 1000).toISOString();
      const baseSlug = post.slug + '-publik';
      let slug = post.slug;
      if (usedSlugs.has(slug)) {
        slug = baseSlug;
        let suffix = 2;
        while (usedSlugs.has(slug)) slug = baseSlug + '-' + suffix++;
      }
      usedSlugs.add(slug);
      return {
        slug,
        judul: post.judul,
        kategori: post.kategori,
        ringkasan: post.ringkasan,
        foto: post.foto,
        menit_baca: post.menit_baca,
        isi: post.isi,
        terbit: true,
        created_at: createdAt,
        updated_at: createdAt,
      };
    });
      const { error } = await sb.from('posts').insert(rows);
      if (error) return toast(pesan(error), true);
      postOffset = 0;
      toast('Artikel publik diimpor.'); await muatSemua();
    } catch (error) {
      toast(pesan(error), true);
    } finally {
      button.disabled = preview || !postsUseFallback;
    }
  });

  $('#post-list').addEventListener('click', async e => {
    const row = e.target.closest('.row'); if (!row) return;
    const p = posts.find(x => x.id === Number(row.dataset.id)); if (!p) return;
    if (p._publicFallback) return;
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'edit') {
      location.href = 'editor.php?id=' + encodeURIComponent(p.id);
      return;
    }
    if (act === 'hapus' && confirm('Hapus artikel "' + p.judul + '"? Tindakan ini tidak bisa dibatalkan.')) {
      if (preview) {
        const next = posts.filter(item => item.id !== p.id);
        if (!simpanPostsPratinjau(next)) return;
        posts = next;
        toast('Artikel pratinjau dihapus.');
        await muatSemua();
        return;
      }
      const { error } = await sb.from('posts').delete().eq('id', p.id);
      if (error) return toast(pesan(error), true);
      toast('Artikel dihapus.'); muatSemua();
    }
  });

  $('#form-user-create').addEventListener('submit', async e => {
    e.preventDefault();
    const username = $('#user-new-username').value.trim().toLowerCase();
    const name = $('#user-new-name').value.trim();
    const password = $('#user-new-password').value;
    setErr($('#user-create-error'), '');
    if (!username || !name) return setErr($('#user-create-error'), 'Username dan nama wajib diisi.');
    if (password.length < 8) return setErr($('#user-create-error'), 'Password minimal 8 karakter.');
    const button = $('#user-create-submit');
    button.disabled = true;
    try {
      await apiPengguna('POST', '', { username, name, password });
      $('#form-user-create').reset();
      toast('Akun admin ditambahkan.');
      await muatPengguna();
    } catch (error) {
      setErr($('#user-create-error'), pesan(error));
    } finally {
      button.disabled = false;
    }
  });
  $('#users-list').addEventListener('click', async e => {
    const row = e.target.closest('[data-user-id]');
    const action = e.target.closest('[data-user-act]')?.dataset.userAct;
    if (!row || !action) return;
    const user = adminUsers.find(item => item.id === row.dataset.userId);
    if (!user) return;
    if (action === 'edit') return editPengguna(user);
    if (action === 'delete' && !user.protected && user.id !== currentUserId
      && confirm('Hapus akun "' + user.username + '"? Akun ini tidak bisa login lagi.')) {
      try {
        await apiPengguna('DELETE', '?id=' + encodeURIComponent(user.id), null);
        toast('Akun admin dihapus.');
        await muatPengguna();
      } catch (error) {
        pesanPengguna(pesan(error), true);
      }
    }
  });
  $('#form-user-edit').addEventListener('submit', async e => {
    e.preventDefault();
    const username = $('#user-edit-username').value.trim().toLowerCase();
    const name = $('#user-edit-name').value.trim();
    const password = $('#user-edit-password').value;
    setErr($('#user-edit-error'), '');
    if (!username) return setErr($('#user-edit-error'), 'Username wajib diisi.');
    if (!name) return setErr($('#user-edit-error'), 'Nama wajib diisi.');
    if (password && password.length < 8) return setErr($('#user-edit-error'), 'Password baru minimal 8 karakter.');
    const button = $('#user-edit-submit');
    button.disabled = true;
    try {
      await apiPengguna('PUT', '?id=' + encodeURIComponent(editingUserId), { username, name, password });
      $('#dlg-user').close();
      toast(password ? 'Username, nama, dan password akun diperbarui.' : 'Username dan nama akun diperbarui.');
      await muatPengguna();
    } catch (error) {
      setErr($('#user-edit-error'), pesan(error));
    } finally {
      button.disabled = false;
    }
  });

  // ── Pengaturan ─────────────────────────────────────────
  function isiPengaturan() {
    $('#set-wa').value = settings.wa_number || '';
    $('#set-buka').value = settings.jam_buka || '';
    $('#set-tutup').value = settings.jam_tutup || '';
  }
  $('#form-settings').addEventListener('submit', async e => {
    e.preventDefault();
    const wa = $('#set-wa').value.replace(/\D/g, '');
    const buka = parseInt($('#set-buka').value, 10), tutup = parseInt($('#set-tutup').value, 10);
    if (!/^62\d{8,13}$/.test(wa)) return toast('Nomor WhatsApp harus diawali 62 (mis. 6282137505030).', true);
    if (!(buka >= 0 && buka <= 23 && tutup >= 1 && tutup <= 24 && tutup > buka)) return toast('Jam buka/tutup tidak valid.', true);
    const { error } = await sb.from('settings').upsert([
      { key: 'wa_number', value: wa }, { key: 'jam_buka', value: String(buka) }, { key: 'jam_tutup', value: String(tutup) },
    ]);
    if (error) return toast(pesan(error), true);
    toast('Pengaturan disimpan.'); muatSemua();
  });
  // ── Login / sesi ───────────────────────────────────────
  async function masuk(session) {
    currentUserId = session.user.id || '';
    const userMetadata = session.user.user_metadata || {};
    $('#user-email').textContent = userMetadata.name || userMetadata.full_name || userMetadata.username || session.user.email || '';
    tampilkan('app');
    buka(location.hash.slice(1));
    await muatSemua();
  }
  function init() {
    $$('[data-site]').forEach(l => {
      if (cfg.siteUrl && /^https?:\/\//i.test(cfg.siteUrl)) l.href = SITE;
      else if (preview && isLocal) l.href = SITE + '/index.php';
      else l.hidden = true;
    });
    if (preview) {
      document.body.classList.add('preview-mode');
      $('#preview-banner').hidden = false;
      $('#user-email').textContent = 'Pratinjau lokal · hanya lihat';
      $('#btn-logout').hidden = true;
      ['#btn-menu-new', '#btn-seed', '#btn-category-new'].forEach(s => { $(s).disabled = true; });
      $$('#form-settings input, #form-settings button, #form-menu button[type="submit"]')
        .forEach(el => { el.disabled = true; });
      tampilkan('app');
      buka(location.hash.slice(1));
      muatSemua();
      return;
    }
    if (!configured || !window.supabase) {
      location.replace('login.php');
      return;
    }
    sb = window.supabase.createClient(cfg.url, cfg.anonKey);
    sb.auth.getSession().then(({ data }) => data.session ? masuk(data.session) : location.replace('login.php'));
    sb.auth.onAuthStateChange(ev => { if (ev === 'SIGNED_OUT') location.replace('login.php'); });
  }
  $('#btn-logout').addEventListener('click', async () => {
    if (sb) await sb.auth.signOut();
    location.replace('login.php');
  });
  $$('[data-password-toggle]').forEach(button => button.addEventListener('click', () => {
    const control = button.closest('.password-control');
    const input = control.querySelector('input');
    const icon = button.querySelector('use');
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    button.setAttribute('aria-pressed', String(visible));
    button.setAttribute('aria-label', visible ? 'Sembunyikan sandi' : 'Tampilkan sandi');
    icon.setAttribute('href', visible ? '#i-eye-off' : '#i-eye');
  }));
  window.addEventListener('hashchange', () => { if (!$('#view-app').hidden) buka(location.hash.slice(1)); });

  init();
})();
