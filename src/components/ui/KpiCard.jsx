import { motion } from "framer-motion";

export default function KpiCard({ title, value, change, icon: Icon, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer"
    >
      <div className="flex items-center justify-between">
        <div className={`p-3 rounded-xl text-white ${color}`}>
          <Icon size={20} />
        </div>
        <span className="text-xs text-gray-400">{change}</span>
      </div>

      <h3 className="text-sm font-medium text-gray-500 mt-4">{title}</h3>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </motion.div>
  );
}


