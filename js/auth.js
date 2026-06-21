// ============================================================
// js/auth.js — Quản lý JWT Token & Session
// Dự án: Quiz Ngoại Ngữ - HCI
// ============================================================

const Auth = (() => {
  const TOKEN_KEY = 'hci_access_token';
  const USER_KEY  = 'hci_user_info';

  // ──────────────────────────────────────────
  // LƯU / ĐỌC TOKEN & THÔNG TIN USER
  // ──────────────────────────────────────────

  function saveToken(token) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  function saveUser(userInfo) {
    // userInfo = { id, username, role, email, ... }
    localStorage.setItem(USER_KEY, JSON.stringify(userInfo));
  }

  function getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  function getUser() {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  function getUsername() {
    return getUser()?.username ?? localStorage.getItem('username') ?? '';
  }

  function getRole() {
    return getUser()?.role ?? localStorage.getItem('role') ?? null;
  }

  // ──────────────────────────────────────────
  // KIỂM TRA TOKEN HỢP LỆ (decode JWT)
  // ──────────────────────────────────────────

  function isTokenExpired() {
    const token = getToken();
    if (!token) return true;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return Date.now() / 1000 > payload.exp;
    } catch {
      return true;
    }
  }

  function isLoggedIn() {
    return !!getToken() && !isTokenExpired();
  }

  // ──────────────────────────────────────────
  // BẢO VỆ TRANG — Gọi ở đầu mỗi page .js
  // ──────────────────────────────────────────

  function requireAuth(redirectTo = 'banlaai.html') {
    if (!isLoggedIn()) {
      window.location.href = redirectTo;
      return false;
    }
    return true;
  }

  function requireRole(role, redirectTo = 'banlaai.html') {
    if (!requireAuth(redirectTo)) return false;
    if (getRole() !== role) {
      window.location.href = redirectTo;
      return false;
    }
    return true;
  }

  // ──────────────────────────────────────────
  // ĐĂNG XUẤT
  // ──────────────────────────────────────────

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    // Xóa các key cũ để tương thích ngược
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    localStorage.removeItem('selectedClassCode');
    window.location.href = 'banlaai.html';
  }

  // ──────────────────────────────────────────
  // TIỆN ÍCH UI (tương thích với app.js cũ)
  // ──────────────────────────────────────────

  function updateProfileName(selector = '#userProfileBtn span') {
    const element = document.querySelector(selector);
    if (!element) return;
    element.textContent = getUsername() || 'Người dùng';
  }

  function updateGreeting(selector = '#greeting') {
    const element = document.querySelector(selector);
    if (!element) return;
    const username = getUsername();
    element.innerHTML = username
      ? `Xin chào, <span class="gradient-name">${username}</span>!`
      : 'Xin chào!';
  }

  function goHome() {
    const role = getRole();
    window.location.href = role === 'teacher'
      ? 'trangchugiaovien.html'
      : 'trangchu.html';
  }

  return {
    saveToken, saveUser,
    getToken, getUser, getUsername, getRole,
    isLoggedIn, isTokenExpired,
    requireAuth, requireRole,
    logout, updateProfileName, updateGreeting, goHome,
  };
})();
