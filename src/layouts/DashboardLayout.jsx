import Sidebar from "../components/common/Sidebar";

import Navbar from "../components/common/Navbar";

import { Outlet }
from "react-router-dom";

const DashboardLayout = () => {

  return (

    <div className="flex min-h-screen bg-[#050816] text-white">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Navbar />

        <main className="p-6">

          <Outlet />

        </main>

      </div>

    </div>

  );

};

export default DashboardLayout;