import { useEffect, useState } from 'react';
import { createApiClient } from '../../../shared/apiClient';

const api = createApiClient(import.meta.env.VITE_API_BASE_URL);

export default function AuditLogsPage() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    api.get('/platform/audit-logs/').then(setLogs).catch(() => {});
  }, []);

  return (
    <div>
      <h3 className="fw-bold mb-4">Platform Audit Logs</h3>
      <div className="card shadow-sm">
        <table className="table table-sm mb-0">
          <thead className="table-light">
            <tr>
              <th>Timestamp</th>
              <th>Action</th>
              <th>Actor</th>
              <th>Target</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l) => (
              <tr key={l.id}>
                <td className="small text-muted">{new Date(l.created_at).toLocaleString()}</td>
                <td><code>{l.action}</code></td>
                <td>{l.actor_email || 'System'}</td>
                <td>{l.target_type} #{l.target_id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
