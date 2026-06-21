// Get quiz data from localStorage
        const quizResults = JSON.parse(localStorage.getItem('quizResults') || '{}');
        const quizData = JSON.parse(localStorage.getItem('currentQuizData') || '{}');
        
        let currentPage = 0;
        const questionsPerPage = 1;

        // Load summary
        function loadSummary() {
            document.getElementById('quizName').textContent = quizResults.quizName || '-';
            document.getElementById('totalQuestions').textContent = quizResults.totalQuestions || '-';
            document.getElementById('correctAnswers').textContent = quizResults.correctAnswers || '-';
            document.getElementById('incorrectAnswers').textContent = quizResults.incorrectAnswers || '-';
            
            const timeTaken = quizResults.timeTaken || 0;
            const minutes = Math.floor(timeTaken / 60);
            const seconds = timeTaken % 60;
            document.getElementById('timeTaken').textContent = `${minutes}:${seconds.toString().padStart(2, '0')} phút`;
        }

        // Load question results
        function loadQuestionResults() {
            if (!quizData.questions || !quizData.userAnswers) {
                document.getElementById('questionsContainer').innerHTML = '<p>KhÃ´ng cÃ³ dá»¯ liá»‡u kết quả</p>';
                return;
            }

            const container = document.getElementById('questionsContainer');
            container.innerHTML = '';

            const question = quizData.questions[currentPage];
            const userAnswer = quizData.userAnswers[currentPage];
            const isCorrect = userAnswer === question.correctAnswer;

            const card = document.createElement('div');
            card.className = `question-result-card ${isCorrect ? 'correct' : 'incorrect'}`;
            
            let answersHTML = '';
            question.answers.forEach((answer, index) => {
                const isUserAnswer = index === userAnswer;
                const isCorrectAnswer = index === question.correctAnswer;
                const radioClass = isCorrectAnswer ? 'correct' : (isUserAnswer ? 'incorrect' : '');
                const checked = isUserAnswer ? 'checked' : '';
                
                answersHTML += `
                    <div class="answer-item">
                        <input type="radio" class="answer-radio ${radioClass}" ${checked} disabled>
                        <span class="answer-text">ÄÃ¡p Ã¡n: ${answer}</span>
                    </div>
                `;
            });

            card.innerHTML = `
                <div class="question-result-header">CÃ¢u há»i: ${question.question}</div>
                ${answersHTML}
                <div class="navigation">
                    <button class="nav-btn" id="prevBtn" onclick="prevQuestion()" ${currentPage === 0 ? 'disabled' : ''}>â—€</button>
                    <div class="page-indicator">${currentPage + 1}/${quizData.questions.length}</div>
                    <button class="nav-btn" id="nextBtn" onclick="nextQuestion()" ${currentPage === quizData.questions.length - 1 ? 'disabled' : ''}>â–¶</button>
                </div>
            `;

            container.appendChild(card);
        }

        function prevQuestion() {
            if (currentPage > 0) {
                currentPage--;
                loadQuestionResults();
            }
        }

        function nextQuestion() {
            if (currentPage < quizData.questions.length - 1) {
                currentPage++;
                loadQuestionResults();
            }
        }

        // Show save modal
        function showSaveModal() {
            document.getElementById('confirmModal').classList.add('active');
        }

        // Confirm save
        document.getElementById('confirmSave').addEventListener('click', () => {
            document.getElementById('confirmModal').classList.remove('active');
            document.getElementById('successModal').classList.add('active');

            // Auto close and redirect after 2 seconds
            setTimeout(() => {
                document.getElementById('successModal').classList.remove('active');
                window.location.href = '../teacher/ThuvienDSL.html';
            }, 2000);
        });

        // Cancel save
        document.getElementById('cancelSave').addEventListener('click', () => {
            document.getElementById('confirmModal').classList.remove('active');
        });

        // Go back
        function goBack() {
            window.location.href = '../teacher/ThuvienDSL.html';
        }

        // Close modal on outside click
        document.getElementById('confirmModal').addEventListener('click', (e) => {
            if (e.target.id === 'confirmModal') {
                document.getElementById('confirmModal').classList.remove('active');
            }
        });

        // Navbar functions
        function toggleLibrary(e){
            e.stopPropagation();
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));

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
            window.location.href = "taikhoansinhvien.html";
        }

        document.addEventListener('click', function(e){
            const lib = document.getElementById('libraryBtn');
            const menu = document.getElementById('dropdownMenu');
            if(!lib.contains(e.target)){
                menu.style.display='none';
                lib.classList.remove('active');
            }
        });

        // Get quiz data from localStorage

        function openPage(page){
            if(page === 'library_saved'){ window.location.href = "../teacher/ThuvienDSL.html"; }
            if(page === 'library_history'){ alert("Äi Ä‘áº¿n lá»‹ch sử làm bài"); }
        }

        function goHome() {
            window.location.href = "trangchu.html";
        }

        function goClass() {
            window.location.href = "Dsachlophoc.html";
        }

        // Láº¥y tÃªn ngÆ°á»i dÃ¹ng tá»« localStorage
        const userName = localStorage.getItem("username") || "NPN";
        const profileNameBtn = document.querySelector('#userProfileBtn span');
        if (profileNameBtn) {
            profileNameBtn.textContent = userName;
        }

        // Initialize
        loadSummary();
        loadQuestionResults();
