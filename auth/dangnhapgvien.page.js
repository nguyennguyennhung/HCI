// dangnhapgvien.page.js
async function login() {
  const username = document.getElementById('loginUser').value.trim();
  const password = document.getElementById('loginPass').value.trim();
  const errorEl  = document.getElementById('login-error');

  if (errorEl) errorEl.style.display = 'none';

  if (!username || !password) {
    UI.toast('Vui lòng nhập tên đăng nhập và mật khẩu.', 'warning');
    return;
  }

  const btn = document.getElementById('loginBtn') || document.querySelector('button');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Đang xử lý...';
  }
  UI.showLoading('Đang đăng nhập...');

  try {
    const result = await API.auth.loginTeacher({ username, password });
    Auth.saveToken(result.token);
    Auth.saveUser(result.user);

    UI.toast(`Xin chào, Giáo viên ${result.user.fullName}!`, 'success');
    setTimeout(() => {
      window.location.href = '../teacher/trangchugiaovien.html';
    }, 800);
  } catch (err) {
    if (errorEl) {
      errorEl.textContent = err.message || 'Lỗi đăng nhập.';
      errorEl.style.display = 'block';
    } else {
      UI.toast(err.message, 'error');
    }
    UI.hideLoading();
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Đăng nhập';
    }
  }
}

document.getElementById('loginPass')?.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') login();
});
document.getElementById('loginUser')?.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') document.getElementById('loginPass')?.focus();
});
