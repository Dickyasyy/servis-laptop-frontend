import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function MainLayout({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  // Logika Menu Dinamis
  const adminMenus = [
    { name: 'Dashboard Admin', path: '/dashboard', icon: '📊' },
    { name: 'Kelola Pesanan', path: '/admin/orders', icon: '🛠️' },
  ];

  const customerMenus = [
    { name: 'Buat Pesanan', path: '/customer-panel', icon: '📝' },
    { name: 'Riwayat Servis', path: '/customer/riwayat-servis', icon: '📜' },
  ];

  const menus = user?.role === 'admin' ? adminMenus : customerMenus;

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white shadow-xl flex flex-col">
        <div className="p-6 font-bold text-2xl text-blue-600 tracking-tight">
          SERVISKOM
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {menus.map((menu, index) => (
            <Link
              key={index}
              to={menu.path}
              className={`flex items-center p-3 rounded-xl font-semibold transition-all ${
                location.pathname === menu.path
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
              }`}
            >
              <span className="mr-3">{menu.icon}</span>
              {menu.name}
            </Link>
          ))}
        </nav>
      </aside>

      {/* CONTENT AREA */}
      <div className="flex-1 flex flex-col">
        {/* TOPBAR */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-8">
          <span className="text-gray-400 font-medium italic">
            Panel {user?.role}
          </span>
          <div className="flex items-center gap-4">
            <span className="font-bold text-gray-700">{user?.name}</span>
            <button 
              onClick={handleLogout}
              className="bg-red-50 text-red-600 px-4 py-1.5 rounded-full text-sm font-bold hover:bg-red-600 hover:text-white transition-all"
            >
              Logout
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}