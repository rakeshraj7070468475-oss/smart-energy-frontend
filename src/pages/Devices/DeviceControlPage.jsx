import {
  useEffect,
  useState,
} from "react";

import api from "../../services/api";

const DeviceControlPage = () => {

  const [devices, setDevices] =
    useState([]);

  const fetchDevices =
    async () => {

      const response =
        await api.get("/devices");

      setDevices(
        response.data
      );

    };

  useEffect(() => {

    fetchDevices();

  }, []);

  const toggleDevice =
    async (id) => {

      await api.put(
        `/devices/${id}`
      );

      fetchDevices();

    };

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        Smart Appliance Control
      </h1>

      <div className="grid gap-5">

        {devices.map((device) => (

          <div
            key={device._id}
            className="bg-[#081028] border border-cyan-500/20 rounded-2xl p-5 flex items-center justify-between"
          >

            <div>

              <h2 className="text-xl font-semibold">
                {device.name}
              </h2>

              <p
                className={
                  device.status
                    ? "text-green-400"
                    : "text-red-400"
                }
              >

                {
                  device.status
                    ? "ON"
                    : "OFF"
                }

              </p>

            </div>

            <button
              onClick={() =>
                toggleDevice(
                  device._id
                )
              }
              className="bg-cyan-500 hover:bg-cyan-400 px-5 py-3 rounded-xl font-semibold"
            >

              Toggle Power

            </button>

          </div>

        ))}

      </div>

    </div>

  );

};

export default DeviceControlPage;