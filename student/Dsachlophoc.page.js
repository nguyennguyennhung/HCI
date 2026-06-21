// Fake database lá»›p há»c
const classDatabase = {
    ENGSHFI: {
        name: "Lá»›p Tiếng Anh 1",
        teacher: "Nguyá»…n VÄƒn A",
        students: 30,
        subject: "Tiếng Anh"
    },
    MATH01: {
        name: "Lá»›p Toán Cơ Bản",
        teacher: "Tráº§n Thá»‹ B",
        students: 25,
        subject: "Toán"
    }
};

// Navigation functions
function goHome(){
    window.location.href = "trangchu.html";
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



function goToClassDetail(classCode){
    localStorage.setItem("selectedClassCode", classCode);
    window.location.href = "ttinlophoc.html";
}

function openPage(page){
    if(page === 'library_saved') {
        window.location.href = '../teacher/ThuvienDSL.html';
    } else if(page === 'library_history') {
        alert("Äi Ä‘ến: Lá»‹ch sử làm bài");
    }
}

// Navbar functions
function toggleLibrary(e){
    e.stopPropagation();
    const menu = document.getElementById('dropdownMenu');
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

function profileClick() {
    const btn = document.getElementById('userProfileBtn');
    window.location.href = "taikhoansinhvien.html";
    
    btn.classList.add('active-state');
    setTimeout(() => {
        btn.classList.remove('active-state');
    }, 200);

    document.getElementById('dropdownMenu').style.display = 'none';
}

document.addEventListener('click', function(e){
    const lib = document.getElementById('libraryBtn');
    const menu = document.getElementById('dropdownMenu');
    const profileBtn = document.getElementById('userProfileBtn');

    if (!lib.contains(e.target)) {
        menu.style.display = 'none';
    }

    if (!profileBtn.contains(e.target)) {
        profileBtn.classList.remove('active-state');
    }
});

// Class management functions
function openAddClassCard(){
    document.getElementById("addClassCard").style.display = "block";
    document.getElementById("classInfoCard").style.display = "none";
}

function closeAddClassCard(){
    document.getElementById("addClassCard").style.display = "none";
}

function findClass(){
    const code = document.getElementById("classCodeInput").value.trim().toUpperCase();

    if(!classDatabase[code]){
        alert("KhÃ´ng tÃ¬m tháº¥y mÃ£ lá»›p!");
        return;
    }

    const info = classDatabase[code];

    document.getElementById("infoClassName").innerText = info.name;
    document.getElementById("infoTeacher").innerText = info.teacher;
    document.getElementById("infoStudents").innerText = info.students;
    document.getElementById("infoSubject").innerText = info.subject;

    document.getElementById("classInfoCard").style.display = "block";
}

function closeInfoCard(){
    document.getElementById("classInfoCard").style.display = "none";
}

function saveNewClass(){
    const title = document.getElementById("infoClassName").innerText;
    const teacher = document.getElementById("infoTeacher").innerText;
    const students = document.getElementById("infoStudents").innerText;
    const subject = document.getElementById("infoSubject").innerText;

    const container = document.querySelector(".container");

    const newCard = document.createElement("div");
    newCard.className = "class-card";
    newCard.onclick = function() { goToClassDetail('NEW_' + Date.now()); };
    newCard.innerHTML = `
        <div class="class-title">${title}</div>
        <div class="info-line"><b>Giáo viên:</b> ${teacher}</div>
        <div class="info-line"><b>Há»c sinh:</b> ${students}</div>
        <div class="info-line"><b>MÃ´n há»c:</b> ${subject}</div>
    `;

    container.insertBefore(newCard, document.querySelector(".add-btn"));

    // Reset
    closeAddClassCard();
    closeInfoCard();
    document.getElementById("classCodeInput").value = "";
    
    alert("ÄÃ£ thÃªm lá»›p há»c thÃ nh cÃ´ng!");
}
