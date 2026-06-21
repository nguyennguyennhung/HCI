// dangky.page.js
async function register() {
  const username = document.getElementById('registerUser').value.trim();
  const password = document.getElementById('registerPass')?.value.trim() || '123'; // fallback if no password field yet
  const errorEl  = document.getElementById('register-error');

  if (errorEl) errorEl.style.display = 'none';

  if (!username) {
    UI.toast('Vui lòng nhập tên đăng nhập.', 'warning');
    return;
  }

  const btn = document.getElementById('registerBtn') || document.querySelector('button');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Đang xử lý...';
  }
  UI.showLoading('Đang tạo tài khoản...');

  try {
    // API đăng ký
    await API.auth.register({ username, password });
    
    // Đăng ký xong tự động đăng nhập luôn
    const result = await API.auth.loginStudent({ username, password });
    Auth.saveToken(result.token);
    Auth.saveUser(result.user);

    UI.toast(`Đăng ký thành công! Chào mừng ${result.user.fullName}.`, 'success');
    setTimeout(() => {
      window.location.href = '../student/trangchu.html';
    }, 800);
  } catch (err) {
    if (errorEl) {
      errorEl.textContent = err.message || 'Lỗi đăng ký.';
      errorEl.style.display = 'block';
    } else {
      UI.toast(err.message, 'error');
    }
    UI.hideLoading();
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Đăng ký';
    }
  }
}

document.getElementById('registerUser')?.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') register();
});
