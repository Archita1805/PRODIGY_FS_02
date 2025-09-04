import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useParams, Link } from 'react-router-dom';

export default function EmployeeDetails() {
  const [emp, setEmp] = useState(null);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    api.get(`/employees/${id}`).then(res => setEmp(res.data)).catch(() => setError('Failed to load'));
  }, [id]);

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!emp) return <div>Loading...</div>;

  return (
    <div>
      <h3>{emp.name}</h3>
      <p><strong>Email:</strong> {emp.email}</p>
      <p><strong>Position:</strong> {emp.position}</p>
      <p><strong>Department:</strong> {emp.department}</p>
      <p><strong>Phone:</strong> {emp.phone}</p>
      <p><strong>Address:</strong> {emp.address}</p>
      <p><strong>Salary:</strong> {emp.salary}</p>
      <Link className="btn btn-secondary" to="/employees">Back</Link>
    </div>
  );
}
