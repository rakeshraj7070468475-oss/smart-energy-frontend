import { motion } from "framer-motion";

const MetricCard = ({
  title,
  value,
  unit,
  icon,
  status,
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white/5 border border-cyan-500/10 rounded-2xl p-5 backdrop-blur-lg shadow-lg"
    >
      
      <div className="flex items-center justify-between mb-4">

        <div>
          <p className="text-gray-400 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
            <span className="text-lg ml-1 text-cyan-400">
              {unit}
            </span>
          </h2>
        </div>

        <div className="text-3xl text-cyan-400">
          {icon}
        </div>

      </div>

      <div className="flex items-center gap-2 mt-4">

        <div
          className={`w-2 h-2 rounded-full ${
            status === "normal"
              ? "bg-green-500"
              : "bg-red-500"
          }`}
        ></div>

        <span className="text-sm text-gray-400 capitalize">
          {status}
        </span>

      </div>

    </motion.div>
  );
};

export default MetricCard;