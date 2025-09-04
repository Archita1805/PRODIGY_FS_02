import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useNavigate, useParams } from 'react-router-dom';

export default function EmployeeForm() {
  const [form, setForm] = useState({ name: '', email: '', position: '', department: '', phone: '', address: '', salary: '', dateOfJoining: '' });
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      api.get(`/employees/${id}`).then(res => {
        const e = res.data;
        setForm({ ...e, dateOfJoining: e.dateOfJoining ? e.dateOfJoining.split('T')[0] : '' });
      }).catch(() => setError('Failed to load employee'));
    }
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await api.put(`/employees/${id}`, form);
      } else {
        await api.post('/employees', form);
      }
      navigate('/employees');
    } catch (err) {
      setError(err.response?.data?.msg || 'Error saving');
    }
  };

  return (
    <div className="col-md-8 offset-md-2">
      <h3>{id ? 'Edit' : 'Add'} Employee</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={submit}>
        <div className="mb-3">
          <label>Name</label>
          <input name="name" className="form-control" value={form.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input name="email" type="email" className="form-control" value={form.email} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>Position</label>
          <input name="position" className="form-control" value={form.position} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Department</label>
          <input name="department" className="form-control" value={form.department} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Phone</label>
          <input name="phone" className="form-control" value={form.phone} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Salary</label>
          <input name="salary" type="number" className="form-control" value={form.salary} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Date of Joining</label>
          <input name="dateOfJoining" type="date" className="form-control" value={form.dateOfJoining} onChange={handleChange} />
        </div>
        <button className="btn btn-primary">Save</button>
      </form>
    </div>
  );
}
