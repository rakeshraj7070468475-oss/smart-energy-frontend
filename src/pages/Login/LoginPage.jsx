import { useState } from "react";

import api from "../../services/api";

import { useAuth } from "../../context/AuthContext";

import { useNavigate } from "react-router-dom";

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
    <div className="min-h-screen flex items-center justify-center bg-[#050816]">

      <div className="bg-white/5 border border-cyan-500/10 rounded-2xl p-10 w-[400px]">

        <h1 className="text-3xl font-bold mb-6 text-center">
          Smart Energy Login
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-[#0f172a] border border-white/10 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-[#0f172a] border border-white/10 outline-none"
          />

          <button
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 p-4 rounded-xl font-semibold"
          >
            {
              loading
                ? "Authenticating..."
                : "Login"
            }
          </button>

        </form>

      </div>

    </div>
  );
};

export default LoginPage;