const APP = {
  saveUser(username, role) {
    localStorage.setItem('username', username);
    localStorage.setItem('role', role);
  },

  getUsername() {
    return localStorage.getItem('username') || '';
  },

  getRole() {
    return localStorage.getItem('role') || '';
  },

  login(role, redirectPage) {
    const username = document.getElementById('loginUser')?.value.trim() || '';
    if (!username) {
      alert('Vui lòng nhập tên đăng nhập.');
      return;
    }
    this.saveUser(username, role);
    window.location.href = redirectPage;
  },

  register(role, redirectPage) {
    const username = document.getElementById('registerUser')?.value.trim() || '';
    if (!username) {
      alert('Vui lòng nhập tên đăng nhập.');
      return;
    }
    this.saveUser(username, role);
    window.location.href = redirectPage;
  },

  updateProfileName(selector = '#userProfileBtn span') {
    const element = document.querySelector(selector);
    if (!element) return;
    const username = this.getUsername();
    element.textContent = username || 'Người dùng';
  },

  updateGreeting(selector = '#greeting') {
    const element = document.querySelector(selector);
    if (!element) return;
    const username = this.getUsername();
    element.innerHTML = username
      ? `Xin chào, <span class="gradient-name">${username}</span>!`
      : 'Xin chào!';
  },

  goHome() {
    const role = this.getRole();
    if (role === 'teacher') {
      window.location.href = '../teacher/trangchugiaovien.html';
    } else {
      window.location.href = '../student/trangchu.html';
    }
  },

  logout() {
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    localStorage.removeItem('selectedClassCode');
    window.location.href = '../banlaai.html';
  }
};

document.addEventListener('DOMContentLoaded', () => {
  APP.updateProfileName();
  APP.updateGreeting();
});
