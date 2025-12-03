import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Navbar.css"; 

const Navbar = () => {
  const { user, logout } = useAuth();

  // Verificamos si es admin
  const isAdmin = user?.rol === 'ADMIN' || user?.role === 'ADMIN';

  return (
    <nav className="custom-navbar">
      <div className="navbar-container">

        {/* LOGO */}
        <Link className="nav-logo" to="/">
          Maletify
        </Link>

        {/* GRUPO DE ENLACES */}
        <div className="nav-menu">

          {/* CASO 1: SI NO hay usuario (Público) */}
          {!user && (
            <>
              <Link className="nav-link-item" to="/login">
                Iniciar Sesión
              </Link>
              <Link className="nav-btn-primary" to="/register">
                Registrarse
              </Link>
            </>
          )}

          {/* CASO 2: SI HAY USUARIO (Privado) */}
          {user && (
            <>
              {/* --- BOTÓN ADMIN CON NUEVA CLASE --- */}
              {isAdmin && (
                <Link className="nav-btn-admin" to="/admin">
                  Panel Admin
                </Link>
              )}
              {/* ----------------------------------- */}

              <Link className="nav-link-item" to="/perfil">
                Mi Perfil
              </Link>

              <Link className="nav-link-item" to="/mis-listas">
                Mis Listas
              </Link>

              <Link className="nav-link-item" to="/elegir-destino">
                Generar Lista
              </Link>

              <Link className="nav-link-item" to="/listas-personalizadas">
                Crear Lista
              </Link>

              <Link className="nav-link-item" to="/notificaciones">
                Notificaciones
              </Link>

              <button
                className="nav-btn-logout"
                onClick={logout}
              >
                Cerrar sesión
              </button>
            </>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;