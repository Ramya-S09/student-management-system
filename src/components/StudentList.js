import React, { useState } from 'react';

const deptColors = {
  'Computer Science':              { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' },
  'Information Technology':        { bg: '#f0fdf4', text: '#16a34a', border: '#bbf7d0' },
  'Electronics & Communication':   { bg: '#fef3c7', text: '#d97706', border: '#fde68a' },
  'Mechanical Engineering':        { bg: '#fce7f3', text: '#be185d', border: '#fbcfe8' },
  'Civil Engineering':             { bg: '#f3f4f6', text: '#374151', border: '#d1d5db' },
  'Electrical Engineering':        { bg: '#fff7ed', text: '#c2410c', border: '#fed7aa' },
  'Chemical Engineering':          { bg: '#f5f3ff', text: '#6d28d9', border: '#ddd6fe' },
  'Business Administration':       { bg: '#ecfeff', text: '#0e7490', border: '#a5f3fc' },
};

function DeptBadge({ dept }) {
  const color = deptColors[dept] || { bg: '#f1f5f9', text: '#475569', border: '#cbd5e1' };
  return (
    <span style={{
      background: color.bg,
      color: color.text,
      border: `1px solid ${color.border}`,
      borderRadius: 6,
      padding: '3px 10px',
      fontSize: '0.77rem',
      fontWeight: 600,
      whiteSpace: 'nowrap',
    }}>
      {dept || '—'}
    </span>
  );
}

function StudentList({ students, onEdit, onDelete, loading }) {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  const departments = [...new Set(students.map((s) => s.department).filter(Boolean))];

  const filtered = students.filter((s) => {
    const q = search.toLowerCase();
    const matchSearch =
      s.firstName.toLowerCase().includes(q) ||
      s.lastName.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      (s.phone && s.phone.includes(q));
    const matchDept = deptFilter ? s.department === deptFilter : true;
    return matchSearch && matchDept;
  });

  const confirmDelete = (id) => setDeleteId(id);
  const handleDeleteConfirm = () => { onDelete(deleteId); setDeleteId(null); };

  if (loading) {
    return (
      <div className="card fade-in">
        <div className="card-body text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3 text-muted">Loading students...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="card fade-in">
        {/* Header */}
        <div
          className="card-header d-flex align-items-center justify-content-between flex-wrap gap-2"
          style={{
            background: 'linear-gradient(90deg,#1e293b,#334155)',
            borderRadius: '12px 12px 0 0',
            border: 'none',
            padding: '14px 20px',
          }}
        >
          <div className="d-flex align-items-center gap-2 text-white">
            <i className="bi bi-table" style={{ fontSize: 18 }}></i>
            <span style={{ fontWeight: 600, fontSize: '1rem' }}>All Students</span>
            <span style={{
              background: 'rgba(255,255,255,0.18)',
              borderRadius: 20,
              padding: '2px 10px',
              fontSize: '0.8rem',
              fontWeight: 600,
            }}>
              {filtered.length} / {students.length}
            </span>
          </div>

          {/* Search & Filter */}
          <div className="d-flex gap-2 flex-wrap">
            <div className="input-group input-group-sm" style={{ width: 200 }}>
              <span className="input-group-text" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff' }}>
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '0 6px 6px 0' }}
              />
            </div>
            <select
              className="form-select form-select-sm"
              style={{ width: 160, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: 6 }}
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
            >
              <option value="" style={{ color: '#1e293b' }}>All Departments</option>
              {departments.map((d) => (
                <option key={d} value={d} style={{ color: '#1e293b' }}>{d}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className="card-body text-center py-5">
            <i className="bi bi-inbox" style={{ fontSize: 48, color: '#cbd5e1' }}></i>
            <p className="mt-3 text-muted fw-500">
              {students.length === 0
                ? 'No students added yet. Add your first student above!'
                : 'No students match your search.'}
            </p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead style={{ background: '#f8fafc' }}>
                <tr>
                  <th style={{ paddingLeft: 20, width: 50 }}>#</th>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Department</th>
                  <th style={{ textAlign: 'right', paddingRight: 20 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s, i) => (
                  <tr key={s.id} style={{ transition: 'background 0.15s' }}>
                    <td style={{ paddingLeft: 20, color: '#94a3b8', fontWeight: 500 }}>{i + 1}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div style={{
                          width: 36, height: 36, borderRadius: '50%',
                          background: `hsl(${(s.firstName.charCodeAt(0) * 40) % 360},60%,88%)`,
                          color: `hsl(${(s.firstName.charCodeAt(0) * 40) % 360},50%,35%)`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontWeight: 700, fontSize: '0.9rem', flexShrink: 0,
                        }}>
                          {s.firstName[0]}{s.lastName[0]}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.91rem', color: '#1e293b' }}>
                            {s.firstName} {s.lastName}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ color: '#475569', fontSize: '0.88rem' }}>
                      <i className="bi bi-envelope me-1" style={{ color: '#94a3b8' }}></i>
                      {s.email}
                    </td>
                    <td style={{ color: '#475569', fontSize: '0.88rem' }}>
                      {s.phone
                        ? <><i className="bi bi-telephone me-1" style={{ color: '#94a3b8' }}></i>{s.phone}</>
                        : <span style={{ color: '#cbd5e1' }}>—</span>}
                    </td>
                    <td><DeptBadge dept={s.department} /></td>
                    <td style={{ textAlign: 'right', paddingRight: 20 }}>
                      <button
                        className="btn btn-sm me-2"
                        onClick={() => onEdit(s)}
                        style={{ background: '#fef3c7', color: '#d97706', border: '1px solid #fde68a', fontWeight: 500, padding: '4px 12px' }}
                      >
                        <i className="bi bi-pencil me-1"></i>Edit
                      </button>
                      <button
                        className="btn btn-sm"
                        onClick={() => confirmDelete(s.id)}
                        style={{ background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', fontWeight: 500, padding: '4px 12px' }}
                      >
                        <i className="bi bi-trash me-1"></i>Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal (pure Bootstrap, no JS dependency) */}
      {deleteId && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.45)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 9999, animation: 'fadeInUp 0.2s ease',
          }}
        >
          <div className="card" style={{ maxWidth: 400, width: '90%', padding: 0 }}>
            <div className="card-body p-4 text-center">
              <div style={{ fontSize: 48, marginBottom: 12 }}>🗑️</div>
              <h5 style={{ fontWeight: 700, color: '#1e293b' }}>Delete Student?</h5>
              <p className="text-muted mb-4" style={{ fontSize: '0.9rem' }}>
                This action cannot be undone. The student record will be permanently removed.
              </p>
              <div className="d-flex gap-2 justify-content-center">
                <button
                  className="btn px-4"
                  onClick={handleDeleteConfirm}
                  style={{ background: '#dc2626', color: '#fff', border: 'none', fontWeight: 600 }}
                >
                  <i className="bi bi-trash me-2"></i>Yes, Delete
                </button>
                <button
                  className="btn btn-outline-secondary px-4"
                  onClick={() => setDeleteId(null)}
                  style={{ fontWeight: 500 }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default StudentList;
