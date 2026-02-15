import { useState, useEffect } from "react";
import axios from "axios";

export default function KelolaPesanan() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/orders");
      setOrders(response.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Fungsi Kirim WA
  const kirimWA = (order) => {
    const pesan = `Halo Kak ${order.nama_pelanggan}, servis ${order.jenis_layanan} dengan keluhan "${order.keluhan}" sudah SELESAI kami kerjakan. %0A%0ATotal Biaya: *Rp ${order.harga.toLocaleString('id-ID')}*.%0A%0ASilakan lakukan pembayaran melalui aplikasi atau bayar langsung di toko. Terima kasih!`;
    window.open(`https://wa.me/${order.nomor_wa}?text=${pesan}`, "_blank");
  };

  const updateStatus = async (id, newStatus, currentOrder) => {
    try {
      await axios.put(`http://localhost:8000/api/orders/${id}`, { status: newStatus });
      alert(`Status diperbarui ke ${newStatus}`);
      
      // Jika admin klik selesai, tawarkan kirim WA
      if (newStatus === 'Selesai') {
        kirimWA(currentOrder);
      }
      
      fetchOrders();
    } catch (error) {
      alert("Gagal update status");
    }
  };

  const updateHarga = async (id, harga) => {
    try {
      await axios.put(`http://localhost:8000/api/orders/${id}`, { harga: harga });
      fetchOrders();
    } catch (error) {
      console.error("Gagal update harga");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Kelola Semua Pesanan</h2>
        <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-bold">
          {orders.length} Pesanan
        </span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="p-4 font-bold text-gray-600 text-sm">Pelanggan</th>
              <th className="p-4 font-bold text-gray-600 text-sm">Layanan & Harga</th>
              <th className="p-4 font-bold text-gray-600 text-sm">Status</th>
              <th className="p-4 font-bold text-gray-600 text-sm text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4" className="p-10 text-center text-gray-400">Memuat data...</td></tr>
            ) : orders.map((order) => (
              <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                <td className="p-4">
                  <p className="font-bold text-gray-800">{order.nama_pelanggan}</p>
                  <p className="text-xs text-gray-500">{order.nomor_wa}</p>
                </td>
                <td className="p-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-blue-600 uppercase">{order.jenis_layanan}</span>
                    {/* Input Harga untuk Admin */}
                    <input 
                      type="number" 
                      className="border rounded px-2 py-1 text-sm w-32"
                      placeholder="Input Harga"
                      value={order.harga}
                      onChange={(e) => updateHarga(order.id, e.target.value)}
                      onBlur={() => alert("Harga tersimpan!")}
                    />
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    order.status === 'Lunas' ? 'bg-green-600 text-white' : 
                    order.status === 'Selesai' ? 'bg-green-100 text-green-600' : 
                    'bg-orange-100 text-orange-600'
                  }`}>
                    {order.status || 'Proses'}
                  </span>
                </td>
                <td className="p-4 text-center">
                  {order.status !== 'Lunas' ? (
                    <div className="flex gap-2 justify-center">
                      <button 
                        onClick={() => updateStatus(order.id, 'Proses', order)}
                        className="text-xs bg-orange-500 text-white px-3 py-1 rounded-md hover:bg-orange-600"
                      >
                        Proses
                      </button>
                      <button 
                        onClick={() => updateStatus(order.id, 'Selesai', order)}
                        className="text-xs bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600"
                      >
                        Selesai & WA
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-gray-400 italic">Sudah Dibayar</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}