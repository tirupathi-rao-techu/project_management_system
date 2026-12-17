import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import SidebarLayout from '../../shared/SidebarLayout';
import DashboardPage from './pages/DashboardPage';
import DepartmentsPage from './pages/DepartmentsPage';
import LoginPage from './pages/LoginPage';
import MembersPage from './pages/MembersPage';
import MilestonesPage from './pages/MilestonesPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectTeamPage from './pages/ProjectTeamPage';
import RegisterPage from './pages/RegisterPage';
import RolesPage from './pages/RolesPage';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/projects', label: 'Projects' },
  { to: '/departments', label: 'Departments' },
  { to: '/members', label: 'Employees' },
  { to: '/roles', label: 'Roles & Permissions' },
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
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/*"
          element={
            token ? (
              <SidebarLayout title="Org Workspace" navItems={NAV_ITEMS} onLogout={handleLogout}>
                <Routes>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/projects/:id" element={<ProjectDetailPage />} />
                  <Route path="/projects/:id/team" element={<ProjectTeamPage />} />
                  <Route path="/projects/:id/milestones" element={<MilestonesPage />} />
                  <Route path="/departments" element={<DepartmentsPage />} />
                  <Route path="/members" element={<MembersPage />} />
                  <Route path="/roles" element={<RolesPage />} />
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
