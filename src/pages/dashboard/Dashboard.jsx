import { FaProjectDiagram, FaBug, FaUsers, FaCode } from "react-icons/fa";
import KpiCard from "../../components/ui/KpiCard";
import BarChartComponent from "../../components/charts/BarChartComponent";
import PieChartComponent from "../../components/charts/PieChartComponent";

const recentProjects = [
  { name: "CRM Corporativo", status: "Activo", progress: "72%" },
  { name: "Plataforma IA", status: "Planificación", progress: "45%" },
  { name: "Portal E-commerce", status: "Testing", progress: "90%" },
];

export default function Dashboard() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen space-y-10">

      {/* Título */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard General</h1>
        <p className="text-gray-600 text-sm">Resumen general de la plataforma TI</p>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard title="Proyectos Activos" value="12" change="+2 este mes" icon={FaProjectDiagram} color="bg-purple-600" />
        <KpiCard title="Tickets Abiertos" value="8" change="-3 hoy" icon={FaBug} color="bg-red-500" />
        <KpiCard title="Miembros" value="5" change="Equipo estable" icon={FaUsers} color="bg-blue-500" />
        <KpiCard title="Commits Hoy" value="24" change="+5" icon={FaCode} color="bg-green-500" />
      </div>

      {/* GRÁFICAS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Bar chart */}
        <div className="bg-white shadow rounded-2xl p-6 border">
          <BarChartComponent />
        </div>

        {/* Pie chart */}
        <div className="bg-white shadow rounded-2xl p-6 border">
          <PieChartComponent />
        </div>

      </div>

      {/* Tabla / Últimos proyectos */}
      <div className="bg-white p-6 rounded-2xl border shadow space-y-3">
        <h2 className="text-xl font-semibold text-gray-900">Últimos proyectos</h2>

        {recentProjects.map((p) => (
          <div 
            key={p.name}
            className="flex justify-between items-center p-3 bg-gray-50 rounded-xl border hover:bg-gray-100 transition text-sm"
          >
            <b className="text-gray-800">{p.name}</b>
            <span className="text-gray-500">{p.status}</span>
            <span className="font-bold">{p.progress}</span>
          </div>
        ))}

      </div>
    </div>
  );
}

