import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

import useHistoricalData from "../../hooks/useHistoricalData";

const EnergyChart = () => {

  const { data, loading } =
    useHistoricalData();

  if (loading) {
    return (
      <div className="bg-white/5 border border-cyan-500/10 rounded-2xl p-5 h-[400px] flex items-center justify-center text-gray-400">
        Loading analytics...
      </div>
    );
  }

  return (
    <div className="bg-white/5 border border-cyan-500/10 rounded-2xl p-5 h-[400px]">

      <div className="mb-6">

        <h2 className="text-xl font-semibold">
          Historical Energy Analytics
        </h2>

        <p className="text-sm text-gray-400">
          Telemetry data from MongoDB
        </p>

      </div>

      <ResponsiveContainer width="100%" height="85%">

        <LineChart data={data}>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#1e293b"
          />

          <XAxis
            dataKey="time"
            stroke="#94a3b8"
          />

          <YAxis stroke="#94a3b8" />

          <Tooltip />

          <Legend />

          <Line
            type="monotone"
            dataKey="power"
            stroke="#06b6d4"
            strokeWidth={3}
            dot={false}
          />

          <Line
            type="monotone"
            dataKey="voltage"
            stroke="#22c55e"
            strokeWidth={2}
            dot={false}
          />

          <Line
            type="monotone"
            dataKey="current"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={false}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
};

export default EnergyChart;