import { useEffect, useState } from 'react';
import { createApiClient } from '../../../shared/apiClient';

const api = createApiClient(import.meta.env.VITE_API_BASE_URL);

export default function DashboardPage() {
  const [stats, setStats] = useState({ departments: 0, members: 0, roles: 0 });
  const [needsOrg, setNeedsOrg] = useState(false);
  const [orgName, setOrgName] = useState('');
  const [message, setMessage] = useState('');

  async function loadStats() {
    try {
      const [d, m, r] = await Promise.all([
        api.get('/org/departments/'),
        api.get('/org/members/'),
        api.get('/org/roles/'),
      ]);
      setStats({ departments: d.length, members: m.length, roles: r.length });
      setNeedsOrg(false);
    } catch {
      setNeedsOrg(true);
    }
  }

  async function handleCreateOrg(e) {
    e.preventDefault();
    setMessage('');
    const org = await api.post('/org/setup/', { name: orgName });
    setOrgName('');
    setMessage(`Organization "${org.name}" created (status: ${org.status}). Activate it from Platform Admin Console.`);
    loadStats();
  }

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <div>
      <h3 className="fw-bold mb-4">Organization Dashboard</h3>
      {message && <div className="alert alert-success">{message}</div>}
      {needsOrg ? (
        <form onSubmit={handleCreateOrg} className="card p-4 shadow-sm" style={{ maxWidth: 480 }}>
          <h5 className="fw-bold mb-2">Register Your Organization</h5>
          <p className="text-muted small mb-3">
            Create your company workspace. A Platform Super Admin will activate it from the Admin Console.
          </p>
          <div className="d-flex gap-2">
            <input
              className="form-control"
              placeholder="Company Name (e.g. ABC Technologies)"
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              required
            />
            <button className="btn btn-primary" type="submit">Create</button>
          </div>
        </form>
      ) : (
        <div className="row g-3">
          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <span className="text-muted small">Departments</span>
              <h2 className="fw-bold mb-0">{stats.departments}</h2>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <span className="text-muted small">Team Members</span>
              <h2 className="fw-bold mb-0">{stats.members}</h2>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <span className="text-muted small">Configured Roles</span>
              <h2 className="fw-bold mb-0">{stats.roles}</h2>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
