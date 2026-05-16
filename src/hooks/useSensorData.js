import { useEffect, useState } from "react";

import generateSensorData from "../services/mockSensorService";

const useSensorData = () => {

  const [sensorData, setSensorData] = useState(
    generateSensorData()
  );

  useEffect(() => {

    const interval = setInterval(() => {

      setSensorData(generateSensorData());

    }, 2000);

    return () => clearInterval(interval);

  }, []);

  return sensorData;
};

export default useSensorData;