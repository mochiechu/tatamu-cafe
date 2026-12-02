(function () {
  const cfg = window.TATAMU_CONFIG || {};
  const $ = selector => document.querySelector(selector);
  const local = ['localhost', '127.0.0.1', '::1'].includes(location.hostname);
  const configured = !!(cfg.url && cfg.anonKey && !/YOUR-PROJECT|YOUR_SUPABASE|PLACEHOLDER/i.test(cfg.url + ' ' + cfg.anonKey));
  const siteHome = $('#site-home');
  const message = $('#login-message');
  const button = $('#login-btn');

  if (siteHome && cfg.siteUrl && /^https?:\/\//i.test(cfg.siteUrl)) siteHome.href = cfg.siteUrl;

  function showMessage(text) {
    message.textContent = text;
    message.hidden = !text;
  }

  document.querySelectorAll('[data-password-toggle]').forEach(button => button.addEventListener('click', () => {
    const control = button.closest('.password-control');
    const input = control.querySelector('input');
    const icon = button.querySelector('use');
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    button.setAttribute('aria-pressed', String(visible));
    button.setAttribute('aria-label', visible ? 'Sembunyikan sandi' : 'Tampilkan sandi');
    icon.setAttribute('href', visible ? '#i-eye-off' : '#i-eye');
  }));

  if (local && (!configured || !window.supabase)) {
    $('#local-preview').hidden = false;
    showMessage('Login belum tersambung. Pratinjau lokal dapat dibuka tanpa menyimpan ke database.');
  }
  if (!configured || !window.supabase) {
    button.disabled = true;
    if (!window.supabase) showMessage('Library login gagal dimuat. Periksa koneksi internet, lalu muat ulang halaman.');
    else if (!configured) showMessage('Konfigurasi Supabase belum diisi dengan URL dan anon key yang benar.');
    return;
  }

  const supabase = window.supabase.createClient(cfg.url, cfg.anonKey);
  supabase.auth.getSession().then(({ data, error }) => {
    if (error) return showMessage('Gagal memeriksa sesi: ' + error.message);
    if (data.session) location.replace('index.php');
  });

  $('#form-login').addEventListener('submit', async event => {
    event.preventDefault();
    const errorBox = $('#login-err');
    errorBox.textContent = '';
    errorBox.hidden = true;
    button.disabled = true;
    button.textContent = 'Masuk…';
    try {
      const response = await fetch('api/admin-login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: $('#login-username').value.trim(),
          password: $('#login-pass').value,
        }),
      });
      let result;
      try { result = await response.json(); }
      catch (error) { throw new Error('Respons login tidak valid.'); }
      if (!response.ok) throw new Error(result.error || 'Username atau password salah.');
      const { error } = await supabase.auth.setSession({
        access_token: result.access_token,
        refresh_token: result.refresh_token,
      });
      if (error) throw new Error('Gagal membuat sesi login: ' + error.message);
      location.replace('index.php');
    } catch (error) {
      errorBox.textContent = error.message || 'Username atau password salah.';
      errorBox.hidden = false;
    } finally {
      button.disabled = false;
      button.textContent = 'Masuk';
    }
  });
})();
