import {
  FaBolt,
  FaChartLine,
  FaExclamationTriangle,
  FaMicrochip,
  FaCog
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const Sidebar = () => {

  const links = [
    { name: "Dashboard", path: "/", icon: <FaBolt /> },
    { name: "Analytics", path: "/analytics", icon: <FaChartLine /> },
    { name: "Fault Detection", path: "/fault", icon: <FaExclamationTriangle /> },
    { name: "Devices", path: "/devices", icon: <FaMicrochip /> },
    { name: "Settings", path: "/settings", icon: <FaCog /> },
  ];

  return (
    <div className="w-64 bg-[#0b1120] border-r border-cyan-500/20 p-5">

      <h1 className="text-2xl font-bold text-cyan-400 mb-10">
        Smart Energy
      </h1>

      <div className="flex flex-col gap-3">

        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
              ${
                isActive
                  ? "bg-cyan-500/20 text-cyan-400"
                  : "hover:bg-white/5 text-gray-300"
              }`
            }
          >
            {link.icon}
            {link.name}
          </NavLink>
        ))}

      </div>

    </div>
  );
};

export default Sidebar;