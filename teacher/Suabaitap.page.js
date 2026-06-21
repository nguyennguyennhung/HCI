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
        alert('Vui lÃ²ng nháº­p chá»§ Ä‘á»!');
        return;
    }
    if (!questionCount) {
        alert('Vui lÃ²ng nháº­p sá»‘ câu!');
        return;
    }
    if (!questionType) {
        alert('Vui lÃ²ng chá»n loáº¡i cÃ¢u há»i!');
        return;
    }
    if (!timeLimit) {
        alert('Vui lÃ²ng nháº­p thá»i gian!');
        return;
    }
    if (!date) {
        alert('Vui lÃ²ng chá»n ngÃ y!');
        return;
    }
    if (!level) {
        alert('Vui lÃ²ng chá»n phÃ¢n loáº¡i cÃ¢u há»i!');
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
    
    console.log('ÄÃ£ lÆ°u thÃ´ng tin cÆ¡ báº£n:', savedBasicInfo);
    alert('ÄÃ£ lÆ°u thÃ´ng tin cÆ¡ báº£n thÃ nh cÃ´ng!');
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
      <span class="answer-label">ÄÃ¡p Ã¡n:</span>
      <input type="text" class="answer-input" placeholder="Nháº­p Ä‘áp án">
      <button class="delete-answer-btn" onclick="deleteAnswer(this)">ðŸ—‘</button>
    `;
    answersContainer.appendChild(answerItem);
}

// XÃ³a Ä‘áp án
function deleteAnswer(btn) {
    const answerItem = btn.parentElement;
    const container = answerItem.parentElement;
    
    // KhÃ´ng cho xÃ³a náº¿u chá»‰ cÃ²n 1 Ä‘áp án
    if (container.children.length <= 1) {
        alert('Pháº£i cÃ³ Ã­t nháº¥t 1 Ä‘áp án!');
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
        alert('Vui lÃ²ng nháº­p cÃ¢u há»i!');
        return;
    }
    
    let hasEmptyAnswer = false;
    answerInputs.forEach(input => {
        if (!input.value) hasEmptyAnswer = true;
    });
    
    if (hasEmptyAnswer) {
        alert('Vui lÃ²ng Ä‘iá»n Ä‘áº§y Ä‘á»§ cÃ¡c Ä‘áp án!');
        return;
    }
    
    if (!selectedRadio) {
        alert('Vui lÃ²ng chá»n Ä‘Ã¡p Ã¡n Ä‘úng!');
        return;
    }
    
    // LÆ°u cÃ¢u há»i vÃ o máº£ng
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
    
    console.log('ÄÃ£ lÆ°u cÃ¢u há»i:', questionData);
    console.log('Tá»•ng sá»‘ cÃ¢u há»i Ä‘ã lưu:', savedQuestions.length);
    alert('ÄÃ£ lÆ°u cÃ¢u há»i ' + questionId + '!');
}

// Táº¡o cÃ¢u há»i má»›i
function nextQuestion() {
    currentQuestionPage++;
    
    const card2 = document.getElementById('card2');
    
    // Táº¡o question section má»›i
    const newQuestionSection = document.createElement('div');
    newQuestionSection.className = 'question-section';
    newQuestionSection.id = 'questionCard' + currentQuestionPage;
    newQuestionSection.innerHTML = `
        <div style="margin-bottom: 24px;">
            <label class="question-label">CÃ¢u há»i:</label>
            <input type="text" class="question-input" placeholder="Nháº­p cÃ¢u há»i">
        </div>

        <div id="answersContainer${currentQuestionPage}">
            <div class="answer-item">
                <input type="radio" name="correctAnswer${currentQuestionPage}" class="answer-radio" value="1">
                <span class="answer-label">ÄÃ¡p Ã¡n:</span>
                <input type="text" class="answer-input" placeholder="Nháº­p Ä‘áp án">
                <button class="delete-answer-btn" onclick="deleteAnswer(this)">ðŸ—‘</button>
            </div>

            <div class="answer-item">
                <input type="radio" name="correctAnswer${currentQuestionPage}" class="answer-radio" value="2">
                <span class="answer-label">ÄÃ¡p Ã¡n:</span>
                <input type="text" class="answer-input" placeholder="Nháº­p Ä‘áp án">
                <button class="delete-answer-btn" onclick="deleteAnswer(this)">ðŸ—‘</button>
            </div>
        </div>

        <div class="question-actions">
            <button class="add-answer-btn" onclick="addAnswer(${currentQuestionPage})">+</button>
            <button class="add-question-btn" onclick="nextQuestion()">+ ThÃªm cÃ¢u há»i</button>
            <button class="save-question-btn" onclick="saveQuestion(${currentQuestionPage})">LÆ°u cÃ¢u há»i</button>
        </div>

        <div class="question-navigation">
            <input type="number" class="page-input" value="${currentQuestionPage}" min="1" id="pageNumber${currentQuestionPage}" readonly>
        </div>
    `;
    
    // ThÃªm section má»›i vào card2
    card2.appendChild(newQuestionSection);
    
    // Khá»Ÿi táº¡o counter cho cÃ¢u há»i má»›i
    answerCounter[currentQuestionPage] = 2;
    
    // Scroll xuá»‘ng section má»›i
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

/* Äiá»u hÆ°á»›ng */
function openPage(page){
    if(page === 'library_saved'){ window.location.href = "ThuvienDSL.html"; }
    if(page === 'library_history'){ alert("Äi Ä‘áº¿n lá»‹ch sử làm bài"); }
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


function goClass() {
      window.location.href = "../student/Dsachlophoc.html"; // â† Trá» Ä‘áº¿n trang lá»›p há»c báº¡n Ä‘ã tạo
  }
