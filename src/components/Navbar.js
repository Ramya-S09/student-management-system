import React from 'react';

function Navbar({ totalStudents }) {
  return (
    <nav
      style={{
        background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 60%, #3b82f6 100%)',
        boxShadow: '0 2px 16px rgba(37,99,235,0.25)',
        padding: '0',
      }}
      className="navbar navbar-dark mb-4"
    >
      <div className="container py-2 d-flex align-items-center justify-content-between">
        {/* Brand */}
        <div className="d-flex align-items-center gap-3">
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 10,
              background: 'rgba(255,255,255,0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
            }}
          >
            🎓
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.15rem', letterSpacing: '-0.01em', lineHeight: 1.1 }}>
              Student Management System
            </div>
            <div style={{ fontSize: '0.75rem', opacity: 0.75, fontWeight: 400 }}>
              Full-Stack Project · React + Spring Boot + MySQL
            </div>
          </div>
        </div>

        {/* Stats pill */}
        <div
          style={{
            background: 'rgba(255,255,255,0.15)',
            border: '1px solid rgba(255,255,255,0.25)',
            borderRadius: 20,
            padding: '6px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.85rem',
            fontWeight: 500,
          }}
        >
          <i className="bi bi-people-fill"></i>
          <span>{totalStudents} Students</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
