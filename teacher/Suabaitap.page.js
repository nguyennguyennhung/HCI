/* TAB SWITCH */
function switchTab(index) {
    let tabs = document.querySelectorAll(".tab");
    let cards = ["card1", "card2", "card3"];

    tabs.forEach(t => t.classList.remove("active"));
    tabs[index].classList.add("active");

    cards.forEach((id, i) =>
        document.getElementById(id).style.display = i === index ? "block" : "none"
    );

   // Náº¿u chuyá»ƒn sang tab "Xem toÃ n bá»™ Ä‘á» thi", load preview
    if (index === 2) {
        loadPreview();
    }
}

/* FORM DROPDOWN */
function toggleType(){
    const box = document.getElementById("typeBox");
    box.style.display = box.style.display === "block" ? "none" : "block";
}
function selectType(val){
    document.getElementById("typeInput").value = val;
    document.getElementById("typeBox").style.display = "none";
}

function toggleLevel(){
    const box = document.getElementById("levelBox");
    box.style.display = box.style.display === "block" ? "none" : "block";
}
function selectLevel(val){
    document.getElementById("levelInput").value = val;
    document.getElementById("levelBox").style.display = "none";
}

/* LÆ¯U THÃ”NG TIN CƠ BẢN */
let savedBasicInfo = null; // Lưu thông tin cơ bản
let savedQuestions = []; // LÆ°u danh sÃ¡ch cÃ¢u há»i Ä‘ã lưu

function saveBasicInfo() {
    const card1 = document.getElementById('card1');
    const inputs = card1.querySelectorAll('input');
    
    const quizName = inputs[0] ? inputs[0].value : '';
    const subject = inputs[1] ? inputs[1].value : '';
    const description = inputs[2] ? inputs[2].value : '';
    const questionCount = inputs[3] ? inputs[3].value : '';
    const questionType = inputs[4] ? inputs[4].value : '';
    const timeLimit = inputs[5] ? inputs[5].value : '';
    const date = inputs[6] ? inputs[6].value : '';
    const level = inputs[7] ? inputs[7].value : '';
    
    // Kiá»ƒm tra cÃ¡c trÆ°á»ng báº¯t buá»™c
    if (!quizName) {
        alert('Vui lòng nhập tên bài quiz!');
        return;
    }
    if (!subject) {
        alert('Vui lòng nhap chủ đề!');
        return;
    }
    if (!questionCount) {
        alert('Vui lòng nhập số câu!');
        return;
    }
    if (!questionType) {
        alert('Vui lòng chọn loại câu hỏi!');
        return;
    }
    if (!timeLimit) {
        alert('Vui lòng nhập thời gian!');
        return;
    }
    if (!date) {
        alert('Vui lòng chọn ngày!');
        return;
    }
    if (!level) {
        alert('Vui lòng chọn phân loại câu hỏi!');
        return;
    }
    
    // Lưu thông tin vào biến
    savedBasicInfo = {
        quizName,
        subject,
        description,
        questionCount,
        questionType,
        timeLimit,
        date,
        level
    };
    
    console.log('Đã lưu thông tin cơ bản', savedBasicInfo);
    alert('Đã lưu thông tin cơ bản thành công!');
}

/* ==================== Táº O CÃ‚U Há»ŽI ==================== */
let currentQuestionPage = 1;
let answerCounter = { 1: 2 }; // Track sá»‘ lÆ°á»£ng Ä‘Ã¡p Ã¡n cho má»—i cÃ¢u há»i

// ThÃªm Ä‘áp án
function addAnswer(questionId) {
    if (!answerCounter[questionId]) answerCounter[questionId] = 0;
    answerCounter[questionId]++;
    
    const answersContainer = document.getElementById('answersContainer' + questionId);
    const answerItem = document.createElement('div');
    answerItem.className = 'answer-item';
    answerItem.innerHTML = `
      <input type="radio" name="correctAnswer${questionId}" class="answer-radio" value="${answerCounter[questionId]}">
      <span class="answer-label">Đáp án:</span>
      <input type="text" class="answer-input" placeholder="Nhập đáp án">
      <button class="delete-answer-btn" onclick="deleteAnswer(this)">🗑️</button>
    `;
    answersContainer.appendChild(answerItem);
}

// XÃ³a Ä‘áp án
function deleteAnswer(btn) {
    const answerItem = btn.parentElement;
    const container = answerItem.parentElement;
    
    // KhÃ´ng cho xÃ³a náº¿u chá»‰ cÃ²n 1 Ä‘áp án
    if (container.children.length <= 1) {
        alert('Phải có ít nhất 1 đáp án!');
        return;
    }
    
    answerItem.remove();
}

