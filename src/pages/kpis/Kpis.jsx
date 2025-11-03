import BarChartComponent from "../../components/charts/BarChartComponent";
import PieChartComponent from "../../components/charts/PieChartComponent";
import LineChartComponent from "../../components/charts/LineChartComponent";
import KpiMiniCard from "../../components/ui/KpiMiniCard";

export default function Kpis() {
  return (
    <div className="space-y-6">

      <header>
        <h1 className="text-3xl font-bold text-gray-900">KPIs</h1>
        <p className="text-gray-500">Métricas del sistema y desempeño</p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiMiniCard title="Disponibilidad" value="99.8%" trend="+0.2%" color="text-green-500" />
        <KpiMiniCard title="Tiempo Respuesta" value="245ms" trend="-15ms" color="text-blue-500" />
        <KpiMiniCard title="Errores Hoy" value="7" trend="-3" color="text-red-500" />
        <KpiMiniCard title="Usuarios Activos" value="124" trend="+8" color="text-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow border">
          <h2 className="text-lg font-semibold mb-3">Actividad del Sistema</h2>
          <LineChartComponent />
        </div>

        <div className="bg-white p-6 rounded-2xl shadow border">
          <h2 className="text-lg font-semibold mb-3">Distribución de Usuarios</h2>
          <PieChartComponent />
        </div>

        <div className="bg-white p-6 rounded-2xl shadow border col-span-1 lg:col-span-2">
          <h2 className="text-lg font-semibold mb-3">Crecimiento Mensual</h2>
          <BarChartComponent />
        </div>
      </div>

    </div>
  );
}
