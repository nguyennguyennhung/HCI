// dangkygiaovien.page.js
async function register() {
  const username = document.getElementById('registerUser').value.trim();
  const password = document.getElementById('registerPass')?.value.trim() || '123'; // fallback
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
  UI.showLoading('Đang tạo tài khoản giáo viên...');

  try {
    // API đăng ký giáo viên
    await API.auth.registerTeacher({ username, password });
    
    // Tự động đăng nhập
    const result = await API.auth.loginTeacher({ username, password });
    Auth.saveToken(result.token);
    Auth.saveUser(result.user);

    UI.toast(`Đăng ký thành công! Kính chào Thầy/Cô ${result.user.fullName}.`, 'success');
    setTimeout(() => {
      window.location.href = '../teacher/trangchugiaovien.html';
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
