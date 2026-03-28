import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import Toast from './components/Toast';
import StudentService from './services/StudentService';

function App() {
  const [students, setStudents]   = useState([]);
  const [editData, setEditData]   = useState(null);
  const [loading, setLoading]     = useState(false);
  const [listLoading, setListLoading] = useState(true);
  const [toast, setToast]         = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const fetchStudents = useCallback(async () => {
    setListLoading(true);
    try {
      const res = await StudentService.getAll();
      setStudents(res.data);
    } catch (err) {
      showToast('Failed to load students. Is the backend running?', 'error');
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleSubmit = async (form) => {
    setLoading(true);
    try {
      if (editData) {
        await StudentService.update(editData.id, form);
        showToast(`${form.firstName} ${form.lastName} updated successfully!`, 'success');
      } else {
        await StudentService.create(form);
        showToast(`${form.firstName} ${form.lastName} added successfully!`, 'success');
      }
      setEditData(null);
      fetchStudents();
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong. Please try again.';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await StudentService.delete(id);
      showToast('Student deleted successfully.', 'info');
      fetchStudents();
    } catch (err) {
      showToast('Failed to delete student.', 'error');
    }
  };

  const handleEdit = (student) => {
    setEditData(student);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9' }}>
      <Navbar totalStudents={students.length} />

      <div className="container pb-5" style={{ maxWidth: 1100 }}>
        {/* Stats Row */}
        <div className="row g-3 mb-4">
          {[
            { label: 'Total Students', value: students.length, icon: 'bi-people-fill', color: '#2563eb', bg: '#eff6ff' },
            { label: 'Departments', value: new Set(students.map(s => s.department).filter(Boolean)).size, icon: 'bi-building', color: '#16a34a', bg: '#f0fdf4' },
            { label: 'Added Today', value: students.filter(s => {
              if (!s.createdAt) return false;
              const d = new Date(s.createdAt);
              const now = new Date();
              return d.toDateString() === now.toDateString();
            }).length, icon: 'bi-calendar-check', color: '#d97706', bg: '#fef3c7' },
          ].map((stat) => (
            <div className="col-md-4" key={stat.label}>
              <div className="card fade-in" style={{ border: 'none' }}>
                <div className="card-body d-flex align-items-center gap-3 py-3">
                  <div style={{
                    width: 48, height: 48, borderRadius: 12,
                    background: stat.bg, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', flexShrink: 0,
                  }}>
                    <i className={`bi ${stat.icon}`} style={{ color: stat.color, fontSize: 22 }}></i>
                  </div>
                  <div>
                    <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#1e293b', lineHeight: 1 }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500, marginTop: 2 }}>
                      {stat.label}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <StudentForm
          onSubmit={handleSubmit}
          editData={editData}
          onCancel={() => setEditData(null)}
          loading={loading}
        />

        {/* List */}
        <StudentList
          students={students}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={listLoading}
        />
      </div>

      {/* Toast */}
      {toast && (
        <div className="toast-container">
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        </div>
      )}
    </div>
  );
}

export default App;
