import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { createApiClient } from '../../../shared/apiClient';

const api = createApiClient(import.meta.env.VITE_API_BASE_URL);

export default function ProjectDetailPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [status, setStatus] = useState('planned');
  const [description, setDescription] = useState('');

  useEffect(() => {
    api.get(`/projects/${id}/`).then((p) => {
      setProject(p);
      setStatus(p.status);
      setDescription(p.description || '');
    });
  }, [id]);

  async function handleSave(e) {
    e.preventDefault();
    const updated = await api.patch(`/projects/${id}/`, { status, description });
    setProject(updated);
  }

  if (!project) return <p>Loading...</p>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">{project.project_code} — {project.name}</h3>
        <div className="d-flex gap-2">
          <Link className="btn btn-outline-secondary btn-sm" to={`/projects/${id}/team`}>Team</Link>
          <Link className="btn btn-outline-secondary btn-sm" to={`/projects/${id}/milestones`}>Milestones</Link>
        </div>
      </div>
      <form onSubmit={handleSave} className="card p-4 shadow-sm" style={{ maxWidth: 640 }}>
        <div className="mb-3">
          <label className="form-label">Status</label>
          <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="planned">Planned</option>
            <option value="active">Active</option>
            <option value="on_hold">On Hold</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea className="form-control" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <button className="btn btn-primary" type="submit">Save Changes</button>
      </form>
    </div>
  );
}
