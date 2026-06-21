// Update số lượng card
  document.getElementById("quizCount").textContent =
    document.querySelectorAll(".quiz-card").length;

  // Click vào CARD → sang trang chi tiết
  document.querySelectorAll(".quiz-card").forEach(card => {
    card.onclick = function(e) {
      if (e.target.closest(".icon-btn")) return;
      window.location.href = "TtinbaitapLSU.html";
    };
  });

  function doQuiz() {
    window.location.href = "lambaithuvien.html";
  }

  function editQuiz(btn) {
    window.location.href = "../teacher/Suabaitap.html";
  }

  function goHome() {
    window.location.href = "trangchu.html";
  }

  function goClass() {
    window.location.href = "Dsachlophoc.html";
  }

  function toggleLibrary(e) {
    e.stopPropagation();
    const menu = document.getElementById("dropdownMenu");
    menu.style.display = (menu.style.display === "flex") ? "none" : "flex";
    menu.style.flexDirection = "column";
  }

  function profileClick() {
    window.location.href = "taikhoansinhvien.html";
  }

  function openPage(page) {
  if (page === 'library_history') return;
  window.location.href = "../teacher/ThuvienDSL.html";
  }

  const userName = localStorage.getItem("username") || "NPN";
  document.getElementById("userName").textContent = userName;
