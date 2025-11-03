import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Lun", value: 120 },
  { name: "Mar", value: 150 },
  { name: "Mié", value: 110 },
  { name: "Jue", value: 200 },
  { name: "Vie", value: 170 },
  { name: "Sáb", value: 90 },
  { name: "Dom", value: 140 },
];

export default function LineChartComponent() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="name" stroke="#6B7280" />
          <YAxis stroke="#6B7280" />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#8B5CF6" strokeWidth={3} dot={true} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
