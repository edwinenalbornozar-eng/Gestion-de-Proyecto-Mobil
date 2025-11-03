import { FaLock, FaGlobe } from "react-icons/fa";

const repos = [
  { name: "crm-corporativo", language: "JavaScript", visibility: "Privado", lastCommit: "Hace 2 días" },
  { name: "plataforma-ia", language: "Python", visibility: "Público", lastCommit: "Hace 5 horas" },
  { name: "portal-ecommerce", language: "TypeScript", visibility: "Privado", lastCommit: "Hace 1 día" },
];

const langColors = {
  JavaScript: "bg-yellow-400",
  Python: "bg-blue-500",
  TypeScript: "bg-blue-400",
};

export default function RepoTable() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500 border-b border-gray-200">
            <th className="pb-3">Repositorio</th>
            <th className="pb-3">Lenguaje</th>
            <th className="pb-3">Visibilidad</th>
            <th className="pb-3">Último Commit</th>
            <th className="pb-3"></th>
          </tr>
        </thead>

        <tbody>
          {repos.map((r) => (
            <tr key={r.name} className="border-b last:border-none">
              <td className="py-3 font-medium text-primary hover:underline cursor-pointer">
                {r.name}
              </td>

              <td className="py-3 flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${langColors[r.language]}`} />
                {r.language}
              </td>

              <td className="py-3 text-gray-700 flex items-center gap-2">
                {r.visibility === "Privado" ? (
                  <>
                    <FaLock className="text-gray-500" /> Privado
                  </>
                ) : (
                  <>
                    <FaGlobe className="text-green-600" /> Público
                  </>
                )}
              </td>

              <td className="py-3">{r.lastCommit}</td>

              <td className="py-3 text-right">
                <button className="px-3 py-1 text-xs bg-primary text-white rounded-lg hover:opacity-90 transition">
                  Ver Repo
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
