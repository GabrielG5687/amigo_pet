import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export default function DashboardLayout() {
  const location = useLocation();
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'admin';

  const menuItems = [
    { path: '/dashboard/animais', label: 'Animais', icon: '🐾' },
    { path: '/dashboard/denuncias', label: 'Denúncias', icon: '📢' },
    { path: '/dashboard/doacoes', label: 'Doações', icon: '💰' },
    ...(isAdmin ? [{ path: '/dashboard/usuarios', label: 'Usuários', icon: '👥' }] : []),
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFF8F0' }}>
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md min-h-screen">
          <div className="p-6 border-b" style={{ borderColor: 'rgba(141, 110, 99, 0.2)' }}>
            <h2 className="text-xl font-bold" style={{ color: '#333333' }}>Dashboard</h2>
            <p className="text-sm mt-1" style={{ color: '#666666' }}>{user?.nome}</p>
            <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full font-medium" style={{ backgroundColor: 'rgba(244, 162, 97, 0.1)', color: '#F4A261' }}>
              {isAdmin ? 'Administrador' : 'Voluntário'}
            </span>
          </div>

          <nav className="p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="flex items-center space-x-3 px-4 py-3 rounded-lg transition"
                    style={
                      location.pathname === item.path
                        ? { backgroundColor: '#F4A261', color: 'white' }
                        : { color: '#333333' }
                    }
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="p-4 border-t mt-auto absolute bottom-0 w-64" style={{ borderColor: 'rgba(141, 110, 99, 0.2)' }}>
            <Link
              to="/"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg transition"
              style={{ color: '#333333' }}
            >
              <span className="text-xl">🏠</span>
              <span className="font-medium">Voltar ao Site</span>
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
