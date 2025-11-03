const tickets = [
  { id: "TK-001", title: "Error de login", assignee: "Laura", priority: "Alta", status: "Nuevo" },
  { id: "TK-002", title: "Lentitud en API", assignee: "Carlos", priority: "Media", status: "En Progreso" },
  { id: "TK-003", title: "Bug en dashboard", assignee: "Ana", priority: "Baja", status: "Resuelto" },
];

export default function TicketTable() {
  const badge = (status) => {
    if (status === "Nuevo") return "bg-blue-100 text-blue-700 border-blue-300";
    if (status === "En Progreso") return "bg-yellow-100 text-yellow-700 border-yellow-300";
    return "bg-green-100 text-green-700 border-green-300";
  };

  const priorityColors = {
    Alta: "text-red-600",
    Media: "text-yellow-600",
    Baja: "text-green-600",
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Lista de Tickets</h2>

      {/* ✅ Scroll horizontal para móvil */}
      <div className="overflow-x-auto">
        <table className="min-w-[600px] w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b border-gray-200">
              <th className="pb-3">ID</th>
              <th className="pb-3">Título</th>
              <th className="pb-3">Asignado</th>
              <th className="pb-3">Prioridad</th>
              <th className="pb-3">Estado</th>
            </tr>
          </thead>

          <tbody>
            {tickets.map((t) => (
              <tr key={t.id} className="border-b last:border-none">
                <td className="py-3 font-medium text-gray-800">{t.id}</td>
                <td className="py-3">{t.title}</td>
                <td className="py-3">{t.assignee}</td>
                <td className={`py-3 font-semibold ${priorityColors[t.priority]}`}>
                  {t.priority}
                </td>
                <td className="py-3">
                  <span
                    className={`px-2 py-1 rounded-lg text-xs border ${badge(t.status)}`}
                  >
                    {t.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
