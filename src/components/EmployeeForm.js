import React, { useState } from 'react';

export default function EmployeeForm() {
  const [form, setForm] = useState({ name: '', designation: '', location: '', salary: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Assign a simple unique id for the saved employee
    const saved = JSON.parse(localStorage.getItem('employees') || '[]');
    const id = Date.now();
    const employee = { id, ...form };
    saved.push(employee);
    localStorage.setItem('employees', JSON.stringify(saved));
    console.log('Employee submitted and saved:', employee);
    // notify other parts of the app (Dashboard) about the update
    window.dispatchEvent(new Event('employees-updated'));
    alert('Employee data saved locally and logged to console.');
    setForm({ name: '', designation: '', location: '', salary: '' });
  };

  return (
    <div>
      <h2>Add Employee</h2>
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-12">
          <label className="form-label">Name</label>
          <input name="name" className="form-control" value={form.name} onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <label className="form-label">Designation</label>
          <input name="designation" className="form-control" value={form.designation} onChange={handleChange} />
        </div>

        <div className="col-md-6">
          <label className="form-label">Location</label>
          <input name="location" className="form-control" value={form.location} onChange={handleChange} />
        </div>

        <div className="col-md-6">
          <label className="form-label">Salary</label>
          <input name="salary" type="number" className="form-control" value={form.salary} onChange={handleChange} />
        </div>

        <div className="col-12">
          <button type="submit" className="btn btn-primary">Submit</button>
        </div>
      </form>
    </div>
  );
}
