import { FaLock, FaGlobe } from "react-icons/fa";

const langColors = {
  JavaScript: "bg-yellow-400",
  Python: "bg-blue-500",
  TypeScript: "bg-blue-400",
  Kotlin: "bg-purple-500",
};

export default function RepoCard({ name, language, visibility, lastCommit }) {
  const visibilityIcon =
    visibility === "Privado" ? (
      <span className="flex items-center gap-1 text-gray-600 text-xs">
        <FaLock className="text-gray-400" /> Privado
      </span>
    ) : (
      <span className="flex items-center gap-1 text-green-600 text-xs font-medium">
        <FaGlobe className="text-green-500" /> Público
      </span>
    );

  return (
    <div className="bg-white p-5 rounded-xl shadow border border-gray-200 hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <h2 className="font-semibold text-lg text-primary hover:underline cursor-pointer">
          {name}
        </h2>

        {visibilityIcon}
      </div>

      <div className="flex items-center gap-2 mt-3">
        <span
          className={`w-3 h-3 rounded-full ${langColors[language]}`}
        ></span>
        <span className="text-sm text-gray-600">{language}</span>
      </div>

      <p className="text-xs text-gray-500 mt-2">{lastCommit}</p>

      <button className="w-full mt-4 py-2 text-sm bg-primary text-white rounded-lg hover:opacity-90 transition">
        Ver repositorio
      </button>
    </div>
  );
}
