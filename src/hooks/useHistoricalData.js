import { useEffect, useState } from "react";
import api from "../services/api";

const useHistoricalData = () => {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchData = async () => {

      try {

        const response = await api.get("/sensors");

        const formattedData = response.data
          .reverse()
          .map((item, index) => ({
            time: index + 1,
            power: item.power,
            voltage: item.voltage,
            current: item.current,
          }));

        setData(formattedData);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

    fetchData();

    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);

  }, []);

  return {
    data,
    loading,
  };

};

export default useHistoricalData;