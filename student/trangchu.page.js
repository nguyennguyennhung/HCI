// GÃ¡n tÃªn ngÆ°á»i dÃ¹ng vÃ o dÃ²ng chÃ o
  const name = localStorage.getItem("username") || "NgÆ°á»i dÃ¹ng";
  const greet = document.getElementById("greeting");
  const profileName = document.querySelector('#userProfileBtn span');

  if (name) {
      greet.innerHTML = `Xin chào, <span class="gradient-name">${name}</span>!`;
      profileName.textContent = name;
  } else {
      greet.textContent = "Xin chào!";
  }
// set active class
  function setActive(el){
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
    });
    document.getElementById('dropdownMenu').style.display = 'none';
    el.classList.add('active');
  }

  // dropdown toggle
  function toggleLibrary(e){
    e.stopPropagation();
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    document.getElementById('userProfileBtn').classList.remove('active-state'); // Äáº£m báº£o button profile khÃ´ng bá»‹ active

    const lib = document.getElementById('libraryBtn');
    const menu = document.getElementById('dropdownMenu');

    lib.classList.add('active');

    if (menu.style.display === 'flex') {
      menu.style.display = 'none';
      lib.classList.remove('active');
    } else {
      menu.style.display = 'flex';
    }
  }

  // Hàm xử lý khi click vào button profile
  function profileClick() {
    const btn = document.getElementById('userProfileBtn');
    window.location.href = "taikhoansinhvien.html";
    
    // Thêm class 'active-state' Ä‘á»ƒ kÃ­ch hoáº¡t hiá»‡u ứng ấn (gradient)
    btn.classList.add('active-state');
    
    // Giá»¯ hiá»‡u á»©ng trong 200ms rá»“i táº¯t Ä‘i (tÃ¹y chá»‰nh náº¿u báº¡n muá»‘n nó là trạng thái toggle)
    setTimeout(() => {
      btn.classList.remove('active-state');
    }, 200);

    // Äáº£m báº£o Ä‘óng dropdown "ThÆ° viá»‡n" khi ấn profile
    document.getElementById('dropdownMenu').style.display = 'none';
    document.getElementById('libraryBtn').classList.remove('active');
  }

  // click outside to close
  document.addEventListener('click', function(e){
    const lib = document.getElementById('libraryBtn');
    const menu = document.getElementById('dropdownMenu');
    const profileBtn = document.getElementById('userProfileBtn');

    if (!lib.contains(e.target)) {
      menu.style.display = 'none';
      lib.classList.remove('active');
    }

    // Náº¿u báº¡n muá»‘n click ra ngoÃ i cÅ©ng táº¯t hiá»‡u ứng active của profile, thêm dòng này:
    if (!profileBtn.contains(e.target)) {
      profileBtn.classList.remove('active-state');
    }
  });

  function openPage(page){
    if(page === 'library_saved') {
      window.location.href = '../teacher/ThuvienDSL.html'; // Chuyá»ƒn Ä‘áº¿n trang thÆ° viá»‡n danh sÃ¡ch Ä‘ã lưu
    } else if(page === 'library_history') {
      window.location.href = 'ThuvienLSU.html'; // Uncomment khi có trang này
    }
  }


  function goClass() {
      window.location.href = "Dsachlophoc.html"; // â† Trá» Ä‘áº¿n trang lá»›p há»c báº¡n Ä‘ã tạo
  }




  // Xá»­ lÃ½ button Táº¡o Quiz Má»›i
  function createQuiz() {
    const btn = document.getElementById('btnCreateQuiz');
    btn.classList.add('clicked');
    
    // Giá»¯ tráº¡ng thÃ¡i xÃ¡m trong 300ms rá»“i trá»Ÿ vá» gradient
    setTimeout(() => {
      btn.classList.remove('clicked');
    }, 300);
    
    window.location.href = "../teacher/taobaitap.html";
  }
