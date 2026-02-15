import { useState } from "react";
import axios from "axios";

export default function ServiceForm() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    nama_pelanggan: user?.name || "",
    nomor_wa: "",
    jenis_layanan: "printer",
    keluhan: "",
    harga: 0,
  });

  const handleLayananChange = (e) => {
    const layanan = e.target.value;
    let hargaOtomatis = 0;

    // Set harga 60.000 untuk Windows
    if (layanan === "windows") {
      hargaOtomatis = 60000;
    }

    setFormData({
      ...formData,
      jenis_layanan: layanan,
      harga: hargaOtomatis,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?.id) {
      alert("Sesi Anda habis, silakan login kembali.");
      return;
    }

    try {
      const dataToSend = { ...formData, user_id: user.id };
      await axios.post("http://127.0.0.1:8000/api/orders", dataToSend);
      alert("Pesanan berhasil dikirim!");
      setFormData({ ...formData, keluhan: "", nomor_wa: "" });
    } catch (error) {
      alert("Gagal mengirim pesanan");
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Buat Pesanan Baru</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-600">Nama Pelanggan</label>
          <input type="text" value={formData.nama_pelanggan} readOnly className="w-full p-3 bg-gray-100 rounded-xl" />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-600">Nomor WhatsApp</label>
          <input
            type="text" placeholder="0812..." className="w-full p-3 border rounded-xl"
            value={formData.nomor_wa}
            onChange={(e) => setFormData({ ...formData, nomor_wa: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-600">Jenis Layanan</label>
          <select className="w-full p-3 border rounded-xl" value={formData.jenis_layanan} onChange={handleLayananChange}>
            <option value="printer">Servis Printer (Harga dicek admin)</option>
            <option value="windows">Instalasi Windows (Rp 60.000)</option>
          </select>
        </div>

        {/* Notifikasi Estimasi Harga */}
        {formData.jenis_layanan === "windows" && (
          <div className="p-3 bg-blue-50 text-blue-700 rounded-lg text-sm font-bold">
            Estimasi Biaya: Rp 60.000
          </div>
        )}

        <div>
          <label className="text-sm font-semibold text-gray-600">Keluhan</label>
          <textarea
            className="w-full p-3 border rounded-xl" rows="3"
            value={formData.keluhan}
            onChange={(e) => setFormData({ ...formData, keluhan: e.target.value })}
            required
          ></textarea>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700">
          Kirim Pesanan
        </button>
      </form>
    </div>
  );
}