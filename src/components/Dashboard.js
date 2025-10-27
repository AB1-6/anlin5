import React, { useEffect, useState } from 'react';

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [savedEmployees, setSavedEmployees] = useState([]);

  useEffect(() => {
    let mounted = true;
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
        if (mounted) setUsers(data);
      })
      .catch((err) => {
        if (mounted) setError(err.message);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  // load saved employees from localStorage and subscribe to updates
  useEffect(() => {
    function loadSaved() {
      try {
        const s = JSON.parse(localStorage.getItem('employees') || '[]');
        setSavedEmployees(Array.isArray(s) ? s : []);
      } catch (e) {
        setSavedEmployees([]);
      }
    }

    loadSaved();
    const handler = () => loadSaved();
    window.addEventListener('employees-updated', handler);
    return () => window.removeEventListener('employees-updated', handler);
  }, []);

  if (loading) return <div>Loading employees...</div>;
  if (error) return <div className="alert alert-danger">Error: {error}</div>;

  return (
    <div>
      <h2>Employees</h2>
      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-primary">
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="mt-4">Saved Employees</h3>
      {savedEmployees.length === 0 ? (
        <div className="text-muted">No saved employees yet. Use the Employee Form to add one.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead className="table-secondary">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Designation</th>
                <th>Location</th>
                <th>Salary</th>
              </tr>
            </thead>
            <tbody>
              {savedEmployees.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.name}</td>
                  <td>{s.designation}</td>
                  <td>{s.location}</td>
                  <td>{s.salary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
