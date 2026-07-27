// Load saved classes from localStorage
let savedClasses = JSON.parse(localStorage.getItem('classList') || '[]');
let classToDelete = null;

// Render saved classes
function renderClasses() {
    const grid = document.getElementById('classesGrid');
    
    // Clear existing classes
    grid.innerHTML = `
        <div class="class-card">
            <button class="delete-btn" onclick="event.stopPropagation(); showDeleteModal('ENG10A1', -1)">
                <svg class="delete-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                </svg>
            </button>
            <div onclick="goToClassDetail('ENG10A1')">
                <div class="class-title">Lớp Tiếng Anh 1</div>
                <div class="info-line"><b>Giáo viên:</b> Nguyễn Văn A</div>
                <div class="info-line"><b>Học sinh:</b> 30</div>
                <div class="info-line"><b>Môn học:</b> Tiếng anh</div>
            </div>
        </div>
    `;
    
    // Add saved classes
    savedClasses.forEach((classData, index) => {
        const card = document.createElement('div');
        card.className = 'class-card';
        card.innerHTML = `
            <button class="delete-btn" onclick="event.stopPropagation(); showDeleteModal('${classData.code}', ${index})">
                <svg class="delete-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                </svg>
            </button>
            <div onclick="goToClassDetail('${classData.code || `CLASS_${index}`}')">
                <div class="class-title">${classData.name}</div>
                <div class="info-line"><b>Giáo viên:</b> ${classData.teacher}</div>
                <div class="info-line"><b>Học sinh:</b> ${classData.students}</div>
                <div class="info-line"><b>Môn học:</b> ${classData.subject}</div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Navigation functions
function goHome(){
    window.location.href = "trangchugiaovien.html";
}

function goClass() {
    window.location.href = "Dsachlophocgvien.html";
}

function goToClassDetail(classCode){
    localStorage.setItem("selectedClassCode", classCode);
    window.location.href = "ttinlophocgiaovien.html";
}



// Navbar functions
function toggleLibrary(e){
    e.stopPropagation();
    const menu = document.getElementById('dropdownMenu');
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

function profileClick() {
    const btn = document.getElementById('userProfileBtn');
    window.location.href = "taikhoangiaovien.html";
    
    btn.classList.add('active-state');
    setTimeout(() => {
        btn.classList.remove('active-state');
    }, 200);
}

document.addEventListener('click', function(e){
    const lib = document.getElementById('libraryBtn');
    const menu = document.getElementById('dropdownMenu');
    const profileBtn = document.getElementById('userProfileBtn');

    // Guard: chỉ xử lý nếu element tồn tại trên trang
    if (lib && menu && !lib.contains(e.target)) {
        menu.style.display = 'none';
    }

    if (profileBtn && !profileBtn.contains(e.target)) {
        profileBtn.classList.remove('active-state');
    }
});

// Create class functions
function openCreateCard() {
    document.getElementById('createCard').classList.add('show');
    document.getElementById('createCardOverlay').classList.add('show');
    
    // Clear inputs
    document.getElementById('classNameInput').value = '';
    document.getElementById('teacherInput').value = '';
    document.getElementById('studentsInput').value = '';
    document.getElementById('classCodeInput').value = '';
    document.getElementById('subjectInput').value = '';
}

function closeCreateCard() {
    document.getElementById('createCard').classList.remove('show');
    document.getElementById('createCardOverlay').classList.remove('show');
}

function saveClass() {
    const name    = document.getElementById('classNameInput').value.trim();
    const teacher = document.getElementById('teacherInput').value.trim();
    const students = document.getElementById('studentsInput').value.trim();
    const code    = document.getElementById('classCodeInput').value.trim();
    const subject = document.getElementById('subjectInput').value.trim();

    // Validate inputs
    if (!name || !teacher || !students || !code || !subject) {
        UI.toast('Vui lòng điền đầy đủ thông tin!', 'warning');
        return;
    }

    // Create new class object
    const newClass = {
        name: name,
        teacher: teacher,
        students: students,
        code: code,
        subject: subject
    };

    // Add to saved classes
    savedClasses.push(newClass);
    localStorage.setItem('classList', JSON.stringify(savedClasses));

    // Render updated classes
    renderClasses();

    // Close card
    closeCreateCard();

    UI.toast('Đã tạo lớp học thành công!', 'success');
}

// Delete functions
function showDeleteModal(classCode, index) {
    classToDelete = index;
    document.getElementById('deleteModalOverlay').classList.add('show');
}

function confirmDelete() {
    if (classToDelete !== null && classToDelete >= 0) {
        // Remove class from array
        savedClasses.splice(classToDelete, 1);
        
        // Update localStorage
        localStorage.setItem('classList', JSON.stringify(savedClasses));
        
        // Re-render classes
        renderClasses();
    }
    
    // Close delete modal
    document.getElementById('deleteModalOverlay').classList.remove('show');
    
    // Show success modal
    document.getElementById('successDeleteOverlay').classList.add('show');
    
    // Auto close success modal after 2 seconds
    setTimeout(() => {
        document.getElementById('successDeleteOverlay').classList.remove('show');
        classToDelete = null;
    }, 2000);
}

function cancelDelete() {
    // Close modal without deleting
    document.getElementById('deleteModalOverlay').classList.remove('show');
    classToDelete = null;
}

// Close modals when clicking outside
document.getElementById('deleteModalOverlay').addEventListener('click', function(e) {
    if (e.target === this) {
        cancelDelete();
    }
});

document.getElementById('successDeleteOverlay').addEventListener('click', function(e) {
    if (e.target === this) {
        this.classList.remove('show');
    }
});

// Lấy tên người dùng từ localStorage
const userName = localStorage.getItem("username") || "NPN";
const profileNameBtn = document.querySelector('#userProfileBtn span');
if (profileNameBtn) {
    profileNameBtn.textContent = userName;
}

function createQuiz() {
    
    window.location.href = "taobaitapgvien.html";
  }

// Initialize
renderClasses();
