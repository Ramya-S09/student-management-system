import React, { useState, useEffect } from 'react';

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  department: '',
};

const departments = [
  'Computer Science',
  'Information Technology',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Civil Engineering',
  'Electrical Engineering',
  'Chemical Engineering',
  'Business Administration',
];

function StudentForm({ onSubmit, editData, onCancel, loading }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(editData || emptyForm);
    setErrors({});
  }, [editData]);

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required';
    if (!form.lastName.trim())  e.lastName  = 'Last name is required';
    if (!form.email.trim())     e.email     = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (form.phone && !/^\d{10}$/.test(form.phone.replace(/\D/g, '')))
      e.phone = 'Enter a valid 10-digit phone';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSubmit(form);
  };

  const isEdit = !!editData;

  return (
    <div className="card mb-4 fade-in">
      {/* Card Header */}
      <div
        className="card-header d-flex align-items-center justify-content-between"
        style={{
          background: isEdit
            ? 'linear-gradient(90deg,#d97706,#f59e0b)'
            : 'linear-gradient(90deg,#1d4ed8,#2563eb)',
          borderRadius: '12px 12px 0 0',
          border: 'none',
          padding: '14px 20px',
        }}
      >
        <div className="d-flex align-items-center gap-2 text-white">
          <i className={`bi ${isEdit ? 'bi-pencil-square' : 'bi-person-plus-fill'}`} style={{ fontSize: 18 }}></i>
          <span style={{ fontWeight: 600, fontSize: '1rem' }}>
            {isEdit ? 'Edit Student Details' : 'Add New Student'}
          </span>
        </div>
        {isEdit && (
          <button
            className="btn btn-sm"
            onClick={onCancel}
            style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', border: 'none', borderRadius: 6 }}
          >
            <i className="bi bi-x-lg"></i>
          </button>
        )}
      </div>

      {/* Card Body */}
      <div className="card-body p-4">
        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            {/* First Name */}
            <div className="col-md-6">
              <label className="form-label fw-500" style={{ fontWeight: 500, fontSize: '0.88rem', color: '#475569' }}>
                First Name <span className="text-danger">*</span>
              </label>
              <div className="input-group">
                <span className="input-group-text" style={{ borderRadius: '8px 0 0 8px', background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRight: 'none' }}>
                  <i className="bi bi-person" style={{ color: '#94a3b8' }}></i>
                </span>
                <input
                  className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                  style={{ borderLeft: 'none', borderRadius: '0 8px 8px 0' }}
                  name="firstName"
                  placeholder="e.g. Rahul"
                  value={form.firstName}
                  onChange={handleChange}
                />
                {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
              </div>
            </div>

            {/* Last Name */}
            <div className="col-md-6">
              <label className="form-label" style={{ fontWeight: 500, fontSize: '0.88rem', color: '#475569' }}>
                Last Name <span className="text-danger">*</span>
              </label>
              <div className="input-group">
                <span className="input-group-text" style={{ borderRadius: '8px 0 0 8px', background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRight: 'none' }}>
                  <i className="bi bi-person" style={{ color: '#94a3b8' }}></i>
                </span>
                <input
                  className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                  style={{ borderLeft: 'none', borderRadius: '0 8px 8px 0' }}
                  name="lastName"
                  placeholder="e.g. Sharma"
                  value={form.lastName}
                  onChange={handleChange}
                />
                {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
              </div>
            </div>

            {/* Email */}
            <div className="col-md-6">
              <label className="form-label" style={{ fontWeight: 500, fontSize: '0.88rem', color: '#475569' }}>
                Email Address <span className="text-danger">*</span>
              </label>
              <div className="input-group">
                <span className="input-group-text" style={{ borderRadius: '8px 0 0 8px', background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRight: 'none' }}>
                  <i className="bi bi-envelope" style={{ color: '#94a3b8' }}></i>
                </span>
                <input
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  style={{ borderLeft: 'none', borderRadius: '0 8px 8px 0' }}
                  type="email"
                  name="email"
                  placeholder="e.g. rahul@college.edu"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>
            </div>

            {/* Phone */}
            <div className="col-md-6">
              <label className="form-label" style={{ fontWeight: 500, fontSize: '0.88rem', color: '#475569' }}>
                Phone Number
              </label>
              <div className="input-group">
                <span className="input-group-text" style={{ borderRadius: '8px 0 0 8px', background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRight: 'none' }}>
                  <i className="bi bi-telephone" style={{ color: '#94a3b8' }}></i>
                </span>
                <input
                  className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                  style={{ borderLeft: 'none', borderRadius: '0 8px 8px 0' }}
                  name="phone"
                  placeholder="e.g. 9876543210"
                  value={form.phone}
                  onChange={handleChange}
                />
                {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
              </div>
            </div>

            {/* Department */}
            <div className="col-md-6">
              <label className="form-label" style={{ fontWeight: 500, fontSize: '0.88rem', color: '#475569' }}>
                Department
              </label>
              <div className="input-group">
                <span className="input-group-text" style={{ borderRadius: '8px 0 0 8px', background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRight: 'none' }}>
                  <i className="bi bi-building" style={{ color: '#94a3b8' }}></i>
                </span>
                <select
                  className="form-select"
                  style={{ borderLeft: 'none', borderRadius: '0 8px 8px 0' }}
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                >
                  <option value="">Select Department</option>
                  {departments.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="d-flex gap-2 mt-4">
            <button
              type="submit"
              className="btn px-4"
              disabled={loading}
              style={{
                background: isEdit
                  ? 'linear-gradient(90deg,#d97706,#f59e0b)'
                  : 'linear-gradient(90deg,#1d4ed8,#2563eb)',
                color: '#fff',
                border: 'none',
                fontWeight: 600,
                boxShadow: isEdit
                  ? '0 2px 12px rgba(217,119,6,0.3)'
                  : '0 2px 12px rgba(37,99,235,0.3)',
              }}
            >
              {loading ? (
                <><span className="spinner-border spinner-border-sm me-2" role="status"></span>Saving...</>
              ) : (
                <><i className={`bi ${isEdit ? 'bi-check-circle' : 'bi-plus-circle'} me-2`}></i>
                  {isEdit ? 'Update Student' : 'Add Student'}</>
              )}
            </button>

            {isEdit && (
              <button
                type="button"
                className="btn btn-outline-secondary px-4"
                onClick={onCancel}
                style={{ fontWeight: 500 }}
              >
                <i className="bi bi-x-circle me-2"></i>Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;
