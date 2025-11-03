import { motion } from "framer-motion";

export default function KpiMiniCard({ title, value, trend, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="bg-white p-5 rounded-xl shadow border border-gray-200"
    >
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold mt-1 text-gray-900">{value}</p>
      <p className={`text-xs font-medium mt-1 ${color}`}>
        {trend}
      </p>
    </motion.div>
  );
}
