import React, { useState } from 'react';

const ACK_KEY = 'COZY_COOKIE_NOTICE_ACK';

export default function CookieNotice({ onOpenPolicy, hasMobileCartBar = false }) {
  const [visible, setVisible] = useState(() => {
    try {
      return localStorage.getItem(ACK_KEY) !== '1';
    } catch {
      return true;
    }
  });

  if (!visible) return null;

  const acknowledge = () => {
    try {
      localStorage.setItem(ACK_KEY, '1');
    } catch {
      // bỏ qua
    }
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Thông báo về cookie"
      style={{
        position: 'fixed',
        left: '16px',
        right: '16px',
        bottom: hasMobileCartBar ? '86px' : '16px',
        maxWidth: '400px',
        zIndex: 45,
        backgroundColor: 'var(--bg-surface)',
        color: 'var(--text-body)',
        border: '1px solid var(--border-soft)',
        borderRadius: '14px',
        padding: '12px 14px',
        boxShadow: '0 10px 28px rgba(38, 23, 19, 0.18)',
        fontSize: '12.5px',
        lineHeight: 1.5,
      }}
    >
      <p style={{ marginBottom: '10px' }}>
        Website chỉ lưu giỏ hàng và lựa chọn của bạn trên trình duyệt để hoạt động. Chúng tôi không dùng cookie
        quảng cáo hay công cụ theo dõi.
      </p>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={acknowledge}
          style={{
            padding: '8px 16px',
            borderRadius: '999px',
            border: 'none',
            backgroundColor: 'var(--primary-600)',
            color: '#fff',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          Đã hiểu
        </button>
        <button
          type="button"
          onClick={onOpenPolicy}
          style={{
            padding: '8px 14px',
            borderRadius: '999px',
            border: '1px solid var(--border-soft)',
            backgroundColor: 'transparent',
            color: 'var(--text-dark)',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          Xem chính sách cookie
        </button>
      </div>
    </div>
  );
}
