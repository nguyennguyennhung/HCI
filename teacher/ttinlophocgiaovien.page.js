/* TAB SWITCH */
        function switchTab(index) {
            let tabs = document.querySelectorAll(".tab");
            let cards = ["card1", "card2", "card3", "card4"];


            tabs.forEach(t => t.classList.remove("active"));
            tabs[index].classList.add("active");


            cards.forEach((id, i) =>
                document.getElementById(id).style.display = i === index ? "block" : "none"
            );
        }


        /* NAVBAR */
 function goHome() {
            window.location.href = "trangchugiaovien.html";
        }


        function goClass() {
            window.location.href = "../student/Dsachlophoc.html";
        }


        function createQuiz() {
            window.location.href = "taobaitapgvien.html";
        }


        // Láº¥y tÃªn ngÆ°á»i dÃ¹ng tá»« localStorage
        const userName = localStorage.getItem("username") || "NPN";
        const profileNameBtn = document.querySelector('#userProfileBtn span');
        if (profileNameBtn) {
            profileNameBtn.textContent = userName;
        }


        // Copy class code
        function copyClassCode() {
            const classCode = document.getElementById('classCodeInput').value;
            navigator.clipboard.writeText(classCode).then(() => {
                alert('ÄÃ£ sao chÃ©p mÃ£ lá»›p: ' + classCode);
            });
        }


        // Form management
        const saveBtn = document.getElementById('saveBtn');
        const confirmModal = document.getElementById('confirmModal');
        const successModal = document.getElementById('successModal');
        const confirmSaveBtn = document.getElementById('confirmSave');
        const cancelSaveBtn = document.getElementById('cancelSave');


        // LÆ°u dá»¯ liá»‡u ban Ä‘ầu
        let originalData = {
            teacher: document.getElementById('teacherInput').value,
            students: document.getElementById('studentsInput').value,
            classCode: document.getElementById('classCodeInput').value,
            subject: document.getElementById('subjectInput').value
        };
   // Nút Lưu
        saveBtn.addEventListener('click', () => {
            confirmModal.classList.add('active');
        });


        // Xác nhận lưu
        confirmSaveBtn.addEventListener('click', () => {
            // LÆ°u dá»¯ liá»‡u má»›i
            originalData = {
                teacher: document.getElementById('teacherInput').value,
                students: document.getElementById('studentsInput').value,
                classCode: document.getElementById('classCodeInput').value,
                subject: document.getElementById('subjectInput').value
            };


            confirmModal.classList.remove('active');
            successModal.classList.add('active');


            // Tá»± Ä‘á»™ng Ä‘óng modal thành công sau 2 giây
            setTimeout(() => {
                successModal.classList.remove('active');
            }, 2000);
        });


        // Hủy lưu - quay lại (khÃ´i phá»¥c dá»¯ liá»‡u cũ)
        cancelSaveBtn.addEventListener('click', () => {
            // KhÃ´i phá»¥c dá»¯ liá»‡u ban Ä‘ầu
            document.getElementById('teacherInput').value = originalData.teacher;
            document.getElementById('studentsInput').value = originalData.students;
            document.getElementById('classCodeInput').value = originalData.classCode;
            document.getElementById('subjectInput').value = originalData.subject;
           
            confirmModal.classList.remove('active');
        });


        // ÄÃ³ng modal khi click bÃªn ngoÃ i
confirmModal.addEventListener('click', (e) => {
            if (e.target === confirmModal) {
                // KhÃ´i phá»¥c dá»¯ liá»‡u ban Ä‘ầu
                document.getElementById('teacherInput').value = originalData.teacher;
                document.getElementById('studentsInput').value = originalData.students;
                document.getElementById('classCodeInput').value = originalData.classCode;
                document.getElementById('subjectInput').value = originalData.subject;
               
                confirmModal.classList.remove('active');
            }
        });


        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
