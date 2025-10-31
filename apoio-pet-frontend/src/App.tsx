import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Adocao from './pages/Adocao';
import Denunciar from './pages/Denunciar';
import Doar from './pages/Doar';
import Sobre from './pages/Sobre';

import DashboardLayout from './pages/Dashboard/Layout';
import Animais from './pages/Dashboard/Animais';
import Denuncias from './pages/Dashboard/Denuncias';
import Doacoes from './pages/Dashboard/Doacoes';
import Usuarios from './pages/Dashboard/Usuarios';

function App() {
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Routes>
          {/* Rotas Públicas */}
          <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
          <Route path="/login" element={<><Navbar /><Login /><Footer /></>} />
          <Route path="/register" element={<><Navbar /><Register /><Footer /></>} />
          <Route path="/adocao" element={<><Navbar /><Adocao /><Footer /></>} />
          <Route path="/denunciar" element={<><Navbar /><Denunciar /><Footer /></>} />
          <Route path="/doar" element={<><Navbar /><Doar /><Footer /></>} />
          <Route path="/sobre" element={<><Navbar /><Sobre /><Footer /></>} />

          {/* Rotas Protegidas - Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard/animais" replace />} />
            <Route path="animais" element={<Animais />} />
            <Route path="denuncias" element={<Denuncias />} />
            <Route path="doacoes" element={<Doacoes />} />
            <Route
              path="usuarios"
              element={
                <ProtectedRoute requireAdmin>
                  <Usuarios />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Rota 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
