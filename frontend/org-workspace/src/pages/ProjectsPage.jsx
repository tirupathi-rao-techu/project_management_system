import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createApiClient } from '../../../shared/apiClient';

const api = createApiClient(import.meta.env.VITE_API_BASE_URL);

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [members, setMembers] = useState([]);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [manager, setManager] = useState('');
  const [error, setError] = useState('');

  async function load() {
    try {
      const [p, m] = await Promise.all([api.get('/projects/'), api.get('/org/members/')]);
      setProjects(p);
      setMembers(m);
      if (m.length && !manager) setManager(String(m[0].user));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleCreate(e) {
    e.preventDefault();
    setError('');
    try {
      await api.post('/projects/', { project_code: code, name, manager: Number(manager) });
      setCode('');
      setName('');
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h3 className="fw-bold mb-4">Projects</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleCreate} className="card p-3 shadow-sm mb-4">
        <div className="row g-2">
          <div className="col-md-3">
            <input className="form-control" placeholder="Code (e.g. ECOM-01)" value={code} onChange={(e) => setCode(e.target.value)} required />
          </div>
          <div className="col-md-4">
            <input className="form-control" placeholder="Project Name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="col-md-3">
            <select className="form-select" value={manager} onChange={(e) => setManager(e.target.value)}>
              {members.map((m) => (
                <option key={m.id} value={m.user}>{m.full_name} ({m.email})</option>
              ))}
            </select>
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100" type="submit">Create</button>
          </div>
        </div>
      </form>
      <div className="card shadow-sm">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Manager</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id}>
                <td><code>{p.project_code}</code></td>
                <td className="fw-semibold">{p.name}</td>
                <td>{p.manager_email}</td>
                <td><span className="badge bg-info text-dark">{p.status}</span></td>
                <td className="d-flex gap-2">
                  <Link className="btn btn-sm btn-outline-primary" to={`/projects/${p.id}`}>Details</Link>
                  <Link className="btn btn-sm btn-outline-secondary" to={`/projects/${p.id}/team`}>Team</Link>
                  <Link className="btn btn-sm btn-outline-secondary" to={`/projects/${p.id}/milestones`}>Milestones</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
