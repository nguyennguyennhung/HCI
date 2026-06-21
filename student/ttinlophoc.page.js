// Class database
const classDatabase = {
    ENG10A1: {
        name: "Lá»›p Tiếng Anh 1",
        teacher: "Nguyá»…n VÄƒn A",
        students: 30,
        subject: "Tiếng anh"
    },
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

// Load thÃ´ng tin lá»›p há»c
window.onload = function() {
    const classCode = localStorage.getItem("selectedClassCode") || "ENG10A1";
    const classInfo = classDatabase[classCode];
    
    if (classInfo) {
        document.getElementById("className").textContent = classInfo.name;
        document.getElementById("teacher").textContent = classInfo.teacher;
        document.getElementById("students").textContent = classInfo.students;
        document.getElementById("classCode").textContent = classCode;
        document.getElementById("subject").textContent = classInfo.subject;
    }
}

// Tab switching
function switchTab(index) {
    const tabs = document.querySelectorAll(".tab");
    const contents = document.querySelectorAll(".tab-content");

    tabs.forEach((t, i) => {
        if (i === index) {
            t.classList.add("active");
            contents[i].classList.add("active");
        } else {
            t.classList.remove("active");
            contents[i].classList.remove("active");
        }
    });
}

// Assignment functions
function doAssignment(id) {
    alert("Báº¯t Ä‘ầu làm bài tập " + id);
    // window.location.href = "do-assignment.html?id=" + id;
}

function viewResult(id) {
    alert("Xem kết quả bài tập " + id);
    // window.location.href = "view-result.html?id=" + id;
}

// Copy class code
function copyClassCode() {
    const code = document.getElementById("classCode").textContent;
    navigator.clipboard.writeText(code).then(() => {
        alert("ÄÃ£ sao chÃ©p mÃ£ lá»›p: " + code);
    });
}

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
