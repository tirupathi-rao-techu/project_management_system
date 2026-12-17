import { useEffect, useState } from 'react';
import { createApiClient } from '../../../shared/apiClient';

const api = createApiClient(import.meta.env.VITE_API_BASE_URL);

export default function RolesPage() {
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    api.get('/org/roles/').then(setRoles).catch(() => {});
  }, []);

  return (
    <div>
      <h3 className="fw-bold mb-4">Roles & Permissions</h3>
      <div className="card shadow-sm">
        <ul className="list-group list-group-flush">
          {roles.map((r) => (
            <li key={r.id} className="list-group-item fw-semibold">{r.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
