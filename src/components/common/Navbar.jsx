import { useAuth } from "../../context/AuthContext";

import { useNavigate } from "react-router-dom";

import { useAlerts }
from "../../context/AlertContext";

const Navbar = () => {

  const {
    alerts,
    isMuted,
    setIsMuted,
  } = useAlerts();

  const { logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {

    logout();

    navigate("/login");

  };

  return (

    <div className="h-20 border-b border-cyan-500/20 bg-[#081028] flex items-center justify-between px-6">

      {/* LEFT SECTION */}
      <div>

        <h2 className="text-xl font-semibold">
          Smart Energy Monitoring System
        </h2>

        <p className="text-sm text-gray-400">
          Real-time energy analytics and fault detection
        </p>

      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-3">

        {/* SYSTEM STATUS */}
        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>

        <span className="text-sm text-green-400">
          System Online
        </span>

        {/* ALERT BADGE */}
        <div className="relative">

          <div className="bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-xl">
            Alerts
          </div>

          {alerts.length > 0 && (

            <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 flex items-center justify-center rounded-full">

              {alerts.length}

            </div>

          )}

        </div>

        {/* MUTE BUTTON */}
        <button
          onClick={() =>
            setIsMuted(!isMuted)
          }
          className={`px-4 py-2 rounded-xl transition-all duration-300 ${
            isMuted
              ? "bg-gray-500/20 text-gray-300"
              : "bg-cyan-500/20 text-cyan-400"
          }`}
        >

          {
            isMuted
              ? "Unmute Alerts"
              : "Mute Alerts"
          }

        </button>

        {/* LOGOUT BUTTON */}
        <button
          onClick={handleLogout}
          className="bg-red-500/20 text-red-400 px-4 py-2 rounded-xl hover:bg-red-500/30 transition-all duration-300"
        >
          Logout
        </button>

      </div>

    </div>

  );

};

export default Navbar;