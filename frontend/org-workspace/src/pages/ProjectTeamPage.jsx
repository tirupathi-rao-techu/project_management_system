import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { createApiClient } from '../../../shared/apiClient';

const api = createApiClient(import.meta.env.VITE_API_BASE_URL);

export default function ProjectTeamPage() {
  const { id } = useParams();
  const [team, setTeam] = useState([]);
  const [orgMembers, setOrgMembers] = useState([]);
  const [userId, setUserId] = useState('');
  const [role, setRole] = useState('developer');

  async function load() {
    const [t, m] = await Promise.all([api.get(`/projects/${id}/members/`), api.get('/org/members/')]);
    setTeam(t);
    setOrgMembers(m);
    if (m.length && !userId) setUserId(String(m[0].user));
  }

  async function handleAdd(e) {
    e.preventDefault();
    await api.post(`/projects/${id}/members/`, { user: Number(userId), project_role: role });
    load();
  }

  async function handleRemove(memberId) {
    await api.del(`/projects/${id}/members/${memberId}/`);
    load();
  }

  useEffect(() => {
    load();
  }, [id]);

  return (
    <div>
      <h3 className="fw-bold mb-4">Project Team</h3>
      <form onSubmit={handleAdd} className="d-flex gap-2 mb-4" style={{ maxWidth: 600 }}>
        <select className="form-select" value={userId} onChange={(e) => setUserId(e.target.value)}>
          {orgMembers.map((m) => (
            <option key={m.id} value={m.user}>{m.full_name} ({m.email})</option>
          ))}
        </select>
        <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="project_manager">Project Manager</option>
          <option value="team_leader">Team Leader</option>
          <option value="developer">Developer</option>
          <option value="client">Client</option>
        </select>
        <button className="btn btn-primary" type="submit">Assign</button>
      </form>
      <div className="card shadow-sm">
        <table className="table mb-0">
          <thead className="table-light">
            <tr><th>Name</th><th>Email</th><th>Role</th><th>Action</th></tr>
          </thead>
          <tbody>
            {team.map((m) => (
              <tr key={m.id}>
                <td>{m.full_name}</td>
                <td>{m.email}</td>
                <td><span className="badge bg-secondary">{m.project_role}</span></td>
                <td><button className="btn btn-sm btn-outline-danger" onClick={() => handleRemove(m.id)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
