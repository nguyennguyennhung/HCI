function login() {
      const username = document.getElementById('loginUser').value.trim();
      if (!username) {
        alert('Vui lòng nhập tên đăng ký.');
        return;
      }

      localStorage.setItem('username', username);
      localStorage.setItem('role', 'student');
      window.location.href = 'trangchu.html';
    }
