// Dá»¯ liá»‡u mẫu
        const quizData = {
            name: "Ã”n tập từ vựng - School",
            subject: "Tiếng Anh- Từ vựng",
            description: "BÃ i táº­p Ã´n táº­p vá» tá»« vá»±ng trÆ°á»ng há»c",
            questionType: "Má»™t Ä‘Ã¡p Ã¡n Ä‘úng",
            level: "Dá»…",
            timeLimit: 1,
            date: "03/12/2025",
            questions: [
                {
                    question: "School có nghĩa là gì? ",
                    answers: ["nhà", "trÆ°á»ng há»c", "lá»›p há»c"],
                    correctAnswer: 1
                },
                {
                    question: "Há»c tiáº¿ng anh lÃ ?",
                    answers: ["Study", "Love", "Famiy"],
                    correctAnswer: 0
                },
            
            ]
        };

        let currentQuestion = 0;
        let userAnswers = new Array(quizData.questions.length).fill(null);
        let timeRemaining = quizData.timeLimit * 60; // Convert to seconds
        let timerInterval;

        // Load quiz info
        function loadQuizInfo() {
            document.getElementById('quizName').textContent = quizData.name;
            document.getElementById('subject').textContent = quizData.subject;
            document.getElementById('description').textContent = quizData.description;
            document.getElementById('questionType').textContent = quizData.questionType;
            document.getElementById('level').textContent = quizData.level;
            document.getElementById('totalQuestions').textContent = quizData.questions.length;
            document.getElementById('timeLimit').textContent = quizData.timeLimit;
            document.getElementById('date').textContent = quizData.date;
        }

        // Load question
        function loadQuestion() {
            const q = quizData.questions[currentQuestion];
            document.getElementById('questionText').textContent = q.question;
            
            const container = document.getElementById('answersContainer');
            container.innerHTML = '';
            
            q.answers.forEach((answer, index) => {
                const selected = userAnswers[currentQuestion] === index ? 'selected' : '';
                const checked = userAnswers[currentQuestion] === index ? 'checked' : '';
                container.innerHTML += `
                    <div class="answer-option ${selected}" onclick="selectAnswer(${index})">
                        <input type="radio" name="answer" class="answer-radio" id="answer${index}" ${checked}>
                        <label class="answer-text" for="answer${index}">ÄÃ¡p Ã¡n: ${answer}</label>
                    </div>
                `;
            });

            // Update page indicator
            document.getElementById('pageIndicator').textContent = `${currentQuestion + 1}/${quizData.questions.length}`;

            // Update navigation buttons
            document.getElementById('prevBtn').disabled = currentQuestion === 0;
            document.getElementById('nextBtn').disabled = currentQuestion === quizData.questions.length - 1;
        }

        // Select answer
        function selectAnswer(index) {
            userAnswers[currentQuestion] = index;
            document.querySelectorAll('.answer-option').forEach((opt, i) => {
                if (i === index) {
                    opt.classList.add('selected');
                } else {
                    opt.classList.remove('selected');
                }
            });
        }

        // Navigation
        function prevQuestion() {
            if (currentQuestion > 0) {
                currentQuestion--;
                loadQuestion();
            }
        }

        function nextQuestion() {
            if (currentQuestion < quizData.questions.length - 1) {
                currentQuestion++;
                loadQuestion();
            }
        }

        // Timer
        function startTimer() {
            timerInterval = setInterval(() => {
                timeRemaining--;
                const minutes = Math.floor(timeRemaining / 60);
                const seconds = timeRemaining % 60;
                document.getElementById('timer').textContent = 
                    `Thá»i gian: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                
                if (timeRemaining <= 0) {
                    clearInterval(timerInterval);
                    alert('Háº¿t giá» lÃ m bÃ i!');
                    submitQuiz();
                }
            }, 1000);
        }

        // Submit quiz
        // Submit quiz
function submitQuiz() {
    clearInterval(timerInterval);
    
    // Calculate score
    let correct = 0;
    quizData.questions.forEach((q, index) => {
        if (userAnswers[index] === q.correctAnswer) {
            correct++;
        }
    });

    // Save results to localStorage
    const results = {
        quizName: quizData.name,
        totalQuestions: quizData.questions.length,
        correctAnswers: correct,
        incorrectAnswers: quizData.questions.length - correct,
        score: ((correct / quizData.questions.length) * 100).toFixed(1),
        timeTaken: quizData.timeLimit * 60 - timeRemaining
    };

    // QUAN TRá»ŒNG: LÆ°u cáº£ dá»¯ liá»‡u cÃ¢u há»i vÃ  cÃ¢u tráº£ lá»i cá»§a user
    const quizDataForResults = {
        questions: quizData.questions,
        userAnswers: userAnswers
    };

    localStorage.setItem('quizResults', JSON.stringify(results));
    localStorage.setItem('currentQuizData', JSON.stringify(quizDataForResults));
    
    // Redirect to results page
    window.location.href = "ketqualbtv.html";
}

        // Navbar functions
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
        loadQuizInfo();
        loadQuestion();
        startTimer();
