// src/context/AuthContext.jsx
import { createContext, useContext, useState } from "react";
import { loginRequest, registerRequest } from "../api/accesoApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Inicializamos leyendo del localStorage para no perder sesión al recargar
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || null;
  });

  // -----------------------------------------
  // LOGIN
  // -----------------------------------------
  const login = async (email, password) => {
    try {
      const data = await loginRequest(email, password);
      const fakeToken = "FAKE_TOKEN_" + Date.now();

      localStorage.setItem("user", JSON.stringify(data));
      localStorage.setItem("token", fakeToken);

      setUser(data);
      setToken(fakeToken);

      return data;
    } catch (err) {
      console.error("Error en login:", err);
      throw err;
    }
  };

  // -----------------------------------------
  // REGISTER
  // -----------------------------------------
  const register = async (nombre, email, password) => {
    try {
      const data = await registerRequest(nombre, email, password);
      return data;
    } catch (err) {
      console.error("Error en register:", err);
      throw err;
    }
  };

  // -----------------------------------------
  // LOGOUT
  // -----------------------------------------
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
  };

  // -----------------------------------------
  // NUEVA FUNCIÓN: ACTUALIZAR PERFIL
  // -----------------------------------------
  const updateUserProfile = (datosNuevos) => {
    // 1. Crear el nuevo objeto de usuario combinando lo viejo con lo nuevo
    const usuarioActualizado = { ...user, ...datosNuevos };

    // 2. Actualizar el Estado de React (para que la UI cambie al instante)
    setUser(usuarioActualizado);

    // 3. Actualizar LocalStorage (para que al recargar F5, el cambio persista)
    localStorage.setItem("user", JSON.stringify(usuarioActualizado));
  };

  return (
    <AuthContext.Provider value={{ 
        user, 
        token, 
        login, 
        register, 
        logout, 
        updateUserProfile // <--- ¡IMPORTANTE! Exportar la función aquí
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook para usar el contexto
export const useAuth = () => useContext(AuthContext);