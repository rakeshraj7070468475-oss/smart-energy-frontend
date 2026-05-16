import { useAlerts } from "../../context/AlertContext";

const FaultDetectionPage = () => {

  const { alerts } = useAlerts();

  return (
    <div className="space-y-6">

      <div>

        <h1 className="text-3xl font-bold">
          Fault Detection Center
        </h1>

        <p className="text-gray-400 mt-2">
          AI-powered anomaly monitoring system
        </p>

      </div>

      <div className="space-y-4">

        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="bg-white/5 border border-cyan-500/10 rounded-2xl p-5"
          >

            <div className="flex items-center justify-between">

              <div>

                <h2
                  className={`text-lg font-semibold ${
                    alert.type === "critical"
                      ? "text-red-400"
                      : "text-yellow-400"
                  }`}
                >
                  {alert.message}
                </h2>

                <p className="text-sm text-gray-400 mt-1">
                  Event Timestamp: {alert.time}
                </p>

              </div>

              <div
                className={`px-4 py-2 rounded-full text-sm ${
                  alert.type === "critical"
                    ? "bg-red-500/20 text-red-400"
                    : "bg-yellow-500/20 text-yellow-400"
                }`}
              >
                {alert.type}
              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default FaultDetectionPage;