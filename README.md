# Quiz Ngoại Ngữ — HCI Frontend

## 📌 Giới thiệu

Đây là phần **Frontend** của ứng dụng Quiz Ngoại Ngữ, xây dựng bằng HTML + Vanilla CSS + JavaScript thuần.
Tài liệu này dành cho **đội Backend** để hiểu rõ cấu trúc, API contract và cách tích hợp.

---

## 📁 Cấu trúc thư mục

```
HCI/
├── css/
│   └── style.css                  # Global styles (dùng chung toàn app)
├── js/
│   ├── auth.js                    # Quản lý JWT token & session
│   ├── api.js                     # Tầng gọi API tập trung (tất cả endpoint)
│   ├── ui.js                      # UI utilities: Toast, Loading, Error handling
│   └── app.js                     # App helpers (tương thích ngược)
├── teacher/                       # Các trang dành cho Giáo viên
│   ├── trangchugiaovien.html      # Trang chủ giáo viên
│   ├── Dsachlophocgvien.html      # Danh sách lớp học
│   ├── ttinlophocgiaovien.html    # Thông tin lớp học
│   ├── taobaitapgvien.html        # Tạo bài tập (giáo viên)
│   ├── Suabaitap.html             # Sửa bài tập
│   ├── ThuvienDSL.html            # Thư viện bài tập (giáo viên)
│   ├── TtinbaitapTV.html          # Thông tin bài tập (giáo viên)
│   └── taikhoangiaovien.html      # Tài khoản giáo viên
├── student/                       # Các trang dành cho Học sinh
│   ├── trangchu.html              # Trang chủ học sinh
│   ├── Dsachlophoc.html           # Danh sách lớp học
│   ├── ttinlophoc.html            # Thông tin lớp học
│   ├── lambaithuvien.html         # Làm bài tập
│   ├── ketqualbtv.html            # Kết quả bài tập
│   ├── ThuvienLSU.html            # Thư viện bài tập (học sinh)
│   ├── TtinbaitapLSU.html         # Thông tin bài tập (học sinh)
│   └── taikhoansinhvien.html      # Tài khoản học sinh
├── banlaai.html                   # Trang chọn vai trò (điểm vào đầu tiên)
├── dangky.html                    # Đăng ký học sinh
├── dangkygiaovien.html            # Đăng ký giáo viên
├── dangnhap.html                  # Đăng nhập học sinh
└── dangnhapgvien.html             # Đăng nhập giáo viên
```

---

## 🔐 Xác thực (Authentication)

### Cơ chế
- Frontend dùng **JWT Bearer Token** lưu trong `localStorage` với key `hci_access_token`
- Thông tin user lưu tại `localStorage` với key `hci_user_info`
- Mọi request đến API đều tự động gắn header: `Authorization: Bearer <token>`

### localStorage keys
| Key | Kiểu | Mô tả |
|---|---|---|
| `hci_access_token` | `string` | JWT access token |
| `hci_user_info` | `JSON string` | `{ id, username, role, email }` |
| `selectedClassCode` | `string` | Mã lớp đang được chọn (dùng giữa các trang) |
| `classList` | `JSON string` | Danh sách lớp tạm (mock — sẽ xóa khi có API) |

### Role hệ thống
| Role | Mô tả |
|---|---|
| `student` | Học sinh |
| `teacher` | Giáo viên |

---

## 🌐 API Contract

**Base URL:** `http://localhost:8080/api`

> Tất cả endpoint đã được define sẵn trong `js/api.js`.
> Backend cần implement đúng path, method và format response sau.

---

### 🔑 Auth — /auth

| Method | Endpoint | Body | Mô tả |
|---|---|---|---|
| `POST` | `/auth/login/student` | `{ username, password }` | Đăng nhập học sinh |
| `POST` | `/auth/login/teacher` | `{ username, password }` | Đăng nhập giáo viên |
| `POST` | `/auth/register` | `{ username, email, password }` | Đăng ký học sinh |
| `POST` | `/auth/register/teacher` | `{ username, email, password }` | Đăng ký giáo viên |
| `POST` | `/auth/refresh` | _(none)_ | Làm mới access token |

