import { useState, useEffect } from "react";
import axios from "axios";

export default function RiwayatServis() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleBayar = async (orderId) => {
    try {
      const response = await axios.get(`http://localhost:8000/api/payment/token/${orderId}`);
      const snapToken = response.data.snap_token;

      window.snap.pay(snapToken, {
        onSuccess: () => { alert("Pembayaran berhasil!"); window.location.reload(); },
        onPending: () => { alert("Menunggu pembayaran Anda..."); },
        onError: () => { alert("Pembayaran gagal!"); },
      });
    } catch (error) {
      alert("Terjadi kesalahan saat memproses pembayaran.");
    }
  };

  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (user?.id) {
          const response = await axios.get(`http://localhost:8000/api/orders?user_id=${user.id}`);
          setOrders(response.data);
        }
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };
    fetchMyOrders();
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-4">
      <h2 className="text-2xl font-bold text-gray-800">Riwayat Servis Saya</h2>

      {loading ? (
        <div className="text-center p-10">Memuat riwayat...</div>
      ) : orders.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl text-center border border-dashed border-gray-300">
          <p className="text-gray-500">Belum ada riwayat pesanan.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    order.jenis_layanan === 'windows' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
                  }`}>
                    {order.jenis_layanan}
                  </span>
                  <span className="text-xs text-gray-400">#{order.id}</span>
                </div>
                <h3 className="font-bold text-gray-800 text-lg">{order.keluhan}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span>Status:</span>
                  <span className={`font-bold ${
                    order.status === 'Lunas' ? 'text-green-600' : 
                    order.status === 'Selesai' ? 'text-blue-500' : 'text-orange-500'
                  }`}>
                    {order.status || 'Proses'}
                  </span>
                </div>
              </div>

              {/* LOGIKA TOMBOL & HARGA */}
              <div className="text-left md:text-right w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0">
                {order.status === "Lunas" ? (
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-green-600 flex items-center gap-1 md:justify-end">
                      <span className="bg-green-100 px-2 py-1 rounded-full text-xs">✓ Terbayar</span>
                    </p>
                    <p className="text-xs text-gray-400 italic">Terima kasih atas pembayarannya!</p>
                  </div>
                ) : order.harga > 0 ? (
                  <div className="space-y-2">
                    <p className="text-xs text-gray-400">Total Biaya:</p>
                    <p className="text-xl font-extrabold text-blue-600">
                      Rp {order.harga.toLocaleString("id-ID")}
                    </p>
                    <button
                      onClick={() => handleBayar(order.id)}
                      className="w-full md:w-auto bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 transition"
                    >
                      Bayar Sekarang
                    </button>
                  </div>
                ) : (
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <p className="text-sm italic text-gray-400">Menunggu pengecekan harga oleh admin...</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}