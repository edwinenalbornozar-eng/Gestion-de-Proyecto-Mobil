import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Ene", proyectos: 3 },
  { name: "Feb", proyectos: 4 },
  { name: "Mar", proyectos: 2 },
  { name: "Abr", proyectos: 6 },
  { name: "May", proyectos: 5 },
];

export default function BarChartComponent() {
  return (
    <div className="bg-white p-6 rounded-xl shadow border h-[350px] w-full">
      <h2 className="font-semibold mb-4">Proyectos por mes</h2>

      <div className="w-full h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="proyectos" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

