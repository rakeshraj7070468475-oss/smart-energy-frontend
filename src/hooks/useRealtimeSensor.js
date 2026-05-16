import { useEffect, useState } from "react";

import socket from "../services/socket";

const useRealtimeSensor = () => {

  const [sensorData, setSensorData] = useState({
    voltage: 220,
    current: 2.4,
    power: 300,
    status: "normal",
  });

  useEffect(() => {

    socket.on("sensor-data", (data) => {

      setSensorData(data);

    });

    return () => {

      socket.off("sensor-data");

    };

  }, []);

  return sensorData;
};

export default useRealtimeSensor;