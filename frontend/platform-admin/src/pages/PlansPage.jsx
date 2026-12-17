import { useEffect, useState } from 'react';
import { createApiClient } from '../../../shared/apiClient';

const api = createApiClient(import.meta.env.VITE_API_BASE_URL);

export default function PlansPage() {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    api.get('/platform/plans/').then(setPlans).catch(() => {});
  }, []);

  return (
    <div>
      <h3 className="fw-bold mb-4">Subscription Plans</h3>
      <div className="row g-3">
        {plans.map((p) => (
          <div className="col-md-4" key={p.id}>
            <div className="card p-3 shadow-sm">
              <h5 className="fw-bold">{p.name}</h5>
              <p className="fs-4 fw-semibold mb-1">${p.price_monthly}/mo</p>
              <p className="text-muted small mb-0">Max Users: {p.max_users} | Max Projects: {p.max_projects}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
