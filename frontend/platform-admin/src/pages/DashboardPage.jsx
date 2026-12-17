import { useEffect, useState } from 'react';
import { createApiClient } from '../../../shared/apiClient';

const api = createApiClient(import.meta.env.VITE_API_BASE_URL);

export default function DashboardPage() {
  const [stats, setStats] = useState({ orgs: 0, active: 0, plans: 0, logs: 0 });

  useEffect(() => {
    Promise.all([
      api.get('/platform/organizations/'),
      api.get('/platform/plans/'),
      api.get('/platform/audit-logs/'),
    ])
      .then(([orgs, plans, logs]) => {
        setStats({
          orgs: orgs.length,
          active: orgs.filter((o) => o.status === 'active').length,
          plans: plans.length,
          logs: logs.length,
        });
      })
      .catch(() => {});
  }, []);

  return (
    <div>
      <h3 className="fw-bold mb-4">Platform Dashboard</h3>
      <div className="row g-3">
        <div className="col-md-3">
          <div className="card p-3 shadow-sm">
            <span className="text-muted small">Total Organizations</span>
            <h2 className="fw-bold mb-0">{stats.orgs}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-3 shadow-sm">
            <span className="text-muted small">Active Workspaces</span>
            <h2 className="fw-bold text-success mb-0">{stats.active}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-3 shadow-sm">
            <span className="text-muted small">Subscription Plans</span>
            <h2 className="fw-bold mb-0">{stats.plans}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-3 shadow-sm">
            <span className="text-muted small">Audit Events</span>
            <h2 className="fw-bold mb-0">{stats.logs}</h2>
          </div>
        </div>
      </div>
    </div>
  );
}
