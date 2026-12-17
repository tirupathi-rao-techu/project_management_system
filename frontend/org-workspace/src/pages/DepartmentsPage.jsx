import { useEffect, useState } from 'react';
import { createApiClient } from '../../../shared/apiClient';

const api = createApiClient(import.meta.env.VITE_API_BASE_URL);

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  async function load() {
    try {
      setDepartments(await api.get('/org/departments/'));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!name.trim()) return;
    await api.post('/org/departments/', { name });
    setName('');
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h3 className="fw-bold mb-4">Departments</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleAdd} className="d-flex gap-2 mb-4" style={{ maxWidth: 420 }}>
        <input className="form-control" placeholder="New department name" value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn btn-primary" type="submit">Add</button>
      </form>
      <div className="card shadow-sm">
        <ul className="list-group list-group-flush">
          {departments.map((d) => (
            <li key={d.id} className="list-group-item">{d.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
