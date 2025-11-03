import { motion } from "framer-motion";

export default function TeamCard({ name, role, photo, status }) {
  const badgeColor =
    status === "Activo"
      ? "bg-green-100 text-green-700 border-green-300"
      : status === "Remoto"
      ? "bg-blue-100 text-blue-700 border-blue-300"
      : "bg-gray-200 text-gray-600 border-gray-300";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-sm p-5 border border-borderLight flex flex-col items-center text-center"
    >
      <img
        src={photo}
        alt={name}
        className="w-20 h-20 rounded-full object-cover shadow mb-3"
      />

      <h3 className="font-semibold text-lg text-gray-900">{name}</h3>
      <p className="text-sm text-gray-500 mb-2">{role}</p>

      <span
        className={`px-3 py-1 rounded-full text-xs border ${badgeColor} mb-4`}
      >
        {status}
      </span>

      <button className="bg-primary text-white text-sm font-medium py-1.5 w-full rounded-xl hover:opacity-90 transition">
        Ver Perfil
      </button>
    </motion.div>
  );
}
