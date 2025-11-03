export default function UserCard({ name, role, status }) {
  const statusColors = {
    Activo: "bg-green-500",
    Ausente: "bg-yellow-500",
    Inactivo: "bg-gray-400",
  };

  return (
    <div className="bg-white border rounded-xl p-4 shadow-sm flex items-center gap-4 hover:shadow-md transition cursor-pointer">
      <div className="relative">
        <div className="h-12 w-12 bg-purple-600 text-white flex items-center justify-center rounded-full font-bold text-lg">
          {name[0]}
        </div>
        <div className={`h-3 w-3 rounded-full border-2 border-white absolute bottom-0 right-0 ${statusColors[status]}`}></div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-800">{name}</h3>
        <p className="text-sm text-gray-500">{role}</p>
      </div>
    </div>
  );
}
