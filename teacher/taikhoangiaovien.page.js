/* TAB SWITCH */
        function switchTab(index) {
            let tabs = document.querySelectorAll(".tab");
            let cards = ["card1", "card2", "card3"];

            tabs.forEach(t => t.classList.remove("active"));
            tabs[index].classList.add("active");

            cards.forEach((id, i) =>
                document.getElementById(id).style.display = i === index ? "block" : "none"
            );
        }

        /* NAVBAR */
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

        document.addEventListener('click', function(e){
            const lib = document.getElementById('libraryBtn');
            const menu = document.getElementById('dropdownMenu');
            const profileBtn = document.getElementById('userProfileBtn');

            if(!lib.contains(e.target)){
                menu.style.display='none';
                lib.classList.remove('active');
            }
        });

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

        // Profile page - keep button active
        document.getElementById('userProfileBtn').classList.add('active-state');

        // Láº¥y tÃªn ngÆ°á»i dÃ¹ng tá»« localStorage vÃ  hiá»ƒn thá»‹
        const userName = localStorage.getItem("username") || "NPN";
        const profileNameBtn = document.querySelector('#userProfileBtn span');
        if (profileNameBtn) {
            profileNameBtn.textContent = userName;
        }

        // ============== QUáº¢N LÃ THÃ”NG TIN CƠ BẢN ==============
        const saveBtn = document.getElementById('saveBtn');
        const confirmModal = document.getElementById('confirmModal');
        const successModal = document.getElementById('successModal');
        const confirmSaveBtn = document.getElementById('confirmSave');
        const cancelSaveBtn = document.getElementById('cancelSave');
        const avatarInput = document.getElementById('avatarInput');
        const avatar = document.getElementById('avatar');

        // LÆ°u dá»¯ liá»‡u ban Ä‘ầu
        let originalData = {
            fullName: document.getElementById('fullName').value,
            phone: document.getElementById('phone').value,
            gender: document.getElementById('gender').value,
            birthdate: document.getElementById('birthdate').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            avatar: null
        };

        // Xá»­ lÃ½ thay Ä‘á»•i áº£nh Ä‘áº¡i diá»‡n
        avatarInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    avatar.innerHTML = `<img src="${e.target.result}" alt="Avatar">`;
                };
                reader.readAsDataURL(file);
            }
        });

        // Nút Lưu
        saveBtn.addEventListener('click', () => {
            confirmModal.classList.add('active');
        });

        // Xác nhận lưu
        confirmSaveBtn.addEventListener('click', () => {
            // LÆ°u dá»¯ liá»‡u má»›i
            originalData = {
                fullName: document.getElementById('fullName').value,
                phone: document.getElementById('phone').value,
                gender: document.getElementById('gender').value,
                birthdate: document.getElementById('birthdate').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                avatar: avatar.innerHTML
            };

            confirmModal.classList.remove('active');
            successModal.classList.add('active');

            // Tá»± Ä‘á»™ng Ä‘óng modal thành công sau 2 giây
            setTimeout(() => {
                successModal.classList.remove('active');
            }, 2000);
        });

        // Hủy lưu - quay lại
        cancelSaveBtn.addEventListener('click', () => {
            confirmModal.classList.remove('active');
        });

        // ÄÃ³ng modal khi click bÃªn ngoÃ i
        confirmModal.addEventListener('click', (e) => {
            if (e.target === confirmModal) {
                confirmModal.classList.remove('active');
            }
        });

        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });

        // ============== QUáº¢N LÃ Äá»”I MẬT KHẨU ==============
        const changePasswordBtn = document.getElementById('changePasswordBtn');
        const confirmPasswordModal = document.getElementById('confirmPasswordModal');
        const successPasswordModal = document.getElementById('successPasswordModal');
        const confirmPasswordSaveBtn = document.getElementById('confirmPasswordSave');
        const cancelPasswordSaveBtn = document.getElementById('cancelPasswordSave');
        const oldPasswordInput = document.getElementById('oldPassword');
        const newPasswordInput = document.getElementById('newPassword');
        const confirmPasswordInput = document.getElementById('confirmPassword');

        // Lấy mật khẩu từ localStorage (máº­t kháº©u hiá»‡n tại)
        let currentPassword = localStorage.getItem('password') || '';
        let tempOldPassword = currentPassword; // LÆ°u máº­t kháº©u táº¡m Ä‘á»ƒ quay lại

        // Hiá»ƒn thá»‹ mật khẩu cũ khi load trang
        oldPasswordInput.value = currentPassword;

        // NÃºt LÆ°u Ä‘á»•i mật khẩu
        changePasswordBtn.addEventListener('click', () => {
            const newPass = newPasswordInput.value.trim();
            const confirmPass = confirmPasswordInput.value.trim();

            // Validate
            if (!newPass || !confirmPass) {
                alert('Vui lÃ²ng Ä‘iá»n Ä‘áº§y Ä‘ủ thông tin!');
                return;
            }

            if (newPass === currentPassword) {
                alert('Máº­t kháº©u má»›i khÃ´ng Ä‘Æ°á»£c trÃ¹ng vá»›i mật khẩu cũ!');
                return;
            }

            if (newPass !== confirmPass) {
                alert('Máº­t kháº©u má»›i vÃ  xÃ¡c nháº­n máº­t kháº©u khÃ´ng khá»›p!');
                return;
            }

            // Má»Ÿ modal xác nhận
            confirmPasswordModal.classList.add('active');
        });

        // XÃ¡c nháº­n lÆ°u máº­t kháº©u má»›i
        confirmPasswordSaveBtn.addEventListener('click', () => {
            const newPass = newPasswordInput.value.trim();

            // LÆ°u máº­t kháº©u má»›i vào localStorage
            localStorage.setItem('password', newPass);
            currentPassword = newPass;
            tempOldPassword = newPass; // Cập nhật mật khẩu tạm

            // Cáº­p nháº­t máº­t kháº©u cÅ© hiá»ƒn thá»‹
            oldPasswordInput.value = newPass;

            // Xóa input
            newPasswordInput.value = '';
            confirmPasswordInput.value = '';

            // ÄÃ³ng modal xÃ¡c nháº­n
            confirmPasswordModal.classList.remove('active');

            // Hiá»ƒn thá»‹ modal thành công
            successPasswordModal.classList.add('active');

            // Tá»± Ä‘á»™ng Ä‘óng modal thành công sau 2 giây
            setTimeout(() => {
                successPasswordModal.classList.remove('active');
            }, 2000);
        });

        // Hủy lưu mật khẩu - quay lại
        cancelPasswordSaveBtn.addEventListener('click', () => {
            // Quay vá» máº­t kháº©u cÅ© (chưa update)
            oldPasswordInput.value = tempOldPassword;
            newPasswordInput.value = '';
            confirmPasswordInput.value = '';
            confirmPasswordModal.classList.remove('active');
        });

        // ÄÃ³ng modal khi click bÃªn ngoÃ i
        confirmPasswordModal.addEventListener('click', (e) => {
            if (e.target === confirmPasswordModal) {
                oldPasswordInput.value = tempOldPassword;
                newPasswordInput.value = '';
                confirmPasswordInput.value = '';
                confirmPasswordModal.classList.remove('active');
            }
        });

        successPasswordModal.addEventListener('click', (e) => {
            if (e.target === successPasswordModal) {
                successPasswordModal.classList.remove('active');
            }
        });

        // ============== QUáº¢N LÃ ÄÄ‚NG XUẤT ==============
        const logoutBtn = document.getElementById('logoutBtn');
        const confirmLogoutModal = document.getElementById('confirmLogoutModal');
        const successLogoutModal = document.getElementById('successLogoutModal');
        const confirmLogoutBtn = document.getElementById('confirmLogout');
        const cancelLogoutBtn = document.getElementById('cancelLogout');

        // NÃºt ÄÄƒng xuất
        logoutBtn.addEventListener('click', () => {
            confirmLogoutModal.classList.add('active');
        });

        // XÃ¡c nháº­n Ä‘Äƒng xuất
        confirmLogoutBtn.addEventListener('click', () => {
            // XÃ³a thÃ´ng tin Ä‘Äƒng nhập (nếu cần)
            // localStorage.removeItem('username');
            // localStorage.removeItem('password');

            confirmLogoutModal.classList.remove('active');
            successLogoutModal.classList.add('active');

            // Sau 2 giÃ¢y chuyá»ƒn vá» trang "Bạn là ai"
            setTimeout(() => {
                successLogoutModal.classList.remove('active');
                window.location.href = "../banlaai.html"; // Thay Ä‘á»•i tên file nếu cần
            }, 2000);
        });

        // Há»§y Ä‘Äƒng xuất - quay vá» ThÃ´ng tin cÆ¡ báº£n
        cancelLogoutBtn.addEventListener('click', () => {
            confirmLogoutModal.classList.remove('active');
            switchTab(0); // Chuyá»ƒn vá» tab ThÃ´ng tin cÆ¡ báº£n
        });

        // ÄÃ³ng modal khi click bÃªn ngoÃ i
        confirmLogoutModal.addEventListener('click', (e) => {
            if (e.target === confirmLogoutModal) {
                confirmLogoutModal.classList.remove('active');
                switchTab(0); // Chuyá»ƒn vá» tab ThÃ´ng tin cÆ¡ báº£n
            }
        });

        successLogoutModal.addEventListener('click', (e) => {
            if (e.target === successLogoutModal) {
                successLogoutModal.classList.remove('active');
                window.location.href = "../banlaai.html";
            }
        });
