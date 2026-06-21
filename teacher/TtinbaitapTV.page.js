function toggleLibrary(e) {
    e.stopPropagation();
    const menu = document.getElementById('dropdownMenu');
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
  }

  function goHome() {
    window.location.href = '../student/trangchu.html';
  }

  function goClass() {
    window.location.href = "../student/Dsachlophoc.html";
}

// THÃŠM ÄOáº N NÃ€Y
const userName = localStorage.getItem("username") || "NPN";
const profileNameBtn = document.querySelector('#userProfileBtn span');
if (profileNameBtn) {
    profileNameBtn.textContent = userName;
}


  function goToLibrary() {
    window.location.href = 'ThuvienDSL.html';
  }

  function goClass() {
      window.location.href = "../student/Dsachlophoc.html"; // â† Trá» Ä‘áº¿n trang lá»›p há»c báº¡n Ä‘ã tạo
  }

  function doQuiz() {
    window.location.href = '../student/lambaithuvien.html';
  }

  function editQuiz() {
     window.location.href = 'Suabaitap.html';
  }

  function showDeleteModal() {
    document.getElementById('deleteModal').classList.add('show');
  }

  function closeDeleteModal() {
    document.getElementById('deleteModal').classList.remove('show');
  }

  function confirmDelete() {
    alert("ÄÃ£ xÃ³a thÃ nh cÃ´ng!");
    window.location.href = 'ThuvienDSL.html';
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
