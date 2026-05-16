import { FaMicrochip } from "react-icons/fa";

const DeviceCard = ({
  name,
  status,
  power,
  location,
}) => {
  return (
    <div className="bg-white/5 border border-cyan-500/10 rounded-2xl p-5 hover:border-cyan-400/30 transition-all duration-300">

      <div className="flex items-center justify-between mb-4">

        <div className="flex items-center gap-3">

          <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
            <FaMicrochip />
          </div>

          <div>
            <h2 className="font-semibold text-lg">
              {name}
            </h2>

            <p className="text-sm text-gray-400">
              {location}
            </p>
          </div>

        </div>

        <div
          className={`w-3 h-3 rounded-full ${
            status === "online"
              ? "bg-green-500"
              : "bg-red-500"
          }`}
        ></div>

      </div>

      <div className="flex items-center justify-between mt-4">

        <div>
          <p className="text-gray-400 text-sm">
            Power Usage
          </p>

          <h3 className="text-2xl font-bold text-cyan-400">
            {power}
          </h3>
        </div>

        <div
          className={`px-3 py-1 rounded-full text-sm ${
            status === "online"
              ? "bg-green-500/20 text-green-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {status}
        </div>

      </div>

    </div>
  );
};

export default DeviceCard;