// dangnhap.page.js — Xử lý đăng nhập học sinh
// Dependency: js/auth.js, js/ui.js, js/api.js

// ──────────────────────────────────────────
// HÀM ĐĂNG NHẬP CHÍNH
// ──────────────────────────────────────────
async function login() {
  const username = document.getElementById('loginUser').value.trim();
  const password = document.getElementById('loginPass').value.trim();
  const errorEl = document.getElementById('login-error');

  // Reset thông báo lỗi
  errorEl.style.display = 'none';

  if (!username || !password) {
    UI.toast('Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.', 'warning');
    return;
  }

  // Đổi trạng thái nút khi đang xử lý
  const btn = document.getElementById('loginBtn');
  btn.disabled = true;
  btn.textContent = 'Đang đăng nhập...';

  UI.showLoading('Đang đăng nhập...');

  try {
    // Gọi API đăng nhập (thay alert() cũ)
    const result = await API.auth.loginStudent({ username, password });

    // Lưu JWT token và thông tin user
    Auth.saveToken(result.token);
    Auth.saveUser(result.user);

    UI.toast(`Chào mừng ${result.user.username}! 🎉`, 'success');
    setTimeout(() => {
      window.location.href = '../student/trangchu.html';
    }, 800);

  } catch (err) {
    // Hiển thị lỗi inline trong form (không dùng alert)
    errorEl.textContent = err.message || 'Tên đăng nhập hoặc mật khẩu không đúng.';
    errorEl.style.display = 'block';
    UI.hideLoading();

    btn.disabled = false;
    btn.textContent = 'Đăng nhập';
  }
}

// ──────────────────────────────────────────
// SỰ KIỆN
// ──────────────────────────────────────────
document.getElementById('loginPass')?.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') login();
});

document.getElementById('loginUser')?.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') document.getElementById('loginPass')?.focus();
});
