import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
// Import gambar dari assets
import bgImage from "../assets/Background.jpg"; 

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8000/api/login", { email, password });
      if (response.data.user) {
        const userData = response.data.user;
        localStorage.setItem("user", JSON.stringify(userData));
        if (setUser) setUser(userData);
        navigate(userData.role === "admin" ? "/dashboard" : "/customer-panel");
      }
    } catch (err) {
      alert("Login Gagal!");
    }
  };

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay tetap di tengah layar penuh */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      <div className="relative z-10 w-full max-w-md p-6">
        <div className="bg-white/80 backdrop-blur-xl p-10 shadow-2xl rounded-3xl border border-white/20">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 uppercase tracking-wider">Login</h2>
            <div className="h-1 w-20 bg-blue-600 mx-auto mt-2 rounded-full"></div>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              className="w-full px-5 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-5 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="submit"
              className="w-full py-3 px-4 border-2 border-blue-600 text-blue-600 font-bold rounded-full transition-all duration-300 hover:bg-blue-600 hover:text-white"
            >
              LOGIN
            </button>
          </form>

          <p className="mt-6 text-center text-sm">
            Belum punya akun? <Link to="/register" className="text-blue-600 font-bold">Daftar</Link>
          </p>
        </div>
      </div>
    </div>
  );
}