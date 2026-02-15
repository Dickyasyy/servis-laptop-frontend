import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
// Import gambar dari assets (sesuaikan nama filenya)
import bgImage from "../assets/Background.jpg"; 

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: ''
  });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8000/api/register', formData);
      alert("Registrasi Berhasil! Silakan Login.");
      navigate('/login');
    } catch (err) {
      alert("Registrasi Gagal: " + (err.response?.data?.message || "Cek data kembali"));
    }
  };

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay gelap agar form menonjol */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      <div className="relative z-10 w-full max-w-md p-6">
        <div className="bg-white/80 backdrop-blur-xl p-8 shadow-2xl rounded-3xl border border-white/20">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800 uppercase tracking-wider">Daftar Akun</h2>
            <div className="h-1 w-20 bg-green-600 mx-auto mt-2 rounded-full"></div>
            <p className="text-gray-600 mt-3 text-sm">Lengkapi data untuk mulai pesan servis</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <input 
              type="text" 
              placeholder="Nama Lengkap" 
              className="w-full px-5 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none transition-all shadow-sm" 
              onChange={e => setFormData({...formData, name: e.target.value})} 
              required 
            />
            
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full px-5 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none transition-all shadow-sm" 
              onChange={e => setFormData({...formData, email: e.target.value})} 
              required 
            />
            
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full px-5 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none transition-all shadow-sm" 
              onChange={e => setFormData({...formData, password: e.target.value})} 
              required 
            />
            
            <input 
              type="password" 
              placeholder="Konfirmasi Password" 
              className="w-full px-5 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none transition-all shadow-sm" 
              onChange={e => setFormData({...formData, password_confirmation: e.target.value})} 
              required 
            />
            
            <button 
              type="submit" 
              className="w-full py-3 px-4 mt-2 border-2 border-green-600 text-green-600 font-bold rounded-full transition-all duration-300 hover:bg-green-600 hover:text-white active:scale-95 shadow-md"
            >
              DAFTAR SEKARANG
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Sudah punya akun? <Link to="/login" className="text-green-600 font-bold hover:underline">Masuk di sini</Link>
          </p>
        </div>
      </div>
    </div>
  );
}