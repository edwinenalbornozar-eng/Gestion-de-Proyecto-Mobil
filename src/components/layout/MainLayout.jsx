import { Outlet, NavLink } from "react-router-dom";
import { useState } from "react";
import { 
  FaBars, FaTimes, FaHome, FaTasks, FaBug, FaFolder, FaChartLine, FaUsers 
} from "react-icons/fa";

export default function MainLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { to: "/", label: "Dashboard", icon: <FaHome /> },
    { to: "/proyectos", label: "Proyectos", icon: <FaTasks /> },
    { to: "/tickets", label: "Tickets", icon: <FaBug /> },
    { to: "/repos", label: "Repositorios", icon: <FaFolder /> },
    { to: "/kpis", label: "KPIs", icon: <FaChartLine /> },
    { to: "/equipo", label: "Equipo", icon: <FaUsers /> },
  ];

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans">

      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 w-full bg-white h-14 shadow-md border-b flex items-center justify-between px-4 z-30">
        <span className="font-bold text-primary text-lg">G2</span>
        <button onClick={() => setMobileOpen(true)}>
          <FaBars size={22} />
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 h-full w-64 bg-white shadow-xl border-r flex flex-col p-5 z-40 transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Close button mobile */}
        <div className="lg:hidden flex justify-end mb-4">
          <button onClick={() => setMobileOpen(false)}>
            <FaTimes size={22} />
          </button>
        </div>

        <h1 className="hidden lg:block text-xl font-bold text-primary mb-8">G2 Dashboard</h1>

        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 p-3 rounded-lg font-medium transition ${
                  isActive ? "bg-primary text-white shadow" : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Contenido */}
      <div className="flex-1 flex flex-col">

        {/* Navbar Desktop */}
        <header className="hidden lg:flex w-full bg-white h-14 border-b items-center justify-end px-6 text-sm text-gray-600 shadow-sm">
          Hola 👋
        </header>

        {/* Page Content */}
        <main className="pt-16 lg:pt-4 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
