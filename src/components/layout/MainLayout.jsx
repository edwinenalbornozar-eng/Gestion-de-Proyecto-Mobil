import { Outlet, NavLink } from "react-router-dom";
import { FaHome, FaTasks, FaBug, FaFolder, FaChartLine, FaUsers } from "react-icons/fa";

export default function MainLayout() {
  return (
    <div className="flex bg-gray-50 min-h-screen font-sans">
      {/* Sidebar */}
      <aside className="w-56 bg-white shadow-lg border-r flex flex-col p-5">
        <h1 className="text-xl font-bold text-primary mb-10">G2</h1>

        <nav className="flex flex-col gap-2">
          <NavItem to="/" label="Dashboard" icon={<FaHome />} />
          <NavItem to="/proyectos" label="Proyectos" icon={<FaTasks />} />
          <NavItem to="/tickets" label="Tickets" icon={<FaBug />} />
          <NavItem to="/repos" label="Repositorios" icon={<FaFolder />} />
          <NavItem to="/kpis" label="KPIs" icon={<FaChartLine />} />
          <NavItem to="/equipo" label="Equipo" icon={<FaUsers />} />
        </nav>
      </aside>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        
        {/* Navbar */}
        <header className="w-full bg-white h-14 border-b flex items-center justify-end px-6 text-sm text-gray-600">
          Hola, Edwin 👋
        </header>

        {/* Page content */}
        <main className="p-6">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

function NavItem({ to, label, icon }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 p-2 rounded-lg transition ${
          isActive ? "bg-primary text-white font-semibold shadow" : "text-gray-700 hover:bg-gray-100"
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}




