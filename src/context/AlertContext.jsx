import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import useRealtimeSensor from "../hooks/useRealtimeSensor";
const AlertContext = createContext();

export const AlertProvider = ({ children }) => {

  const sensorData = useRealtimeSensor();

  const [alerts, setAlerts] = useState([]);

  useEffect(() => {

    const newAlerts = [];

    if (sensorData.voltage > 225) {
      newAlerts.push({
        id: Date.now(),
        type: "critical",
        message: "High voltage spike detected",
        time: "Just now",
      });
    }

    if (sensorData.current > 5) {
      newAlerts.push({
        id: Date.now() + 1,
        type: "warning",
        message: "Abnormal current consumption",
        time: "Just now",
      });
    }

    if (sensorData.status === "critical") {
      newAlerts.push({
        id: Date.now() + 2,
        type: "critical",
        message: "Possible energy fault detected",
        time: "Just now",
      });
    }

    if (newAlerts.length > 0) {

      setAlerts((prev) => [
        ...newAlerts,
        ...prev,
      ].slice(0, 10));

    }

  }, [sensorData]);

  return (
    <AlertContext.Provider
      value={{
        alerts,
        sensorData,
      }}
    >
      {children}
    </AlertContext.Provider>
  );
};

export const useAlerts = () =>
  useContext(AlertContext);