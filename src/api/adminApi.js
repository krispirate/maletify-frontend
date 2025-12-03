import api from "./axiosConfig";

export const obtenerTodosUsuarios = async () => {
  const res = await api.get("/api/admin/usuarios");
  return res.data;
};

export const cambiarPlanUsuario = async (idUsuario) => {
  const res = await api.put(`/api/admin/usuarios/${idUsuario}/cambiar-plan`);
  return res.data;
};

export const obtenerDashboardStats = async () => {
  const res = await api.get("/api/admin/dashboard");
  return res.data;
};