import generateReport
from "../../utils/generateReport";

import api from "../../services/api";

import { useState } from "react";

const AnalyticsPage = () => {

  const [loading, setLoading] =
    useState(false);

  const handleDownloadReport =
    async () => {

      try {

        setLoading(true);

        const response =
          await api.get("/sensors");

        generateReport(response.data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

  return (

    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Analytics
      </h1>

      <button
        onClick={handleDownloadReport}
        className="mt-5 bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 px-5 py-3 rounded-xl font-semibold"
      >

        {
          loading
            ? "Generating..."
            : "Download Report"
        }

      </button>

    </div>

  );

};

export default AnalyticsPage;