// ============================================================
// js/ui.js — UI Utilities: Toast, Loading, Error Handling
// Dự án: Quiz Ngoại Ngữ - HCI
// ============================================================

const UI = (() => {

  // ══════════════════════════════════════════
  // TOAST NOTIFICATION (thay thế alert())
  // ══════════════════════════════════════════

  function _ensureToastStyles() {
    if (document.getElementById('hci-toast-style')) return;
    const style = document.createElement('style');
    style.id = 'hci-toast-style';
    style.textContent = `
      #hci-toast-container {
        position: fixed; top: 24px; right: 24px; z-index: 9999;
        display: flex; flex-direction: column; gap: 10px;
        pointer-events: none; max-width: 360px;
      }
      .hci-toast {
        background: #fff;
        padding: 14px 18px;
        border-radius: 14px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.14);
        display: flex;
        align-items: flex-start;
        gap: 10px;
        font-family: 'Be Vietnam Pro', 'Segoe UI', system-ui, sans-serif;
        font-size: 0.875rem;
        color: #1f2937;
        pointer-events: all;
        border-left: 4px solid currentColor;
        animation: hciToastIn 0.3s cubic-bezier(.21,1.02,.73,1) forwards;
      }
      .hci-toast.removing {
        animation: hciToastOut 0.25s ease forwards;
      }
      .hci-toast-icon { font-size: 1.1rem; flex-shrink: 0; margin-top: 1px; }
      .hci-toast-msg  { line-height: 1.5; }
      @keyframes hciToastIn  { from { opacity:0; transform:translateX(24px) scale(.97) } to { opacity:1; transform:translateX(0) scale(1) } }
      @keyframes hciToastOut { from { opacity:1; transform:translateX(0) } to { opacity:0; transform:translateX(24px) } }

      #hci-loading-overlay {
        position: fixed; inset: 0;
        background: rgba(255,255,255,0.82);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        z-index: 8888;
        display: flex; flex-direction: column;
        align-items: center; justify-content: center; gap: 18px;
      }
      .hci-spinner {
        width: 48px; height: 48px;
        border: 4px solid #e5e7eb;
        border-top-color: #0453f4;
        border-radius: 50%;
        animation: hciSpin 0.75s linear infinite;
      }
      @keyframes hciSpin { to { transform: rotate(360deg) } }
      .hci-loading-text {
        color: #4b5563;
        font-family: 'Be Vietnam Pro', 'Segoe UI', system-ui, sans-serif;
        font-size: 0.95rem; margin: 0;
      }
    `;
    document.head.appendChild(style);
  }

  function toast(message, type = 'info', duration = 3500) {
    _ensureToastStyles();

    let container = document.getElementById('hci-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'hci-toast-container';
      document.body.appendChild(container);
    }

    const cfg = {
      success: { icon: '✅', color: '#10b981' },
      error:   { icon: '❌', color: '#ef4444' },
      warning: { icon: '⚠️', color: '#f59e0b' },
      info:    { icon: 'ℹ️', color: '#3b82f6' },
    }[type] ?? { icon: 'ℹ️', color: '#3b82f6' };

    const el = document.createElement('div');
    el.className = 'hci-toast';
    el.style.color = cfg.color;
    el.innerHTML = `
      <span class="hci-toast-icon">${cfg.icon}</span>
      <span class="hci-toast-msg">${message}</span>
    `;

    container.appendChild(el);

    setTimeout(() => {
      el.classList.add('removing');
      setTimeout(() => el.remove(), 280);
    }, duration);
  }

  // ══════════════════════════════════════════
  // LOADING OVERLAY
  // ══════════════════════════════════════════

  function showLoading(message = 'Đang tải...') {
    _ensureToastStyles();
    let overlay = document.getElementById('hci-loading-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'hci-loading-overlay';
      overlay.innerHTML = `
        <div class="hci-spinner"></div>
        <p id="hci-loading-text" class="hci-loading-text">${message}</p>
      `;
      document.body.appendChild(overlay);
    } else {
      document.getElementById('hci-loading-text').textContent = message;
      overlay.style.display = 'flex';
    }
  }

  function hideLoading() {
    const overlay = document.getElementById('hci-loading-overlay');
    if (overlay) overlay.style.display = 'none';
  }

  // ══════════════════════════════════════════
  // XỬ LÝ LỖI API TẬP TRUNG
  // ══════════════════════════════════════════

  function handleApiError(error) {
    hideLoading();
    console.error('[HCI API Error]', error);

    switch (error?.status) {
      case 0:
        toast('Mất kết nối mạng. Vui lòng kiểm tra internet.', 'error');
        break;
      case 400:
        toast(error.message || 'Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.', 'warning');
        break;
      case 401:
        toast('Phiên đăng nhập hết hạn. Đang chuyển về trang đăng nhập...', 'warning', 2000);
        setTimeout(() => Auth.logout(), 2000);
        break;
      case 403:
        toast('Bạn không có quyền thực hiện thao tác này.', 'error');
        break;
      case 404:
        toast('Không tìm thấy dữ liệu. Vui lòng thử lại.', 'warning');
        break;
      case 500:
      case 503:
        toast('Lỗi máy chủ. Vui lòng thử lại sau ít phút.', 'error');
        break;
      default:
        toast(error?.message || 'Đã xảy ra lỗi không xác định.', 'error');
    }
  }

  // ══════════════════════════════════════════
  // EMPTY STATE
  // ══════════════════════════════════════════

  function renderEmpty(container, message = 'Không có dữ liệu', icon = '📭') {
    if (typeof container === 'string') {
      container = document.getElementById(container);
    }
    if (!container) return;
    container.innerHTML = `
      <div style="text-align:center;padding:60px 20px;color:#9ca3af">
        <div style="font-size:3rem;margin-bottom:12px">${icon}</div>
        <p style="font-size:1rem;margin:0;font-family:'Be Vietnam Pro',sans-serif">${message}</p>
      </div>
    `;
  }

  // ══════════════════════════════════════════
  // FORMAT TIỆN ÍCH
  // ══════════════════════════════════════════

  function formatDate(isoString) {
    if (!isoString) return '—';
    return new Date(isoString).toLocaleDateString('vi-VN', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  }

  function formatScore(score, total) {
    return `${score}/${total}`;
  }

  return {
    toast,
    showLoading, hideLoading,
    handleApiError,
    renderEmpty,
    formatDate, formatScore,
  };
})();
