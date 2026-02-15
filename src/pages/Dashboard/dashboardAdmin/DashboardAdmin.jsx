import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Ambil data dari Laravel saat halaman dibuka
  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/orders');
      setOrders(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Gagal mengambil data pesanan", error);
      setLoading(false);
    }
  };

  // Hitung ringkasan data
  const stats = {
    total: orders.length,
    printer: orders.filter(o => o.jenis_layanan === 'printer').length,
    windows: orders.filter(o => o.jenis_layanan === 'windows').length,
  };

  if (loading) return <div className="text-center p-10 font-bold">Memuat Data...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Admin Panel</h1>
          <p className="text-gray-600">Pantau semua permintaan servis yang masuk.</p>
        </header>

        {/* --- SECTION STATISTIK --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border-b-4 border-blue-500">
            <h3 className="text-gray-500 text-sm font-semibold uppercase">Total Pesanan</h3>
            <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-b-4 border-orange-500">
            <h3 className="text-gray-500 text-sm font-semibold uppercase">Servis Printer</h3>
            <p className="text-3xl font-bold text-gray-800">{stats.printer}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-b-4 border-purple-500">
            <h3 className="text-gray-500 text-sm font-semibold uppercase">Instalasi Windows</h3>
            <p className="text-3xl font-bold text-gray-800">{stats.windows}</p>
          </div>
        </div>

        {/* --- TABEL DATA --- */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-6 py-4 text-sm font-bold text-gray-700">Pelanggan</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">WA</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">Layanan</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">Keluhan</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-blue-50 transition">
                  <td className="px-6 py-4 font-medium text-gray-900">{order.nama_pelanggan}</td>
                  <td className="px-6 py-4 text-blue-600 font-mono text-sm">{order.nomor_wa}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                      order.jenis_layanan === 'windows' ? 'bg-purple-100 text-purple-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {order.jenis_layanan}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm">{order.keluhan}</td>
                  <td className="px-6 py-4">
                    <span className="text-green-600 font-bold text-sm">● {order.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {orders.length === 0 && (
            <div className="p-20 text-center text-gray-400 italic">
              Belum ada pesanan yang masuk hari ini.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}