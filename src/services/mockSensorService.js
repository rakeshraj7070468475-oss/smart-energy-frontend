const generateSensorData = () => {
  return {
    voltage: (210 + Math.random() * 20).toFixed(0),

    current: (1 + Math.random() * 5).toFixed(1),

    power: (200 + Math.random() * 500).toFixed(0),

    devices: Math.floor(5 + Math.random() * 5),

    faults: Math.floor(Math.random() * 5),

    status:
      Math.random() > 0.8
        ? "critical"
        : "normal",
  };
};

export default generateSensorData;