import { useAlerts } from "../../context/AlertContext";

const AlertPanel = () => {

  const { alerts } = useAlerts();

  return (
    <div className="bg-white/5 border border-cyan-500/10 rounded-2xl p-5 h-full">

      <div className="mb-5">

        <h2 className="text-xl font-semibold">
          Live Fault Alerts
        </h2>

        <p className="text-sm text-gray-400">
          Realtime anomaly detection system
        </p>

      </div>

      <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">

        {alerts.length === 0 ? (
          <div className="text-gray-500 text-sm">
            No active alerts
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className="bg-[#0f172a] border border-white/5 rounded-xl p-4 animate-pulse"
            >

              <div className="flex items-center justify-between mb-2">

                <h3
                  className={`font-medium ${
                    alert.type === "critical"
                      ? "text-red-400"
                      : "text-yellow-400"
                  }`}
                >
                  {alert.message}
                </h3>

                <span className="text-xs text-gray-500">
                  {alert.time}
                </span>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
};

export default AlertPanel;