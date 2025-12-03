import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // Importante importar el contexto aquí también

import MainLayout from "../components/layout/MainLayout";
import ProtectedRoute from "../components/layout/ProtectedRoute";

// Páginas públicas
import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import ElegirDestino from "../pages/ElegirDestino/ElegirDestino";
import ListasPersonalizadas from "../pages/ListasPersonalizadas/ListasPersonalizadas";

// Páginas del Footer
import Contacto from "../pages/Contacto/Contacto";
import Privacidad from "../pages/Privacidad/Privacidad";
import Terminos from "../pages/Terminos/Terminos";

// Páginas privadas
import ListaGenerada from "../pages/ListaGenerada/ListaGenerada";
import MisListas from "../pages/MisListas/MisListas";
import Perfil from "../pages/Perfil/Perfil";
import Ayuda from "../pages/Ayuda/Ayuda";
import Notificaciones from "../pages/Notificaciones/Notificaciones";

// Página Admin
import AdminPanel from "../pages/Admin/AdminPanel";

// --- COMPONENTE DE PROTECCIÓN PARA ADMIN ---
const AdminRoute = ({ children }) => {
  const { user } = useAuth();
  const isAdmin = user?.rol === 'ADMIN' || user?.role === 'ADMIN';
  
  // Si es admin, renderiza el componente hijo (AdminPanel)
  // Si NO es admin, lo manda al Home ("/")
  return isAdmin ? children : <Navigate to="/" replace />;
};
// -------------------------------------------

const AppRouter = () => {
  return (
    <Routes>

      {/* 1. GRUPO PRINCIPAL (Con Navbar y Footer) */}
      <Route element={<MainLayout />}>
        {/* Públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/elegir-destino" element={<ElegirDestino />} />
        <Route path="/listas-personalizadas" element={<ListasPersonalizadas />} />
        
        {/* Legales y Ayuda */}
        <Route path="/ayuda" element={<Ayuda />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route path="/terminos" element={<Terminos />} />

        {/* Privadas (Usuario Normal) */}
        <Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>} />
        <Route path="/mis-listas" element={<ProtectedRoute><MisListas /></ProtectedRoute>} />
        <Route path="/lista/:listaId" element={<ProtectedRoute><ListaGenerada /></ProtectedRoute>} />
        <Route path="/notificaciones" element={<ProtectedRoute><Notificaciones /></ProtectedRoute>} />
      </Route>

      {/* 2. GRUPO ADMIN (Sin Navbar ni Footer - Pantalla Completa) */}
      <Route 
        path="/admin/*" 
        element={
          <AdminRoute>
            <AdminPanel />
          </AdminRoute>
        } 
      />

    </Routes>
  );
};

export default AppRouter;