export default function StatCard({ title, value, info }) {
  return (
    <div className="p-5 bg-white rounded-2xl shadow-sm border border-gray-200">
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <h2 className="text-3xl font-bold text-purple-600 mt-2">{value}</h2>
      <p className="text-xs text-gray-400 mt-1">{info}</p>
    </div>
  );
}
