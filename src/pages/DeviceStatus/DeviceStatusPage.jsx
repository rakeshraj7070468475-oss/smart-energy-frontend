import EnergyChart from "../../components/charts/EnergyChart";

const AnalyticsPage = () => {
  return (
    <div className="space-y-6">

      <div>

        <h1 className="text-3xl font-bold">
          Energy Analytics
        </h1>

        <p className="text-gray-400 mt-2">
          Historical and realtime energy insights
        </p>

      </div>

      <EnergyChart />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white/5 border border-cyan-500/10 rounded-2xl p-5">

          <p className="text-gray-400 text-sm">
            Peak Consumption
          </p>

          <h2 className="text-3xl font-bold mt-2 text-cyan-400">
            540W
          </h2>

        </div>

        <div className="bg-white/5 border border-cyan-500/10 rounded-2xl p-5">

          <p className="text-gray-400 text-sm">
            Avg Daily Usage
          </p>

          <h2 className="text-3xl font-bold mt-2 text-cyan-400">
            3.2kWh
          </h2>

        </div>

        <div className="bg-white/5 border border-cyan-500/10 rounded-2xl p-5">

          <p className="text-gray-400 text-sm">
            Grid Efficiency
          </p>

          <h2 className="text-3xl font-bold mt-2 text-cyan-400">
            94%
          </h2>

        </div>

      </div>

    </div>
  );
};

export default AnalyticsPage;