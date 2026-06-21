// Biáº¿n lÆ°u tháº» card Ä‘ang muá»‘n xóa
  let quizCardToDelete = null;

  // ==================== MODAL XÃ“A ====================
  function showDeleteModal(btn) {
    quizCardToDelete = btn.closest('.quiz-card');
    document.getElementById('confirmDeleteModal').classList.add('show');
  }

  function hideDeleteModal() {
    document.getElementById('confirmDeleteModal').classList.remove('show');
    quizCardToDelete = null;
  }

  function showSuccessModal() {
    document.getElementById('successModal').classList.add('show');
    setTimeout(() => {
      document.getElementById('successModal').classList.remove('show');
    }, 1500);
  }

  document.getElementById('confirmDeleteBtn').addEventListener('click', function () {
    if (quizCardToDelete) {
      quizCardToDelete.remove();

      // Cáº­p nháº­t sá»‘ lượng
      const count = document.querySelectorAll('.quiz-card').length;
      document.getElementById('quizCount').textContent = count;

      hideDeleteModal();
      showSuccessModal();
    }
  });

  // Cáº­p nháº­t sá»‘ lÆ°á»£ng ban Ä‘ầu
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('quizCount').textContent = document.querySelectorAll('.quiz-card').length;
  });

  // ==================== NAVBAR & DROPDOWN ====================
  function setActive(el) {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('dropdownMenu').style.display = 'none';
  }

  function toggleLibrary(e) {
    e.stopPropagation();
    const menu = document.getElementById('dropdownMenu');
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
  }

  function profileClick() {
    const btn = document.getElementById('userProfileBtn');
    window.location.href = "../student/taikhoansinhvien.html";
    btn.classList.add('active-state');
    setTimeout(() => btn.classList.remove('active-state'), 200);
    document.getElementById('dropdownMenu').style.display = 'none';
  }

  // ÄÃ³ng dropdown khi click ngoÃ i
  document.addEventListener('click', function(e) {
    const libraryBtn = document.getElementById('libraryBtn');
    const menu = document.getElementById('dropdownMenu');
    const profileBtn = document.getElementById('userProfileBtn');

    if (!libraryBtn.contains(e.target)) menu.style.display = 'none';
    if (!profileBtn.contains(e.target)) profileBtn.classList.remove('active-state');
  });

  function openPage(page) {
    if (page === 'library_saved') return;
    alert('Chuyá»ƒn Ä‘ến: ' + page);
  }


  // ==================== Má»ž TRANG THÃ”NG TIN QUIZ KHI BẤM CARD ====================
document.querySelectorAll('.quiz-card').forEach(card => {
  card.addEventListener('click', function(e) {

    // Náº¿u click vÃ o nÃºt chá»©c nÄƒng (compare/edit/delete) â†’ KHÃ”NG chuyá»ƒn trang
    if (e.target.closest('.icon-btn')) return;

    const quizId = this.getAttribute('data-id');

    // Chuyá»ƒn sang trang thông tin quiz
    // Nhung thay Ä‘Æ°á»ng dáº«n nÃ y thÃ nh trang cá»§a báº¡n
    window.location.href = 'TtinbaitapTV.html';
  });
});

function doQuiz() {
    window.location.href = '../student/lambaithuvien.html';
  }

function editQuiz(btn) {
  const card = btn.closest(".quiz-card");
  const id = card.getAttribute("data-id");
  window.location.href = 'Suabaitap.html';
}

function goHome() {
    window.location.href = "../student/trangchu.html";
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

function openPage(page) {
  if (page === 'library_saved') return;
  window.location.href = "../student/ThuvienLSU.html";
  }
