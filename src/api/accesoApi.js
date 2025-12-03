import api from "./axiosConfig";

export const loginRequest = async (email, password) => {
  // La lógica debe estar DENTRO de la función
  const res = await api.post("/api/acceso/login", { email, password });
  return res.data;
};

export const registerRequest = async (nombre, email, password) => {
  // La lógica debe estar DENTRO de la función
  const res = await api.post("/api/acceso/register", {
    nombre,
    email,
    password,
  });
  return res.data;
};