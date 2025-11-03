export default function StatusBadge({ status, type }) {
  const styles = {
    Pendiente: "bg-yellow-100 text-yellow-700 border-yellow-300",
    "En progreso": "bg-blue-100 text-blue-700 border-blue-300",
    Cerrado: "bg-green-100 text-green-700 border-green-300",
    Alta: "bg-red-100 text-red-700 border-red-300",
    Media: "bg-orange-100 text-orange-700 border-orange-300",
    Baja: "bg-gray-200 text-gray-700 border-gray-300",
  };

  return (
    <span className={`px-2 py-1 text-xs rounded-lg border ${styles[status]}`}>
      {status}
    </span>
  );
}
