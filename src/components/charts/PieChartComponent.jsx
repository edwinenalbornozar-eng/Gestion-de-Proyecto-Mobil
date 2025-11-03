import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Completado", value: 60 },
  { name: "En progreso", value: 30 },
  { name: "Pendiente", value: 10 },
];

const COLORS = ["#10b981", "#3b82f6", "#f97316"];

export default function PieChartComponent() {
  return (
    <div className="bg-white p-6 rounded-xl shadow border h-[350px] w-full">
      <h2 className="font-semibold mb-4">Estado de Proyectos</h2>

      <div className="w-full h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
