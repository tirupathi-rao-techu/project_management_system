import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import SidebarLayout from '../../shared/SidebarLayout';
import AuditLogsPage from './pages/AuditLogsPage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import OrganizationsPage from './pages/OrganizationsPage';
import PlansPage from './pages/PlansPage';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/organizations', label: 'Organizations' },
  { to: '/plans', label: 'Subscription Plans' },
  { to: '/audit-logs', label: 'Audit Logs' },
];

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('access_token') || '');

  function handleLogout() {
    localStorage.removeItem('access_token');
    setToken('');
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={setToken} />} />
        <Route
          path="/*"
          element={
            token ? (
              <SidebarLayout title="Platform Admin" navItems={NAV_ITEMS} onLogout={handleLogout}>
                <Routes>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/organizations" element={<OrganizationsPage />} />
                  <Route path="/plans" element={<PlansPage />} />
                  <Route path="/audit-logs" element={<AuditLogsPage />} />
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </SidebarLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
