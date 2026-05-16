import MetricCard from "../../components/cards/MetricCard";
import EnergyChart from "../../components/charts/EnergyChart";
import AlertPanel from "../../components/common/AlertPanel";
import { useAlerts } from "../../context/AlertContext";
import {
  FaBolt,
  FaPlug,
  FaExclamationTriangle,
  FaMicrochip,
} from "react-icons/fa";

const DashboardPage = () => {
 const { sensorData } = useAlerts();
  return (
    <div className="space-y-6">

      <div>

        <h1 className="text-3xl font-bold">
          Energy Monitoring Dashboard
        </h1>

        <p className="text-gray-400 mt-2">
          Industrial smart grid analytics and fault detection
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <MetricCard
          title="Voltage"
          value={sensorData.voltage}
          unit="V"
          icon={<FaBolt />}
          status={sensorData.status}
        />

        <MetricCard
          title="Current"
          value={sensorData.current}
          unit="A"
          icon={<FaPlug />}
          status={sensorData.status}
        />

        <MetricCard
          title="Fault Events"
          value={sensorData.faults}
          unit=""
          icon={<FaExclamationTriangle />}
          status={sensorData.status}
        />

        <MetricCard
          title="Connected Devices"
          value={sensorData.devices}
          unit=""
          icon={<FaMicrochip />}
          status={sensorData.status}
        />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        <div className="xl:col-span-2">
          <EnergyChart />
        </div>

        <div>
          <AlertPanel />
        </div>

      </div>

    </div>
  );
};

export default DashboardPage;