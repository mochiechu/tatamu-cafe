(function () {
  const cfg = window.TATAMU_CONFIG || {};
  const $ = selector => document.querySelector(selector);
  const local = ['localhost', '127.0.0.1', '::1'].includes(location.hostname);
  const configured = !!(cfg.url && cfg.anonKey && !/YOUR-PROJECT|YOUR_SUPABASE|PLACEHOLDER/i.test(cfg.url + ' ' + cfg.anonKey));
  const siteHome = $('#site-home');
  const message = $('#login-message');
  const button = $('#login-btn');
  const passwordChangeToggle = $('#toggle-password-change');
  const passwordChangeForm = $('#form-password-change');

  if (siteHome && cfg.siteUrl && /^https?:\/\//i.test(cfg.siteUrl)) siteHome.href = cfg.siteUrl;

  function showMessage(text, success = false) {
    message.textContent = text;
    message.hidden = !text;
    message.classList.toggle('warn', !success);
    message.classList.toggle('success', success);
  }

  passwordChangeToggle.addEventListener('click', () => {
    const expanded = passwordChangeToggle.getAttribute('aria-expanded') === 'true';
    passwordChangeToggle.setAttribute('aria-expanded', String(!expanded));
    passwordChangeForm.hidden = expanded;
    if (!expanded) $('#change-username').focus();
    else passwordChangeForm.reset();
  });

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
    passwordChangeToggle.hidden = true;
    passwordChangeForm.querySelectorAll('input, button').forEach(element => { element.disabled = true; });
    if (!window.supabase) showMessage('Library login gagal dimuat. Periksa koneksi internet, lalu muat ulang halaman.');
    else if (!configured) showMessage('Konfigurasi Supabase belum diisi dengan URL dan anon key yang benar.');
    return;
  }

  const supabase = window.supabase.createClient(cfg.url, cfg.anonKey);

  async function verifikasiAkun(username, password) {
    const response = await fetch('api/admin-login.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    let result;
    try { result = await response.json(); }
    catch (error) { throw new Error('Respons login tidak valid.'); }
    if (!response.ok) throw new Error(result.error || 'Username atau password salah.');
    return result;
  }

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
      const result = await verifikasiAkun($('#login-username').value.trim(), $('#login-pass').value);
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

  passwordChangeForm.addEventListener('submit', async event => {
    event.preventDefault();
    const errorBox = $('#change-password-err');
    const username = $('#change-username').value.trim();
    const currentPassword = $('#change-current-password').value;
    const newPassword = $('#change-new-password').value;
    const confirmation = $('#change-confirm-password').value;
    errorBox.textContent = '';
    errorBox.hidden = true;
    if (!username || !currentPassword) {
      errorBox.textContent = 'Username dan password lama wajib diisi.';
      errorBox.hidden = false;
      return;
    }
    if (newPassword.length < 8) {
      errorBox.textContent = 'Password baru minimal 8 karakter.';
      errorBox.hidden = false;
      return;
    }
    if (newPassword !== confirmation) {
      errorBox.textContent = 'Ulangan password baru tidak cocok.';
      errorBox.hidden = false;
      return;
    }
    if (newPassword === currentPassword) {
      errorBox.textContent = 'Password baru harus berbeda dari password lama.';
      errorBox.hidden = false;
      return;
    }

    const changeButton = $('#change-password-btn');
    changeButton.disabled = true;
    changeButton.textContent = 'Memverifikasi…';
    try {
      const result = await verifikasiAkun(username, currentPassword);
      const { error: sessionError } = await supabase.auth.setSession({
        access_token: result.access_token,
        refresh_token: result.refresh_token,
      });
      if (sessionError) throw new Error('Gagal memverifikasi sesi: ' + sessionError.message);
      let updateError = null;
      try {
        const result = await supabase.auth.updateUser({ password: newPassword });
        updateError = result.error;
      } catch (error) {
        updateError = error;
      }
      const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' });
      if (updateError) {
        if (signOutError) throw new Error(updateError.message + ' Sesi sementara tidak dapat dibersihkan: ' + signOutError.message);
        throw updateError;
      }
      if (signOutError) throw new Error('Password berhasil diganti, tetapi sesi sementara tidak dapat dibersihkan: ' + signOutError.message);
      passwordChangeForm.reset();
      passwordChangeForm.hidden = true;
      passwordChangeToggle.setAttribute('aria-expanded', 'false');
      showMessage('Password berhasil diganti. Silakan masuk memakai password baru.', true);
    } catch (error) {
      errorBox.textContent = error.message || 'Password tidak berhasil diganti.';
      errorBox.hidden = false;
    } finally {
      changeButton.disabled = false;
      changeButton.textContent = 'Simpan password baru';
    }
  });
})();
