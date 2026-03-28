import React, { useEffect } from 'react';

const toastStyles = {
  success: { bg: '#f0fdf4', border: '#86efac', icon: 'bi-check-circle-fill', color: '#16a34a' },
  error:   { bg: '#fef2f2', border: '#fca5a5', icon: 'bi-x-circle-fill',     color: '#dc2626' },
  info:    { bg: '#eff6ff', border: '#93c5fd', icon: 'bi-info-circle-fill',   color: '#2563eb' },
};

function Toast({ message, type = 'success', onClose }) {
  const style = toastStyles[type] || toastStyles.success;

  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      style={{
        background: style.bg,
        border: `1px solid ${style.border}`,
        borderRadius: 10,
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
        minWidth: 280,
        animation: 'fadeInUp 0.25s ease',
      }}
    >
      <i className={`bi ${style.icon}`} style={{ color: style.color, fontSize: 18, flexShrink: 0 }}></i>
      <span style={{ fontWeight: 500, fontSize: '0.9rem', color: '#1e293b', flex: 1 }}>{message}</span>
      <button
        onClick={onClose}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 0, lineHeight: 1 }}
      >
        <i className="bi bi-x-lg" style={{ fontSize: 14 }}></i>
      </button>
    </div>
  );
}

export default Toast;
