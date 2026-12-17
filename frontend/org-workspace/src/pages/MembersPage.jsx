import { useEffect, useState } from 'react';
import { createApiClient } from '../../../shared/apiClient';

const api = createApiClient(import.meta.env.VITE_API_BASE_URL);

export default function MembersPage() {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    api.get('/org/members/').then(setMembers).catch(() => {});
  }, []);

  return (
    <div>
      <h3 className="fw-bold mb-4">Employees & Members</h3>
      <div className="card shadow-sm">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.id}>
                <td className="fw-semibold">{m.full_name}</td>
                <td>{m.email}</td>
                <td>{m.department_name || '—'}</td>
                <td>{m.role_name}</td>
                <td><span className="badge bg-secondary">{m.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
