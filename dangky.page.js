function register() {
      const username = document.getElementById('registerUser').value.trim();
      if (!username) {
        alert('Vui lòng nhập tên đăng nhập.');
        return;
      }

      localStorage.setItem('username', username);
      localStorage.setItem('role', 'student');
      window.location.href = 'trangchu.html';
    }
