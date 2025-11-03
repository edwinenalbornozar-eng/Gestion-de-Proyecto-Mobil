import { NavLink } from "react-router-dom";
import { FaHome, FaFolderOpen, FaTicketAlt, FaUsers, FaGithub, FaChartBar } from "react-icons/fa";

const menu = [
  { name: "Dashboard", icon: <FaHome />, path: "/" },
  { name: "Proyectos", icon: <FaFolderOpen />, path: "/proyectos" },
  { name: "Tickets", icon: <FaTicketAlt />, path: "/tickets" },
  { name: "Equipo", icon: <FaUsers />, path: "/equipo" },
  { name: "Repositorios", icon: <FaGithub />, path: "/repos" },
  { name: "KPIs", icon: <FaChartBar />, path: "/kpis" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-white border-r p-6 flex flex-col">
      <h1 className="text-2xl font-bold text-purple-600 mb-8">Gestión TI</h1>

      <nav className="flex flex-col gap-2">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition
              ${isActive ? "bg-purple-600 text-white" : "hover:bg-gray-100 text-gray-700"}`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-6 text-xs text-gray-400">v1.0.0</div>
    </aside>
  );
}


