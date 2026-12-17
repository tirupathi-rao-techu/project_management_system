import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { createApiClient } from '../../../shared/apiClient';

const api = createApiClient(import.meta.env.VITE_API_BASE_URL);

export default function MilestonesPage() {
  const { id } = useParams();
  const [milestones, setMilestones] = useState([]);
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');

  async function load() {
    setMilestones(await api.get(`/projects/${id}/milestones/`));
  }

  async function handleAdd(e) {
    e.preventDefault();
    await api.post(`/projects/${id}/milestones/`, { title, due_date: dueDate || null });
    setTitle('');
    setDueDate('');
    load();
  }

  async function togglePublish(m) {
    await api.patch(`/projects/${id}/milestones/${m.id}/`, {
      is_published_to_client: !m.is_published_to_client,
    });
    load();
  }

  useEffect(() => {
    load();
  }, [id]);

  return (
    <div>
      <h3 className="fw-bold mb-4">Project Milestones</h3>
      <form onSubmit={handleAdd} className="d-flex gap-2 mb-4" style={{ maxWidth: 600 }}>
        <input className="form-control" placeholder="Milestone title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="date" className="form-control" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        <button className="btn btn-primary" type="submit">Add</button>
      </form>
      <div className="card shadow-sm">
        <table className="table mb-0">
          <thead className="table-light">
            <tr><th>Title</th><th>Due Date</th><th>Status</th><th>Client Visible</th></tr>
          </thead>
          <tbody>
            {milestones.map((m) => (
              <tr key={m.id}>
                <td className="fw-semibold">{m.title}</td>
                <td>{m.due_date || '—'}</td>
                <td><span className="badge bg-info text-dark">{m.status}</span></td>
                <td>
                  <button className="btn btn-sm btn-outline-primary" onClick={() => togglePublish(m)}>
                    {m.is_published_to_client ? 'Published' : 'Internal Only'}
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
