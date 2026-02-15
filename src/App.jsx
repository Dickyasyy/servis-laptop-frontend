import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MainLayout from "./layouts/MainLayout";
// Admin
import DashboardAdmin from "./pages/Dashboard/dashboardAdmin/DashboardAdmin";
import KelolaPesanan from "./pages/Dashboard/dashboardAdmin/KelolaPesanan";

// Customer
import InputPesanan from "./pages/Dashboard/dashboardCustomer/InputPesanan";
import RiwayatServis from "./pages/Dashboard/dashboardCustomer/RiwayatServis";

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const location = useLocation();

  return (
    <Routes>
      {/* 1. RUTE TANPA LAYOUT (LOGIN & REGISTER) */}
      <Route path="/login" element={<Login setUser={setUser} />} />
      <Route path="/register" element={<Register />} />

      {/* 2. RUTE DENGAN LAYOUT DASHBOARD (ADMIN & CUSTOMER) */}
      {/* Halaman khusus Admin */}
      <Route
        path="/dashboard"
        element={
          user?.role === "admin" ? (
            <MainLayout>
              <DashboardAdmin />
            </MainLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/admin/orders"
        element={
          user?.role === "admin" ? (
            <MainLayout>
              <KelolaPesanan />
            </MainLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* Halaman khusus Customer */}
      <Route
        path="/customer-panel"
        element={
          user?.role === "customer" ? (
            <MainLayout>
              <InputPesanan />
            </MainLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/customer/riwayat-servis"
        element={
          user?.role === "customer" ? (
            <MainLayout>
              <RiwayatServis />
            </MainLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* 3. REDIRECT OTOMATIS BERDASARKAN ROLE */}
      <Route
        path="/"
        element={
          user ? (
            user.role === "admin" ? (
              <Navigate to="/dashboard" />
            ) : (
              <Navigate to="/customer-panel" />
            )
          ) : (
            <Navigate to="/login" />
          )
        }
      />
    </Routes>
  );
}

export default App;
