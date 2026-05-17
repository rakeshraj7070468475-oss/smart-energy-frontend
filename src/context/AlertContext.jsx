import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import toast from "react-hot-toast";

import useRealtimeSensor from "../hooks/useRealtimeSensor";

import alertSound from "../assets/sounds/alert.mp3.wav";

const AlertContext = createContext();

export const AlertProvider = ({
  children,
}) => {

  // REALTIME SENSOR DATA
  const sensorData =
    useRealtimeSensor();

  // ALERT HISTORY
  const [alerts, setAlerts] =
    useState([]);

  // MUTE STATE
  const [isMuted, setIsMuted] =
    useState(false);

  // ACTIVE ALERT REGISTRY
  const activeAlertTypes =
    useRef([]);

  // GLOBAL NOTIFICATION COOLDOWN
  const lastNotificationTime =
    useRef(0);

  // SINGLE AUDIO INSTANCE
  const audioRef = useRef(
    new Audio(alertSound)
  );

  // STOP SOUND IMMEDIATELY WHEN MUTED
  useEffect(() => {

    if (isMuted) {

      audioRef.current.pause();

      audioRef.current.currentTime = 0;

    }

  }, [isMuted]);

  // PLAY ALERT SOUND
  const playAlertSound = () => {

    if (isMuted) return;

    try {

      audioRef.current.pause();

      audioRef.current.currentTime = 0;

      audioRef.current.volume = 0.5;

      audioRef.current.play();

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    const newAlerts = [];

    // =========================
    // HIGH VOLTAGE ALERT
    // =========================
    if (
      sensorData.voltage > 225 &&
      !activeAlertTypes.current.includes(
        "voltage"
      )
    ) {

      newAlerts.push({
        id: Date.now(),
        type: "critical",
        message:
          "High voltage spike detected",
        time: "Just now",
      });

      activeAlertTypes.current.push(
        "voltage"
      );

    }

    // RESET VOLTAGE ALERT
    if (
      sensorData.voltage <= 225 &&
      activeAlertTypes.current.includes(
        "voltage"
      )
    ) {

      activeAlertTypes.current =
        activeAlertTypes.current.filter(
          (type) =>
            type !== "voltage"
        );

    }

    // =========================
    // HIGH CURRENT ALERT
    // =========================
    if (
      sensorData.current > 5 &&
      !activeAlertTypes.current.includes(
        "current"
      )
    ) {

      newAlerts.push({
        id: Date.now() + 1,
        type: "warning",
        message:
          "Abnormal current consumption",
        time: "Just now",
      });

      activeAlertTypes.current.push(
        "current"
      );

    }

    // RESET CURRENT ALERT
    if (
      sensorData.current <= 5 &&
      activeAlertTypes.current.includes(
        "current"
      )
    ) {

      activeAlertTypes.current =
        activeAlertTypes.current.filter(
          (type) =>
            type !== "current"
        );

    }

    // =========================
    // CRITICAL STATUS ALERT
    // =========================
    if (
      sensorData.status ===
        "critical" &&
      !activeAlertTypes.current.includes(
        "critical"
      )
    ) {

      newAlerts.push({
        id: Date.now() + 2,
        type: "critical",
        message:
          "Possible energy fault detected",
        time: "Just now",
      });

      activeAlertTypes.current.push(
        "critical"
      );

    }

    // RESET CRITICAL STATUS
    if (
      sensorData.status !==
        "critical" &&
      activeAlertTypes.current.includes(
        "critical"
      )
    ) {

      activeAlertTypes.current =
        activeAlertTypes.current.filter(
          (type) =>
            type !== "critical"
        );

    }

    // =========================
    // ALERT NOTIFICATION SYSTEM
    // =========================
    if (newAlerts.length > 0) {

      const now = Date.now();

      // GLOBAL COOLDOWN
      if (
        now -
          lastNotificationTime.current >
        8000
      ) {

        // SHOW ONLY ONE TOAST
        if (!isMuted) {

          toast.error(
            newAlerts[0].message
          );

          playAlertSound();

        }

        lastNotificationTime.current =
          now;

      }

      // STORE ALERT HISTORY
      setAlerts((prev) => [

        ...newAlerts,

        ...prev,

      ].slice(0, 10));

    }

  }, [sensorData, isMuted]);

  return (

    <AlertContext.Provider
      value={{
        alerts,
        sensorData,
        isMuted,
        setIsMuted,
      }}
    >

      {children}

    </AlertContext.Provider>

  );

};

export const useAlerts = () =>
  useContext(AlertContext);