**Response đăng nhập thành công:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "username": "nguyen_van_a",
    "role": "teacher",
    "email": "a@example.com"
  }
}
```

---

### 🏫 Classes — /classes

| Method | Endpoint | Body | Mô tả |
|---|---|---|---|
| `GET` | `/classes/my` | — | Lấy danh sách lớp của user hiện tại |
| `GET` | `/classes/{id}` | — | Lấy thông tin 1 lớp |
| `GET` | `/classes/{id}/students` | — | Lấy danh sách học sinh trong lớp |
| `POST` | `/classes` | `{ name, teacherName, studentCount, code, subject }` | Tạo lớp mới (giáo viên) |
| `POST` | `/classes/join` | `{ code }` | Học sinh tham gia lớp bằng mã |

**Response GET /classes/my:**
```json
[
  {
    "id": 1,
    "name": "Lớp Tiếng Anh 1",
    "teacherName": "Nguyễn Văn A",
    "studentCount": 30,
    "code": "ENG10A1",
    "subject": "Tiếng Anh"
  }
]
```

---

### 📝 Quizzes — /quizzes

| Method | Endpoint | Body | Mô tả |
|---|---|---|---|
| `GET` | `/quizzes?classId={id}` | — | Lấy danh sách bài tập theo lớp |
| `GET` | `/quizzes/{id}` | — | Lấy thông tin 1 bài tập |
| `GET` | `/quizzes/{id}/questions` | — | Lấy danh sách câu hỏi của bài tập |
| `POST` | `/quizzes` | _(xem bên dưới)_ | Tạo bài tập mới |
| `PUT` | `/quizzes/{id}` | _(xem bên dưới)_ | Cập nhật bài tập |
| `DELETE` | `/quizzes/{id}` | — | Xóa bài tập |
| `POST` | `/quizzes/{id}/submit` | `{ answers: [...] }` | Học sinh nộp bài |

**Body POST /quizzes:**
```json
{
  "classId": 1,
  "title": "Bài tập Unit 1",
  "description": "Mô tả bài tập",
  "timeLimit": 30,
  "questions": [
    {
      "content": "Câu hỏi 1?",
      "type": "multiple_choice",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": "A"
    }
  ]
}
```

---

### 📊 Attempts & Kết quả — /attempts

| Method | Endpoint | Mô tả |
|---|---|---|
| `GET` | `/attempts/history?page=0&size=10` | Lịch sử làm bài của học sinh |
| `GET` | `/attempts/{id}` | Chi tiết 1 lần làm bài |
| `GET` | `/attempts/{id}/result` | Kết quả chi tiết (điểm, đáp án đúng/sai) |

**Response GET /attempts/{id}/result:**
```json
{
  "attemptId": 42,
  "quizTitle": "Bài tập Unit 1",
  "score": 8,
  "totalQuestions": 10,
  "correctCount": 8,
  "submittedAt": "2026-07-27T10:00:00Z",
  "answers": [
    {
      "questionId": 1,
      "selectedAnswer": "A",
      "correctAnswer": "A",
      "isCorrect": true
    }
  ]
}
```

---

### 📈 Thống kê — /stats

| Method | Endpoint | Mô tả |
|---|---|---|
| `GET` | `/stats/teacher/overview` | Tổng quan thống kê cho giáo viên |
| `GET` | `/stats/class/{classId}` | Thống kê theo lớp |
| `GET` | `/stats/quiz/{quizId}` | Thống kê theo bài tập |

---

### 👤 Tài khoản — /users

| Method | Endpoint | Body | Mô tả |
|---|---|---|---|
| `GET` | `/users/me` | — | Lấy thông tin profile người dùng |
| `PUT` | `/users/me` | `{ username, email }` | Cập nhật profile |
| `POST` | `/users/me/change-password` | `{ oldPassword, newPassword }` | Đổi mật khẩu |

---

## ⚠️ HTTP Error Codes — Frontend đang xử lý

Frontend đã có sẵn handler cho các mã lỗi sau (trong `js/ui.js`):

| HTTP Code | Xử lý |
|---|---|
| `400` | Toast warning: "Dữ liệu không hợp lệ" |
| `401` | Toast + tự động redirect về trang đăng nhập sau 2 giây |
| `403` | Toast error: "Không có quyền" |
| `404` | Toast warning: "Không tìm thấy dữ liệu" |
| `500` / `503` | Toast error: "Lỗi máy chủ" |
| `0` (Network) | Toast error: "Mất kết nối mạng" |

> **Lưu ý:** Khi trả lỗi, Backend nên có field `message` trong JSON để Frontend hiển thị đúng:
> ```json
> { "message": "Tên đăng nhập đã tồn tại." }
> ```

---

## 🔄 Luồng người dùng (User Flow)

```
banlaai.html (chọn vai trò)
    │
    ├── [Học sinh]  → dangnhap.html / dangky.html
    │                       ↓ (POST /auth/login/student)
    │               student/trangchu.html
    │                   ├── Dsachlophoc.html ──────── GET /classes/my
    │                   │   └── ttinlophoc.html ───── GET /classes/{id}
    │                   │       └── lambaithuvien.html ─ GET /quizzes/{id}/questions
    │                   │           └── ketqualbtv.html ─ POST /quizzes/{id}/submit
    │                   └── taikhoansinhvien.html ─── GET /users/me
    │
    └── [Giáo viên] → dangnhapgvien.html / dangkygiaovien.html
                            ↓ (POST /auth/login/teacher)
                    teacher/trangchugiaovien.html
                        ├── Dsachlophocgvien.html ─── GET /classes/my
                        │   └── ttinlophocgiaovien.html ─ GET /classes/{id}/students
                        ├── taobaitapgvien.html ────── POST /quizzes
                        ├── Suabaitap.html ─────────── PUT  /quizzes/{id}
                        ├── ThuvienDSL.html ─────────  GET /quizzes?classId={id}
                        └── taikhoangiaovien.html ──── GET /users/me
```

---

## 🚀 Hướng dẫn tích hợp

### Bước 1 — Kiểm tra BASE_URL
Mở `js/api.js`, thay URL backend thực tế:
```js
const BASE_URL = 'http://localhost:8080/api'; // đổi sang URL deploy thực
```

### Bước 2 — CORS
Backend cần cấu hình CORS cho phép origin từ domain của Frontend:
```
Access-Control-Allow-Origin: *   (hoặc domain cụ thể)
Access-Control-Allow-Headers: Authorization, Content-Type
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, PATCH
```

### Bước 3 — JWT Format
Payload JWT phải chứa field `exp` (Unix timestamp) để Frontend kiểm tra hết hạn:
```json
{
  "sub": "nguyen_van_a",
  "role": "teacher",
  "exp": 1753614600
}
```

### Bước 4 — Tích hợp từng endpoint
Khi Backend làm xong từng endpoint, Frontend thay thế dữ liệu mock bằng lời gọi `API.xxx()` tương ứng trong từng `page.js`.

---

*Tài liệu này được tạo tự động để hỗ trợ bàn giao Frontend → Backend.*
