function toggleLibrary(e) {
    e.stopPropagation();
    const menu = document.getElementById('dropdownMenu');
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
  }

  function goHome() {
    window.location.href = 'trangchu.html';
  }

  function goClass() {
    window.location.href = "Dsachlophoc.html";
}

// THÃŠM ÄOáº N NÃ€Y
const userName = localStorage.getItem("username") || "NPN";
const profileNameBtn = document.querySelector('#userProfileBtn span');
if (profileNameBtn) {
    profileNameBtn.textContent = userName;
}


  function goToLibrary() {
    window.location.href = '../teacher/ThuvienDSL.html';
  }

  function goClass() {
      window.location.href = "Dsachlophoc.html"; // â† Trá» Ä‘áº¿n trang lá»›p há»c báº¡n Ä‘ã tạo
  }

  function doQuiz() {
    window.location.href = 'lambaithuvien.html';
  }

  function editQuiz() {
     window.location.href = '../teacher/Suabaitap.html';
  }

  

  

  // Close dropdown when clicking outside
  document.addEventListener('click', function(e) {
    const lib = document.getElementById('libraryBtn');
    const menu = document.getElementById('dropdownMenu');
    if (!lib.contains(e.target)) {
      menu.style.display = 'none';
    }
  });

  // Close modal when clicking outside
  document.getElementById('deleteModal').addEventListener('click', function(e) {
    if (e.target === this) {
      closeDeleteModal();
    }
  });
