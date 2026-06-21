// ============================================================
// js/api.js — Tầng gọi API tập trung
// Dự án: Quiz Ngoại Ngữ - HCI
// Dependency: auth.js phải được load trước
// ============================================================

const API = (() => {
  // ← Thay bằng URL backend thực tế khi deploy
  const BASE_URL = 'http://localhost:8080/api';

  // ══════════════════════════════════════════
  // HÀM GỌI API CỐT LÕI
  // ══════════════════════════════════════════

  async function request(method, endpoint, body = null) {
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    // Tự động gắn JWT token nếu có
    const token = Auth.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config = { method, headers };
    if (body) config.body = JSON.stringify(body);

    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, config);
      return await handleResponse(response);
    } catch (err) {
      // Lỗi mạng (không kết nối được server)
      if (err instanceof TypeError) {
        throw { status: 0, message: 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra mạng.' };
      }
      throw err;
    }
  }

  async function handleResponse(response) {
    let data = null;
    const contentType = response.headers.get('content-type');
    if (contentType?.includes('application/json')) {
      data = await response.json();
    }

    if (response.ok) return data; // 200-299 → thành công

    // Ném lỗi có cấu trúc để UI xử lý
    throw {
      status: response.status,
      message: data?.message || getDefaultErrorMessage(response.status),
      data,
    };
  }

  function getDefaultErrorMessage(status) {
    const messages = {
      400: 'Dữ liệu gửi lên không hợp lệ. Vui lòng kiểm tra lại.',
      401: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.',
      403: 'Bạn không có quyền thực hiện thao tác này.',
      404: 'Không tìm thấy dữ liệu yêu cầu.',
      422: 'Dữ liệu không đúng định dạng.',
      500: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.',
      503: 'Dịch vụ tạm thời không khả dụng.',
    };
    return messages[status] ?? `Lỗi không xác định (HTTP ${status})`;
  }

  // Shorthand methods
  const get   = (ep)        => request('GET', ep);
  const post  = (ep, body)  => request('POST', ep, body);
  const put   = (ep, body)  => request('PUT', ep, body);
  const del   = (ep)        => request('DELETE', ep);
  const patch = (ep, body)  => request('PATCH', ep, body);

  // ══════════════════════════════════════════
  // CÁC ENDPOINT CỤ THỂ CỦA DỰ ÁN
  // ══════════════════════════════════════════

  const auth = {
    loginStudent:  (data) => post('/auth/login/student', data),
    loginTeacher:  (data) => post('/auth/login/teacher', data),
    register:      (data) => post('/auth/register', data),
    registerTeacher: (data) => post('/auth/register/teacher', data),
    refreshToken:  ()     => post('/auth/refresh'),
  };

  const quiz = {
    getAll:       (classId)       => get(`/quizzes?classId=${classId}`),
    getById:      (id)            => get(`/quizzes/${id}`),
    getQuestions: (quizId)        => get(`/quizzes/${quizId}/questions`),
    submit:       (quizId, data)  => post(`/quizzes/${quizId}/submit`, data),
    getResult:    (attemptId)     => get(`/attempts/${attemptId}/result`),
    create:       (data)          => post('/quizzes', data),
    update:       (id, data)      => put(`/quizzes/${id}`, data),
    delete:       (id)            => del(`/quizzes/${id}`),
  };

  const history = {
    getStudentHistory: (page = 0, size = 10) =>
      get(`/attempts/history?page=${page}&size=${size}`),
    getAttemptDetail: (attemptId) => get(`/attempts/${attemptId}`),
  };

  const classes = {
    getMyClasses:  ()     => get('/classes/my'),
    getById:       (id)   => get(`/classes/${id}`),
    getStudents:   (id)   => get(`/classes/${id}/students`),
    create:        (data) => post('/classes', data),
    join:          (code) => post('/classes/join', { code }),
  };

  const stats = {
    getTeacherOverview: ()        => get('/stats/teacher/overview'),
    getClassStats:      (classId) => get(`/stats/class/${classId}`),
    getQuizStats:       (quizId)  => get(`/stats/quiz/${quizId}`),
  };

  const account = {
    getProfile:    ()     => get('/users/me'),
    updateProfile: (data) => put('/users/me', data),
    changePassword:(data) => post('/users/me/change-password', data),
  };

  return {
    get, post, put, del, patch,
    auth, quiz, history, classes, stats, account,
  };
})();
