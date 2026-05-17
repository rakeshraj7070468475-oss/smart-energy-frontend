import { useState } from "react";

import api from "../../services/api";

import { useAuth } from "../../context/AuthContext";

import { useNavigate } from "react-router-dom";

import {
  FaBolt,
  FaShieldAlt,
  FaChartLine,
} from "react-icons/fa";

import { motion } from "framer-motion";

const LoginPage = () => {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] =
    useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const response =
        await api.post(
          "/auth/login",
          formData
        );

      login(response.data);

      navigate("/");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (
    <div className="min-h-screen flex bg-[#050816] overflow-hidden relative">

      {/* Background Glow */}

      <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full top-[-100px] left-[-100px]" />

      <div className="absolute w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />

      {/* Left Panel */}

      <div className="hidden lg:flex flex-1 relative items-center justify-center border-r border-cyan-500/10">

        <div className="max-w-xl px-12">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="flex items-center gap-4 mb-8">

              <div className="p-5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-4xl">

                <FaBolt />

              </div>

              <div>

                <h1 className="text-5xl font-bold text-white leading-tight">
                  Smart Energy
                </h1>

                <p className="text-cyan-400 mt-2">
                  Monitoring & Fault Detection
                </p>

              </div>

            </div>

            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              Advanced industrial IoT platform for
              realtime energy analytics, intelligent
              fault detection, telemetry monitoring,
              and smart grid infrastructure management.
            </p>

            <div className="space-y-5">

              <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-5">

                <div className="text-cyan-400 text-2xl">
                  <FaChartLine />
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    Realtime Analytics
                  </h3>

                  <p className="text-sm text-gray-400">
                    Live telemetry and energy insights
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-5">

                <div className="text-cyan-400 text-2xl">
                  <FaShieldAlt />
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    AI Fault Detection
                  </h3>

                  <p className="text-sm text-gray-400">
                    Intelligent anomaly monitoring
                  </p>
                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

      {/* Right Login Panel */}

      <div className="flex-1 flex items-center justify-center p-6 relative z-10">

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >

          <div className="bg-white/5 backdrop-blur-xl border border-cyan-500/10 rounded-3xl p-10 shadow-2xl">

            <div className="mb-10 text-center">

              <div className="inline-flex p-4 rounded-2xl bg-cyan-500/10 text-cyan-400 text-3xl mb-5 border border-cyan-500/20">

                <FaBolt />

              </div>

              <h2 className="text-4xl font-bold text-white">
                Welcome Back
              </h2>

              <p className="text-gray-400 mt-3">
                Access the smart energy control center
              </p>

            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <div>

                <label className="text-sm text-gray-400 block mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                  className="w-full bg-[#0f172a] border border-white/10 focus:border-cyan-400 transition-all duration-300 rounded-2xl px-5 py-4 outline-none text-white"
                />

              </div>

              <div>

                <label className="text-sm text-gray-400 block mb-2">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  onChange={handleChange}
                  className="w-full bg-[#0f172a] border border-white/10 focus:border-cyan-400 transition-all duration-300 rounded-2xl px-5 py-4 outline-none text-white"
                />

              </div>

              <button
                disabled={loading}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-4 rounded-2xl transition-all duration-300 shadow-lg shadow-cyan-500/20"
              >

                {
                  loading
                    ? "Authenticating..."
                    : "Access Dashboard"
                }

              </button>

            </form>

            <div className="mt-8 text-center text-sm text-gray-500">
              Secure Industrial Monitoring Platform
            </div>

          </div>

        </motion.div>

      </div>

    </div>
  );
};

export default LoginPage;