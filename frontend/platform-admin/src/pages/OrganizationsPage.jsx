import { useEffect, useState } from 'react';
import { createApiClient } from '../../../shared/apiClient';

const api = createApiClient(import.meta.env.VITE_API_BASE_URL);

export default function OrganizationsPage() {
  const [orgs, setOrgs] = useState([]);
  const [error, setError] = useState('');

  async function loadOrgs() {
    try {
      setOrgs(await api.get('/platform/organizations/'));
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleStatus(org) {
    const nextStatus = org.status === 'active' ? 'suspended' : 'active';
    await api.post(`/platform/organizations/${org.id}/status/`, { status: nextStatus });
    loadOrgs();
  }

  useEffect(() => {
    loadOrgs();
  }, []);

  return (
    <div>
      <h3 className="fw-bold mb-4">Organizations</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="card shadow-sm">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Owner</th>
              <th>Plan</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orgs.map((o) => (
              <tr key={o.id}>
                <td className="fw-semibold">{o.name}</td>
                <td>{o.owner_email}</td>
                <td>{o.plan_name || '—'}</td>
                <td>
                  <span className={`badge ${o.status === 'active' ? 'bg-success' : 'bg-warning text-dark'}`}>
                    {o.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-outline-primary" onClick={() => toggleStatus(o)}>
                    {o.status === 'active' ? 'Suspend' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
