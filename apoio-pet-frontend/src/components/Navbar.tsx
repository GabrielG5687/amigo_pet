import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">🐾</span>
            <span className="text-xl font-bold text-primary">PataSolidária</span>
          </Link>

          <div className="hidden md:flex space-x-6">
            <Link to="/" className="text-text hover:text-primary transition">
              Início
            </Link>
            <Link to="/adocao" className="text-text hover:text-primary transition">
              Adoção
            </Link>
            <Link to="/denunciar" className="text-text hover:text-primary transition">
              Denunciar
            </Link>
            <Link to="/doar" className="text-text hover:text-primary transition">
              Doar
            </Link>
            <Link to="/sobre" className="text-text hover:text-primary transition">
              Sobre
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-gray-700 hover:text-primary transition">
                  Dashboard
                </Link>
                <span className="text-sm text-text-light">Olá, {user?.nome}</span>
                <button onClick={handleLogout} className="btn-outline text-sm">
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link to="/register" className="text-text hover:text-primary transition font-medium">
                  Cadastrar
                </Link>
                <Link to="/login" className="btn-primary">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
