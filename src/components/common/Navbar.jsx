import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {

  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="h-20 border-b border-cyan-500/20 bg-[#081028] flex items-center justify-between px-6">

      <div>
        <h2 className="text-xl font-semibold">
          Smart Energy Monitoring System
        </h2>

        <p className="text-sm text-gray-400">
          Real-time energy analytics and fault detection
        </p>
      </div>

      <div className="flex items-center gap-3">

        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>

        <span className="text-sm text-green-400">
          System Online
        </span>

        <button
          onClick={() => {

            logout();

            navigate("/login");

          }}
          className="bg-red-500/20 text-red-400 px-4 py-2 rounded-xl hover:bg-red-500/30 transition-all duration-300"
        >
          Logout
        </button>

      </div>

    </div>
  );
};

export default Navbar;