// LÆ°u cÃ¢u há»i
function saveQuestion(questionId) {
    const questionCard = document.getElementById('questionCard' + questionId);
    const questionInput = questionCard.querySelector('.question-input');
    const answerInputs = questionCard.querySelectorAll('.answer-input');
    const selectedRadio = questionCard.querySelector('input[type="radio"]:checked');
    
    if (!questionInput.value) {
        alert('Vui lòng nhập câu hỏi!');
        return;
    }
    
    let hasEmptyAnswer = false;
    answerInputs.forEach(input => {
        if (!input.value) hasEmptyAnswer = true;
    });
    
    if (hasEmptyAnswer) {
        alert('Vui lòng điền đầy đủ các đáp án!');
        return;
    }
    
    if (!selectedRadio) {
        alert('Vui lòng chọn đáp án đúng!');
        return;
    }
    
    // Lưu câu hỏi vào mảng
    const answers = [];
    answerInputs.forEach((input, idx) => {
        answers.push({
            text: input.value,
            isCorrect: selectedRadio.value == (idx + 1)
        });
    });
    
    const questionData = {
        id: questionId,
        question: questionInput.value,
        answers: answers
    };
    
    // Kiá»ƒm tra xem cÃ¢u há»i Ä‘Ã£ tá»“n tại chưa (cập nhật nếu có)
    const existingIndex = savedQuestions.findIndex(q => q.id === questionId);
    if (existingIndex >= 0) {
        savedQuestions[existingIndex] = questionData;
    } else {
        savedQuestions.push(questionData);
    }
    
    console.log('Đã lưu câu hỏi:', questionData);
    console.log('Tổng số câu hỏi đã lưu:', savedQuestions.length);
    alert('Đã lưu câu hỏi ' + questionId + '!');
}

// Tạo câu hỏi mới
function nextQuestion() {
    currentQuestionPage++;
    
    const card2 = document.getElementById('card2');
    
    // Táº¡o question section má»›i
    const newQuestionSection = document.createElement('div');
    newQuestionSection.className = 'question-section';
    newQuestionSection.id = 'questionCard' + currentQuestionPage;
    newQuestionSection.innerHTML = `
        <div style="margin-bottom: 24px;">
            <label class="question-label">Câu hỏi:</label>
            <input type="text" class="question-input" placeholder="Nhập câu hỏi">
        </div>

        <div id="answersContainer${currentQuestionPage}">
            <div class="answer-item">
                <input type="radio" name="correctAnswer${currentQuestionPage}" class="answer-radio" value="1">
                <span class="answer-label">Đáp án:</span>
                <input type="text" class="answer-input" placeholder="Nhập đáp án">
                <button class="delete-answer-btn" onclick="deleteAnswer(this)">🗑️</button>
            </div>

            <div class="answer-item">
                <input type="radio" name="correctAnswer${currentQuestionPage}" class="answer-radio" value="2">
                <span class="answer-label">Đáp án:</span>
                <input type="text" class="answer-input" placeholder="Nhập đáp án">
                <button class="delete-answer-btn" onclick="deleteAnswer(this)">🗑️</button>
            </div>
        </div>

        <div class="question-actions">
            <button class="add-answer-btn" onclick="addAnswer(${currentQuestionPage})">+</button>
            <button class="add-question-btn" onclick="nextQuestion()">+ Thêm câu hỏi</button>
            <button class="save-question-btn" onclick="saveQuestion(${currentQuestionPage})">Lưu câu hỏi</button>
        </div>

        <div class="question-navigation">
            <input type="number" class="page-input" value="${currentQuestionPage}" min="1" id="pageNumber${currentQuestionPage}" readonly>
        </div>
    `;
    
    // Thêm section mới vào card2
    card2.appendChild(newQuestionSection);
    
    // Khởi tạo counter cho câu hỏi mới
    answerCounter[currentQuestionPage] = 2;
    
    // Scroll xuống section mới
    newQuestionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* NAVBAR */
function setActive(el){
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    document.getElementById('dropdownMenu').style.display = 'none';
    el.classList.add('active');
}

function toggleLibrary(e){
    e.stopPropagation();
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    document.getElementById('userProfileBtn').classList.remove('active-state');

    const lib = document.getElementById('libraryBtn');
    const menu = document.getElementById('dropdownMenu');

    lib.classList.add('active');

    if(menu.style.display === 'flex'){
        menu.style.display = 'none';
        lib.classList.remove('active');
    } else {
        menu.style.display = 'flex';
    }
}

function profileClick(){
    const btn = document.getElementById('userProfileBtn');
    btn.classList.add('active-state');
    setTimeout(()=>btn.classList.remove('active-state'),200);
    document.getElementById('dropdownMenu').style.display='none';
}

document.addEventListener('click', function(e){
    const lib = document.getElementById('libraryBtn');
    const menu = document.getElementById('dropdownMenu');
    const profileBtn = document.getElementById('userProfileBtn');
    if(!lib.contains(e.target)){
        menu.style.display='none';
        lib.classList.remove('active');
    }
    if(!profileBtn.contains(e.target)){
        profileBtn.classList.remove('active-state');
    }
});

/* Điều hướng */
function openPage(page){
    if(page === 'library_saved'){ window.location.href = "ThuvienDSL.html"; }
    if(page === 'library_history'){ alert("Đi đến lịch sử làm bài"); }
}
function goHome() {
    window.location.href = "../student/trangchu.html";
}
function goClass() {
    window.location.href = "../student/Dsachlophoc.html";
}

// THÊM ĐỐI TƯỢNG
const userName = localStorage.getItem("username") || "NPN";
const profileNameBtn = document.querySelector('#userProfileBtn span');
if (profileNameBtn) {
    profileNameBtn.textContent = userName;
}


function goClass() {
      window.location.href = "../student/Dsachlophoc.html"; // â† Trá» Ä‘áº¿n trang lá»›p há»c báº¡n Ä‘ã tạo
  }
