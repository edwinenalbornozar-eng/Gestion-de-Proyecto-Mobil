export default function TicketBoard() {
  const columns = [
    { name: "Nuevo", color: "bg-blue-500", count: 5 },
    { name: "En Progreso", color: "bg-yellow-500", count: 3 },
    { name: "Resuelto", color: "bg-green-500", count: 12 },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {columns.map((col) => (
        <div
          key={col.name}
          className="bg-white p-6 rounded-xl shadow border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">{col.name}</h3>
            <span className={`w-3 h-3 rounded-full ${col.color}`} />
          </div>
          <p className="text-3xl font-bold mt-3 text-gray-900">{col.count}</p>
        </div>
      ))}
    </div>
  );
}
