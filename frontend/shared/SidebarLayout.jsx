import { NavLink } from 'react-router-dom';

export default function SidebarLayout({ title, navItems, onLogout, children }) {
  return (
    <div className="d-flex min-vh-100 bg-light">
      <aside className="bg-dark text-white p-3 d-flex flex-column" style={{ width: 250 }}>
        <h5 className="fw-bold mb-4 pb-2 border-bottom border-secondary">{title}</h5>
        <nav className="nav flex-column gap-1 flex-grow-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-link rounded px-3 py-2 ${isActive ? 'bg-primary text-white fw-semibold' : 'text-white-50'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button className="btn btn-outline-light btn-sm mt-3" onClick={onLogout}>
          Sign Out
        </button>
      </aside>
      <main className="flex-grow-1 p-4 overflow-auto">
        <div className="container-fluid">{children}</div>
      </main>
    </div>
  );
}
